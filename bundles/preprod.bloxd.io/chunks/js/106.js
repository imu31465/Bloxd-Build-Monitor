export const id = 106;
export const ids = [106];
export const modules = {
  9203: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      AdinPlaySdkAdaptor: () => eT
    });
    var dT = NT(1698),
      yT = NT(389),
      rT = NT(1398),
      xT = NT(890),
      YT = NT(5512),
      GT = NT(5520);

    function oT(TT) {
      let wT = 0;
      TT("addEventListener", 2, ((TT, NT) => {
        if (!NT) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === TT.gdprApplies && (0, YT.noteNoGdprChoiceComing)();
        const dT = function(TT) {
          const wT = "useractioncomplete" === TT.eventStatus || "tcloaded" === TT.eventStatus && !!TT.tcString;
          return TT.gdprApplies && wT ? GT.b.every((wT => !0 === TT.purpose.consents[wT])) : null
        }(TT);
        if (null === dT) return;
        const yT = ++wT;
        if (!dT) return void(0, YT.updateAnalyticsConsent)(!1);
        const rT = window.__tcfapi;
        rT ? rT("getNonIABVendorConsents", 2, ((TT, NT) => {
          var dT;
          yT === wT && (0, YT.updateAnalyticsConsent)(NT && !0 === (null === (dT = TT.nonIabVendorConsents) || void 0 === dT ? void 0 : dT[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var VT = NT(869),
      hT = NT(5634),
      mT = NT(1870);

    function WT(TT) {
      const wT = Array.isArray(TT) ? TT.flat(2)[0] : void 0;
      if ("string" !== typeof wT) return "";
      const NT = wT.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return VT.j.test(NT) ? NT : ""
    }

    function BT(TT) {
      return "number" === typeof TT && Number.isSafeInteger(TT) && TT >= 0 ? TT : 0
    }

    function FT(TT) {
      var wT, NT, dT;
      const yT = "string" === typeof TT ? TT : "",
        rT = "" === yT ? null : null !== (wT = null === (NT = document.getElementById(yT)) || void 0 === NT ? void 0 : NT.closest(`[${hT.c}]`)) && void 0 !== wT ? wT : null,
        xT = null !== (dT = null === rT || void 0 === rT ? void 0 : rT.getAttribute(hT.c)) && void 0 !== dT ? dT : "";
      return {
        placement: VT.k.test(xT) ? xT : "",
        adUnit: ((null === rT || void 0 === rT ? void 0 : rT.id) || yT).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, VT.V)
      }
    }
    class RT {
      constructor() {
        this.counts = new Map
      }
      add(TT) {
        const wT = JSON.stringify(TT),
          NT = this.counts.get(wT);
        void 0 === NT ? (this.counts.set(wT, {
          count: TT,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : NT.ads = Math.min(NT.ads + 1, VT.S)
      }
      send() {
        for (const {
            count: TT,
            ads: wT
          }
          of this.counts.values())(0, mT.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...TT,
          count: wT
        });
        this.counts.clear()
      }
    }

    function ST(TT, wT) {
      return NT => {
        try {
          wT(NT)
        } catch (dT) {
          console.error(`AD: couldn't count ${TT}`, dT)
        }
      }
    }

    function AT(TT, wT, NT) {
      let dT = 0,
        yT = null;
      const rT = () => {
        yT = null;
        const xT = wT();
        "function" === typeof(null === xT || void 0 === xT ? void 0 : xT.push) ? xT.push(NT): ++dT < 120 ? yT = setTimeout(rT, 1e3) : console.warn(`AD: no ${TT} to count ads from`)
      };
      return rT(), () => {
        null !== yT && clearTimeout(yT)
      }
    }

    function DT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const wT = new RT;
      let NT = !1;
      const dT = ST("a Prebid win", (TT => {
          NT || function(TT, wT) {
            var NT;
            TT.add({
              ...FT(null === wT || void 0 === wT ? void 0 : wT.adUnitCode),
              source: "prebid",
              advertiserDomain: WT(null === wT || void 0 === wT || null === (NT = wT.meta) || void 0 === NT ? void 0 : NT.advertiserDomains),
              gptAdvertiserId: 0,
              gptOrderId: 0
            })
          }(wT, TT)
        })),
        yT = ST("a GPT render", (TT => {
          NT || function(TT, wT) {
            var NT, dT, yT, rT;
            !1 === (null === wT || void 0 === wT ? void 0 : wT.isEmpty) && TT.add({
              ...FT(null === (NT = wT.slot) || void 0 === NT || null === (dT = NT.getSlotElementId) || void 0 === dT ? void 0 : dT.call(NT)),
              source: "gpt",
              advertiserDomain: WT(null === (yT = wT.slot) || void 0 === yT || null === (rT = yT.getTargeting) || void 0 === rT ? void 0 : rT.call(yT, "hb_adomain")),
              gptAdvertiserId: BT(wT.advertiserId),
              gptOrderId: BT(wT.campaignId)
            })
          }(wT, TT)
        })),
        rT = AT("pbjs.que", (() => {
          var wT;
          return null === (wT = TT.pbjs) || void 0 === wT ? void 0 : wT.que
        }), ST("Prebid's wins: no listener", (() => {
          var wT, NT;
          null === (wT = TT.pbjs) || void 0 === wT || null === (NT = wT.onEvent) || void 0 === NT || NT.call(wT, "bidWon", dT)
        }))),
        xT = AT("googletag.cmd", (() => {
          var wT;
          return null === (wT = TT.googletag) || void 0 === wT ? void 0 : wT.cmd
        }), ST("GPT's renders: no listener", (() => {
          var wT, NT, dT, rT;
          null === (wT = TT.googletag) || void 0 === wT || null === (NT = wT.pubads) || void 0 === NT || null === (dT = (rT = NT.call(wT)).addEventListener) || void 0 === dT || dT.call(rT, "slotRenderEnded", yT)
        }))),
        YT = setInterval((() => {
          wT.send()
        }), 3e5),
        GT = (0, mT.onFlushingClientAnalyticsEvents)((() => {
          wT.send()
        }));
      return () => {
        NT || (NT = !0, rT(), xT(), clearInterval(YT), GT(), wT.send())
      }
    }
    var MT = NT(7117),
      uT = NT(7125),
      fT = NT(2211);
    const kT = "data-preroll-unseen";

    function XT() {
      const TT = document.getElementById(MT.k);
      if (null === TT) return () => {};
      let wT = !1,
        NT = null;
      const dT = () => {
          if (wT) return;
          ! function(TT) {
            const wT = TT.ownerDocument.defaultView;
            if (null === wT) return;
            const NT = (TT, dT) => {
              const yT = dT * (0, uT.d)(TT, wT),
                rT = yT < uT.h;
              rT !== TT.hasAttribute(kT) && (rT ? TT.setAttribute(kT, "") : TT.removeAttribute(kT));
              for (const wT of TT.children) NT(wT, yT)
            };
            NT(TT, 1)
          }(TT);
          const yT = null !== TT.firstElementChild && function() {
            if ((0, fT.f)()) return !0;
            const TT = (0, fT.d)();
            return null !== TT && performance.now() - TT.endedAt < 5e3
          }();
          yT && null === NT ? NT = setInterval(dT, 250) : yT || null === NT || (clearInterval(NT), NT = null)
        },
        yT = new MutationObserver(dT);
      return yT.observe(TT, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, fT.m)(dT), dT(), () => {
        wT = !0, yT.disconnect(), null !== NT && clearInterval(NT)
      }
    }
    var UT = NT(792),
      lT = NT(129);
    const bT = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      gT = MT.s;
    class eT extends dT.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = bT, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, xT.canonicaliseZonesWhenIdle)(bT), (0, YT.setUpGtag)({
            tcfCmp: !0
          }), XT(), await (0, rT.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void oT(window.__tcfapi);
            let TT = 0;
            const wT = window.setInterval((() => {
              TT++;
              const NT = window.__tcfapi;
              NT ? (window.clearInterval(wT), oT(NT)) : TT >= 150 && window.clearInterval(wT)
            }), 200)
          }(), "bloxd" === UT.siteUsed && (DT(), (0, yT.h)() && "1" === lT.currentUrl.getSearchParam("hash") && NT.e(321).then((() => NT(41822))).then((TT => {
            let {
              startVenatusHashedEmailId: wT
            } = TT;
            wT()
          })).catch((TT => {
            console.error("AD: Failed to load the hashed email ID:", TT)
          }))), new eT
      }
      playRewarded(TT, wT) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const NT = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: NT
            })
          })), window.adStartSoPause(TT, {
            onFailCb: wT
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), wT()
      }
      playVideoAd(TT, wT) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (wT ? ` (alias: ${wT})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: wT
          })
        })), window.adStartSoPause(TT)) : (TT(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(TT) {
        return (0, MT.d)(TT)
      }
      isVideoAdLayerShowing() {
        const TT = document.getElementById(MT.k);
        return null !== TT && TT.childElementCount > 0 && "none" !== getComputedStyle(TT).display
      }
      clearUnseenVideoAd() {
        const TT = document.getElementById(MT.k);
        if (null === TT) return;
        const wT = () => {
          null !== TT.firstChild && TT.replaceChildren(), "none" !== TT.style.display && (TT.style.display = "none")
        };
        wT(), this.stopKeepingCleared();
        const NT = new MutationObserver(wT);
        NT.observe(TT, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const dT = setTimeout((() => {
          this.stopKeepingCleared()
        }), gT);
        this.stopKeepingCleared = () => {
          NT.disconnect(), clearTimeout(dT), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(TT) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: wT,
          alias: NT
        } = TT;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: wT,
            alias: NT
          })
        })), console.log("AD: Requested aip banner", document.getElementById(TT.divId), NT ? `(alias: ${NT})` : "")
      }
      clearBanner(TT) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(TT.divId)
        })), console.log(`AD: Clearing aip banner ad ${TT.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(TT, wT) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(TT.divId, wT)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(TT, wT) {
            wT.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7117: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => DT,
      h: () => hT,
      k: () => yT,
      o: () => mT,
      s: () => RT
    });
    var dT = NT(7125);
    const yT = "preroll",
      rT = "PrerollWaiting",
      xT = 1e4,
      YT = /click the play icon/i,
      GT = 200;
    let oT = 0,
      VT = null;

    function hT() {
      return {
        waiting: oT > 0,
        newest: VT
      }
    }

    function mT() {
      const TT = document.getElementById(yT);
      return null === TT ? null : WT(TT).filter(BT).map((TT => ({
        width: TT.clientWidth,
        height: TT.clientHeight,
        state: TT.ended ? "ended" : FT(TT) ? "playing" : "paused",
        playedS: TT.currentTime
      })))
    }

    function WT(TT) {
      const wT = [...TT.querySelectorAll("video")];
      for (const NT of TT.querySelectorAll("iframe")) {
        let TT = null;
        try {
          TT = NT.contentDocument
        } catch {}
        null !== TT && wT.push(...WT(TT))
      }
      return wT
    }

    function BT(TT) {
      return TT.clientWidth > 1 && TT.clientHeight > 1
    }

    function FT(TT) {
      return !TT.paused && TT.currentTime > 0
    }
    const RT = 6e4,
      ST = 1e3,
      AT = 5e3;

    function DT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RT;
      const hT = document.getElementById(yT);
      if (null === hT) return TT(!0), () => {};
      const mT = {
        opened: null,
        shown: null
      };
      VT = mT;
      let DT = !1;
      const MT = TT => {
        DT || (DT = !0, mT.opened = {
          why: TT,
          at: performance.now()
        }, clearTimeout(sT), oT--, 0 === oT && hT.classList.remove(rT))
      };
      let uT = !1;
      const fT = wT => {
          if (uT) return;
          uT = !0, clearInterval(iT), clearTimeout(aT), ET.disconnect(), UT.clear();
          for (const TT of jT) TT.removeEventListener("resize", KT);
          window.removeEventListener("orientationchange", KT), gT.abort();
          const NT = DT;
          MT(wT), "ended" !== wT && (NT && (mT.shown = {
            why: wT,
            at: performance.now()
          }), TT(!0))
        },
        kT = new WeakSet,
        XT = new WeakSet,
        UT = new Set,
        lT = TT => {
          ET.observe(TT, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        bT = new WeakSet,
        gT = new AbortController,
        eT = TT => {
          if (uT) return;
          bT.has(TT) || (bT.add(TT), TT.addEventListener("load", (() => {
            eT(TT)
          }), {
            signal: gT.signal
          }));
          let wT = null;
          try {
            wT = TT.contentDocument
          } catch {}
          if (null !== wT && !UT.has(wT)) {
            UT.add(wT), lT(wT);
            for (const TT of wT.querySelectorAll("iframe")) eT(TT)
          }
        },
        LT = TT => {
          let wT = !1;
          for (const yT of TT) {
            var NT;
            "characterData" === yT.type && YT.test(null !== (NT = yT.target.textContent) && void 0 !== NT ? NT : "") && (wT = !0), "attributes" === yT.type && (null === yT.oldValue || yT.target.hasAttribute("autoplay") || kT.add(yT.target));
            for (const TT of yT.addedNodes) {
              var dT;
              if (YT.test(null !== (dT = TT.textContent) && void 0 !== dT ? dT : "") && (wT = !0), "IFRAME" === TT.nodeName) eT(TT);
              else if (TT.nodeType === Node.ELEMENT_NODE)
                for (const wT of TT.querySelectorAll("iframe")) eT(wT)
            }
          }
          wT && fT("clickToPlay")
        },
        ET = new MutationObserver(LT);
      lT(hT);
      for (const dT of hT.querySelectorAll("iframe")) eT(dT);
      oT++, hT.classList.add(rT);
      const iT = setInterval((() => {
        if (LT(ET.takeRecords()), !uT) {
          for (const TT of hT.querySelectorAll("iframe")) eT(TT);
          if ((0, dT.c)(hT)) fT("frame");
          else
            for (const TT of WT(hT))
              if (TT.autoplay ? XT.add(TT) : XT.has(TT) && kT.add(TT), BT(TT) && (FT(TT) || kT.has(TT) && !TT.autoplay)) return void fT("video")
        }
      }), GT);
      let cT = -1 / 0;
      const KT = () => {
          cT = Date.now()
        },
        jT = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const dT of jT) dT.addEventListener("resize", KT);
      window.addEventListener("orientationchange", KT);
      const PT = Date.now(),
        qT = PT + wT + AT,
        zT = () => {
          const wT = cT + ST - Date.now();
          wT > 0 && Date.now() < qT ? sT = setTimeout(zT, Math.min(wT, qT - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-PT)/1e3}s, letting it take clicks`), MT("bound"), TT(!1))
        };
      let sT = setTimeout(zT, wT);
      const aT = setTimeout((() => {
        fT("ended")
      }), Math.max(wT, NT));
      return () => {
        fT("ended")
      }
    }
  },
  7125: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT,
      d: () => rT,
      h: () => dT
    });
    const dT = .05,
      yT = .25;

    function rT(TT, wT) {
      const NT = Number.parseFloat(wT.getComputedStyle(TT).opacity);
      return Number.isNaN(NT) ? 1 : NT
    }

    function xT(TT, wT, NT) {
      let dT = 1,
        yT = TT;
      for (; null !== yT;) dT *= rT(yT, NT), yT = yT === wT ? null : yT.parentElement;
      return dT
    }

    function YT(TT) {
      const wT = TT.ownerDocument.defaultView;
      if (null === wT) return !1;
      const NT = wT.innerWidth * wT.innerHeight * yT;
      for (const yT of TT.querySelectorAll("iframe")) {
        var rT;
        if (!(yT.clientWidth * yT.clientHeight < NT || !1 === (null === (rT = yT.checkVisibility) || void 0 === rT ? void 0 : rT.call(yT, {
            visibilityProperty: !0
          }))) && xT(yT, TT, wT) >= dT) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);