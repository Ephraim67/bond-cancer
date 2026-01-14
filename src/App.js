import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from './Screens/Home';
import Fundraise from "./Screens/Fundraise"
import About from './Screens/About';
import WhatWeDo from './Screens/WhatWeDo';
import Privacy from './Screens/Privacy';
import Partners from "./Screens/Partners"
import PartnerDetails from './Screens/PartnerDetails';
import Feedback from './Screens/Feedback';
import News from './Screens/News';
import Working from './Screens/Working';
import Contact from './Components/Contact';
import TeamMember from './Screens/TeamMembers';
import Online from "./Screens/Online";
import Nominate from "./Screens/Nominate";
import Community from "./Screens/Community"
import Help from "./Screens/Help";
import Ways from './Screens/Ways';
import Donatetwo from "./Screens/Donatetwo"
import Donatethree from "./Screens/Donatethree";
import Donatefour from "./Screens/Donatefour"
import RegistrationPartner from "./Screens/RegistrationPartner"
import Volunteer from "./Screens/Volunteer";
import Handbook from "./Screens/Handbook";
import Signup from './Screens/Signup';
import DashboardMatch from './Dashboard/DashScreens/DashboardMatch';

import OrganizeEvent from './Screens/OrganizeEvent';
import FundRegistration from './Screens/FundRegistration';
import FindEvent from './Screens/FindEvent';
import OnlineCommunity from './Screens/OnlineCommunity';
import PrivateUpdate from './Screens/PrivateUpdate';
import DashboardHome from './Dashboard/DashScreens/DashboardHome';
import DashboardProfile from './Dashboard/DashScreens/DashboardProfile';
import DashChat from './Dashboard/DashScreens/DashChat';
import NotificationsScreen from './Dashboard/DashComponents/NotificationsScreen';
import VolunteerDashboard from './Volunteer/VounteerSreens/VolunteerDashboard';
import VolunteerChat from './Volunteer/VounteerSreens/VolunteerChat';
import Login from './Screens/Login';
import Journey from './Screens/Journey';
import VolunteerMatch from "./Volunteer/VounteerSreens/VolunteerMatch";
import Volunteerprofile from "./Volunteer/VounteerSreens/VolunteerProfile";
import AdminHome from './AdminDashboard/AdminScreens/AdminHome';
import TotalPatients from './AdminDashboard/AdminScreens/TotalPatients';
import AddnewPatient from './AdminDashboard/AdminScreens/AddnewPatient';
import AddPatientProfile from "./AdminDashboard/AdminScreens/AddPatientProfile";
import CancerTypesPage from './Screens/CancerTypesPage';
import DonationPage from './Screens/DonationPage';
import TotalMatch from './AdminDashboard/AdminScreens/TotalMatch';
import AddNewMatch from './AdminDashboard/AdminScreens/AddNewMatch';
import TotalVolunteer from './AdminDashboard/AdminScreens/TotalVolunteer';
import AddNewVolunteer from './AdminDashboard/AdminScreens/AddNewVolunteer';
import AddVolunteerProfile from './AdminDashboard/AdminScreens/AddVolunteerProfile';
import MessagesScreen from './AdminDashboard/AdminScreens/MessagesScreen';
import AdminReport from './AdminDashboard/AdminScreens/AdminReport';
import GenerateReport from './AdminDashboard/AdminScreens/GenerateReport';
import ReportGraph from './AdminDashboard/AdminScreens/ReportGraph';
function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Fundraise' element={<Fundraise/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/what-we-do' element={<WhatWeDo/>}/>
        <Route path='/Privacy' element={<Privacy/>}/>
        <Route path='/Partners' element={<Partners/>}/>
        <Route path='/PartnerDetails' element={<PartnerDetails/>}/>
        <Route path='/Feedback' element={<Feedback/>}/>
        <Route path='/news' element={<News/>}/>
        <Route path='/journey' element={<Journey/>}/>
        <Route path='/cancer-types' element={<CancerTypesPage/>}/>
        <Route path='/donation-page' element={<DonationPage/>}/>
        <Route path='/working' element={<Working/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/meet-the-team' element={<TeamMember/>}/>
        <Route path='/online' element={<Online/>}/>
        <Route path='/Nominate' element={<Nominate/>}/>
        <Route path='/Community' element={<Community/>}/>
        <Route path='/Help' element={<Help/>}/>
        <Route path="/Ways" element={<Ways/>}></Route>
        <Route path="/Donatetwo" element={<Donatetwo/>}></Route>
        <Route path="/Donatethree" element={<Donatethree/>}></Route>
        <Route path="/Donatefour" element={<Donatefour/>}></Route>
        <Route path="/Volunteer" element={<Volunteer/>}></Route>
        <Route path="/RegistrationPartner" element={<RegistrationPartner/>}></Route>
        <Route path="/Handbook" element={<Handbook/>}></Route>
        <Route path="/signup" element={<Signup/>}></Route>
        <Route path='/login' element={<Login/>}/>
        <Route path='/organize' element={<OrganizeEvent/>}/>
        <Route path='/fund-registration' element={<FundRegistration/>}/>
        <Route path='/find-event' element={<FindEvent/>}/>
        <Route path='/online-community' element={<OnlineCommunity/>}/>
        <Route path='/private-update' element={<PrivateUpdate/>}/>
        <Route path='/dashboard' element={<DashboardHome/>}/>
        <Route path='/dashboardprofile' element={<DashboardProfile/>}/>
        <Route path='/dashboardchat' element={<DashChat/>}/>
        <Route path='/dashboardnotify' element={<NotificationsScreen/>}/>
        <Route path='/dashboardmatch' element={<DashboardMatch/>}/>
        <Route path='/volunteerHome' element={<VolunteerDashboard/>}/>
        <Route path='/volunteerChat' element={<VolunteerChat/>}/>
        <Route path='/volunteermatch' element={<VolunteerMatch/>}/>
        <Route path='/volunteerprofile' element={<Volunteerprofile/>}/>
        <Route path="/adminhome" element={<AdminHome />}/>
        <Route path="/totalpatients" element={<TotalPatients />}/>
        <Route path="/addnewpatient"  element={<AddnewPatient/>}></Route>
        <Route path="/addpatientprofile" element={<AddPatientProfile />}></Route>
        <Route path="/totalmatch" element={<TotalMatch />}/>
        <Route path="/addnewmatch"  element={<AddNewMatch/>}></Route>
        <Route path="/total-volunteer"  element={<TotalVolunteer/>}></Route>
        <Route path="/add-new-volunteer"  element={<AddNewVolunteer/>}></Route>
        <Route path="/add-volunteer-profile"  element={<AddVolunteerProfile/>}></Route>
        <Route path="/admin-chat"  element={<MessagesScreen/>}></Route>
        <Route path="/admin-report"  element={<AdminReport/>}></Route>
        <Route path="/new-report"  element={<GenerateReport/>}></Route>
        <Route path="/report-graph"  element={<ReportGraph/>}></Route>

      </Routes>
    </div>
  );
}

export default App;
