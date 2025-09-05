import projectImage1 from '../assets/serviceimage13.jpg';
import projectImage2 from '../assets/serviceimage11.jpg';
import projectImage3 from '../assets/serviceimage14.jpg';
import projectImage4 from '../assets/serviceimage12.jpg';

const projects = [
    { id: 1, image: projectImage1, title: 'Natural Stone Supply' },
    { id: 2, image: projectImage2, title: 'Artificial Stone Manufacturing' },
    { id: 3, image: projectImage3, title: 'Stone Installation Services' },
    { id: 4, image: projectImage4, title: 'Project Management' },
];

const Services = () => {
    return (
        <div id="how-we-work" className="w-full overflow-hidden">
            <p className="relative left-89 text-xl font-bold text-green-600 text-left mb-1 border-r-2 border-r-red-900 mt-14">- SERVICES</p>
            <h2 className="relative left-89 text-3xl md:text-4xl font-bold text-gray-800 text-left mb-12">Services we offer</h2>
            <div className="relative mb-14 flex justify-center">
                <div className="flex flex-wrap justify-center gap-1.5">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="flex-none w-96 p-4 group"
                        >
                            <div className="relative bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xl">
                                <div className="relative">
                                    <img src={project.image} alt={project.title} className="w-full h-96 object-cover" />
                                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gray-800 bg-opacity-70 p-4 w-full text-center">
                                        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
