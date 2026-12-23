import api from './api';

export default {
    getAll(params) {
        return api.get('/sponsorship-changes', { params })
    },
    get(id) {
        return api.get(`/sponsorship-changes/${id}`)
    },
    create(data) {
        return api.post('/sponsorship-changes', data, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    },
    update(id, data) {
        if (data instanceof FormData) {
            data.append('_method', 'PUT');
            return api.post(`/sponsorship-changes/${id}`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
        }
        return api.put(`/sponsorship-changes/${id}`, data);
    },
    delete(id) {
        return api.post(`/sponsorship-changes/${id}/delete`)
    },
    
    // Payment methods
    addPayment(id, paymentData) {
        return api.post(`/sponsorship-changes/${id}/payments`, paymentData)
    },
    updatePayment(sponsorshipId, paymentId, paymentData) {
        return api.post(`/sponsorship-changes/${sponsorshipId}/payments/${paymentId}?_method=PUT`, paymentData, { headers: { 'X-HTTP-Method-Override': 'PUT' } })
    },
    deletePayment(sponsorshipId, paymentId) {
        return api.post(`/sponsorship-changes/${sponsorshipId}/payments/${paymentId}?_method=DELETE`, {}, { headers: { 'X-HTTP-Method-Override': 'DELETE' } })
    },
    updateHandoverStatus(sponsorshipId, paymentId, status) {
        return api.post(`/sponsorship-changes/${sponsorshipId}/payments/${paymentId}/handover-status`, { status })
    },
    getPendingHandovers() {
        return api.get('/sponsorship-changes/pending-handovers')
    }
}
