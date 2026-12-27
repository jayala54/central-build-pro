import React from 'react';

const Home = React.lazy(() => import('./pages/Home'));
const Services = React.lazy(() => import('./pages/Services'));
const Projects = React.lazy(() => import('./pages/Projects'));
const About = React.lazy(() => import('./pages/About'));
const OrangeCountySBE = React.lazy(() => import('./pages/OrangeCountySBE'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Blog = React.lazy(() => import('./pages/Blog'));
const TacoBellRepipeKissimmee = React.lazy(() => import('./pages/TacoBellRepipeKissimmee'));
// Service Pages
const CustomHomes = React.lazy(() => import('./pages/CustomHomes'));
const KitchenRemodeling = React.lazy(() => import('./pages/KitchenRemodeling'));
const BathroomRemodeling = React.lazy(() => import('./pages/BathroomRemodeling'));
const FlooringInstallation = React.lazy(() => import('./pages/FlooringInstallation'));
const WholeHomeRenovations = React.lazy(() => import('./pages/WholeHomeRenovations'));
const RoomAdditions = React.lazy(() => import('./pages/RoomAdditions'));
const Commercial = React.lazy(() => import('./pages/Commercial'));
const CommercialBuildouts = React.lazy(() => import('./pages/CommercialBuildouts'));
const CommercialRenovations = React.lazy(() => import('./pages/CommercialRenovations'));
const Demolition = React.lazy(() => import('./pages/Demolition'));
const MetalBuildings = React.lazy(() => import('./pages/MetalBuildings'));
const ADUConstruction = React.lazy(() => import('./pages/ADUConstruction'));
const RetailRestaurantBuildouts = React.lazy(() => import('./pages/RetailRestaurantBuildouts'));
const OfficeProfessionalBuildouts = React.lazy(() => import('./pages/OfficeProfessionalBuildouts'));
const CompleteDemolition = React.lazy(() => import('./pages/CompleteDemolition'));
const SelectiveDemolition = React.lazy(() => import('./pages/SelectiveDemolition'));
const WaterDamageRehabilitation = React.lazy(() => import('./pages/WaterDamageRehabilitation'));
const CustomSteelBrackets = React.lazy(() => import('./pages/CustomSteelBrackets'));
const CustomSteelGates = React.lazy(() => import('./pages/CustomSteelGates'));
// Location Pages
const ServiceAreaOrlando = React.lazy(() => import('./pages/ServiceAreaOrlando'));
const ServiceAreaWinterPark = React.lazy(() => import('./pages/ServiceAreaWinterPark'));
const ServiceAreaLakeMary = React.lazy(() => import('./pages/ServiceAreaLakeMary'));
const ServiceAreaKissimmee = React.lazy(() => import('./pages/ServiceAreaKissimmee'));
const ServiceAreaSaintCloud = React.lazy(() => import('./pages/ServiceAreaSaintCloud'));
const ServiceAreaSanford = React.lazy(() => import('./pages/ServiceAreaSanford'));
const ServiceAreaOviedo = React.lazy(() => import('./pages/ServiceAreaOviedo'));
const ServiceAreaClermont = React.lazy(() => import('./pages/ServiceAreaClermont'));
const ServiceAreaWinterGarden = React.lazy(() => import('./pages/ServiceAreaWinterGarden'));
const ServiceAreaWindermere = React.lazy(() => import('./pages/ServiceAreaWindermere'));
const ServiceAreaAltamonteSprings = React.lazy(() => import('./pages/ServiceAreaAltamonteSprings'));
const ServiceAreaLakeNona = React.lazy(() => import('./pages/ServiceAreaLakeNona'));
const ServiceAreaDrPhillips = React.lazy(() => import('./pages/ServiceAreaDrPhillips'));
// Landing Pages
const FreeQuote = React.lazy(() => import('./pages/FreeQuote'));
// Legal Pages
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = React.lazy(() => import('./pages/TermsOfService'));


export const PAGES = {
    "Home": Home,
    "Services": Services,
    "Projects": Projects,
    "About": About,
    "OrangeCountySBE": OrangeCountySBE,
    "Contact": Contact,
    "Blog": Blog,
    "commercial-remodel-kissimmee-taco-bell": TacoBellRepipeKissimmee,
    // Service Pages
    "CustomHomes": CustomHomes,
    "KitchenRemodeling": KitchenRemodeling,
    "BathroomRemodeling": BathroomRemodeling,
    "FlooringInstallation": FlooringInstallation,
    "WholeHomeRenovations": WholeHomeRenovations,
    "RoomAdditions": RoomAdditions,
    "Commercial": Commercial,
    "CommercialBuildouts": CommercialBuildouts,
    "CommercialRenovations": CommercialRenovations,
    "Demolition": Demolition,
    "MetalBuildings": MetalBuildings,
    "ADUConstruction": ADUConstruction,
    "RetailRestaurantBuildouts": RetailRestaurantBuildouts,
    "OfficeProfessionalBuildouts": OfficeProfessionalBuildouts,
    "CompleteDemolition": CompleteDemolition,
    "SelectiveDemolition": SelectiveDemolition,
    "WaterDamageRehabilitation": WaterDamageRehabilitation,
    "CustomSteelBrackets": CustomSteelBrackets,
    "CustomSteelGates": CustomSteelGates,
    // Location Pages
    "ServiceAreaOrlando": ServiceAreaOrlando,
    "ServiceAreaWinterPark": ServiceAreaWinterPark,
    "ServiceAreaLakeMary": ServiceAreaLakeMary,
    "ServiceAreaKissimmee": ServiceAreaKissimmee,
    "ServiceAreaSaintCloud": ServiceAreaSaintCloud,
    "ServiceAreaSanford": ServiceAreaSanford,
    "ServiceAreaOviedo": ServiceAreaOviedo,
    "ServiceAreaClermont": ServiceAreaClermont,
    "ServiceAreaWinterGarden": ServiceAreaWinterGarden,
    "ServiceAreaWindermere": ServiceAreaWindermere,
    "ServiceAreaAltamonteSprings": ServiceAreaAltamonteSprings,
    "ServiceAreaLakeNona": ServiceAreaLakeNona,
    "ServiceAreaDrPhillips": ServiceAreaDrPhillips,
    // Landing Pages
    "FreeQuote": FreeQuote,
    // Legal Pages
    "PrivacyPolicy": PrivacyPolicy,
    "TermsOfService": TermsOfService,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
};
