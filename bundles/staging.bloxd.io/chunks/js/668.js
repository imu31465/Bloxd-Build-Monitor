export const id = 668;
export const ids = [668];
export const modules = {
  57747: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      openSeasonPassRewardsCreditedPopup: () => uN
    });
    var tN = eN(1666),
      ON = eN(1670),
      VN = eN(1521);

    function uN(NN) {
      tN.NotificationProvider.showCustomPopup({
        body: nN => (0, VN.jsx)(ON.i, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: nN
          },
          children: (0, VN.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: NN.map((NN => {
              let {
                name: nN,
                amount: eN
              } = NN;
              return (0, VN.jsx)("li", {
                children: `+${eN.toLocaleString()} ${nN}`
              }, nN)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);