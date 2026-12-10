export const id = 103;
export const ids = [103];
export const modules = {
  8991: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      AdinPlaySdkAdaptor: () => Qs
    });
    var us = Gs(1586),
      ns = Gs(1364),
      cs = Gs(846),
      Es = Gs(5306),
      Ks = Gs(5312);

    function bs(ss) {
      let ws = 0;
      ss("addEventListener", 2, ((ss, Gs) => {
        if (!Gs) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ss.gdprApplies && (0, Es.noteNoGdprChoiceComing)();
        const us = function(ss) {
          const ws = "useractioncomplete" === ss.eventStatus || "tcloaded" === ss.eventStatus && !!ss.tcString;
          return ss.gdprApplies && ws ? Ks.b.every((ws => !0 === ss.purpose.consents[ws])) : null
        }(ss);
        if (null === us) return;
        const ns = ++ws;
        if (!us) return void(0, Es.updateAnalyticsConsent)(!1);
        const cs = window.__tcfapi;
        cs ? cs("getNonIABVendorConsents", 2, ((ss, Gs) => {
          var us;
          ns === ws && (0, Es.updateAnalyticsConsent)(Gs && !0 === (null === (us = ss.nonIabVendorConsents) || void 0 === us ? void 0 : us[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var os = Gs(6936),
      Zs = Gs(6938),
      Us = Gs(2071);
    const Ps = "data-preroll-unseen";

    function xs() {
      const ss = document.getElementById(os.i);
      if (null === ss) return () => {};
      let ws = !1,
        Gs = null;
      const us = () => {
          if (ws) return;
          ! function(ss) {
            const ws = ss.ownerDocument.defaultView;
            if (null === ws) return;
            const Gs = (ss, us) => {
              const ns = us * (0, Zs.f)(ss, ws),
                cs = ns < Zs.j;
              cs !== ss.hasAttribute(Ps) && (cs ? ss.setAttribute(Ps, "") : ss.removeAttribute(Ps));
              for (const ws of ss.children) Gs(ws, ns)
            };
            Gs(ss, 1)
          }(ss);
          const ns = null !== ss.firstElementChild && function() {
            if ((0, Us.e)()) return !0;
            const ss = (0, Us.b)();
            return null !== ss && performance.now() - ss.endedAt < 5e3
          }();
          ns && null === Gs ? Gs = setInterval(us, 250) : ns || null === Gs || (clearInterval(Gs), Gs = null)
        },
        ns = new MutationObserver(us);
      return ns.observe(ss, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Us.n)(us), us(), () => {
        ws = !0, ns.disconnect(), null !== Gs && clearInterval(Gs)
      }
    }
    const qs = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      ks = os.n;
    class Qs extends us.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = qs, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, cs.canonicaliseZonesWhenIdle)(qs), (0, Es.setUpGtag)({
            tcfCmp: !0
          }), xs(), await (0, ns.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void bs(window.__tcfapi);
            let ss = 0;
            const ws = window.setInterval((() => {
              ss++;
              const Gs = window.__tcfapi;
              Gs ? (window.clearInterval(ws), bs(Gs)) : ss >= 150 && window.clearInterval(ws)
            }), 200)
          }(), new Qs
      }
      playRewarded(ss, ws) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Gs = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Gs
            })
          })), window.adStartSoPause(ss, {
            onFailCb: ws
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), ws()
      }
      playVideoAd(ss, ws) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (ws ? ` (alias: ${ws})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: ws
          })
        })), window.adStartSoPause(ss)) : (ss(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(ss) {
        return (0, os.d)(ss)
      }
      isVideoAdLayerShowing() {
        const ss = document.getElementById(os.i);
        return null !== ss && ss.childElementCount > 0 && "none" !== getComputedStyle(ss).display
      }
      clearUnseenVideoAd() {
        const ss = document.getElementById(os.i);
        if (null === ss) return;
        const ws = () => {
          null !== ss.firstChild && ss.replaceChildren(), "none" !== ss.style.display && (ss.style.display = "none")
        };
        ws(), this.stopKeepingCleared();
        const Gs = new MutationObserver(ws);
        Gs.observe(ss, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const us = setTimeout((() => {
          this.stopKeepingCleared()
        }), ks);
        this.stopKeepingCleared = () => {
          Gs.disconnect(), clearTimeout(us), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ss) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: ws,
          alias: Gs
        } = ss;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: ws,
            alias: Gs
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ss.divId), Gs ? `(alias: ${Gs})` : "")
      }
      clearBanner(ss) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ss.divId)
        })), console.log(`AD: Clearing aip banner ad ${ss.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ss, ws) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ss.divId, ws)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ss, ws) {
            ws.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  6936: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Cs,
      h: () => Us,
      i: () => ns,
      l: () => Ps,
      n: () => Qs
    });
    var us = Gs(6938);
    const ns = "preroll",
      cs = "PrerollWaiting",
      Es = 1e4,
      Ks = /click the play icon/i,
      bs = 200;
    let os = 0,
      Zs = null;

    function Us() {
      return {
        waiting: os > 0,
        newest: Zs
      }
    }

    function Ps() {
      const ss = document.getElementById(ns);
      return null === ss ? null : xs(ss).filter(qs).map((ss => ({
        width: ss.clientWidth,
        height: ss.clientHeight,
        state: ss.ended ? "ended" : ks(ss) ? "playing" : "paused",
        playedS: ss.currentTime
      })))
    }

    function xs(ss) {
      const ws = [...ss.querySelectorAll("video")];
      for (const Gs of ss.querySelectorAll("iframe")) {
        let ss = null;
        try {
          ss = Gs.contentDocument
        } catch {}
        null !== ss && ws.push(...xs(ss))
      }
      return ws
    }

    function qs(ss) {
      return ss.clientWidth > 1 && ss.clientHeight > 1
    }

    function ks(ss) {
      return !ss.paused && ss.currentTime > 0
    }
    const Qs = 6e4,
      Ms = 1e3,
      ls = 5e3;

    function Cs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs;
      const Us = document.getElementById(ns);
      if (null === Us) return ss(!0), () => {};
      const Ps = {
        opened: null,
        shown: null
      };
      Zs = Ps;
      let Cs = !1;
      const ms = ss => {
        Cs || (Cs = !0, Ps.opened = {
          why: ss,
          at: performance.now()
        }, clearTimeout(Ls), os--, 0 === os && Us.classList.remove(cs))
      };
      let gs = !1;
      const rs = ws => {
          if (gs) return;
          gs = !0, clearInterval(Ts), clearTimeout(ps), Hs.disconnect(), Fs.clear();
          for (const ss of ts) ss.removeEventListener("resize", Ss);
          window.removeEventListener("orientationchange", Ss), Is.abort();
          const Gs = Cs;
          ms(ws), "ended" !== ws && (Gs && (Ps.shown = {
            why: ws,
            at: performance.now()
          }), ss(!0))
        },
        Ds = new WeakSet,
        ys = new WeakSet,
        Fs = new Set,
        zs = ss => {
          Hs.observe(ss, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Os = new WeakSet,
        Is = new AbortController,
        es = ss => {
          if (gs) return;
          Os.has(ss) || (Os.add(ss), ss.addEventListener("load", (() => {
            es(ss)
          }), {
            signal: Is.signal
          }));
          let ws = null;
          try {
            ws = ss.contentDocument
          } catch {}
          if (null !== ws && !Fs.has(ws)) {
            Fs.add(ws), zs(ws);
            for (const ss of ws.querySelectorAll("iframe")) es(ss)
          }
        },
        Bs = ss => {
          let ws = !1;
          for (const ns of ss) {
            var Gs;
            "characterData" === ns.type && Ks.test(null !== (Gs = ns.target.textContent) && void 0 !== Gs ? Gs : "") && (ws = !0), "attributes" === ns.type && (null === ns.oldValue || ns.target.hasAttribute("autoplay") || Ds.add(ns.target));
            for (const ss of ns.addedNodes) {
              var us;
              if (Ks.test(null !== (us = ss.textContent) && void 0 !== us ? us : "") && (ws = !0), "IFRAME" === ss.nodeName) es(ss);
              else if (ss.nodeType === Node.ELEMENT_NODE)
                for (const ws of ss.querySelectorAll("iframe")) es(ws)
            }
          }
          ws && rs("clickToPlay")
        },
        Hs = new MutationObserver(Bs);
      zs(Us);
      for (const us of Us.querySelectorAll("iframe")) es(us);
      os++, Us.classList.add(cs);
      const Ts = setInterval((() => {
        if (Bs(Hs.takeRecords()), !gs) {
          for (const ss of Us.querySelectorAll("iframe")) es(ss);
          if ((0, us.d)(Us)) rs("frame");
          else
            for (const ss of xs(Us))
              if (ss.autoplay ? ys.add(ss) : ys.has(ss) && Ds.add(ss), qs(ss) && (ks(ss) || Ds.has(ss) && !ss.autoplay)) return void rs("video")
        }
      }), bs);
      let hs = -1 / 0;
      const Ss = () => {
          hs = Date.now()
        },
        ts = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const us of ts) us.addEventListener("resize", Ss);
      window.addEventListener("orientationchange", Ss);
      const Rs = Date.now(),
        Ws = Rs + ws + ls,
        Vs = () => {
          const ws = hs + Ms - Date.now();
          ws > 0 && Date.now() < Ws ? Ls = setTimeout(Vs, Math.min(ws, Ws - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Rs)/1e3}s, letting it take clicks`), ms("bound"), ss(!1))
        };
      let Ls = setTimeout(Vs, ws);
      const ps = setTimeout((() => {
        rs("ended")
      }), Math.max(ws, Gs));
      return () => {
        rs("ended")
      }
    }
  },
  6938: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      f: () => cs,
      j: () => us
    });
    const us = .05,
      ns = .25;

    function cs(ss, ws) {
      const Gs = Number.parseFloat(ws.getComputedStyle(ss).opacity);
      return Number.isNaN(Gs) ? 1 : Gs
    }

    function Es(ss, ws, Gs) {
      let us = 1,
        ns = ss;
      for (; null !== ns;) us *= cs(ns, Gs), ns = ns === ws ? null : ns.parentElement;
      return us
    }

    function Ks(ss) {
      const ws = ss.ownerDocument.defaultView;
      if (null === ws) return !1;
      const Gs = ws.innerWidth * ws.innerHeight * ns;
      for (const ns of ss.querySelectorAll("iframe")) {
        var cs;
        if (!(ns.clientWidth * ns.clientHeight < Gs || !1 === (null === (cs = ns.checkVisibility) || void 0 === cs ? void 0 : cs.call(ns, {
            visibilityProperty: !0
          }))) && Es(ns, ss, ws) >= us) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);