export const RESPONSE_CODES = {
    // Declined responses
    'CARD_DECLINED': { status: 'Declined', message: 'CARD_DECLINED' },
    'INSUFFICIENT_FUNDS': { status: 'Declined', message: 'INSUFFICIENT_FUNDS' },
    'GENERIC_DECLINE': { status: 'Declined', message: 'CARD_DECLINED' },
    'DO_NOT_HONOR': { status: 'Declined', message: 'DO_NOT_HONOR' },
    'LOST_OR_STOLEN_CARD': { status: 'Declined', message: 'LOST_OR_STOLEN_CARD' },
    'LOST_CARD': { status: 'Declined', message: 'LOST_OR_STOLEN_CARD' },
    'STOLEN_CARD': { status: 'Declined', message: 'LOST_OR_STOLEN_CARD' },
    'EXPIRED_CARD': { status: 'Declined', message: 'EXPIRED_CARD' },
    'INVALID_EXPIRY_DATE': { status: 'Declined', message: 'INVALID_EXPIRY_DATE' },
    'INVALID_NUMBER': { status: 'Declined', message: 'INVALID_NUMBER' },
    'PROCESSING_ERROR': { status: 'Declined', message: 'PROCESSING_ERROR' },
    'CALL_ISSUER': { status: 'Declined', message: 'CALL_ISSUER' },
    'PICK_UP_CARD': { status: 'Declined', message: 'PICK_UP_CARD' },
    'TRY_AGAIN_LATER': { status: 'Declined', message: 'TRY_AGAIN_LATER' },
    'PAYMENTS_CREDIT_CARD_BASE_EXPIRED': { status: 'Declined', message: 'EXPIRED_CARD' },
    'PAYMENTS_CREDIT_CARD_YEAR_EXPIRED': { status: 'Declined', message: 'EXPIRED_CARD' },
    'PAYMENTS_CREDIT_CARD_NUMBER_INVALID': { status: 'Declined', message: 'INVALID_NUMBER' },
    'PAYMENTS_CREDIT_CARD_VERIFICATION_VALUE_INVALID_FOR_CARD_TYPE': { status: 'Declined', message: 'INVALID_CVV' },
    'PAYMENTS_CREDIT_CARD_GENERIC': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_VERIFICATION_VALUE_BLANK': { status: 'Declined', message: 'INVALID_CVV' },
    'PAYMENTS_CREDIT_CARD_NUMBER_INVALID_FORMAT': { status: 'Declined', message: 'INVALID_NUMBER' },
    'PAYMENTS_CREDIT_CARD_NAME_INVALID': { status: 'Declined', message: 'INVALID_NAME' },
    'PAYMENTS_CREDIT_CARD_FIRST_NAME_BLANK': { status: 'Declined', message: 'INVALID_NAME' },
    'PAYMENTS_CREDIT_CARD_LAST_NAME_BLANK': { status: 'Declined', message: 'INVALID_NAME' },
    'PAYMENTS_CREDIT_CARD_NUMBER_BLANK': { status: 'Declined', message: 'INVALID_NUMBER' },
    'PAYMENTS_CREDIT_CARD_EXPIRY_MONTH_BLANK': { status: 'Declined', message: 'INVALID_EXPIRY' },
    'PAYMENTS_CREDIT_CARD_EXPIRY_YEAR_BLANK': { status: 'Declined', message: 'INVALID_EXPIRY' },
    'PAYMENTS_CREDIT_CARD_EXPIRY_DATE_INVALID': { status: 'Declined', message: 'INVALID_EXPIRY' },
    'PAYMENTS_CREDIT_CARD_VERIFICATION_VALUE_INVALID': { status: 'Declined', message: 'INVALID_CVV' },
    'PAYMENTS_CREDIT_CARD_TYPE_NOT_SUPPORTED': { status: 'Declined', message: 'CARD_NOT_SUPPORTED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_DECLINED': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_FAILED': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_EXPIRED': { status: 'Declined', message: 'EXPIRED_CARD' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_NOT_AUTHORIZED': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_VOIDED': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_REFUNDED': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_CANCELLED': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_REJECTED': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_PICKUP_CARD': { status: 'Declined', message: 'PICK_UP_CARD' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_CALL_ISSUER': { status: 'Declined', message: 'CALL_ISSUER' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_RESTRICTED_CARD': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_SECURITY_VIOLATION': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_SERVICE_NOT_ALLOWED': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_INVALID_AMOUNT': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_INVALID_CURRENCY': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_INVALID_ACCOUNT': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_INVALID_REQUEST': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_INVALID_MERCHANT': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_INVALID_TERMINAL': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_INVALID_DATA': { status: 'Declined', message: 'CARD_DECLINED' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_SYSTEM_ERROR': { status: 'Declined', message: 'PROCESSING_ERROR' },
    'PAYMENTS_CREDIT_CARD_TRANSACTION_TIMEOUT': { status: 'Declined', message: 'PROCESSING_ERROR' },
    
    // Live/Approved responses (AVS/CVV Mismatch)
    'incorrect_zip': { status: 'Live', message: 'AVS_MISMATCH' },
    'incorrect_cvc': { status: 'Live', message: 'CVV_MISMATCH' },
    'CVV_MISMATCH': { status: 'Live', message: 'CVV_MISMATCH' },
    'AVS_MISMATCH': { status: 'Live', message: 'AVS_MISMATCH' },
    'INCORRECT_CVC': { status: 'Live', message: 'CVV_MISMATCH' },
    'INCORRECT_ZIP': { status: 'Live', message: 'AVS_MISMATCH' },
    
    // 3DS/Authentication
    'CompletePaymentChallenge': { status: '3DS', message: '3DS_REQUIRED' },
    'stripeAuthentications': { status: '3DS', message: '3DS_REQUIRED' },
    'ACTION_REQUIRED': { status: '3DS', message: '3DS_REQUIRED' },
    'AUTHENTICATION_REQUIRED': { status: '3DS', message: '3DS_REQUIRED' },
    
    // Success
    'ProcessedReceipt': { status: 'Charged', message: 'ORDER_CONFIRMED' },
    'thank_you': { status: 'Charged', message: 'ORDER_CONFIRMED' },
    'SUCCESS': { status: 'Charged', message: 'ORDER_CONFIRMED' },
    
    // Site issues
    'CAPTCHA_METADATA_MISSING': { status: 'Error', message: 'CAPTCHA_REQUIRED' },
    'CAPTCHA_REQUIRED': { status: 'Error', message: 'CAPTCHA_REQUIRED' },
    'RATE_LIMITED': { status: 'Error', message: 'RATE_LIMITED' },
    'THROTTLED': { status: 'Error', message: 'RATE_LIMITED' },
    'MERCHANDISE_OUT_OF_STOCK': { status: 'Error', message: 'OUT_OF_STOCK' },
    'MERCHANDISE_NOT_ENOUGH_STOCK_AVAILABLE': { status: 'Error', message: 'OUT_OF_STOCK' },
    'DELIVERY_NO_DELIVERY_AVAILABLE': { status: 'Error', message: 'SHIPPING_UNAVAILABLE' },
    'PAYMENTS_METHOD_UNAVAILABLE': { status: 'Error', message: 'GATEWAY_DEAD' }
};

export function parseResponseCode(code) {
    if (!code) return { status: 'Unknown', message: 'UNKNOWN_ERROR' };
    
    const upperCode = code.toUpperCase();
    
    // Direct match
    if (RESPONSE_CODES[code]) return RESPONSE_CODES[code];
    if (RESPONSE_CODES[upperCode]) return RESPONSE_CODES[upperCode];
    
    // Partial match
    for (const [key, value] of Object.entries(RESPONSE_CODES)) {
        if (upperCode.includes(key)) return value;
    }
    
    // Fallback for common patterns
    if (upperCode.includes('DECLINE') || upperCode.includes('FAILED')) {
        return { status: 'Declined', message: 'CARD_DECLINED' };
    }
    
    if (upperCode.includes('CAPTCHA')) {
        return { status: 'Error', message: 'CAPTCHA_REQUIRED' };
    }
    
    if (upperCode.includes('STOCK') || upperCode.includes('SOLD_OUT')) {
        return { status: 'Error', message: 'OUT_OF_STOCK' };
    }
    
    return { status: 'Unknown', message: upperCode.replace(/\s+/g, '_') };
}
