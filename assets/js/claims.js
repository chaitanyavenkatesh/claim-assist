/* Claims Management Logic */

const Claims = {
    create: (claimData) => {
        const user = Auth.getCurrentUser();
        if (!user) throw new Error('User not logged in');

        const newClaim = {
            id: Utils.generateId(),
            userId: user.id,
            ...claimData,
            status: 'submitted',
            createdAt: new Date().toISOString(),
            updates: [
                {
                    status: 'submitted',
                    date: new Date().toISOString(),
                    note: 'Claim submitted successfully'
                }
            ]
        };

        Storage.addItem(Storage.KEYS.CLAIMS, newClaim);
        return newClaim;
    },

    getUserClaims: () => {
        const user = Auth.getCurrentUser();
        if (!user) return [];

        const allClaims = Storage.get(Storage.KEYS.CLAIMS) || [];
        // Sort by date desc
        return allClaims.filter(c => c.userId === user.id)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },

    getClaimById: (claimId) => {
        return Storage.findItem(Storage.KEYS.CLAIMS, 'id', claimId);
    },

    // Mock Admin updating status
    updateStatus: (claimId, newStatus, note = '') => {
        const claim = Claims.getClaimById(claimId);
        if (!claim) return false;

        const update = {
            status: newStatus,
            date: new Date().toISOString(),
            note: note
        };

        const updatedHistory = [...(claim.updates || []), update];

        return Storage.updateItem(Storage.KEYS.CLAIMS, 'id', claimId, {
            status: newStatus,
            updates: updatedHistory
        });
    },

    // Get required documents based on claim type (Mock logic)
    getRequiredDocuments: (claimType) => {
        const commonDocs = [
            { id: 'id_proof', name: 'Government ID Proof', required: true },
            { id: 'policy_doc', name: 'Insurance Policy Document', required: true }
        ];

        const specificDocs = {
            'accident': [
                { id: 'fir', name: 'FIR Copy', required: true },
                { id: 'accident_report', name: 'Accident Report', required: true }
            ],
            'hospitalization': [
                { id: 'admission_slip', name: 'Admission Slip', required: true },
                { id: 'discharge_summary', name: 'Discharge Summary', required: false }
            ],
            'surgery': [
                { id: 'surgeon_cert', name: 'Surgeon Certificate', required: true },
                { id: 'pre_auth', name: 'Pre-authorization Form', required: true }
            ]
        };

        return [...commonDocs, ...(specificDocs[claimType] || [])];
    }
};
