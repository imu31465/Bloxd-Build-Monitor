export const id = 112;
export const ids = [112];
export const modules = {
  10408: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      AdinPlaySdkAdaptor: () => De
    });
    var Me = Ne(1811),
      qe = Ne(127),
      ye = Ne(1515),
      Ye = Ne(925),
      te = Ne(5928),
      le = Ne(5930);

    function se(ee) {
      let Pe = 0;
      ee("addEventListener", 2, ((ee, Ne) => {
        if (!Ne) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ee.gdprApplies && (0, te.noteNoGdprChoiceComing)();
        const Me = function(ee) {
          const Pe = "useractioncomplete" === ee.eventStatus || "tcloaded" === ee.eventStatus && !!ee.tcString;
          return ee.gdprApplies && Pe ? le.c.every((Pe => !0 === ee.purpose.consents[Pe])) : null
        }(ee);
        if (null === Me) return;
        const qe = ++Pe;
        if (!Me) return void(0, te.updateAnalyticsConsent)(!1);
        const ye = window.__tcfapi;
        ye ? ye("getNonIABVendorConsents", 2, ((ee, Ne) => {
          var Me;
          qe === Pe && (0, te.updateAnalyticsConsent)(Ne && !0 === (null === (Me = ee.nonIabVendorConsents) || void 0 === Me ? void 0 : Me[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var Qe = Ne(916),
      xe = Ne(6098),
      Re = Ne(2e3);

    function Le(ee) {
      const Pe = Array.isArray(ee) ? ee.flat(2)[0] : void 0;
      if ("string" !== typeof Pe) return "";
      const Ne = Pe.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return Qe.o.test(Ne) ? Ne : ""
    }

    function me(ee) {
      return "number" === typeof ee && Number.isSafeInteger(ee) && ee >= 0 ? ee : 0
    }

    function he(ee) {
      var Pe, Ne, Me;
      const qe = "string" === typeof ee ? ee : "",
        ye = "" === qe ? null : null !== (Pe = null === (Ne = document.getElementById(qe)) || void 0 === Ne ? void 0 : Ne.closest(`[${xe.d}]`)) && void 0 !== Pe ? Pe : null,
        Ye = null !== (Me = null === ye || void 0 === ye ? void 0 : ye.getAttribute(xe.d)) && void 0 !== Me ? Me : "";
      return {
        placement: Qe.s.test(Ye) ? Ye : "",
        adUnit: ((null === ye || void 0 === ye ? void 0 : ye.id) || qe).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Qe.kb)
      }
    }
    class ue {
      constructor() {
        this.counts = new Map
      }
      add(ee) {
        const Pe = JSON.stringify(ee),
          Ne = this.counts.get(Pe);
        void 0 === Ne ? (this.counts.set(Pe, {
          count: ee,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : Ne.ads = Math.min(Ne.ads + 1, Qe.gb)
      }
      send() {
        for (const {
            count: ee,
            ads: Pe
          }
          of this.counts.values())(0, Re.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...ee,
          count: Pe
        });
        this.counts.clear()
      }
    }
    class He {
      constructor() {
        this.domains = new WeakMap
      }
      requested(ee) {
        const Pe = null === ee || void 0 === ee ? void 0 : ee.slot;
        var Ne;
        "object" === typeof Pe && null !== Pe && this.domains.set(Pe, Le(null === (Ne = Pe.getTargeting) || void 0 === Ne ? void 0 : Ne.call(Pe, "hb_adomain")))
      }
      rendered(ee) {
        var Pe;
        if ("object" !== typeof ee || null === ee) return "";
        const Ne = this.domains.get(ee);
        return this.domains.delete(ee), null !== Ne && void 0 !== Ne ? Ne : Le(null === (Pe = ee.getTargeting) || void 0 === Pe ? void 0 : Pe.call(ee, "hb_adomain"))
      }
    }

    function Xe(ee, Pe) {
      return Ne => {
        try {
          Pe(Ne)
        } catch (Me) {
          console.error(`AD: couldn't count ${ee}`, Me)
        }
      }
    }

    function de() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Pe = new ue,
        Ne = new He;
      let Me = !1;
      const qe = Xe("a GPT request", (ee => {
          Ne.requested(ee)
        })),
        ye = Xe("a GPT render", (ee => {
          Me || function(ee, Pe, Ne) {
            var Me, qe;
            !1 === (null === Ne || void 0 === Ne ? void 0 : Ne.isEmpty) && ee.add({
              ...he(null === (Me = Ne.slot) || void 0 === Me || null === (qe = Me.getSlotElementId) || void 0 === qe ? void 0 : qe.call(Me)),
              source: "gpt",
              advertiserDomain: Pe.rendered(Ne.slot),
              gptAdvertiserId: me(Ne.advertiserId),
              gptOrderId: me(Ne.campaignId)
            })
          }(Pe, Ne, ee)
        })),
        Ye = function(ee, Pe, Ne) {
          let Me = 0,
            qe = null;
          const ye = () => {
            qe = null;
            const Ye = Pe();
            "function" === typeof(null === Ye || void 0 === Ye ? void 0 : Ye.push) ? Ye.push(Ne): ++Me < 120 ? qe = setTimeout(ye, 1e3) : console.warn(`AD: no ${ee} to count ads from`)
          };
          return ye(), () => {
            null !== qe && clearTimeout(qe)
          }
        }("googletag.cmd", (() => {
          var Pe;
          return null === (Pe = ee.googletag) || void 0 === Pe ? void 0 : Pe.cmd
        }), Xe("GPT's events: no listeners", (() => {
          var Pe, Ne, Me, Ye;
          const te = null === (Pe = ee.googletag) || void 0 === Pe || null === (Ne = Pe.pubads) || void 0 === Ne ? void 0 : Ne.call(Pe);
          null === te || void 0 === te || null === (Me = te.addEventListener) || void 0 === Me || Me.call(te, "slotRequested", qe), null === te || void 0 === te || null === (Ye = te.addEventListener) || void 0 === Ye || Ye.call(te, "slotRenderEnded", ye)
        }))),
        te = setInterval((() => {
          Pe.send()
        }), 3e5),
        le = (0, Re.onFlushingClientAnalyticsEvents)((() => {
          Pe.send()
        }));
      return () => {
        Me || (Me = !0, Ye(), clearInterval(te), le(), Pe.send())
      }
    }
    var Ve = Ne(7684),
      Fe = Ne(7688),
      Se = Ne(2380);
    const Ze = "data-preroll-unseen";

    function je() {
      const ee = document.getElementById(Ve.g);
      if (null === ee) return () => {};
      let Pe = !1,
        Ne = null;
      const Me = () => {
          if (Pe) return;
          ! function(ee) {
            const Pe = ee.ownerDocument.defaultView;
            if (null === Pe) return;
            const Ne = (ee, Me) => {
              const qe = Me * (0, Fe.i)(ee, Pe),
                ye = qe < Fe.l;
              ye !== ee.hasAttribute(Ze) && (ye ? ee.setAttribute(Ze, "") : ee.removeAttribute(Ze));
              for (const Pe of ee.children) Ne(Pe, qe)
            };
            Ne(ee, 1)
          }(ee);
          const qe = null !== ee.firstElementChild && function() {
            if ((0, Se.h)()) return !0;
            const ee = (0, Se.d)();
            return null !== ee && performance.now() - ee.endedAt < 5e3
          }();
          qe && null === Ne ? Ne = setInterval(Me, 250) : qe || null === Ne || (clearInterval(Ne), Ne = null)
        },
        qe = new MutationObserver(Me);
      return qe.observe(ee, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Se.r)(Me), Me(), () => {
        Pe = !0, qe.disconnect(), null !== Ne && clearInterval(Ne)
      }
    }
    var Ke = Ne(846),
      ze = Ne(114);
    const We = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      ke = Ve.o;
    class De extends Me.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = We, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, Ye.canonicaliseZonesWhenIdle)(We), (0, te.setUpGtag)({
            tcfCmp: !0
          }), je(), await (0, ye.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void se(window.__tcfapi);
            let ee = 0;
            const Pe = window.setInterval((() => {
              ee++;
              const Ne = window.__tcfapi;
              Ne ? (window.clearInterval(Pe), se(Ne)) : ee >= 150 && window.clearInterval(Pe)
            }), 200)
          }(), de(), "bloxd" === Ke.siteUsed && (0, qe.f)() && "1" === ze.currentUrl.getSearchParam("hash") && Ne.e(350).then((() => Ne(43654))).then((ee => {
            let {
              startVenatusHashedEmailId: Pe
            } = ee;
            Pe()
          })).catch((ee => {
            console.error("AD: Failed to load the hashed email ID:", ee)
          })), new De
      }
      playRewarded(ee, Pe) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Ne = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Ne
            })
          })), window.adStartSoPause(ee, {
            onFailCb: Pe
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Pe()
      }
      playVideoAd(ee, Pe) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Pe ? ` (alias: ${Pe})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Pe
          })
        })), window.adStartSoPause(ee)) : (ee(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(ee) {
        return (0, Ve.b)(ee)
      }
      isVideoAdLayerShowing() {
        const ee = document.getElementById(Ve.g);
        return null !== ee && ee.childElementCount > 0 && "none" !== getComputedStyle(ee).display
      }
      clearUnseenVideoAd() {
        const ee = document.getElementById(Ve.g);
        if (null === ee) return;
        const Pe = () => {
          null !== ee.firstChild && ee.replaceChildren(), "none" !== ee.style.display && (ee.style.display = "none")
        };
        Pe(), this.stopKeepingCleared();
        const Ne = new MutationObserver(Pe);
        Ne.observe(ee, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const Me = setTimeout((() => {
          this.stopKeepingCleared()
        }), ke);
        this.stopKeepingCleared = () => {
          Ne.disconnect(), clearTimeout(Me), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ee) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Pe,
          alias: Ne
        } = ee;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Pe,
            alias: Ne
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ee.divId), Ne ? `(alias: ${Ne})` : "")
      }
      clearBanner(ee) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ee.divId)
        })), console.log(`AD: Clearing aip banner ad ${ee.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ee, Pe) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ee.divId, Pe)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ee, Pe) {
            Pe.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7684: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => de,
      e: () => xe,
      g: () => qe,
      h: () => Re,
      l: () => ye,
      o: () => ue
    });
    var Me = Ne(7688);
    const qe = "preroll",
      ye = "data-preroll-waiting",
      Ye = 1e4,
      te = /click the play icon/i,
      le = 200;
    let se = 0,
      Qe = null;

    function xe() {
      return {
        waiting: se > 0,
        newest: Qe
      }
    }

    function Re() {
      const ee = document.getElementById(qe);
      return null === ee ? null : Le(ee).filter(me).map((ee => ({
        width: ee.clientWidth,
        height: ee.clientHeight,
        state: ee.ended ? "ended" : he(ee) ? "playing" : "paused",
        playedS: ee.currentTime
      })))
    }

    function Le(ee) {
      const Pe = [...ee.querySelectorAll("video")];
      for (const Ne of ee.querySelectorAll("iframe")) {
        let ee = null;
        try {
          ee = Ne.contentDocument
        } catch {}
        null !== ee && Pe.push(...Le(ee))
      }
      return Pe
    }

    function me(ee) {
      return ee.clientWidth > 1 && ee.clientHeight > 1
    }

    function he(ee) {
      return !ee.paused && ee.currentTime > 0
    }
    const ue = 6e4,
      He = 1e3,
      Xe = 5e3;

    function de(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ue;
      const xe = document.getElementById(qe);
      if (null === xe) return ee(!0), () => {};
      const Re = {
        opened: null,
        shown: null
      };
      Qe = Re;
      let de = !1;
      const Ve = ee => {
        de || (de = !0, Re.opened = {
          why: ee,
          at: performance.now()
        }, clearTimeout(oe), se--, 0 === se && xe.removeAttribute(ye))
      };
      let Fe = !1;
      const Se = Pe => {
          if (Fe) return;
          Fe = !0, clearInterval(pe), clearTimeout(ge), ve.disconnect(), Ke.clear();
          for (const ee of Ue) ee.removeEventListener("resize", ne);
          window.removeEventListener("orientationchange", ne), ke.abort();
          const Ne = de;
          Ve(Pe), "ended" !== Pe && (Ne && (Re.shown = {
            why: Pe,
            at: performance.now()
          }), ee(!0))
        },
        Ze = new WeakSet,
        je = new WeakSet,
        Ke = new Set,
        ze = ee => {
          ve.observe(ee, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        We = new WeakSet,
        ke = new AbortController,
        De = ee => {
          if (Fe) return;
          We.has(ee) || (We.add(ee), ee.addEventListener("load", (() => {
            De(ee)
          }), {
            signal: ke.signal
          }));
          let Pe = null;
          try {
            Pe = ee.contentDocument
          } catch {}
          if (null !== Pe && !Ke.has(Pe)) {
            Ke.add(Pe), ze(Pe);
            for (const ee of Pe.querySelectorAll("iframe")) De(ee)
          }
        },
        Je = ee => {
          let Pe = !1;
          for (const qe of ee) {
            var Ne;
            "characterData" === qe.type && te.test(null !== (Ne = qe.target.textContent) && void 0 !== Ne ? Ne : "") && (Pe = !0), "attributes" === qe.type && (null === qe.oldValue || qe.target.hasAttribute("autoplay") || Ze.add(qe.target));
            for (const ee of qe.addedNodes) {
              var Me;
              if (te.test(null !== (Me = ee.textContent) && void 0 !== Me ? Me : "") && (Pe = !0), "IFRAME" === ee.nodeName) De(ee);
              else if (ee.nodeType === Node.ELEMENT_NODE)
                for (const Pe of ee.querySelectorAll("iframe")) De(Pe)
            }
          }
          Pe && Se("clickToPlay")
        },
        ve = new MutationObserver(Je);
      ze(xe);
      for (const Me of xe.querySelectorAll("iframe")) De(Me);
      se++, xe.setAttribute(ye, "");
      const pe = setInterval((() => {
        if (Je(ve.takeRecords()), !Fe) {
          for (const ee of xe.querySelectorAll("iframe")) De(ee);
          if ((0, Me.e)(xe)) Se("frame");
          else
            for (const ee of Le(xe))
              if (ee.autoplay ? je.add(ee) : je.has(ee) && Ze.add(ee), me(ee) && (he(ee) || Ze.has(ee) && !ee.autoplay)) return void Se("video")
        }
      }), le);
      let Ae = -1 / 0;
      const ne = () => {
          Ae = Date.now()
        },
        Ue = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Me of Ue) Me.addEventListener("resize", ne);
      window.addEventListener("orientationchange", ne);
      const we = Date.now(),
        Ee = we + Pe + Xe,
        Te = () => {
          const Pe = Ae + He - Date.now();
          Pe > 0 && Date.now() < Ee ? oe = setTimeout(Te, Math.min(Pe, Ee - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-we)/1e3}s, letting it take clicks`), Ve("bound"), ee(!1))
        };
      let oe = setTimeout(Te, Pe);
      const ge = setTimeout((() => {
        Se("ended")
      }), Math.max(Pe, Ne));
      return () => {
        Se("ended")
      }
    }
  },
  7688: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      i: () => ye,
      l: () => Me
    });
    const Me = .05,
      qe = .25;

    function ye(ee, Pe) {
      const Ne = Number.parseFloat(Pe.getComputedStyle(ee).opacity);
      return Number.isNaN(Ne) ? 1 : Ne
    }

    function Ye(ee, Pe, Ne) {
      let Me = 1,
        qe = ee;
      for (; null !== qe;) Me *= ye(qe, Ne), qe = qe === Pe ? null : qe.parentElement;
      return Me
    }

    function te(ee) {
      const Pe = ee.ownerDocument.defaultView;
      if (null === Pe) return !1;
      const Ne = Pe.innerWidth * Pe.innerHeight * qe;
      for (const qe of ee.querySelectorAll("iframe")) {
        var ye;
        if (!(qe.clientWidth * qe.clientHeight < Ne || !1 === (null === (ye = qe.checkVisibility) || void 0 === ye ? void 0 : ye.call(qe, {
            visibilityProperty: !0
          }))) && Ye(qe, ee, Pe) >= Me) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);