import express from 'express';
import cors from 'cors';
import ShopifyCheckout from './site.js';
import { parseResponseCode } from './error_mapping.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/autog', async (req, res) => {
    try {
        const { cc, site } = req.query;
        if (!cc || !site) return res.status(400).json({ Status: 'Error', Message: 'MISSING_PARAMS' });

        const domain = site.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
        const parts = cc.split('|');
        const card = { number: parts[0], month: parts[1], year: parts[2], cvv: parts[3] };

        const checkout = new ShopifyCheckout({ domain, card });
        const result = await checkout.run();

        // Ensure clean response format
        res.json({
            Status: result.success ? 'Success' : (result.status === 'Declined' || result.status === 'Live' ? 'Success' : 'Error'),
            Gateway: result.gateway || 'Shopify',
            Price: result.total || '0.00',
            Message: result.message.toUpperCase(),
            Retries: 0
        });
    } catch (error) {
        const parsed = parseResponseCode(error.message);
        res.json({ Status: 'Error', Gateway: 'Shopify', Price: '0.00', Message: parsed.message, Retries: 0 });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
