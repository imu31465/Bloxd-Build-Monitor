export const id = 112;
export const ids = [112];
export const modules = {
  10233: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      AdinPlaySdkAdaptor: () => yO
    });
    var TO = MO(1774),
      SO = MO(355),
      HO = MO(1476),
      IO = MO(863),
      uO = MO(5791),
      kO = MO(5797);

    function aO(OO) {
      let DO = 0;
      OO("addEventListener", 2, ((OO, MO) => {
        if (!MO) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === OO.gdprApplies && (0, uO.noteNoGdprChoiceComing)();
        const TO = function(OO) {
          const DO = "useractioncomplete" === OO.eventStatus || "tcloaded" === OO.eventStatus && !!OO.tcString;
          return OO.gdprApplies && DO ? kO.d.every((DO => !0 === OO.purpose.consents[DO])) : null
        }(OO);
        if (null === TO) return;
        const SO = ++DO;
        if (!TO) return void(0, uO.updateAnalyticsConsent)(!1);
        const HO = window.__tcfapi;
        HO ? HO("getNonIABVendorConsents", 2, ((OO, MO) => {
          var TO;
          SO === DO && (0, uO.updateAnalyticsConsent)(MO && !0 === (null === (TO = OO.nonIabVendorConsents) || void 0 === TO ? void 0 : TO[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var QO = MO(854),
      LO = MO(5979),
      gO = MO(1981);

    function zO(OO) {
      const DO = Array.isArray(OO) ? OO.flat(2)[0] : void 0;
      if ("string" !== typeof DO) return "";
      const MO = DO.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return QO.m.test(MO) ? MO : ""
    }

    function EO(OO) {
      return "number" === typeof OO && Number.isSafeInteger(OO) && OO >= 0 ? OO : 0
    }

    function PO(OO) {
      var DO, MO, TO;
      const SO = "string" === typeof OO ? OO : "",
        HO = "" === SO ? null : null !== (DO = null === (MO = document.getElementById(SO)) || void 0 === MO ? void 0 : MO.closest(`[${LO.d}]`)) && void 0 !== DO ? DO : null,
        IO = null !== (TO = null === HO || void 0 === HO ? void 0 : HO.getAttribute(LO.d)) && void 0 !== TO ? TO : "";
      return {
        placement: QO.p.test(IO) ? IO : "",
        adUnit: ((null === HO || void 0 === HO ? void 0 : HO.id) || SO).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, QO.kb)
      }
    }
    class xO {
      constructor() {
        this.counts = new Map
      }
      add(OO) {
        const DO = JSON.stringify(OO),
          MO = this.counts.get(DO);
        void 0 === MO ? (this.counts.set(DO, {
          count: OO,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : MO.ads = Math.min(MO.ads + 1, QO.jb)
      }
      send() {
        for (const {
            count: OO,
            ads: DO
          }
          of this.counts.values())(0, gO.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...OO,
          count: DO
        });
        this.counts.clear()
      }
    }
    class XO {
      constructor() {
        this.domains = new WeakMap
      }
      requested(OO) {
        const DO = null === OO || void 0 === OO ? void 0 : OO.slot;
        var MO;
        "object" === typeof DO && null !== DO && this.domains.set(DO, zO(null === (MO = DO.getTargeting) || void 0 === MO ? void 0 : MO.call(DO, "hb_adomain")))
      }
      rendered(OO) {
        var DO;
        if ("object" !== typeof OO || null === OO) return "";
        const MO = this.domains.get(OO);
        return this.domains.delete(OO), null !== MO && void 0 !== MO ? MO : zO(null === (DO = OO.getTargeting) || void 0 === DO ? void 0 : DO.call(OO, "hb_adomain"))
      }
    }

    function pO(OO, DO) {
      return MO => {
        try {
          DO(MO)
        } catch (TO) {
          console.error(`AD: couldn't count ${OO}`, TO)
        }
      }
    }

    function wO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const DO = new xO,
        MO = new XO;
      let TO = !1;
      const SO = pO("a GPT request", (OO => {
          MO.requested(OO)
        })),
        HO = pO("a GPT render", (OO => {
          TO || function(OO, DO, MO) {
            var TO, SO;
            !1 === (null === MO || void 0 === MO ? void 0 : MO.isEmpty) && OO.add({
              ...PO(null === (TO = MO.slot) || void 0 === TO || null === (SO = TO.getSlotElementId) || void 0 === SO ? void 0 : SO.call(TO)),
              source: "gpt",
              advertiserDomain: DO.rendered(MO.slot),
              gptAdvertiserId: EO(MO.advertiserId),
              gptOrderId: EO(MO.campaignId)
            })
          }(DO, MO, OO)
        })),
        IO = function(OO, DO, MO) {
          let TO = 0,
            SO = null;
          const HO = () => {
            SO = null;
            const IO = DO();
            "function" === typeof(null === IO || void 0 === IO ? void 0 : IO.push) ? IO.push(MO): ++TO < 120 ? SO = setTimeout(HO, 1e3) : console.warn(`AD: no ${OO} to count ads from`)
          };
          return HO(), () => {
            null !== SO && clearTimeout(SO)
          }
        }("googletag.cmd", (() => {
          var DO;
          return null === (DO = OO.googletag) || void 0 === DO ? void 0 : DO.cmd
        }), pO("GPT's events: no listeners", (() => {
          var DO, MO, TO, IO;
          const uO = null === (DO = OO.googletag) || void 0 === DO || null === (MO = DO.pubads) || void 0 === MO ? void 0 : MO.call(DO);
          null === uO || void 0 === uO || null === (TO = uO.addEventListener) || void 0 === TO || TO.call(uO, "slotRequested", SO), null === uO || void 0 === uO || null === (IO = uO.addEventListener) || void 0 === IO || IO.call(uO, "slotRenderEnded", HO)
        }))),
        uO = setInterval((() => {
          DO.send()
        }), 3e5),
        kO = (0, gO.onFlushingClientAnalyticsEvents)((() => {
          DO.send()
        }));
      return () => {
        TO || (TO = !0, IO(), clearInterval(uO), kO(), DO.send())
      }
    }
    var CO = MO(7578),
      ZO = MO(7580),
      KO = MO(2310);
    const UO = "data-preroll-unseen";

    function sO() {
      const OO = document.getElementById(CO.l);
      if (null === OO) return () => {};
      let DO = !1,
        MO = null;
      const TO = () => {
          if (DO) return;
          ! function(OO) {
            const DO = OO.ownerDocument.defaultView;
            if (null === DO) return;
            const MO = (OO, TO) => {
              const SO = TO * (0, ZO.i)(OO, DO),
                HO = SO < ZO.j;
              HO !== OO.hasAttribute(UO) && (HO ? OO.setAttribute(UO, "") : OO.removeAttribute(UO));
              for (const DO of OO.children) MO(DO, SO)
            };
            MO(OO, 1)
          }(OO);
          const SO = null !== OO.firstElementChild && function() {
            if ((0, KO.f)()) return !0;
            const OO = (0, KO.c)();
            return null !== OO && performance.now() - OO.endedAt < 5e3
          }();
          SO && null === MO ? MO = setInterval(TO, 250) : SO || null === MO || (clearInterval(MO), MO = null)
        },
        SO = new MutationObserver(TO);
      return SO.observe(OO, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, KO.n)(TO), TO(), () => {
        DO = !0, SO.disconnect(), null !== MO && clearInterval(MO)
      }
    }
    var AO = MO(761),
      RO = MO(102);
    const jO = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      eO = CO.q;
    class yO extends TO.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = jO, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, IO.canonicaliseZonesWhenIdle)(jO), (0, uO.setUpGtag)({
            tcfCmp: !0
          }), sO(), await (0, HO.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void aO(window.__tcfapi);
            let OO = 0;
            const DO = window.setInterval((() => {
              OO++;
              const MO = window.__tcfapi;
              MO ? (window.clearInterval(DO), aO(MO)) : OO >= 150 && window.clearInterval(DO)
            }), 200)
          }(), wO(), "bloxd" === AO.siteUsed && (0, SO.g)() && "1" === RO.currentUrl.getSearchParam("hash") && MO.e(349).then((() => MO(43768))).then((OO => {
            let {
              startVenatusHashedEmailId: DO
            } = OO;
            DO()
          })).catch((OO => {
            console.error("AD: Failed to load the hashed email ID:", OO)
          })), new yO
      }
      playRewarded(OO, DO) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const MO = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: MO
            })
          })), window.adStartSoPause(OO, {
            onFailCb: DO
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), DO()
      }
      playVideoAd(OO, DO) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (DO ? ` (alias: ${DO})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: DO
          })
        })), window.adStartSoPause(OO)) : (OO(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(OO) {
        return (0, CO.d)(OO)
      }
      isVideoAdLayerShowing() {
        const OO = document.getElementById(CO.l);
        return null !== OO && OO.childElementCount > 0 && "none" !== getComputedStyle(OO).display
      }
      clearUnseenVideoAd() {
        const OO = document.getElementById(CO.l);
        if (null === OO) return;
        const DO = () => {
          null !== OO.firstChild && OO.replaceChildren(), "none" !== OO.style.display && (OO.style.display = "none")
        };
        DO(), this.stopKeepingCleared();
        const MO = new MutationObserver(DO);
        MO.observe(OO, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const TO = setTimeout((() => {
          this.stopKeepingCleared()
        }), eO);
        this.stopKeepingCleared = () => {
          MO.disconnect(), clearTimeout(TO), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(OO) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: DO,
          alias: MO
        } = OO;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: DO,
            alias: MO
          })
        })), console.log("AD: Requested aip banner", document.getElementById(OO.divId), MO ? `(alias: ${MO})` : "")
      }
      clearBanner(OO) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(OO.divId)
        })), console.log(`AD: Clearing aip banner ad ${OO.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(OO, DO) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(OO.divId, DO)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(OO, DO) {
            DO.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7578: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => wO,
      h: () => LO,
      l: () => SO,
      n: () => gO,
      q: () => xO
    });
    var TO = MO(7580);
    const SO = "preroll",
      HO = "PrerollWaiting",
      IO = 1e4,
      uO = /click the play icon/i,
      kO = 200;
    let aO = 0,
      QO = null;

    function LO() {
      return {
        waiting: aO > 0,
        newest: QO
      }
    }

    function gO() {
      const OO = document.getElementById(SO);
      return null === OO ? null : zO(OO).filter(EO).map((OO => ({
        width: OO.clientWidth,
        height: OO.clientHeight,
        state: OO.ended ? "ended" : PO(OO) ? "playing" : "paused",
        playedS: OO.currentTime
      })))
    }

    function zO(OO) {
      const DO = [...OO.querySelectorAll("video")];
      for (const MO of OO.querySelectorAll("iframe")) {
        let OO = null;
        try {
          OO = MO.contentDocument
        } catch {}
        null !== OO && DO.push(...zO(OO))
      }
      return DO
    }

    function EO(OO) {
      return OO.clientWidth > 1 && OO.clientHeight > 1
    }

    function PO(OO) {
      return !OO.paused && OO.currentTime > 0
    }
    const xO = 6e4,
      XO = 1e3,
      pO = 5e3;

    function wO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IO,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xO;
      const LO = document.getElementById(SO);
      if (null === LO) return OO(!0), () => {};
      const gO = {
        opened: null,
        shown: null
      };
      QO = gO;
      let wO = !1;
      const CO = OO => {
        wO || (wO = !0, gO.opened = {
          why: OO,
          at: performance.now()
        }, clearTimeout(rO), aO--, 0 === aO && LO.classList.remove(HO))
      };
      let ZO = !1;
      const KO = DO => {
          if (ZO) return;
          ZO = !0, clearInterval(WO), clearTimeout(cO), YO.disconnect(), AO.clear();
          for (const OO of lO) OO.removeEventListener("resize", NO);
          window.removeEventListener("orientationchange", NO), eO.abort();
          const MO = wO;
          CO(DO), "ended" !== DO && (MO && (gO.shown = {
            why: DO,
            at: performance.now()
          }), OO(!0))
        },
        UO = new WeakSet,
        sO = new WeakSet,
        AO = new Set,
        RO = OO => {
          YO.observe(OO, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        jO = new WeakSet,
        eO = new AbortController,
        yO = OO => {
          if (ZO) return;
          jO.has(OO) || (jO.add(OO), OO.addEventListener("load", (() => {
            yO(OO)
          }), {
            signal: eO.signal
          }));
          let DO = null;
          try {
            DO = OO.contentDocument
          } catch {}
          if (null !== DO && !AO.has(DO)) {
            AO.add(DO), RO(DO);
            for (const OO of DO.querySelectorAll("iframe")) yO(OO)
          }
        },
        iO = OO => {
          let DO = !1;
          for (const SO of OO) {
            var MO;
            "characterData" === SO.type && uO.test(null !== (MO = SO.target.textContent) && void 0 !== MO ? MO : "") && (DO = !0), "attributes" === SO.type && (null === SO.oldValue || SO.target.hasAttribute("autoplay") || UO.add(SO.target));
            for (const OO of SO.addedNodes) {
              var TO;
              if (uO.test(null !== (TO = OO.textContent) && void 0 !== TO ? TO : "") && (DO = !0), "IFRAME" === OO.nodeName) yO(OO);
              else if (OO.nodeType === Node.ELEMENT_NODE)
                for (const DO of OO.querySelectorAll("iframe")) yO(DO)
            }
          }
          DO && KO("clickToPlay")
        },
        YO = new MutationObserver(iO);
      RO(LO);
      for (const TO of LO.querySelectorAll("iframe")) yO(TO);
      aO++, LO.classList.add(HO);
      const WO = setInterval((() => {
        if (iO(YO.takeRecords()), !ZO) {
          for (const OO of LO.querySelectorAll("iframe")) yO(OO);
          if ((0, TO.e)(LO)) KO("frame");
          else
            for (const OO of zO(LO))
              if (OO.autoplay ? sO.add(OO) : sO.has(OO) && UO.add(OO), EO(OO) && (PO(OO) || UO.has(OO) && !OO.autoplay)) return void KO("video")
        }
      }), kO);
      let fO = -1 / 0;
      const NO = () => {
          fO = Date.now()
        },
        lO = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const TO of lO) TO.addEventListener("resize", NO);
      window.addEventListener("orientationchange", NO);
      const dO = Date.now(),
        qO = dO + DO + pO,
        hO = () => {
          const DO = fO + XO - Date.now();
          DO > 0 && Date.now() < qO ? rO = setTimeout(hO, Math.min(DO, qO - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-dO)/1e3}s, letting it take clicks`), CO("bound"), OO(!1))
        };
      let rO = setTimeout(hO, DO);
      const cO = setTimeout((() => {
        KO("ended")
      }), Math.max(DO, MO));
      return () => {
        KO("ended")
      }
    }
  },
  7580: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      i: () => HO,
      j: () => TO
    });
    const TO = .05,
      SO = .25;

    function HO(OO, DO) {
      const MO = Number.parseFloat(DO.getComputedStyle(OO).opacity);
      return Number.isNaN(MO) ? 1 : MO
    }

    function IO(OO, DO, MO) {
      let TO = 1,
        SO = OO;
      for (; null !== SO;) TO *= HO(SO, MO), SO = SO === DO ? null : SO.parentElement;
      return TO
    }

    function uO(OO) {
      const DO = OO.ownerDocument.defaultView;
      if (null === DO) return !1;
      const MO = DO.innerWidth * DO.innerHeight * SO;
      for (const SO of OO.querySelectorAll("iframe")) {
        var HO;
        if (!(SO.clientWidth * SO.clientHeight < MO || !1 === (null === (HO = SO.checkVisibility) || void 0 === HO ? void 0 : HO.call(SO, {
            visibilityProperty: !0
          }))) && IO(SO, OO, DO) >= TO) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);