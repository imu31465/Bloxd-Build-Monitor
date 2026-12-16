export const id = 112;
export const ids = [112];
export const modules = {
  10047: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      AdinPlaySdkAdaptor: () => AI
    });
    var pI = iI(1827),
      rI = iI(415),
      mI = iI(1553),
      EI = iI(958),
      gI = iI(5944),
      wI = iI(5952);

    function MI(II) {
      let JI = 0;
      II("addEventListener", 2, ((II, iI) => {
        if (!iI) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === II.gdprApplies && (0, gI.noteNoGdprChoiceComing)();
        const pI = function(II) {
          const JI = "useractioncomplete" === II.eventStatus || "tcloaded" === II.eventStatus && !!II.tcString;
          return II.gdprApplies && JI ? wI.b.every((JI => !0 === II.purpose.consents[JI])) : null
        }(II);
        if (null === pI) return;
        const rI = ++JI;
        if (!pI) return void(0, gI.updateAnalyticsConsent)(!1);
        const mI = window.__tcfapi;
        mI ? mI("getNonIABVendorConsents", 2, ((II, iI) => {
          var pI;
          rI === JI && (0, gI.updateAnalyticsConsent)(iI && !0 === (null === (pI = II.nonIabVendorConsents) || void 0 === pI ? void 0 : pI[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var uI = iI(946),
      xI = iI(6108),
      kI = iI(2063);

    function eI(II) {
      const JI = Array.isArray(II) ? II.flat(2)[0] : void 0;
      if ("string" !== typeof JI) return "";
      const iI = JI.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return uI.l.test(iI) ? iI : ""
    }

    function PI(II) {
      return "number" === typeof II && Number.isSafeInteger(II) && II >= 0 ? II : 0
    }

    function DI(II) {
      var JI, iI, pI;
      const rI = "string" === typeof II ? II : "",
        mI = "" === rI ? null : null !== (JI = null === (iI = document.getElementById(rI)) || void 0 === iI ? void 0 : iI.closest(`[${xI.b}]`)) && void 0 !== JI ? JI : null,
        EI = null !== (pI = null === mI || void 0 === mI ? void 0 : mI.getAttribute(xI.b)) && void 0 !== pI ? pI : "";
      return {
        placement: uI.o.test(EI) ? EI : "",
        adUnit: ((null === mI || void 0 === mI ? void 0 : mI.id) || rI).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, uI.db)
      }
    }
    class LI {
      constructor() {
        this.counts = new Map
      }
      add(II) {
        const JI = JSON.stringify(II),
          iI = this.counts.get(JI);
        void 0 === iI ? (this.counts.set(JI, {
          count: II,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : iI.ads = Math.min(iI.ads + 1, uI.bb)
      }
      send() {
        for (const {
            count: II,
            ads: JI
          }
          of this.counts.values())(0, kI.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...II,
          count: JI
        });
        this.counts.clear()
      }
    }

    function XI(II, JI) {
      return iI => {
        try {
          JI(iI)
        } catch (pI) {
          console.error(`AD: couldn't count ${II}`, pI)
        }
      }
    }

    function HI(II, JI, iI) {
      let pI = 0,
        rI = null;
      const mI = () => {
        rI = null;
        const EI = JI();
        "function" === typeof(null === EI || void 0 === EI ? void 0 : EI.push) ? EI.push(iI): ++pI < 120 ? rI = setTimeout(mI, 1e3) : console.warn(`AD: no ${II} to count ads from`)
      };
      return mI(), () => {
        null !== rI && clearTimeout(rI)
      }
    }

    function qI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const JI = new LI;
      let iI = !1;
      const pI = XI("a Prebid win", (II => {
          iI || function(II, JI) {
            var iI;
            II.add({
              ...DI(null === JI || void 0 === JI ? void 0 : JI.adUnitCode),
              source: "prebid",
              advertiserDomain: eI(null === JI || void 0 === JI || null === (iI = JI.meta) || void 0 === iI ? void 0 : iI.advertiserDomains),
              gptAdvertiserId: 0,
              gptOrderId: 0
            })
          }(JI, II)
        })),
        rI = XI("a GPT render", (II => {
          iI || function(II, JI) {
            var iI, pI, rI, mI;
            !1 === (null === JI || void 0 === JI ? void 0 : JI.isEmpty) && II.add({
              ...DI(null === (iI = JI.slot) || void 0 === iI || null === (pI = iI.getSlotElementId) || void 0 === pI ? void 0 : pI.call(iI)),
              source: "gpt",
              advertiserDomain: eI(null === (rI = JI.slot) || void 0 === rI || null === (mI = rI.getTargeting) || void 0 === mI ? void 0 : mI.call(rI, "hb_adomain")),
              gptAdvertiserId: PI(JI.advertiserId),
              gptOrderId: PI(JI.campaignId)
            })
          }(JI, II)
        })),
        mI = HI("pbjs.que", (() => {
          var JI;
          return null === (JI = II.pbjs) || void 0 === JI ? void 0 : JI.que
        }), XI("Prebid's wins: no listener", (() => {
          var JI, iI;
          null === (JI = II.pbjs) || void 0 === JI || null === (iI = JI.onEvent) || void 0 === iI || iI.call(JI, "bidWon", pI)
        }))),
        EI = HI("googletag.cmd", (() => {
          var JI;
          return null === (JI = II.googletag) || void 0 === JI ? void 0 : JI.cmd
        }), XI("GPT's renders: no listener", (() => {
          var JI, iI, pI, mI;
          null === (JI = II.googletag) || void 0 === JI || null === (iI = JI.pubads) || void 0 === iI || null === (pI = (mI = iI.call(JI)).addEventListener) || void 0 === pI || pI.call(mI, "slotRenderEnded", rI)
        }))),
        gI = setInterval((() => {
          JI.send()
        }), 3e5),
        wI = (0, kI.onFlushingClientAnalyticsEvents)((() => {
          JI.send()
        }));
      return () => {
        iI || (iI = !0, mI(), EI(), clearInterval(gI), wI(), JI.send())
      }
    }
    var hI = iI(7689),
      ZI = iI(7698),
      KI = iI(2394);
    const yI = "data-preroll-unseen";

    function cI() {
      const II = document.getElementById(hI.i);
      if (null === II) return () => {};
      let JI = !1,
        iI = null;
      const pI = () => {
          if (JI) return;
          ! function(II) {
            const JI = II.ownerDocument.defaultView;
            if (null === JI) return;
            const iI = (II, pI) => {
              const rI = pI * (0, ZI.f)(II, JI),
                mI = rI < ZI.i;
              mI !== II.hasAttribute(yI) && (mI ? II.setAttribute(yI, "") : II.removeAttribute(yI));
              for (const JI of II.children) iI(JI, rI)
            };
            iI(II, 1)
          }(II);
          const rI = null !== II.firstElementChild && function() {
            if ((0, KI.d)()) return !0;
            const II = (0, KI.b)();
            return null !== II && performance.now() - II.endedAt < 5e3
          }();
          rI && null === iI ? iI = setInterval(pI, 250) : rI || null === iI || (clearInterval(iI), iI = null)
        },
        rI = new MutationObserver(pI);
      return rI.observe(II, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, KI.l)(pI), pI(), () => {
        JI = !0, rI.disconnect(), null !== iI && clearInterval(iI)
      }
    }
    var nI = iI(870),
      CI = iI(121);
    const FI = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      NI = hI.q;
    class AI extends pI.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = FI, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, EI.canonicaliseZonesWhenIdle)(FI), (0, gI.setUpGtag)({
            tcfCmp: !0
          }), cI(), await (0, mI.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void MI(window.__tcfapi);
            let II = 0;
            const JI = window.setInterval((() => {
              II++;
              const iI = window.__tcfapi;
              iI ? (window.clearInterval(JI), MI(iI)) : II >= 150 && window.clearInterval(JI)
            }), 200)
          }(), qI(), "bloxd" === nI.siteUsed && (0, rI.g)() && "1" === CI.currentUrl.getSearchParam("hash") && iI.e(348).then((() => iI(44170))).then((II => {
            let {
              startVenatusHashedEmailId: JI
            } = II;
            JI()
          })).catch((II => {
            console.error("AD: Failed to load the hashed email ID:", II)
          })), new AI
      }
      playRewarded(II, JI) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const iI = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: iI
            })
          })), window.adStartSoPause(II, {
            onFailCb: JI
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), JI()
      }
      playVideoAd(II, JI) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (JI ? ` (alias: ${JI})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: JI
          })
        })), window.adStartSoPause(II)) : (II(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(II) {
        return (0, hI.b)(II)
      }
      isVideoAdLayerShowing() {
        const II = document.getElementById(hI.i);
        return null !== II && II.childElementCount > 0 && "none" !== getComputedStyle(II).display
      }
      clearUnseenVideoAd() {
        const II = document.getElementById(hI.i);
        if (null === II) return;
        const JI = () => {
          null !== II.firstChild && II.replaceChildren(), "none" !== II.style.display && (II.style.display = "none")
        };
        JI(), this.stopKeepingCleared();
        const iI = new MutationObserver(JI);
        iI.observe(II, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const pI = setTimeout((() => {
          this.stopKeepingCleared()
        }), NI);
        this.stopKeepingCleared = () => {
          iI.disconnect(), clearTimeout(pI), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(II) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: JI,
          alias: iI
        } = II;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: JI,
            alias: iI
          })
        })), console.log("AD: Requested aip banner", document.getElementById(II.divId), iI ? `(alias: ${iI})` : "")
      }
      clearBanner(II) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(II.divId)
        })), console.log(`AD: Clearing aip banner ad ${II.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(II, JI) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(II.divId, JI)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(II, JI) {
            JI.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7689: (II, JI, iI) => {
    iI.d(JI, {
      b: () => qI,
      e: () => xI,
      i: () => rI,
      m: () => kI,
      q: () => LI
    });
    var pI = iI(7698);
    const rI = "preroll",
      mI = "PrerollWaiting",
      EI = 1e4,
      gI = /click the play icon/i,
      wI = 200;
    let MI = 0,
      uI = null;

    function xI() {
      return {
        waiting: MI > 0,
        newest: uI
      }
    }

    function kI() {
      const II = document.getElementById(rI);
      return null === II ? null : eI(II).filter(PI).map((II => ({
        width: II.clientWidth,
        height: II.clientHeight,
        state: II.ended ? "ended" : DI(II) ? "playing" : "paused",
        playedS: II.currentTime
      })))
    }

    function eI(II) {
      const JI = [...II.querySelectorAll("video")];
      for (const iI of II.querySelectorAll("iframe")) {
        let II = null;
        try {
          II = iI.contentDocument
        } catch {}
        null !== II && JI.push(...eI(II))
      }
      return JI
    }

    function PI(II) {
      return II.clientWidth > 1 && II.clientHeight > 1
    }

    function DI(II) {
      return !II.paused && II.currentTime > 0
    }
    const LI = 6e4,
      XI = 1e3,
      HI = 5e3;

    function qI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI;
      const xI = document.getElementById(rI);
      if (null === xI) return II(!0), () => {};
      const kI = {
        opened: null,
        shown: null
      };
      uI = kI;
      let qI = !1;
      const hI = II => {
        qI || (qI = !0, kI.opened = {
          why: II,
          at: performance.now()
        }, clearTimeout(SI), MI--, 0 === MI && xI.classList.remove(mI))
      };
      let ZI = !1;
      const KI = JI => {
          if (ZI) return;
          ZI = !0, clearInterval(WI), clearTimeout(TI), bI.disconnect(), nI.clear();
          for (const II of oI) II.removeEventListener("resize", jI);
          window.removeEventListener("orientationchange", jI), NI.abort();
          const iI = qI;
          hI(JI), "ended" !== JI && (iI && (kI.shown = {
            why: JI,
            at: performance.now()
          }), II(!0))
        },
        yI = new WeakSet,
        cI = new WeakSet,
        nI = new Set,
        CI = II => {
          bI.observe(II, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        FI = new WeakSet,
        NI = new AbortController,
        AI = II => {
          if (ZI) return;
          FI.has(II) || (FI.add(II), II.addEventListener("load", (() => {
            AI(II)
          }), {
            signal: NI.signal
          }));
          let JI = null;
          try {
            JI = II.contentDocument
          } catch {}
          if (null !== JI && !nI.has(JI)) {
            nI.add(JI), CI(JI);
            for (const II of JI.querySelectorAll("iframe")) AI(II)
          }
        },
        VI = II => {
          let JI = !1;
          for (const rI of II) {
            var iI;
            "characterData" === rI.type && gI.test(null !== (iI = rI.target.textContent) && void 0 !== iI ? iI : "") && (JI = !0), "attributes" === rI.type && (null === rI.oldValue || rI.target.hasAttribute("autoplay") || yI.add(rI.target));
            for (const II of rI.addedNodes) {
              var pI;
              if (gI.test(null !== (pI = II.textContent) && void 0 !== pI ? pI : "") && (JI = !0), "IFRAME" === II.nodeName) AI(II);
              else if (II.nodeType === Node.ELEMENT_NODE)
                for (const JI of II.querySelectorAll("iframe")) AI(JI)
            }
          }
          JI && KI("clickToPlay")
        },
        bI = new MutationObserver(VI);
      CI(xI);
      for (const pI of xI.querySelectorAll("iframe")) AI(pI);
      MI++, xI.classList.add(mI);
      const WI = setInterval((() => {
        if (VI(bI.takeRecords()), !ZI) {
          for (const II of xI.querySelectorAll("iframe")) AI(II);
          if ((0, pI.e)(xI)) KI("frame");
          else
            for (const II of eI(xI))
              if (II.autoplay ? cI.add(II) : cI.has(II) && yI.add(II), PI(II) && (DI(II) || yI.has(II) && !II.autoplay)) return void KI("video")
        }
      }), wI);
      let GI = -1 / 0;
      const jI = () => {
          GI = Date.now()
        },
        oI = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const pI of oI) pI.addEventListener("resize", jI);
      window.addEventListener("orientationchange", jI);
      const fI = Date.now(),
        sI = fI + JI + HI,
        tI = () => {
          const JI = GI + XI - Date.now();
          JI > 0 && Date.now() < sI ? SI = setTimeout(tI, Math.min(JI, sI - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-fI)/1e3}s, letting it take clicks`), hI("bound"), II(!1))
        };
      let SI = setTimeout(tI, JI);
      const TI = setTimeout((() => {
        KI("ended")
      }), Math.max(JI, iI));
      return () => {
        KI("ended")
      }
    }
  },
  7698: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      f: () => mI,
      i: () => pI
    });
    const pI = .05,
      rI = .25;

    function mI(II, JI) {
      const iI = Number.parseFloat(JI.getComputedStyle(II).opacity);
      return Number.isNaN(iI) ? 1 : iI
    }

    function EI(II, JI, iI) {
      let pI = 1,
        rI = II;
      for (; null !== rI;) pI *= mI(rI, iI), rI = rI === JI ? null : rI.parentElement;
      return pI
    }

    function gI(II) {
      const JI = II.ownerDocument.defaultView;
      if (null === JI) return !1;
      const iI = JI.innerWidth * JI.innerHeight * rI;
      for (const rI of II.querySelectorAll("iframe")) {
        var mI;
        if (!(rI.clientWidth * rI.clientHeight < iI || !1 === (null === (mI = rI.checkVisibility) || void 0 === mI ? void 0 : mI.call(rI, {
            visibilityProperty: !0
          }))) && EI(rI, II, JI) >= pI) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);