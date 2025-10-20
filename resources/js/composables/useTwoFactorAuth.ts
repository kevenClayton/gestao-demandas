// Two-factor authentication disabled
// import { qrCode, recoveryCodes, secretKey } from '@/routes/two-factor';
import { computed, ref } from 'vue';

// Placeholder implementation since 2FA is disabled
export const useTwoFactorAuth = () => {
    const qrCodeSvg = ref<string | null>(null);
    const manualSetupKey = ref<string | null>(null);
    const recoveryCodesList = ref<string[]>([]);
    const errors = ref<string[]>([]);
    const hasSetupData = computed<boolean>(() => false);

    return {
        qrCodeSvg,
        manualSetupKey,
        recoveryCodesList,
        errors,
        hasSetupData,
        clearSetupData: () => {},
        clearErrors: () => {},
        clearTwoFactorAuthData: () => {},
        fetchQrCode: async () => {},
        fetchSetupKey: async () => {},
        fetchSetupData: async () => {},
        fetchRecoveryCodes: async () => {},
    };
};
