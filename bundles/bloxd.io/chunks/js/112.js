export const id = 112;
export const ids = [112];
export const modules = {
  10574: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      AdinPlaySdkAdaptor: () => EU
    });
    var nU = eU(1818),
      FU = eU(423),
      OU = eU(1507),
      pU = eU(946),
      KU = eU(5985),
      TU = eU(5994);

    function wU(UU) {
      let jU = 0;
      UU("addEventListener", 2, ((UU, eU) => {
        if (!eU) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === UU.gdprApplies && (0, KU.noteNoGdprChoiceComing)();
        const nU = function(UU) {
          const jU = "useractioncomplete" === UU.eventStatus || "tcloaded" === UU.eventStatus && !!UU.tcString;
          return UU.gdprApplies && jU ? TU.b.every((jU => !0 === UU.purpose.consents[jU])) : null
        }(UU);
        if (null === nU) return;
        const FU = ++jU;
        if (!nU) return void(0, KU.updateAnalyticsConsent)(!1);
        const OU = window.__tcfapi;
        OU ? OU("getNonIABVendorConsents", 2, ((UU, eU) => {
          var nU;
          FU === jU && (0, KU.updateAnalyticsConsent)(eU && !0 === (null === (nU = UU.nonIabVendorConsents) || void 0 === nU ? void 0 : nU[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var qU = eU(926),
      uU = eU(6171),
      AU = eU(2014);

    function lU(UU) {
      const jU = Array.isArray(UU) ? UU.flat(2)[0] : void 0;
      if ("string" !== typeof jU) return "";
      const eU = jU.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return qU.l.test(eU) ? eU : ""
    }

    function JU(UU) {
      return "number" === typeof UU && Number.isSafeInteger(UU) && UU >= 0 ? UU : 0
    }

    function WU(UU) {
      var jU, eU, nU;
      const FU = "string" === typeof UU ? UU : "",
        OU = "" === FU ? null : null !== (jU = null === (eU = document.getElementById(FU)) || void 0 === eU ? void 0 : eU.closest(`[${uU.d}]`)) && void 0 !== jU ? jU : null,
        pU = null !== (nU = null === OU || void 0 === OU ? void 0 : OU.getAttribute(uU.d)) && void 0 !== nU ? nU : "";
      return {
        placement: qU.n.test(pU) ? pU : "",
        adUnit: ((null === OU || void 0 === OU ? void 0 : OU.id) || FU).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, qU.T)
      }
    }
    class aU {
      constructor() {
        this.counts = new Map
      }
      add(UU) {
        const jU = JSON.stringify(UU),
          eU = this.counts.get(jU);
        void 0 === eU ? (this.counts.set(jU, {
          count: UU,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : eU.ads = Math.min(eU.ads + 1, qU.R)
      }
      send() {
        for (const {
            count: UU,
            ads: jU
          }
          of this.counts.values())(0, AU.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...UU,
          count: jU
        });
        this.counts.clear()
      }
    }
    class zU {
      constructor() {
        this.domains = new WeakMap
      }
      requested(UU) {
        const jU = null === UU || void 0 === UU ? void 0 : UU.slot;
        var eU;
        "object" === typeof jU && null !== jU && this.domains.set(jU, lU(null === (eU = jU.getTargeting) || void 0 === eU ? void 0 : eU.call(jU, "hb_adomain")))
      }
      rendered(UU) {
        var jU;
        if ("object" !== typeof UU || null === UU) return "";
        const eU = this.domains.get(UU);
        return this.domains.delete(UU), null !== eU && void 0 !== eU ? eU : lU(null === (jU = UU.getTargeting) || void 0 === jU ? void 0 : jU.call(UU, "hb_adomain"))
      }
    }

    function fU(UU, jU) {
      return eU => {
        try {
          jU(eU)
        } catch (nU) {
          console.error(`AD: couldn't count ${UU}`, nU)
        }
      }
    }

    function tU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const jU = new aU,
        eU = new zU;
      let nU = !1;
      const FU = fU("a GPT request", (UU => {
          eU.requested(UU)
        })),
        OU = fU("a GPT render", (UU => {
          nU || function(UU, jU, eU) {
            var nU, FU;
            !1 === (null === eU || void 0 === eU ? void 0 : eU.isEmpty) && UU.add({
              ...WU(null === (nU = eU.slot) || void 0 === nU || null === (FU = nU.getSlotElementId) || void 0 === FU ? void 0 : FU.call(nU)),
              source: "gpt",
              advertiserDomain: jU.rendered(eU.slot),
              gptAdvertiserId: JU(eU.advertiserId),
              gptOrderId: JU(eU.campaignId)
            })
          }(jU, eU, UU)
        })),
        pU = function(UU, jU, eU) {
          let nU = 0,
            FU = null;
          const OU = () => {
            FU = null;
            const pU = jU();
            "function" === typeof(null === pU || void 0 === pU ? void 0 : pU.push) ? pU.push(eU): ++nU < 120 ? FU = setTimeout(OU, 1e3) : console.warn(`AD: no ${UU} to count ads from`)
          };
          return OU(), () => {
            null !== FU && clearTimeout(FU)
          }
        }("googletag.cmd", (() => {
          var jU;
          return null === (jU = UU.googletag) || void 0 === jU ? void 0 : jU.cmd
        }), fU("GPT's events: no listeners", (() => {
          var jU, eU, nU, pU;
          const KU = null === (jU = UU.googletag) || void 0 === jU || null === (eU = jU.pubads) || void 0 === eU ? void 0 : eU.call(jU);
          null === KU || void 0 === KU || null === (nU = KU.addEventListener) || void 0 === nU || nU.call(KU, "slotRequested", FU), null === KU || void 0 === KU || null === (pU = KU.addEventListener) || void 0 === pU || pU.call(KU, "slotRenderEnded", OU)
        }))),
        KU = setInterval((() => {
          jU.send()
        }), 3e5),
        TU = (0, AU.onFlushingClientAnalyticsEvents)((() => {
          jU.send()
        }));
      return () => {
        nU || (nU = !0, pU(), clearInterval(KU), TU(), jU.send())
      }
    }
    var HU = eU(7805),
      DU = eU(7813),
      RU = eU(2408);
    const LU = "data-preroll-unseen";

    function SU() {
      const UU = document.getElementById(HU.j);
      if (null === UU) return () => {};
      let jU = !1,
        eU = null;
      const nU = () => {
          if (jU) return;
          ! function(UU) {
            const jU = UU.ownerDocument.defaultView;
            if (null === jU) return;
            const eU = (UU, nU) => {
              const FU = nU * (0, DU.d)(UU, jU),
                OU = FU < DU.h;
              OU !== UU.hasAttribute(LU) && (OU ? UU.setAttribute(LU, "") : UU.removeAttribute(LU));
              for (const jU of UU.children) eU(jU, FU)
            };
            eU(UU, 1)
          }(UU);
          const FU = null !== UU.firstElementChild && function() {
            if ((0, RU.g)()) return !0;
            const UU = (0, RU.e)();
            return null !== UU && performance.now() - UU.endedAt < 5e3
          }();
          FU && null === eU ? eU = setInterval(nU, 250) : FU || null === eU || (clearInterval(eU), eU = null)
        },
        FU = new MutationObserver(nU);
      return FU.observe(UU, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, RU.p)(nU), nU(), () => {
        jU = !0, FU.disconnect(), null !== eU && clearInterval(eU)
      }
    }
    var cU = eU(858),
      NU = eU(123);
    const XU = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      oU = HU.o;
    class EU extends nU.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = XU, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, pU.canonicaliseZonesWhenIdle)(XU), (0, KU.setUpGtag)({
            tcfCmp: !0
          }), SU(), await (0, OU.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void wU(window.__tcfapi);
            let UU = 0;
            const jU = window.setInterval((() => {
              UU++;
              const eU = window.__tcfapi;
              eU ? (window.clearInterval(jU), wU(eU)) : UU >= 150 && window.clearInterval(jU)
            }), 200)
          }(), tU(), "bloxd" === cU.siteUsed && (0, FU.f)() && "1" === NU.currentUrl.getSearchParam("hash") && eU.e(349).then((() => eU(44121))).then((UU => {
            let {
              startVenatusHashedEmailId: jU
            } = UU;
            jU()
          })).catch((UU => {
            console.error("AD: Failed to load the hashed email ID:", UU)
          })), new EU
      }
      playRewarded(UU, jU) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const eU = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: eU
            })
          })), window.adStartSoPause(UU, {
            onFailCb: jU
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), jU()
      }
      playVideoAd(UU, jU) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (jU ? ` (alias: ${jU})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: jU
          })
        })), window.adStartSoPause(UU)) : (UU(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(UU) {
        return (0, HU.e)(UU)
      }
      isVideoAdLayerShowing() {
        const UU = document.getElementById(HU.j);
        return null !== UU && UU.childElementCount > 0 && "none" !== getComputedStyle(UU).display
      }
      clearUnseenVideoAd() {
        const UU = document.getElementById(HU.j);
        if (null === UU) return;
        const jU = () => {
          null !== UU.firstChild && UU.replaceChildren(), "none" !== UU.style.display && (UU.style.display = "none")
        };
        jU(), this.stopKeepingCleared();
        const eU = new MutationObserver(jU);
        eU.observe(UU, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const nU = setTimeout((() => {
          this.stopKeepingCleared()
        }), oU);
        this.stopKeepingCleared = () => {
          eU.disconnect(), clearTimeout(nU), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(UU) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: jU,
          alias: eU
        } = UU;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: jU,
            alias: eU
          })
        })), console.log("AD: Requested aip banner", document.getElementById(UU.divId), eU ? `(alias: ${eU})` : "")
      }
      clearBanner(UU) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(UU.divId)
        })), console.log(`AD: Clearing aip banner ad ${UU.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(UU, jU) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(UU.divId, jU)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(UU, jU) {
            jU.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7805: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => tU,
      h: () => uU,
      j: () => FU,
      k: () => AU,
      o: () => aU
    });
    var nU = eU(7813);
    const FU = "preroll",
      OU = "PrerollWaiting",
      pU = 1e4,
      KU = /click the play icon/i,
      TU = 200;
    let wU = 0,
      qU = null;

    function uU() {
      return {
        waiting: wU > 0,
        newest: qU
      }
    }

    function AU() {
      const UU = document.getElementById(FU);
      return null === UU ? null : lU(UU).filter(JU).map((UU => ({
        width: UU.clientWidth,
        height: UU.clientHeight,
        state: UU.ended ? "ended" : WU(UU) ? "playing" : "paused",
        playedS: UU.currentTime
      })))
    }

    function lU(UU) {
      const jU = [...UU.querySelectorAll("video")];
      for (const eU of UU.querySelectorAll("iframe")) {
        let UU = null;
        try {
          UU = eU.contentDocument
        } catch {}
        null !== UU && jU.push(...lU(UU))
      }
      return jU
    }

    function JU(UU) {
      return UU.clientWidth > 1 && UU.clientHeight > 1
    }

    function WU(UU) {
      return !UU.paused && UU.currentTime > 0
    }
    const aU = 6e4,
      zU = 1e3,
      fU = 5e3;

    function tU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU;
      const uU = document.getElementById(FU);
      if (null === uU) return UU(!0), () => {};
      const AU = {
        opened: null,
        shown: null
      };
      qU = AU;
      let tU = !1;
      const HU = UU => {
        tU || (tU = !0, AU.opened = {
          why: UU,
          at: performance.now()
        }, clearTimeout(iU), wU--, 0 === wU && uU.classList.remove(OU))
      };
      let DU = !1;
      const RU = jU => {
          if (DU) return;
          DU = !0, clearInterval(rU), clearTimeout(gU), ZU.disconnect(), cU.clear();
          for (const UU of GU) UU.removeEventListener("resize", IU);
          window.removeEventListener("orientationchange", IU), oU.abort();
          const eU = tU;
          HU(jU), "ended" !== jU && (eU && (AU.shown = {
            why: jU,
            at: performance.now()
          }), UU(!0))
        },
        LU = new WeakSet,
        SU = new WeakSet,
        cU = new Set,
        NU = UU => {
          ZU.observe(UU, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        XU = new WeakSet,
        oU = new AbortController,
        EU = UU => {
          if (DU) return;
          XU.has(UU) || (XU.add(UU), UU.addEventListener("load", (() => {
            EU(UU)
          }), {
            signal: oU.signal
          }));
          let jU = null;
          try {
            jU = UU.contentDocument
          } catch {}
          if (null !== jU && !cU.has(jU)) {
            cU.add(jU), NU(jU);
            for (const UU of jU.querySelectorAll("iframe")) EU(UU)
          }
        },
        BU = UU => {
          let jU = !1;
          for (const FU of UU) {
            var eU;
            "characterData" === FU.type && KU.test(null !== (eU = FU.target.textContent) && void 0 !== eU ? eU : "") && (jU = !0), "attributes" === FU.type && (null === FU.oldValue || FU.target.hasAttribute("autoplay") || LU.add(FU.target));
            for (const UU of FU.addedNodes) {
              var nU;
              if (KU.test(null !== (nU = UU.textContent) && void 0 !== nU ? nU : "") && (jU = !0), "IFRAME" === UU.nodeName) EU(UU);
              else if (UU.nodeType === Node.ELEMENT_NODE)
                for (const jU of UU.querySelectorAll("iframe")) EU(jU)
            }
          }
          jU && RU("clickToPlay")
        },
        ZU = new MutationObserver(BU);
      NU(uU);
      for (const nU of uU.querySelectorAll("iframe")) EU(nU);
      wU++, uU.classList.add(OU);
      const rU = setInterval((() => {
        if (BU(ZU.takeRecords()), !DU) {
          for (const UU of uU.querySelectorAll("iframe")) EU(UU);
          if ((0, nU.c)(uU)) RU("frame");
          else
            for (const UU of lU(uU))
              if (UU.autoplay ? SU.add(UU) : SU.has(UU) && LU.add(UU), JU(UU) && (WU(UU) || LU.has(UU) && !UU.autoplay)) return void RU("video")
        }
      }), TU);
      let YU = -1 / 0;
      const IU = () => {
          YU = Date.now()
        },
        GU = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const nU of GU) nU.addEventListener("resize", IU);
      window.addEventListener("orientationchange", IU);
      const hU = Date.now(),
        VU = hU + jU + fU,
        yU = () => {
          const jU = YU + zU - Date.now();
          jU > 0 && Date.now() < VU ? iU = setTimeout(yU, Math.min(jU, VU - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-hU)/1e3}s, letting it take clicks`), HU("bound"), UU(!1))
        };
      let iU = setTimeout(yU, jU);
      const gU = setTimeout((() => {
        RU("ended")
      }), Math.max(jU, eU));
      return () => {
        RU("ended")
      }
    }
  },
  7813: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      d: () => OU,
      h: () => nU
    });
    const nU = .05,
      FU = .25;

    function OU(UU, jU) {
      const eU = Number.parseFloat(jU.getComputedStyle(UU).opacity);
      return Number.isNaN(eU) ? 1 : eU
    }

    function pU(UU, jU, eU) {
      let nU = 1,
        FU = UU;
      for (; null !== FU;) nU *= OU(FU, eU), FU = FU === jU ? null : FU.parentElement;
      return nU
    }

    function KU(UU) {
      const jU = UU.ownerDocument.defaultView;
      if (null === jU) return !1;
      const eU = jU.innerWidth * jU.innerHeight * FU;
      for (const FU of UU.querySelectorAll("iframe")) {
        var OU;
        if (!(FU.clientWidth * FU.clientHeight < eU || !1 === (null === (OU = FU.checkVisibility) || void 0 === OU ? void 0 : OU.call(FU, {
            visibilityProperty: !0
          }))) && pU(FU, UU, jU) >= nU) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);