import Registration, { IRegistration } from "../models/Registration";
import EcosystemRegistration, { IEcosystemRegistration } from "../models/EcosystemRegistration";

export const registrationService = {
    createRegistration: async (data: Partial<IRegistration>) => {
        const registration = new Registration(data);
        return await registration.save();
    },

    getAllRegistrations: async () => {
        return await Registration.find().sort({ createdAt: -1 });
    },

    getRegistrationById: async (id: string) => {
        return await Registration.findById(id);
    },

    // Ecosystem Registrations
    createEcosystemRegistration: async (data: Partial<IEcosystemRegistration>) => {
        const registration = new EcosystemRegistration(data);
        return await registration.save();
    },

    getAllEcosystemRegistrations: async () => {
        return await EcosystemRegistration.find().sort({ createdAt: -1 });
    },
};
