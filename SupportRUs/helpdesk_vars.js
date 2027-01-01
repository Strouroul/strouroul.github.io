

let alerts_show_already=[];
let intro_toast_alerts_json = {
    days: 0,
    hrs: 0,
    mins: 5,
    secs: 0
};

let helpdesk_schedule_types={
    'onshift':'zammad',
    'afterhours':'rocketchat'
}


let allowed_helpdesk_options = {
    rocketchat: {},
    zammad: {

    }
}
let helpdesk_city = 'Ottawa';
let during_shift = false;



//let helpdesk_type =                 'rocketchat'; //   'zammad';   // 


//let helpdesk_type=              'rocketchat';// 'zammad'; // 
let helpdesk_timezone ='';// 'Africa/Cairo';

let helpdesk_type =helpdesk_schedule_types.afterhours; // 'rocketchat'; //default then override at timezone !!



const helpdesk_schedule = {
    from: {
        hr: 8,
        min: 0,
        sec: 0
    },
    to: {
        hr: 8,
        min: 0,
        sec: 0
    }
};
/*
function get_helpdesk_schedule_text() {
    function format_time(time) {
        return [time.hr, time.min, time.sec]
            .map(value => String(value).padStart(2, '0'))
            .join(':');
    }

    const timezone_name =// helpdesk_timezone.replace(/_/g, ' ') +" ("+
    helpdesk_timezones[helpdesk_city].name
    //+")"
    ;

    return `From ${format_time(helpdesk_schedule.from)} ` +
        `to ${format_time(helpdesk_schedule.to)} ` +
        `(${helpdesk_city}/${helpdesk_country} — ${timezone_name} / ${helpdesk_timezones[helpdesk_city].gmt||''})`;
}*/
function get_helpdesk_schedule_text() {

    function format_time(time) {
        return [time.hr, time.min, time.sec]
            .map(value => String(value).padStart(2, '0'))
            .join(':');
    }

    const timezone_name = helpdesk_timezones[helpdesk_city].name;

    const from =
        helpdesk_schedule.from.hr * 3600 +
        helpdesk_schedule.from.min * 60 +
        helpdesk_schedule.from.sec;

    const to =
        helpdesk_schedule.to.hr * 3600 +
        helpdesk_schedule.to.min * 60 +
        helpdesk_schedule.to.sec;

    const schedule_text = from === to
        ? '24/7 — Always Available'
        : `During Shift (From ${format_time(helpdesk_schedule.from)} to ${format_time(helpdesk_schedule.to)})`;

    return `${schedule_text} (${helpdesk_city}/${helpdesk_country} — ${timezone_name} / ${helpdesk_timezones[helpdesk_city].gmt || ''})`;
}

///////////////////////////////////////////////////////////////////////////////////////////////
let helpDesk_SYSTEM_CONFIG = {
    title: '<strong>Chat </strong> with an expert from github!',
    background: '#3290a8',
    fontSize: '12px',
    chatId: 2,
    show: true,
    //host:'https://helpdesk.ishopper.info/ws',
    host: 'wss://helpdesk.ishopper.info/ws',
    debug: false,
    cssUrl: 'https://helpdesk.ishopper.info/assets/chat/chat.css'
};



const helpdesk_timezones = {
    "Cairo": {
        timezone: "Africa/Cairo",
        name: "EET",
        country: "Egypt",
        gmt: "GMT+2 / GMT+3"
    },
    "Ottawa": {
        timezone: "America/Toronto",
        name: "EST",
        country: "Canada",
        gmt: "GMT-5 / GMT-4"
    },
    "Montreal": {
        timezone: "America/Toronto",
        name: "EST",
        country: "Canada",
        gmt: "GMT-5 / GMT-4"
    },
    "Toronto": {
        timezone: "America/Toronto",
        name: "EST",
        country: "Canada",
        gmt: "GMT-5 / GMT-4"
    },
    "Vancouver": {
        timezone: "America/Vancouver",
        name: "PST",
        country: "Canada",
        gmt: "GMT-8 / GMT-7"
    },
    "Edmonton": {
        timezone: "America/Edmonton",
        name: "MST",
        country: "Canada",
        gmt: "GMT-7 / GMT-6"
    },
    "Calgary": {
        timezone: "America/Edmonton",
        name: "MST",
        country: "Canada",
        gmt: "GMT-7 / GMT-6"
    },
    "Winnipeg": {
        timezone: "America/Winnipeg",
        name: "CST",
        country: "Canada",
        gmt: "GMT-6 / GMT-5"
    },
    "Halifax": {
        timezone: "America/Halifax",
        name: "AST",
        country: "Canada",
        gmt: "GMT-4 / GMT-3"
    },
    "Regina": {
        timezone: "America/Regina",
        name: "CST",
        country: "Canada",
        gmt: "GMT-6"
    },
    "St. John's": {
        timezone: "America/St_Johns",
        name: "NST",
        country: "Canada",
        gmt: "GMT-3:30 / GMT-2:30"
    },
    "Chicago": {
        timezone: "America/Chicago",
        name: "CST",
        country: "USA",
        gmt: "GMT-6 / GMT-5"
    },
    "New York": {
        timezone: "America/New_York",
        name: "EST",
        country: "USA",
        gmt: "GMT-5 / GMT-4"
    },
    "Los Angeles": {
        timezone: "America/Los_Angeles",
        name: "PST",
        country: "USA",
        gmt: "GMT-8 / GMT-7"
    },
    "Miami": {
        timezone: "America/New_York",
        name: "EST",
        country: "USA",
        gmt: "GMT-5 / GMT-4"
    },
    "Denver": {
        timezone: "America/Denver",
        name: "MST",
        country: "USA",
        gmt: "GMT-7 / GMT-6"
    },
    "Phoenix": {
        timezone: "America/Phoenix",
        name: "MST",
        country: "USA",
        gmt: "GMT-7"
    },
    "London": {
        timezone: "Europe/London",
        name: "GMT",
        country: "United Kingdom",
        gmt: "GMT+0 / GMT+1"
    },
    "Paris": {
        timezone: "Europe/Paris",
        name: "CET",
        country: "France",
        gmt: "GMT+1 / GMT+2"
    },
    "Berlin": {
        timezone: "Europe/Berlin",
        name: "CET",
        country: "Germany",
        gmt: "GMT+1 / GMT+2"
    },
    "Dubai": {
        timezone: "Asia/Dubai",
        name: "GST",
        country: "United Arab Emirates",
        gmt: "GMT+4"
    },
    "Riyadh": {
        timezone: "Asia/Riyadh",
        name: "AST",
        country: "Saudi Arabia",
        gmt: "GMT+3"
    },
    "Doha": {
        timezone: "Asia/Qatar",
        name: "AST",
        country: "Qatar",
        gmt: "GMT+3"
    },
    "Istanbul": {
        timezone: "Europe/Istanbul",
        name: "TRT",
        country: "Turkey",
        gmt: "GMT+3"
    },
    "Sydney": {
        timezone: "Australia/Sydney",
        name: "AEST",
        country: "Australia",
        gmt: "GMT+10 / GMT+11"
    },
    "UTC": {
        timezone: "UTC",
        name: "UTC",
        country: "UTC",
        gmt: "GMT+0"
    }
};





function readCookie(name) {
    var nameEQ = name + "=";
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}





function get_helpdesk_timezone(city) {
    return helpdesk_timezones[city].timezone || 'Africa/Cairo';
}




function set_helpdesk_type_from_helpdesk_schedule(schedule, timezone) {


    const now = new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
    }).formatToParts(new Date());

    const time = Object.fromEntries(
        now.map(({ type, value }) => [type, value])
    );

    const current =
        Number(time.hour) * 3600 +
        Number(time.minute) * 60 +
        Number(time.second);

    const from =
        schedule.from.hr * 3600 +
        schedule.from.min * 60 +
        schedule.from.sec;

    const to =
        schedule.to.hr * 3600 +
        schedule.to.min * 60 +
        schedule.to.sec;

    // Normal time range
    // Also supports ranges crossing midnight
  /*  const is_active = from <= to
        ? current >= from && current <= to
        : current >= from || current <= to;*/
         // Same from/to = 24 hours (always active)
    // Normal time range
    // Also supports ranges crossing midnight
    const is_active = from === to
        ? true
        : from < to
            ? current >= from && current <= to
            : current >= from || current <= to;

    during_shift = (is_active === true);

    helpdesk_type = is_active ? helpdesk_schedule_types.onshift // 'zammad' 
    : helpdesk_schedule_types.afterhours  //'rocketchat'
    ;

    console.log('Helpdesk type:', helpdesk_type);
    console.log('Current time:', time.hour, time.minute, time.second);
    console.log('Timezone:', timezone);

    return helpdesk_type;
}

function get_helpdesk_country(city) {
    return helpdesk_timezones[city]?.country || 'Unknown';
}


helpdesk_timezone = get_helpdesk_timezone(helpdesk_city);

set_helpdesk_type_from_helpdesk_schedule(helpdesk_schedule, helpdesk_timezone);


const helpdesk_country = get_helpdesk_country(helpdesk_city);
  

console.log(`helpdesk_city : ${helpdesk_city},helpdesk_country : ${helpdesk_country} during_shift : ${during_shift} ,  helpdesk_type :`, helpdesk_type);
console.log(`get_helpdesk_schedule_text :`, get_helpdesk_schedule_text());
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

let toast_styles = {
    success: {
        background: "linear-gradient(to right, #29692e, #17bf25)"
    },
    error: {
        background: "linear-gradient(to right, #7d2934, #db122c)"
    },
    warning: {
        background: "linear-gradient(to right, #b7791f, #f6ad25)"
    },
    warn: {
        background: "linear-gradient(to right, #b7791f, #f6ad25)"
    },
    info: {
        background: "linear-gradient(to right, #1e5799, #2989d8)"
    },
    primary: {
        background: "linear-gradient(to right, #3730a3, #6366f1)"
    },
    secondary: {
        background: "linear-gradient(to right, #495057, #6c757d)"
    },
    dark: {
        background: "linear-gradient(to right, #212529, #495057)"
    },
    light: {
        background: "linear-gradient(to right, #dee2e6, #f8f9fa)",
        color: "#212529"
    }
};


let zammad_check_counter = 0;

let agents_online_check_interval = 30; //seconds
let agent_button_show = false;
let agent_button_last_status = false;
let agent_check_timer = null;
let agent_toast_alerted = false;

let last_toast_msg = '';
let last_toast_time = 0;



/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// on www ONLY
let helpDesk_JS_Promise = null;
let helpdesk_chat_channels_JSON = {
    "1": {
        "chat_id": 1,
        "name": "iShopper Website",
        "note": "iShopper",
        "max_clients_on_waitlist": 20
    },
    "2": {
        "chat_id": 2,
        "name": "Github Support",
        "note": "From Github",
        "max_clients_on_waitlist": 20
    },
    "3": {
        "chat_id": 3,
        "name": "SupportRus",
        "note": "Support R Us !!",
        "max_clients_on_waitlist": 10
    }
};
let this_site_helpdesk_channel = {
    //id:getIdByName()
    name: "iShopper Website"
}


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//on support r us ONLY so far
let agent_show_toast_alerts = false;
let my_alerts = [];

let allow_domains = ['teams.ishopper.info', 'supportrus.ishopper.info']



const alert_repeated_timeout_json = {
    days: 0,
    hours: 0,
    mins: 0,
    secs: 30,
    millis: 0
};



//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

let calls_directly_answered_text = 'Calls are directly answered if you press 5 from the IVR';
let leave_message_ivr_text = 'You can also leave a message by pressing 6 on the IVR';
////////////////////////////////////////////////////////////////////////////////////////////////
function show_toast_msg(my_status, my_msg, msg_duration = 3000,override=false) {

    let toast_key = `${my_status}:${my_msg}`;

    
    // Prevent repeated back-to-back messages
  /*  if (toast_key === last_toast_msg||alerts_show_already.includes(toast_key)) {
        console.debug('show_toast_msg : duplicate ignored', toast_key);
        return;
    }
    let this_alert_json_now={
        key:toast_key,
        time:new Date().getTime()+(1*60*1000)
    };
    alerts_show_already.push(toast_key);*/

     //let existing_alert = alerts_show_already.find(alert => alert.key === toast_key);

     if(override===false){
         let existing_alert = alerts_show_already.findLast(alert => alert.key === toast_key);
        if (
            toast_key === last_toast_msg ||
            (existing_alert && new Date().getTime() < existing_alert.time)
        ) {

            if(existing_alert && new Date().getTime() < existing_alert.time){
                console.debug('show_toast_msg : duplicate ignored', toast_key ,` till : ${new Date(existing_alert.time).toLocaleString()}`);
            }
            else{
                console.debug('show_toast_msg : duplicate ignored', toast_key);
            }
            
            return;
        }

      let this_alert_json_now = {
            key: toast_key,
            time: new Date().getTime()
                + (alert_repeated_timeout_json.days * 24 * 60 * 60 * 1000)
                + (alert_repeated_timeout_json.hours * 60 * 60 * 1000)
                + (alert_repeated_timeout_json.mins * 60 * 1000)
                + (alert_repeated_timeout_json.secs * 1000)
                + alert_repeated_timeout_json.millis
        };

        alerts_show_already.push(this_alert_json_now);
          ////////////////////////////////////////////////////
         last_toast_msg = toast_key;
     }
    
    


      

    // Reset duplicate protection after the toast duration
    setTimeout(() => {
        if (last_toast_msg === toast_key) {
            last_toast_msg = '';
        }
    }, msg_duration);

    let this_toast_obj = {
        text: my_msg,
        duration: msg_duration,
        close: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
        style: {
            background: "linear-gradient(to right, #db122c, #7d2934)",
            zIndex: 9999,
        }
    };

    switch (my_status) {
        case 'success':
        case 'error':
        case 'warning':
        case 'info':
        case 'primary':
        case 'secondary':
        case 'dark':
        case 'light':
            this_toast_obj.style.background = toast_styles[my_status].background;

            if (toast_styles[my_status].color) {
                this_toast_obj.style.color = toast_styles[my_status].color;
            }
            break;

        default:
            this_toast_obj.style.background = toast_styles.info.background;
            break;
    }

    Toastify(this_toast_obj).showToast();
}


/*

function show_toast_msg(my_status, my_msg, msg_duration = 3000) {

    let toast_key = `${my_status}:${my_msg}`;

    // Prevent repeated back-to-back messages
    if (toast_key === last_toast_msg) {
        console.debug('show_toast_msg : duplicate ignored', toast_key);
        return;
    }

    last_toast_msg = toast_key;

    // Reset duplicate protection after the toast duration
    setTimeout(() => {
        if (last_toast_msg === toast_key) {
            last_toast_msg = '';
        }
    }, msg_duration);

    let this_toast_obj = {
        text: my_msg,
        duration: msg_duration,
        close: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
        style: {
            background: "linear-gradient(to right, #db122c, #7d2934)",
            zIndex: 9999,
        }
    };

    switch (my_status) {
        case 'success':
        case 'error':
        case 'warning':
        case 'info':
        case 'primary':
        case 'secondary':
        case 'dark':
        case 'light':
            if(toast_styles.hasOwnProperty(my_status)){
                        this_toast_obj.style.background = toast_styles[my_status].background;

                    if (toast_styles[my_status].color) {
                        this_toast_obj.style.color = toast_styles[my_status].color;
                    }
                }
           
            break;

        default:
            this_toast_obj.style.background = toast_styles.info.background;
            break;
    }

    Toastify(this_toast_obj).showToast();
}
*/





function refresh_tooltips() {
    // Initialize tooltips
    /* var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
     var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
         return new bootstrap.Tooltip(tooltipTriggerEl)
     })*/

    document.addEventListener("DOMContentLoaded", () => {
        $('[data-bs-toggle="tooltip"]').tooltip();
    })

    /*
     $(document).ready(function(){

    });*/

}




function final_load_rocketchat_helpdesk(chat_wodget_position) {

    // Remove existing Rocket.Chat widget iframe(s)
    document.querySelectorAll('iframe').forEach(iframe => {
        if (iframe.src.includes('teams.ishopper.info')) {
            iframe.remove();
        }
    });

    // Remove existing Rocket.Chat script
    document.querySelectorAll('script').forEach(script => {
        if (script.src.includes('/livechat/rocketchat-livechat.min.js')) {
            script.remove();
        }
    });

    // Remove existing widget container if present
    document.querySelectorAll('[id*="rocketchat"], [class*="rocketchat"]')
        .forEach(el => el.remove());

    // Reset Rocket.Chat
    delete window.RocketChat;

    // Reload widget
    (function (w, d, s, u) {

        w.RocketChat = function (c) {
            w.RocketChat._.push(c);
        };

        w.RocketChat._ = [];
        w.RocketChat.url = u;

        var h = d.getElementsByTagName(s)[0];
        var j = d.createElement(s);

        j.async = true;
        j.src = u + '/rocketchat-livechat.min.js?_=' + Date.now();

        h.parentNode.insertBefore(j, h);

    })(window, document, 'script', 'https://teams.ishopper.info/livechat');

    // Apply position
    RocketChat(function () {
        this.setTheme({
            position: chat_wodget_position
        });
    });


    let show_alerts_toasts=true;
    const intro_alerted_until = Number(localStorage.getItem('intro_alerted_already'));
    if (intro_alerted_until && intro_alerted_until > Date.now()) {
            show_alerts_toasts = false;
        } else {
            localStorage.removeItem('intro_alerted_already');
        }

    if(show_alerts_toasts){
         setTimeout(function () {
        let firstMsg = 'You want to Chat with US or have a meeting ?';
        //show_toast_msg('success',firstMsg ,5000);
        
        show_first_toast_msg(firstMsg);
        setTimeout(function () {
            show_toast_msg('primary', 'Your calls will be answered directly', 5000);
            setTimeout(function () {
                show_toast_msg('info', 'Choose option 5 from the IVR', 5000);
                //localStorage.setItem('intro_alerted_already',new Date().getTime() + (5 * 60 * 1000) );

                localStorage.setItem(
                    'intro_alerted_already',
                    Date.now() + (
                        (intro_toast_alerts_json.days * 24 * 60 * 60 * 1000) +
                        (intro_toast_alerts_json.hrs * 60 * 60 * 1000) +
                        (intro_toast_alerts_json.mins * 60 * 1000) +
                        (intro_toast_alerts_json.secs * 1000)
                    )
                );

                setTimeout(async function () { 

            const vici_data = await fetchViciOnlineAgents();

                            console.log('Any agents online:', vici_data.online);
                            console.log('Online agent count:', vici_data.count);

                            if(vici_data.hasOwnProperty('agents')){
                                if(vici_data.agents.length>0){
                                    my_alerts.push('Phone Agents Found:');
                                    vici_data.agents.forEach(agent => {

                                    // console.log('Username:', agent.user);
                                    // console.log('Name:', agent.full_name);
                                    //  console.log('Status:', agent.status);
                                    // console.log('Campaign:', agent.campaign_id);
                                    // console.log('Extension:', agent.extension);

                                        my_alerts.push('Agent Name:'+agent.full_name+' , Campaign:'+agent.campaign_id )
                                    });
                                    show_toast_msg('success',my_alerts.join('\n'),5000);
                                }
                            }
        }, 2000);

            }, 2000);
        }, 2000)

    }, 3000);
    }
    else{
        /*
          setTimeout(function () {
                show_toast_msg('info', 'Alerted Already', 5000);
               
            }, 2000);*/

             
        setTimeout(async function () { 

            const vici_data = await fetchViciOnlineAgents();

                            console.log('Any agents online:', vici_data.online);
                            console.log('Online agent count:', vici_data.count);

                            if(vici_data.hasOwnProperty('agents')){
                                if(vici_data.agents.length>0){
                                    my_alerts.push('Phone Agents Found:');
                                    vici_data.agents.forEach(agent => {

                                    // console.log('Username:', agent.user);
                                    // console.log('Name:', agent.full_name);
                                    //  console.log('Status:', agent.status);
                                    // console.log('Campaign:', agent.campaign_id);
                                    // console.log('Extension:', agent.extension);

                                        my_alerts.push('Agent Name:'+agent.full_name+' , Campaign:'+agent.campaign_id )
                                    });
                                    show_toast_msg('success',my_alerts.join('\n'),5000);
                                }
                            }
        }, 2000);
    }
   
            
        


    bind_rocketchat_open_buttons();
}


function show_first_toast_msg(firstMsg) {
    try {
        if (eval(during_shift != null && during_shift === true)) {
            if(during_shift === true ){
                /* firstMsg = firstMsg + ` , During Shift : ${during_shift === true ?
                // 'Yes ('+
                get_helpdesk_schedule_text()
                //+")"
                :
                //"No"
                 get_helpdesk_schedule_text()
                }`;*/
                 firstMsg = firstMsg + ` , ${  get_helpdesk_schedule_text()}`;
                show_toast_msg('success', firstMsg, 10000);
            }
            else{   
               /*  firstMsg = firstMsg + ` , During Shift : ${during_shift === true ?
                // 'Yes ('+
                get_helpdesk_schedule_text()
                //+")"
                :
                //"No"
                 get_helpdesk_schedule_text()
                }`*/
                 firstMsg = firstMsg + ` , ${  get_helpdesk_schedule_text()}`;
                show_toast_msg('warn', firstMsg, 10000);
            }

           
        }else{
            /*  firstMsg = firstMsg + ` , During Shift : ${during_shift === true ?
                // 'Yes ('+
                get_helpdesk_schedule_text()
                //+")"
                :
                //"No"
                 get_helpdesk_schedule_text()
                }`;*/
                 firstMsg = firstMsg + ` , ${  get_helpdesk_schedule_text()}`;
              show_toast_msg('warn', firstMsg, 10000);
        }

        
    }
    catch (err_frstMsg) {
        console.error(`err_frstMsg : `, err_frstMsg);
        show_toast_msg('error', firstMsg, 5000);
    }
}

function bind_rocketchat_open_buttons() {

    document.addEventListener('click', function (e) {

        const btn = e.target.closest('.open-zammad-chat');

        if (!btn) return;

        e.preventDefault();

        // Open Rocket.Chat Livechat
        if (window.RocketChat) {
            RocketChat(function () {
                this.maximizeWidget();
            });
        }

    });

}





function observeViciAgentUser(callback) {

    // Detect changes from other tabs
    window.addEventListener('storage', function (e) {
        if (e.key === 'viciAgentUser_JSON') {
            callback(e.newValue ? JSON.parse(e.newValue) : null);
        }
    });
    // Detect changes in the current tab
    window.addEventListener('viciAgentUser_JSON_changed', function () {
        const value = localStorage.getItem('viciAgentUser_JSON');
        callback(value ? JSON.parse(value) : null);
    });

    // Initial value
    const value = localStorage.getItem('viciAgentUser_JSON');
    callback(value ? JSON.parse(value) : null);
}







async function load_HelpDesk_JS() {

    if (!helpDesk_JS_Promise) {

        let url = 'https://helpdesk.ishopper.info/assets/chat/chat-no-jquery.min.js';

        helpDesk_JS_Promise = new Promise((resolve, reject) => {

            const script = document.createElement('script');
            script.src = url;
            script.async = true;

            script.onload = () => resolve({ status: 'loaded', url });
            script.onerror = () => {
                helpDesk_JS_Promise = null;
                reject({ status: 'error', url });
            };

            document.head.appendChild(script);

        });

    }

    return helpDesk_JS_Promise;
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


//here to override (LIKE for training !!!!!!!!!)

   
 //override to zammad
 //  helpdesk_type =helpdesk_schedule_types.onshift;   // helpdesk_schedule_types.onshift  is 'zammad';





//Override to rocketchat
helpdesk_type =  helpdesk_schedule_types.afterhours; // 'rocketchat';  



