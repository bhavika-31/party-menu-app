import logo from "./logo.svg";
import "./App.css";
import Feedback from "./Component/Feedback";
import GoogleSuggestion from "./Component/GoogleSuggestion";
import Cashwithdraw from "./Component/Cashwithdraw";
import Gallery from "./Component/Gallery";
import Capitals from "./Component/Capitals";
import AppStore from "./Component/AppStore";
import CoinToss from "./Component/CoinToss";
import Appreview from "./Component/Appreview";
import ContactsItem from "./Component/ContactsItem";
import CommentsItem from "./Component/CommentsItem";
import AppItem from "./Component/AppItem";
import Appointments from "./Component/Appointments";
import Money from "./Component/Money";
import EmojiGame from "./Component/ClockApp";
import ClockApp from "./Component/ClockApp";
import StopWatch from "./Component/StopWatch";
import StopWatchTimer from "./Component/StopWatchTimer";
import Faqapp from "./Component/Faqapp";
import PasswordManage from "./Component/PasswordManage";
import MatchGame from "./Component/MatchGame";
import CryptocurrencyTracker from "./Component/CryptocurrencyTracker";
// import Responsivepage from "./Component/Responsivepage";

// const resources = {
//   emojis: [
//     {
//       id: 0,
//       name: "Sad",
//       imageUrl: "https://assets.ccbp.in/frontend/react-js/sad-emoji-img.png",
//     },
//     {
//       id: 1,
//       name: "None",
//       imageUrl: "https://assets.ccbp.in/frontend/react-js/none-emoji-img.png",
//     },
//     {
//       id: 2,
//       name: "Happy",
//       imageUrl: "https://assets.ccbp.in/frontend/react-js/happy-emoji-img.png",
//     },
//   ],
//   loveEmojiUrl: "https://assets.ccbp.in/frontend/react-js/love-emoji-img.png",
// };
// const faqsList = [
//   {
//     id: 0,
//     questionText: "What is IRC?",
//     answerText:
//       "IRC is an Industry Ready Certification that represents your readiness for a job with the necessary skills.",
//   },
//   {
//     id: 1,
//     questionText: "What is the medium of instruction?",
//     answerText:
//       "The courses would be delivered in English and Telugu. The program will be available in more vernacular languages soon.",
//   },
//   {
//     id: 2,
//     questionText:
//       "Is there an EMI option to pay the fee for CCBP Tech 4.0 Intensive?",
//     answerText:
//       "Yes, EMI support is available for credit cards. Please select EMI option while making payment for more information.",
//   },
//   {
//     id: 3,
//     questionText: "How will my doubts be cleared? What is the mechanism?",
//     answerText:
//       "You can ask your doubts in the discussions section and course mentor will answer them. You can also see the doubts asked by other students.",
//   },
// ];

function App() {
  return (
    <div className="App">
      <CryptocurrencyTracker />
      {/* <MatchGame /> */}
      {/* <PasswordManage /> */}
      {/* <Faqapp faqsList={faqsList} /> */}
      {/* <StopWatchTimer /> */}
      {/* <StopWatch /> */}
      {/* <ClockApp /> */}
      {/* <EmojiGame /> */}
      {/* <Money /> */}
      {/* <Appointments /> */}
      {/* <CommentsItem /> */}
      {/* <ContactsItem /> */}
      {/* <Appreview /> */}
      {/* <CoinToss /> */}
      {/* <AppStore /> */}
      {/* <Capitals /> */}
      {/* <Gallery /> */}
      {/* <Responsivepage /> */}
      {/* <GoogleSuggestion /> */}
      {/* <Cashwithdraw /> */}
    </div>
  );
}

/* <Feedback resources={resources} />; */

export default App;
