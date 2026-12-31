


 
  




/*
function show_toast_msg(my_status,my_msg,msg_duration=3000){


    let this_toast_obj={
        text: my_msg,
        duration: msg_duration,
        //  destination: "https://github.com/apvarun/toastify-js",
        //   newWindow: true,
        close: true,
        gravity: "top", // `top` or `bottom`
        position: "right", // `left`, `center` or `right`
        stopOnFocus: true, // Prevents dismissing of toast on hover
        style: {
            background: "linear-gradient(to right, #db122c, #7d2934)",
            zIndex: 9999,
        },
        //  onClick: function(){} // Callback after click
    };
/*
    if(my_status==='success'){
        //
        this_toast_obj.style.background=  "linear-gradient(to right, #29692e, #17bf25)";
    }
    else if(my_status==='error'){
        this_toast_obj.style.background=  "linear-gradient(to right, #7d2934, #db122c)";
    }
    else if (my_status === 'warning') {
        this_toast_obj.style.background = "linear-gradient(to right, #b7791f, #f6ad25)";
    }
    else if (my_status === 'info') {
        this_toast_obj.style.background = "linear-gradient(to right, #1e5799, #2989d8)";
    }
    else if (my_status === 'primary') {
        this_toast_obj.style.background = "linear-gradient(to right, #3730a3, #6366f1)";
    }
    else if (my_status === 'secondary') {
        this_toast_obj.style.background = "linear-gradient(to right, #495057, #6c757d)";
    }
    else if (my_status === 'dark') {
        this_toast_obj.style.background = "linear-gradient(to right, #212529, #495057)";
    }
    else if (my_status === 'light') {
        this_toast_obj.style.background = "linear-gradient(to right, #dee2e6, #f8f9fa)";
        this_toast_obj.style.color = "#212529";
    }* /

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
}*/



function check_zammad_chat(){
    const chat_window =document.querySelector('.zammad-chat')
    if (!chat_window) {
        console.error("chat_window not found.");
        return false;
    }

    const style = window.getComputedStyle(chat_window);
    const isVisible = (
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        style.opacity !== '0' &&
        document.querySelector('.open-zammad-chat').offsetParent !== null
    );

    console.debug("Agent button visible:", isVisible);
    return isVisible;
}


function checkAgentButton() {
    const btn = document.querySelector('.open-zammad-chat');
    if (!btn) {
        console.error("Button not found.");
        return false;
    }

    const style = window.getComputedStyle(btn);
    const isVisible = (
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        style.opacity !== '0' &&
        btn.offsetParent !== null
    );

    console.debug("Agent button visible:", isVisible);
    return isVisible;
}


async function check_helpdesk_agent_status() {

    let this_agent_status = null;

    let event_name = 'chat_status_customer';

    let my_return = {};
    let all_zammad_stats=[];
    return await new Promise((resolve, reject) => {

        try{
            const socket = new WebSocket("wss://helpdesk.ishopper.info/ws");
            // To subscribe to a specific channel for agents' statuses (example):
            const subscribeMessage = /*{
    command: 'subscribe',
    identifier: JSON.stringify({
      channel: 'Support::AgentChannel',
    }),
  }*/
                {
                    "event": event_name,
                    "data": {"session_id": null, "url": "https://supportrus.ishopper.info/", "chat_id": 3}
                }
            ;


            socket.onopen = () => {
             //   console.debug("Connected to Zammad WebSocket!");
                all_zammad_stats.push({success:"Connected to Zammad WebSocket!"})
                socket.send(JSON.stringify(subscribeMessage));
                my_return.ws=true;
                my_return.check_msg=true;
            };

            socket.onmessage = function (event) {
                const message = JSON.parse(event.data);
              //  console.debug('HELPDESK Received message   ');//, message
                all_zammad_stats.push({success:'HELPDESK Received message'})

                let this_RESP = message.filter(resp => resp.event === event_name);
                my_return.got_msg=true;
                if (this_RESP.length > 0) {
                    this_agent_status = this_RESP[0];

                    if (this_agent_status.data.hasOwnProperty('state')) {
                        if (this_agent_status.data.state === 'offline') {
                            my_return.status = 'offline';
                        } else {
                            my_return.status = 'online';
                        }

                    }
                    all_zammad_stats.push({success:`agent_status : `+ this_agent_status.data.state})

                    my_return.zammad=all_zammad_stats;
                   // console.debug(`this_agent_status : `, this_agent_status)
                }
               // console.debug(`ZAMMAD : `,all_zammad_stats);
                socket.close();
                resolve(my_return)

            };

            /*
              socket.onmessage = (event) => {
                console.log("Received message:", event.data);
              };*/

            socket.onerror = (error) => {
              //  console.error("WebSocket error:", error);
                all_zammad_stats.push({'error':"WebSocket error:"+error})
                my_return.error=error;
                reject(my_return)
            };

            socket.onclose = () => {
               // console.log("WebSocket connection closed.");
                all_zammad_stats.push({'error':"WebSocket connection closed."})
                my_return.error="closed";
                reject(my_return)
            };



        }
        catch(err_WS){
            resolve({status:'error',error:err_WS})
        }

    })

}




function check_status_now_live(){
    (async()=>{
        zammad_check_counter++;
        let my_check_status=  await check_helpdesk_agent_status();
        console.debug(
            `check_status_now_live (${zammad_check_counter}) : `,
            my_check_status,
            my_check_status.hasOwnProperty('zammad')
                ? Object.entries(my_check_status.zammad).map(([k, v]) => `${typeof v === 'object' ? JSON.stringify(v) : v}`).join(', ')
                : 'Zammad Status Unknown'
        );

        if(my_check_status.hasOwnProperty('error')){
            agent_button_show=false;

        }
        else{
            if(my_check_status.hasOwnProperty('data')){
                if(my_check_status.data.state === 'offline'){
                    agent_button_show=false;
                }
                else   if(my_check_status.data.state === 'online'){
                    // if(!agent_button_show){}

                    agent_button_show=true;
                }



            }
            else    if(my_check_status.hasOwnProperty('status')){
                if(my_check_status.status  === 'offline'){
                    agent_button_show=false;
                }
                else   if(my_check_status.status  === 'online'){
                    // if(!agent_button_show){}

                    agent_button_show=true;
                }
            }
        }

        try{
            if(document.querySelector('.zammad-chat')){
                document.querySelector('.zammad-chat').style.zIndex=9999;

            }

        }
        catch(err_ZIND){
            console.error(`err_ZIND : `,err_ZIND);
            agent_button_show=false;
        }
   //     console.log(`agent_button_show : `,agent_button_show)

      //  console.log(`agent_button_last_status : `,agent_button_last_status)
        if(agent_button_show!==agent_button_last_status){
            agent_toast_alerted=false;
        }
    //    console.log(`agent_button_last_status : `,agent_button_last_status)

        if(!agent_button_show){

            if(window.location.href.includes('contacts.shtml')){
                /*   document.querySelector('.open-zammad-chat').onclick=function(){
                       //     window.location='/LAYOUT/call_center/contacts.shtml#contact_us_form'
                       // Scroll to the element with id="contact_us_form" without reloading
                       document.getElementById('contact_us_form')?.scrollIntoView({ behavior: 'smooth' });
                   }*/
                //   document.querySelector('.open-zammad-chat').id='zammad_to_contacts';
                //   document.querySelector('.open-zammad-chat').innerHTML='Send Us a message<BR>on this page';
                //   document.getElementById('zammad_to_contacts').style.display='block';
                document.querySelectorAll('.order_service_agent_status').forEach(
                    function(el) {
                        // el.innerText = 'Click me';

                        //this_ITEM.innerHTML+='No Agents Online<BR>Please Leave us a Message';
                        el. onclick=function(){
                            document.getElementById('contact_us_form')?.scrollIntoView({ behavior: 'smooth' });
                        }

                        el. innerHTML='Please Leave us a Message<BR>On this page';
                    }

                )
            }
            else{
                document.querySelectorAll('.order_service_agent_status').forEach(
                    function(el) {
                        // el.innerText = 'Click me';
                        //this_ITEM.innerHTML+='No Agents Online<BR>Please Leave us a Message';

                        el. onclick=function(){
                            window.location='/LAYOUT/call_center/contacts.shtml#contact_us_form'
                        }




                        el. innerHTML='No Agents Online<BR>Please Leave us a Message';
                    }


                )

                //   document.getElementById('zammad_to_contacts').style.display='block';
            }




            setTimeout(function(){

                //  show_layout_alert('No Agents ON')

                if(!agent_toast_alerted){
                    show_toast_msg('error','No Agents Online')
                    agent_toast_alerted=true;
                }

                /*
                document.addEventListener("DOMContentLoaded", async function () {


                })
*/

                /*     vanillaToast
                         .show('Hello, this is vanilla-toast.')
                         .default('A toast notification module writtern in vanilla js that has no dependencies on other libraries.')
                         .default('10', {duration:700, fadeDuration:200})*/


            },3000)

        }
        else{
            document.querySelectorAll('.order_service_agent_status').forEach(
                function(el) {
                    // el.innerText = 'Click me';
                    //this_ITEM.innerHTML+='No Agents Online<BR>Please Leave us a Message';

                    el. onclick=function(){
                        console.log(`OPEN AGENT CHAT`)
                        // window.location='/LAYOUT/call_center/contacts.shtml#contact_us_form'
                        document.querySelector('.open-zammad-chat').click();
                    }

                    //  el. innerHTML='Chat with an Agent';
                } )
            document.querySelectorAll('.agent_status_text').forEach(
                function(el) {
                    //  el.innerHTML = 'Agents Online Found';
                    //this_ITEM.innerHTML+='No Agents Online<BR>Please Leave us a Message';



                      el. innerHTML=`<a href="javascript:void(0);" 
                      onclick="document.querySelector('.open-zammad-chat')!=null?
                      document.querySelector('.open-zammad-chat').click(): false;">
<i class="iconify"  data-bs-toggle="tooltip"
               data-bs-placement="bottom" title="Speak to an agent"
               data-icon="material-symbols:online-prediction-rounded" width="24" height="24"  style="color: #56c162"></i>
Chat with an Agent</a>`;
                } );


/*
            setTimeout(async function(){
                if(!agent_toast_alerted){
                    
                    let my_alerts=[];
                    
                    let firstMsg='Chat Agents Online Found';
                    try{
                        if(eval(during_shift!=null&&during_shift===true)){
                                firstMsg=firstMsg+` , ${during_shift===true?
                                   // 'Yes ('+
                                    get_helpdesk_schedule_text()
                                  //  +   ")"
                                    :
                                    "No"
                                }`
                        }

                         show_toast_msg('success',firstMsg,20000);
                    }
                    catch(err_frstMsg){
                            console.error(`err_frstMsg : `,err_frstMsg);
                             show_toast_msg('error',firstMsg,5000);
                    }
                    
                    // my_alerts.push(firstMsg);
                    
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
                        }else{
                            setTimeout(function(){
                                    show_toast_msg('primary',calls_directly_answered_text,5000);
                                    setTimeout(function(){
                                            show_toast_msg('info','You can also leave a message or use the IVR',5000);
                                    },2000);
                            },2000);
                        }
                      
                    }
                    
                    if(my_alerts.length>0){
                         show_toast_msg('success',my_alerts.join('\n'),5000);
                    }
                   
                    agent_toast_alerted=true;
                }


            },3000)*/

                          let show_alerts_toasts=true;
            const intro_alerted_until = Number(localStorage.getItem('intro_alerted_already'));
            if (intro_alerted_until && intro_alerted_until > Date.now()) {
                    show_alerts_toasts = false;
                } else {
                    localStorage.removeItem('intro_alerted_already');
                }

            if(show_alerts_toasts){

                  setTimeout(async function () {
              
             //   if (!agent_toast_alerted) {
                      let firstMsg='Chat Agents Online Found';
                      
                  // show_toast_msg('success', firstMsg); //
                    show_first_toast_msg(firstMsg);
                   // agent_toast_alerted = true;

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
                        }else{
                            setTimeout(function(){
                                    show_toast_msg('primary',calls_directly_answered_text,5000);
                                    setTimeout(function(){

                                            show_toast_msg('info',leave_message_ivr_text,5000);

                                             localStorage.setItem(
                                                'intro_alerted_already',
                                                Date.now() + (
                                                    (intro_toast_alerts_json.days * 24 * 60 * 60 * 1000) +
                                                    (intro_toast_alerts_json.hrs * 60 * 60 * 1000) +
                                                    (intro_toast_alerts_json.mins * 60 * 1000) +
                                                    (intro_toast_alerts_json.secs * 1000)
                                                )
                                            );
                                    },1000);
                            },200);
                        }
                      
                    }
                    
                 //
              //      agent_toast_alerted=true;
              //  }


                 }, 3000)

            }else{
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
            }



        }




        agent_button_last_status=agent_button_show;
   //     console.log(`agent_button_show : `,agent_button_show)


        try{
            refresh_tooltips();
        }
        catch(err_NO_REFRESH_TOOLTIP){
            console.error(`err_NO_REFRESH_TOOLTIP : `,err_NO_REFRESH_TOOLTIP)
        }

    })()
}

async function fetchViciOnlineAgents() {

    try {

        const response = await fetch(
            '/voip/vici_online_agents.pl?dialer=supportrus',
            {
                method: 'GET',
                credentials: 'same-origin',
                cache: 'no-store',
                headers: {
                    'Accept': 'application/json'
                }
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        console.log('VICI ONLINE AGENTS:', data);

        if (!data.success) {
            throw new Error(data.error || 'Failed to retrieve ViciDial agents');
        }

        return data;

    } catch (error) {

        console.error('fetchViciOnlineAgents ERROR:', error);

        return {
            success: false,
            online: false,
            count: 0,
            agents: [],
            error: error.message
        };
    }
}

///////////////////////////////////////////////////////////////////////////////

/*
async function load_HelpDesk_JS() {
    let url='https://helpdesk.ishopper.info/assets/chat/chat-no-jquery.min.js';
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.async = true;

        script.onload = () => resolve({ status: 'loaded', url });
        script.onerror = () => reject({ status: 'error', url });

        document.head.appendChild(script);
    });
}

function auto_load_helpdesk(){

        
        if(window.ZammadChat){
            console.debug(`load_HelpDesk : loaded already` );
            start_helpDesk_HOOK();
        }
        else{

            load_HelpDesk_JS().then(load_HelpDesk=>{
                console.debug(`load_HelpDesk : `,load_HelpDesk);
                start_helpDesk_HOOK();

            }).catch(err_HELPDESK=>{
                console.debug(`err_HELPDESK : `,err_HELPDESK);
                show_toast_msg('error','Error Loading Helpdesk Chat ?')
            });
        }

        

}
*/


function auto_load_helpdesk() {

    if (window.ZammadChat) {
        console.debug(`load_HelpDesk : loaded already`);
        start_helpDesk_HOOK();
        return;
    }

    load_HelpDesk_JS().then(load_HelpDesk => {

        console.debug(`load_HelpDesk : `, load_HelpDesk);
        start_helpDesk_HOOK();

    }).catch(err_HELPDESK => {

        console.debug(`err_HELPDESK : `, err_HELPDESK);
        show_toast_msg('error', 'Error Loading Helpdesk Chat ?');

    });

}


function getIdByName(data, name) {
    let this_return=3; //for Support R US (fallback)
    for (const id in data) {
        if (data[id].name === name  ){
            this_return= parseInt(id);
            break;
        }
    }
    return this_return; // if not found
}




function start_helpDesk_HOOK(){
        
    
    
    let temp_ORIG_PARAM=helpDesk_SYSTEM_CONFIG ;

    let helpDesk_params={
            fontSize: '12px',
            chatId: this_site_helpdesk_channel?.id||1,
            show: true,
            //host:'https://helpdesk.ishopper.info/ws',
             host :"wss://helpdesk.ishopper.info/ws",
            debug:false,
            cssUrl:'https://helpdesk.ishopper.info/assets/chat/chat.css'
        };
        helpDesk_params=temp_ORIG_PARAM;
        helpDesk_params.chatId=this_site_helpdesk_channel.id||1;
         helpDesk_params.show=true;
   // (function() {
        try{
            new ZammadChat(helpDesk_params);


            setTimeout(function(){

                try{
                    if(document.querySelector('.zammad-chat')){
                        document.querySelector('.zammad-chat').style.zIndex=9999;
                        agent_button_show=true;
                    }
                    else{
                        agent_button_show=false;
                    }

                    //  console.log(`check_zammad_chat : `,check_zammad_chat())
                }
                catch(err_ZIND){
                    console.log(`err_ZIND : `,err_ZIND)
                }



                /*
                document.addEventListener('DOMContentLoaded', () => {

                });*/

                // Wait for the Zammad chat button to load
                setTimeout(() => {
                    var this_chat_window=document.querySelector('.zammad-chat')||null;
                    var all_agent_stats=  document.querySelectorAll('.agent_status_text') ||null;


                    if(this_chat_window!=null){
                        console.log(`check_zammad_chat isConnected : `,this_chat_window.isConnected);

                        if(this_chat_window.isConnected){


                            if(all_agent_stats!=null){
                                all_agent_stats.forEach(this_txt=>{
                                    this_txt.innerHTML+="<BR>(Speak to an agent)"
                                })
                                agent_button_show=true;
                            }

                        }
                    }
                    else{
                        console.log(`this_chat_window NOT FOUND `);
                        if(all_agent_stats!=null){
                            all_agent_stats.forEach(this_txt=>{
                                this_txt.innerHTML+=`<BR>No Agents Online <i class="iconify"  data-bs-toggle="tooltip"
               data-bs-placement="bottom" title="Send us a message"
               data-icon="famicons:cloud-offline" width="512" height="512"  style="color: #b9512c"></i><BR><a href='/LAYOUT/call_center/contacts.shtml'>(Send Us a Message)</a>`
                            })
                        }

                    }

                    try{
                        // console.log(`AGENT SHOW IS : `,document.querySelector('.open-zammad-chat').style.display)

                        //  console.log(`AGENT zammad-chat SHOW IS : `,document.querySelector('.zammad-chat'))
                        //    console.log("SHOW : "+checkAgentButton());
                        console.log(`check_zammad_chat : `,check_zammad_chat());

                        console.log("agent_button_show : "+agent_button_show);

                        check_status_now_live();

                        agent_check_timer=setInterval(function(){
                            try{
                                check_status_now_live();
                            }
                            catch(err_CHECK){
                                console.error(`err_CHECK : `,err_CHECK)
                            }
                        },agents_online_check_interval*1000)






                    }
                    catch(err_SHOW){
                        console.log(`err_SHOW : `,err_SHOW)
                    }
                }, 1000); // 1 second delay – adjust if needed



            },600)
        }
        catch(err_ONLINE_AGENT_CHAT){

            console.log(`err_ONLINE_AGENT_CHAT : `,err_ONLINE_AGENT_CHAT);

            show_toast_msg('error','Help Desk Offline ?????')
        }



   // })();
}



function refresh_helpdesk_status(){
    try{
        // console.log(`AGENT SHOW IS : `,document.querySelector('.open-zammad-chat').style.display)

        //  console.log(`AGENT zammad-chat SHOW IS : `,document.querySelector('.zammad-chat'))
        //    console.log("SHOW : "+checkAgentButton());
        console.log(`check_zammad_chat : `,check_zammad_chat());

        console.log("agent_button_show : "+agent_button_show);

        check_status_now_live();

        if(agent_check_timer==null){
            agent_check_timer=setInterval(function(){
                try{
                    check_status_now_live();
                }
                catch(err_CHECK){
                    console.error(`err_CHECK : `,err_CHECK)
                }
            },agents_online_check_interval*1000)
        }







    }
    catch(err_SHOW){
        console.log(`err_SHOW : `,err_SHOW)
    }
}

 
// can add this anywhere to relocate the button !!    load_rocketchat_helpdesk('right')
function load_rocketchat_helpdesk(chat_wodget_position = 'left') {

    console.log(`RELOADING ROCKET CHAT: ${chat_wodget_position}`);

    final_load_rocketchat_helpdesk(chat_wodget_position );
}







/////////////////////////////////////////////////////////////////////////////////////

function refresh_www_other_vars() {
    try {
        if (eval(page_viciAgentUser_JSON_text === '')) { }
    }
    catch (err_Txter) {
        page_viciAgentUser_JSON_text = '';
    }

    try {
        if (eval(Object.keys(page_viciAgentUser_JSON).length > 0)) { }
    }
    catch (err_Txter) {
        page_viciAgentUser_JSON = {}
    }

    try {
        if (eval(page_agent_user === '')) { }
    }
    catch (err_Txter) {
        page_agent_user = '';
    }
}



/// start now



function load_helpdesk_vars(url) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');

        script.src = url;
        script.async = true;

        script.onload = () => {
            console.log('JS loaded:', url);
            resolve();
        };

        script.onerror = (error) => {
            console.error('JS load failed:', url, error);
            reject(new Error(`Failed to load: ${url}`));
        };

        document.head.appendChild(script);
    });
}


function load_main_after_load_helpdesk_vars(){
        


    

        try{
            console.log(`this_HELPDESK_TEAM : ${this_HELPDESK_TEAM}`)
            this_site_helpdesk_channel.name=this_HELPDESK_TEAM;
        }
        catch(err_HELPDESK_TEAM){console.error(`err_HELPDESK_TEAM : `,err_HELPDESK_TEAM)}



        this_site_helpdesk_channel.id=getIdByName(helpdesk_chat_channels_JSON,this_site_helpdesk_channel.name);
        console.log(`this_site_helpdesk_channel : `,JSON.stringify( this_site_helpdesk_channel) )



                
        observeViciAgentUser(function (data) {

            page_viciAgentUser_JSON_text = data;
            page_viciAgentUser_JSON = {};

            try {
                if (data && typeof data === 'string') {
                    page_viciAgentUser_JSON = JSON.parse(data);
                } else if (data && typeof data === 'object') {
                    page_viciAgentUser_JSON = data;
                }
            }
            catch (err_page_viciAgentUser) {
                page_viciAgentUser_JSON = {};
            }

            if (!page_viciAgentUser_JSON || typeof page_viciAgentUser_JSON !== 'object') {
                page_viciAgentUser_JSON = {};
            }

            page_agent_user =
                page_viciAgentUser_JSON?.viciAgentUserName ||
                localStorage.getItem('agent_userName')||
                readCookie('agent_userName') ||
                "Agent Found Here";

            console.log('observeViciAgentUser viciAgentUser_JSON:', page_viciAgentUser_JSON);




            const chatURL = new URL(window.location.href);


            /*  if (chatURL.searchParams.has('error_login')) {
                    show_toast_msg('error', chatURL.searchParams.get('error_login'));
                    chatURL.searchParams.delete('error_login');
                }

                if (!chatURL.searchParams.has('agent_userName')) {

                    const agentName = String(page_agent_user || '').trim();

                    if (
                        agentName &&
                        !['null', 'undefined', 'Agent Found Here',''].includes(agentName)
                    ) {
                        chatURL.searchParams.set('agent_userName', agentName);
                    }
                }*/

                    
            // Show and remove error_login
                if (chatURL.searchParams.has('error_login')) {
                    show_toast_msg('error', chatURL.searchParams.get('error_login'));
                    chatURL.searchParams.delete('error_login');
                }

                // Remove ALL duplicates
                const paramsToClean = ['agent_userName', 'login_type'];

                paramsToClean.forEach(param => {
                    const values = chatURL.searchParams.getAll(param);

                    if (values.length > 0) {
                        chatURL.searchParams.delete(param);

                        // Preserve the first existing value
                        chatURL.searchParams.set(param, values[0]);
                    }
                });

                // Add agent_userName only if missing
                if (!chatURL.searchParams.has('agent_userName')) {
                    const agentName = String(page_agent_user || 'No_Name_Found').trim();

                    if (agentName && 
                        !['null', 'undefined', 'Agent Found Here','No_Name_Found'].includes(agentName)
                    ) {
                        chatURL.searchParams.set('agent_userName', agentName);
                    }
                }


            window.history.replaceState(
                    window.history.state,
                    '',
                    chatURL.toString()
                );

        });
        setTimeout(function(){
                    
            switch(helpdesk_type){

                case "zammad":
                    auto_load_helpdesk();
                break;

                case "rocketchat":
                    load_rocketchat_helpdesk();
                break;
            }
        },100);
}


(async()=>{


    refresh_www_other_vars();

     load_helpdesk_vars('https://www.ishopper.info/SupportRUs/helpdesk_vars.js')
    .then(() => {console.log('helpdesk_vars loaded successfully');

         load_main_after_load_helpdesk_vars();


    })
    .catch(error => console.error(error));


})()


/////////////////////////////////////////////////////////////////////////////////////

/*

observeViciAgentUser(function (data) {

   
  //  page_viciAgentUser_JSON=JSON.parse(data||{});

   
    page_viciAgentUser_JSON_text=data;
    //page_viciAgentUser_JSON={};
    try{
       page_viciAgentUser_JSON= JSON.parse(data);
      
    }
    catch(err_page_viciAgentUser){
        //console.error(`err_page_viciAgentUser :`,err_page_viciAgentUser);
        page_viciAgentUser_JSON=  (data);
    }
    page_agent_user=page_viciAgentUser_JSON?.viciAgentUserName||"Agent Found Here";
  console.log('observeViciAgentUser viciAgentUser_JSON :', page_viciAgentUser_JSON);



  let this_extra_params={
   agent_userName: page_agent_user,
   types:['page_viciAgentUser_JSON_FOUND']
  };


  let to_add_url_username='';
  if(page_agent_user!==null&&page_agent_user!==''){
    to_add_url_username=page_agent_user;
    this_extra_params.agent_userName=page_agent_user;
    this_extra_params.types.push('observeViciAgentUser')
  }
  else{
      const value = localStorage.getItem('agent_userName');
      if(value){
        to_add_url_username=value;
         this_extra_params.agent_userName=to_add_url_username;
          this_extra_params.types.push('localStorage_From_Proposal')
      }
    //agent_userName
  }

   const chatURL = new URL(window.location.href);

    chatURL.searchParams.set('agent_userName', page_agent_user);
    chatURL.searchParams.set('types', this_extra_params.types.join(','));
  //  chatURL.searchParams.set('department', 'Sales');

    // Update browser URL without reloading
    window.history.replaceState(
        window.history.state,
        '',
        chatURL.toString()
    );
     
});*/





/*
function load_rocketchat_helpdesk(){
    console.log(`LOADING ROCKET CHAT INSTEAD !!!`);


     (function(w, d, s, u) {
        w.RocketChat = function(c) { w.RocketChat._.push(c) }; w.RocketChat._ = []; w.RocketChat.url = u;
        var h = d.getElementsByTagName(s)[0], j = d.createElement(s);
        j.async = true; j.src = 'https://teams.ishopper.info/livechat/rocketchat-livechat.min.js?_=201903270000';
        h.parentNode.insertBefore(j, h);
    })(window, document, 'script', 'https://teams.ishopper.info/livechat');


}
    */

/*
function load_rocketchat_helpdesk(chat_wodget_position='left'){
    console.log(`LOADING ROCKET CHAT INSTEAD !!!`);

    (function(w, d, s, u) {
        w.RocketChat = function(c) { w.RocketChat._.push(c) };
        w.RocketChat._ = [];
        w.RocketChat.url = u;

        var h = d.getElementsByTagName(s)[0], j = d.createElement(s);
        j.async = true;
        j.src = 'https://teams.ishopper.info/livechat/rocketchat-livechat.min.js?_=201903270000';
        h.parentNode.insertBefore(j, h);

    })(window, document, 'script', 'https://teams.ishopper.info/livechat');

    // Configure Rocket.Chat widget
    RocketChat(function() {
        this.setTheme({
            position: chat_wodget_position
        });
    });
}*/







