export const id = 376;
export const ids = [376];
export const modules = {
  55405: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      handleLobbyPromoMessage: () => Qe
    });
    var Me = Ne(1005),
      qe = Ne(42172),
      ye = Ne(2640),
      Ye = Ne(1775);
    const te = 6e5;

    function le(ee) {
      null !== (0, qe.q)(ee) && (0, Ye.u)(Me.r, {
        maxAgeMs: te
      }).catch((() => null)).then((ee => {
        null !== ee && ye.gameBridge.send("setLobbyPromoShown", ee)
      }))
    }
    let se = !1;

    function Qe(ee, Pe) {
      ee === qe.g ? le(Pe) : ee === qe.j ? function(ee) {
        const Pe = (0, qe.q)(ee);
        null !== Pe && (se = !0, Ne.e(263).then((() => Ne(66615))).then((ee => {
          let {
            openLobbyPromoPopup: Ne
          } = ee;
          Ne(Pe.pack)
        })).catch((ee => {
          console.error("Lobby promo popup failed to load", ee)
        })))
      }(Pe) : ee === qe.e && se && Ne.e(263).then((() => Ne(66615))).then((ee => {
        let {
          closeLobbyPromoPopup: Pe
        } = ee;
        Pe()
      })).catch((ee => {
        console.error("Lobby promo popup failed to load", ee)
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);