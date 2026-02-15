import { HCaptchaSolver, BrowserSolver, SiteKeyDetector } from './hCaptchaSolver.js';

export class CaptchaManager {
    constructor(domain, siteKey = 'f5561ba9-8f1e-40ca-9b5b-a0b3f719ef34') {
        this.domain = domain;
        this.siteKey = siteKey;
        this.url = `https://${domain}/checkout`;
    }

    /**
     * Solve using the best available method (Browser -> Native)
     */
    async solve(rqdata = null) {
        console.log(`[Captcha] 🤖 Solving hCaptcha for ${this.domain}...`);
        
        // Try Browser Solver first (Most reliable for HSW/Enterprise)
        try {
            console.log(`[Captcha] Method 1: Browser Solver...`);
            const browserSolver = new BrowserSolver({ 
                headless: true, 
                timeout: 60000,
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            });
            const result = await browserSolver.solve(this.url, this.siteKey);
            
            if (result && result.success) {
                console.log(`[Captcha] ✅ Browser solve success in ${result.time}ms`);
                return result.token;
            }
            console.log(`[Captcha] ⚠️ Browser solver failed: ${result?.error || 'Unknown error'}`);
        } catch (err) {
            console.log(`[Captcha] ❌ Browser solver error: ${err.message}`);
        }

        // Fallback to Native Solver (Fastest if it works)
        try {
            console.log(`[Captcha] Method 2: Native HSW Solver...`);
            const nativeSolver = new HCaptchaSolver({
                siteKey: this.siteKey,
                siteUrl: this.url,
                rqdata: rqdata
            });
            const result = await nativeSolver.solve();
            
            if (result && result.success) {
                console.log(`[Captcha] ✅ Native solve success!`);
                return result.token;
            }
            console.log(`[Captcha] ❌ Native solve failed: ${result?.error || 'Unknown error'}`);
        } catch (err) {
            console.log(`[Captcha] ❌ Native solver error: ${err.message}`);
        }

        return null;
    }

    /**
     * Auto-detect siteKey if not provided
     */
    async detectSiteKey() {
        try {
            const detected = await SiteKeyDetector.detect(this.url);
            if (detected && detected.length > 0) {
                this.siteKey = detected[0];
                console.log(`[Captcha] 🔍 Auto-detected siteKey: ${this.siteKey}`);
                return this.siteKey;
            }
        } catch (err) {
            console.log(`[Captcha] 🔍 SiteKey detection failed: ${err.message}`);
        }
        return this.siteKey;
    }
}
