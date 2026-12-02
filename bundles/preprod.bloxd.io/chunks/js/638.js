export const id = 638;
export const ids = [638];
export const modules = {
  55283: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      openSeasonPassRewardsCreditedPopup: () => IV
    });
    var tV = PV(1634),
      pV = PV(1639),
      fV = PV(1452);

    function IV(VV) {
      tV.NotificationProvider.showCustomPopup({
        body: XV => (0, fV.jsx)(pV.i, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: XV
          },
          children: (0, fV.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: VV.map((VV => {
              let {
                name: XV,
                amount: PV
              } = VV;
              return (0, fV.jsx)("li", {
                children: `+${PV.toLocaleString()} ${XV}`
              }, XV)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);