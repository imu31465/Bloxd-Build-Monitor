export const id = 103;
export const ids = [103];
export const modules = {
  8782: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      AdinPlaySdkAdaptor: () => Ne
    });
    var le = je(1622),
      Me = je(1384),
      ae = je(868),
      Re = je(5121),
      ne = je(5129);

    function Ye(ee) {
      let Qe = 0;
      ee("addEventListener", 2, ((ee, je) => {
        if (!je) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ee.gdprApplies && (0, Re.noteNoGdprChoiceComing)();
        const le = function(ee) {
          const Qe = "useractioncomplete" === ee.eventStatus || "tcloaded" === ee.eventStatus && !!ee.tcString;
          return ee.gdprApplies && Qe ? ne.b.every((Qe => !0 === ee.purpose.consents[Qe])) : null
        }(ee);
        if (null === le) return;
        const Me = ++Qe;
        if (!le) return void(0, Re.updateAnalyticsConsent)(!1);
        const ae = window.__tcfapi;
        ae ? ae("getNonIABVendorConsents", 2, ((ee, je) => {
          var le;
          Me === Qe && (0, Re.updateAnalyticsConsent)(je && !0 === (null === (le = ee.nonIabVendorConsents) || void 0 === le ? void 0 : le[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var re = je(6711),
      oe = je(6719),
      Ke = je(2095);
    const ie = "data-preroll-unseen";

    function Ae() {
      const ee = document.getElementById(re.e);
      if (null === ee) return () => {};
      let Qe = !1,
        je = null;
      const le = () => {
          if (Qe) return;
          ! function(ee) {
            const Qe = ee.ownerDocument.defaultView;
            if (null === Qe) return;
            const je = (ee, le) => {
              const Me = le * (0, oe.h)(ee, Qe),
                ae = Me < oe.k;
              ae !== ee.hasAttribute(ie) && (ae ? ee.setAttribute(ie, "") : ee.removeAttribute(ie));
              for (const Qe of ee.children) je(Qe, Me)
            };
            je(ee, 1)
          }(ee);
          const Me = null !== ee.firstElementChild && function() {
            if ((0, Ke.f)()) return !0;
            const ee = (0, Ke.c)();
            return null !== ee && performance.now() - ee.endedAt < 5e3
          }();
          Me && null === je ? je = setInterval(le, 250) : Me || null === je || (clearInterval(je), je = null)
        },
        Me = new MutationObserver(le);
      return Me.observe(ee, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Ke.o)(le), le(), () => {
        Qe = !0, Me.disconnect(), null !== je && clearInterval(je)
      }
    }
    const we = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      fe = re.h;
    class Ne extends le.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = we, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, ae.canonicaliseZonesWhenIdle)(we), (0, Re.setUpGtag)({
            tcfCmp: !0
          }), Ae(), await (0, Me.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Ye(window.__tcfapi);
            let ee = 0;
            const Qe = window.setInterval((() => {
              ee++;
              const je = window.__tcfapi;
              je ? (window.clearInterval(Qe), Ye(je)) : ee >= 150 && window.clearInterval(Qe)
            }), 200)
          }(), new Ne
      }
      playRewarded(ee, Qe) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const je = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: je
            })
          })), window.adStartSoPause(ee, {
            onFailCb: Qe
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Qe()
      }
      playVideoAd(ee, Qe) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Qe ? ` (alias: ${Qe})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Qe
          })
        })), window.adStartSoPause(ee)) : (ee(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(ee) {
        return (0, re.d)(ee)
      }
      isVideoAdLayerShowing() {
        const ee = document.getElementById(re.e);
        return null !== ee && ee.childElementCount > 0 && "none" !== getComputedStyle(ee).display
      }
      clearUnseenVideoAd() {
        const ee = document.getElementById(re.e);
        if (null === ee) return;
        const Qe = () => {
          null !== ee.firstChild && ee.replaceChildren(), "none" !== ee.style.display && (ee.style.display = "none")
        };
        Qe(), this.stopKeepingCleared();
        const je = new MutationObserver(Qe);
        je.observe(ee, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const le = setTimeout((() => {
          this.stopKeepingCleared()
        }), fe);
        this.stopKeepingCleared = () => {
          je.disconnect(), clearTimeout(le), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ee) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Qe,
          alias: je
        } = ee;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Qe,
            alias: je
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ee.divId), je ? `(alias: ${je})` : "")
      }
      clearBanner(ee) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ee.divId)
        })), console.log(`AD: Clearing aip banner ad ${ee.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ee, Qe) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ee.divId, Qe)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ee, Qe) {
            Qe.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  6711: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ne,
      e: () => Me,
      h: () => Ae
    });
    var le = je(6719);
    const Me = "preroll",
      ae = "PrerollWaiting",
      Re = 1e4,
      ne = /click the play icon/i,
      Ye = 200;
    let re = 0;

    function oe(ee) {
      const Qe = [...ee.querySelectorAll("video")];
      for (const je of ee.querySelectorAll("iframe")) {
        let ee = null;
        try {
          ee = je.contentDocument
        } catch {}
        null !== ee && Qe.push(...oe(ee))
      }
      return Qe
    }

    function Ke(ee) {
      return ee.clientWidth > 1 && ee.clientHeight > 1
    }

    function ie(ee) {
      return !ee.paused && ee.currentTime > 0
    }
    const Ae = 6e4,
      we = 1e3,
      fe = 5e3;

    function Ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ae;
      const Ne = document.getElementById(Me);
      if (null === Ne) return ee(!0), () => {};
      let Pe = !1;
      const me = () => {
        Pe || (Pe = !0, clearTimeout(ye), re--, 0 === re && Ne.classList.remove(ae))
      };
      let pe = !1;
      const ce = Qe => {
          if (!pe) {
            pe = !0, clearInterval(Le), clearTimeout(Ie), ze.disconnect(), he.clear();
            for (const ee of qe) ee.removeEventListener("resize", Ue);
            window.removeEventListener("orientationchange", Ue), ge.abort(), me(), Qe && ee(!0)
          }
        },
        ve = new WeakSet,
        Se = new WeakSet,
        he = new Set,
        Ge = ee => {
          ze.observe(ee, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Fe = new WeakSet,
        ge = new AbortController,
        te = ee => {
          if (pe) return;
          Fe.has(ee) || (Fe.add(ee), ee.addEventListener("load", (() => {
            te(ee)
          }), {
            signal: ge.signal
          }));
          let Qe = null;
          try {
            Qe = ee.contentDocument
          } catch {}
          if (null !== Qe && !he.has(Qe)) {
            he.add(Qe), Ge(Qe);
            for (const ee of Qe.querySelectorAll("iframe")) te(ee)
          }
        },
        Be = ee => {
          let Qe = !1;
          for (const Me of ee) {
            var je;
            "characterData" === Me.type && ne.test(null !== (je = Me.target.textContent) && void 0 !== je ? je : "") && (Qe = !0), "attributes" === Me.type && (null === Me.oldValue || Me.target.hasAttribute("autoplay") || ve.add(Me.target));
            for (const ee of Me.addedNodes) {
              var le;
              if (ne.test(null !== (le = ee.textContent) && void 0 !== le ? le : "") && (Qe = !0), "IFRAME" === ee.nodeName) te(ee);
              else if (ee.nodeType === Node.ELEMENT_NODE)
                for (const Qe of ee.querySelectorAll("iframe")) te(Qe)
            }
          }
          Qe && ce(!0)
        },
        ze = new MutationObserver(Be);
      Ge(Ne);
      for (const le of Ne.querySelectorAll("iframe")) te(le);
      re++, Ne.classList.add(ae);
      const Le = setInterval((() => {
        if (Be(ze.takeRecords()), !pe) {
          for (const ee of Ne.querySelectorAll("iframe")) te(ee);
          if ((0, le.d)(Ne)) ce(!0);
          else
            for (const ee of oe(Ne))
              if (ee.autoplay ? Se.add(ee) : Se.has(ee) && ve.add(ee), Ke(ee) && (ie(ee) || ve.has(ee) && !ee.autoplay)) return void ce(!0)
        }
      }), Ye);
      let Te = -1 / 0;
      const Ue = () => {
          Te = Date.now()
        },
        qe = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const le of qe) le.addEventListener("resize", Ue);
      window.addEventListener("orientationchange", Ue);
      const Je = Date.now(),
        We = Je + Qe + fe,
        Ce = () => {
          const Qe = Te + we - Date.now();
          Qe > 0 && Date.now() < We ? ye = setTimeout(Ce, Math.min(Qe, We - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Je)/1e3}s, letting it take clicks`), me(), ee(!1))
        };
      let ye = setTimeout(Ce, Qe);
      const Ie = setTimeout((() => {
        ce(!1)
      }), Math.max(Qe, je));
      return () => {
        ce(!1)
      }
    }
  },
  6719: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => ae,
      k: () => le
    });
    const le = .05,
      Me = .25;

    function ae(ee, Qe) {
      const je = Number.parseFloat(Qe.getComputedStyle(ee).opacity);
      return Number.isNaN(je) ? 1 : je
    }

    function Re(ee, Qe, je) {
      let le = 1,
        Me = ee;
      for (; null !== Me;) le *= ae(Me, je), Me = Me === Qe ? null : Me.parentElement;
      return le
    }

    function ne(ee) {
      const Qe = ee.ownerDocument.defaultView;
      if (null === Qe) return !1;
      const je = Qe.innerWidth * Qe.innerHeight * Me;
      for (const Me of ee.querySelectorAll("iframe")) {
        var ae;
        if (!(Me.clientWidth * Me.clientHeight < je || !1 === (null === (ae = Me.checkVisibility) || void 0 === ae ? void 0 : ae.call(Me, {
            visibilityProperty: !0
          }))) && Re(Me, ee, Qe) >= le) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);