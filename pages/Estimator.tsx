import React, { useState, useEffect, useMemo } from 'react';
import AccordionItem from '../components/AccordionItem';
import EstimationSummary from '../components/EstimationSummary';
import { AddonsIcon, CivilIcon, ElectricalIcon, ExteriorIcon, FalseCeilingIcon, FlooringIcon, PaintingIcon, PermitsIcon, PlumbingIcon, ValuationIcon, WaterproofingIcon } from '../components/EstimationIcons';
import EstimationRequestModal from '../components/EstimationRequestModal';
import InfoModal from '../components/InfoModal';
import { heroBannerUrl } from '../assets/images';

// --- CONFIGURATION ---
const RATES = {
    civil: { base_per_sqft: { min: 1400, max: 1800 }, grade_multiplier: { standard: 1, premium: 1.2, luxury: 1.5 } },
    flooring: { base_tile_cost_per_sqft: 60, fitting_per_sqft: { min: 40, max: 80 }, type_multiplier: { vitrified: 1, marble: 1.8, granite: 2.2 } },
    waterproofing: { per_sqft: { chemical: { min: 45, max: 60 }, membrane: { min: 70, max: 100 } } },
    plumbing: { per_bathroom: { min: 15000, max: 25000 }, per_kitchen: { min: 8000, max: 12000 }, fixture_multiplier: { basic: 1, mid: 1.5, premium: 2.5 } },
    electrical: { per_sqft: { min: 120, max: 180 }, fixture_multiplier: { basic: 1, mid: 1.7, premium: 3 } },
    falseCeiling: { per_sqft: { pop: { min: 110, max: 140 }, gypsum: { min: 90, max: 120 }, pvc: { min: 80, max: 110 } } },
    painting: { per_sqft: { distemper: { min: 20, max: 28 }, emulsion: { min: 30, max: 45 }, plastic: { min: 50, max: 70 } } },
    exterior: { wall_per_rft: { min: 1200, max: 1800 }, gate_cost: { manual: { min: 25000, max: 50000 }, automatic: { min: 80000, max: 150000 } } },
    permits: { boring_point: { min: 1500, max: 3000 }, diversion_per_sqft: { min: 5, max: 12 }, permission_per_sqft: { min: 10, max: 25 } },
    addons: { modularKitchen: { min: 80000, max: 250000 }, wardrobes: { min: 50000, max: 150000 }, homeAutomation: { min: 100000, max: 300000 } },
    valuation: { property_valuation: { min: 2500, max: 7500 }, bank_valuation: { min: 3500, max: 10000 }, technical_valuation_per_sqft: { min: 2, max: 5 } }
};

const CATEGORIES = [
    { id: 'civil', title: 'Civil & Structural', icon: <CivilIcon /> },
    { id: 'flooring', title: 'Flooring & Tiling', icon: <FlooringIcon /> },
    { id: 'waterproofing', title: 'Waterproofing', icon: <WaterproofingIcon /> },
    { id: 'plumbing', title: 'Plumbing', icon: <PlumbingIcon /> },
    { id: 'electrical', title: 'Electrical', icon: <ElectricalIcon /> },
    { id: 'falseCeiling', title: 'False Ceiling', icon: <FalseCeilingIcon /> },
    { id: 'painting', title: 'Painting', icon: <PaintingIcon /> },
    { id: 'exterior', title: 'Exterior', icon: <ExteriorIcon /> },
    { id: 'permits', title: 'Permits & Surveys', icon: <PermitsIcon /> },
    { id: 'addons', title: 'Add-ons', icon: <AddonsIcon /> },
    { id: 'valuation', title: 'Valuation', icon: <ValuationIcon /> }
];

const initialInputs = {
    civil_area: '', civil_floors: '1', civil_grade: 'standard',
    flooring_area: '', flooring_type: 'vitrified',
    waterproofing_area: '', waterproofing_type: 'chemical',
    plumbing_bathrooms: '', plumbing_kitchens: '', plumbing_fixture_type: 'basic',
    electrical_area: '', electrical_fixture_type: 'basic',
    falseCeiling_area: '', falseCeiling_type: 'pop',
    painting_area: '', painting_type: 'emulsion',
    exterior_wall_length: '', exterior_gate_type: 'manual',
    permits_boringPoint: false, permits_diversion: false, permits_diversion_area: '', permits_permission: false, permits_permission_area: '',
    addon_modularKitchen: false, addon_wardrobes: false, addon_homeAutomation: false,
    valuation_type: 'property', valuation_area: '',
};

type ProjectType = 'new_construction' | 'renovation' | 'valuation_survey' | null;

const Estimator: React.FC = () => {
    const [projectType, setProjectType] = useState<ProjectType>(null);
    const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());
    const [openAccordion, setOpenAccordion] = useState<string | null>(null);
    const [inputs, setInputs] = useState(initialInputs);
    const [costs, setCosts] = useState<Record<string, { min: number; max: number }>>({});
    const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    
    const handleProjectTypeSelect = (type: ProjectType) => {
        setProjectType(type);
        const newSelected = new Set<string>();
        if (type === 'new_construction') {
            ['civil', 'flooring', 'plumbing', 'electrical', 'painting', 'exterior', 'permits'].forEach(id => newSelected.add(id));
            setOpenAccordion('civil');
        } else if (type === 'valuation_survey') {
            ['permits', 'valuation'].forEach(id => newSelected.add(id));
            setOpenAccordion('valuation');
        } else {
            setOpenAccordion(null);
        }
        setSelectedServices(newSelected);
        setInputs(initialInputs);
    };

    const toggleService = (id: string) => {
        const newSelected = new Set(selectedServices);
        if (newSelected.has(id)) {
            newSelected.delete(id);
        } else {
            newSelected.add(id);
        }
        setSelectedServices(newSelected);
        if (newSelected.has(id)) {
            setOpenAccordion(id);
        }
    };

    const handleToggleAccordion = (id: string) => {
        setOpenAccordion(openAccordion === id ? null : id);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const isCheckbox = type === 'checkbox';
        const checked = (e.target as HTMLInputElement).checked;
        setInputs(prev => ({ ...prev, [name]: isCheckbox ? checked : value }));
    };

    const handleGetEstimate = () => setIsRequestModalOpen(true);
    const handleCloseRequestModal = () => setIsRequestModalOpen(false);

    const handleResetEstimator = () => {
        setInputs(initialInputs);
        setProjectType(null);
        setSelectedServices(new Set());
        setOpenAccordion(null);
        setIsSuccessModalOpen(false);
    };

    const handleSuccess = () => {
        handleCloseRequestModal();
        setIsSuccessModalOpen(true);
    };

    useEffect(() => {
        const newCosts: Record<string, { min: number; max: number }> = {};
        const { civil, flooring, waterproofing, plumbing, electrical, falseCeiling, painting, exterior, permits, addons } = RATES;

        // Civil
        const civil_area = parseFloat(inputs.civil_area) || 0;
        const civil_floors = parseInt(inputs.civil_floors) || 0;
        const civil_grade = inputs.civil_grade as keyof typeof civil.grade_multiplier;
        if (civil_area > 0 && civil_floors > 0) {
            newCosts.civil = {
                min: civil_area * civil_floors * civil.base_per_sqft.min * civil.grade_multiplier[civil_grade],
                max: civil_area * civil_floors * civil.base_per_sqft.max * civil.grade_multiplier[civil_grade],
            };
        }

        // Flooring
        const flooring_area = parseFloat(inputs.flooring_area) || 0;
        const flooring_type = inputs.flooring_type as keyof typeof flooring.type_multiplier;
        if (flooring_area > 0) {
            const tile_cost = flooring.base_tile_cost_per_sqft * flooring.type_multiplier[flooring_type];
            newCosts.flooring = {
                min: flooring_area * (tile_cost + flooring.fitting_per_sqft.min),
                max: flooring_area * (tile_cost + flooring.fitting_per_sqft.max),
            };
        }

        // Waterproofing
        const waterproofing_area = parseFloat(inputs.waterproofing_area) || 0;
        const waterproofing_type = inputs.waterproofing_type as keyof typeof waterproofing.per_sqft;
        if (waterproofing_area > 0) {
            newCosts.waterproofing = {
                min: waterproofing_area * waterproofing.per_sqft[waterproofing_type].min,
                max: waterproofing_area * waterproofing.per_sqft[waterproofing_type].max,
            };
        }

        // Plumbing
        const plumbing_bathrooms = parseInt(inputs.plumbing_bathrooms) || 0;
        const plumbing_kitchens = parseInt(inputs.plumbing_kitchens) || 0;
        const plumbing_fixture_type = inputs.plumbing_fixture_type as keyof typeof plumbing.fixture_multiplier;
        if(plumbing_bathrooms > 0 || plumbing_kitchens > 0) {
             const baseMin = (plumbing_bathrooms * plumbing.per_bathroom.min) + (plumbing_kitchens * plumbing.per_kitchen.min);
             const baseMax = (plumbing_bathrooms * plumbing.per_bathroom.max) + (plumbing_kitchens * plumbing.per_kitchen.max);
             newCosts.plumbing = {
                 min: baseMin * plumbing.fixture_multiplier[plumbing_fixture_type],
                 max: baseMax * plumbing.fixture_multiplier[plumbing_fixture_type],
             }
        }

        // Electrical
        const electrical_area = parseFloat(inputs.electrical_area) || 0;
        const electrical_fixture_type = inputs.electrical_fixture_type as keyof typeof electrical.fixture_multiplier;
        if(electrical_area > 0) {
            newCosts.electrical = {
                min: electrical_area * electrical.per_sqft.min * electrical.fixture_multiplier[electrical_fixture_type],
                max: electrical_area * electrical.per_sqft.max * electrical.fixture_multiplier[electrical_fixture_type],
            }
        }

        // False Ceiling
        const falseCeiling_area = parseFloat(inputs.falseCeiling_area) || 0;
        const falseCeiling_type = inputs.falseCeiling_type as keyof typeof falseCeiling.per_sqft;
        if (falseCeiling_area > 0) {
            newCosts.falseCeiling = {
                min: falseCeiling_area * falseCeiling.per_sqft[falseCeiling_type].min,
                max: falseCeiling_area * falseCeiling.per_sqft[falseCeiling_type].max,
            };
        }

        // Painting
        const painting_area = parseFloat(inputs.painting_area) || 0;
        const painting_type = inputs.painting_type as keyof typeof painting.per_sqft;
        if (painting_area > 0) {
            newCosts.painting = {
                min: painting_area * painting.per_sqft[painting_type].min,
                max: painting_area * painting.per_sqft[painting_type].max,
            };
        }

        // Exterior
        const exterior_wall_length = parseFloat(inputs.exterior_wall_length) || 0;
        const exterior_gate_type = inputs.exterior_gate_type as keyof typeof exterior.gate_cost;
        if(exterior_wall_length > 0) {
            newCosts.exterior = {
                min: (exterior_wall_length * exterior.wall_per_rft.min) + exterior.gate_cost[exterior_gate_type].min,
                max: (exterior_wall_length * exterior.wall_per_rft.max) + exterior.gate_cost[exterior_gate_type].max,
            };
        }

        // Permits & Surveys
        newCosts.permits = { min: 0, max: 0 };
        if (inputs.permits_boringPoint) {
            newCosts.permits.min += permits.boring_point.min;
            newCosts.permits.max += permits.boring_point.max;
        }
        if (inputs.permits_diversion && inputs.permits_diversion_area) {
             const divArea = parseFloat(inputs.permits_diversion_area) || 0;
             newCosts.permits.min += divArea * permits.diversion_per_sqft.min;
             newCosts.permits.max += divArea * permits.diversion_per_sqft.max;
        }
        if (inputs.permits_permission && inputs.permits_permission_area) {
             const permArea = parseFloat(inputs.permits_permission_area) || 0;
             newCosts.permits.min += permArea * permits.permission_per_sqft.min;
             newCosts.permits.max += permArea * permits.permission_per_sqft.max;
        }

        // Addons
        newCosts.addons = { min: 0, max: 0 };
        if (inputs.addon_modularKitchen) {
            newCosts.addons.min += addons.modularKitchen.min;
            newCosts.addons.max += addons.modularKitchen.max;
        }
        if (inputs.addon_wardrobes) {
            newCosts.addons.min += addons.wardrobes.min;
            newCosts.addons.max += addons.wardrobes.max;
        }
        if (inputs.addon_homeAutomation) {
            newCosts.addons.min += addons.homeAutomation.min;
            newCosts.addons.max += addons.homeAutomation.max;
        }

        // Valuation
        const valuation_area = parseFloat(inputs.valuation_area) || 0;
        const valuation_type = inputs.valuation_type as 'property' | 'bank' | 'technical';
        newCosts.valuation = { min: 0, max: 0 };
        if (valuation_type === 'property') {
            newCosts.valuation.min = RATES.valuation.property_valuation.min;
            newCosts.valuation.max = RATES.valuation.property_valuation.max;
        } else if (valuation_type === 'bank') {
            newCosts.valuation.min = RATES.valuation.bank_valuation.min;
            newCosts.valuation.max = RATES.valuation.bank_valuation.max;
        } else if (valuation_type === 'technical' && valuation_area > 0) {
            newCosts.valuation.min = valuation_area * RATES.valuation.technical_valuation_per_sqft.min;
            newCosts.valuation.max = valuation_area * RATES.valuation.technical_valuation_per_sqft.max;
        }

        newCosts.total = Object.values(newCosts).reduce((acc, cost) => {
            acc.min += cost.min || 0;
            acc.max += cost.max || 0;
            return acc;
        }, { min: 0, max: 0 });

        setCosts(newCosts);
    }, [inputs]);

    const activeCategories = useMemo(() => {
        return CATEGORIES.filter(cat => selectedServices.has(cat.id));
    }, [selectedServices]);

    const completedCategories = useMemo(() => {
        return activeCategories.filter(cat => costs[cat.id] && (costs[cat.id].min > 0 || costs[cat.id].max > 0)).length;
    }, [costs, activeCategories]);

    const progress = activeCategories.length > 0 ? (completedCategories / activeCategories.length) * 100 : 0;
    
    const inputClass = "block w-full bg-gray-900 border-2 border-gray-800 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/10 transition-all text-lg font-medium shadow-inner";
    const labelClass = "block text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-3 ml-2";
    
    return (
        <div className="min-h-screen pb-24 relative overflow-hidden">
            {/* Global Blueprint Background Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] animate-blueprint-pan" style={{ backgroundImage: "linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)", backgroundSize: "60px 60px" }}></div>

            <EstimationRequestModal
                isOpen={isRequestModalOpen}
                onClose={handleCloseRequestModal}
                onSuccess={handleSuccess}
                estimationData={{ inputs, costs }}
                categories={CATEGORIES}
            />
            <InfoModal
                isOpen={isSuccessModalOpen}
                onClose={() => setIsSuccessModalOpen(false)}
                title="Request Submitted!"
            >
                <p className="mb-6 text-gray-300">Thank you for submitting your project details. Our team from <strong>Harsiddhi Construction and Interior</strong> will analyze your requirements and reach out to you within 24-48 hours with a personalized quote.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                        onClick={handleResetEstimator}
                        className="w-full sm:w-auto bg-brand-gold text-brand-dark font-black py-4 px-8 rounded-xl hover:bg-yellow-400 transition-all duration-300"
                    >
                        Start New Enquiry
                    </button>
                    <button
                        onClick={() => setIsSuccessModalOpen(false)}
                        className="w-full sm:w-auto bg-gray-800 text-white font-black py-4 px-8 rounded-xl hover:bg-gray-700 transition-all duration-300"
                    >
                        Close
                    </button>
                </div>
            </InfoModal>
           
            {/* Hero Section */}
            <div className="relative h-48 md:h-64 overflow-hidden shadow-2xl border-b border-white/5">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${heroBannerUrl}')` }}>
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
                         <h1 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tighter">Cost Estimator</h1>
                         <p className="text-brand-gold text-[10px] md:text-xs font-black uppercase tracking-[0.5em] mt-4">Smart Budgeting & Planning</p>
                    </div>
                </div>
            </div>

            <section className="pt-12 md:pt-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    
                    {/* Step 1: Project Type Selection */}
                    {!projectType ? (
                         <div className="max-w-4xl mx-auto animate-fade-in">
                            <div className="text-center mb-16">
                                <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em]">Initial Step</span>
                                <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mt-2">Identify Your Project</h2>
                                <p className="mt-4 text-lg text-gray-500 font-medium">Select your construction path to generate an accurate brief.</p>
                            </div>
                            <div className="grid md:grid-cols-3 gap-8">
                                <button 
                                    onClick={() => handleProjectTypeSelect('new_construction')}
                                    className="group relative bg-gray-900/40 backdrop-blur-sm border-2 border-white/5 rounded-[3rem] p-10 hover:border-brand-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-brand-gold/10 text-center flex flex-col items-center"
                                >
                                    <div className="h-20 w-20 bg-gray-800 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 text-brand-gold">
                                        <CivilIcon />
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight mb-4">New Build</h3>
                                    <p className="text-gray-500 font-medium leading-relaxed text-sm">Turnkey construction from excavation to final painting.</p>
                                    <div className="mt-8 h-10 w-10 rounded-full border-2 border-white/10 flex items-center justify-center text-gray-700 group-hover:border-brand-gold group-hover:text-brand-gold transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path d="M9 5l7 7-7 7" /></svg>
                                    </div>
                                </button>
                                <button 
                                    onClick={() => handleProjectTypeSelect('renovation')}
                                    className="group relative bg-gray-900/40 backdrop-blur-sm border-2 border-white/5 rounded-[3rem] p-10 hover:border-brand-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-brand-gold/10 text-center flex flex-col items-center"
                                >
                                    <div className="h-20 w-20 bg-gray-800 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 text-brand-gold">
                                        <FlooringIcon />
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight mb-4">Remodel</h3>
                                    <p className="text-gray-500 font-medium leading-relaxed text-sm">Select specific upgrades like flooring or modern interiors.</p>
                                    <div className="mt-8 h-10 w-10 rounded-full border-2 border-white/10 flex items-center justify-center text-gray-700 group-hover:border-brand-gold group-hover:text-brand-gold transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path d="M9 5l7 7-7 7" /></svg>
                                    </div>
                                </button>
                                <button 
                                    onClick={() => handleProjectTypeSelect('valuation_survey')}
                                    className="group relative bg-gray-900/40 backdrop-blur-sm border-2 border-white/5 rounded-[3rem] p-10 hover:border-brand-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-brand-gold/10 text-center flex flex-col items-center"
                                >
                                    <div className="h-20 w-20 bg-gray-800 rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 text-brand-gold">
                                        <ValuationIcon />
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight mb-4">Valuation</h3>
                                    <p className="text-gray-500 font-medium leading-relaxed text-sm">Property valuation, bank reports, and legal surveys.</p>
                                    <div className="mt-8 h-10 w-10 rounded-full border-2 border-white/10 flex items-center justify-center text-gray-700 group-hover:border-brand-gold group-hover:text-brand-gold transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path d="M9 5l7 7-7 7" /></svg>
                                    </div>
                                </button>
                            </div>
                         </div>
                    ) : (
                        <div className="animate-fade-in">
                            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 border-b border-white/5 pb-8">
                                <button onClick={() => setProjectType(null)} className="flex items-center gap-3 px-6 py-3 rounded-full bg-gray-900 text-gray-400 font-black uppercase text-[10px] tracking-widest hover:bg-gray-800 hover:text-white transition-all active:scale-95">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path d="M15 19l-7-7 7-7" /></svg>
                                    Selection Area
                                </button>
                                <div className="text-center md:text-right">
                                    <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em]">Project Mode</span>
                                    <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight mt-1">
                                        {projectType === 'new_construction' ? 'Full Turnkey Construction' : projectType === 'valuation_survey' ? 'Valuation & Legal Survey' : 'Service-Specific Remodel'}
                                    </h2>
                                </div>
                            </div>

                            {/* Service Selection Grid (Visible for Renovation) */}
                            {projectType === 'renovation' && (
                                <div className="mb-16">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="h-px flex-grow bg-white/5"></div>
                                        <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Activate Modules</h3>
                                        <div className="h-px flex-grow bg-white/5"></div>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                        {CATEGORIES.map(cat => {
                                            const active = selectedServices.has(cat.id);
                                            return (
                                                <button
                                                    key={cat.id}
                                                    onClick={() => toggleService(cat.id)}
                                                    className={`relative group p-6 rounded-3xl border-2 transition-all duration-300 flex flex-col items-center justify-center text-center gap-3 overflow-hidden ${
                                                        active 
                                                        ? 'bg-brand-gold/10 border-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.1)]' 
                                                        : 'bg-gray-900/30 border-white/5 hover:border-white/10 hover:bg-gray-800/30'
                                                    }`}
                                                >
                                                    {active && <div className="absolute top-2 right-2 w-2 h-2 bg-brand-gold rounded-full shadow-[0_0_10px_#d4af37]"></div>}
                                                    <div className={`text-2xl transition-transform group-hover:scale-110 ${active ? 'text-brand-gold' : 'text-gray-600'}`}>
                                                        {cat.icon}
                                                    </div>
                                                    <span className={`text-[10px] font-black uppercase tracking-widest leading-tight ${active ? 'text-white' : 'text-gray-500'}`}>{cat.title}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {selectedServices.size > 0 ? (
                                <div className="flex flex-col lg:flex-row gap-12">
                                    {/* Main Content Area */}
                                    <div className="flex-grow">
                                        {/* Progress Dashboard */}
                                        <div className="mb-12 bg-gray-900/40 border-2 border-white/5 rounded-[2rem] p-8 backdrop-blur-md">
                                            <div className="flex justify-between items-end mb-5">
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.4em] mb-2">Requirement Progress</span>
                                                    <h3 className="text-xl font-black text-white uppercase tracking-tight">Phase Completion</h3>
                                                </div>
                                                <span className="text-2xl font-black text-brand-gold">{Math.round(progress)}%</span>
                                            </div>
                                            <div className="w-full bg-gray-800/50 h-3 rounded-full overflow-hidden p-0.5 shadow-inner">
                                                <div 
                                                    className="bg-brand-gold h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(212,175,55,0.4)]" 
                                                    style={{ width: `${progress}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        {/* Dynamic Modules List */}
                                        <div className="space-y-4">
                                            {/* Civil */}
                                            {selectedServices.has('civil') && (
                                            <AccordionItem
                                                title="Civil Structure"
                                                icon={<CivilIcon />}
                                                isOpen={openAccordion === 'civil'}
                                                onToggle={() => handleToggleAccordion('civil')}
                                                cost={costs.civil && costs.civil.max > 0 ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div><label className={labelClass}>Plot/Slab Area (Sq. Ft.)</label><input type="number" name="civil_area" value={inputs.civil_area} onChange={handleChange} className={inputClass} placeholder="50x30 = 1500" /></div>
                                                    <div><label className={labelClass}>Total Floors</label><input type="number" name="civil_floors" value={inputs.civil_floors} onChange={handleChange} className={inputClass} placeholder="1" /></div>
                                                    <div className="md:col-span-2"><label className={labelClass}>Construction Material Class</label><select name="civil_grade" value={inputs.civil_grade} onChange={handleChange} className={inputClass}><option value="standard">Standard (Basic Materials)</option><option value="premium">Premium (Branded Materials)</option><option value="luxury">Luxury (High-end Materials)</option></select></div>
                                                </div>
                                            </AccordionItem>
                                            )}

                                            {/* Flooring */}
                                            {selectedServices.has('flooring') && (
                                            <AccordionItem
                                                title="Flooring & Surface"
                                                icon={<FlooringIcon />}
                                                isOpen={openAccordion === 'flooring'}
                                                onToggle={() => handleToggleAccordion('flooring')}
                                                cost={costs.flooring && costs.flooring.max > 0 ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div><label className={labelClass}>Installation Area (Sq. Ft.)</label><input type="number" name="flooring_area" value={inputs.flooring_area} onChange={handleChange} className={inputClass} placeholder="Carpet Area" /></div>
                                                    <div><label className={labelClass}>Material Specification</label><select name="flooring_type" value={inputs.flooring_type} onChange={handleChange} className={inputClass}><option value="vitrified">Vitrified Tiles</option><option value="marble">Indian Marble</option><option value="granite">Granite</option></select></div>
                                                </div>
                                            </AccordionItem>
                                            )}
                                            
                                            {/* Waterproofing */}
                                            {selectedServices.has('waterproofing') && (
                                            <AccordionItem
                                                title="Waterproofing System"
                                                icon={<WaterproofingIcon />}
                                                isOpen={openAccordion === 'waterproofing'}
                                                onToggle={() => handleToggleAccordion('waterproofing')}
                                                cost={costs.waterproofing && costs.waterproofing.max > 0 ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div><label className={labelClass}>Protection Area (Sq. Ft.)</label><input type="number" name="waterproofing_area" value={inputs.waterproofing_area} onChange={handleChange} className={inputClass} placeholder="Roof/Baths" /></div>
                                                    <div><label className={labelClass}>Shield Method</label><select name="waterproofing_type" value={inputs.waterproofing_type} onChange={handleChange} className={inputClass}><option value="chemical">Chemical Coating</option><option value="membrane">Membrane Sheet</option></select></div>
                                                </div>
                                            </AccordionItem>
                                            )}

                                            {/* Plumbing */}
                                            {selectedServices.has('plumbing') && (
                                            <AccordionItem
                                                title="Plumbing & Sanitary"
                                                icon={<PlumbingIcon />}
                                                isOpen={openAccordion === 'plumbing'}
                                                onToggle={() => handleToggleAccordion('plumbing')}
                                                cost={costs.plumbing && costs.plumbing.max > 0 ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div><label className={labelClass}>Bathrooms Count</label><input type="number" name="plumbing_bathrooms" value={inputs.plumbing_bathrooms} onChange={handleChange} className={inputClass} placeholder="e.g. 2" /></div>
                                                    <div><label className={labelClass}>Kitchens Count</label><input type="number" name="plumbing_kitchens" value={inputs.plumbing_kitchens} onChange={handleChange} className={inputClass} placeholder="e.g. 1" /></div>
                                                    <div className="md:col-span-2"><label className={labelClass}>Fixture Quality</label><select name="plumbing_fixture_type" value={inputs.plumbing_fixture_type} onChange={handleChange} className={inputClass}><option value="basic">Standard ISI</option><option value="mid">Mid-Range (Jaguar/Cera)</option><option value="premium">Luxury (Kohler)</option></select></div>
                                                </div>
                                            </AccordionItem>
                                            )}

                                            {/* Electrical */}
                                            {selectedServices.has('electrical') && (
                                            <AccordionItem
                                                title="Electrical Network"
                                                icon={<ElectricalIcon />}
                                                isOpen={openAccordion === 'electrical'}
                                                onToggle={() => handleToggleAccordion('electrical')}
                                                cost={costs.electrical && costs.electrical.max > 0 ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div><label className={labelClass}>Floor Coverage (Sq. Ft.)</label><input type="number" name="electrical_area" value={inputs.electrical_area} onChange={handleChange} className={inputClass} placeholder="Total Built-up" /></div>
                                                    <div><label className={labelClass}>Hardware Class</label><select name="electrical_fixture_type" value={inputs.electrical_fixture_type} onChange={handleChange} className={inputClass}><option value="basic">Standard (Anchor)</option><option value="mid">Premium (Havells)</option><option value="premium">Automation Ready</option></select></div>
                                                </div>
                                            </AccordionItem>
                                            )}

                                            {/* False Ceiling */}
                                            {selectedServices.has('falseCeiling') && (
                                            <AccordionItem
                                                title="Ceiling Design"
                                                icon={<FalseCeilingIcon />}
                                                isOpen={openAccordion === 'falseCeiling'}
                                                onToggle={() => handleToggleAccordion('falseCeiling')}
                                                cost={costs.falseCeiling && costs.falseCeiling.max > 0 ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div><label className={labelClass}>Ceiling Area (Sq. Ft.)</label><input type="number" name="falseCeiling_area" value={inputs.falseCeiling_area} onChange={handleChange} className={inputClass} placeholder="To be covered" /></div>
                                                    <div><label className={labelClass}>Module Material</label><select name="falseCeiling_type" value={inputs.falseCeiling_type} onChange={handleChange} className={inputClass}><option value="pop">POP (Plaster)</option><option value="gypsum">Gypsum Board</option><option value="pvc">PVC Finish</option></select></div>
                                                </div>
                                            </AccordionItem>
                                            )}

                                            {/* Painting */}
                                            {selectedServices.has('painting') && (
                                            <AccordionItem
                                                title="Paint & Polish"
                                                icon={<PaintingIcon />}
                                                isOpen={openAccordion === 'painting'}
                                                onToggle={() => handleToggleAccordion('painting')}
                                                cost={costs.painting && costs.painting.max > 0 ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div><label className={labelClass}>Wall Surface Area (Sq. Ft.)</label><input type="number" name="painting_area" value={inputs.painting_area} onChange={handleChange} className={inputClass} placeholder="Floor Area x 3" /></div>
                                                    <div><label className={labelClass}>Finish Level</label><select name="painting_type" value={inputs.painting_type} onChange={handleChange} className={inputClass}><option value="distemper">Basic Distemper</option><option value="emulsion">Standard Emulsion</option><option value="plastic">Luxury Plastic Paint</option></select></div>
                                                </div>
                                            </AccordionItem>
                                            )}

                                            {/* Exterior */}
                                            {selectedServices.has('exterior') && (
                                            <AccordionItem
                                                title="Exterior Works"
                                                icon={<ExteriorIcon />}
                                                isOpen={openAccordion === 'exterior'}
                                                onToggle={() => handleToggleAccordion('exterior')}
                                                cost={costs.exterior && costs.exterior.max > 0 ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div><label className={labelClass}>Wall Length (RFT)</label><input type="number" name="exterior_wall_length" value={inputs.exterior_wall_length} onChange={handleChange} className={inputClass} placeholder="Boundary Line" /></div>
                                                    <div><label className={labelClass}>Gate Configuration</label><select name="exterior_gate_type" value={inputs.exterior_gate_type} onChange={handleChange} className={inputClass}><option value="manual">Manual MS Gate</option><option value="automatic">Automatic Motorized</option></select></div>
                                                </div>
                                            </AccordionItem>
                                            )}

                                            {/* Permits */}
                                            {selectedServices.has('permits') && (
                                            <AccordionItem
                                                title="Legal & Surveys"
                                                icon={<PermitsIcon />}
                                                isOpen={openAccordion === 'permits'}
                                                onToggle={() => handleToggleAccordion('permits')}
                                                cost={costs.permits && (costs.permits.min > 0 || inputs.permits_boringPoint) ? 'Ready' : 'Pending'}
                                            >
                                                <div className="space-y-8">
                                                    <div className="flex items-center gap-4 bg-gray-800/30 p-4 rounded-2xl border border-white/5">
                                                        <input type="checkbox" name="permits_boringPoint" checked={inputs.permits_boringPoint} onChange={handleChange} className="h-6 w-6 text-brand-gold bg-gray-900 border-gray-700 rounded-lg" />
                                                        <label className="text-white font-bold uppercase text-xs tracking-widest">Ground Water Survey (Boring Point)</label>
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-4 bg-gray-800/30 p-4 rounded-2xl border border-white/5 mb-6">
                                                            <input type="checkbox" name="permits_diversion" checked={inputs.permits_diversion} onChange={handleChange} className="h-6 w-6 text-brand-gold bg-gray-900 border-gray-700 rounded-lg" />
                                                            <label className="text-white font-bold uppercase text-xs tracking-widest">Land Diversion Consultancy</label>
                                                        </div>
                                                        {inputs.permits_diversion && (
                                                            <div className="pl-12 animate-fade-in"><label className={labelClass}>Total Land Area (Sq. Ft.)</label><input type="number" name="permits_diversion_area" value={inputs.permits_diversion_area} onChange={handleChange} className={inputClass} placeholder="e.g. 5000" /></div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-4 bg-gray-800/30 p-4 rounded-2xl border border-white/5 mb-6">
                                                            <input type="checkbox" name="permits_permission" checked={inputs.permits_permission} onChange={handleChange} className="h-6 w-6 text-brand-gold bg-gray-900 border-gray-700 rounded-lg" />
                                                            <label className="text-white font-bold uppercase text-xs tracking-widest">Corporation Building Permission</label>
                                                        </div>
                                                        {inputs.permits_permission && (
                                                            <div className="pl-12 animate-fade-in"><label className={labelClass}>Built-up Area (Sq. Ft.)</label><input type="number" name="permits_permission_area" value={inputs.permits_permission_area} onChange={handleChange} className={inputClass} placeholder="e.g. 2000" /></div>
                                                        )}
                                                    </div>
                                                </div>
                                            </AccordionItem>
                                            )}

                                            {/* Add-ons */}
                                            {selectedServices.has('addons') && (
                                            <AccordionItem
                                                title="Luxury Add-ons"
                                                icon={<AddonsIcon />}
                                                isOpen={openAccordion === 'addons'}
                                                onToggle={() => handleToggleAccordion('addons')}
                                                cost={costs.addons && costs.addons.min > 0 ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                    <div className="flex items-center gap-4 bg-gray-800/30 p-5 rounded-2xl border border-white/5">
                                                        <input type="checkbox" name="addon_modularKitchen" checked={inputs.addon_modularKitchen} onChange={handleChange} className="h-6 w-6 text-brand-gold bg-gray-900 border-gray-700 rounded-lg" />
                                                        <label className="text-white font-black uppercase text-[9px] tracking-[0.2em]">Kitchen Interior</label>
                                                    </div>
                                                    <div className="flex items-center gap-4 bg-gray-800/30 p-5 rounded-2xl border border-white/5">
                                                        <input type="checkbox" name="addon_wardrobes" checked={inputs.addon_wardrobes} onChange={handleChange} className="h-6 w-6 text-brand-gold bg-gray-900 border-gray-700 rounded-lg" />
                                                        <label className="text-white font-black uppercase text-[9px] tracking-[0.2em]">Designer Wardrobes</label>
                                                    </div>
                                                    <div className="flex items-center gap-4 bg-gray-800/30 p-5 rounded-2xl border border-white/5">
                                                        <input type="checkbox" name="addon_homeAutomation" checked={inputs.addon_homeAutomation} onChange={handleChange} className="h-6 w-6 text-brand-gold bg-gray-900 border-gray-700 rounded-lg" />
                                                        <label className="text-white font-black uppercase text-[9px] tracking-[0.2em]">Home Automation</label>
                                                    </div>
                                                </div>
                                            </AccordionItem>
                                            )}

                                            {/* Valuation */}
                                            {selectedServices.has('valuation') && (
                                            <AccordionItem
                                                title="Property Valuation"
                                                icon={<ValuationIcon />}
                                                isOpen={openAccordion === 'valuation'}
                                                onToggle={() => handleToggleAccordion('valuation')}
                                                cost={costs.valuation && (costs.valuation.min > 0) ? 'Ready' : 'Pending'}
                                            >
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <div>
                                                        <label className={labelClass}>Valuation Type</label>
                                                        <select name="valuation_type" value={inputs.valuation_type} onChange={handleChange} className={inputClass}>
                                                            <option value="property">Market Valuation (Standard)</option>
                                                            <option value="bank">Bank Valuation (Loan Purpose)</option>
                                                            <option value="technical">Technical Valuation (Detailed)</option>
                                                        </select>
                                                    </div>
                                                    {inputs.valuation_type === 'technical' && (
                                                        <div className="animate-fade-in">
                                                            <label className={labelClass}>Property Area (Sq. Ft.)</label>
                                                            <input type="number" name="valuation_area" value={inputs.valuation_area} onChange={handleChange} className={inputClass} placeholder="Total Plot Area" />
                                                        </div>
                                                    )}
                                                </div>
                                            </AccordionItem>
                                            )}
                                        </div>
                                    </div>

                                    {/* Summary Sidebar */}
                                    <aside className="w-full lg:w-96 shrink-0">
                                        <EstimationSummary costs={costs} categories={CATEGORIES} onGetEstimate={handleGetEstimate} />
                                    </aside>
                                </div>
                            ) : (
                                projectType === 'renovation' && (
                                    <div className="text-center py-32 bg-gray-900/20 border-2 border-dashed border-white/5 rounded-[4rem] animate-fade-in">
                                        <div className="text-4xl mb-6 opacity-30">🖱️</div>
                                        <p className="text-gray-600 font-black uppercase tracking-[0.3em] text-sm">Please Activate At Least One Module Above</p>
                                    </div>
                                )
                            )}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Estimator;