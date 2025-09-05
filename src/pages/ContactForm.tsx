import React, { useState } from 'react';

const services = [
    'Natural Stone Supply',
    'Artificial Stone Manufacturing',
    'Stone Installation Services',
    'Project Management',
];

interface FormData {
    name: string;
    phoneNumber: string;
    email: string;
    selectedServices: string[];
    additionalNotes: string;
}

const ContactForm = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        phoneNumber: '',
        email: '',
        selectedServices: [],
        additionalNotes: '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleServiceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value, checked } = e.target;
        setFormData((prevData) => {
            const newSelectedServices = checked
                ? [...prevData.selectedServices, value]
                : prevData.selectedServices.filter((service) => service !== value);
            return {
                ...prevData,
                selectedServices: newSelectedServices,
            };
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form Data Submitted:', formData);
        // Here you would typically send the data to a backend
        alert('Form submitted! Check console for data.');
    };

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-64 px-32">
                <p className="text-xl font-bold text-green-600 text-left mb-1 border-r-2 border-r-red-900 mt-14">- LETS CONNECT</p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-left mb-12">Get your quote</h2>
                <h2 className="text-4xl font-bold text-gray-800 text-center mb-12"></h2>
                <div className="flex flex-wrap lg:flex-nowrap gap-8">
                    {/* Contact Form */}
                    <div className="w-full lg:w-1/2">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Name */}
                            <div>
                                <label htmlFor="name" className="block text-gray-600 text-sm font-bold mb-2">Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none pb-2"
                                    required
                                />
                            </div>

                            {/* Phone Number & Email Address */}
                            <div className="flex flex-wrap -mx-3 mb-6">
                                <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                                    <label htmlFor="phoneNumber" className="block text-gray-600 text-sm font-bold mb-2">Phone Number *</label>
                                    <input
                                        type="tel"
                                        id="phoneNumber"
                                        name="phoneNumber"
                                        value={formData.phoneNumber}
                                        onChange={handleInputChange}
                                        className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none pb-2"
                                        required
                                    />
                                </div>
                                <div className="w-full md:w-1/2 px-3">
                                    <label htmlFor="email" className="block text-gray-600 text-sm font-bold mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none pb-2"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Services & Additional Notes */}
                            <div className="flex flex-wrap -mx-3">
                                <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                                    <label className="block text-gray-600 text-sm font-bold mb-2">Services *</label>
                                    {services.map((service) => (
                                        <div key={service} className="flex items-center mb-2">
                                            <input
                                                type="checkbox"
                                                id={service}
                                                name="selectedServices"
                                                value={service}
                                                checked={formData.selectedServices.includes(service)}
                                                onChange={handleServiceChange}
                                                className="mr-2"
                                            />
                                            <label htmlFor={service} className="text-gray-700">{service}</label>
                                        </div>
                                    ))}
                                </div>
                                <div className="w-full md:w-1/2 px-3">
                                    <label htmlFor="additionalNotes" className="block text-gray-600 text-sm font-bold mb-2">Additional notes</label>
                                    <textarea
                                        id="additionalNotes"
                                        name="additionalNotes"
                                        value={formData.additionalNotes}
                                        onChange={handleInputChange}
                                        maxLength={180}
                                        rows={5}
                                        className="w-full border border-gray-300 focus:border-blue-500 outline-none p-2 rounded-md resize-none"
                                    ></textarea>
                                    <p className="text-right text-sm text-gray-500">{formData.additionalNotes.length} / 180</p>
                                </div>
                            </div>

                            {/* Request Quote Button */}
                            <div>
                                <button
                                    type="submit"
                                    className="bg-black text-white font-bold py-3 px-6 rounded hover:bg-gray-800 transition-colors duration-300"
                                >
                                    Request Quote
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
