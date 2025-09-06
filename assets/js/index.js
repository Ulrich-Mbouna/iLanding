import UIkit, {util} from "uikit";
import Icons from "uikit/dist/js/uikit-icons";

UIkit.use(Icons);


console.log(util)
// const notif = UIkit.notification({
//     timeout: 3000, status: "success", message: "Mais didonc", pos: "top-right",
// })
// util.Animation.in(notif.$el, "uk-animation-slide-bottom", 600, "ease-in");

const heroLeft = util.$(".hero-left");
const heroRight = util.$(".hero-right");

util.Animation.in(heroLeft, "uk-animation-slide-bottom-medium", 800, "ease-in-out");
util.Animation.in(heroRight, "uk-animation-scale-down", 800, "ease-in-out");

