export const id = 102;
export const ids = [102];
export const modules = {
  8771: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      AdinPlaySdkAdaptor: () => Fb
    });
    var Yb = Qb(1669),
      Vb = Qb(1452),
      Hb = Qb(907),
      Sb = Qb(5003),
      rb = Qb(5012);

    function fb(bb) {
      let Lb = 0;
      bb("addEventListener", 2, ((bb, Qb) => {
        if (!Qb) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === bb.gdprApplies && (0, Sb.noteNoGdprChoiceComing)();
        const Yb = function(bb) {
          const Lb = "useractioncomplete" === bb.eventStatus || "tcloaded" === bb.eventStatus && !!bb.tcString;
          return bb.gdprApplies && Lb ? rb.c.every((Lb => !0 === bb.purpose.consents[Lb])) : null
        }(bb);
        if (null === Yb) return;
        const Vb = ++Lb;
        if (!Yb) return void(0, Sb.updateAnalyticsConsent)(!1);
        const Hb = window.__tcfapi;
        Hb ? Hb("getNonIABVendorConsents", 2, ((bb, Qb) => {
          var Yb;
          Vb === Lb && (0, Sb.updateAnalyticsConsent)(Qb && !0 === (null === (Yb = bb.nonIabVendorConsents) || void 0 === Yb ? void 0 : Yb[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var mb = Qb(6692);
    const Ab = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
    class Fb extends Yb.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Ab
      }
      static async setup() {
        return (0, Hb.canonicaliseZonesWhenIdle)(Ab), (0, Sb.setUpGtag)({
            tcfCmp: !0
          }), await (0, Vb.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void fb(window.__tcfapi);
            let bb = 0;
            const Lb = window.setInterval((() => {
              bb++;
              const Qb = window.__tcfapi;
              Qb ? (window.clearInterval(Lb), fb(Qb)) : bb >= 150 && window.clearInterval(Lb)
            }), 200)
          }(), new Fb
      }
      playRewarded(bb, Lb) {
        if ("undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Qb = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Qb
            })
          })), window.adStartSoPause(bb, {
            onFailCb: Lb
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Lb()
      }
      playVideoAd(bb, Lb) {
        "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Lb ? ` (alias: ${Lb})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Lb
          })
        })), window.adStartSoPause(bb)) : (bb(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(bb) {
        return (0, mb.c)(bb)
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(bb) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Lb,
          alias: Qb
        } = bb;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Lb,
            alias: Qb
          })
        })), console.log("AD: Requested aip banner", document.getElementById(bb.divId), Qb ? `(alias: ${Qb})` : "")
      }
      clearBanner(bb) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(bb.divId)
        })), console.log(`AD: Clearing aip banner ad ${bb.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(bb, Lb) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(bb.divId, Lb)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(bb, Lb) {
            Lb.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  6692: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      f: () => Yb
    });
    const Yb = "preroll",
      Vb = "PrerollWaiting",
      Hb = 1e4,
      Sb = /click the play icon/i,
      rb = 200;
    let fb = 0;

    function mb(bb) {
      const Lb = [...bb.querySelectorAll("video")];
      for (const Qb of bb.querySelectorAll("iframe")) {
        let bb = null;
        try {
          bb = Qb.contentDocument
        } catch {}
        null !== bb && Lb.push(...mb(bb))
      }
      return Lb
    }

    function Ab(bb) {
      return bb.clientWidth > 1 && bb.clientHeight > 1
    }

    function Fb(bb) {
      return !bb.paused && bb.currentTime > 0
    }

    function wb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hb;
      const Qb = document.getElementById(Yb);
      if (null === Qb) return bb(), () => {};
      let wb = !1;
      const Xb = Lb => {
          wb || (wb = !0, clearInterval(zb), clearTimeout(Pb), xb.disconnect(), kb.clear(), lb.abort(), fb--, 0 === fb && Qb.classList.remove(Vb), Lb && bb())
        },
        Gb = new WeakSet,
        Tb = new WeakSet,
        kb = new Set,
        ib = bb => {
          xb.observe(bb, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ab = new WeakSet,
        lb = new AbortController,
        Nb = bb => {
          if (wb) return;
          ab.has(bb) || (ab.add(bb), bb.addEventListener("load", (() => {
            Nb(bb)
          }), {
            signal: lb.signal
          }));
          let Lb = null;
          try {
            Lb = bb.contentDocument
          } catch {}
          if (null !== Lb && !kb.has(Lb)) {
            kb.add(Lb), ib(Lb);
            for (const bb of Lb.querySelectorAll("iframe")) Nb(bb)
          }
        },
        sb = bb => {
          let Lb = !1;
          for (const Vb of bb) {
            var Qb;
            "characterData" === Vb.type && Sb.test(null !== (Qb = Vb.target.textContent) && void 0 !== Qb ? Qb : "") && (Lb = !0), "attributes" === Vb.type && (null === Vb.oldValue || Vb.target.hasAttribute("autoplay") || Gb.add(Vb.target));
            for (const bb of Vb.addedNodes) {
              var Yb;
              if (Sb.test(null !== (Yb = bb.textContent) && void 0 !== Yb ? Yb : "") && (Lb = !0), "IFRAME" === bb.nodeName) Nb(bb);
              else if (bb.nodeType === Node.ELEMENT_NODE)
                for (const Lb of bb.querySelectorAll("iframe")) Nb(Lb)
            }
          }
          Lb && Xb(!0)
        },
        xb = new MutationObserver(sb);
      ib(Qb);
      for (const Yb of Qb.querySelectorAll("iframe")) Nb(Yb);
      fb++, Qb.classList.add(Vb);
      const zb = setInterval((() => {
          if (sb(xb.takeRecords()), !wb) {
            for (const bb of Qb.querySelectorAll("iframe")) Nb(bb);
            for (const bb of mb(Qb))
              if (bb.autoplay ? Tb.add(bb) : Tb.has(bb) && Gb.add(bb), Ab(bb) && (Fb(bb) || Gb.has(bb) && !bb.autoplay)) return void Xb(!0)
          }
        }), rb),
        Pb = setTimeout((() => {
          console.warn(`AD: no ad video played in #preroll within ${Lb/1e3}s, letting it take clicks`), Xb(!0)
        }), Lb);
      return () => {
        Xb(!1)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);