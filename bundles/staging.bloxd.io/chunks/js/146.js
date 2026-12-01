export const id = 146;
export const ids = [146];
export const modules = {
  7816: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => er
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(646),
      Cr = tr(1317),
      br = tr(1678),
      kr = tr(2369),
      Sr = tr(1735),
      Rr = tr(1239),
      Nr = tr(1231),
      yr = tr(1554),
      qr = tr(7820),
      Br = tr(3489),
      ar = tr(1423);

    function er() {
      const {
        t: rr
      } = (0, Cr.z)(), {
        userContext: Lr
      } = (0, Rr.b)(), tr = (0, Nr.g)(), pr = rr((0, Br.l)(Kr.f.id).nameKey), er = Lr.getPlayerRanks().includes(Kr.f.rank);
      return (0, ar.jsx)("div", {
        className: sr()("HyperRankWelcome AnimFadeInScaleUp", {
          StorePortrait: tr
        }),
        children: (0, ar.jsxs)("div", {
          className: "HyperRankWelcomeBody",
          children: [(0, ar.jsx)(kr.c, {
            className: "HyperRankWelcomeLogo"
          }), (0, ar.jsx)("div", {
            className: "HyperRankWelcomeTitle FullyFancyText",
            children: rr("hyperRankWelcome:title", {
              rank: pr
            })
          }), !er && (0, ar.jsxs)("div", {
            className: "HyperRankWelcomeWarning",
            children: [(0, ar.jsx)(yr.d, {
              name: "circle-info"
            }), (0, ar.jsx)("div", {
              children: rr("hyperRankWelcome:pending", {
                rank: pr
              })
            })]
          }), (0, ar.jsx)(qr.c, {}), (0, ar.jsx)(Sr.LinkPreserveSearch, {
            to: "/",
            children: (0, ar.jsx)(br.r, {
              className: "HyperRankWelcomeContinue",
              children: rr("general:continue")
            })
          })]
        })
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);