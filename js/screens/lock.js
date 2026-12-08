// Écran verrouillé (Figma 268:14188) : fond, heure et date en direct, 2 notifications,
// raccourcis Téléphone / Appareil photo, cadenas et consigne.
const I = 'assets/img/';

export default {
  name: 'lock',
  bars: 'light',
  navBg: null,
  render() {
    return `<div class="scr scr-lock">
      <div class="lock-bg"></div>
      <div class="lock-clock" data-bind="clock">9:30</div>
      <div class="lock-date" data-bind="date">lundi 16 novembre</div>

      <div class="lock-notif" style="top:300px">
        <img class="lock-notif-icon" src="${I}icon-messages.png" alt="">
        <p class="lock-notif-app">Messages</p>
        <p class="lock-notif-txt">Nouveau message de Marie</p>
      </div>
      <div class="lock-notif" style="top:386px">
        <div class="lock-notif-icon agenda">
          <img class="ag-bg" src="${I}agenda-bg.svg" alt="">
          <div class="ag-head">
            <img class="ag-int" src="${I}agenda-intersect.svg" alt="">
            <img class="ag-date" src="${I}agenda-date.svg" alt="">
          </div>
          <span class="ag-mon">MON</span>
          <span class="ag-day">9</span>
        </div>
        <p class="lock-notif-app">Agenda</p>
        <p class="lock-notif-txt">Rendez-vous médecin à 14 h</p>
      </div>

      <img class="lock-padlock" src="${I}lock-padlock.svg" alt="">
      <p class="lock-hint">Balayez vers le haut pour déverrouiller</p>

      <div class="lock-shortcut" style="left:24px">
        <img class="sc-bg" src="${I}lock-shortcut-bg.svg" alt="">
        <img class="sc-ico" src="${I}lock-phone.svg" alt="">
      </div>
      <div class="lock-shortcut" style="left:332px">
        <img class="sc-bg" src="${I}lock-shortcut-bg.svg" alt="">
        <img class="sc-ico" src="${I}lock-camera.svg" alt="">
      </div>
    </div>`;
  },
};
