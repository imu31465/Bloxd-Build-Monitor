export const id = 112;
export const ids = [112];
export const modules = {
  9801: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      AdinPlaySdkAdaptor: () => fw
    });
    var Fw = Uw(1775),
      Dw = Uw(425),
      uw = Uw(1512),
      jw = Uw(960),
      pw = Uw(5843),
      ow = Uw(5845);

    function Lw(ww) {
      let Pw = 0;
      ww("addEventListener", 2, ((ww, Uw) => {
        if (!Uw) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ww.gdprApplies && (0, pw.noteNoGdprChoiceComing)();
        const Fw = function(ww) {
          const Pw = "useractioncomplete" === ww.eventStatus || "tcloaded" === ww.eventStatus && !!ww.tcString;
          return ww.gdprApplies && Pw ? ow.d.every((Pw => !0 === ww.purpose.consents[Pw])) : null
        }(ww);
        if (null === Fw) return;
        const Dw = ++Pw;
        if (!Fw) return void(0, pw.updateAnalyticsConsent)(!1);
        const uw = window.__tcfapi;
        uw ? uw("getNonIABVendorConsents", 2, ((ww, Uw) => {
          var Fw;
          Dw === Pw && (0, pw.updateAnalyticsConsent)(Uw && !0 === (null === (Fw = ww.nonIabVendorConsents) || void 0 === Fw ? void 0 : Fw[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var Kw = Uw(943),
      tw = Uw(5981),
      ew = Uw(1993);

    function Qw(ww) {
      const Pw = Array.isArray(ww) ? ww.flat(2)[0] : void 0;
      if ("string" !== typeof Pw) return "";
      const Uw = Pw.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return Kw.n.test(Uw) ? Uw : ""
    }

    function hw(ww) {
      return "number" === typeof ww && Number.isSafeInteger(ww) && ww >= 0 ? ww : 0
    }

    function Ew(ww) {
      var Pw, Uw, Fw;
      const Dw = "string" === typeof ww ? ww : "",
        uw = "" === Dw ? null : null !== (Pw = null === (Uw = document.getElementById(Dw)) || void 0 === Uw ? void 0 : Uw.closest(`[${tw.d}]`)) && void 0 !== Pw ? Pw : null,
        jw = null !== (Fw = null === uw || void 0 === uw ? void 0 : uw.getAttribute(tw.d)) && void 0 !== Fw ? Fw : "";
      return {
        placement: Kw.o.test(jw) ? jw : "",
        adUnit: ((null === uw || void 0 === uw ? void 0 : uw.id) || Dw).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Kw.Y)
      }
    }
    class Zw {
      constructor() {
        this.counts = new Map
      }
      add(ww) {
        const Pw = JSON.stringify(ww),
          Uw = this.counts.get(Pw);
        void 0 === Uw ? (this.counts.set(Pw, {
          count: ww,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : Uw.ads = Math.min(Uw.ads + 1, Kw.W)
      }
      send() {
        for (const {
            count: ww,
            ads: Pw
          }
          of this.counts.values())(0, ew.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...ww,
          count: Pw
        });
        this.counts.clear()
      }
    }

    function gw(ww, Pw) {
      return Uw => {
        try {
          Pw(Uw)
        } catch (Fw) {
          console.error(`AD: couldn't count ${ww}`, Fw)
        }
      }
    }

    function Ww(ww, Pw, Uw) {
      let Fw = 0,
        Dw = null;
      const uw = () => {
        Dw = null;
        const jw = Pw();
        "function" === typeof(null === jw || void 0 === jw ? void 0 : jw.push) ? jw.push(Uw): ++Fw < 120 ? Dw = setTimeout(uw, 1e3) : console.warn(`AD: no ${ww} to count ads from`)
      };
      return uw(), () => {
        null !== Dw && clearTimeout(Dw)
      }
    }

    function nw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Pw = new Zw;
      let Uw = !1;
      const Fw = gw("a Prebid win", (ww => {
          Uw || function(ww, Pw) {
            var Uw;
            ww.add({
              ...Ew(null === Pw || void 0 === Pw ? void 0 : Pw.adUnitCode),
              source: "prebid",
              advertiserDomain: Qw(null === Pw || void 0 === Pw || null === (Uw = Pw.meta) || void 0 === Uw ? void 0 : Uw.advertiserDomains),
              gptAdvertiserId: 0,
              gptOrderId: 0
            })
          }(Pw, ww)
        })),
        Dw = gw("a GPT render", (ww => {
          Uw || function(ww, Pw) {
            var Uw, Fw, Dw, uw;
            !1 === (null === Pw || void 0 === Pw ? void 0 : Pw.isEmpty) && ww.add({
              ...Ew(null === (Uw = Pw.slot) || void 0 === Uw || null === (Fw = Uw.getSlotElementId) || void 0 === Fw ? void 0 : Fw.call(Uw)),
              source: "gpt",
              advertiserDomain: Qw(null === (Dw = Pw.slot) || void 0 === Dw || null === (uw = Dw.getTargeting) || void 0 === uw ? void 0 : uw.call(Dw, "hb_adomain")),
              gptAdvertiserId: hw(Pw.advertiserId),
              gptOrderId: hw(Pw.campaignId)
            })
          }(Pw, ww)
        })),
        uw = Ww("pbjs.que", (() => {
          var Pw;
          return null === (Pw = ww.pbjs) || void 0 === Pw ? void 0 : Pw.que
        }), gw("Prebid's wins: no listener", (() => {
          var Pw, Uw;
          null === (Pw = ww.pbjs) || void 0 === Pw || null === (Uw = Pw.onEvent) || void 0 === Uw || Uw.call(Pw, "bidWon", Fw)
        }))),
        jw = Ww("googletag.cmd", (() => {
          var Pw;
          return null === (Pw = ww.googletag) || void 0 === Pw ? void 0 : Pw.cmd
        }), gw("GPT's renders: no listener", (() => {
          var Pw, Uw, Fw, uw;
          null === (Pw = ww.googletag) || void 0 === Pw || null === (Uw = Pw.pubads) || void 0 === Uw || null === (Fw = (uw = Uw.call(Pw)).addEventListener) || void 0 === Fw || Fw.call(uw, "slotRenderEnded", Dw)
        }))),
        pw = setInterval((() => {
          Pw.send()
        }), 3e5),
        ow = (0, ew.onFlushingClientAnalyticsEvents)((() => {
          Pw.send()
        }));
      return () => {
        Uw || (Uw = !0, uw(), jw(), clearInterval(pw), ow(), Pw.send())
      }
    }
    var sw = Uw(7617),
      aw = Uw(7622),
      Aw = Uw(2337);
    const lw = "data-preroll-unseen";

    function dw() {
      const ww = document.getElementById(sw.i);
      if (null === ww) return () => {};
      let Pw = !1,
        Uw = null;
      const Fw = () => {
          if (Pw) return;
          ! function(ww) {
            const Pw = ww.ownerDocument.defaultView;
            if (null === Pw) return;
            const Uw = (ww, Fw) => {
              const Dw = Fw * (0, aw.g)(ww, Pw),
                uw = Dw < aw.j;
              uw !== ww.hasAttribute(lw) && (uw ? ww.setAttribute(lw, "") : ww.removeAttribute(lw));
              for (const Pw of ww.children) Uw(Pw, Dw)
            };
            Uw(ww, 1)
          }(ww);
          const Dw = null !== ww.firstElementChild && function() {
            if ((0, Aw.h)()) return !0;
            const ww = (0, Aw.d)();
            return null !== ww && performance.now() - ww.endedAt < 5e3
          }();
          Dw && null === Uw ? Uw = setInterval(Fw, 250) : Dw || null === Uw || (clearInterval(Uw), Uw = null)
        },
        Dw = new MutationObserver(Fw);
      return Dw.observe(ww, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Aw.q)(Fw), Fw(), () => {
        Pw = !0, Dw.disconnect(), null !== Uw && clearInterval(Uw)
      }
    }
    var Hw = Uw(868),
      qw = Uw(142);
    const Mw = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      mw = sw.o;
    class fw extends Fw.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Mw, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, jw.canonicaliseZonesWhenIdle)(Mw), (0, pw.setUpGtag)({
            tcfCmp: !0
          }), dw(), await (0, uw.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Lw(window.__tcfapi);
            let ww = 0;
            const Pw = window.setInterval((() => {
              ww++;
              const Uw = window.__tcfapi;
              Uw ? (window.clearInterval(Pw), Lw(Uw)) : ww >= 150 && window.clearInterval(Pw)
            }), 200)
          }(), nw(), "bloxd" === Hw.siteUsed && (0, Dw.f)() && "1" === qw.currentUrl.getSearchParam("hash") && Uw.e(348).then((() => Uw(43656))).then((ww => {
            let {
              startVenatusHashedEmailId: Pw
            } = ww;
            Pw()
          })).catch((ww => {
            console.error("AD: Failed to load the hashed email ID:", ww)
          })), new fw
      }
      playRewarded(ww, Pw) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Uw = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Uw
            })
          })), window.adStartSoPause(ww, {
            onFailCb: Pw
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Pw()
      }
      playVideoAd(ww, Pw) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Pw ? ` (alias: ${Pw})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Pw
          })
        })), window.adStartSoPause(ww)) : (ww(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(ww) {
        return (0, sw.b)(ww)
      }
      isVideoAdLayerShowing() {
        const ww = document.getElementById(sw.i);
        return null !== ww && ww.childElementCount > 0 && "none" !== getComputedStyle(ww).display
      }
      clearUnseenVideoAd() {
        const ww = document.getElementById(sw.i);
        if (null === ww) return;
        const Pw = () => {
          null !== ww.firstChild && ww.replaceChildren(), "none" !== ww.style.display && (ww.style.display = "none")
        };
        Pw(), this.stopKeepingCleared();
        const Uw = new MutationObserver(Pw);
        Uw.observe(ww, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const Fw = setTimeout((() => {
          this.stopKeepingCleared()
        }), mw);
        this.stopKeepingCleared = () => {
          Uw.disconnect(), clearTimeout(Fw), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ww) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Pw,
          alias: Uw
        } = ww;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Pw,
            alias: Uw
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ww.divId), Uw ? `(alias: ${Uw})` : "")
      }
      clearBanner(ww) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ww.divId)
        })), console.log(`AD: Clearing aip banner ad ${ww.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ww, Pw) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ww.divId, Pw)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ww, Pw) {
            Pw.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7617: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => nw,
      f: () => tw,
      i: () => Dw,
      m: () => ew,
      o: () => Zw
    });
    var Fw = Uw(7622);
    const Dw = "preroll",
      uw = "PrerollWaiting",
      jw = 1e4,
      pw = /click the play icon/i,
      ow = 200;
    let Lw = 0,
      Kw = null;

    function tw() {
      return {
        waiting: Lw > 0,
        newest: Kw
      }
    }

    function ew() {
      const ww = document.getElementById(Dw);
      return null === ww ? null : Qw(ww).filter(hw).map((ww => ({
        width: ww.clientWidth,
        height: ww.clientHeight,
        state: ww.ended ? "ended" : Ew(ww) ? "playing" : "paused",
        playedS: ww.currentTime
      })))
    }

    function Qw(ww) {
      const Pw = [...ww.querySelectorAll("video")];
      for (const Uw of ww.querySelectorAll("iframe")) {
        let ww = null;
        try {
          ww = Uw.contentDocument
        } catch {}
        null !== ww && Pw.push(...Qw(ww))
      }
      return Pw
    }

    function hw(ww) {
      return ww.clientWidth > 1 && ww.clientHeight > 1
    }

    function Ew(ww) {
      return !ww.paused && ww.currentTime > 0
    }
    const Zw = 6e4,
      gw = 1e3,
      Ww = 5e3;

    function nw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jw,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zw;
      const tw = document.getElementById(Dw);
      if (null === tw) return ww(!0), () => {};
      const ew = {
        opened: null,
        shown: null
      };
      Kw = ew;
      let nw = !1;
      const sw = ww => {
        nw || (nw = !0, ew.opened = {
          why: ww,
          at: performance.now()
        }, clearTimeout(Cw), Lw--, 0 === Lw && tw.classList.remove(uw))
      };
      let aw = !1;
      const Aw = Pw => {
          if (aw) return;
          aw = !0, clearInterval(Yw), clearTimeout(yw), zw.disconnect(), Hw.clear();
          for (const ww of kw) ww.removeEventListener("resize", iw);
          window.removeEventListener("orientationchange", iw), mw.abort();
          const Uw = nw;
          sw(Pw), "ended" !== Pw && (Uw && (ew.shown = {
            why: Pw,
            at: performance.now()
          }), ww(!0))
        },
        lw = new WeakSet,
        dw = new WeakSet,
        Hw = new Set,
        qw = ww => {
          zw.observe(ww, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Mw = new WeakSet,
        mw = new AbortController,
        fw = ww => {
          if (aw) return;
          Mw.has(ww) || (Mw.add(ww), ww.addEventListener("load", (() => {
            fw(ww)
          }), {
            signal: mw.signal
          }));
          let Pw = null;
          try {
            Pw = ww.contentDocument
          } catch {}
          if (null !== Pw && !Hw.has(Pw)) {
            Hw.add(Pw), qw(Pw);
            for (const ww of Pw.querySelectorAll("iframe")) fw(ww)
          }
        },
        Bw = ww => {
          let Pw = !1;
          for (const Dw of ww) {
            var Uw;
            "characterData" === Dw.type && pw.test(null !== (Uw = Dw.target.textContent) && void 0 !== Uw ? Uw : "") && (Pw = !0), "attributes" === Dw.type && (null === Dw.oldValue || Dw.target.hasAttribute("autoplay") || lw.add(Dw.target));
            for (const ww of Dw.addedNodes) {
              var Fw;
              if (pw.test(null !== (Fw = ww.textContent) && void 0 !== Fw ? Fw : "") && (Pw = !0), "IFRAME" === ww.nodeName) fw(ww);
              else if (ww.nodeType === Node.ELEMENT_NODE)
                for (const Pw of ww.querySelectorAll("iframe")) fw(Pw)
            }
          }
          Pw && Aw("clickToPlay")
        },
        zw = new MutationObserver(Bw);
      qw(tw);
      for (const Fw of tw.querySelectorAll("iframe")) fw(Fw);
      Lw++, tw.classList.add(uw);
      const Yw = setInterval((() => {
        if (Bw(zw.takeRecords()), !aw) {
          for (const ww of tw.querySelectorAll("iframe")) fw(ww);
          if ((0, Fw.e)(tw)) Aw("frame");
          else
            for (const ww of Qw(tw))
              if (ww.autoplay ? dw.add(ww) : dw.has(ww) && lw.add(ww), hw(ww) && (Ew(ww) || lw.has(ww) && !ww.autoplay)) return void Aw("video")
        }
      }), ow);
      let Sw = -1 / 0;
      const iw = () => {
          Sw = Date.now()
        },
        kw = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Fw of kw) Fw.addEventListener("resize", iw);
      window.addEventListener("orientationchange", iw);
      const xw = Date.now(),
        Gw = xw + Pw + Ww,
        vw = () => {
          const Pw = Sw + gw - Date.now();
          Pw > 0 && Date.now() < Gw ? Cw = setTimeout(vw, Math.min(Pw, Gw - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-xw)/1e3}s, letting it take clicks`), sw("bound"), ww(!1))
        };
      let Cw = setTimeout(vw, Pw);
      const yw = setTimeout((() => {
        Aw("ended")
      }), Math.max(Pw, Uw));
      return () => {
        Aw("ended")
      }
    }
  },
  7622: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      g: () => uw,
      j: () => Fw
    });
    const Fw = .05,
      Dw = .25;

    function uw(ww, Pw) {
      const Uw = Number.parseFloat(Pw.getComputedStyle(ww).opacity);
      return Number.isNaN(Uw) ? 1 : Uw
    }

    function jw(ww, Pw, Uw) {
      let Fw = 1,
        Dw = ww;
      for (; null !== Dw;) Fw *= uw(Dw, Uw), Dw = Dw === Pw ? null : Dw.parentElement;
      return Fw
    }

    function pw(ww) {
      const Pw = ww.ownerDocument.defaultView;
      if (null === Pw) return !1;
      const Uw = Pw.innerWidth * Pw.innerHeight * Dw;
      for (const Dw of ww.querySelectorAll("iframe")) {
        var uw;
        if (!(Dw.clientWidth * Dw.clientHeight < Uw || !1 === (null === (uw = Dw.checkVisibility) || void 0 === uw ? void 0 : uw.call(Dw, {
            visibilityProperty: !0
          }))) && jw(Dw, ww, Pw) >= Fw) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);