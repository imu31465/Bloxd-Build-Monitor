export const id = 371;
export const ids = [371];
export const modules = {
  55742: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      openSeasonPassRewardsCreditedPopup: () => wk
    });
    var Xk = Ck(1874),
      Sk = Ck(1876),
      Tk = Ck(1402);

    function wk(kk) {
      Xk.NotificationProvider.showCustomPopup({
        body: ek => (0, Tk.jsx)(Sk.n, {
          className: "SeasonPassRewardsCreditedPopup",
          title: "seasonPass:rewardsCreditedTitle",
          subtitle: "seasonPass:rewardsCreditedText",
          confirm: {
            text: "general:ok",
            onClick: ek
          },
          children: (0, Tk.jsx)("ul", {
            className: "SeasonPassRewardsCreditedList",
            children: kk.map((kk => {
              let {
                name: ek,
                amount: Ck
              } = kk;
              return (0, Tk.jsx)("li", {
                children: `+${Ck.toLocaleString()} ${ek}`
              }, ek)
            }))
          })
        }),
        unlockPointerKey: "seasonPassRewardsCredited"
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);