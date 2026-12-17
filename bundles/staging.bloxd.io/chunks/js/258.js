export const id = 258;
export const ids = [258, 302];
export const modules = {
  39128: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      EverythingMenu: () => HW,
      preloadAchievementsBody: () => tW
    });
    var nU = eU(70),
      FU = eU(91),
      OU = eU(1468),
      pU = eU(1206),
      KU = eU(4340),
      TU = eU(113),
      wU = eU(1527),
      qU = eU(2690),
      uU = eU(7086),
      AU = eU(1918),
      lU = eU(15),
      JU = eU(1414),
      WU = eU(1424),
      aU = eU(1970),
      zU = eU(460),
      fU = eU(783),
      tU = eU(858),
      HU = eU(39137),
      DU = eU(2641),
      RU = eU(5221),
      LU = eU(1908),
      SU = eU(32),
      cU = eU(6951);
    const NU = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function XU(UU) {
      return NU.has(UU) ? qU.gameBridge.lookup("oR", null) : null
    }

    function oU(UU) {
      if (!(0, fU.I)(lU.e.get("clientEscMenuOptions")[UU])) return lU.e.get("clientEscMenuOptions")[UU];
      const jU = XU(UU);
      return null !== jU ? jU[NU.get(UU)] : SU.g.getItem(UU)
    }

    function EU(UU, jU, eU) {
      return null !== eU && UU >= jU && eU > UU
    }

    function BU(UU) {
      let jU, eU = null;
      const nU = {
        own(nU) {
          const FU = function(UU, jU) {
            if ((0, fU.I)(SU.g.getItem(UU))) return null;
            const eU = "vertical" === NU.get(UU) ? 1 : 0;
            return (0, DU.d)((0, uU.f)()[eU], jU[eU], (0, HU.e)(jU)[eU])
          }(UU, nU);
          return void 0 !== jU && FU === jU || (eU = FU), eU
        },
        toSave(UU, eU, FU) {
          const OU = nU.own(FU);
          return jU = EU(UU, eU, OU) ? OU : UU, jU
        }
      };
      return nU
    }

    function ZU(UU, jU, eU) {
      return nU => {
        const FU = jU.own(eU);
        return EU(nU, UU, FU) ? `\u2066${`${FU}\xa0\u2192\xa0${nU}`}\u2069` : String(nU)
      }
    }

    function rU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jU;
      if ("useTouchControls" === UU) return void(0, cU.d)(jU);
      UU in lU.e.get("clientEscMenuOptions") && lU.e.setClientEscMenuOptions({
        [UU]: jU
      });
      const nU = XU(UU);
      null !== nU && qU.gameBridge.send("setChunkAddDistance", {
        ...nU,
        [NU.get(UU)]: jU
      }), SU.g.setItem(UU, eU)
    }
    var YU = eU(926),
      IU = eU(2004);
    const GU = /party\s*voice/i;
    let hU = !1;

    function VU(UU) {
      return Object.keys(UU).some((UU => UU.startsWith("__reactFiber$")))
    }
    const yU = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function iU(UU) {
      var jU;
      return (null !== (jU = UU.textContent) && void 0 !== jU ? jU : "").replace(/\s+/g, " ").trim()
    }

    function gU(UU) {
      for (const jU of function(UU) {
          const jU = new Set;
          for (const eU of UU.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) jU.add(eU);
          for (const eU of [UU, ...UU.querySelectorAll(yU)])
            for (const UU of eU.children) jU.add(UU);
          return [...jU]
        }(UU))
        if (!VU(jU) || !jU.matches(yU) && GU.test(iU(jU))) return jU;
      return null
    }

    function QU(UU) {
      return UU.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const CU = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function mU(UU) {
      const jU = document.createTreeWalker(UU, NodeFilter.SHOW_TEXT, {
        acceptNode: UU => {
          var jU, eU;
          return CU.has(null !== (jU = null === (eU = UU.parentElement) || void 0 === eU ? void 0 : eU.tagName.toUpperCase()) && void 0 !== jU ? jU : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let OU = jU.nextNode(); null !== OU; OU = jU.nextNode()) {
        var eU;
        const UU = (null !== (eU = OU.textContent) && void 0 !== eU ? eU : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== UU) {
          var nU, FU;
          return (null !== (nU = null === (FU = UU.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === FU ? void 0 : FU[0]) && void 0 !== nU ? nU : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function kU(UU, jU) {
      const eU = QU(jU).slice(0, 40) || "blank";
      return `${(QU(UU.toLowerCase())||"none").slice(0,Math.max(23,YU.Z-1-eU.length))}:${eU}`.slice(0, YU.Z)
    }
    const sU = ["bug", "feedback"],
      bU = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      MU = ["idea", "balance", "like", "dislike", "other"],
      xU = {
        bug: bU,
        feedback: MU
      },
      vU = ["minor", "moderate", "urgent"];
    const PU = ["image/png", "image/jpeg", "image/webp"],
      dU = [...PU, "video/mp4", "video/webm"];
    const Uj = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      jj = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var ej = eU(39143),
      nj = eU(769),
      Fj = eU(1560),
      Oj = eU(1538),
      pj = eU(1475);
    const Kj = 1024 * Number.parseInt("32KB", 10),
      Tj = ["recentErrors", "deviceLines"];

    function wj(UU) {
      var jU;
      return (new TextEncoder).encode(null !== (jU = JSON.stringify(UU)) && void 0 !== jU ? jU : "").length
    }

    function qj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var UU, jU;
          const eU = null !== (UU = null === (jU = pj.userContextManager.peekCurrentUserContext()) || void 0 === jU ? void 0 : jU.getMetricsCookies()) && void 0 !== UU ? UU : null;
          return Kj - (null === eU ? 4096 : wj(eU) + 512)
        }(),
        eU = UU;
      for (const nU of Tj) {
        if (wj(eU) <= jU) break;
        const UU = {
          ...eU.context
        };
        delete UU[nU], eU = {
          ...eU,
          context: UU
        }
      }
      return eU
    }
    var uj = eU(785),
      Aj = eU(448),
      lj = eU(2008),
      Jj = eU(2367),
      Wj = eU(6155),
      aj = eU(2534),
      zj = eU(1827),
      fj = eU(1254),
      tj = eU(1586);
    async function Hj(UU, jU) {
      let eU;
      const nU = new Promise((UU => {
        eU = setTimeout((() => {
          UU(!1)
        }), jU)
      }));
      try {
        return await Promise.race([UU.then((() => !0)), nU])
      } finally {
        clearTimeout(eU)
      }
    }
    var Dj = eU(1246),
      Rj = eU(1836),
      Lj = eU(1957);

    function Sj(UU, jU) {
      const eU = 10 ** jU;
      return Math.round(UU * eU) / eU
    }

    function cj(UU, jU) {
      return `${Sj(UU,1)}x${Sj(jU,1)}`
    }

    function Nj(UU, jU, eU, nU) {
      return `${cj(UU,jU)}+${Sj(eU,1)}+${Sj(nU,1)}`
    }

    function Xj() {
      var UU, jU;
      const eU = [`inner ${cj(window.innerWidth,window.innerHeight)}`, `screen ${cj(window.screen.width,window.screen.height)}`],
        nU = window.visualViewport;
      nU && eU.push(`visual ${Nj(nU.width,nU.height,nU.offsetLeft,nU.offsetTop)}@${Sj(nU.scale,2)}`), eU.push(`dpr ${Sj(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Lj.t)() ? "yes" : "no"));
      const FU = null === (UU = window.screen.orientation) || void 0 === UU ? void 0 : UU.type;
      FU && eU.push(`orientation ${FU}`);
      const OU = null !== (jU = document.getElementById("wasm-game-canvas")) && void 0 !== jU ? jU : document.getElementById("noa-canvas");
      if (OU) {
        const UU = OU.getBoundingClientRect(),
          jU = "hidden" === getComputedStyle(OU).visibility ? " hidden" : "";
        eU.push(`canvas ${Nj(UU.width,UU.height,UU.left,UU.top)}${jU}`)
      } else eU.push("canvas none");
      return eU.join(" ")
    }
    let oj = null;
    var Ej = eU(2500);
    async function Bj(UU) {
      const jU = Uj,
        nU = (0, fj.f)(),
        FU = {
          build: "" === nU ? String(uj.b) : `${uj.b}+${nU}`,
          client: aj.p.client,
          site: tU.siteUsed,
          userAgent: navigator.userAgent.slice(0, jU.userAgentLength),
          language: tj.h.get().getCurrentLanguageCode()
        },
        OU = (0, Dj.peekVisitSessionId)();
      null !== OU && (FU.visitSessionId = OU);
      const pU = (0, lj.e)().route.slice(0, jU.routeLength);
      "" !== pU && (FU.route = pU), FU.viewport = function() {
        var UU;
        return null !== (UU = oj) && void 0 !== UU ? UU : Xj()
      }().slice(0, jU.stringLength);
      const KU = (0, Wj.k)();
      null !== KU && (FU.replayRecordingId = KU);
      const TU = Jj.appBridge.appHello;
      if (TU) {
        FU.app = {
          platform: TU.platform
        };
        const UU = [TU.appVersion, "" === TU.build ? "" : `(${TU.build})`].filter(Boolean).join(" ");
        "" !== UU && (FU.app.version = UU.slice(0, jU.stringLength))
      }
      const wU = (0, Rj.n)();
      null !== wU.renderBackend && (FU.renderBackend = wU.renderBackend.slice(0, jU.stringLength));
      const qU = (0, zj.d)();
      if (null !== qU.gameNameWithVariation) {
        FU.game = qU.gameNameWithVariation, null !== qU.lobbyName && (FU.lobby = (0, Aj.z)(qU.lobbyName) ? String(qU.lobbyName) : "private");
        const UU = function(UU) {
          if (null !== UU) try {
            return new URL(UU).host || void 0
          } catch {
            return
          }
        }(qU.websocketUrl);
        void 0 !== UU && (FU.serverId = UU.slice(0, jU.stringLength)), null !== wU.fps && (FU.fps = Math.round(10 * wU.fps) / 10), null !== wU.pingMs && (FU.pingMs = Math.round(wU.pingMs))
      } else void 0 !== UU && "" !== UU && (FU.game = UU.slice(0, jU.stringLength));
      const uU = function() {
        const UU = Uj.recentErrorFieldLength;
        return (0, Ej.n)().slice(-Uj.recentErrors).map((jU => {
          let {
            atMs: eU,
            kind: nU,
            code: FU,
            message: OU,
            fingerprint: pU
          } = jU;
          const KU = {
            atMs: Math.round(eU),
            kind: nU.slice(0, UU),
            code: FU.slice(0, UU),
            message: OU
          };
          return null !== pU && (KU.fingerprint = pU), KU
        }))
      }();
      uU.length > 0 && (FU.recentErrors = uU);
      const AU = await async function() {
        let UU;
        return await Hj((async () => {
          const jU = await eU.e(39).then((() => eU(10496)));
          await Hj(jU.clientHintsRead, 300), UU = jU.debugDeviceLines().slice(0, Uj.deviceLines).map((UU => UU.slice(0, Uj.deviceLineLength)))
        })().catch((UU => {
          console.warn("The player report's device lines didn't load", UU)
        })), 1500), UU
      }();
      return void 0 !== AU && (FU.deviceLines = AU), FU
    }
    var Zj = eU(1010),
      rj = eU(1780);
    let Yj = null,
      Ij = !1,
      Gj = null,
      hj = 0;
    const Vj = new Set;

    function yj() {
      return !0 === Yj && !Ij
    }

    function ij() {
      for (const jU of [...Vj]) try {
        jU()
      } catch (UU) {
        console.warn("A player report listener threw", UU)
      }
    }

    function gj() {
      return null !== Gj || null !== Yj || performance.now() < hj || (Gj = (0, rj.l)(Zj.H).catch((UU => (console.warn("The player reports flag couldn't be read", UU), null))).then((UU => {
        if (Gj = null, null === UU) return void(hj = performance.now() + 6e4);
        const jU = yj();
        Yj = UU, yj() !== jU && ij()
      }))), yj()
    }

    function Qj(UU) {
      const {
        maxAttachments: jU,
        contentTypes: eU
      } = function(UU) {
        return UU ? {
          maxAttachments: 2,
          contentTypes: PU
        } : {
          maxAttachments: 5,
          contentTypes: dU
        }
      }(UU);
      return {
        maxFiles: jU,
        contentTypes: eU,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function Cj() {
      return Qj(function() {
        var UU;
        const jU = null === (UU = pj.userContextManager.peekCurrentUserContext()) || void 0 === UU ? void 0 : UU.signedInAccountId();
        return void 0 === jU || null === jU
      }())
    }

    function mj(UU, jU) {
      let {
        kind: eU,
        category: nU,
        severity: FU,
        text: OU,
        files: pU
      } = UU;
      if (!(eU in xU)) return "invalid";
      if (!xU[eU].includes(nU)) return "badCategory";
      if (! function(UU, jU) {
          return void 0 === jU || null === jU ? "bug" !== UU : vU.includes(jU)
        }(eU, FU)) return "badSeverity";
      if (OU.length < jU.minTextLength) return "textTooShort";
      if (OU.length > jU.maxTextLength) return "textTooLong";
      if (pU.length > jU.maxFiles) return "tooManyAttachments";
      for (const KU of pU) {
        if (!jU.contentTypes.includes(KU.type)) return "attachmentTypeNotAllowed";
        if (KU.size < 1) return "invalid";
        if (KU.size > jU.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function kj(UU, jU) {
      const eU = new Set,
        nU = new Set;
      return await Promise.all(UU.map((async UU => {
        const FU = jU[UU.index];
        void 0 === FU || nU.has(UU.index) || (nU.add(UU.index), await async function(UU, jU) {
          try {
            const eU = await fetch(UU.uploadUrl, {
                method: "PUT",
                headers: UU.headers,
                body: jU,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Fj.x)(ej.r + (0, ej.s)(jU.size))
              }),
              nU = eU.ok || 412 === eU.status;
            return nU || console.warn(`A player report attachment's upload was answered ${eU.status}`), nU
          } catch (eU) {
            return console.warn("A player report attachment didn't upload", eU instanceof Error ? eU.name : ""), !1
          }
        }(UU, FU) && eU.add(UU.index))
      }))), jU.flatMap(((UU, jU) => eU.has(jU) ? [] : [jU]))
    }

    function sj(UU) {
      if (!(UU instanceof nj.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === UU.httpCode) {
        const jU = UU.responseBody,
          eU = function(UU) {
            return "string" === typeof UU && jj.includes(UU)
          }(null === jU || void 0 === jU ? void 0 : jU.reason) ? jU.reason : "invalid";
        return "disabled" === eU ? (function() {
          const UU = yj();
          Ij = !0, UU && ij()
        }(), {
          ok: !1,
          reason: eU
        }) : "rateLimited" === eU ? {
          ok: !1,
          reason: eU
        } : {
          ok: !1,
          reason: "refused",
          refusal: eU
        }
      }
      return 429 === UU.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === UU.httpCode || 400 === UU.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function bj(UU) {
      return (0, pj.postJsonWithMetricsCookiesAndJsonResponse)(`${Oj.clientSideServerUrls.indexUrl}/index/player-report/submit`, UU, {
        retries: 0
      })
    }
    async function Mj(UU) {
      try {
        if (!1 === Yj || Ij) return {
          ok: !1,
          reason: "disabled"
        };
        const eU = {
            ...UU,
            text: UU.text.trim(),
            files: [...UU.files]
          },
          nU = mj(eU, Cj());
        if (null !== nU) return {
          ok: !1,
          reason: "refused",
          refusal: nU
        };
        const FU = eU.files.map((UU => ({
            contentType: UU.type,
            byteLength: UU.size
          }))),
          OU = await Bj(eU.game).catch((UU => (console.warn("A player report's context couldn't be read", UU), {}))),
          pU = {
            kind: eU.kind,
            category: eU.category,
            text: eU.text,
            attachments: FU,
            context: OU
          };
        let KU;
        void 0 !== eU.severity && (pU.severity = eU.severity);
        try {
          KU = await async function(UU) {
            const jU = qj(UU);
            try {
              return await bj(jU)
            } catch (eU) {
              const nU = qj(UU, 0);
              if (!(eU instanceof nj.e) || 413 !== eU.httpCode || JSON.stringify(nU) === JSON.stringify(jU)) throw eU;
              return await bj(nU)
            }
          }(pU)
        } catch (jU) {
          return sj(jU)
        }
        const TU = !0 === KU.attachmentsRefused,
          wU = TU ? [] : await kj(Array.isArray(KU.uploads) ? KU.uploads : [], eU.files);
        return {
          ok: !0,
          reportId: String(KU.reportId),
          attachmentsFailed: wU.length,
          attachmentsRefused: TU
        }
      } catch (eU) {
        return console.warn("A player report couldn't be sent", eU instanceof Error ? eU.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function xj() {
      const [UU, jU] = (0, nU.useState)(gj);
      return (0, nU.useEffect)((() => {
        const UU = () => {
          jU(gj())
        };
        return UU(), eU = UU, Vj.add(eU), () => {
          Vj.delete(eU)
        };
        var eU
      }), []), UU
    }
    var vj = eU(39153),
      Pj = eU(39160),
      dj = eU(1979),
      Ue = eU(1899),
      je = eU(1985),
      ee = eU(2351),
      ne = eU(10450),
      Fe = eU(39188),
      Oe = eU(4559),
      pe = eU(1435);

    function Ke(UU) {
      let {
        setApplySettingsCallback: jU
      } = UU;
      const {
        clientEscMenuOptions: eU
      } = (0, lU.p)(["clientEscMenuOptions"]), [FU, OU] = (0, nU.useState)(!1), [pU, KU] = (0, nU.useState)(!1), [TU, wU] = (0, nU.useState)(6400), [qU, uU] = (0, nU.useState)(3600), [AU, JU] = (0, nU.useState)(!1), [WU, aU] = (0, nU.useState)(!1);

      function zU(UU) {
        const jU = "screenshot" === UU ? KU : OU;
        jU(!0);
        const eU = AU ? "normals" : WU ? "depth" : null;
        Fe.devTools.downloadScene(UU, {
          width: TU,
          height: qU,
          colouring: eU
        }).catch((UU => {
          console.error("Couldn't download the scene", UU)
        })).finally((() => {
          jU(!1)
        }))
      }
      return (0, pe.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, pe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, pe.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, pe.jsx)(dj.f, {
            onClick: Oe.g,
            children: "Open Console"
          })]
        }), (0, pe.jsx)(ne.e, {
          label: "Disable Ambient Occlusion",
          checked: eU.disableAmbientOcclusion,
          onClick: UU => {
            lU.e.setClientEscMenuOptions({
              disableAmbientOcclusion: UU
            }), jU(ne.l)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Fe.devTools.supports("ambientLight") && (0, pe.jsx)(ne.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: eU.ambientLightIntensity,
          onChange: UU => {
            Fe.devTools.setAmbientLightIntensity(UU).then((() => {
              lU.e.setClientEscMenuOptions({
                ambientLightIntensity: UU
              })
            })).catch((UU => {
              console.error("Couldn't set the ambient light", UU)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Fe.devTools.supports("weaponRaycasts") && (0, pe.jsx)(ne.e, {
          label: "Show Weapon Raycasts",
          checked: eU.showWeaponRaycasts,
          onClick: UU => {
            lU.e.setClientEscMenuOptions({
              showWeaponRaycasts: UU
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, pe.jsx)(ne.e, {
          label: "Hide Nametags",
          checked: eU.hideNametags,
          onClick: UU => {
            lU.e.setClientEscMenuOptions({
              hideNametags: UU
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), Fe.devTools.supports("sceneDownload") && (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, pe.jsx)(ne.e, {
            label: "Apply normal-based coloring",
            checked: AU,
            onClick: UU => {
              JU(UU), UU && aU(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, pe.jsx)(ne.e, {
            label: "Apply depth-based coloring",
            checked: WU,
            onClick: UU => {
              aU(UU), UU && JU(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, pe.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, pe.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, pe.jsx)(ee.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (UU, jU) => {
                const eU = parseInt(UU) || 6400;
                wU(eU)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: TU.toString()
            }), (0, pe.jsx)("span", {
              children: "X"
            }), (0, pe.jsx)(ee.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (UU, jU) => {
                const eU = parseInt(UU) || 3600;
                uU(eU)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: qU.toString()
            }), (0, pe.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, pe.jsxs)(dj.f, {
                onClick: () => {
                  zU("screenshot")
                },
                disabled: pU,
                children: [pU && (0, pe.jsx)(je.e, {}), "Download Screenshot"]
              }), (0, pe.jsxs)(dj.f, {
                onClick: () => {
                  zU("glb")
                },
                disabled: FU,
                children: [FU && (0, pe.jsx)(je.e, {}), "Download GLB"]
              })]
            })]
          }), (0, pe.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Te = eU(4031),
      we = eU(5801),
      qe = eU(39202),
      ue = eU(4925),
      Ae = eU(4945),
      le = eU(2037),
      Je = eU(803),
      We = eU(2895),
      ae = eU(3037),
      ze = eU(39207),
      fe = eU(2020),
      te = eU(474),
      He = eU(752),
      De = eU(4234),
      Re = eU(2817),
      Le = eU(6915),
      Se = eU(1567),
      ce = eU(4754),
      Ne = eU(1853),
      Xe = eU(4702),
      oe = eU(5206);

    function Ee(UU) {
      let {
        preview: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), nU = (0, oe.f)(jU, "store:retiredRankRefundText"), FU = jU.premiumCurrency.toLocaleString();
      return (0, pe.jsx)(pe.Fragment, {
        children: eU("store:retiredRankRefundText", {
          time: nU,
          amount: FU,
          superFriendLimit: (0, Se.b)([He.w.rank]),
          friendLimit: (0, Se.b)([])
        })
      })
    }

    function Be(UU, jU) {
      Ne.NotificationProvider.showAlertPopup({
        title: UU,
        textOpts: jU,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Ze(UU, jU, eU) {
      const nU = jU instanceof nj.e ? jU.errorMessageForUser : null;
      null === nU && console.error(`Retired rank refund: ${UU} failed:`, jU), Be(null !== nU && void 0 !== nU ? nU : eU)
    }

    function re(UU) {
      let {
        className: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), [FU, OU] = (0, nU.useState)(!1);
      return (0, pe.jsx)(dj.i, {
        className: jU,
        loading: FU,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          OU(!0), async function() {
            let UU;
            try {
              UU = await (0, ce.j)()
            } catch (jU) {
              return void Ze("loading the preview", jU, "store:rankCheckFailed")
            }
            if (!0 === await Ne.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, pe.jsx)(Ee, {
                  preview: UU
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const UU = await (0, ce.o)();
              (await pj.userContextManager.getCurrentUserContext()).setRanks(UU.ranks), Xe.premiumCurrencyWalletStore.refresh(), Be("store:retiredRankRefunded", {
                title: {
                  amount: UU.premiumCurrency.toLocaleString()
                }
              })
            } catch (jU) {
              Ze("refunding", jU, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            OU(!1)
          }))
        },
        children: eU("store:retiredRankRefund")
      })
    }
    var Ye = eU(4782),
      Ie = eU(6907),
      Ge = eU(6912);
    var he = eU(6794),
      Ve = eU(4929),
      ye = eU(10252);
    var ie = eU(10267);

    function ge(UU) {
      let {
        className: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), nU = function() {
        const {
          userContext: UU
        } = (0, OU.b)(), {
          superRankInfo: jU
        } = UU, eU = (0, te.Bc)(jU) ? jU.tier : null, nU = null === eU ? null : (0, He.n)(eU), FU = null === nU ? null : {
          entitlementId: nU,
          placementId: (0, De.j)(He.h.id).placementId
        }, pU = (0, ye.c)(FU, null !== eU || UU.ranksMayChange);
        return {
          ...pU,
          tierId: null === pU.subscription ? null : eU
        }
      }();
      return (0, pe.jsx)(ie.c, {
        management: nU,
        name: null === nU.tierId ? "" : eU((0, De.j)(nU.tierId).nameKey),
        className: jU
      })
    }
    var Qe = eU(3319),
      Ce = eU(4732),
      me = eU(2776),
      ke = eU(4798),
      se = eU(4710),
      be = eU(2240),
      Me = eU(4848),
      xe = eU(10255),
      ve = eU(10257);

    function Pe(UU) {
      const {
        t: jU,
        selectedLanguage: eU
      } = (0, wU.P)(), {
        userContext: FU
      } = (0, OU.b)(), {
        superRankInfo: pU
      } = FU, KU = (0, me.usePurchasesAllowed)(), TU = UU && ((0, te.Bc)(pU) || FU.ranksMayChange) && KU, {
        accountId: qU,
        data: uU
      } = (0, se.j)(Me.c, TU);
      if ((0, nU.useEffect)((() => {
          if (TU) return Me.c.watchAccount(), Me.c.refreshOnPush(be.d, "billing")
        }), [TU]), !TU || !(0, te.Bc)(pU) || null === uU || qU !== FU.whamm) return null;
      const AU = (0, He.n)(pU.tier),
        lU = null === AU ? null : (0, ve.c)(uU, AU, Date.now());
      if (null === lU) return null;
      const JU = lU.renews ? "store:renewsOn" : "store:endsOn",
        WU = (0, wU.h)(eU.code, JU, lU.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        aU = (0, me.getBillingStore)(),
        zU = null !== aU && (0, ke.j)(aU) ? (0, xe.j)(uU, aU) : null;
      return {
        text: jU(JU, {
          date: WU
        }),
        manageUrl: zU
      }
    }
    var de = eU(5299),
      Un = eU(5363),
      jn = eU(1406),
      en = eU.n(jn);

    function nn(UU) {
      let {
        subscribable: jU,
        days: eU,
        price: FU,
        buying: OU,
        onBuyDays: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)(), [TU, qU] = (0, nU.useState)(me.subscriptionsSold), uU = (0, de.c)(jU && TU), AU = jU && TU && !uU;
      return (0, pe.jsxs)(pe.Fragment, {
        children: [jU && (0, pe.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, pe.jsx)(Un.c, {
            onOfferedChange: qU,
            source: "accountSettings"
          })
        }), AU && (0, pe.jsx)(de.b, {
          days: eU,
          price: FU,
          disabled: OU,
          onClick: pU
        }), !AU && (0, pe.jsxs)(dj.o, {
          className: en()("AccountSettingsHyperRankProlong", {
            GemSalientB: uU
          }),
          loading: OU,
          onClick: pU,
          children: [(0, pe.jsx)(De.f, {}), KU("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: eU,
            price: FU
          })]
        })]
      })
    }
    var Fn = eU(1621),
      On = eU(39217),
      pn = eU(5724),
      Kn = eU(4293);

    function Tn() {
      const {
        t: UU
      } = (0, wU.P)(), {
        data: jU,
        failed: eU
      } = (0, se.j)(pn.e, !0);
      return 0 === (null === jU || void 0 === jU ? void 0 : jU.length) || null === jU && !eU ? null : (0, pe.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, pe.jsx)("div", {
          className: "AccountSettingsLabel",
          children: UU("paymentHistory:title")
        }), null === jU && eU && (0, pe.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: UU("paymentHistory:loadFailed")
        }), null !== jU && (0, pe.jsx)("ul", {
          className: "PaymentHistoryList",
          children: jU.map((jU => (0, pe.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, pe.jsx)(Kn.b, {
              entry: jU
            }), (0, pe.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, pe.jsx)("div", {
                children: (0, Kn.g)(UU, jU)
              }), (0, pe.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(jU.at).toLocaleDateString(), "number" === typeof jU.orderId && ` \xb7 ${UU("paymentHistory:order",{orderId:jU.orderId})}`]
              })]
            })]
          }, (0, pn.c)(jU))))
        })]
      })
    }
    var wn = eU(2799),
      qn = eU(10236),
      un = eU(10242),
      An = eU(10286),
      Jn = eU(3272),
      Wn = eU(10259),
      an = eU(5106),
      zn = eU(4297),
      fn = eU(10278);

    function tn() {
      return wn.g ? (0, pe.jsx)(Hn, {}) : null
    }

    function Hn() {
      var UU;
      const {
        t: jU
      } = (0, wU.P)(), {
        data: eU,
        failed: nU
      } = (0, qn.e)(), FU = (0, ye.c)(un.j, !0), OU = null !== (UU = null === eU || void 0 === eU ? void 0 : eU.active) && void 0 !== UU ? UU : [], pU = null !== eU && (eU.ownedCores > 0 || OU.length > 0) || null !== FU.subscription && (null !== eU || nU), KU = null !== eU && FU.loaded && !pU, TU = (0, fn.k)(KU);
      return pU || null !== TU ? (0, pe.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, pe.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, pe.jsx)(zn.d, {}), jU("memberCores:planName"), null !== eU && eU.ownedCores > 0 && (0, pe.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", jU("memberCores:freeCount", {
              free: String(eU.freeCores),
              owned: String(eU.ownedCores)
            }), ")"]
          })]
        }), null !== TU && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)("div", {
            className: "SettingNote",
            children: jU("memberCores:getNote")
          }), (0, pe.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, pe.jsxs)(dj.o, {
              className: "AccountSettingsMemberCoresAction",
              to: Jn.e,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: JU.c,
              children: [(0, pe.jsx)(zn.d, {}), jU("memberCores:fromMonthly", {
                price: (0, an.f)(TU.smallestPlan)
              })]
            })
          })]
        }), pU && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)(Wn.e, {
            management: FU,
            backsMemberships: null === eU || OU.length > 0
          }), null === eU && (0, pe.jsx)("div", {
            className: "SettingNote",
            children: jU("memberCores:loadFailed")
          }), OU.length > 0 && (0, pe.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, qn.d)(eU, FU) && (0, pe.jsx)("div", {
              className: "SettingNote",
              children: jU("memberCores:coresEnded")
            }), OU.map((UU => (0, pe.jsx)(An.d, {
              delegation: UU,
              compact: !0
            }, UU.delegationId)))]
          }), (0, pe.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, pe.jsx)(dj.i, {
              className: "AccountSettingsMemberCoresAction",
              to: Jn.e,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: JU.c,
              children: jU("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var Dn = eU(3039),
      Rn = eU(39224),
      Ln = eU(39232);

    function Sn() {
      Ne.NotificationProvider.showCustomPopup({
        body: UU => (0, pe.jsx)(Ln.d, {
          initialCode: null,
          onSpend: () => {
            UU(), (0, Qe.s)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }

    function cn() {
      const {
        t: UU
      } = (0, wU.P)();
      return (0, Rn.h)() ? (0, pe.jsxs)("div", {
        className: "SettingBox",
        children: [(0, pe.jsx)("div", {
          className: "AccountSettingsLabel",
          children: UU("giftCardRedeem:settingsLabel")
        }), (0, pe.jsx)(Dn.e, {
          onClick: Sn,
          children: UU("giftCardRedeem:link")
        })]
      }) : null
    }
    var Nn = eU(5372),
      Xn = eU(1580),
      En = eU(1609),
      Bn = eU(7394),
      Zn = eU(1167),
      rn = eU(1812),
      Yn = eU(3075),
      In = eU(4503);
    const Gn = {
      appStore: {
        name: xe.m.appStore,
        ...zU.gc.appStore
      },
      googlePlay: {
        name: xe.m.googlePlay,
        ...zU.gc.googlePlay
      },
      discord: {
        name: xe.m.discord,
        ...zU.gc.discord
      }
    };

    function hn(UU) {
      let {
        warnings: jU,
        subscriptions: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, pe.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [jU.map((UU => (0, pe.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: nU(UU)
        }, UU))), null === eU && (0, pe.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: nU("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== eU && eU.length > 0 && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: nU("auth:deleteAccountStoreSubscriptions")
          }), (0, pe.jsx)(In.b, {
            className: "DeleteAccountSubtitleLinks",
            links: eU.map((UU => {
              let {
                store: jU,
                managementUrl: eU
              } = UU;
              return {
                ...Gn[jU],
                url: eU
              }
            }))
          })]
        })]
      })
    }

    function Vn(UU) {
      let {
        deletion: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, wU.P)(), FU = UU => null === UU ? "" : (0, wU.h)(nU.code, jU.message, UU, {
        dateStyle: "medium"
      });
      return (0, pe.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [eU(jU.message, {
          date: FU(jU.erasesAt),
          until: FU(jU.keptUntil),
          reviewDate: FU(jU.reviewAt)
        }), (0, pe.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: eU("auth:accountDeletionFooter")
        })]
      })
    }
    var yn = eU(7428);

    function gn() {
      const {
        userContext: UU,
        isUserContextUpdating: jU
      } = (0, OU.b)(), {
        t: eU
      } = (0, wU.P)(), [FU, pU] = (0, nU.useState)(!1), [KU, qU] = (0, nU.useState)(null), [uU, AU] = (0, nU.useState)(null), JU = (0, Yn.d)(), WU = jU || FU, aU = FU || jU && (null === uU || void 0 === uU ? void 0 : uU.account) === UU.whamm;
      return (0, pe.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, pe.jsxs)(Dn.e, {
          onClick: async function() {
            if (!FU) {
              pU(!0);
              try {
                const jU = await async function() {
                  const [jU, nU] = await Promise.all([(0, xe.c)(), Cn(UU)]);
                  if (!JU.current) return Xn.e.ok();
                  const FU = (0, En.d)(UU.getPlayerName(), !TU.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Ne.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: FU
                        }
                      },
                      subtitle: (0, pe.jsx)(hn, {
                        warnings: Qn(UU.hasLogin(), nU),
                        subscriptions: jU
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: nU ? eU("auth:deleteAccountTypedConfirm", {
                        playerName: FU
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Xn.e.ok();
                  const OU = await (0, pj.postJsonWithMetricsCookiesAndJsonResponse)(`${Oj.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: lU.e.get("gameState")
                  }, {
                    retries: 3
                  }, UU.getMetricsCookies());
                  if (OU.error) return Xn.e.error(OU.error);
                  const {
                    deletion: pU
                  } = OU;
                  return await Ne.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, pe.jsx)(Vn, {
                      deletion: pU
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, tU.isDiscordClient)() && (0, rn.u)("User deleted their account"), yn.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), AU({
                    account: UU.whamm
                  }), (0, Bn.f)(UU.whamm, {
                    keepStoredGuest: !0
                  }), Xn.e.ok()
                }(), nU = jU.isError() ? jU.asError().message : null;
                qU(nU)
              } catch (jU) {
                console.error("Failed to delete account:", jU), qU(eU("auth:genericDeleteAccountError"))
              }
              pU(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: WU,
          children: [eU("auth:deleteAccount"), aU ? (0, pe.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, pe.jsx)(je.e, {})
          }) : (0, pe.jsx)(Ue.c, {
            name: "arrow-up-right-from-square"
          })]
        }), KU && (0, pe.jsx)("div", {
          className: "DeleteAccountError",
          children: KU
        })]
      })
    }

    function Qn(UU, jU) {
      const eU = UU ? ["auth:deleteAccountPromptWarning"] : [jU ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, tU.isDiscordClient)() ? [...eU, "auth:discordActivityKickWarning"] : eU
    }
    async function Cn(UU) {
      try {
        const {
          accountCreatedAt: jU
        } = await (0, Zn.j)(fe.e.getPlayerProfile(UU, {
          lowerCaseName: UU.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== jU && Date.now() - jU >= 7 * te.i
      } catch (jU) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", jU), !0
      }
    }
    var mn = eU(5487),
      kn = eU(6768),
      sn = eU(6765);

    function bn() {
      const {
        t: UU
      } = (0, wU.P)(), {
        data: jU,
        failed: eU
      } = (0, se.j)(mn.c, !0), nU = null === jU ? null : (0, mn.d)(jU);
      return (0, pe.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, pe.jsx)("div", {
          className: "AccountSettingsLabel",
          children: UU("settingsMenu:blockedAndIgnoredPlayers")
        }), null === nU && !eU && (0, pe.jsx)(je.e, {}), null === nU && eU && (0, pe.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [UU("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, pe.jsx)(dj.f, {
            className: "SmallTextLight",
            onClick: () => {
              mn.c.refresh()
            },
            children: UU("general:tryAgain")
          })]
        }), 0 === (null === nU || void 0 === nU ? void 0 : nU.length) && (0, pe.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: UU("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== nU && nU.length > 0 && (0, pe.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: nU.map((jU => {
            let {
              name: eU,
              exclusion: nU
            } = jU;
            const FU = sn.i[nU];
            return (0, pe.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, pe.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: eU
              }), (0, pe.jsx)(dj.i, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, kn.e)(FU, eU, {
                    chatMessage: null
                  })
                },
                children: UU(sn.k[FU].text)
              })]
            }, eU)
          }))
        })]
      })
    }
    const Mn = (0, nU.memo)((function(UU) {
      var jU;
      let {
        inGame: eU
      } = UU;
      const {
        t: FU,
        selectedLanguage: pU
      } = (0, wU.P)(), {
        hideSocialLocationFrom: KU
      } = (0, lU.p)(["hideSocialLocationFrom"]), qU = (0, me.usePurchasesAllowed)(), uU = (0, Nn.j)();
      (0, Ve.k)();
      const AU = (0, Te.c)(),
        {
          userContext: WU,
          isUserContextUpdating: aU
        } = (0, OU.b)(),
        zU = (0, te.fc)((0, wU.t)(pU.code, "general:timeLeft"), WU.superRankInfo),
        fU = null === (jU = Pe(!0)) || void 0 === jU ? void 0 : jU.text,
        tU = Date.now(),
        HU = (0, Re.g)(tU),
        DU = (0, De.q)(tU),
        RU = (0, Re.c)(tU),
        LU = (0, De.j)(HU.id),
        {
          purchasing: SU,
          error: cU,
          purchase: NU
        } = (0, ue.c)(Ae.c),
        XU = RU && (0, pe.jsxs)(dj.o, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, Ce.e)({
              productId: DU.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, pe.jsx)(De.f, {}), FU(LU.giftKey)]
        }),
        oU = (0, De.h)(WU.getPlayerRanks(), tU),
        EU = (0, De.l)(WU.superRankInfo, tU),
        BU = function() {
          var UU;
          return (0, Ye.c)(Zj._, (null !== (UU = (0, Ge.f)()) && void 0 !== UU ? UU : Ie.j).settingsLine)
        }(),
        ZU = (0, he.b)(null !== EU && void 0 !== EU ? EU : tU, "superRankEnds:settingsLine"),
        rU = HU.id !== He.w.id || (0, te.Bc)(WU.superRankInfo),
        YU = rU && !oU && (0, te.Bc)(WU.superRankInfo) ? WU.superRankInfo : null,
        GU = zU ? FU("general:timeLeft", {
          time: zU
        }) : !(rU && qU) && fU,
        [hU, VU] = (0, nU.useState)(!1),
        yU = (0, nU.useRef)(null);
      (0, we.e)(yU, eU);
      const iU = (0, We.d)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        gU = WU !== pj.NULL_USER_CONTEXT && !WU.isLoggedIn() && 0 !== (null === iU || void 0 === iU ? void 0 : iU.length),
        [QU, CU] = (0, nU.useState)([]),
        [mU, kU] = (0, nU.useState)(!1),
        sU = WU.playerHasRank("youtuber"),
        bU = (0, nU.useCallback)((() => fe.e.getPlayerProfile(WU, {
          lowerCaseName: WU.getPlayerName().toLowerCase()
        }).then((UU => {
          CU(UU.socialLinks)
        })).catch((UU => {
          console.error("Failed to refresh social links", UU)
        }))), [WU]);
      (0, nU.useEffect)((() => {
        const UU = setInterval(AU, 1e3);
        return () => {
          clearInterval(UU)
        }
      }), [AU]), (0, nU.useEffect)((() => {
        if (!sU || aU) return;
        let UU = !1;
        return kU(!0), CU([]), fe.e.getPlayerProfile(WU, {
          lowerCaseName: WU.getPlayerName().toLowerCase()
        }).then((jU => {
          UU || CU(jU.socialLinks)
        })).catch((UU => {
          console.error("Failed to load social links", UU)
        })).finally((() => {
          UU || kU(!1)
        })), () => {
          UU = !0
        }
      }), [sU, aU, WU]);
      const MU = (0, pe.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [FU("homePage:discordNamePopupTitle"), (0, pe.jsxs)(le.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, Je.d)({
            name: WU.getPlayerName()
          }),
          onClick: eU ? void 0 : () => {
            JU.d.close()
          },
          children: [(0, pe.jsx)(Ue.c, {
            name: "arrow-up-right-from-square"
          }), " ", FU(eU ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, pe.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [eU && (0, pe.jsx)(Fn.c, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: FU("settingsMenu:accountSettingsInGameWarning")
        }), eU && (0, pe.jsx)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: MU
        }), (0, pe.jsxs)("div", {
          ref: yU,
          className: en()("AccountSettingsLockable", {
            AccountSettingsLocked: eU
          }),
          "data-pad-ignore": eU || void 0,
          children: [(0, pe.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [!eU && MU, (0, pe.jsx)(ze.d, {})]
          }), (0, pe.jsx)(ne.e, {
            label: (() => {
              if ((0, Se.k)(KU)) {
                const UU = (0, wU.t)(pU.code, "general:timeLeft"),
                  jU = (0, te.$)(UU, Date.now(), KU + Se.i);
                return `${FU("settingsMenu:hideSocialLocation")} (${FU("general:timeLeft",{time:jU})})`
              }
              return FU("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const UU = !(0, Se.k)(KU);
              (0, IU.reportAnalyticsClick)({
                id: "social.hide_location",
                value: UU ? "on" : "off"
              }), VU(!0), fe.e.setHideSocialLocation(WU, UU).then((() => {
                lU.e.set({
                  hideSocialLocationFrom: UU ? Date.now() : null
                })
              })).finally((() => {
                VU(!1)
              }))
            },
            checked: (0, Se.k)(KU),
            disabled: hU
          }), sU && (0, pe.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, pe.jsx)("div", {
              className: "AccountSettingsLabel",
              children: FU("settingsMenu:socialLinks")
            }), mU && (0, pe.jsx)(je.e, {}), !mU && (0, pe.jsx)(On.b, {
              socialLinks: QU,
              editable: !0,
              userContext: WU,
              onLinksUpdated: bU
            })]
          }), (0, pe.jsxs)("div", {
            className: "SettingBox",
            children: [(0, pe.jsx)("div", {
              className: "AccountSettingsLabel",
              children: FU(gU ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, pe.jsx)(ae.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, qe.d)(WU) && (0, pe.jsxs)(pe.Fragment, {
              children: [(0, pe.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, pe.jsx)(qe.b, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, pe.jsx)(gn, {})]
          }), null !== YU && (0, pe.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, pe.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, pe.jsx)(De.c, {
                tierId: YU.tier
              })
            }), (0, pe.jsx)(ge, {})]
          }), !oU && qU && (0, pe.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, pe.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, pe.jsx)(De.c, {
                tierId: HU.id
              })
            }), null !== EU && (0, pe.jsx)(Le.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: EU,
              timeLeft: BU ? ZU : void 0
            }), (0, pe.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, pe.jsxs)(dj.o, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Qe.s)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, pe.jsx)(De.f, {}), FU(null !== EU ? "store:upgradeToHyperRank" : LU.getKey)]
              }), null !== EU && (0, pe.jsx)(re, {
                className: "AccountSettingsHyperRankProlong"
              }), XU]
            }), (0, pe.jsx)(Nn.b, {
              ...uU
            })]
          }), oU && (0, pe.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, pe.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, pe.jsx)(De.c, {
                tierId: HU.id
              }), GU && (0, pe.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", GU, ")"]
              })]
            }), rU && (0, pe.jsx)(ge, {}), qU && RU && (0, pe.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, te.Bc)(WU.superRankInfo) && (0, pe.jsx)(nn, {
                subscribable: HU.id === He.h.id,
                days: DU.product.days,
                price: DU.price,
                buying: SU,
                onBuyDays: () => {
                  NU(DU.id, "accountSettings")
                }
              }), XU]
            }), cU && (0, pe.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: FU(cU)
            }), (0, pe.jsx)(Nn.b, {
              ...uU
            })]
          }), (0, pe.jsx)(tn, {}), (0, pe.jsx)(cn, {}), (0, pe.jsx)(Tn, {}), TU.featureFlags.useSocialFeatures && (0, pe.jsx)(bn, {})]
        })]
      })
    }));
    var xn = eU(39255),
      vn = eU(5339),
      Pn = eU(39262),
      dn = eU(2742),
      UF = eU(13101),
      jF = eU(39270);

    function eF() {
      const {
        t: UU
      } = (0, wU.P)();
      return (0, dn.j)("localPlayerAlive") ? (0, pe.jsx)(UF.e, {
        icon: "camera-alt",
        title: UU("screenshotMode:title"),
        sub: UU("screenshotMode:entrySub"),
        onClick: jF.e
      }) : null
    }
    var nF = eU(39276),
      FF = eU(6887),
      OF = eU(4599);

    function pF() {
      const {
        state: UU
      } = (0, FF.t)();
      return (0, OF.h)() && (0, FF.h)(UU) ? (0, pe.jsxs)("div", {
        className: "SettingBox SettingsGamePicks",
        children: [(0, pe.jsx)("span", {
          className: "SliderText",
          children: "Your game picks"
        }), (0, pe.jsx)(dj.f, {
          onClick: () => {
            var UU, jU;
            JU.d.close();
            (null !== (UU = null === (jU = (0, OF.n)()) || void 0 === jU ? void 0 : jU.changePicks) && void 0 !== UU ? UU : FF.i)()
          },
          children: "Change"
        })]
      }) : null
    }
    const KF = [.8, .9, 1, 1.1, 1.25];

    function TF(UU, jU) {
      if (null !== UU && "site" !== UU) return jU("disableChat" === UU ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const wF = (0, nU.memo)((function(UU) {
      let {
        inGame: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, wU.P)(), {
        clientEscMenuOptions: FU,
        showDebugOverlay: OU,
        isTouchScreen: pU
      } = (0, lU.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), qU = (0, KU.h)("hideCoordinates"), uU = (0, Pn.f)();
      let AU = "settingsMenu:showCoordinates",
        JU = "settingsMenu:showChunkCoordinates";

      function WU(UU) {
        const jU = new Intl.DisplayNames([UU], {
          type: "language"
        }).of(UU);
        return jU.charAt(0).toUpperCase() + jU.slice(1)
      }
      return qU && (AU = "settingsMenu:showCoordinatesHidden", JU = "settingsMenu:showChunkCoordinatesHidden"), (0, pe.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, pe.jsx)(pF, {}), jU && TU.featureFlags.canUseInviteLinks && (0, pe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, pe.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: eU("settingsMenu:inviteLink")
          }), (0, pe.jsx)(xn.d, {})]
        }), (0, pe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, pe.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: eU("settingsMenu:language")
          }), (0, pe.jsx)(vn.e, {
            options: Object.entries(wU.p).map((UU => {
              let [jU, eU] = UU;
              return {
                label: (0, pe.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, pe.jsx)("img", {
                    src: eU.flagImg,
                    alt: "flag"
                  }), (0, pe.jsxs)("span", {
                    children: [WU(jU), " ", (0, pe.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", jU, ")"]
                    })]
                  })]
                }),
                value: jU
              }
            })),
            value: nU.code,
            onChange: UU => {
              tj.h.get().setCurrentLanguage(UU.value)
            }
          })]
        }), (0, pe.jsx)(ne.g, {
          label: eU("settingsMenu:uiSize"),
          options: KF.map((UU => ({
            value: String(UU),
            label: `${Math.round(100*UU)}%`
          }))),
          value: String(FU.uiSize),
          onChange: UU => {
            lU.e.setClientEscMenuOptions({
              uiSize: Number(UU)
            })
          },
          circleInfoText: eU("settingsMenu:uiSizeInfo")
        }), jU && pU && (0, nF.e)() && (0, pe.jsx)(eF, {}), !(0, TU.isMobileApp)() && (0, Lj.k)() && TU.featureFlags.useForceRotateForceFullscreenOverlay && (0, pe.jsx)(ne.e, {
          label: eU("settingsMenu:disableFullscreenMode"),
          checked: FU.disableFullscreen,
          onClick: UU => {
            lU.e.setClientEscMenuOptions({
              disableFullscreen: UU
            })
          }
        }), (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, pe.jsx)(ne.e, {
            label: eU(AU),
            checked: FU.showCoordinates,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                showCoordinates: UU
              })
            },
            disabled: qU
          }), (0, pe.jsx)(ne.e, {
            label: eU(JU),
            checked: FU.showChunkCoordinates,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                showChunkCoordinates: UU
              })
            },
            disabled: qU
          }), (0, pe.jsx)(ne.e, {
            label: eU("settingsMenu:showFps"),
            checked: FU.showFPS,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                showFPS: UU
              })
            }
          }), "site" !== uU && (0, pe.jsx)(ne.e, {
            label: eU("settingsMenu:showChat"),
            checked: null === uU && FU.showChat,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                showChat: UU
              })
            },
            disabled: null !== uU,
            note: TF(uU, eU)
          }), (0, pe.jsx)(ne.e, {
            label: eU("settingsMenu:showDebugOverlay"),
            checked: OU,
            onClick: UU => {
              lU.e.set({
                showDebugOverlay: UU
              })
            }
          }), (0, pe.jsx)(ne.e, {
            label: eU("settingsMenu:showNewItemIndicator"),
            checked: FU.showNewItemIndicator,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                showNewItemIndicator: UU
              })
            }
          }), (0, pe.jsx)(ne.e, {
            label: eU("settingsMenu:showTeamSymbols"),
            checked: FU.showTeamSymbols,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                showTeamSymbols: UU
              })
            },
            circleInfoText: eU("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, pe.jsx)(ne.e, {
          label: eU("settingsMenu:legacyNavigationBar"),
          checked: FU.legacyNavigationBar,
          onClick: UU => {
            lU.e.setClientEscMenuOptions({
              legacyNavigationBar: UU
            })
          },
          circleInfoText: eU("settingsMenu:legacyNavigationBarInfo")
        })]
      })
    }));

    function qF(UU) {
      return `${Math.round(100*UU)}%`
    }
    const uF = (0, nU.memo)((function() {
      const {
        t: UU
      } = (0, wU.P)(), {
        soundVolume: jU,
        musicVolume: eU,
        clientEscMenuOptions: nU
      } = (0, lU.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, pe.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, pe.jsx)(ne.i, {
            name: UU("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: eU,
            onChange: UU => {
              lU.e.set({
                musicVolume: Math.round(100 * UU) / 100
              })
            },
            format: qF
          }), (0, pe.jsx)(ne.i, {
            name: UU("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: jU,
            onChange: UU => {
              lU.e.set({
                soundVolume: Math.round(100 * UU) / 100
              })
            },
            format: qF
          })]
        }), (0, pe.jsx)(ne.e, {
          label: UU("settingsMenu:showSoundDirections"),
          checked: nU.showSoundDirections,
          onClick: UU => {
            lU.e.setClientEscMenuOptions({
              showSoundDirections: UU
            })
          },
          circleInfoText: UU("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var AF = eU(1140),
      lF = eU(3286),
      JF = eU(3278);
    const WF = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function aF() {
      const {
        t: UU
      } = (0, wU.P)(), jU = (0, Yn.d)(), {
        mobilePushNotificationsCanAsk: eU
      } = (0, lU.p)(["mobilePushNotificationsCanAsk"]), [FU, OU] = (0, nU.useState)(null), [pU, KU] = (0, nU.useState)(!1), [TU, qU] = (0, nU.useState)(null), [uU, AU] = (0, nU.useState)(!1), JU = (0, nU.useCallback)((() => {
        (0, lF.e)().then((UU => {
          jU.current && (OU(UU), KU(!1))
        })).catch((UU => {
          console.error("Failed to load push notification targets:", UU), jU.current && KU(!0)
        }))
      }), [jU]), WU = (0, nU.useCallback)((() => {
        (0, JF.f)().then((UU => {
          jU.current && qU((() => UU))
        }))
      }), [jU]);
      (0, nU.useEffect)((() => {
        JU()
      }), [JU]), (0, nU.useEffect)((() => {
        WU()
      }), [WU, eU]), (0, aU.f)(lF.k, JU);
      const zU = null === FU ? [] : Object.keys(WF).filter((UU => FU[UU] > 0));
      return (0, pe.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, pe.jsx)("div", {
          className: "SliderText",
          children: UU("notificationSettings:pushNotifications")
        }), null === FU && pU && (0, pe.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: UU("notificationSettings:pushTargetsLoadFailed")
        }), null !== FU && 0 === zU.length && (0, pe.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: UU("notificationSettings:pushTargetsNone")
        }), zU.length > 0 && (0, pe.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: zU.map((jU => {
            var eU;
            return (0, pe.jsx)("li", {
              children: UU(WF[jU], {
                count: null !== (eU = null === FU || void 0 === FU ? void 0 : FU[jU]) && void 0 !== eU ? eU : 0
              })
            }, jU)
          }))
        }), null !== TU && (0, pe.jsx)(dj.f, {
          className: "PushNotificationSettingsButton",
          loading: uU,
          onClick: () => {
            AU(!0), TU().catch((UU => {
              console.error("Failed to turn on push notifications:", UU)
            })).finally((() => {
              jU.current && (AU(!1), WU())
            }))
          },
          children: UU("notificationSettings:pushTurnOn")
        })]
      })
    }
    var zF = eU(4624),
      fF = eU(3250),
      tF = eU(2246);
    async function HF() {
      return "dailyDropReminderAsked_" + (await pj.userContextManager.getCurrentUserContext()).whamm
    }

    function DF(UU) {
      return async function(UU) {
        if (UU.remindersOn || (0, lU.h)(lU.e.get("gameState"))) return null;
        const jU = await HF();
        if (null !== SU.g.getItem(jU)) return null;
        const [eU, nU] = await Promise.all([(0, JF.f)().catch((UU => (console.error("Couldn't tell whether this device can take push notifications:", UU), null))), RF()]);
        if (null === eU && !nU) return null;
        if (null !== eU && ((0, fF.d)() || (0, JF.i)())) return null;
        return {
          askedKey: jU,
          requester: eU
        }
      }(UU).catch((UU => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", UU), null)))
    }

    function RF() {
      return (0, lF.e)().then((UU => UU.app + UU.browser + UU.msnPlay > 0), (UU => (console.error("Couldn't tell where push notifications reach this account:", UU), !0)))
    }
    async function LF(UU) {
      const jU = (0, zF.t)({
          remindersOn: !0
        }),
        eU = null === UU ? Promise.resolve() : UU(),
        [nU, FU] = await Promise.allSettled([jU, eU]);
      "rejected" === nU.status && console.error("Failed to turn on Lucky Skin Block reminders:", nU.reason), "rejected" === FU.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", FU.reason), "rejected" !== nU.status && "rejected" !== FU.status || tF.h.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const SF = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      cF = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function NF(UU) {
      let {
        setting: jU,
        value: eU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)(), OU = (0, Yn.d)(), [pU, KU] = (0, nU.useState)(null), [TU, qU] = (0, nU.useState)(!1), [uU, AU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        "remindersOn" === jU && (0, JF.f)().then((UU => {
          OU.current && AU((() => UU))
        }), (UU => {
          console.error("Couldn't tell whether this device can take push notifications:", UU)
        }))
      }), [jU, OU]), (0, pe.jsx)(ne.e, {
        className: en()({
          DailyDropSettingFailed: TU
        }),
        label: FU(cF[jU].label),
        checked: null !== pU && void 0 !== pU ? pU : eU,
        note: TU ? FU("dailyDrop:settingFailed") : void 0,
        onClick: UU => {
          null === pU && (KU(UU), qU(!1), UU && null !== uU && uU().catch((UU => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", UU)
          })), (0, zF.s)("daily_drop.setting", `${cF[jU].reportAs}_${UU?"on":"off"}`), "remindersOn" === jU && HF().then((UU => {
            SU.g.setItem(UU, !0)
          }), (UU => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", UU)
          })), (0, zF.t)("hidden" === jU ? {
            hidden: UU
          } : {
            remindersOn: UU
          }).catch((UU => {
            console.error(`Failed to save the Lucky Skin Block's ${jU} setting:`, UU), OU.current && qU(!0)
          })).finally((() => {
            OU.current && KU(null)
          })))
        }
      })
    }
    const XF = (0, nU.memo)((function() {
      const {
        t: UU
      } = (0, wU.P)(), {
        clientEscMenuOptions: jU
      } = (0, lU.p)(["clientEscMenuOptions"]), {
        userContext: eU
      } = (0, OU.b)(), nU = eU.dailyDrop;
      return (0, pe.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [TU.featureFlags.useSocialFeatures && (0, pe.jsx)(ne.g, {
          label: UU("notificationSettings:friendRequests"),
          options: AF.e.map((jU => ({
            value: jU,
            label: UU(SF[jU].label)
          }))),
          value: jU.friendRequestNotifications,
          onChange: UU => {
            lU.e.setClientEscMenuOptions({
              friendRequestNotifications: UU
            })
          },
          circleInfoText: (0, pe.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: AF.e.map((jU => (0, pe.jsxs)("div", {
              children: [(0, pe.jsx)("b", {
                children: UU(SF[jU].label)
              }), ": ", UU(SF[jU].info)]
            }, jU)))
          })
        }), TU.featureFlags.useSocialFeatures && (0, pe.jsx)(ne.e, {
          label: UU("settingsMenu:showFriendOnlineToasts"),
          checked: jU.showFriendOnlineToasts,
          onClick: UU => {
            lU.e.setClientEscMenuOptions({
              showFriendOnlineToasts: UU
            })
          }
        }), null !== nU && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)(NF, {
            setting: "remindersOn",
            value: nU.remindersOn
          }), (0, pe.jsx)(NF, {
            setting: "hidden",
            value: nU.hidden
          })]
        }), (0, pe.jsx)(aF, {})]
      })
    }));
    var oF = eU(938),
      EF = eU(1032),
      BF = eU(1093),
      ZF = eU(5877),
      rF = eU(5874),
      YF = eU(22),
      IF = eU(1171),
      GF = eU(1187),
      hF = eU(1173);

    function VF() {
      const {
        t: UU
      } = (0, wU.P)(), {
        clientEscMenuOptions: jU
      } = (0, lU.p)(["clientEscMenuOptions"]), eU = (0, hF.o)(IF.m), FU = (0, nU.useRef)({
        landscape: !1,
        portrait: !1
      });
      FU.current.landscape ||= (0, GF.e)(), FU.current.portrait ||= (0, GF.i)();
      const OU = function(UU, jU, eU) {
        return UU ? jU ? ["portrait", "landscape"] : ["portrait"] : eU ? ["landscape", "portrait"] : ["landscape"]
      }(eU, FU.current.landscape, FU.current.portrait);
      return (0, pe.jsx)(pe.Fragment, {
        children: OU.map((eU => {
          const nU = function(UU) {
              return "portrait" === UU ? "cameraFOVPortrait" : "cameraFOV"
            }(eU),
            FU = "portrait" === eU || OU.length > 1,
            pU = UU("portrait" === eU ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, pe.jsx)(ne.i, {
            name: FU ? `${UU("settingsMenu:fieldOfView")} (${pU})` : UU("settingsMenu:fieldOfView"),
            min: IF.h,
            max: IF.g,
            step: 1,
            initValue: jU[nU],
            onChange: UU => {
              lU.e.setClientEscMenuOptions("cameraFOVPortrait" === nU ? {
                cameraFOVPortrait: UU
              } : {
                cameraFOV: UU
              })
            }
          }, eU)
        }))
      })
    }
    var yF = eU(39282);
    var iF = eU(7089),
      gF = eU(39287);

    function QF() {
      var UU;
      const {
        t: jU
      } = (0, wU.P)(), {
        clientEscMenuOptions: eU
      } = (0, lU.p)(["clientEscMenuOptions"]), [FU, OU] = (0, nU.useState)(!1), [pU, KU] = (0, nU.useState)(!1), TU = () => {
        OU((0, gF.m)()), KU((0, iF.f)("pixelScale"))
      };
      (0, nU.useEffect)((() => (TU(), (0, gF.s)(TU))), []), (0, aU.f)("appManagerUpdated|clientEscMenuOptions", TU);
      const qU = eU.pixelSmoothing && (pU || FU) ? (0, pe.jsx)(CF, {
        on: !pU
      }) : null;
      return (0, pe.jsx)(ne.i, {
        name: jU("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (UU = eU.pixelScale) && void 0 !== UU ? UU : 1,
        onChange: UU => {
          const jU = UU !== lU.e.get("clientEscMenuOptions").pixelScale || (0, gF.l)();
          jU && (0, iF.g)("pixelScale"), lU.e.setClientEscMenuOptions({
            pixelScale: UU
          }), jU && (0, gF.c)()
        },
        circleInfoText: jU("settingsMenu:pixelScaleInfo"),
        note: FU ? jU("settingsMenu:pixelScaleLowered") : void 0,
        format: UU => `${UU}x`,
        labelAction: qU
      })
    }

    function CF(UU) {
      let {
        on: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)();
      return (0, pe.jsx)(dj.Z, {
        ariaLabel: eU("settingsMenu:pixelScaleAutoLabel"),
        active: jU,
        pressed: jU,
        onClick: () => {
          jU ? (0, iF.g)("pixelScale") : ((0, iF.d)("pixelScale"), lU.e.setClientEscMenuOptions({
            pixelScale: (0, TU.getDeviceDefaultPixelScale)()
          })), (0, gF.c)()
        },
        children: eU("settingsMenu:pixelScaleAuto")
      })
    }
    var mF = eU(39300),
      kF = eU(39306),
      sF = eU(39315);

    function bF(UU) {
      var jU, FU, OU;
      let {
        minChunkAddDist: pU,
        getValue: qU,
        onChange: uU,
        setApplySettingsCallback: AU
      } = UU;
      const {
        t: JU
      } = (0, wU.P)(), {
        clientEscMenuOptions: WU
      } = (0, lU.p)(["clientEscMenuOptions", "showDistantNametags"]), [, tU] = (0, nU.useReducer)((UU => UU + 1), 0);
      (0, aU.f)("updatedChunkLoadDist", tU);
      const DU = (0, nU.useRef)(WU.antiAliasing),
        RU = (0, nU.useRef)(WU.useWebGpu),
        [LU, cU] = (0, nU.useState)(null),
        [NU, XU] = (0, nU.useState)(!1),
        [oU, EU] = (0, nU.useState)((() => (0, rF.d)(TU.featureFlags.settings.canUseShaderPacks))),
        [rU] = (0, nU.useState)((() => lU.e.isWebGpuDefaultOff())),
        [YU] = (0, nU.useState)(EF.k),
        [IU] = (0, nU.useState)(BF.p),
        [GU] = (0, nU.useState)((() => !0 === SU.g.getItem(zU.wc)));
      (0, nU.useEffect)((() => {
        let UU = !1;
        return (0, TU.hasUsableWebGpuAdapter)().then((async jU => {
          const eU = !jU && await (0, sF.f)();
          UU || (cU(jU || eU), XU(eU))
        })), (0, rF.l)(TU.featureFlags.settings.canUseShaderPacks) && (0, ZF.e)().then((async jU => {
          const nU = null !== jU && await async function(UU) {
            const [{
              isShaderPackActive: jU
            }, {
              loadPageShaderPackCompiler: nU
            }] = await Promise.all([eU.e(204).then((() => eU(10423))), Promise.all([eU.e(110), eU.e(197)]).then((() => eU(10387)))]);
            return jU(UU, await nU())
          }(jU);
          UU || EU(nU)
        })), () => {
          UU = !0
        }
      }), []);
      const hU = (!(oU && !GU) || !NU) && LU,
        VU = function(UU, jU, eU, nU, FU, OU) {
          return OU ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, yF.e)(eU, nU) && !0 === jU ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== jU ? "settingsMenu:newWebGpu" : FU ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: UU && !1 !== jU,
            disabled: !0 !== jU
          }
        }(WU.useWebGpu, hU, oU, rU, YU, IU),
        yU = (0, KU.h)("lightingOverride"),
        iU = !(0, fU.I)(yU);
      let gU = "settingsMenu:enableLighting";
      iU && (gU = yU ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const QU = UU => {
          var jU, eU;
          const nU = null !== (jU = UU.antiAliasing) && void 0 !== jU ? jU : WU.antiAliasing,
            FU = null !== (eU = UU.useWebGpu) && void 0 !== eU ? eU : WU.useWebGpu,
            OU = nU !== DU.current || FU !== RU.current;
          AU(OU ? ne.l : null)
        },
        CU = (0, KU.h)("fogChunkDistanceOverride"),
        mU = (0, KU.h)("fogBlockDistanceOverride"),
        kU = !(0, fU.I)(CU) || !(0, fU.I)(mU),
        sU = kU ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [bU, MU] = (0, HU.e)(pU),
        [xU, vU] = (0, kF.c)(pU),
        PU = JU("settingsMenu:chunkLoadDistanceDeviceLimit"),
        dU = Math.min(null !== (jU = qU("chunkHorizAddDist")) && void 0 !== jU ? jU : pU[0], xU),
        [Uj] = (0, nU.useState)((() => BU("chunkHorizAddDist"))),
        [jj] = (0, nU.useState)((() => BU("chunkVertAddDist"))),
        ej = !kU && function(UU, jU) {
          return !0 === UU.showFog && UU.fogChunkDistance > jU
        }(WU, dU);
      return (0, pe.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, pe.jsx)(ne.i, {
            name: JU("settingsMenu:horizontalChunkLoadDistance"),
            min: pU[0],
            max: bU,
            selectableMax: xU,
            cappedNote: PU,
            cappedNoteOnPush: !0,
            formatLabel: ZU(xU, Uj, pU),
            step: 1,
            initValue: dU,
            onChange: UU => {
              !0 === qU("showFog") && UU < qU("fogChunkDistance") && uU("fogChunkDistance", UU), uU("chunkHorizAddDist", UU, Uj.toSave(UU, xU, pU)), YF.m.Au("updatedChunkLoadDist")
            },
            circleInfoText: JU("settingsMenu:chunkLoadDistanceInfo")
          }), (0, pe.jsx)(ne.i, {
            name: JU("settingsMenu:verticalChunkLoadDistance"),
            min: pU[1],
            max: MU,
            selectableMax: vU,
            cappedNote: PU,
            cappedNoteOnPush: !0,
            formatLabel: ZU(vU, jj, pU),
            step: 1,
            initValue: Math.min(null !== (FU = qU("chunkVertAddDist")) && void 0 !== FU ? FU : pU[1], vU),
            onChange: UU => {
              uU("chunkVertAddDist", UU, jj.toSave(UU, vU, pU)), YF.m.Au("updatedChunkLoadDist")
            },
            circleInfoText: JU("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, pe.jsx)(ne.e, {
            label: JU(sU),
            checked: WU.showFog,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                showFog: UU
              })
            },
            disabled: kU,
            className: en()({
              SettingBoxWarning: ej
            })
          }), (0, pe.jsx)(ne.i, {
            name: JU("settingsMenu:fogChunkDistance"),
            min: pU[0],
            max: oF.g.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (OU = WU.fogChunkDistance) && void 0 !== OU ? OU : pU[0],
            onChange: UU => {
              lU.e.setClientEscMenuOptions({
                fogChunkDistance: UU
              }), YF.m.Au("fogChunkDistanceChanged", UU)
            },
            circleInfoText: JU("settingsMenu:fogChunkDistanceInfo"),
            disabled: kU || !1 === qU("showFog"),
            className: en()({
              SettingBoxWarning: ej
            })
          }), ej && (0, pe.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: JU("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, pe.jsx)(VF, {}), (0, pe.jsx)(QF, {})]
        }), (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, pe.jsx)(ne.e, {
            label: JU("settingsMenu:chunkFadeIn"),
            checked: WU.chunkFadeIn,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                chunkFadeIn: UU
              })
            },
            circleInfoText: JU("settingsMenu:chunkFadeInInfo")
          }), Fe.devTools.supports("chunkBorders") && (0, pe.jsx)(ne.e, {
            label: JU("settingsMenu:showChunkBorders"),
            checked: WU.showChunkBorders,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                showChunkBorders: UU
              })
            },
            circleInfoText: JU("settingsMenu:showChunkBordersInfo")
          }), (0, pe.jsx)(ne.e, {
            label: JU(gU),
            checked: WU.enableLighting,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                enableLighting: UU
              })
            },
            disabled: iU
          }), (0, pe.jsx)(ne.e, {
            label: JU("settingsMenu:disableViewBobbing"),
            checked: WU.disableBobbing,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                disableBobbing: UU
              })
            },
            circleInfoText: JU("settingsMenu:disableViewBobbingInfo")
          }), (0, pe.jsx)(ne.e, {
            label: JU("settingsMenu:antiAliasing"),
            checked: WU.antiAliasing,
            onClick: UU => {
              QU({
                antiAliasing: UU
              }), (0, iF.g)("antiAliasing"), lU.e.setClientEscMenuOptions({
                antiAliasing: UU
              })
            },
            circleInfoText: JU("settingsMenu:antiAliasingInfo")
          }), (0, pe.jsx)(ne.e, {
            label: JU("settingsMenu:pixelSmoothing"),
            checked: WU.pixelSmoothing,
            onClick: UU => {
              lU.e.setClientEscMenuOptions({
                pixelSmoothing: UU
              })
            },
            circleInfoText: JU("settingsMenu:pixelSmoothingInfo")
          }), (0, pe.jsx)(ne.e, {
            label: JU("settingsMenu:distantNametags"),
            checked: (0, mF.e)(),
            onClick: UU => {
              lU.e.set({
                showDistantNametags: UU
              })
            },
            circleInfoText: JU("settingsMenu:distantNametagsInfo")
          }), (0, pe.jsx)(ne.e, {
            label: JU(VU.translationKey),
            checked: VU.checked,
            onClick: UU => {
              QU({
                useWebGpu: UU
              }), lU.e.setWebGpuSettingByToggle(UU)
            },
            circleInfoText: JU("settingsMenu:newWebGpuInfo"),
            disabled: VU.disabled
          })]
        })]
      })
    }
    var MF = eU(13071),
      xF = eU(39323),
      vF = eU(13089),
      PF = eU(13170),
      dF = eU(39330);
    const UO = {
        color: 16777215,
        name: "white"
      },
      jO = {
        color: 0,
        name: "black"
      },
      eO = [UO, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, jO],
      nO = [jO, UO];

    function FO(UU) {
      return `${UU} px`
    }

    function OO(UU) {
      return `${UU}%`
    }

    function pO(UU) {
      let {
        settings: jU,
        onChange: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)(), FU = (UU, nU) => {
        eU((0, dF.u)(jU, UU, nU))
      }, OU = function(UU, eU) {
        let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FO;
        const {
          min: OU,
          max: pU,
          step: KU
        } = dF.e[UU];
        return (0, pe.jsx)(ne.i, {
          name: eU,
          min: OU,
          max: pU,
          step: KU,
          initValue: jU[UU],
          format: nU,
          onChange: jU => {
            FU(UU, jU)
          }
        }, UU)
      }, pU = (UU, eU, OU) => (0, pe.jsx)(PF.b, {
        label: UU,
        value: (0, dF.n)(jU[eU]),
        swatches: OU.map((UU => {
          let {
            color: jU,
            name: eU
          } = UU;
          return {
            colour: (0, dF.n)(jU),
            label: nU(`crosshairSettings:color_${eU}`)
          }
        })),
        customLabel: nU("crosshairSettings:customColor"),
        onChange: UU => {
          const jU = (0, dF.s)(UU);
          null !== jU && FU(eU, jU)
        }
      }), KU = ["lines", "dot", "circle"].filter((UU => jU[UU])), TU = (UU, eU, nU) => (0, pe.jsx)(ne.e, {
        label: eU,
        checked: jU[UU],
        disabled: 1 === KU.length && KU[0] === UU,
        circleInfoText: nU,
        onClick: jU => {
          FU(UU, jU)
        }
      }, UU), qU = "shapes" === jU.style;
      return (0, pe.jsxs)(pe.Fragment, {
        children: [(0, pe.jsx)(ne.g, {
          label: nU("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: nU("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: nU("crosshairSettings:styleShapes")
          }],
          value: jU.style,
          onChange: UU => {
            FU("style", UU)
          }
        }), pU(nU("crosshairSettings:color"), "color", eO), OU("opacity", nU("crosshairSettings:opacity"), OO), !qU && OU("size", nU("crosshairSettings:size"), OO), qU && (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [TU("lines", nU("crosshairSettings:lines")), jU.lines && OU("lineLength", nU("crosshairSettings:lineLength")), jU.lines && OU("lineThickness", nU("crosshairSettings:lineThickness")), jU.lines && OU("gap", nU("crosshairSettings:gap")), jU.lines && TU("tStyle", nU("crosshairSettings:tStyle"))]
        }), qU && (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [TU("dot", nU("crosshairSettings:dot")), jU.dot && OU("dotSize", nU("crosshairSettings:dotSize"))]
        }), qU && (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [TU("circle", nU("crosshairSettings:circle")), jU.circle && OU("circleRadius", nU("crosshairSettings:circleRadius")), jU.circle && OU("circleThickness", nU("crosshairSettings:circleThickness"))]
        }), (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [OU("outline", nU("crosshairSettings:outline"), (UU => UU > 0 ? FO(UU) : nU("crosshairSettings:off"))), jU.outline > 0 && pU(nU("crosshairSettings:outlineColor"), "outlineColor", nO)]
        }), TU("growOnClick", nU("crosshairSettings:growOnClick")), qU && TU("forGuns", nU("crosshairSettings:forGuns"), nU("crosshairSettings:forGunsInfo"))]
      })
    }
    var KO = eU(1637),
      TO = eU(7536),
      wO = eU(7651),
      qO = eU(7693),
      uO = eU(7703);
    const AO = ["sky", "grass", "stone", "sand", "snow", "night"],
      lO = "4rem";

    function JO(UU) {
      return {
        backgroundImage: `url(${UU})`,
        backgroundSize: `${lO} ${lO}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function WO(UU) {
      return {
        ...(() => {
          switch (UU) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return JO(TO);
            case "stone":
              return JO(wO);
            case "sand":
              return JO(qO);
            case "snow":
              return JO(uO);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function aO(UU) {
      return Object.freeze({
        ...dF.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...UU
      })
    }
    const zO = [{
        id: "default",
        settings: dF.g
      }, {
        id: "cross",
        settings: aO({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: aO({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: aO({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: aO({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: aO({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: aO({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: aO({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      fO = ["growOnClick", "forGuns"];
    var tO = eU(39336);

    function HO(UU) {
      let {
        label: jU,
        selected: eU,
        onClick: nU,
        className: FU,
        style: OU,
        children: pU
      } = UU;
      return (0, pe.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": eU,
        title: jU,
        "aria-label": jU,
        "data-pad-focusable": !0,
        className: en()("CrosshairBackdropSwatch", FU, {
          Selected: eU
        }),
        style: OU,
        onClick: nU,
        children: pU
      })
    }

    function DO(UU) {
      let {
        backdrop: jU,
        onChange: eU,
        game: nU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)();
      return (0, pe.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": FU("crosshairSettings:background"),
        children: [nU && (0, pe.jsx)(HO, {
          label: FU("crosshairSettings:bg_game"),
          selected: nU.selected,
          onClick: nU.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, pe.jsx)(Ue.c, {
            name: "cube"
          })
        }), AO.map((UU => (0, pe.jsx)(HO, {
          label: FU(`crosshairSettings:bg_${UU}`),
          selected: !(null !== nU && void 0 !== nU && nU.selected) && UU === jU,
          style: WO(UU),
          onClick: () => {
            eU(UU)
          }
        }, UU)))]
      })
    }

    function RO(UU) {
      let {
        settings: jU,
        touch: eU,
        backdrop: nU,
        onChange: FU
      } = UU;
      const {
        t: OU
      } = (0, wU.P)(), pU = function(UU) {
        var jU;
        return null !== (jU = zO.find((jU => (0, dF.t)(jU.settings, UU, fO)))) && void 0 !== jU ? jU : null
      }(jU);
      return (0, pe.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": OU("crosshairSettings:presets"),
        children: zO.map((UU => {
          const KU = (null === pU || void 0 === pU ? void 0 : pU.id) === UU.id;
          return (0, pe.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": KU,
            "data-pad-focusable": !0,
            className: en()("CrosshairPreset", {
              Selected: KU
            }),
            onClick: () => {
              FU(function(UU, jU) {
                return {
                  ...jU.settings,
                  growOnClick: UU.growOnClick,
                  forGuns: UU.forGuns
                }
              }(jU, UU))
            },
            children: [(0, pe.jsx)("div", {
              className: "CrosshairPresetStage",
              style: WO(nU),
              children: (0, pe.jsx)(tO.e, {
                settings: UU.settings,
                touch: eU,
                inPreview: !0
              })
            }), (0, pe.jsx)("div", {
              className: "CrosshairPresetName",
              children: OU(`crosshairSettings:preset_${UU.id}`)
            })]
          }, UU.id)
        }))
      })
    }
    var LO = eU(2338);

    function SO(UU, jU) {
      const [eU, FU] = (0, nU.useState)(!1), OU = () => {
        FU(!1)
      }, [pU, KU] = (0, nU.useState)(!1), TU = (0, nU.useRef)({
        growOnClick: UU.growOnClick,
        forGuns: UU.forGuns
      });
      (0, nU.useEffect)((() => {
        const jU = TU.current;
        TU.current = {
          growOnClick: UU.growOnClick,
          forGuns: UU.forGuns
        }, (UU.growOnClick && !jU.growOnClick || UU.forGuns && !jU.forGuns) && KU(!0)
      }), [UU.growOnClick, UU.forGuns]), (0, nU.useEffect)((() => {
        if (!pU) return;
        const UU = setTimeout((() => {
          KU(!1)
        }), 600);
        return () => {
          clearTimeout(UU)
        }
      }), [pU]);
      const wU = eU || pU;
      return {
        view: {
          pressed: wU,
          spread: wU && UU.forGuns && !UU.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: UU => {
            !UU.target.closest(jU) && (0, LO.e)(UU.currentTarget, UU.pointerId) && FU(!0)
          },
          onPointerUp: OU,
          onPointerCancel: OU,
          onLostPointerCapture: OU
        }
      }
    }

    function cO(UU) {
      let {
        settings: jU,
        touch: eU,
        backdrop: nU,
        className: FU,
        children: OU,
        label: pU
      } = UU;
      const KU = SO(jU, ".CrosshairStageControls");
      return (0, pe.jsxs)(Fn.c, {
        level: 2,
        className: en()("CrosshairStage", FU),
        style: WO(nU),
        ...KU.handlers,
        children: [(0, pe.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": pU,
          children: (0, pe.jsx)(tO.e, {
            settings: jU,
            touch: eU,
            inPreview: !0,
            ...KU.view
          })
        }), OU]
      })
    }
    const NO = "crosshairFullScreen";

    function XO(UU) {
      let {
        settings: jU,
        touch: eU,
        backdrop: OU,
        onBackdrop: pU,
        inGame: KU,
        onChange: TU,
        onClose: qU
      } = UU;
      const {
        t: uU
      } = (0, wU.P)(), AU = (0, nU.useRef)(null);
      (0, KO.r)("popup", AU, qU),
      function(UU) {
        const jU = (0, nU.useRef)(UU);
        jU.current = UU, (0, nU.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [NO]: !0
          }, "");
          let UU = !1;
          const eU = () => {
            UU = !0, jU.current()
          };
          return window.addEventListener("popstate", eU), () => {
            var jU;
            window.removeEventListener("popstate", eU), !UU && null !== (jU = window.history.state) && void 0 !== jU && jU[NO] && window.history.back()
          }
        }), [])
      }(qU);
      const JU = (0, nU.useRef)(qU);
      JU.current = qU, (0, nU.useEffect)((() => {
        function UU(UU) {
          "Escape" === UU.key && (UU.stopPropagation(), JU.current())
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), []);
      const WU = SO(jU, ".CrosshairFullScreenPanel"),
        [aU, zU] = (0, nU.useState)(!0),
        fU = aU && KU;
      (0, nU.useEffect)((() => {
        if (fU) return lU.e.set({
          crosshairGameView: !0
        }), () => {
          lU.e.set({
            crosshairGameView: !1
          })
        }
      }), [fU]);
      const [tU, HU] = (0, nU.useState)(!0);
      return (0, FU.createPortal)((0, pe.jsxs)("div", {
        ref: AU,
        className: "CrosshairFullScreen",
        style: fU ? void 0 : WO(OU),
        ...WU.handlers,
        children: [(0, pe.jsx)(tO.e, {
          settings: jU,
          touch: eU,
          inEditor: !0,
          ...WU.view
        }), (0, pe.jsxs)(Fn.c, {
          level: 2,
          className: en()("CrosshairFullScreenPanel", {
            Collapsed: !tU
          }),
          children: [(0, pe.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, pe.jsx)(DO, {
              backdrop: OU,
              onChange: UU => {
                zU(!1), pU(UU)
              },
              game: KU ? {
                selected: fU,
                onSelect: () => {
                  zU(!0)
                }
              } : void 0
            }), (0, pe.jsx)(dj.Z, {
              className: "CrosshairPanelToggle",
              ariaLabel: uU(tU ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                HU(!tU)
              },
              children: (0, pe.jsx)(Ue.c, {
                name: tU ? "caret-up" : "pen"
              })
            }), (0, pe.jsx)(dj.f, {
              className: "CrosshairFullScreenDone",
              onClick: qU,
              padDefaultFocus: !0,
              children: uU("crosshairSettings:done")
            })]
          }), tU && (0, pe.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, pe.jsx)(RO, {
              settings: jU,
              touch: eU,
              backdrop: OU,
              onChange: TU
            }), (0, pe.jsx)(pO, {
              settings: jU,
              onChange: TU
            })]
          })]
        })]
      }), document.body)
    }
    var oO = eU(5520),
      EO = eU(39345);

    function BO(UU) {
      let {
        settings: jU,
        onChange: eU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)(), OU = (0, EO.h)(jU), [pU, KU] = (0, oO.h)(), [TU, qU] = (0, nU.useState)(!1), uU = (0, nU.useRef)(null), [AU, lU] = (0, oO.h)(), [JU, WU] = (0, nU.useState)(!1);
      return (0, pe.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, pe.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, pe.jsxs)(dj.Z, {
            className: en()("CrosshairCopy", {
              ActiveSecondaryButton: pU
            }),
            onClick: () => {
              (0, oO.d)(OU, {
                useShareSheet: !1,
                onOutcome: UU => {
                  qU("failed" === UU), "copied" === UU && KU()
                }
              })
            },
            children: [(0, pe.jsx)(Ue.c, {
              name: pU ? "check" : "copy"
            }), " ", FU(pU ? "general:copied" : "crosshairSettings:copy")]
          }), (0, pe.jsx)(ee.c, {
            className: "CrosshairPaste",
            domRef: uU,
            ariaLabel: FU("crosshairSettings:paste"),
            placeholderText: FU("crosshairSettings:paste"),
            onValueChange: UU => {
              const jU = (0, EO.g)(UU);
              WU(!jU && UU.trim().length >= EO.c), jU && (eU(jU), uU.current.value = "", lU())
            }
          })]
        }), TU && (0, pe.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: OU,
          "aria-label": FU("crosshairSettings:copy"),
          onFocus: UU => {
            UU.currentTarget.select()
          }
        }), (0, pe.jsxs)("div", {
          "aria-live": "polite",
          children: [JU && (0, pe.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: FU("crosshairSettings:pasteInvalid")
          }), AU && !JU && (0, pe.jsx)("div", {
            className: "CrosshairShareNote",
            children: FU("crosshairSettings:applied")
          })]
        })]
      })
    }
    var ZO = eU(39350);
    let rO = "sky";

    function YO() {
      const {
        t: UU
      } = (0, wU.P)(), {
        isTouchScreen: jU,
        gameState: eU,
        clientEscMenuOptions: FU
      } = (0, lU.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), OU = (0, ZO.l)(), [pU, KU] = (0, nU.useState)(rO), TU = UU => {
        rO = UU, KU(UU)
      }, [qU, uU] = (0, nU.useState)(!1);
      return (0, pe.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, pe.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, pe.jsx)(cO, {
            className: "CrosshairPreviewStage",
            settings: OU,
            touch: jU,
            backdrop: pU,
            label: UU("crosshairSettings:preview"),
            children: (0, pe.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, pe.jsx)(DO, {
                backdrop: pU,
                onChange: TU
              }), (0, pe.jsxs)(dj.Z, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  uU(!0)
                },
                children: [(0, pe.jsx)(Ue.c, {
                  name: "expand"
                }), " ", UU("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, pe.jsx)("div", {
          className: "SettingBox",
          children: (0, pe.jsx)(RO, {
            settings: OU,
            touch: jU,
            backdrop: pU,
            onChange: ZO.f
          })
        }), (0, pe.jsx)(BO, {
          settings: OU,
          onChange: ZO.f
        }), jU && (0, pe.jsx)(vF.b, {
          note: (0, xF.e)(jU, FU.touchActionButtons) ? UU("crosshairSettings:touchNote") : void 0
        }), (0, pe.jsx)(pO, {
          settings: OU,
          onChange: ZO.f
        }), qU && (0, pe.jsx)(XO, {
          settings: OU,
          touch: jU,
          backdrop: pU,
          onBackdrop: TU,
          inGame: "inGame" === eU,
          onChange: ZO.f,
          onClose: () => {
            uU(!1)
          }
        })]
      })
    }
    var IO = eU(13080),
      GO = eU(8207),
      hO = eU(39354),
      VO = eU(6778),
      yO = eU(2650),
      iO = eU(39361),
      gO = eU(13204),
      QO = eU(1143);
    const CO = (0, nU.memo)((function() {
      const {
        clientEscMenuOptions: UU
      } = (0, lU.p)(["clientEscMenuOptions"]), {
        recording: jU,
        clipping: eU,
        hasClipBuffer: FU
      } = (0, dn.j)("replayRecorder"), OU = (0, dn.h)("connectedGame", (UU => UU.replay)), pU = (0, VO.j)(), TU = !1 === (0, KU.h)("canRecordReplays"), wU = !(0, iO.g)();
      (0, nU.useEffect)((() => {
        qU.gameBridge.send("setRecorderPrefs", {
          clipping: UU.enableClipping,
          clipSeconds: UU.clipDurationSeconds
        })
      }), [UU.enableClipping, UU.clipDurationSeconds]);
      const uU = pU || OU,
        AU = !uU && !TU && !wU,
        WU = jU || AU,
        aU = AU,
        zU = aU && eU && !jU;

      function fU() {
        WU && qU.gameBridge.send("toggleRecording", null)
      }
      return (0, pe.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, pe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, pe.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: jU ? (0, pe.jsxs)(pe.Fragment, {
              children: [(0, pe.jsxs)(dj.T, {
                className: "ReplayViewerCategoryButton",
                onClick: fU,
                disabled: !WU,
                children: [(0, pe.jsx)("span", {
                  children: "Stop Recording"
                }), (0, pe.jsx)(yO.d, {
                  noaAction: "recordGame"
                })]
              }), (0, pe.jsx)(hO.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, pe.jsxs)(dj.f, {
              className: "ReplayViewerCategoryButton",
              onClick: fU,
              disabled: !WU,
              children: [(0, pe.jsx)("span", {
                children: "Start Recording"
              }), (0, pe.jsx)(yO.d, {
                noaAction: "recordGame"
              })]
            })
          }), wU && (0, pe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: gO.c.appCantSave.text
          }), TU && !wU && (0, pe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), uU && !jU && !wU && (0, pe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, pe.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, pe.jsx)(ne.e, {
            label: "Enable clipping",
            checked: UU.enableClipping,
            disabled: !aU,
            onClick: function(UU) {
              aU && lU.e.setClientEscMenuOptions({
                enableClipping: UU
              })
            },
            className: en()({
              SettingBoxDisabled: !aU
            })
          }), (0, pe.jsx)(ne.i, {
            name: "Clip duration (seconds)",
            min: QO.j,
            max: QO.g,
            step: QO.b,
            initValue: UU.clipDurationSeconds,
            onChange: function(UU) {
              lU.e.setClientEscMenuOptions({
                clipDurationSeconds: UU
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !aU || !UU.enableClipping
          })]
        }), (0, pe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, pe.jsxs)(dj.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              zU && qU.gameBridge.send("saveClip", null)
            },
            disabled: !zU,
            children: [(0, pe.jsx)("span", {
              children: "Record clip"
            }), (0, pe.jsx)(yO.d, {
              noaAction: "recordClip"
            })]
          }), UU.enableClipping && !FU && aU && !jU && (0, pe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), jU && (0, pe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, pe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, pe.jsxs)(dj.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, VO.g)(!0), JU.d.close()
            },
            disabled: pU,
            children: [(0, pe.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, pe.jsx)(yO.d, {
              noaAction: "replayViewerOpen"
            })]
          }), pU && (0, pe.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, pe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, pe.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, pe.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));
    var mO = eU(5158);
    const kO = {
      kind: "bug",
      categories: {
        bug: null,
        feedback: null
      },
      severities: {
        bug: "minor",
        feedback: null
      },
      text: "",
      game: ""
    };
    let sO = kO,
      bO = null,
      MO = 0;

    function xO() {
      var UU;
      const jU = pj.userContextManager.peekCurrentUserContextOwner();
      return null === jU ? null : null !== (UU = jU.signedInAccountId()) && void 0 !== UU ? UU : "guest"
    }

    function vO(UU, jU) {
      return UU.kind === jU.kind && UU.categories.bug === jU.categories.bug && UU.categories.feedback === jU.categories.feedback && UU.severities.bug === jU.severities.bug && UU.severities.feedback === jU.severities.feedback && UU.text === jU.text && UU.game === jU.game
    }

    function PO() {
      const UU = xO();
      return null !== UU && null !== bO && UU !== bO && Up(), {
        opened: sO,
        owner: null !== UU && void 0 !== UU ? UU : bO,
        confirmedSends: MO
      }
    }

    function dO(UU, jU) {
      sO = function(UU) {
        let {
          categories: jU,
          text: eU,
          game: nU
        } = UU;
        return null === jU.bug && null === jU.feedback && "" === eU && "" === nU
      }(UU) ? kO : UU, bO = null !== jU && void 0 !== jU ? jU : xO()
    }

    function Up() {
      sO = kO, bO = null
    }
    const jp = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      ep = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      np = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Fp = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Op = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      pp = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Kp = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      Tp = 1048576;

    function wp(UU) {
      return UU.contentTypes.some((UU => UU.startsWith("video/")))
    }

    function qp(UU) {
      return {
        min: String(UU.minTextLength),
        max: String(UU.maxFiles),
        size: String(Math.floor(UU.maxFileBytes / Tp))
      }
    }
    const Ap = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function lp(UU, jU) {
      return "attachmentTypeNotAllowed" !== UU || wp(jU) ? Ap[UU] : "feedback:fileTypeImages"
    }
    var Jp = eU(6202);
    const Wp = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function ap(UU) {
      var jU;
      const eU = null === (jU = /\.([a-z0-9]+)$/i.exec(UU.name)) || void 0 === jU ? void 0 : jU[1].toLowerCase(),
        nU = "" === UU.type && void 0 !== eU ? Wp[eU] : void 0;
      return void 0 === nU ? UU : new File([UU], UU.name, {
        type: nU,
        lastModified: UU.lastModified
      })
    }

    function zp(UU, jU) {
      return UU.contentTypes.some((UU => UU === jU))
    }

    function fp(UU) {
      let {
        files: jU,
        onChange: eU,
        limits: FU,
        disabled: OU
      } = UU;
      const {
        t: pU
      } = (0, wU.P)(), KU = (0, nU.useRef)(null), [TU, qU] = (0, nU.useState)(null), uU = qp(FU);
      return (0, pe.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, pe.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, pe.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [wp(FU) && pU("feedback:attachHintClips", uU), !wp(FU) && pU("feedback:attachHintImages", uU)]
          }), (0, pe.jsx)("input", {
            ref: KU,
            type: "file",
            accept: FU.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: UU => {
              var nU;
              const OU = Array.from(null !== (nU = UU.target.files) && void 0 !== nU ? nU : []);
              UU.target.value = "";
              const pU = function(UU, jU, eU) {
                const nU = [...UU];
                let FU = null;
                for (const OU of jU.map(ap)) {
                  let UU = null;
                  zp(eU, OU.type) ? 0 === OU.size ? UU = "invalid" : OU.size > eU.maxFileBytes ? UU = "attachmentTooLarge" : nU.length >= eU.maxFiles && (UU = "tooManyAttachments") : UU = "attachmentTypeNotAllowed", null === UU ? nU.push(OU) : FU ??= UU
                }
                return {
                  files: nU,
                  refusal: FU
                }
              }(jU, OU, FU);
              qU(pU.refusal), eU(pU.files)
            }
          }), (0, pe.jsx)(dj.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: OU || jU.length >= FU.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, Jp.e)(KU.current)
            },
            children: pU("feedback:attach")
          })]
        }), jU.length > 0 && (0, pe.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: jU.map(((UU, nU) => {
            return (0, pe.jsxs)(Fn.c, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, pe.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: UU.name
              }), (0, pe.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (FU = UU.size, FU >= Tp ? `${(FU/Tp).toFixed(1)} MB` : `${Math.max(1,Math.round(FU/1024))} KB`)
              }), (0, pe.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": pU("feedback:removeFile", {
                  name: UU.name
                }),
                onClick: () => {
                  qU(null), eU(jU.filter(((UU, jU) => jU !== nU)))
                },
                children: (0, pe.jsx)(Ue.c, {
                  name: "xmark"
                })
              })]
            }, `${nU}:${UU.name}`);
            var FU
          }))
        }), null !== TU && (0, pe.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: pU(lp(TU, FU), uU)
        })]
      })
    }

    function tp(UU, jU, eU) {
      return UU.attachmentsRefused && jU > 0 ? "feedback:sentWithoutAttachments" : UU.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Kp[eU]
    }

    function Hp(UU) {
      let {
        onSent: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), {
        gameState: FU
      } = (0, lU.p)(["gameState"]), OU = Cj(), [pU] = (0, nU.useState)(PO), {
        opened: KU
      } = pU, [qU, uU] = (0, nU.useState)(KU.kind), [AU, WU] = (0, nU.useState)(KU.categories), [aU, fU] = (0, nU.useState)(KU.severities), [tU, HU] = (0, nU.useState)(KU.text), [DU, RU] = (0, nU.useState)(KU.game), [LU, SU] = (0, nU.useState)([]), [cU, NU] = (0, nU.useState)(!1), [XU, oU] = (0, nU.useState)(null), [EU, BU] = (0, nU.useState)(0), ZU = (0, nU.useRef)(!0), rU = (0, nU.useRef)(!1), YU = (0, nU.useRef)(KU);
      YU.current = {
        kind: qU,
        categories: AU,
        severities: aU,
        text: tU,
        game: DU
      }, (0, nU.useEffect)((() => () => {
        ZU.current = !1, rU.current || function(UU, jU) {
          jU.confirmedSends !== MO && vO(UU, jU.opened) || dO(UU, jU.owner)
        }(YU.current, pU)
      }), [pU]);
      const IU = "bug" === qU,
        GU = AU[qU],
        hU = aU[qU],
        VU = tU.trim(),
        yU = VU.length >= OU.minTextLength,
        iU = null !== GU && yU && !cU,
        gU = "inGame" !== FU,
        QU = !(0, TU.isMobileApp)(),
        CU = qp(OU),
        mU = async () => {
          if (null === GU || !iU) return;
          NU(!0), oU(null);
          const UU = DU.trim(),
            eU = {
              kind: qU,
              category: GU,
              ...null === hU ? {} : {
                severity: hU
              },
              text: VU,
              files: LU,
              ...gU && "" !== UU ? {
                game: UU
              } : {}
            },
            nU = YU.current;
          let FU;
          rU.current = !0, dO(nU, pU.owner);
          try {
            FU = await Mj(eU)
          } catch (TU) {
            console.warn("The feedback form's report threw", TU), FU = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === FU.ok) return MO++, vO(sO, nU) && Up(), tF.h.showMessage({
            translationKey: tp(FU, LU.length, qU)
          }), void jU();
          if (!ZU.current) {
            const UU = "disabled" === FU.reason ? "feedback:disabled" : function(UU) {
              const jU = xO();
              return vO(sO, UU) && (null === jU || null === bO || jU === bO)
            }(nU) ? "feedback:failedKept" : "feedback:failed";
            return void tF.h.showMessage({
              translationKey: UU
            })
          }
          const KU = function(UU, jU) {
            switch (UU.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return lp(UU.refusal, jU);
              default:
                return "feedback:failed"
            }
          }(FU, OU);
          rU.current = !1, NU(!1), oU(KU)
        }, kU = IU ? bU.map((UU => ({
          value: UU,
          label: eU(ep[UU])
        }))) : MU.map((UU => ({
          value: UU,
          label: eU(np[UU])
        })));
      return (0, pe.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, pe.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: cU,
          children: (0, pe.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, pe.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, pe.jsx)(mO.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: eU("feedback:title"),
                options: sU.map((UU => ({
                  value: UU,
                  label: eU(jp[UU])
                }))),
                value: qU,
                onChange: uU
              })
            }), (0, pe.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, pe.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: eU("feedback:type")
              }), (0, pe.jsx)(vn.e, {
                options: kU,
                value: null !== GU && void 0 !== GU ? GU : "",
                placeholder: eU("feedback:chooseType"),
                disabled: cU,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: UU => {
                  if (IU && "social" === UU.value) return BU(EU + 1), void
                  function(UU) {
                    "inGame" === UU ? (JU.d.openPage(zU.q.LOBBY_LEADERBOARD), tF.h.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : TU.featureFlags.useSocialFeatures ? (JU.d.openPage(zU.q.SOCIAL), tF.h.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : tF.h.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(FU);
                  WU(IU ? {
                    ...AU,
                    bug: UU.value
                  } : {
                    ...AU,
                    feedback: UU.value
                  })
                }
              }, `${qU}-${EU}`)]
            }), (0, pe.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, pe.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: eU(Fp[qU])
              }), (0, pe.jsx)(mO.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: eU(Fp[qU]),
                options: vU.map((UU => ({
                  value: UU,
                  label: eU(Op[qU][UU])
                }))),
                value: hU,
                onChange: UU => {
                  fU({
                    ...aU,
                    [qU]: UU
                  })
                }
              })]
            }), gU && (0, pe.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, pe.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: eU("general:game")
              }), (0, pe.jsx)(ee.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: KU.game,
                placeholderText: eU("feedback:gamePlaceholder"),
                ariaLabel: eU("feedback:gamePlaceholder"),
                onValueChange: RU
              })]
            }), (0, pe.jsx)(ee.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: OU.maxTextLength,
              defaultValue: KU.text,
              placeholderText: eU(pp[qU]),
              ariaLabel: eU(pp[qU]),
              onValueChange: HU
            }), (0, pe.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, pe.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!yU && eU("feedback:tooShort", CU), yU && null === GU && eU("feedback:chooseTypeToSend")]
              }), (0, pe.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${tU.length} / ${OU.maxTextLength}`
              })]
            }), QU && (0, pe.jsx)(fp, {
              files: LU,
              onChange: SU,
              limits: OU,
              disabled: cU
            }), IU && (0, pe.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: eU("feedback:playerReportNote")
            })]
          })
        }), null !== XU && (0, pe.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: eU(XU, CU)
        }), (0, pe.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, pe.jsx)(dj.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              mU()
            },
            disabled: !iU,
            loading: cU,
            children: eU("feedback:send")
          })
        })]
      })
    }

    function Dp() {
      const [UU, jU] = (0, nU.useState)(0);
      return (0, nU.useEffect)((() => {
        ! function() {
          try {
            oj = Xj()
          } catch (UU) {
            oj = null, console.warn("The player report's viewport wasn't read", UU)
          }
        }()
      }), []), (0, pe.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, pe.jsx)(Hp, {
          onSent: () => {
            jU((UU => UU + 1))
          }
        }, UU)
      })
    }
    var Rp = eU(4228),
      Lp = eU(4219);

    function Sp() {
      JU.d.close()
    }

    function cp() {
      const [UU, jU] = (0, nU.useState)([]);
      return (0, nU.useEffect)((() => {
        let UU = !1;
        return (0, Rp.c)().then((eU => {
          UU || jU(eU)
        })).catch((UU => {
          console.warn("Failed to load the update logs", UU)
        })), () => {
          UU = !0
        }
      }), []), (0, pe.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, pe.jsx)("div", {
          className: "UpdateLogsContainer",
          children: UU.map(((UU, jU) => (0, pe.jsx)(Lp.c, {
            updateLog: UU,
            index: jU,
            close: Sp
          }, jU)))
        })
      })
    }

    function Np() {
      return Promise.all([eU.e(110), eU.e(196), eU.e(197), eU.e(142)]).then((() => eU(45055))).then((UU => ({
        default: UU.ShaderPackCategory
      })), (UU => (console.error("Failed to load the shader pack settings", UU), {
        default: Xp
      })))
    }

    function Xp() {
      const {
        t: UU
      } = (0, wU.P)();
      return (0, pe.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: UU("shaderPack:tabLoadFailed")
      })
    }
    const op = (0, nU.lazy)((() => eU.e(359).then((() => eU(45045))).then((UU => ({
        default: UU.BloxdInformation
      }))))),
      Ep = (0, nU.lazy)(Np);

    function Bp() {
      const UU = new Date,
        jU = 6 * (UU.getMonth() + UU.getDate()) % zU.D.length;
      return [...zU.D, ...zU.D].slice(jU, jU + 6)
    }

    function Zp() {
      const {
        t: UU
      } = (0, wU.P)(), [jU] = (0, nU.useState)(Bp);
      return (0, pe.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, pe.jsxs)("div", {
          className: "SettingBox",
          children: [(0, pe.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: UU("settingsMenu:unblockedDomainsDescription")
          }), (0, pe.jsx)("div", {
            className: "AlternativeDomainsList",
            children: jU.map((UU => (0, pe.jsxs)(dj.f, {
              onClick: () => {
                window.open(`https://${UU}`)
              },
              children: [(0, pe.jsx)(Ue.c, {
                name: "arrow-up-right-from-square"
              }), " ", UU]
            }, UU)))
          })]
        })
      })
    }
    const rp = (0, nU.memo)((function(UU) {
      let {
        tab: jU,
        inGame: eU,
        minChunkAddDist: FU,
        setApplySettingsCallback: OU
      } = UU;
      switch (jU) {
        case "account":
          return (0, pe.jsx)(Mn, {
            inGame: eU
          });
        case "general":
          return (0, pe.jsx)(wF, {
            inGame: eU
          });
        case "audio":
          return (0, pe.jsx)(uF, {});
        case "notifications":
          return (0, pe.jsx)(XF, {});
        case "graphics":
          return (0, pe.jsx)(bF, {
            minChunkAddDist: FU,
            getValue: oU,
            onChange: rU,
            setApplySettingsCallback: OU
          });
        case "texturePack":
          return (0, pe.jsx)(GO.e, {});
        case "XA":
          return (0, pe.jsx)(nU.Suspense, {
            fallback: (0, pe.jsx)(je.e, {}),
            children: (0, pe.jsx)(Ep, {
              setApplySettingsCallback: OU
            })
          });
        case "controls":
          return (0, pe.jsx)(MF.e, {});
        case "crosshair":
          return (0, pe.jsx)(YO, {});
        case "controller":
          return (0, pe.jsx)(IO.b, {});
        case "updateLog":
          return (0, pe.jsx)(cp, {});
        case "information":
          return (0, pe.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, pe.jsx)("div", {
              className: "SettingBox",
              children: (0, pe.jsx)(nU.Suspense, {
                fallback: null,
                children: (0, pe.jsx)(op, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, pe.jsx)(Zp, {});
        case "replayViewer":
          return (0, pe.jsx)(CO, {});
        case "developerTools":
          return (0, pe.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, pe.jsx)(Ke, {
              setApplySettingsCallback: OU
            })
          });
        case "feedback":
          return (0, pe.jsx)(Dp, {})
      }
    }));

    function Yp(UU) {
      return UU ? "general" : "account"
    }
    const Ip = new Map,
      Gp = [2, 2],
      hp = (0, nU.memo)((function(UU) {
        let {
          show: jU
        } = UU;
        const {
          gameState: eU,
          openSettingsCategory: FU
        } = (0, lU.p)(["gameState", "openSettingsCategory"]), {
          userContext: SU
        } = (0, OU.b)(), {
          t: cU
        } = (0, wU.P)(), NU = xj(), XU = (0, nU.useContext)(vj.f).tabs, [EU, BU] = (0, nU.useState)(null), ZU = (0, nU.useRef)(null), YU = (0, KU.h)("minChunkAddDist"), GU = "inGame" === eU, [VU, yU] = (0, nU.useState)({
          tab: Yp(GU),
          seq: 0
        }), iU = (0, nU.useRef)(0), [QU, CU] = (0, nU.useState)(null), sU = (0, nU.useRef)(QU);
        sU.current = QU;
        const [bU, MU] = (0, nU.useState)(!1), xU = (0, nU.useRef)(null), vU = (0, aU.i)(AU.h, (0, AU.d)()), PU = (UU, jU, eU) => {
          switch (UU) {
            case "replayViewer":
              return GU;
            case "developerTools":
              return (0, pU.e)(SU);
            case "texturePack":
              return TU.featureFlags.settings.canChangeTexturePack;
            case "XA":
              return TU.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return TU.featureFlags.useSocialFeatures || null !== SU.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== tU.siteUsed;
            case "controller":
              return TU.featureFlags.useControllerSupport && (vU || "controller" === jU);
            case "feedback":
              return eU;
            default:
              return !0
          }
        }, dU = VU.tab, Uj = Object.keys(RU.d).filter((UU => PU(UU, dU, NU || bU))), jj = Uj.includes(dU) ? dU : Yp(GU), [ej, nj] = (0, nU.useState)(!1);
        if (ej !== jU && (nj(jU), iU.current++, jU)) {
          const UU = lU.e.get("openSettingsCategory");
          xU.current = UU, MU(NU);
          const jU = (0, LU.m)() ? Ip.get(GU) : void 0,
            eU = null !== UU && void 0 !== UU ? UU : jU;
          yU({
            tab: void 0 !== eU && PU(eU, eU, NU) ? eU : Yp(GU),
            seq: VU.seq + 1
          }), CU(null)
        }(0, aU.f)("toggleFullCoordinateOverlay", (() => {
          const UU = oU("showCoordinates") && oU("showChunkCoordinates") && oU("showFPS");
          rU("showCoordinates", !UU), rU("showChunkCoordinates", !UU), rU("showFPS", !UU)
        }));
        const Fj = null !== EU && void 0 !== EU ? EU : XU;
        (0, nU.useEffect)((() => {
          if (jU && null !== Fj) return function(UU) {
            if (hU) return () => {};
            let jU = null,
              eU = null;
            const nU = () => {
                var UU;
                null !== eU && (clearTimeout(eU), eU = null), null === (UU = jU) || void 0 === UU || UU.disconnect(), jU = null
              },
              FU = () => {
                const jU = gU(UU);
                null !== jU && (hU = !0, nU(), (0, IU.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: kU(window.location.hostname, mU(jU))
                }))
              };
            return eU = setTimeout((() => {
              eU = null, FU(), hU || (jU = new MutationObserver(FU), jU.observe(UU, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), nU
          }(Fj)
        }), [jU, Fj]), (0, nU.useLayoutEffect)((() => {
          null !== ZU.current && (ZU.current.scrollTop = 0)
        }), [VU.seq]), (0, nU.useEffect)((() => {
          if ((0, fU.I)(YU)) return;
          const [UU, jU] = (0, uU.f)(), [eU, nU] = (0, HU.e)(YU), FU = (0, DU.d)(YU[0], UU, eU), OU = (0, DU.d)(YU[1], jU, nU);
          qU.gameBridge.send("setChunkAddDistance", {
            horizontal: FU,
            vertical: OU
          })
        }), [YU]);
        const Oj = (0, nU.useCallback)((UU => {
            CU((() => UU))
          }), []),
          pj = (0, nU.useRef)(!1),
          Kj = (0, nU.useCallback)((async () => {
            const UU = sU.current;
            if (null !== UU) {
              sU.current = null, CU(null), pj.current = !0;
              try {
                await UU()
              } finally {
                pj.current = !1
              }
            }
          }), []),
          Tj = (0, nU.useCallback)((async UU => {
            Ip.set(GU, UU);
            const jU = ++iU.current;
            UU !== jj && await Kj(), jU === iU.current && yU((jU => ({
              tab: UU,
              seq: jU.seq + 1
            })))
          }), [GU, jj, Kj]);
        return (0, nU.useEffect)((() => {
          if (null !== FU) {
            if (lU.e.set({
                openSettingsCategory: null
              }), xU.current === FU) return xU.current = null, void Ip.set(GU, FU);
            Tj(FU)
          }
        }), [FU, GU, Tj]), (0, nU.useEffect)((() => {
          if (!jU) return;
          const UU = JU.d.registerStepBack((() => !!pj.current || null !== sU.current && (Kj().then((() => {
            (0, WU.r)(JU.d.stack()) === zU.q.SETTINGS && JU.d.back()
          })), !0)));
          return () => {
            UU(), Kj()
          }
        }), [jU, Kj]), jU ? (0, pe.jsx)(Pj.g, {
          tabs: Uj.map((UU => ({
            value: UU,
            icon: RU.d[UU].icon,
            label: cU(RU.d[UU].displayName)
          }))),
          value: jj,
          ariaLabel: cU("general:settings"),
          swipeable: !0,
          tabsRef: BU,
          tallTabs: !0,
          onChange: UU => {
            Tj(UU)
          },
          children: (0, pe.jsx)("div", {
            ref: ZU,
            className: "SettingsMenu",
            children: (0, pe.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, pe.jsx)(rp, {
                tab: jj,
                inGame: GU,
                minChunkAddDist: null !== YU && void 0 !== YU ? YU : Gp,
                setApplySettingsCallback: Oj
              }, jj), null !== QU && (0, pe.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, pe.jsx)(dj.f, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    Kj()
                  },
                  children: cU("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var Vp = eU(4957);

    function yp() {
      const {
        userContext: UU
      } = (0, OU.b)(), [jU] = (0, nU.useState)(Vp.j);
      return (0, pe.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, pe.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, pe.jsx)("div", {
          className: en()("CharacterCustomisationLoadingFigure", {
            CharacterCustomisationLoadingJsCanvas: jU
          }),
          children: (0, pe.jsx)(Vp.d, {
            outfit: UU.getPlayerCosmetics()
          })
        })]
      })
    }
    var ip = eU(4990),
      gp = eU(3361),
      Qp = eU(5421);
    const Cp = (0, nU.lazy)((() => (0, ip.c)((UU => UU.loadCharacterCustomisationUI()), (UU => UU.CharacterCustomisationUI)))),
      mp = "openCustomisationTab";

    function kp() {
      const {
        t: UU
      } = (0, wU.P)(), {
        userContext: jU
      } = (0, OU.b)(), eU = (0, Pj.i)(), {
        pageTabs: FU
      } = (0, nU.useContext)(vj.f), pU = (0, pe.jsxs)(le.LinkPreserveSearch, {
        className: "CharCustomisationViewProfile",
        to: (0, Je.d)({
          name: jU.getPlayerName()
        }),
        onClick: () => {
          JU.d.close()
        },
        children: [(0, pe.jsx)(Ue.c, {
          name: "arrow-up-right-from-square"
        }), " ", UU("profileCard:viewProfile")]
      });
      return "sideways" !== eU || FU ? pU : (0, pe.jsx)(vj.e, {
        children: pU
      })
    }

    function sp(UU) {
      var jU, eU, FU;
      let {
        show: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)(), {
        userContext: TU
      } = (0, OU.b)(), qU = (0, me.usePurchasesAllowed)(), uU = (0, nU.useRef)(null);
      var AU, lU;
      TU !== pj.NULL_USER_CONTEXT && (null === (jU = uU.current) || void 0 === jU ? void 0 : jU.whamm) !== TU.whamm && (uU.current = {
        whamm: TU.whamm,
        mountKey: (null !== (AU = null === (lU = uU.current) || void 0 === lU ? void 0 : lU.mountKey) && void 0 !== AU ? AU : -1) + 1
      });
      const [JU, WU] = (0, nU.useState)("characters"), [fU, tU] = (0, nU.useState)({
        tab: "characters",
        seq: 0
      }), HU = UU => {
        tU((jU => ({
          tab: UU,
          seq: jU.seq + 1
        })))
      };
      (0, aU.f)(mp, HU);
      const DU = null !== (0, Qp.l)(),
        RU = TU.getOwnedCosmeticPacks(),
        LU = zU.$b.filter((UU => "pet" === UU || "aura" === UU || "hands" === UU || "walk" === UU ? DU || (0, gp.o)(UU).some((jU => jU !== `${UU}_none` && (0, gp.F)(UU, jU, RU))) : "cape" !== UU && "nameColour" !== UU || ((0, He.d)(TU.getPlayerRanks()) || qU || "cape" === UU && (0, gp.o)(UU).some((jU => !(0, gp.s)(UU, jU) && (0, gp.F)(UU, jU, RU)))))).join(),
        SU = (0, nU.useMemo)((() => LU.split(",")), [LU]);
      return pU ? (0, pe.jsx)(Pj.g, {
        tabs: SU.map((UU => ({
          value: UU,
          icon: zU.K[UU],
          label: KU(zU.O[UU])
        }))),
        value: JU,
        ariaLabel: KU("general:customize"),
        reselectable: !0,
        onChange: HU,
        children: (0, pe.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, pe.jsxs)("div", {
            className: "CharCustomisationMain",
            children: [(0, OF.h)() && (0, pe.jsx)(kp, {}), (0, pe.jsx)(nU.Suspense, {
              fallback: (0, pe.jsx)(yp, {}),
              children: (0, pe.jsx)(Cp, {
                sections: SU,
                jump: fU,
                onSectionShown: WU
              }, null !== (eU = null === (FU = uU.current) || void 0 === FU ? void 0 : FU.mountKey) && void 0 !== eU ? eU : 0)
            })]
          })
        })
      }) : null
    }
    var bp = eU(39368),
      Mp = eU(7146),
      xp = eU(6564),
      vp = eU(6657),
      Pp = eU(12952),
      dp = eU(39374),
      UK = eU(39390),
      jK = eU(2841),
      eK = eU(8109);

    function nK(UU) {
      let {
        item: jU,
        size: eU
      } = UU;
      const {
        image: nU,
        schematicId: FU,
        imageColour: OU
      } = jU;
      if (FU) return (0, pe.jsx)("div", {
        className: "ShopSchematic",
        style: eU && {
          width: `${eU.width}rem`,
          height: `${eU.height}rem`
        },
        children: (0, pe.jsx)(eK.d, {
          game: {
            schematicId: FU
          }
        })
      });
      var pU, KU, TU;
      if ((0, jK.e)(nU)) return eU ? (0, pe.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${eU.width}rem`,
          height: "0",
          minHeight: `${eU.height}rem`
        },
        children: (0, pe.jsx)(jK.c, {
          itemName: nU,
          amount: null !== (pU = jU.amount) && void 0 !== pU ? pU : 0,
          amountFontSize: eU.height / 4 + "rem",
          enchantmentTier: null === (KU = jU.enchant) || void 0 === KU ? void 0 : KU.tier
        })
      }) : (0, pe.jsx)(jK.c, {
        itemName: nU,
        amount: 0,
        enchantmentTier: null === (TU = jU.enchant) || void 0 === TU ? void 0 : TU.tier
      });
      const wU = nU.slice(-4);
      return ".jpg" === wU || ".png" === wU ? (0, pe.jsx)(FK, {
        image: nU,
        width: null === eU || void 0 === eU ? void 0 : eU.width
      }) : (0, pe.jsx)(Ue.c, {
        name: nU,
        className: "SelectedItemImage",
        style: {
          color: OU
        }
      })
    }

    function FK(UU) {
      let {
        image: jU,
        width: eU
      } = UU;
      const {
        gameNameWithVariation: nU
      } = (0, dn.j)("connectedGame"), FU = jU.endsWith(".jpg");
      return (0, pe.jsx)("img", {
        className: en()({
          ShopPixelImage: !FU
        }),
        style: void 0 === eU ? void 0 : {
          width: `${FU?1.6*eU:eU}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,te.Nb)(nU)}/${jU}`,
        alt: jU,
        draggable: !1
      })
    }
    var OK = eU(2941),
      pK = eU(39181),
      KK = eU(2648),
      TK = eU(39400),
      wK = eU(1600),
      qK = eU(2332),
      uK = eU(13061),
      AK = eU(4359),
      lK = eU(4364),
      JK = eU(39405);
    const WK = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function aK(UU) {
      for (const {
          threshold: jU,
          suffix: eU
        }
        of WK)
        if (UU >= jU) {
          const nU = UU / jU;
          return nU >= 100 ? `${Math.floor(nU)}${eU}` : nU >= 10 ? `${nU.toFixed(1).replace(/\.0$/,"")}${eU}` : `${nU.toFixed(2).replace(/\.?0+$/,"")}${eU}`
        } return String(UU)
    }
    const zK = {
        normal: "0.8em",
        big: "1em"
      },
      fK = (0, nU.memo)((function(UU) {
        let {
          item: jU,
          amount: eU = 0,
          size: nU = "normal",
          tier: FU = null
        } = UU;
        return (0, pe.jsx)("div", {
          className: en()("SmpSlot", `SmpSlot-${nU}`),
          children: jU && (0, pe.jsx)(jK.c, {
            itemName: jU,
            amount: eU > 1 ? eU : 0,
            amountFontSize: zK[nU],
            enchantmentTier: FU
          })
        })
      }));

    function tK(UU) {
      let {
        enchant: jU
      } = UU;
      const eU = jU ? (0, dp.i)(jU.enchantments) : [];
      return 0 === eU.length ? null : (0, pe.jsx)("small", {
        className: "SmpEnchantments",
        children: eU.map((UU => {
          let [eU, nU] = UU;
          return (0, pe.jsxs)("span", {
            children: [(0, pe.jsx)(KK.c, {
              text: [{
                icon: (0, dp.e)(eU, null === jU || void 0 === jU ? void 0 : jU.enchantmentData)
              }]
            }), (0, dp.h)(eU, nU)]
          }, eU)
        }))
      })
    }

    function HK(UU) {
      let {
        amount: jU,
        exact: eU = !1,
        className: nU
      } = UU;
      return (0, pe.jsxs)("span", {
        className: en()("SmpGold", nU),
        children: [(0, pe.jsx)("span", {
          className: "SmpCoin",
          children: (0, pe.jsx)(jK.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), eU ? jU.toLocaleString("en-US") : aK(jU)]
      })
    }

    function DK(UU) {
      let {
        className: jU,
        children: eU
      } = UU;
      return (0, pe.jsx)(Fn.c, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: jU,
        children: eU
      })
    }

    function RK(UU) {
      let {
        className: jU,
        children: eU,
        ...nU
      } = UU;
      return (0, pe.jsx)(Fn.c, {
        ...nU,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: jU,
        children: eU
      })
    }

    function LK(UU) {
      let {
        count: jU = 5,
        grid: eU = !1
      } = UU;
      return (0, pe.jsx)("div", {
        className: eU ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: jU
        }, ((UU, jU) => (0, pe.jsxs)(DK, {
          className: en()(eU ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, pe.jsx)("div", {
            className: en()("SmpSlot", eU ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, pe.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, pe.jsx)("b", {}), (0, pe.jsx)("small", {})]
          }), (0, pe.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, jU)))
      })
    }

    function SK(UU) {
      let {
        title: jU,
        children: eU
      } = UU;
      return (0, pe.jsxs)(Fn.c, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, pe.jsx)("b", {
          children: jU
        }), eU && (0, pe.jsx)("small", {
          children: eU
        })]
      })
    }

    function cK(UU) {
      let {
        entry: jU
      } = UU;
      return (0, pe.jsx)(SK, {
        title: (0, pe.jsx)(KK.c, {
          text: jU.item.customTitle
        }),
        children: (0, pe.jsx)(KK.c, {
          text: jU.item.description
        })
      })
    }

    function NK(UU) {
      return 0 === UU.options.length ? null : (0, pe.jsx)(mO.b, {
        ...UU,
        className: en()("SmpChoice", UU.className),
        reselectable: !0
      })
    }

    function XK() {
      return (0, pe.jsx)("span", {
        className: "SmpLoader",
        children: (0, pe.jsx)(je.e, {})
      })
    }

    function oK(UU) {
      let {
        value: jU,
        onChange: eU,
        min: FU = 1,
        max: OU,
        step: pU = 1,
        label: KU
      } = UU;
      const TU = (0, nU.useRef)(null),
        wU = (0, nU.useRef)(jU);
      wU.current = jU;
      const [qU, uU] = (0, nU.useState)(null), AU = UU => Math.max(FU, Math.min(OU, Math.floor(UU))), lU = UU => {
        const jU = wU.current,
          nU = "function" === typeof pU ? pU(jU, UU) : pU,
          FU = AU(jU + nU * UU);
        wU.current = FU, eU(FU)
      };
      (0, nU.useEffect)((() => {
        if (null === qU) return;
        let UU;
        const jU = () => {
            uU(null)
          },
          eU = setTimeout((() => {
            UU = setInterval((() => {
              lU(qU);
              const UU = wU.current;
              (qU > 0 ? UU >= OU : UU <= FU) && jU()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", jU), window.addEventListener("pointercancel", jU), window.addEventListener("blur", jU), () => {
          clearTimeout(eU), clearInterval(UU), window.removeEventListener("pointerup", jU), window.removeEventListener("pointercancel", jU), window.removeEventListener("blur", jU)
        }
      }), [qU]), (0, nU.useEffect)((() => {
        const UU = TU.current;
        UU && document.activeElement !== UU && UU.value !== String(jU) && (UU.value = String(jU))
      }), [jU]), (0, nU.useEffect)((() => {
        const UU = TU.current;
        if (!UU) return;
        const jU = () => {
          UU.value = String(wU.current)
        };
        return UU.addEventListener("blur", jU), () => {
          UU.removeEventListener("blur", jU)
        }
      }), []);
      const JU = UU => (0, pe.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${UU>0?"More":"Less"} ${KU}`,
        disabled: UU > 0 ? jU >= OU : jU <= FU,
        onPointerDown: jU => {
          0 === jU.button && (lU(UU), uU(UU))
        },
        onKeyDown: jU => {
          "Enter" !== jU.key && " " !== jU.key || lU(UU)
        },
        onContextMenu: UU => {
          UU.preventDefault()
        },
        children: UU > 0 ? "+" : "\u2212"
      });
      return (0, pe.jsxs)("div", {
        className: "SmpStepper",
        children: [JU(-1), (0, pe.jsx)(ee.c, {
          className: "SmpStepperInput",
          domRef: TU,
          defaultValue: String(jU),
          ariaLabel: KU,
          type: "text",
          blurOnEnter: !0,
          onValueChange: UU => {
            const jU = UU.replace(/[^\d]/g, "");
            TU.current && jU !== UU && (TU.current.value = jU), "" !== jU && eU(AU(Number(jU)))
          }
        }), JU(1)]
      })
    }

    function EK(UU) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, UU))) - 1))
    }
    var BK = eU(39407),
      ZK = eU(811);
    const rK = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    ZK.r, te.Jc.length;
    new Map;
    var YK = eU(6426);

    function IK(UU, jU) {
      var eU;
      return jU && (null === (eU = UU[jU]) || void 0 === eU ? void 0 : eU.smp) || null
    }

    function GK(UU, jU) {
      const eU = [];
      for (const FU of (0, JK.m)(UU)) {
        var nU;
        const OU = UU[FU];
        (null === (nU = OU.smp) || void 0 === nU ? void 0 : nU.kind) === jU && eU.push({
          key: FU,
          item: OU,
          meta: OU.smp
        })
      }
      return eU
    }

    function hK(UU, jU) {
      var eU;
      return null !== (eU = GK(UU, jU)[0]) && void 0 !== eU ? eU : null
    }
    const VK = "50% 0% 50% 0%",
      yK = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function iK(UU) {
      const jU = UU - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: eU,
          suffix: nU
        }
        of yK)
        if (jU >= eU) return `${Math.floor(jU/eU)}${nU}`;
      return "<1s"
    }

    function gK(UU) {
      const jU = UU.map(Pp.f),
        eU = [];
      return jU.forEach(((UU, nU) => {
        const FU = function(UU) {
            const jU = UU.match(/\d+/);
            return jU ? Number(jU[0]) : 0
          }(UU),
          OU = nU === jU.length - 1;
        (OU || 1 === FU || 10 === FU || 100 === FU) && eU.push({
          label: UU,
          quantity: FU,
          isAll: OU
        })
      })), eU
    }
    let QK = null;

    function CK(UU, jU) {
      const eU = jU.trim().toLowerCase();
      if (!eU) return [];
      const nU = UU => {
          if (UU === eU) return 0;
          if (UU.startsWith(eU)) return 1;
          const jU = UU.indexOf(eU);
          return -1 === jU ? -1 : 2 + jU
        },
        FU = [];
      for (const KU of UU) {
        const UU = [nU(KU.lowerLabel), nU(KU.lowerName)].filter((UU => -1 !== UU));
        UU.length && FU.push({
          item: KU,
          rank: Math.min(...UU)
        })
      }
      if (FU.length > 0) return FU.sort(((UU, jU) => UU.rank - jU.rank)).map((UU => UU.item));
      const OU = [...eU],
        pU = UU => {
          let jU = 0;
          for (const eU of OU) {
            if (jU = UU.indexOf(eU, jU), -1 === jU) return !1;
            jU++
          }
          return !0
        };
      return UU.filter((UU => pU(UU.lowerLabel) || pU(UU.lowerName)))
    }

    function mK(UU, jU) {
      var eU;
      return null !== (eU = null === UU || void 0 === UU ? void 0 : UU[jU]) && void 0 !== eU ? eU : jU
    }

    function kK(UU, jU) {
      const eU = UU.userInput;
      return void 0 !== jU && "dropdown" === (null === eU || void 0 === eU ? void 0 : eU.type) && eU.dropdownOptions.map(Pp.f).includes(jU) ? jU : function(UU) {
        const jU = UU.userInput;
        if ("dropdown" !== (null === jU || void 0 === jU ? void 0 : jU.type) || 0 === jU.dropdownOptions.length) return null;
        const eU = jU.dropdownOptions.map(Pp.f);
        return jU.initialValue && eU.includes(jU.initialValue) ? jU.initialValue : eU[eU.length - 1]
      }(UU)
    }

    function sK(UU) {
      return void 0 === UU ? "" : JSON.stringify(UU)
    }
    const bK = (0, nU.createContext)(null);

    function MK() {
      return (0, nU.useContext)(bK)
    }
    var xK = eU(5609);
    const vK = (0, nU.memo)((function(UU) {
        let {
          name: jU,
          label: eU,
          onPick: nU
        } = UU;
        return (0, pe.jsxs)(RK, {
          className: "SmpCatalogueTile",
          title: eU,
          onClick: () => {
            nU(jU)
          },
          children: [(0, pe.jsx)(fK, {
            item: jU,
            size: "big"
          }), (0, pe.jsx)("span", {
            children: eU
          })]
        })
      })),
      PK = (0, nU.memo)((function(UU) {
        let {
          items: jU,
          query: eU,
          onPick: FU
        } = UU;
        const {
          t: OU
        } = (0, wU.P)(), [pU, KU] = (0, nU.useState)(new Set), TU = (0, nU.useMemo)((() => function(UU) {
          const jU = new Map;
          for (const eU of UU) {
            let UU = jU.get(eU.category);
            UU || (UU = [], jU.set(eU.category, UU)), UU.push(eU)
          }
          return [...rK, "other"].filter((UU => jU.has(UU))).map((UU => ({
            category: UU,
            items: jU.get(UU)
          })))
        }(jU)), [jU]), qU = (0, nU.useMemo)((() => CK(jU, eU).slice(0, 60)), [jU, eU]);
        return eU.trim() ? 0 === qU.length ? (0, pe.jsx)(SK, {
          title: OU("smpShop:noItemsFound", {
            query: eU.trim()
          }),
          children: OU("smpShop:tryShorterName")
        }) : (0, pe.jsx)(xK.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: VK,
          observerUpdateDeps: [eU],
          children: qU.map((UU => (0, pe.jsx)(vK, {
            name: UU.name,
            label: UU.label,
            onPick: FU
          }, UU.name)))
        }) : (0, pe.jsx)(pe.Fragment, {
          children: TU.map((UU => {
            let {
              category: jU,
              items: eU
            } = UU;
            const nU = pU.has(jU) || eU.length <= 48,
              TU = nU ? eU : eU.slice(0, 48);
            return (0, pe.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, pe.jsxs)("h4", {
                children: [OU("other" === jU ? "smpShop:otherItems" : `creativeInventory:${jU}`), !nU && (0, pe.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    KU(new Set([...pU, jU]))
                  },
                  children: OU("smpShop:showAll", {
                    count: eU.length
                  })
                })]
              }), (0, pe.jsx)(xK.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: VK,
                observerUpdateDeps: [nU],
                children: TU.map((UU => (0, pe.jsx)(vK, {
                  name: UU.name,
                  label: UU.label,
                  onPick: FU
                }, UU.name)))
              })]
            }, jU)
          }))
        })
      }));

    function dK(UU, jU) {
      const {
        searched: eU,
        shown: FU,
        searchFor: OU,
        loading: pU
      } = function(UU, jU) {
        var eU;
        const FU = MK(),
          [OU, pU] = (0, nU.useState)(void 0),
          KU = (0, nU.useRef)(void 0),
          TU = (0, nU.useRef)(0),
          wU = (0, nU.useRef)(void 0),
          qU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.meta.item) && void 0 !== eU ? eU : null,
          uU = !!UU && FU.isPending(UU.key);
        (0, nU.useEffect)((() => {
          if (!UU || uU || !jU || void 0 === OU || OU === qU) return;
          const eU = OU === KU.current && FU.gaveUpAt(UU.key) > TU.current && wU.current !== OU;
          (OU !== KU.current || eU) && FU.act(UU.key, null !== OU && void 0 !== OU ? OU : "*", eU) && (eU && (wU.current = OU), KU.current = OU, TU.current = Date.now())
        }), [UU, uU, jU, OU, qU, FU]);
        const AU = (0, nU.useCallback)((UU => {
            KU.current = void 0, wU.current = void 0, pU(UU)
          }), []),
          lU = void 0 !== OU && OU !== qU && (uU || KU.current !== OU);
        return {
          searched: qU,
          shown: lU ? OU : qU,
          searchFor: AU,
          loading: lU || uU || null !== qU && !jU
        }
      }(UU, jU), KU = (0, nU.useMemo)((() => function() {
        var UU;
        let jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const FU = `${(0,YK.g)()}\x1f${jU.join("\x1e")}\x1f${eU.join("\x1e")}\x1f${JSON.stringify(nU)}`;
        if ((null === (UU = QK) || void 0 === UU ? void 0 : UU.key) === FU) return QK.items;
        const OU = new Set(eU),
          pU = new Set,
          KU = [],
          TU = (UU, jU) => {
            var eU;
            if (!UU || pU.has(UU) || OU.has(UU)) return;
            pU.add(UU);
            const FU = null !== (eU = nU[UU]) && void 0 !== eU ? eU : UU;
            KU.push({
              name: UU,
              label: FU,
              lowerLabel: FU.toLowerCase(),
              lowerName: UU.toLowerCase(),
              category: jU
            })
          };
        for (const qU of (0, BK.creativeItemIds)()) {
          var wU;
          (0, BK.itemIsDisabled)(qU, !0, !0, !1) || (0, BK.showOnlyInCreativeSearch)(qU) || TU((0, YK.e)(qU), null !== (wU = (0, BK.creativeCategoryOf)(qU)) && void 0 !== wU ? wU : "other")
        }
        for (const qU of jU) TU(qU, "other");
        return QK = {
          key: FU,
          items: KU
        }, KU
      }(null === UU || void 0 === UU ? void 0 : UU.meta.extra, null === UU || void 0 === UU ? void 0 : UU.meta.excluded, null === UU || void 0 === UU ? void 0 : UU.meta.names)), [null === UU || void 0 === UU ? void 0 : UU.meta.extra, null === UU || void 0 === UU ? void 0 : UU.meta.excluded, null === UU || void 0 === UU ? void 0 : UU.meta.names]), [TU, wU] = (0, nU.useState)(""), [qU, uU] = (0, nU.useState)(0), [AU, lU] = (0, nU.useState)("recent"), JU = (0, nU.useCallback)((UU => {
        wU(""), uU((UU => UU + 1)), OU(UU)
      }), [OU]), WU = "browse" === AU || "" !== TU.trim();
      return {
        searched: eU,
        shown: FU,
        searchFor: OU,
        loading: pU,
        catalogue: KU,
        names: null === UU || void 0 === UU ? void 0 : UU.meta.names,
        query: TU,
        setQuery: wU,
        searchBoxKey: qU,
        pickItem: JU,
        setView: lU,
        browsing: WU
      }
    }

    function UT(UU) {
      let {
        browser: jU,
        children: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)(), FU = MK();
      return (0, pe.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, pe.jsx)("div", {
          className: "SmpSearch",
          children: (0, pe.jsx)(ee.c, {
            className: "SmpSearchInput",
            placeholderText: nU("smpShop:searchPlaceholder"),
            defaultValue: jU.query,
            onValueChange: UU => {
              jU.setQuery(UU), jU.searched && UU.trim() && jU.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const UU = CK(jU.catalogue, jU.query)[0];
              UU ? jU.pickItem(UU.name) : jU.query.trim() && FU.notify(nU("smpShop:noItemsFound", {
                query: jU.query.trim()
              }))
            }
          }, jU.searchBoxKey)
        }), eU]
      })
    }

    function jT(UU) {
      let {
        browser: jU,
        recentLabel: eU,
        children: nU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)();
      return (0, pe.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, pe.jsx)(NK, {
          options: [{
            value: "recent",
            label: eU
          }, {
            value: "browse",
            label: FU("smpShop:browseItems")
          }],
          value: jU.browsing ? "browse" : "recent",
          onChange: jU.setView,
          ariaLabel: FU("smpShop:show")
        }), !jU.browsing && nU]
      })
    }

    function eT(UU) {
      let {
        item: jU,
        names: eU,
        summary: nU,
        onBack: FU,
        children: OU
      } = UU;
      const {
        t: pU
      } = (0, wU.P)();
      return (0, pe.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, pe.jsx)(dj.c, {
          className: "SmpBackButton",
          onClick: FU,
          children: pU("general:back")
        }), (0, pe.jsx)(fK, {
          item: jU,
          size: "big"
        }), (0, pe.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, pe.jsx)("b", {
            children: mK(eU, jU)
          }), nU && (0, pe.jsx)("small", {
            children: nU
          })]
        }), OU]
      })
    }

    function nT(UU) {
      let {
        browser: jU,
        className: eU,
        action: nU,
        above: FU,
        list: OU,
        summary: pU,
        recentLabel: KU,
        listControls: TU,
        onBack: wU
      } = UU;
      return (0, pe.jsxs)("div", {
        className: en()("SmpScreen", eU),
        children: [(0, pe.jsx)(UT, {
          browser: jU,
          children: nU
        }), jU.shown && (0, pe.jsx)(eT, {
          item: jU.shown,
          names: jU.names,
          summary: !jU.loading && pU,
          onBack: () => {
            null === wU || void 0 === wU || wU(), jU.searchFor(null)
          },
          children: TU
        }), FU, jU.shown ? OU : (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)(jT, {
            browser: jU,
            recentLabel: KU,
            children: TU
          }), jU.browsing ? (0, pe.jsx)(PK, {
            items: jU.catalogue,
            query: jU.query,
            onPick: jU.pickItem
          }) : OU]
        })]
      })
    }

    function FT(UU, jU) {
      const eU = UU.map((UU => {
        let {
          meta: jU
        } = UU;
        return jU.pricePerItem
      }));
      return "min" === jU ? Math.min(...eU) : Math.max(...eU)
    }
    var OT = eU(10352);
    const pT = (0, nU.memo)((function(UU) {
      var jU, eU, nU;
      const {
        t: FU
      } = (0, wU.P)(), OU = null === UU.seller, pU = UU.quantity * UU.pricePerItem;
      return (0, pe.jsxs)(DK, {
        className: UU.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, pe.jsx)(fK, {
          item: UU.item,
          amount: UU.quantity,
          size: UU.grid ? "big" : "normal",
          tier: null !== (jU = null === (eU = UU.enchant) || void 0 === eU ? void 0 : eU.tier) && void 0 !== jU ? jU : null
        }), (0, pe.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, pe.jsx)("b", {
            children: (0, pe.jsx)(KK.c, {
              text: null !== (nU = UU.title) && void 0 !== nU ? nU : `${UU.quantity}x ${UU.item}`
            })
          }), (0, pe.jsx)(tK, {
            enchant: UU.enchant
          }), (0, pe.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, pe.jsx)("span", {
              children: OU ? FU("smpShop:you") : (0, pe.jsx)(KK.c, {
                text: [{
                  entityName: UU.seller
                }]
              })
            }), (0, pe.jsx)("span", {
              children: FU("smpShop:timeLeft", {
                time: iK(UU.expiresAt)
              })
            })]
          })]
        }), (0, pe.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, pe.jsx)(HK, {
            amount: UU.pricePerItem
          }), (0, pe.jsx)("small", {
            children: FU("smpShop:each")
          })]
        }), (0, pe.jsx)(dj.f, {
          className: "SmpBuyButton",
          disabled: OU || !UU.canAfford && !UU.busy,
          loading: UU.busy,
          onClick: () => {
            UU.onBuy(UU.itemKey)
          },
          children: OU ? FU("smpShop:yours") : (0, pe.jsx)(HK, {
            amount: pU
          })
        })]
      })
    }));

    function KT(UU) {
      let {
        view: jU,
        onChange: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, pe.jsx)(mO.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: nU("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, pe.jsx)(Ue.c, {
            name: "list"
          }),
          ariaLabel: nU("smpShop:listView")
        }, {
          value: "grid",
          label: (0, pe.jsx)(Ue.c, {
            name: "grid-2"
          }),
          ariaLabel: nU("smpShop:gridView")
        }],
        value: jU,
        onChange: eU
      })
    }

    function TT(UU) {
      let {
        entries: jU,
        view: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)(), FU = MK(), OU = "grid" === eU;
      return (0, pe.jsxs)(pe.Fragment, {
        children: [!OU && (0, pe.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, pe.jsx)("span", {}), (0, pe.jsx)("span", {
            children: nU("smpShop:columnItem")
          }), (0, pe.jsx)("span", {
            children: nU("smpShop:columnPriceEach")
          }), (0, pe.jsx)("span", {
            children: nU("smpShop:columnTotal")
          })]
        }), (0, pe.jsx)(xK.c, {
          lazyLoadedClassName: OU ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: VK,
          observerUpdateDeps: [jU.length],
          children: jU.map((UU => {
            let {
              key: jU,
              item: eU,
              meta: nU
            } = UU;
            const pU = nU.quantity * nU.pricePerItem;
            return (0, pe.jsx)(pT, {
              itemKey: jU,
              item: nU.item,
              title: eU.customTitle,
              quantity: nU.quantity,
              pricePerItem: nU.pricePerItem,
              seller: nU.seller,
              expiresAt: nU.expiresAt,
              enchant: eU.enchant,
              busy: FU.isPending(jU) || null !== nU.seller && !1 === eU.canBuy,
              canAfford: FU.canAfford(eU, pU),
              grid: OU,
              onBuy: FU.act
            }, jU)
          }))
        }, eU)]
      })
    }
    const wT = [1, 10, 100],
      qT = [1, 10, 100, 999];

    function uT(UU) {
      var jU, eU, FU, OU, pU, KU, TU, qU, uU, AU;
      const {
        t: lU
      } = (0, wU.P)(), JU = MK(), {
        creator: WU,
        mode: aU
      } = UU, [zU, fU] = (0, nU.useState)(null !== (jU = null === WU || void 0 === WU ? void 0 : WU.meta.item) && void 0 !== jU ? jU : null), [tU, HU] = (0, nU.useState)(1), [DU, RU] = (0, nU.useState)(0), [LU, SU] = (0, nU.useState)(""), [cU, NU] = (0, nU.useState)(0), XU = (0, nU.useRef)(zU), oU = (0, nU.useRef)(!1), [EU, BU] = (0, nU.useState)(!1), ZU = null !== (eU = null === WU || void 0 === WU ? void 0 : WU.meta.item) && void 0 !== eU ? eU : null, rU = null !== (FU = null === WU || void 0 === WU ? void 0 : WU.meta.owned) && void 0 !== FU ? FU : 0;
      (0, nU.useEffect)((() => {
        UU.searching || null === ZU || ZU === XU.current || (XU.current = ZU, oU.current = !1, fU(ZU), RU(0), HU("list" === aU ? Math.max(1, rU) : 1))
      }), [ZU, UU.searching]);
      const YU = !!WU && !!zU && WU.meta.item === zU,
        IU = YU ? WU.meta.owned : null !== (OU = null === (pU = UU.inventory) || void 0 === pU || null === (KU = pU.find((UU => UU.item === zU))) || void 0 === KU ? void 0 : KU.quantity) && void 0 !== OU ? OU : 0,
        GU = "list" === aU ? Math.max(1, IU) : 45954,
        hU = null !== (TU = UU.prices[0]) && void 0 !== TU ? TU : null,
        VU = UU.prices.length ? Math.round(UU.prices.reduce(((UU, jU) => UU + jU), 0) / UU.prices.length) : null,
        yU = null === (qU = UU.inventory) || void 0 === qU || null === (uU = qU.find((UU => UU.item === zU))) || void 0 === uU ? void 0 : uU.sellPrice;
      (0, nU.useEffect)((() => {
        var UU;
        YU && (HU((UU => "list" === aU ? Math.min(Math.max(1, UU), Math.max(1, IU)) : UU)), oU.current || RU(null !== (UU = null !== hU && void 0 !== hU ? hU : VU) && void 0 !== UU ? UU : Math.max(1, null !== yU && void 0 !== yU ? yU : 1)))
      }), [YU, IU, zU, hU, VU]);
      const iU = UU => {
          oU.current = !0, RU(UU)
        },
        gU = jU => {
          var eU, nU, FU;
          XU.current = jU, oU.current = !1, BU(!1), SU(""), NU((UU => UU + 1)), fU(jU), RU(0), HU("list" === aU && null !== (eU = null === (nU = UU.inventory) || void 0 === nU || null === (FU = nU.find((UU => UU.item === jU))) || void 0 === FU ? void 0 : FU.quantity) && void 0 !== eU ? eU : 1), (null === WU || void 0 === WU ? void 0 : WU.meta.item) !== jU && UU.onPickItem(jU)
        },
        QU = tU * DU,
        CU = "list" === aU && null !== WU && void 0 !== WU && WU.meta.fee ? function(UU, jU) {
          const eU = Math.max(0, jU - UU.taxFreeAllowance);
          return Math.ceil(Math.round(eU * UU.rate * 1e6) / 1e6)
        }(WU.meta.fee, QU) : 0,
        mU = !!WU && JU.isPending(WU.key),
        kU = YU && !UU.searching && tU >= 1 && DU >= 1 && ("order" === aU || IU >= tU) && !mU,
        sU = !!zU && !YU && !UU.searching && tU >= 1 && DU >= 1,
        bU = () => {
          kU ? JU.act(WU.key, `${tU}|${DU}`) : sU && (UU.onPickItem(zU), BU(!0))
        };
      (0, nU.useEffect)((() => {
        EU && YU && !UU.searching && (BU(!1), bU())
      }), [EU, YU, UU.searching]);
      const MU = !!zU && !YU && (UU.searching || EU),
        xU = zU ? mK(UU.names, zU) : "",
        vU = (0, nU.useMemo)((() => CK(UU.catalogue, LU).slice(0, 8)), [UU.catalogue, LU]),
        PU = ("list" === aU ? wT.filter((UU => UU < IU)) : qT).map((UU => ({
          value: UU,
          label: String(UU)
        })));
      "list" === aU && IU > 0 && PU.push({
        value: IU,
        label: lU("smpShop:all", {
          count: IU
        })
      });
      const dU = [];
      return null !== hU && (hU > 1 && dU.push({
        value: hU - 1,
        label: lU("smpShop:undercut", {
          price: aK(hU - 1)
        })
      }), dU.push({
        value: hU,
        label: lU("smpShop:lowest", {
          price: aK(hU)
        })
      })), null !== VU && VU !== hU && dU.push({
        value: VU,
        label: lU("smpShop:average", {
          price: aK(VU)
        })
      }), (0, pe.jsxs)(Fn.c, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, pe.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, pe.jsx)("b", {
            children: lU("list" === aU ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, pe.jsx)(RK, {
            className: "SmpIconButton",
            "aria-label": lU("smpShop:close"),
            onClick: UU.onClose,
            children: (0, pe.jsx)(Ue.c, {
              name: "xmark"
            })
          })]
        }), "list" === aU && (0, pe.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (AU = UU.inventory) && void 0 !== AU && AU.length ? UU.inventory.map((UU => {
            let {
              item: jU,
              quantity: eU
            } = UU;
            return (0, pe.jsx)(RK, {
              title: jU,
              className: en()("SmpPickerSlot", {
                SmpPickerSlotOn: jU === zU
              }),
              onClick: () => {
                gU(jU)
              },
              children: (0, pe.jsx)(fK, {
                item: jU,
                amount: eU
              })
            }, jU)
          })) : (0, pe.jsx)("span", {
            className: "SmpMuted",
            children: lU("smpShop:nothingToList")
          })
        }), ("list" === aU || !zU) && (0, pe.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, pe.jsx)(ee.c, {
            className: "SmpSearchInput",
            placeholderText: lU("list" === aU ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: LU,
            onValueChange: SU,
            blurOnEnter: !0,
            onEnter: () => {
              vU[0] && gU(vU[0].name)
            }
          }, cU), vU.length > 0 && (0, pe.jsx)("div", {
            className: "SmpPicker",
            children: vU.map((UU => {
              let {
                name: jU
              } = UU;
              return (0, pe.jsx)(RK, {
                title: jU,
                className: en()("SmpPickerSlot", {
                  SmpPickerSlotOn: jU === zU
                }),
                onClick: () => {
                  gU(jU)
                },
                children: (0, pe.jsx)(fK, {
                  item: jU
                })
              }, jU)
            }))
          })]
        }), zU && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsxs)("div", {
            className: "SmpPickedName",
            children: [xU, MU && (0, pe.jsx)(XK, {})]
          }), (0, pe.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, pe.jsxs)("div", {
              className: "SmpField",
              children: [(0, pe.jsxs)("span", {
                children: [lU("smpShop:quantity"), "list" === aU && YU && (0, pe.jsx)("small", {
                  children: lU("smpShop:youHave", {
                    count: IU
                  })
                })]
              }), (0, pe.jsx)(oK, {
                value: tU,
                onChange: HU,
                max: GU,
                label: lU("smpShop:quantity")
              }), (0, pe.jsx)(NK, {
                options: PU,
                value: tU,
                onChange: HU,
                ariaLabel: lU("smpShop:quantity")
              })]
            }), (0, pe.jsxs)("div", {
              className: "SmpField",
              children: [(0, pe.jsx)("span", {
                children: lU("smpShop:pricePerItem")
              }), (0, pe.jsx)(oK, {
                value: Math.max(1, DU),
                onChange: iU,
                max: 9999999,
                step: EK,
                label: lU("smpShop:pricePerItem")
              }), (0, pe.jsx)(NK, {
                options: dU,
                value: DU,
                onChange: iU,
                ariaLabel: lU("smpShop:pricePerItem")
              })]
            })]
          }), "list" === aU && (0, pe.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, pe.jsxs)("span", {
              children: [lU("smpShop:youGet"), " ", (0, pe.jsx)(HK, {
                amount: Math.max(0, QU - CU),
                exact: !0
              })]
            }), (0, pe.jsx)("small", {
              children: CU > 0 ? lU("smpShop:listingFee", {
                fee: CU.toLocaleString("en-US")
              }) : lU("smpShop:listingRules")
            })]
          }), (0, pe.jsx)(dj.r, {
            className: "SmpSubmit",
            disabled: !kU && !sU && !mU,
            loading: mU || MU || YU && UU.searching,
            onClick: bU,
            children: "list" === aU ? lU("smpShop:listButton", {
              count: tU,
              item: xU
            }) : (0, pe.jsxs)(pe.Fragment, {
              children: [lU("smpShop:orderButton", {
                count: tU,
                item: xU
              }), " ", DU >= 1 && (0, pe.jsx)(HK, {
                amount: QU
              })]
            })
          })]
        })]
      })
    }

    function AT() {
      var UU;
      const {
        t: jU
      } = (0, wU.P)(), eU = MK(), FU = null === (UU = eU.shopInfo[eU.categoryKey]) || void 0 === UU ? void 0 : UU.items, OU = hK(FU, "search"), pU = hK(FU, "creator"), KU = GK(FU, "enchantedCreator"), TU = GK(FU, "listing"), qU = hK(FU, "empty"), uU = dK(OU, TU.length > 0 || null !== qU), {
        searched: AU,
        shown: lU,
        loading: JU
      } = uU, [WU, aU] = (0, nU.useState)(!1), [zU, fU] = function() {
        const [UU, jU] = (0, OT.b)("smpMarketView", "list");
        return ["grid" === UU ? "grid" : "list", jU]
      }(), tU = "grid" === zU, HU = (0, nU.useMemo)((() => TU.filter((UU => {
        let {
          meta: jU
        } = UU;
        return null !== jU.seller && jU.item === AU
      })).map((UU => {
        let {
          meta: jU
        } = UU;
        return jU.pricePerItem
      })).sort(((UU, jU) => UU - jU))), [TU, AU]), DU = (0, nU.useMemo)((() => {
        const UU = new Set(uU.catalogue.map((UU => {
          let {
            name: jU
          } = UU;
          return jU
        })));
        return function(UU) {
          for (const jU in UU)
            if ("sell" === UU[jU].smp) return GK(UU[jU].items, "sell").filter((UU => {
              let {
                item: jU
              } = UU;
              return !jU.enchant
            })).map((UU => {
              let {
                meta: jU
              } = UU;
              return {
                item: jU.item,
                quantity: jU.quantity,
                sellPrice: jU.pricePerItem
              }
            }));
          return []
        }(eU.shopInfo).filter((jU => {
          let {
            item: eU
          } = jU;
          return UU.has(eU)
        }))
      }), [eU.shopInfo, uU.catalogue]);
      return (0, pe.jsx)(nT, {
        browser: uU,
        className: "SmpMarketTab",
        recentLabel: jU("smpShop:recentlyListed"),
        action: (0, pe.jsx)(dj.r, {
          className: "SmpSellButton",
          onClick: () => {
            aU((UU => !UU))
          },
          children: jU("smpShop:sell")
        }),
        above: WU && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)(uT, {
            mode: "list",
            creator: pU,
            inventory: DU,
            catalogue: uU.catalogue,
            names: uU.names,
            searching: JU,
            prices: HU,
            onPickItem: uU.searchFor,
            onClose: () => {
              aU(!1)
            }
          }), KU.length > 0 && (0, pe.jsx)(lT, {
            entries: KU
          })]
        }),
        listControls: (0, pe.jsx)(KT, {
          view: zU,
          onChange: fU
        }),
        summary: lU && (TU.length > 0 ? jU(1 === TU.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: TU.length,
          price: aK(FT(TU, "min"))
        }) : jU("smpShop:noOneSelling", {
          item: mK(uU.names, lU)
        })),
        list: JU ? (0, pe.jsx)(LK, {
          grid: tU
        }) : TU.length > 0 ? (0, pe.jsx)(TT, {
          entries: TU,
          view: zU
        }) : qU ? (0, pe.jsx)(cK, {
          entry: qU
        }) : (0, pe.jsx)(LK, {
          count: 3,
          grid: tU
        })
      })
    }

    function lT(UU) {
      let {
        entries: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), FU = MK(), [OU, pU] = (0, nU.useState)({});
      return (0, pe.jsx)("div", {
        className: "SmpList",
        children: jU.map((UU => {
          var jU, nU, KU;
          let {
            key: TU,
            item: wU,
            meta: qU
          } = UU;
          const uU = null !== (jU = OU[TU]) && void 0 !== jU ? jU : 1;
          return (0, pe.jsxs)(DK, {
            className: "SmpRow",
            children: [(0, pe.jsx)(fK, {
              item: qU.item,
              amount: qU.quantity,
              tier: null !== (nU = null === (KU = wU.enchant) || void 0 === KU ? void 0 : KU.tier) && void 0 !== nU ? nU : null
            }), (0, pe.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, pe.jsx)("b", {
                children: (0, pe.jsx)(KK.c, {
                  text: wU.customTitle
                })
              }), (0, pe.jsx)(tK, {
                enchant: wU.enchant
              })]
            }), (0, pe.jsx)(oK, {
              value: uU,
              onChange: UU => {
                pU({
                  ...OU,
                  [TU]: UU
                })
              },
              max: 9999999,
              step: EK,
              label: eU("smpShop:pricePerItem")
            }), (0, pe.jsxs)(dj.r, {
              loading: FU.isPending(TU),
              onClick: () => {
                FU.act(TU, String(uU))
              },
              children: [eU("smpShop:list"), " ", (0, pe.jsx)(HK, {
                amount: uU
              })]
            })]
          }, TU)
        }))
      })
    }
    const JT = (0, nU.memo)((function(UU) {
      let {
        itemKey: jU,
        item: eU,
        quantity: nU,
        pricePerItem: FU,
        tier: OU,
        selected: pU,
        onSelect: KU
      } = UU;
      return (0, pe.jsxs)(RK, {
        className: en()("SmpInventorySlot", {
          SmpInventorySlotOn: pU
        }),
        title: eU,
        onClick: () => {
          KU(jU)
        },
        children: [(0, pe.jsx)(fK, {
          item: eU,
          amount: nU,
          tier: OU
        }), (0, pe.jsx)(HK, {
          amount: FU
        })]
      })
    }));

    function WT() {
      var UU;
      const {
        t: jU
      } = (0, wU.P)(), eU = MK(), FU = null === (UU = eU.shopInfo[eU.categoryKey]) || void 0 === UU ? void 0 : UU.items, OU = GK(FU, "sell"), pU = hK(FU, "empty"), [KU, TU] = (0, nU.useState)(null), [qU, uU] = (0, nU.useState)({}), AU = OU.find((UU => {
        let {
          key: jU
        } = UU;
        return jU === KU
      }));
      return 0 === OU.length ? (0, pe.jsx)("div", {
        className: "SmpScreen",
        children: (0, pe.jsx)(SK, {
          title: pU ? (0, pe.jsx)(KK.c, {
            text: pU.item.customTitle
          }) : jU("smpShop:nothingToSell"),
          children: pU && (0, pe.jsx)(KK.c, {
            text: pU.item.description
          })
        })
      }) : (0, pe.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, pe.jsx)("div", {
          className: "SmpInventoryGrid",
          children: OU.map((UU => {
            var jU, eU;
            let {
              key: nU,
              item: FU,
              meta: OU
            } = UU;
            return (0, pe.jsx)(JT, {
              itemKey: nU,
              item: OU.item,
              quantity: OU.quantity,
              pricePerItem: OU.pricePerItem,
              tier: null !== (jU = null === (eU = FU.enchant) || void 0 === eU ? void 0 : eU.tier) && void 0 !== jU ? jU : null,
              selected: nU === KU,
              onSelect: TU
            }, nU)
          }))
        }), (0, pe.jsx)(Fn.c, {
          level: 3,
          surface: "panel",
          className: en()("SmpSellBar", {
            SmpSellBarIdle: !AU
          }),
          children: AU ? (0, pe.jsx)(aT, {
            entry: AU,
            choice: kK(AU.item, qU[AU.key]),
            onChoose: UU => {
              uU({
                ...qU,
                [AU.key]: UU
              })
            }
          }) : (0, pe.jsx)("span", {
            className: "SmpMuted",
            children: jU("smpShop:tapToSell")
          })
        })]
      })
    }

    function aT(UU) {
      var jU, eU, nU, FU;
      let {
        entry: OU,
        choice: pU,
        onChoose: KU
      } = UU;
      const {
        t: TU
      } = (0, wU.P)(), qU = MK(), {
        key: uU,
        item: AU,
        meta: lU
      } = OU, JU = gK("dropdown" === (null === (jU = AU.userInput) || void 0 === jU ? void 0 : jU.type) ? AU.userInput.dropdownOptions : []), WU = null === pU ? 0 : -(0, Pp.b)(AU, pU);
      return (0, pe.jsxs)(pe.Fragment, {
        children: [(0, pe.jsx)(fK, {
          item: lU.item,
          amount: lU.quantity,
          tier: null !== (eU = null === (nU = AU.enchant) || void 0 === nU ? void 0 : nU.tier) && void 0 !== eU ? eU : null
        }), (0, pe.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, pe.jsx)("b", {
            children: (0, pe.jsx)(KK.c, {
              text: null !== (FU = AU.customTitle) && void 0 !== FU ? FU : lU.item
            })
          }), (0, pe.jsx)(tK, {
            enchant: AU.enchant
          }), (0, pe.jsx)("small", {
            children: TU("smpShop:sellEach", {
              count: lU.quantity
            })
          })]
        }), (0, pe.jsx)(NK, {
          options: JU.map((UU => {
            let {
              label: jU,
              quantity: eU,
              isAll: nU
            } = UU;
            return {
              value: jU,
              label: nU ? TU("smpShop:all", {
                count: eU
              }) : String(eU)
            }
          })),
          value: pU,
          onChange: KU,
          ariaLabel: TU("smpShop:quantity")
        }), (0, pe.jsxs)(dj.r, {
          loading: qU.isPending(uU),
          disabled: null === pU,
          onClick: () => {
            qU.act(uU, pU)
          },
          children: [TU("smpShop:sellButton"), " ", (0, pe.jsx)(HK, {
            amount: WU
          })]
        })]
      })
    }
    var zT = eU(4045),
      fT = eU(2869),
      tT = eU(2767),
      HT = eU(4040);

    function DT(UU) {
      let {
        count: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), nU = (0, OU.b)().userContext.getPlayerRanks().includes(He.h.rank), FU = (0, tT.c)(), pU = nU ? zT.m : zT.h;
      return (0, pe.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [eU(jU > pU ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: jU,
          limit: pU
        }), !nU && FU && (0, pe.jsxs)(RK, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, HT.u)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, pe.jsx)(fT.d, {}), " ", eU("smpShop:hyperRankUpTo", {
            count: zT.m
          })]
        })]
      })
    }

    function RT() {
      var UU;
      const {
        t: jU
      } = (0, wU.P)(), eU = MK(), nU = null === (UU = eU.shopInfo[eU.categoryKey]) || void 0 === UU ? void 0 : UU.items, FU = GK(nU, "collect"), OU = GK(nU, "myListing"), pU = (UU, jU) => eU.isPending(UU) || !1 === jU.canBuy;
      return (0, pe.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, pe.jsx)("h3", {
          className: "SmpSectionTitle",
          children: jU("smpShop:readyToCollect")
        }), FU.length > 0 ? (0, pe.jsx)("div", {
          className: "SmpList",
          children: FU.map((UU => {
            var nU, FU;
            let {
              key: OU,
              item: KU,
              meta: TU
            } = UU;
            return (0, pe.jsxs)(DK, {
              className: "SmpRow",
              children: [(0, pe.jsx)(fK, {
                item: "sold" === TU.type ? "Gold Coin" : TU.item,
                amount: "sold" === TU.type ? 0 : TU.quantity,
                tier: null !== (nU = null === (FU = KU.enchant) || void 0 === FU ? void 0 : FU.tier) && void 0 !== nU ? nU : null
              }), (0, pe.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, pe.jsx)("b", {
                  children: (0, pe.jsx)(KK.c, {
                    text: KU.customTitle
                  })
                }), (0, pe.jsx)(tK, {
                  enchant: KU.enchant
                }), (0, pe.jsx)("small", {
                  children: (0, pe.jsx)(KK.c, {
                    text: KU.description
                  })
                })]
              }), (0, pe.jsx)(dj.o, {
                loading: pU(OU, KU),
                onClick: () => {
                  eU.act(OU)
                },
                children: jU("smpShop:collect")
              })]
            }, OU)
          }))
        }) : (0, pe.jsx)(SK, {
          title: jU("smpShop:nothingToCollect"),
          children: jU("smpShop:nothingToCollectHint")
        }), (0, pe.jsx)(DT, {
          count: OU.length
        }), OU.length > 0 ? (0, pe.jsx)("div", {
          className: "SmpList",
          children: OU.map((UU => {
            var nU, FU;
            let {
              key: OU,
              item: KU,
              meta: TU
            } = UU;
            return (0, pe.jsxs)(DK, {
              className: "SmpRow",
              children: [(0, pe.jsx)(fK, {
                item: TU.item,
                amount: TU.quantity,
                tier: null !== (nU = null === (FU = KU.enchant) || void 0 === FU ? void 0 : FU.tier) && void 0 !== nU ? nU : null
              }), (0, pe.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, pe.jsx)("b", {
                  children: (0, pe.jsx)(KK.c, {
                    text: KU.customTitle
                  })
                }), (0, pe.jsx)(tK, {
                  enchant: KU.enchant
                }), (0, pe.jsx)("small", {
                  children: jU("smpShop:timeLeft", {
                    time: iK(TU.expiresAt)
                  })
                })]
              }), (0, pe.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, pe.jsx)(HK, {
                  amount: TU.pricePerItem
                }), (0, pe.jsx)("small", {
                  children: jU("smpShop:each")
                })]
              }), (0, pe.jsx)(dj.T, {
                loading: pU(OU, KU),
                onClick: () => {
                  eU.act(OU)
                },
                children: jU("smpShop:cancel")
              })]
            }, OU)
          }))
        }) : (0, pe.jsx)(SK, {
          title: jU("smpShop:noActiveListings"),
          children: jU("smpShop:noActiveListingsHint")
        })]
      })
    }

    function LT(UU) {
      let {
        done: jU,
        of: eU
      } = UU;
      return (0, pe.jsx)("span", {
        className: "SmpProgress",
        children: (0, pe.jsx)("i", {
          style: {
            width: `${Math.min(100,jU/Math.max(1,eU)*100)}%`
          }
        })
      })
    }

    function ST(UU) {
      var jU, eU, nU;
      let {
        entry: FU,
        choice: OU,
        onChoose: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)(), TU = MK(), {
        key: qU,
        item: uU,
        meta: AU
      } = FU, lU = "dropdown" === (null === (jU = uU.userInput) || void 0 === jU ? void 0 : jU.type) ? uU.userInput.dropdownOptions : [], JU = !0 === AU.processing, WU = null !== AU.creator && (AU.owned > 0 || JU), aU = WU && AU.owned > 0 ? gK(lU) : [], zU = null === OU ? 0 : null !== (eU = null === (nU = aU.find((UU => UU.label === OU))) || void 0 === nU ? void 0 : nU.quantity) && void 0 !== eU ? eU : 0;
      return (0, pe.jsxs)(DK, {
        className: "SmpRow SmpOrderRow",
        children: [(0, pe.jsx)(fK, {
          item: AU.item
        }), (0, pe.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, pe.jsx)("b", {
            children: (0, pe.jsx)(KK.c, {
              text: uU.customTitle
            })
          }), (0, pe.jsxs)("small", {
            children: [(0, pe.jsx)(HK, {
              amount: AU.pricePerItem
            }), " ", KU("smpShop:each"), " \xb7", " ", null === AU.creator ? KU("smpShop:you") : (0, pe.jsx)(KK.c, {
              text: [{
                entityName: AU.creator
              }]
            })]
          }), (0, pe.jsx)(LT, {
            done: AU.delivered,
            of: AU.wanted
          })]
        }), WU ? (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)(NK, {
            options: aU.map((UU => {
              let {
                label: jU,
                quantity: eU,
                isAll: nU
              } = UU;
              return {
                value: jU,
                label: nU ? KU("smpShop:max", {
                  count: eU
                }) : String(eU)
              }
            })),
            value: OU,
            onChange: pU,
            ariaLabel: KU("smpShop:quantity")
          }), (0, pe.jsxs)(dj.r, {
            loading: TU.isPending(qU) || JU,
            disabled: null === OU,
            onClick: () => {
              TU.act(qU, OU)
            },
            children: [KU("smpShop:deliver"), " ", (0, pe.jsx)(HK, {
              amount: zU * AU.pricePerItem
            })]
          })]
        }) : (0, pe.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === AU.creator ? KU("smpShop:yourOrder") : KU("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function cT() {
      var UU;
      const {
        t: jU
      } = (0, wU.P)(), eU = MK(), FU = null === (UU = eU.shopInfo[eU.categoryKey]) || void 0 === UU ? void 0 : UU.items, OU = hK(FU, "search"), pU = hK(FU, "creator"), KU = GK(FU, "order"), TU = hK(FU, "empty"), qU = dK(OU, KU.length > 0 || null !== TU), [uU, AU] = (0, nU.useState)(!1), [lU, JU] = (0, nU.useState)({});
      return (0, pe.jsx)(nT, {
        browser: qU,
        recentLabel: jU("smpShop:recentOrders"),
        action: (0, pe.jsx)(dj.r, {
          onClick: () => {
            AU((UU => !UU))
          },
          children: jU("smpShop:createOrder")
        }),
        above: uU && (0, pe.jsx)(uT, {
          mode: "order",
          creator: pU,
          catalogue: qU.catalogue,
          names: qU.names,
          searching: qU.loading,
          prices: [],
          onPickItem: qU.searchFor,
          onClose: () => {
            AU(!1)
          }
        }),
        onBack: () => {
          AU(!1)
        },
        summary: KU.length > 0 && jU(1 === KU.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: KU.length,
          price: aK(FT(KU, "max"))
        }),
        list: qU.loading ? (0, pe.jsx)(LK, {}) : KU.length > 0 ? (0, pe.jsx)(xK.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: VK,
          observerUpdateDeps: [KU.length],
          children: KU.map((UU => (0, pe.jsx)(ST, {
            entry: UU,
            choice: kK(UU.item, lU[UU.key]),
            onChoose: jU => {
              JU({
                ...lU,
                [UU.key]: jU
              })
            }
          }, UU.key)))
        }) : TU ? (0, pe.jsx)(cK, {
          entry: TU
        }) : (0, pe.jsx)(LK, {
          count: 3
        })
      })
    }

    function NT() {
      var UU;
      const {
        t: jU
      } = (0, wU.P)(), eU = MK(), nU = GK(null === (UU = eU.shopInfo[eU.categoryKey]) || void 0 === UU ? void 0 : UU.items, "myOrder");
      return 0 === nU.length ? (0, pe.jsx)("div", {
        className: "SmpScreen",
        children: (0, pe.jsx)(SK, {
          title: jU("smpShop:noOrders"),
          children: jU("smpShop:noOrdersHint")
        })
      }) : (0, pe.jsx)("div", {
        className: "SmpScreen",
        children: (0, pe.jsx)("div", {
          className: "SmpList",
          children: nU.map((UU => {
            let {
              key: nU,
              item: FU,
              meta: OU
            } = UU;
            const pU = eU.isPending(nU) || !1 === FU.canBuy;
            return (0, pe.jsxs)(DK, {
              className: "SmpRow",
              children: [(0, pe.jsx)(fK, {
                item: OU.item,
                amount: OU.collectable
              }), (0, pe.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, pe.jsx)("b", {
                  children: (0, pe.jsx)(KK.c, {
                    text: FU.customTitle
                  })
                }), (0, pe.jsxs)("small", {
                  children: [(0, pe.jsx)(HK, {
                    amount: OU.pricePerItem
                  }), " ", jU("smpShop:each"), OU.collectable > 0 && ` \xb7 ${jU("smpShop:readyCount",{count:OU.collectable})}`]
                }), (0, pe.jsx)(LT, {
                  done: OU.delivered,
                  of: OU.wanted
                })]
              }), OU.collectable > 0 ? (0, pe.jsx)(dj.o, {
                loading: pU,
                onClick: () => {
                  eU.act(nU)
                },
                children: jU("smpShop:collectCount", {
                  count: OU.collectable
                })
              }) : (0, pe.jsx)(dj.T, {
                loading: pU,
                onClick: () => {
                  eU.act(nU)
                },
                children: jU("smpShop:cancel")
              })]
            }, nU)
          }))
        })
      })
    }
    const XT = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      oT = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function ET(UU, jU) {
      let eU = !1;
      const nU = {};
      for (const FU in UU) jU(FU, UU[FU]) ? nU[FU] = UU[FU] : eU = !0;
      return eU ? nU : UU
    }

    function BT(UU) {
      var jU, eU, FU, OU;
      const {
        show: pU,
        shopInfo: KU,
        selectedCategoryKey: TU
      } = UU, {
        t: qU
      } = (0, wU.P)(), uU = null !== TU && void 0 !== TU ? TU : "", AU = IK(KU, uU), lU = null === (jU = KU[uU]) || void 0 === jU ? void 0 : jU.items, JU = null !== AU, [WU, aU] = (0, nU.useState)({}), [zU, fU] = (0, nU.useState)([]), [tU, HU] = (0, nU.useState)(!1), [DU, RU] = (0, nU.useState)(null), [, LU] = (0, nU.useState)(0), SU = (0, nU.useRef)(0), cU = (0, nU.useRef)({}), NU = (0, nU.useRef)({
        items: lU,
        pending: WU,
        shopInfo: KU,
        active: JU,
        show: pU,
        canAfford: UU.canAfford,
        buy: UU.buy
      });
      NU.current = {
        items: lU,
        pending: WU,
        shopInfo: KU,
        active: JU,
        show: pU,
        canAfford: UU.canAfford,
        buy: UU.buy
      };
      const XU = (0, nU.useCallback)((UU => {
        SU.current++;
        const jU = SU.current;
        fU((eU => [{
          id: jU,
          text: UU
        }, ...eU].slice(0, 8))), RU(jU)
      }), []);
      (0, nU.useEffect)((() => {
        if (null === DU) return;
        const UU = setTimeout((() => {
          RU(null)
        }), JK.b);
        return () => {
          clearTimeout(UU)
        }
      }), [DU]), (0, nU.useEffect)((() => {
        const jU = UU.message;
        if (!jU) return;
        const {
          shopInfo: eU,
          active: nU,
          items: FU
        } = NU.current, OU = null !== jU.categoryKey ? null !== IK(eU, jU.categoryKey) : nU;
        (OU || nU) && XU(jU.text), OU && aU((UU => ET(UU, (UU => {
          var jU, eU;
          return !XT.has(null === FU || void 0 === FU || null === (jU = FU[UU]) || void 0 === jU || null === (eU = jU.smp) || void 0 === eU ? void 0 : eU.kind)
        }))))
      }), [UU.message, XU]), (0, nU.useEffect)((() => {
        aU((UU => ET(UU, ((UU, jU) => sK(null === lU || void 0 === lU ? void 0 : lU[UU]) === jU.snapshot))))
      }), [KU, lU]);
      const oU = Object.keys(WU).length > 0;
      (0, nU.useEffect)((() => {
        if (!oU) return;
        const UU = setInterval((() => {
          const {
            pending: UU,
            items: jU,
            show: eU
          } = NU.current;
          if (!eU) return;
          LU((UU => UU + 1));
          const nU = Date.now(),
            FU = Object.keys(UU).filter((eU => nU - UU[eU].at >= 12e3 && sK(null === jU || void 0 === jU ? void 0 : jU[eU]) === UU[eU].snapshot));
          if (0 === FU.length) return;
          const OU = FU.some((eU => {
            var nU, FU;
            return "search" !== (null === jU || void 0 === jU || null === (nU = jU[eU]) || void 0 === nU || null === (FU = nU.smp) || void 0 === FU ? void 0 : FU.kind) || UU[eU].resend
          }));
          for (const pU of FU) cU.current[pU] = nU;
          aU((UU => ET(UU, (UU => !FU.includes(UU))))), OU && XU(qU("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(UU)
        }
      }), [oU]), (0, nU.useEffect)((() => {
        aU({})
      }), [uU]), (0, nU.useEffect)((() => {
        pU || HU(!1)
      }), [pU]);
      const EU = (0, nU.useCallback)((function(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: nU,
            pending: FU,
            canAfford: OU,
            buy: pU
          } = NU.current, KU = null === nU || void 0 === nU ? void 0 : nU[UU];
          if (!KU || UU in FU || !1 === KU.canBuy) return !1;
          if (!OU(KU, (0, Pp.b)(KU, jU))) return !1;
          pU(UU, KU, jU);
          const TU = {
            snapshot: sK(KU),
            at: Date.now(),
            resend: eU
          };
          return NU.current.pending = {
            ...NU.current.pending,
            [UU]: TU
          }, aU((jU => ({
            ...jU,
            [UU]: TU
          }))), !0
        }), []),
        BU = (0, nU.useMemo)((() => ({
          shopInfo: KU,
          categoryKey: uU,
          canAfford: UU.canAfford,
          isPending: UU => UU in WU,
          gaveUpAt: UU => {
            var jU;
            return null !== (jU = cU.current[UU]) && void 0 !== jU ? jU : 0
          },
          act: EU,
          notify: XU
        })), [KU, uU, UU.canAfford, WU, EU, XU]),
        ZU = Math.min(...Object.values(WU).map((UU => UU.at))),
        rU = oU && Date.now() - ZU > 1500,
        YU = zU.length > 1,
        IU = null !== (eU = null === (FU = KU[uU]) || void 0 === FU ? void 0 : FU.customTitle) && void 0 !== eU ? eU : uU,
        GU = null === (OU = KU[uU]) || void 0 === OU ? void 0 : OU.description;
      let hU = null;
      return "market" === AU ? hU = (0, pe.jsx)(AT, {}) : "sell" === AU ? hU = (0, pe.jsx)(WT, {}) : "collect" === AU ? hU = (0, pe.jsx)(RT, {}) : "orders" === AU ? hU = (0, pe.jsx)(cT, {}) : "myOrders" === AU && (hU = (0, pe.jsx)(NT, {})), (0, pe.jsx)(bK.Provider, {
        value: BU,
        children: (0, pe.jsx)("div", {
          className: "SmpShopHost",
          hidden: !JU,
          children: (0, pe.jsxs)("div", {
            className: "SmpShop",
            children: [(0, pe.jsx)("header", {
              className: "SmpHeader",
              children: (0, pe.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, pe.jsxs)("h2", {
                  children: [AU && (0, pe.jsx)(Ue.c, {
                    name: oT[AU]
                  }), qU(IU)]
                }), GU && (0, pe.jsx)("p", {
                  children: (0, pe.jsx)(KK.c, {
                    text: GU
                  })
                })]
              })
            }), (0, pe.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: pU && hU
            }), (0, pe.jsxs)("button", {
              type: "button",
              className: en()("SmpStatus", {
                SmpStatusWaiting: oU,
                SmpStatusFresh: !oU && null !== DU,
                SmpStatusHasHistory: YU
              }),
              "aria-live": "polite",
              "aria-expanded": YU ? tU : void 0,
              onClick: () => {
                YU && HU((UU => !UU))
              },
              children: [oU ? (0, pe.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, pe.jsx)(XK, {}), qU(rU ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : zU[0] ? (0, pe.jsx)("span", {
                className: "SmpStatusText",
                children: (0, pe.jsx)(KK.c, {
                  text: zU[0].text
                })
              }, zU[0].id) : (0, pe.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: qU("smpShop:ready")
              }), YU && (0, pe.jsx)("small", {
                children: qU("smpShop:recentMessages", {
                  count: zU.length
                })
              })]
            }), tU && YU && (0, pe.jsx)(Fn.c, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: zU.map((UU => (0, pe.jsx)("div", {
                children: (0, pe.jsx)(KK.c, {
                  text: UU.text
                })
              }, UU.id)))
            })]
          })
        })
      })
    }
    var ZT = eU(2719),
      rT = eU(10102);
    const YT = "\x1floadout";

    function IT(UU) {
      const jU = [];
      for (const eU in UU) {
        const nU = UU[eU].loadout;
        nU && jU.push({
          categoryKey: eU,
          config: nU
        })
      }
      return jU.sort(((UU, jU) => GT(UU.config) - GT(jU.config)))
    }

    function GT(UU) {
      return "gun" === UU.slot ? 0 : UU.tier
    }

    function hT(UU) {
      const jU = [];
      for (const eU of (0, JK.m)(UU)) UU[eU].loadout ? jU.includes(YT) || jU.push(YT) : jU.push(eU);
      return jU
    }

    function VT(UU, jU) {
      const eU = [];
      for (const nU in UU) {
        const FU = UU[nU].loadout;
        (null === FU || void 0 === FU ? void 0 : FU.kind) === jU && eU.push({
          key: nU,
          item: UU[nU],
          meta: FU
        })
      }
      return eU.sort(((UU, jU) => {
        const eU = iT(UU.meta) - iT(jU.meta);
        return 0 !== eU ? eU : UU.meta.free !== jU.meta.free ? UU.meta.free ? -1 : 1 : UU.key.localeCompare(jU.key)
      }))
    }
    const yT = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function iT(UU) {
      return "gun" === UU.kind ? yT.indexOf(UU.gunClass) : 0
    }
    const gT = ["damage", "fireRate", "accuracy"];

    function QT(UU, jU) {
      var eU, nU, FU;
      const OU = rT.e[UU];
      if (!OU) return null;
      const pU = {
        ...OU,
        ...jU
      };
      return {
        damage: pU.damage * (null !== (eU = pU.shotPelletCount) && void 0 !== eU ? eU : 1),
        fireRate: CT(pU.fireRate, null !== (nU = pU.burstCount) && void 0 !== nU ? nU : 1, null !== (FU = pU.burstDelay) && void 0 !== FU ? FU : 0),
        accuracy: -(pU.altInaccuracyStanding + pU.altInaccuracyFromShot),
        clipSize: pU.clipSize
      }
    }

    function CT(UU, jU, eU) {
      return 6e4 * jU / (6e4 / UU + (jU - 1) * eU)
    }

    function mT(UU, jU, eU, nU) {
      if ("accuracy" !== UU) return eU <= 0 ? 1 : jU / eU;
      const FU = Math.sqrt(-nU) - Math.sqrt(-eU);
      return FU <= 0 ? 1 : 1 - (Math.sqrt(-jU) - Math.sqrt(-eU)) / FU * .94
    }

    function kT(UU) {
      let {
        iconName: jU
      } = UU;
      return qU.gameBridge.lookup("isItemName", jU) ? (0, pe.jsx)(jK.c, {
        itemName: jU,
        amount: 1
      }) : (0, pe.jsx)(Ue.c, {
        name: jU,
        className: "2x"
      })
    }

    function sT(UU) {
      let {
        currency: jU,
        className: eU,
        iconRef: nU
      } = UU;
      return (0, pe.jsx)("span", {
        ref: nU,
        className: eU,
        style: {
          color: jU.iconColour
        },
        children: (0, pe.jsx)(kT, {
          iconName: jU.icon
        })
      })
    }
    const bT = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function MT(UU) {
      let {
        entry: jU,
        stats: eU,
        bars: nU,
        compared: FU,
        buy: OU,
        canAfford: pU,
        currency: KU
      } = UU;
      const {
        t: TU
      } = (0, wU.P)(), {
        meta: qU
      } = jU;
      return (0, pe.jsxs)("div", {
        className: en()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: qU.equipped,
          LoadoutCardLocked: !qU.unlocked
        }),
        children: [!qU.unlocked && (0, pe.jsx)(Ue.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, pe.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, pe.jsx)(jK.c, {
            itemName: qU.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, pe.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, pe.jsx)("b", {
            children: jU.key
          }), (0, pe.jsxs)("small", {
            children: [TU(bT[qU.gunClass]), eU && (0, pe.jsxs)(pe.Fragment, {
              children: [" \xb7 ", TU("loadoutShop:rounds", {
                count: eU.clipSize
              })]
            })]
          })]
        }), eU && nU && (0, pe.jsx)("div", {
          className: "LoadoutStats",
          children: gT.map((UU => {
            const jU = FU ? function(UU, jU) {
              const eU = Math.max(Math.abs(UU), Math.abs(jU), 1);
              return Math.abs(UU - jU) / eU < .05 ? null : UU > jU ? "better" : "worse"
            }(eU[UU], FU[UU]) : null;
            return (0, pe.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, pe.jsx)("span", {
                children: TU(`loadoutShop:${UU}`)
              }), (0, pe.jsx)("div", {
                className: "LoadoutBar",
                children: (0, pe.jsx)("i", {
                  className: en()({
                    LoadoutBarBetter: "better" === jU,
                    LoadoutBarWorse: "worse" === jU
                  }),
                  style: {
                    width: 100 * nU[UU] + "%"
                  }
                })
              })]
            }, UU)
          }))
        }), (0, pe.jsx)(vT, {
          entry: jU,
          buy: OU,
          canAfford: pU,
          currency: KU
        })]
      })
    }

    function xT(UU) {
      let {
        entry: jU,
        buy: eU,
        canAfford: nU,
        currency: FU
      } = UU;
      const {
        meta: OU
      } = jU;
      return (0, pe.jsxs)("div", {
        className: en()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: OU.equipped,
          LoadoutCardLocked: !OU.unlocked
        }),
        children: [!OU.unlocked && (0, pe.jsx)(Ue.c, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, pe.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, pe.jsx)(Ue.c, {
            name: OU.icon
          })
        }), (0, pe.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, pe.jsx)("b", {
            children: jU.key
          }), (0, pe.jsx)("small", {
            children: OU.description
          })]
        }), (0, pe.jsx)(vT, {
          entry: jU,
          buy: eU,
          canAfford: nU,
          currency: FU
        })]
      })
    }

    function vT(UU) {
      let {
        entry: jU,
        buy: eU,
        canAfford: nU,
        currency: FU
      } = UU;
      const {
        t: OU
      } = (0, wU.P)(), {
        meta: pU,
        item: KU
      } = jU, TU = () => {
        eU(jU.key, KU)
      };
      return (0, pe.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [pU.equipped && (0, pe.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, pe.jsx)(Ue.c, {
            name: "check"
          }), OU("loadoutShop:equipped")]
        }), pU.unlocked && !pU.equipped && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)("span", {
            className: "LoadoutCardState",
            children: pU.free ? OU("loadoutShop:free") : OU("loadoutShop:owned")
          }), (0, pe.jsx)(dj.f, {
            className: "LoadoutCardButton",
            disabled: !nU,
            onClick: TU,
            children: OU("loadoutShop:equip")
          })]
        }), !pU.unlocked && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsxs)("span", {
            className: en()("LoadoutPrice", {
              LoadoutPriceShort: !nU
            }),
            children: [FU && (0, pe.jsx)(sT, {
              currency: FU,
              className: "LoadoutPriceIcon"
            }), KU.cost]
          }), (0, pe.jsx)(dj.o, {
            className: "LoadoutCardButton",
            disabled: !nU,
            onClick: TU,
            children: OU("loadoutShop:unlock")
          })]
        })]
      })
    }

    function PT(UU) {
      let {
        shopInfo: jU,
        selectedCategoryKey: eU,
        selectCategory: FU,
        buy: OU,
        canAfford: pU,
        currencyAmounts: KU
      } = UU;
      const {
        t: TU
      } = (0, wU.P)(), qU = IT(jU), {
        loadout: uU,
        items: AU
      } = jU[eU], lU = UU => pU(UU, (0, Pp.b)(UU, null)), JU = {
        buy: (UU, jU) => {
          lU(jU) && OU(UU, jU)
        },
        affordable: lU,
        currencyAmounts: KU
      };
      return (0, pe.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, pe.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, pe.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, pe.jsx)("h2", {
              children: TU("loadoutShop:title")
            }), (0, pe.jsx)("p", {
              children: TU("loadoutShop:subtitle")
            })]
          }), (0, pe.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: qU.map((UU => {
              var OU, pU;
              const {
                config: TU
              } = UU;
              return (0, pe.jsxs)(nU.Fragment, {
                children: ["perk" === TU.slot && (0, pe.jsx)(Uw, {
                  points: TU.points,
                  reached: (null !== (OU = null === KU || void 0 === KU || null === (pU = KU[TU.pointsCurrency]) || void 0 === pU ? void 0 : pU.amount) && void 0 !== OU ? OU : 0) >= TU.points
                }), (0, pe.jsx)(jw, {
                  slot: UU,
                  items: jU[UU.categoryKey].items,
                  selected: UU.categoryKey === eU,
                  onClick: () => {
                    FU(UU.categoryKey)
                  }
                })]
              }, UU.categoryKey)
            }))
          }), (0, pe.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === uU || void 0 === uU ? void 0 : uU.slot) && (0, pe.jsx)(nw, {
              items: AU,
              ...JU
            }), "perk" === (null === uU || void 0 === uU ? void 0 : uU.slot) && (0, pe.jsxs)(pe.Fragment, {
              children: [(0, pe.jsx)("p", {
                className: "LoadoutPickerNote",
                children: TU("loadoutShop:tierPicker", {
                  tier: uU.tier,
                  points: uU.points
                })
              }), (0, pe.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: VT(AU, "perk").map((UU => (0, pe.jsx)(xT, {
                  entry: UU,
                  buy: JU.buy,
                  canAfford: lU(UU.item),
                  currency: dT(KU, UU.item)
                }, UU.key)))
              })]
            })]
          })]
        })
      })
    }

    function dT(UU, jU) {
      return jU.currency ? null === UU || void 0 === UU ? void 0 : UU[jU.currency] : void 0
    }

    function Uw(UU) {
      let {
        points: jU,
        reached: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, pe.jsxs)("div", {
        className: en()("LoadoutStep", {
          LoadoutStepReached: eU
        }),
        title: nU("loadoutShop:pointsTooltip", {
          points: jU
        }),
        children: [(0, pe.jsx)(Ue.c, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, pe.jsxs)("span", {
          children: [eU && (0, pe.jsx)(Ue.c, {
            name: "check"
          }), nU("loadoutShop:points", {
            points: jU
          })]
        })]
      })
    }

    function jw(UU) {
      let {
        slot: jU,
        items: eU,
        selected: nU,
        onClick: FU
      } = UU;
      const {
        t: OU
      } = (0, wU.P)(), {
        config: pU
      } = jU, KU = "gun" === pU.slot ? ew(VT(eU, "gun")) : ew(VT(eU, "perk")), TU = "gun" === pU.slot ? OU("loadoutShop:gun") : OU("loadoutShop:tier", {
        tier: pU.tier
      });
      return (0, pe.jsxs)("button", {
        type: "button",
        className: en()("LoadoutSlot", {
          LoadoutSlotSelected: nU,
          LoadoutSlotEmpty: !KU
        }),
        "data-pad-tab": !0,
        "data-pad-selected": nU ? "true" : void 0,
        "aria-pressed": nU,
        onClick: FU,
        children: [(0, pe.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === KU || void 0 === KU ? void 0 : KU.meta.kind) && (0, pe.jsx)(jK.c, {
            itemName: KU.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === KU || void 0 === KU ? void 0 : KU.meta.kind) && (0, pe.jsx)(Ue.c, {
            name: KU.meta.icon
          }), !KU && (0, pe.jsx)(Ue.c, {
            name: "plus"
          })]
        }), (0, pe.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, pe.jsx)("small", {
            children: TU
          }), (0, pe.jsx)("b", {
            children: KU ? KU.key : OU("gun" === pU.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function ew(UU) {
      var jU;
      return null !== (jU = UU.find((UU => UU.meta.equipped))) && void 0 !== jU ? jU : null
    }

    function nw(UU) {
      let {
        items: jU,
        buy: eU,
        affordable: nU,
        currencyAmounts: FU
      } = UU;
      const {
        t: OU
      } = (0, wU.P)(), pU = VT(jU, "gun"), KU = ew(pU), TU = {};
      for (const {
          meta: wU
        }
        of pU) {
        const UU = ZT.e.get(`${wU.gun}GunStats`),
          jU = QT(wU.gun, UU);
        jU && (TU[wU.gun] = jU)
      }
      const qU = function(UU) {
          const jU = {},
            eU = {};
          for (const FU of gT) {
            jU[FU] = -1 / 0, eU[FU] = 1 / 0;
            for (const nU in UU) jU[FU] = Math.max(jU[FU], UU[nU][FU]), eU[FU] = Math.min(eU[FU], UU[nU][FU])
          }
          const nU = {};
          for (const FU in UU) {
            nU[FU] = {};
            for (const OU of gT) nU[FU][OU] = Math.max(.06, mT(OU, UU[FU][OU], jU[OU], eU[OU]))
          }
          return nU
        }(TU),
        uU = KU ? TU[KU.meta.gun] : void 0,
        [AU, lU] = OU("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, pe.jsxs)(pe.Fragment, {
        children: [KU && (0, pe.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [AU, (0, pe.jsx)("b", {
            className: "LoadoutGold",
            children: KU.key
          }), lU]
        }), (0, pe.jsx)("div", {
          className: "LoadoutGunGrid",
          children: pU.map((UU => (0, pe.jsx)(MT, {
            entry: UU,
            stats: TU[UU.meta.gun],
            bars: qU[UU.meta.gun],
            compared: UU.meta.equipped ? void 0 : uU,
            buy: eU,
            canAfford: nU(UU.item),
            currency: dT(FU, UU.item)
          }, UU.key)))
        })]
      })
    }
    var Fw = eU(2427);
    const Ow = (0, nU.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var pw = eU(6556),
      Kw = eU(39415);

    function Tw(UU, jU, eU) {
      const nU = UU.filter((UU => UU !== jU));
      return nU.splice(eU, 0, jU), nU
    }

    function ww(UU, jU) {
      return UU.length === jU.length && UU.every(((UU, eU) => UU === jU[eU]))
    }
    var qw = eU(39429);

    function uw(UU) {
      let {
        count: jU,
        max: eU,
        canReset: FU,
        onReset: OU,
        onDone: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)(), [TU, qU] = (0, nU.useState)(!1);
      return (0, nU.useEffect)((() => {
        if (!TU) return;
        const UU = window.setTimeout((() => {
          qU(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(UU)
        }
      }), [TU]), (0, pe.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, pe.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: KU("bedwarsShop:editing")
        }), (0, pe.jsxs)(Fn.c, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: en()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: jU >= eU
          }),
          title: KU("bedwarsShop:pinnedCount", {
            pinned: jU,
            max: eU
          }),
          children: [(0, pe.jsx)(Ue.c, {
            name: "thumbs-up"
          }), jU, "/", eU]
        }), (0, pe.jsxs)(Fn.c, {
          level: 3,
          surface: "raised",
          interactive: FU,
          as: "button",
          type: "button",
          className: en()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: TU
          }),
          disabled: !FU,
          "aria-label": KU("bedwarsShop:resetQuickBuy"),
          title: KU("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            TU ? (qU(!1), OU()) : qU(!0)
          },
          children: [(0, pe.jsx)(Ue.c, {
            name: "rotate-left"
          }), TU && KU("bedwarsShop:resetConfirm")]
        }), (0, pe.jsxs)(Fn.c, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: pU,
          children: [(0, pe.jsx)(Ue.c, {
            name: "check"
          }), KU("bedwarsShop:done")]
        })]
      })
    }
    var Aw = eU(39433),
      lw = eU(1995);

    function Jw(UU) {
      let {
        item: jU,
        state: eU,
        currency: nU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)();
      if ((0, Kw.y)(eU)) {
        var OU;
        const UU = null === (OU = jU.bedwars) || void 0 === OU ? void 0 : OU.tiers,
          nU = void 0 !== UU && UU.owned >= UU.total;
        return (0, pe.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, pe.jsx)(Ue.c, {
            name: "done" === eU ? "check" : "xmark"
          }), nU && FU("bedwarsShop:max"), !nU && jU.buyButtonText && (0, pe.jsx)(KK.c, {
            text: jU.buyButtonText
          })]
        })
      }
      return (0, pe.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [nU && (0, pe.jsx)(sT, {
          currency: nU,
          className: "BedwarsTilePriceIcon"
        }), (0, pe.jsx)("b", {
          children: (0, Pp.b)(jU, null)
        }), "short" === eU && (0, pe.jsx)(Ue.c, {
          name: "lock"
        })]
      })
    }

    function Ww(UU) {
      let {
        paid: jU,
        price: eU
      } = UU;
      return (0, pe.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, pe.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * jU / eU + "%"
          }
        }), (0, pe.jsxs)("b", {
          children: [jU, "/", eU]
        })]
      })
    }

    function aw(UU) {
      var jU;
      let {
        item: eU
      } = UU;
      return (0, pe.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, pe.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [eU.image && (0, pe.jsx)(nK, {
            item: eU
          }), (null !== (jU = eU.amount) && void 0 !== jU ? jU : 0) > 1 && (0, pe.jsx)("b", {
            className: "BedwarsTileAmount",
            children: eU.amount
          })]
        })
      })
    }

    function zw(UU) {
      var jU, eU, FU, OU, pU, KU;
      let {
        itemKey: TU,
        keyCode: qU,
        touch: uU,
        item: AU,
        state: lU,
        currency: JU,
        waiting: WU,
        actions: aU
      } = UU;
      const {
        t: zU
      } = (0, wU.P)(), fU = (0, nU.useRef)(null), tU = (0, nU.useRef)({
        itemKey: TU,
        state: lU,
        actions: aU
      });
      tU.current = {
        itemKey: TU,
        state: lU,
        actions: aU
      };
      const HU = (0, nU.useRef)(null),
        DU = (0, nU.useRef)(0),
        RU = (0, nU.useRef)(0),
        LU = (0, nU.useRef)(null),
        SU = (0, nU.useRef)(!1),
        cU = !0 === (null === (jU = AU.bedwars) || void 0 === jU ? void 0 : jU.stackable),
        NU = null === (eU = AU.bedwars) || void 0 === eU ? void 0 : eU.board,
        XU = () => {
          var UU, jU;
          window.clearTimeout(DU.current), window.clearInterval(RU.current), null === (UU = LU.current) || void 0 === UU || UU.abort(), LU.current = null, HU.current = null, null === (jU = fU.current) || void 0 === jU || jU.classList.remove("BedwarsTileHolding")
        };
      (0, nU.useEffect)((() => XU), []);
      const oU = (0, Kw.y)(lU);
      return (0, pe.jsxs)(Fn.c, {
        as: "button",
        level: 3,
        interactive: !oU,
        ref: fU,
        type: "button",
        className: en()("BedwarsTile", `BedwarsTile-${lU}`),
        "data-key-code": null !== qU && void 0 !== qU ? qU : void 0,
        "aria-disabled": oU || void 0,
        "data-pad-repeat": null !== (FU = (0, uK.c)(AU)) && void 0 !== FU ? FU : void 0,
        "data-pad-repeat-wait": WU || void 0,
        onPointerDown: UU => {
          if (UU.button > 0 || (0, qK.q)(UU.nativeEvent)) return;
          XU(), SU.current = !1, HU.current = {
            x: UU.clientX,
            y: UU.clientY
          };
          const jU = "mouse" !== UU.pointerType;
          DU.current = window.setTimeout((() => {
            (UU => {
              const jU = fU.current;
              if (!HU.current || !jU) return;
              const eU = cU && "buy" === tU.current.state;
              if ((eU || UU) && (SU.current = !0, UU && tU.current.actions.showTip(tU.current.itemKey, jU), eU && tU.current.actions.attempt(tU.current.itemKey, jU, !1))) {
                jU.classList.add("BedwarsTileHolding");
                const UU = new AbortController;
                window.addEventListener("pointerdown", XU, {
                  capture: !0,
                  signal: UU.signal
                }), window.addEventListener("blur", XU, {
                  signal: UU.signal
                }), document.addEventListener("visibilitychange", XU, {
                  signal: UU.signal
                }), LU.current = UU;
                let eU = 0;
                RU.current = window.setInterval((() => {
                  (++eU > 16 || !tU.current.actions.attempt(tU.current.itemKey, jU, !0)) && XU()
                }), 250)
              }
            })(jU)
          }), 380)
        },
        onPointerMove: UU => {
          const jU = HU.current;
          !jU || SU.current || (0, lw.d)(jU, UU) || window.clearTimeout(DU.current)
        },
        onPointerUp: XU,
        onPointerCancel: XU,
        onPointerLeave: UU => {
          XU(), "mouse" === UU.pointerType && aU.showTip(null, null)
        },
        onPointerEnter: UU => {
          "mouse" === UU.pointerType && fU.current && aU.showTip(TU, fU.current)
        },
        onContextMenu: UU => {
          UU.preventDefault()
        },
        onClick: UU => {
          const jU = SU.current && UU.detail > 0;
          UU.detail > 0 && (SU.current = !1), jU || fU.current && aU.attempt(TU, fU.current, !1)
        },
        children: [(qU || uU || AU.badge) && (0, pe.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [qU && (0, pe.jsx)(yO.d, {
            keyCode: qU,
            padHidesKey: !0
          }), uU && (0, pe.jsx)(Fn.c, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: UU => {
              UU.stopPropagation()
            },
            onClick: UU => {
              UU.stopPropagation(), aU.showTip(TU, fU.current)
            },
            children: (0, pe.jsx)(Ue.c, {
              name: "circle-info"
            })
          }), AU.badge && (0, pe.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, pe.jsx)(KK.c, {
              text: AU.badge.text
            })
          })]
        }), (null === (OU = AU.bedwars) || void 0 === OU ? void 0 : OU.tiers) && (0, pe.jsx)(Aw.b, {
          owned: AU.bedwars.tiers.owned,
          total: AU.bedwars.tiers.total
        }), (0, pe.jsx)(aw, {
          item: AU
        }), (0, pe.jsxs)("span", {
          className: "BedwarsTileName",
          children: [NU && zU(`bedwarsShop:${NU}`), !NU && (0, pe.jsx)(KK.c, {
            text: null !== (pU = AU.customTitle) && void 0 !== pU ? pU : TU
          })]
        }), NU && (0, pe.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, pe.jsx)(KK.c, {
            text: AU.description
          })
        }), (null === (KU = AU.bedwars) || void 0 === KU ? void 0 : KU.chipIn) && (0, pe.jsx)(Ww, {
          paid: AU.bedwars.chipIn.paid,
          price: AU.bedwars.chipIn.price
        }), (0, pe.jsx)(Jw, {
          item: AU,
          state: lU,
          currency: JU
        })]
      })
    }

    function fw(UU) {
      UU.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function tw(UU) {
      var jU, eU;
      let {
        itemKey: nU,
        item: FU,
        className: OU,
        corner: pU,
        extra: KU,
        bar: TU,
        ...wU
      } = UU;
      return (0, pe.jsxs)(Fn.c, {
        as: "button",
        level: 3,
        type: "button",
        className: en()("BedwarsTile", "BedwarsEditTile", OU),
        onContextMenu: UU => {
          UU.preventDefault()
        },
        ...wU,
        children: [(0, pe.jsx)("span", {
          className: "BedwarsTileCorner",
          children: pU
        }), KU, (null === (jU = FU.bedwars) || void 0 === jU ? void 0 : jU.tiers) && (0, pe.jsx)(Aw.b, {
          owned: FU.bedwars.tiers.owned,
          total: FU.bedwars.tiers.total
        }), (0, pe.jsx)(aw, {
          item: FU
        }), (0, pe.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, pe.jsx)(KK.c, {
            text: null !== (eU = FU.customTitle) && void 0 !== eU ? eU : nU
          })
        }), TU]
      })
    }

    function Hw(UU) {
      let {
        shopInfo: jU,
        categoryKey: eU,
        editable: FU,
        draft: OU,
        setDraft: pU,
        touch: KU,
        tileStateOf: TU,
        currencyOf: qU,
        keyCodes: uU
      } = UU;
      const {
        t: AU
      } = (0, wU.P)(), lU = FU.maxPins, [JU, WU] = (0, nU.useState)(null), aU = null !== JU && OU.includes(JU) ? JU : null, zU = function(UU) {
        const [jU, eU] = (0, nU.useState)(null), FU = (0, nU.useRef)(null), OU = (0, nU.useRef)(null), pU = (0, nU.useRef)(!1), KU = (0, nU.useRef)(UU);
        return KU.current = UU, (0, nU.useEffect)((() => () => {
          var UU;
          null === (UU = OU.current) || void 0 === UU || UU.abort()
        }), []), {
          dragging: jU,
          ghostRef: FU,
          onPointerDown: (UU, jU) => {
            var nU;
            if (pU.current = !1, jU.button > 0 || (0, qK.q)(jU.nativeEvent)) return;
            null === (nU = OU.current) || void 0 === nU || nU.abort();
            const TU = new AbortController;
            OU.current = TU;
            const wU = {
                x: jU.clientX,
                y: jU.clientY
              },
              qU = jU.pointerId;
            let uU = !1;
            window.addEventListener("pointermove", (jU => {
              if (jU.pointerId !== qU || !uU && (0, lw.d)(wU, jU)) return;
              uU || (uU = !0, eU({
                pin: UU,
                x: jU.clientX,
                y: jU.clientY
              }));
              const nU = FU.current;
              nU && (nU.style.left = `${jU.clientX}px`, nU.style.top = `${jU.clientY}px`), KU.current(UU, jU.clientX, jU.clientY)
            }), {
              signal: TU.signal
            });
            const AU = UU => {
              UU.pointerId === qU && (TU.abort(), uU && (pU.current = !0, eU(null)))
            };
            window.addEventListener("pointerup", AU, {
              signal: TU.signal
            }), window.addEventListener("pointercancel", AU, {
              signal: TU.signal
            })
          },
          endsDrag: () => {
            const UU = pU.current;
            return pU.current = !1, UU
          }
        }
      }(((UU, jU, eU) => {
        var nU;
        const FU = null === (nU = document.elementFromPoint(jU, eU)) || void 0 === nU ? void 0 : nU.closest("[data-qb-slot]"),
          KU = FU ? Math.min(Number(FU.dataset.qbSlot), OU.length - 1) : -1; - 1 !== KU && OU[KU] !== UU && pU(Tw(OU, UU, KU))
      })), fU = jU[eU].items;
      if (eU !== FU.categoryKey) return (0, pe.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Kw.K)(fU).map((UU => {
          var jU;
          const eU = fU[UU],
            nU = null === (jU = eU.bedwars) || void 0 === jU ? void 0 : jU.pin,
            FU = void 0 !== nU && OU.includes(nU);
          return (0, pe.jsx)(tw, {
            itemKey: UU,
            item: eU,
            className: en()({
              BedwarsEditTilePinned: FU,
              BedwarsEditTileOff: void 0 === nU || !FU && OU.length >= lU
            }),
            "aria-disabled": void 0 === nU || void 0,
            "aria-pressed": FU,
            corner: null,
            bar: (0, pe.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, pe.jsx)(Ue.c, {
                name: FU ? "check" : "plus"
              }), AU(FU ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: UU => {
              const jU = void 0 === nU ? null : function(UU, jU, eU) {
                return UU.includes(jU) ? UU.filter((UU => UU !== jU)) : UU.length < eU ? [...UU, jU] : null
              }(OU, nU, lU);
              jU ? pU(jU) : fw(UU.currentTarget)
            }
          }, UU)
        }))
      });
      const tU = function(UU) {
          const jU = new Map;
          for (const {
              categoryKey: nU,
              tab: FU
            }
            of(0, Kw.g)(UU)) {
            if (null === FU || "quickBuy" === FU) continue;
            const OU = UU[nU].items;
            for (const UU in OU) {
              var eU;
              const FU = null === (eU = OU[UU].bedwars) || void 0 === eU ? void 0 : eU.pin;
              void 0 === FU || jU.has(FU) || jU.set(FU, {
                categoryKey: nU,
                itemKey: UU
              })
            }
          }
          return jU
        }(jU),
        HU = OU.flatMap((UU => {
          const eU = tU.get(UU);
          return eU ? [{
            pin: UU,
            ...eU,
            item: jU[eU.categoryKey].items[eU.itemKey]
          }] : []
        })),
        DU = function(UU) {
          return (0, Kw.K)(UU).filter((jU => {
            var eU;
            return void 0 === (null === (eU = UU[jU].bedwars) || void 0 === eU ? void 0 : eU.pin)
          }))
        }(fU),
        RU = Math.max(0, lU - HU.length),
        LU = zU.dragging && tU.get(zU.dragging.pin),
        SU = UU => {
          null !== aU && pU(Tw(OU, aU, Math.min(UU, OU.length - 1))), WU(null)
        };
      return (0, pe.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [HU.map(((UU, jU) => {
          var eU, nU;
          let {
            pin: FU,
            itemKey: wU,
            item: lU
          } = UU;
          const JU = KU ? null : null !== (eU = uU[jU]) && void 0 !== eU ? eU : null;
          return (0, pe.jsx)(tw, {
            itemKey: wU,
            item: lU,
            className: en()("BedwarsEditTileMovable", `BedwarsTile-${TU(lU)}`, {
              BedwarsEditTileSelected: aU === FU,
              BedwarsEditTileDragging: (null === (nU = zU.dragging) || void 0 === nU ? void 0 : nU.pin) === FU
            }),
            "data-qb-slot": jU,
            "data-pad-key": `quickBuy-${FU}`,
            "aria-pressed": aU === FU,
            corner: (0, pe.jsxs)(pe.Fragment, {
              children: [JU && (0, pe.jsx)(yO.d, {
                keyCode: JU,
                padHidesKey: !0
              }), KU && (0, pe.jsx)(Ue.c, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, pe.jsx)(Fn.c, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": AU("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: UU => {
                UU.stopPropagation()
              },
              onClick: UU => {
                UU.stopPropagation(), WU(null), pU(OU.filter((UU => UU !== FU)))
              },
              children: (0, pe.jsx)(Ue.c, {
                name: "xmark"
              })
            }),
            bar: (0, pe.jsx)(Jw, {
              item: lU,
              state: TU(lU),
              currency: qU(lU)
            }),
            onPointerDown: UU => {
              zU.onPointerDown(FU, UU)
            },
            onClick: () => {
              zU.endsDrag() || (null === aU || aU === FU ? WU(aU === FU ? null : FU) : SU(jU))
            }
          }, FU)
        })), DU.map(((UU, jU) => {
          var eU;
          const nU = fU[UU],
            FU = KU ? null : null !== (eU = uU[HU.length + jU]) && void 0 !== eU ? eU : null;
          return (0, pe.jsx)(tw, {
            itemKey: UU,
            item: nU,
            className: en()("BedwarsEditTileLocked", `BedwarsTile-${TU(nU)}`),
            "data-qb-slot": HU.length + jU,
            title: AU("bedwarsShop:luckyLocked"),
            corner: (0, pe.jsxs)(pe.Fragment, {
              children: [FU && (0, pe.jsx)(yO.d, {
                keyCode: FU,
                padHidesKey: !0
              }), nU.badge && (0, pe.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, pe.jsx)(KK.c, {
                  text: nU.badge.text
                })
              })]
            }),
            extra: (0, pe.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, pe.jsx)(Ue.c, {
                name: "lock"
              })
            }),
            bar: (0, pe.jsx)(Jw, {
              item: nU,
              state: TU(nU),
              currency: qU(nU)
            }),
            onClick: UU => {
              null === aU ? fw(UU.currentTarget) : SU(OU.length - 1)
            }
          }, UU)
        })), Array.from({
          length: RU
        }, ((UU, jU) => (0, pe.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": HU.length + DU.length + jU,
          children: (0, pe.jsx)(Ue.c, {
            name: "plus"
          })
        }, jU))), zU.dragging && LU && (0, pe.jsx)("span", {
          ref: zU.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: zU.dragging.x,
            top: zU.dragging.y
          },
          children: (0, pe.jsx)(nK, {
            item: jU[LU.categoryKey].items[LU.itemKey]
          })
        })]
      })
    }
    var Dw = eU(2723);
    const Rw = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      Lw = new Map([
        [Dw.j, "shield-halved"],
        [Dw.m, "gavel"],
        [Dw.p, "hammer"]
      ]);

    function Sw(UU) {
      let {
        tabs: jU,
        labels: eU,
        named: nU,
        selectedCategoryKey: FU,
        selectCategory: OU,
        traderDot: pU,
        disabled: KU,
        editKey: TU,
        manageLobby: qU
      } = UU;
      const {
        t: uU
      } = (0, wU.P)();
      return (0, pe.jsxs)("nav", {
        className: en()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: nU
        }),
        "data-pad-tabs": "2",
        children: [jU.map(((UU, jU) => {
          var TU;
          const {
            categoryKey: wU,
            tab: qU
          } = UU, uU = wU === FU, AU = eU[jU], lU = KU(UU);
          return (0, pe.jsxs)(Fn.c, {
            level: 3,
            surface: "raised",
            interactive: !lU,
            as: "button",
            type: "button",
            className: en()("BedwarsShopTab", {
              BedwarsShopTabSelected: uU
            }),
            "aria-label": nU ? void 0 : AU,
            title: nU ? void 0 : AU,
            "aria-pressed": uU,
            disabled: lU,
            "data-pad-tab": !0,
            "data-pad-selected": uU ? "true" : void 0,
            "data-pad-default-focus": uU && (0, uK.g)(wU) || void 0,
            onClick: () => {
              OU(wU)
            },
            children: [(0, pe.jsx)(Ue.c, {
              name: null === qU ? null !== (TU = Lw.get(wU)) && void 0 !== TU ? TU : "list" : Rw[qU]
            }), nU && (0, pe.jsx)("span", {
              className: "BedwarsShopTabName",
              children: AU
            }), (0, Kw.C)(qU) && !uU && pU && (0, pe.jsx)(OK.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, wU)
        })), TU && (0, pe.jsx)(Fn.c, {
          level: 3,
          surface: "raised",
          interactive: !TU.disabled,
          as: "button",
          type: "button",
          className: en()("BedwarsShopTab", {
            BedwarsShopTabSelected: TU.editing
          }),
          "aria-label": uU(TU.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: uU(TU.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": TU.editing,
          disabled: TU.disabled,
          onClick: TU.toggle,
          children: (0, pe.jsx)(Ue.c, {
            name: TU.editing ? "check" : "pen"
          })
        }), qU && (0, pe.jsx)(Fn.c, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": uU("lobbyManageEntry:manageLobby"),
          title: uU("lobbyManageEntry:manageLobby"),
          onClick: qU,
          "data-pad-destructive": !0,
          children: (0, pe.jsx)(Ue.c, {
            name: "users-gear"
          })
        })]
      })
    }

    function Nw(UU) {
      var jU;
      const eU = function(UU) {
          var jU;
          const eU = (0, Kw.g)(UU).find((UU => {
              let {
                tab: jU
              } = UU;
              return "quickBuy" === jU
            })),
            nU = eU && (null === (jU = UU[eU.categoryKey].bedwars) || void 0 === jU ? void 0 : jU.quickBuy);
          return eU && nU ? {
            categoryKey: eU.categoryKey,
            ...nU
          } : null
        }(UU),
        [FU, OU] = (0, nU.useState)(null),
        pU = (0, nU.useRef)(FU);
      pU.current = FU;
      const KU = null === eU || void 0 === eU ? void 0 : eU.pins,
        TU = (0, nU.useRef)(KU);
      TU.current = KU;
      const [wU, uU] = (0, nU.useState)(null), AU = () => {
        var UU;
        const jU = pU.current;
        if (!jU) return null;
        const eU = null !== (UU = TU.current) && void 0 !== UU ? UU : jU.from;
        return ww(jU.pins, jU.from) || ww(jU.pins, eU) ? null : (qU.gameBridge.send("saveBedwarsQuickBuy", {
          pins: jU.pins
        }), eU)
      }, lU = () => {
        const UU = AU();
        UU && uU(UU), OU(null)
      }, JU = null !== eU;
      (0, nU.useEffect)((() => {
        !JU && pU.current && lU()
      }), [JU]), (0, nU.useEffect)((() => () => {
        AU()
      }), []);
      const WU = null !== wU && void 0 !== KU && ww(KU, wU);
      return wU && !WU && uU(null), {
        editable: eU,
        saving: WU,
        draft: null !== (jU = null === FU || void 0 === FU ? void 0 : FU.pins) && void 0 !== jU ? jU : null,
        setDraft: UU => {
          OU((jU => jU && {
            from: jU.from,
            pins: UU
          }))
        },
        start: () => {
          eU && OU({
            from: eU.pins,
            pins: [...eU.pins]
          })
        },
        finish: lU
      }
    }

    function Xw(UU) {
      let {
        scrollerRef: jU
      } = UU;
      const eU = (0, nU.useRef)(null),
        FU = (0, nU.useRef)(null);
      (0, nU.useEffect)((() => {
        const UU = jU.current,
          nU = eU.current,
          OU = FU.current;
        if (!UU || !nU || !OU) return;
        const pU = () => {
          const jU = UU.clientHeight / Math.max(1, UU.scrollHeight);
          nU.classList.toggle("BedwarsShopScrollbarIdle", UU.scrollHeight - UU.clientHeight <= 1);
          const eU = Math.max(28, Math.round(nU.clientHeight * Math.min(1, jU))),
            FU = Math.max(1, UU.scrollHeight - UU.clientHeight);
          OU.style.height = `${eU}px`, OU.style.transform = `translateY(${Math.round((nU.clientHeight-eU)*UU.scrollTop/FU)}px)`
        };
        pU(), UU.addEventListener("scroll", pU, {
          passive: !0
        });
        const KU = new ResizeObserver(pU);
        return KU.observe(UU), UU.firstElementChild && KU.observe(UU.firstElementChild), () => {
          UU.removeEventListener("scroll", pU), KU.disconnect()
        }
      }), [jU]);
      return (0, pe.jsx)("div", {
        ref: eU,
        className: "BedwarsShopScrollbar",
        onPointerDown: UU => {
          const eU = jU.current,
            nU = FU.current;
          if (!eU || !nU || UU.target !== UU.currentTarget) return;
          const OU = UU.clientY < nU.getBoundingClientRect().top;
          eU.scrollBy({
            top: (OU ? -1 : 1) * eU.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, pe.jsx)(Fn.c, {
          level: 2,
          surface: "control",
          ref: FU,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: UU => {
            const nU = jU.current,
              OU = eU.current,
              pU = FU.current;
            if (!nU || !OU || !pU) return;
            UU.preventDefault(), UU.stopPropagation(), pU.setPointerCapture(UU.pointerId);
            const KU = UU.clientY,
              TU = nU.scrollTop,
              wU = (nU.scrollHeight - nU.clientHeight) / Math.max(1, OU.clientHeight - pU.offsetHeight),
              qU = UU => {
                nU.scrollTop = TU + (UU.clientY - KU) * wU
              },
              uU = () => {
                pU.removeEventListener("pointermove", qU), pU.removeEventListener("pointerup", uU), pU.removeEventListener("pointercancel", uU)
              };
            pU.addEventListener("pointermove", qU), pU.addEventListener("pointerup", uU), pU.addEventListener("pointercancel", uU)
          }
        })
      })
    }
    var ow = eU(39448),
      Ew = eU(4714),
      Bw = eU(39440);

    function Zw(UU) {
      let {
        currencyAmounts: jU,
        fx: eU,
        onFxEnd: nU
      } = UU;
      return (0, pe.jsx)("div", {
        className: "BedwarsShopWallet",
        children: jU && rw(Object.keys(jU)).map((UU => {
          const FU = jU[UU];
          return FU.hidden ? null : (0, pe.jsx)(Yw, {
            currency: UU,
            info: FU,
            fx: eU.filter((jU => jU.currency === UU)),
            onFxEnd: nU
          }, UU)
        }))
      })
    }

    function rw(UU) {
      const jU = UU => {
        const jU = Bw.c.indexOf(UU);
        return -1 === jU ? Bw.c.length : jU
      };
      return [...UU].sort(((UU, eU) => jU(UU) - jU(eU)))
    }

    function Yw(UU) {
      var jU;
      let {
        currency: eU,
        info: FU,
        fx: OU,
        onFxEnd: pU
      } = UU;
      const KU = (0, nU.useRef)(null),
        TU = (0, nU.useRef)(null);
      (0, Ew.k)(eU, TU);
      const wU = (0, Ew.n)(eU, FU.amount),
        qU = null === (jU = OU.findLast((UU => null === UU.amount))) || void 0 === jU ? void 0 : jU.id;
      return (0, nU.useEffect)((() => {
        var UU;
        void 0 !== qU && (null === (UU = KU.current) || void 0 === UU || UU.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [qU]), (0, pe.jsxs)(Fn.c, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: KU,
        className: en()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === wU
        }),
        title: eU,
        children: [(0, pe.jsx)(sT, {
          currency: FU,
          className: "BedwarsShopChipIcon",
          iconRef: TU
        }), (0, pe.jsx)("b", {
          children: (0, ow.e)(wU, 4)
        }), OU.map((UU => (0, pe.jsx)("i", {
          className: null === UU.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            pU(UU.id)
          },
          children: null !== UU.amount && `-${UU.amount}`
        }, UU.id)))]
      })
    }
    const Iw = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const Gw = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let hw = !1;

    function Vw() {
      return !hw
    }
    const yw = ["upgrades", "luckyUpgrades"],
      iw = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function gw(UU) {
      var jU, eU, FU;
      const {
        shopInfo: OU,
        selectedCategoryKey: pU,
        selectCategory: KU,
        canAfford: TU,
        currencyAmounts: qU,
        awaitingPurchase: uU,
        message: AU,
        renderCategoryRows: JU,
        manageLobby: WU
      } = UU, {
        t: aU
      } = (0, wU.P)(), {
        isTouchScreen: zU
      } = (0, lU.p)(["isTouchScreen"]), fU = !0 === (null === (jU = (0, qw.f)()) || void 0 === jU ? void 0 : jU.goldDot), tU = (0, nU.useContext)(Ow), HU = (0, hF.o)(Kw.d), DU = (0, Kw.b)(OU, HU), RU = (0, Kw.E)(OU, DU), LU = (0, Kw.Q)(OU, DU, HU), SU = (0, nU.useRef)(null), cU = (0, nU.useRef)(null), NU = (0, nU.useRef)(null), XU = (0, nU.useRef)(0), [oU, EU] = (0, nU.useState)(null), [BU, ZU] = (0, nU.useState)([]), [rU, YU] = (0, nU.useState)([]), IU = Nw(OU), GU = IU.draft, hU = (0, Kw.g)(OU), VU = (0, nU.useRef)(null), yU = hU.map((UU => {
        var jU;
        let {
          categoryKey: eU,
          tab: nU
        } = UU;
        return aU(null === nU ? null !== (jU = OU[eU].customTitle) && void 0 !== jU ? jU : eU : `bedwarsShop:${nU}`)
      })), iU = [...yU, WU && "manageLobby", IU.editable && "editQuickBuy", GU && "editing"].join(), gU = function(UU, jU) {
        const [eU, FU] = (0, nU.useState)(""), [OU, pU] = (0, nU.useState)("measureIcons"), KU = (0, nU.useRef)(0), [TU, wU] = (0, nU.useState)(""), qU = `${eU}|${jU}`, uU = (0, nU.useRef)(null);
        return (0, nU.useLayoutEffect)((() => {
          const jU = UU.current;
          if (!jU) return;
          const eU = new ResizeObserver((() => {
            var UU, eU;
            const nU = jU.querySelector(Iw);
            FU(`${jU.offsetWidth}:${null!==(UU=null===nU||void 0===nU?void 0:nU.offsetWidth)&&void 0!==UU?UU:0}x${null!==(eU=null===nU||void 0===nU?void 0:nU.offsetHeight)&&void 0!==eU?eU:0}`)
          }));
          return eU.observe(jU), uU.current = eU, () => {
            eU.disconnect(), uU.current = null
          }
        }), [UU]), (0, nU.useLayoutEffect)((() => {
          var jU;
          const eU = uU.current,
            nU = null === (jU = UU.current) || void 0 === jU ? void 0 : jU.querySelector(Iw);
          if (eU && nU) return eU.observe(nU), () => {
            eU.unobserve(nU)
          }
        }), [UU, jU]), (0, nU.useLayoutEffect)((() => {
          pU("measureIcons")
        }), [eU, jU]), (0, nU.useLayoutEffect)((() => {
          const jU = UU.current;
          if (jU && 0 !== jU.offsetWidth)
            if ("measureIcons" === OU) KU.current = jU.offsetHeight, pU("measureNames");
            else if ("measureNames" === OU) {
            wU(qU);
            const UU = jU.querySelector(".BedwarsShopTabs"),
              eU = jU.getBoundingClientRect().right - parseFloat(getComputedStyle(jU).paddingRight),
              nU = jU.scrollWidth > jU.clientWidth + 1 || null !== UU && UU.getBoundingClientRect().right > eU + 1;
            pU(jU.offsetHeight > KU.current || nU ? "icons" : "names")
          }
        }), [OU, eU, UU, qU]), {
          named: "names" === OU || "measureNames" === OU,
          settled: ("names" === OU || "icons" === OU) && TU === qU
        }
      }(VU, iU), QU = function(UU, jU, eU, FU, OU) {
        const [pU, KU] = (0, nU.useState)(""), [TU, wU] = (0, nU.useState)(!1);
        return (0, nU.useLayoutEffect)((() => {
          const jU = UU.current;
          if (!jU) return;
          const eU = new ResizeObserver((() => {
            KU(`${jU.offsetWidth}x${jU.offsetHeight}`)
          }));
          return eU.observe(jU), () => {
            eU.disconnect()
          }
        }), [UU]), (0, nU.useLayoutEffect)((() => {
          wU(!1)
        }), [pU, FU]), (0, nU.useLayoutEffect)((() => {
          const UU = jU.current,
            nU = eU.current;
          !TU && OU && UU && nU && UU.offsetHeight > 0 && nU.offsetHeight > UU.offsetHeight + 1 && wU(!0)
        }), [jU, eU, TU, OU, pU, FU]), TU
      }(SU, cU, NU, `${LU}|${iU}`, gU.settled), CU = null === (eU = hU.find((UU => UU.categoryKey === pU))) || void 0 === eU ? void 0 : eU.tab, mU = (0, Kw.u)(null !== CU && void 0 !== CU ? CU : null), kU = OU[pU].items, sU = (0, Kw.j)(kU), bU = (0, Kw.K)(kU), MU = (0, Kw.P)(OU, pU, HU), xU = UU => TU(UU, (0, Pp.b)(UU, null)), vU = UU => UU.currency ? null === qU || void 0 === qU ? void 0 : qU[UU.currency] : void 0, PU = (0, nU.useRef)({
        props: UU,
        items: kU,
        selectedTab: CU
      });
      PU.current = {
        props: UU,
        items: kU,
        selectedTab: CU
      }, (0, nU.useEffect)((() => {
        var UU;
        null === (UU = cU.current) || void 0 === UU || UU.scrollTo({
          top: 0
        }), EU(null)
      }), [pU]), (0, pw.b)((UU => !zU && iw.includes(UU.code) && !UU.ctrlKey && !UU.altKey && !UU.metaKey && !(0, Fw.isTypingInInput)()), (UU => {
        var jU, eU;
        (UU.stopPropagation(), UU.repeat) || (null === (jU = cU.current) || void 0 === jU || null === (eU = jU.querySelector(`.BedwarsTile[data-key-code="${UU.code}"]`)) || void 0 === eU || eU.click())
      }));
      const dU = UU => {
          ZU((jU => [...jU, UU]))
        },
        Uj = {
          attempt: (UU, jU, eU) => {
            const {
              props: nU,
              items: FU,
              selectedTab: OU
            } = PU.current, pU = FU[UU];
            if (!pU) return !1;
            if (eU && nU.awaitingPurchase) return !0;
            const KU = (0, Pp.b)(pU, null),
              TU = (0, Kw.N)(pU, nU.canAfford(pU, KU));
            if ("buy" !== TU) return jU.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === TU && pU.currency && dU({
              id: XU.current++,
              currency: pU.currency,
              amount: null
            }), !1;
            nU.buy(UU, pU), jU.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), pU.currency && KU > 0 && dU({
              id: XU.current++,
              currency: pU.currency,
              amount: KU
            });
            const wU = jU.querySelector(".BedwarsTileArtBox");
            if (wU && OU && !yw.includes(OU)) {
              const UU = wU.getBoundingClientRect(),
                jU = {
                  id: XU.current++,
                  item: pU,
                  left: UU.left,
                  top: UU.top,
                  size: UU.width,
                  drop: window.innerHeight - UU.top
                };
              YU((UU => [...UU, jU]))
            }
            return !0
          },
          showTip: (UU, jU) => {
            if (null === UU || null === jU) return void EU(null);
            const eU = jU.getBoundingClientRect();
            EU({
              itemKey: UU,
              left: eU.left + eU.width / 2,
              top: eU.top,
              bottom: eU.bottom
            })
          }
        },
        jj = (UU, jU, eU) => {
          var nU;
          const FU = kU[jU];
          return (0, pe.jsx)(zw, {
            itemKey: jU,
            keyCode: null !== (nU = iw[eU]) && void 0 !== nU ? nU : null,
            touch: zU,
            item: FU,
            state: (0, Kw.N)(FU, xU(FU)),
            currency: vU(FU),
            waiting: uU,
            actions: Uj
          }, UU)
        },
        ej = IU.editable,
        nj = ej && {
          editing: null !== GU,
          disabled: IU.saving,
          toggle: () => {
            null === GU ? IU.start() : IU.finish(), KU(ej.categoryKey)
          }
        },
        Fj = oU ? kU[oU.itemKey] : void 0;
      ! function(UU, jU) {
        const eU = (0, nU.useRef)(UU);
        eU.current = UU, (0, nU.useEffect)((() => {
          const UU = () => {
            hw = eU.current, jU(null)
          };
          return window.addEventListener("pointerdown", UU, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", UU, {
              capture: !0
            }), hw = !1
          }
        }), [jU])
      }(void 0 !== Fj, EU);
      const Oj = {
        "--bwRows": RU,
        "--bwCols": DU.columns,
        "--bwTileMinW": `${DU.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, pe.jsxs)("div", {
        ref: SU,
        className: en()("BedwarsShopHost", {
          BedwarsShopTouch: zU,
          BedwarsShopScrolls: QU,
          BedwarsShopFullTiles: DU.fullTiles
        }),
        style: Oj,
        children: [(0, pe.jsxs)(Fn.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: en()("BedwarsShop", {
            BedwarsShopEditing: GU
          }),
          children: [(0, pe.jsxs)("header", {
            ref: VU,
            className: "BedwarsShopHead",
            children: [(0, pe.jsx)(Sw, {
              tabs: hU,
              labels: yU,
              named: gU.named,
              selectedCategoryKey: pU,
              selectCategory: KU,
              traderDot: fU,
              disabled: UU => {
                let {
                  categoryKey: jU,
                  tab: eU
                } = UU;
                return null !== GU && ! function(UU, jU) {
                  return "quickBuy" === UU || Object.values(jU).some((UU => {
                    var jU;
                    return void 0 !== (null === (jU = UU.bedwars) || void 0 === jU ? void 0 : jU.pin)
                  }))
                }(eU, OU[jU].items)
              },
              editKey: nj,
              manageLobby: WU
            }), GU && ej && nj && (0, pe.jsx)(uw, {
              count: GU.length,
              max: ej.maxPins,
              canReset: !ww(GU, ej.defaults),
              onReset: () => {
                IU.setDraft([...ej.defaults])
              },
              onDone: nj.toggle
            }), !GU && (0, pe.jsx)(Zw, {
              currencyAmounts: qU,
              fx: BU,
              onFxEnd: UU => {
                ZU((jU => jU.filter((jU => jU.id !== UU))))
              }
            }), (0, pe.jsx)("div", {
              ref: tU,
              className: "BedwarsShopClose"
            })]
          }), (0, pe.jsxs)(Fn.c, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": LU
            },
            children: [(0, pe.jsx)("div", {
              ref: NU,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, pe.jsx)("div", {
              ref: cU,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                EU(null)
              },
              children: (0, pe.jsxs)("div", {
                className: en()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, Kw.m)(kU)
                }),
                children: [mU && (0, pe.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: JU()
                }), sU.length > 0 && (0, pe.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": sU.length
                  },
                  children: sU.map(((UU, jU) => {
                    let {
                      stat: eU,
                      itemKey: nU
                    } = UU;
                    return jj(eU, nU, jU)
                  }))
                }), GU && ej && !mU && (0, pe.jsx)(Hw, {
                  shopInfo: OU,
                  categoryKey: pU,
                  editable: ej,
                  draft: GU,
                  setDraft: IU.setDraft,
                  touch: zU,
                  tileStateOf: UU => (0, Kw.N)(UU, xU(UU)),
                  currencyOf: vU,
                  keyCodes: iw
                }, pU), !GU && !mU && (0, pe.jsx)("div", {
                  className: en()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== MU
                  }),
                  style: null === MU ? void 0 : {
                    "--bwGridRows": MU
                  },
                  children: bU.map(((UU, jU) => jj(UU, UU, sU.length + jU)))
                })]
              })
            }), (0, pe.jsx)(Xw, {
              scrollerRef: cU
            })]
          }), AU]
        }), oU && Fj && (0, pe.jsxs)(Fn.c, {
          level: 3,
          surface: "page",
          className: en()("BedwarsShopTip", {
            BedwarsShopTipBelow: oU.top < 120
          }),
          style: {
            "--bwTipX": `${oU.left}px`,
            top: oU.top < 120 ? oU.bottom : oU.top
          },
          children: [(0, pe.jsx)("b", {
            children: (0, pe.jsx)(KK.c, {
              text: null !== (FU = Fj.customTitle) && void 0 !== FU ? FU : oU.itemKey
            })
          }), (0, pe.jsx)(KK.c, {
            text: Fj.description
          })]
        }), rU.map((UU => (0, pe.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: UU.left,
            top: UU.top,
            width: UU.size,
            height: UU.size,
            "--bwDrop": `${UU.drop}px`
          },
          onAnimationEnd: () => {
            YU((jU => jU.filter((jU => jU.id !== UU.id))))
          },
          children: UU.item.image && (0, pe.jsx)(nK, {
            item: UU.item
          })
        }, UU.id)))]
      })
    }

    function Qw(UU) {
      let {
        currency: jU,
        info: eU,
        smaller: FU,
        show: OU
      } = UU;
      const pU = (0, nU.useRef)(null);
      (0, Ew.k)(jU, pU, OU);
      const KU = (0, Ew.n)(jU, eU.amount);
      return (0, pe.jsxs)("div", {
        className: en()("ShopCurrencyDiv", {
          SmallText: FU
        }),
        children: [(0, pe.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, pe.jsx)("div", {
            ref: pU,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: eU.iconColour
            },
            children: (0, pe.jsx)(kT, {
              iconName: eU.icon
            })
          }), "\xa0", (0, ow.e)(KU, 6)]
        }), void 0 !== eU.subtext && eU.subtext.length > 0 && (0, pe.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, pe.jsx)(KK.c, {
            text: eU.subtext
          })
        })]
      })
    }
    class Cw {
      constructor(UU) {
        this.info = UU
      }
      static fromShopInfo(UU) {
        const jU = {};
        for (const eU in UU) {
          const nU = !0 === UU[eU].redDot && !0 !== UU[eU].forceRemoveRedDot;
          jU[eU] = {
            redDot: nU,
            items: {}
          };
          for (const FU in UU[eU].items) {
            const nU = UU[eU].items[FU],
              OU = !0 === nU.redDot && !0 !== nU.forceRemoveRedDot;
            jU[eU].items[FU] = {
              redDot: OU
            }
          }
        }
        return new Cw(jU)
      }
      anyCategoryHasRedDots() {
        for (const UU in this.info)
          if (this.categoryHasRedDot(UU)) return !0;
        return !1
      }
      doesCategoryExist(UU) {
        return !(0, fU.I)(this.info[UU])
      }
      categoryHasRedDot(UU) {
        return !0 === this.info[UU].redDot
      }
      updateCategoryRedDot(UU, jU) {
        this.info[UU].redDot = jU
      }
      doesItemExist(UU, jU) {
        return this.doesCategoryExist(UU) && !(0, fU.I)(this.info[UU].items[jU])
      }
      itemHasRedDot(UU, jU) {
        return !0 === this.info[UU].items[jU].redDot
      }
      updateItemRedDot(UU, jU, eU) {
        this.info[UU].items[jU].redDot = eU
      }
      shallowCopy() {
        return new Cw(this.info)
      }
    }

    function mw(UU, jU) {
      return `${UU}\x1f${jU}`
    }

    function kw(UU, jU, eU) {
      const nU = Cw.fromShopInfo(UU);
      for (const KU in UU) {
        var FU;
        if (eU.doesCategoryExist(KU)) {
          (null === (FU = jU[KU]) || void 0 === FU ? void 0 : FU.redDot) === UU[KU].redDot && nU.updateCategoryRedDot(KU, eU.categoryHasRedDot(KU));
          for (const FU in UU[KU].items) {
            var OU, pU;
            eU.doesItemExist(KU, FU) && ((null === (OU = jU[KU]) || void 0 === OU || null === (pU = OU.items[FU]) || void 0 === pU ? void 0 : pU.redDot) === UU[KU].items[FU].redDot && nU.updateItemRedDot(KU, FU, eU.itemHasRedDot(KU, FU)))
          }
        }
      }
      return nU
    }

    function sw(UU, jU, eU, nU, FU) {
      if (null !== jU && !nU) return jU;
      if (null === eU || !UU[eU] || FU && !nU) {
        const jU = (0, Kw.l)(UU);
        return jU.length > 0 ? jU[0] : null
      }
      return eU
    }

    function bw(UU, jU, eU) {
      if ((0, fU.I)(UU) || 0 === Object.keys(UU).length) return {
        shopInfo: {},
        redDotInfo: Cw.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: nU,
        autoSelectCategory: FU
      } = function(UU) {
        const jU = tU.siteUsedData[tU.siteUsed].adConfig.showRewardedAds,
          eU = {};
        let nU = null;
        for (const FU in UU) {
          const OU = UU[FU],
            pU = {};
          let KU = !1;
          for (const UU in OU.items) {
            const eU = OU.items[UU];
            (0, Pp.m)(eU, jU) && (pU[UU] = eU, KU = !0)
          }
          KU && (eU[FU] = {
            ...OU,
            items: pU
          }, !0 === OU.autoSelectCategory && (nU = FU))
        }
        return {
          shopInfo: eU,
          autoSelectCategory: nU
        }
      }(UU);
      return {
        shopInfo: nU,
        redDotInfo: kw(nU, jU.shopInfo, jU.redDotInfo),
        selectedCategoryKey: sw(nU, FU, jU.selectedCategoryKey, eU, (0, Kw.q)(nU) && !(0, Kw.q)(jU.shopInfo))
      }
    }

    function Mw(UU, jU, eU, nU, FU) {
      const OU = {},
        pU = (UU, jU, pU, KU) => {
          var TU, wU;
          const qU = mw(UU, jU),
            uU = null !== (TU = eU[qU]) && void 0 !== TU ? TU : eU[jU];
          if (null !== (wU = KU.userInput) && void 0 !== wU && wU.type) switch (KU.userInput.type) {
            case "dropdown": {
              var AU;
              const UU = !uU || !KU.userInput.dropdownOptions.some((UU => (0, Pp.f)(UU) === uU)),
                jU = KU.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === pU || void 0 === pU || null === (AU = pU.userInput) || void 0 === AU ? void 0 : AU.type) || JSON.stringify(pU.userInput.dropdownOptions) !== JSON.stringify(KU.userInput.dropdownOptions)),
                eU = KU.userInput,
                nU = !(0, fU.I)(eU.initialValue) && eU.dropdownOptions.some((UU => (0, Pp.f)(UU) === eU.initialValue));
              var lU;
              if (UU || jU)
                if (nU) OU[qU] = null !== (lU = KU.userInput.initialValue) && void 0 !== lU ? lU : null;
                else KU.userInput.dropdownOptions.length > 0 ? OU[qU] = (0, Pp.f)(KU.userInput.dropdownOptions[0]) : OU[qU] = null;
              else OU[qU] = uU;
              return
            }
            case "text":
            case "number":
              var JU, WU, aU;
              if ((null === pU || void 0 === pU ? void 0 : pU.userInput) !== KU.userInput) OU[qU] = null !== (JU = null !== (WU = KU.userInput.initialValue) && void 0 !== WU ? WU : uU) && void 0 !== JU ? JU : "";
              else OU[qU] = null !== (aU = null !== uU && void 0 !== uU ? uU : KU.userInput.initialValue) && void 0 !== aU ? aU : "";
              return;
            case "color":
              var zU, tU, HU;
              if ((null === pU || void 0 === pU ? void 0 : pU.userInput) !== KU.userInput) OU[qU] = null !== (zU = null !== (tU = KU.userInput.initialValue) && void 0 !== tU ? tU : uU) && void 0 !== zU ? zU : "#000000";
              else OU[qU] = null !== (HU = null !== uU && void 0 !== uU ? uU : KU.userInput.initialValue) && void 0 !== HU ? HU : "#000000";
              return;
            case "player": {
              const UU = (0, Pp.j)(nU, FU, KU.userInput);
              return void(uU && UU.includes(uU) ? OU[qU] = uU : OU[qU] = UU.length > 0 ? UU[0] : null)
            }
          }
        };
      for (const TU in UU)
        for (const eU in UU[TU].items) {
          var KU;
          const nU = UU[TU].items[eU];
          pU(TU, eU, null === (KU = jU[TU]) || void 0 === KU ? void 0 : KU.items[eU], nU)
        }
      return OU
    }
    const xw = (0, nU.memo)((function(UU) {
      let {
        show: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), FU = (0, dn.h)("players", Uq), OU = (0, dn.h)("players", jq), pU = (0, AK.e)(), [TU, uU] = (0, nU.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: Cw.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), AU = (0, nU.useRef)(""), lU = (0, nU.useRef)(null), WU = (0, nU.useRef)(0), fU = (0, nU.useRef)(void 0), tU = (0, nU.useRef)(null), HU = (0, nU.useRef)(TU), DU = (0, nU.useRef)(null), RU = (0, nU.useRef)(!1), LU = TU.redDotInfo.anyCategoryHasRedDots(), [SU, cU] = (0, nU.useState)(null), NU = (0, nU.useRef)(!1);
      let XU = !1,
        oU = 0,
        EU = 0;
      if (TU.currencyAmounts) {
        for (const UU in TU.currencyAmounts) {
          var BU;
          const jU = TU.currencyAmounts[UU];
          jU.hidden || (oU++, (null === (BU = jU.subtext) || void 0 === BU ? void 0 : BU.length) > 0 && EU++)
        }
        XU = oU + EU > 4
      }(0, nU.useEffect)((() => {
        YF.m.Au("showShopIconRedDot", LU, !0)
      }), [LU]), (0, nU.useEffect)((() => {
        qU.gameBridge.send("setShopOpen", jU), jU || (clearTimeout(fU.current), uU((UU => UU.awaitingPurchase ? {
          ...UU,
          awaitingPurchase: !1
        } : UU)))
      }), [jU]), (0, nU.useEffect)((() => () => {
        qU.gameBridge.send("setShopOpen", !1), clearTimeout(fU.current)
      }), []), (0, nU.useEffect)((() => {
        var UU;
        HU.current = TU, (0, qw.d)((null !== (UU = DU.current) && void 0 !== UU ? UU : TU).shopInfo, TU.currencyAmounts)
      }), [TU]), (0, nU.useEffect)((() => {
        if (null === SU) return;
        return (0, qK.c)("pointerdown", (UU => {
          const jU = UU.target;
          null !== jU && void 0 !== jU && jU.closest(".ShopItem") || cU(null)
        }))
      }), [SU]);
      const ZU = UU => {
          uU((jU => ({
            ...jU,
            ...UU
          })))
        },
        rU = UU => {
          var jU;
          clearTimeout(null === (jU = TU.onBoughtInfo) || void 0 === jU ? void 0 : jU.timeout);
          const eU = setTimeout((() => {
            ZU({
              onBoughtInfo: null
            })
          }), JK.b);
          AU.current = UU, ZU({
            onBoughtInfo: {
              text: UU,
              timeout: eU,
              categoryKey: lU.current
            }
          })
        },
        YU = UU => {
          const jU = bw(UU, TU, !0);
          return (0 === Object.keys(jU.shopInfo).length || RU.current && !(0, Kw.q)(jU.shopInfo)) && JU.d.closePage(zU.q.SHOP), {
            ...jU,
            userInputsPerItem: Mw(jU.shopInfo, TU.shopInfo, TU.userInputsPerItem, FU, OU)
          }
        },
        IU = () => {
          var UU;
          return null !== (UU = DU.current) && void 0 !== UU ? UU : TU
        },
        GU = UU => {
          const jU = IU(),
            eU = bw(UU, jU, !1);
          DU.current = eU, (0, qw.d)(eU.shopInfo, HU.current.currencyAmounts);
          const nU = eU.redDotInfo.anyCategoryHasRedDots();
          nU !== jU.redDotInfo.anyCategoryHasRedDots() && YF.m.Au("showShopIconRedDot", nU, !0)
        },
        hU = () => {
          const UU = DU.current;
          null !== UU && (DU.current = null, uU((jU => {
            const eU = Mw(UU.shopInfo, jU.shopInfo, jU.userInputsPerItem, FU, OU);
            return {
              ...jU,
              ...UU,
              userInputsPerItem: eU
            }
          })))
        },
        VU = (UU, jU, eU) => {
          const nU = TU.selectedCategoryKey,
            FU = mw(nU, UU),
            OU = null !== eU && void 0 !== eU ? eU : TU.userInputsPerItem[FU],
            pU = {
              categoryKey: nU,
              itemKey: UU,
              userInput: OU
            };
          if (lU.current = nU, jU.isRewardedAd) {
            if (Date.now() - WU.current < 5e3) return;
            (0, rn.ib)((() => {
              var eU, nU, OU;
              console.log("bought rewarded ad");
              const KU = DU.current,
                TU = (null !== KU && void 0 !== KU ? KU : HU.current).shopInfo,
                wU = pU.categoryKey ? null === (eU = TU[pU.categoryKey]) || void 0 === eU ? void 0 : eU.items[UU] : null;
              if (!wU || !wU.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (nU = jU.userInput) || void 0 === nU ? void 0 : nU.type) === (null === wU || void 0 === wU || null === (OU = wU.userInput) || void 0 === OU ? void 0 : OU.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: uU,
                userInputsPerItem: AU
              } = HU.current, lU = gU.current;
              pU.userInput = (null === KU ? AU : Mw(KU.shopInfo, uU, AU, lU.playerIds, lU.localPlayerId))[FU], qU.gameBridge.send("buyShopItem", pU), jU.onBoughtMessage && rU(jU.onBoughtMessage)
            })), WU.current = Date.now()
          } else {
            qU.gameBridge.send("buyShopItem", pU), ZU({
              awaitingPurchase: !0
            }), clearTimeout(fU.current), fU.current = setTimeout((() => {
              tU.current = null, ZU({
                awaitingPurchase: !1
              })
            }), 1e3);
            const UU = (0, Pp.b)(jU, OU);
            if (tU.current = null, !isNaN(UU) && (0, JK.h)(TU.currencyAmounts, jU.currency)) {
              0 !== UU && (tU.current = {
                currency: jU.currency,
                amountBefore: TU.currencyAmounts[jU.currency].amount
              });
              const eU = {
                ...TU.currencyAmounts
              };
              eU[jU.currency].amount -= UU, ZU({
                currencyAmounts: eU
              })
            }
            jU.onBoughtMessage && rU(jU.onBoughtMessage)
          }
        },
        yU = (UU, jU) => {
          if (null === jU || !UU.shopInfo[jU]) return UU;
          let eU = UU.redDotInfo;
          return eU.categoryHasRedDot(jU) && (eU.updateCategoryRedDot(jU, !1), eU = eU.shallowCopy()), {
            ...UU,
            selectedCategoryKey: jU,
            redDotInfo: eU
          }
        },
        iU = UU => {
          hU(), uU((jU => yU(jU, UU)))
        };
      (0, aU.f)(uK.l, (() => {
        hU(), uU((UU => {
          const jU = (0, uK.n)((0, Kw.l)(UU.shopInfo), UU.selectedCategoryKey, (jU => (0, uK.k)(UU.shopInfo[jU].items)));
          return jU === UU.selectedCategoryKey ? UU : yU(UU, jU)
        }))
      })), (0, aU.f)("showShopFromServer", (UU => {
        let {
          toggle: eU,
          Aj: nU
        } = UU;
        const FU = 0 !== Object.keys(IU().shopInfo).length;
        nU && iU(nU), !FU || eU && jU ? JU.d.closePage(zU.q.SHOP) : JU.d.openPage(zU.q.SHOP)
      })), (0, aU.f)(JK.j, (UU => {
        iU(UU), JU.d.openPage(zU.q.SHOP)
      })), (0, aU.f)("closeShopOnDamaged", (() => {
        jU && JU.d.close()
      })), (0, aU.f)("overShopInfo", (UU => {
        rU(UU)
      })), (0, KU.f)("currencyAmounts", (UU => {
        var jU;
        const eU = tU.current;
        eU && (null === UU || void 0 === UU || null === (jU = UU[eU.currency]) || void 0 === jU ? void 0 : jU.amount) === eU.amountBefore ? ZU({
          currencyAmounts: UU
        }) : (tU.current = null, ZU({
          currencyAmounts: UU,
          awaitingPurchase: !1
        }))
      })), (0, KU.f)("shopInfo", (UU => {
        jU ? ZU({
          ...YU(UU),
          awaitingPurchase: !1
        }) : GU(UU)
      })), (0, nU.useLayoutEffect)((() => {
        jU && (RU.current = (0, Kw.q)(IU().shopInfo), hU())
      }), [jU]);
      const gU = (0, nU.useRef)({
        playerIds: FU,
        localPlayerId: OU
      });
      (0, nU.useEffect)((() => {
        gU.current.playerIds === FU && gU.current.localPlayerId === OU || (gU.current = {
          playerIds: FU,
          localPlayerId: OU
        }, jU ? uU((UU => {
          const jU = YU(UU.shopInfo);
          return {
            ...UU,
            ...jU
          }
        })) : GU(IU().shopInfo))
      }), [FU, OU]);
      const QU = TU.selectedCategoryKey,
        CU = (0, tT.c)(),
        mU = (UU, jU) => (0, JK.e)(TU.currencyAmounts, UU, jU),
        kU = (UU, jU) => {
          var eU, nU, FU;
          const OU = mw(QU, UU),
            pU = TU.shopInfo[QU].items[UU],
            KU = CU ? pU : function(UU) {
              var jU, eU, nU, FU, OU;
              const pU = UU.ifHyperRankUnsold;
              if (!pU) return UU;
              return {
                ...UU,
                canBuy: null !== (jU = pU.canBuy) && void 0 !== jU ? jU : UU.canBuy,
                buyButtonText: null !== (eU = pU.buyButtonText) && void 0 !== eU ? eU : UU.buyButtonText,
                customTitle: null !== (nU = pU.customTitle) && void 0 !== nU ? nU : UU.customTitle,
                description: null !== (FU = pU.description) && void 0 !== FU ? FU : UU.description,
                hidden: null !== (OU = pU.hidden) && void 0 !== OU ? OU : UU.hidden
              }
            }(pU);
          if (KU.hidden) return null;
          const wU = TU.userInputsPerItem[OU],
            qU = (0, Pp.b)(KU, wU),
            uU = mU(KU, qU),
            AU = KU.enchant,
            lU = AU ? (0, te.sb)(null !== (eU = KU.customTitle) && void 0 !== eU ? eU : UU, {
              colour: te.mb[AU.tier]
            }) : null !== (nU = KU.customTitle) && void 0 !== nU ? nU : UU,
            JU = jU => {
              const eU = null !== jU && void 0 !== jU ? jU : wU,
                nU = void 0 !== jU ? (0, Pp.b)(KU, jU) : qU;
              mU(KU, nU) && null !== eU && VU(UU, KU, jU);
              let FU = TU.redDotInfo;
              FU.itemHasRedDot(QU, UU) && (FU.updateItemRedDot(QU, UU, !1), FU = FU.shallowCopy()), ZU({
                redDotInfo: FU
              })
            };
          return KU.hyperRankOffer && !KU.userInput ? (0, pe.jsx)(TK.c, {
            title: lU,
            buttonText: KU.buyButtonText,
            onClick: () => {
              JU()
            }
          }, OU) : (0, pe.jsxs)(Fn.c, {
            level: 3,
            size: "medium",
            interactive: !KU.userInput && uU,
            className: en()("ShopItem", {
              ShopItemNoInput: !KU.userInput,
              ShopItemNoInputCanBuy: !KU.userInput && uU,
              ShopItemNoInputSelected: KU.isSelected,
              ShopItemEnchant: !!AU
            }),
            "data-pad-focusable": !KU.userInput || void 0,
            "data-pad-unavailable": !KU.userInput && !uU || void 0,
            "data-pad-repeat": null !== (FU = (0, uK.c)(KU)) && void 0 !== FU ? FU : void 0,
            "data-pad-repeat-wait": TU.awaitingPurchase || void 0,
            onClick: () => {
              if (AU && NU.current) {
                if (SU !== OU) return void cU(OU);
                cU(null)
              }
              KU.userInput || JU()
            },
            onPointerDown: UU => {
              AU && (NU.current = (0, UK.n)(UU))
            },
            onPointerEnter: UU => {
              AU && !(0, UK.n)(UU) && cU(OU)
            },
            onPointerLeave: UU => {
              AU && !(0, UK.n)(UU) && cU((UU => UU === OU ? null : UU))
            },
            style: {
              zIndex: Object.keys(TU.shopInfo[QU].items).length - jU
            },
            children: [TU.redDotInfo.itemHasRedDot(QU, UU) && (0, pe.jsx)(OK.b, {
              top: "-6px",
              right: "-6px"
            }), KU.badge && (0, pe.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, pe.jsx)("div", {
                className: en()("ShopBadgeMain", KU.badge.type),
                children: (0, pe.jsx)(KK.c, {
                  text: KU.badge.text
                })
              })
            }), (0, pe.jsx)("div", {
              className: "ShopItemLeft",
              children: KU.image && (0, pe.jsx)(nK, {
                item: KU,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, pe.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, pe.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, pe.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, pe.jsx)(KK.c, {
                    text: lU
                  })
                }), (0, pe.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, pe.jsx)(KK.c, {
                    text: KU.description
                  })
                })]
              }), KU.userInput && (0, pe.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: UU => {
                  UU.stopPropagation()
                },
                children: [(0, pe.jsx)(Pw, {
                  item: KU,
                  currInput: wU,
                  updateInput: jU => {
                    ((UU, jU, eU) => {
                      const nU = mw(UU, jU),
                        FU = {
                          ...TU.userInputsPerItem
                        };
                      FU[nU] = eU, ZU({
                        userInputsPerItem: FU
                      })
                    })(QU, UU, jU)
                  },
                  onSubmit: UU => {
                    JU(UU)
                  }
                }), ("dropdown" !== KU.userInput.type || !KU.userInput.autoSubmit) && (0, pe.jsx)(dj.f, {
                  className: "ItemCostButton",
                  disabled: !uU && null !== wU,
                  onClick: () => {
                    JU()
                  },
                  children: (0, pe.jsx)(vw, {
                    item: KU,
                    cost: qU,
                    currencyAmounts: TU.currencyAmounts
                  })
                })]
              })]
            }), !KU.userInput && (0, pe.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, pe.jsx)(vw, {
                item: KU,
                cost: qU,
                currencyAmounts: TU.currencyAmounts
              })
            }), AU && SU === OU && (0, pe.jsxs)(Fn.c, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, pe.jsx)(KK.c, {
                text: lU
              }), (0, pe.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, pe.jsx)(KK.c, {
                  text: (0, dp.b)("", AU.enchantments, AU.enchantmentData)
                })
              })]
            })]
          }, OU)
        },
        sU = function(UU) {
          for (const jU in UU)
            if (UU[jU].smp) return !0;
          return !1
        }(TU.shopInfo),
        bU = IK(TU.shopInfo, QU),
        MU = function(UU, jU) {
          var eU;
          return !!jU && !(null === (eU = UU[jU]) || void 0 === eU || !eU.loadout)
        }(TU.shopInfo, QU),
        xU = () => {
          (0, lK.i)({
            page: (0, lK.e)(),
            source: "shop"
          })
        },
        vU = (0, Kw.q)(TU.shopInfo),
        PU = vU && jU,
        dU = () => {
          var UU, eU;
          return (0, pe.jsxs)(pe.Fragment, {
            children: [(null === (UU = TU.shopInfo[QU]) || void 0 === UU ? void 0 : UU.description) && (0, pe.jsx)(Fn.c, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, pe.jsx)(KK.c, {
                text: TU.shopInfo[QU].description
              })
            }), jU && (0, pe.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, JK.m)(null === (eU = TU.shopInfo[QU]) || void 0 === eU ? void 0 : eU.items).map(((UU, jU) => kU(UU, jU)))
            })]
          })
        },
        Uj = (0, pe.jsx)("div", {
          className: en()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== TU.onBoughtInfo
          }),
          children: (0, pe.jsx)(KK.c, {
            text: AU.current
          })
        });
      return (0, pe.jsxs)(xp.e, {
        className: en()("Menu ShopBody", {
          ShopBodyBedwars: PU
        }),
        show: jU,
        children: [PU && TU.shopInfo[QU] && (0, pe.jsx)(gw, {
          shopInfo: TU.shopInfo,
          selectedCategoryKey: QU,
          selectCategory: iU,
          buy: VU,
          canAfford: mU,
          currencyAmounts: TU.currencyAmounts,
          awaitingPurchase: TU.awaitingPurchase,
          message: Uj,
          renderCategoryRows: dU,
          manageLobby: pU ? xU : null
        }), 0 !== Object.keys(TU.shopInfo).length && !vU && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, pe.jsx)(pK.b, {
              items: hT(TU.shopInfo).map((UU => {
                var jU;
                return UU === YT ? {
                  id: UU,
                  title: eU("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: UU,
                  title: eU(null !== (jU = TU.shopInfo[UU].customTitle) && void 0 !== jU ? jU : UU),
                  redDot: TU.redDotInfo.categoryHasRedDot(UU)
                }
              })),
              link: pU ? {
                faIcon: "users-gear",
                title: eU("lobbyManageEntry:manageLobby"),
                onClick: xU
              } : void 0,
              selectedItemId: MU ? YT : QU,
              onClick: UU => {
                UU !== YT ? iU(UU) : MU || iU(IT(TU.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, uK.g)(QU)
            }), (0, pe.jsx)("div", {
              className: "MenuSideBarFooter",
              children: TU.currencyAmounts && Object.keys(TU.currencyAmounts).map((UU => {
                const eU = TU.currencyAmounts[UU];
                return eU.hidden ? null : (0, pe.jsx)(Qw, {
                  currency: UU,
                  info: eU,
                  smaller: XU,
                  show: jU
                }, UU)
              }))
            })]
          }), (0, pe.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [sU && (0, pe.jsx)(BT, {
              show: jU,
              shopInfo: TU.shopInfo,
              selectedCategoryKey: QU,
              buy: (UU, jU, eU) => {
                VU(UU, jU, eU)
              },
              canAfford: mU,
              message: TU.onBoughtInfo
            }), MU && jU && (0, pe.jsxs)(pe.Fragment, {
              children: [Uj, (0, pe.jsx)(PT, {
                shopInfo: TU.shopInfo,
                selectedCategoryKey: QU,
                selectCategory: iU,
                buy: VU,
                canAfford: mU,
                currencyAmounts: TU.currencyAmounts
              })]
            }), null === bU && !MU && (0, pe.jsxs)(pe.Fragment, {
              children: [Uj, (0, pe.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, pe.jsx)("div", {
                  className: "ShopItemsInner",
                  children: dU()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function vw(UU) {
      let {
        item: jU,
        cost: eU,
        currencyAmounts: nU
      } = UU;
      const FU = !isNaN(eU) && 0 !== eU && (0, JK.h)(nU, jU.currency);
      let OU = null;
      return jU.buyButtonText ? OU = jU.buyButtonText : FU ? (OU = eU, jU.sell && (OU = -1 * eU), OU = OU.toString()) : 0 === eU ? OU = "Free" : jU.isRewardedAd && (OU = "Watch ad"), (0, fU.I)(OU) || " " === OU ? null : (0, pe.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [FU && (0, pe.jsx)("div", {
          style: {
            color: nU[jU.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, pe.jsx)(kT, {
            iconName: nU[jU.currency].icon
          })
        }), (0, pe.jsx)("div", {
          className: "BuyItemCost",
          children: (0, pe.jsx)(KK.c, {
            text: OU
          })
        })]
      })
    }

    function Pw(UU) {
      let {
        item: jU,
        currInput: eU,
        updateInput: FU,
        onSubmit: OU
      } = UU;
      const {
        t: pU
      } = (0, wU.P)(), KU = (0, nU.useRef)(null);
      if ((0, nU.useEffect)((() => {
          const UU = KU.current;
          UU && UU.value !== eU && document.activeElement !== UU && (UU.value = null !== eU && void 0 !== eU ? eU : "")
        }), [eU]), !jU.userInput) return null;
      let qU = jU.userInput;
      if (TU.featureFlags.sanitizeShopInput && "text" === jU.userInput.type && (qU = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === qU.type || "number" === qU.type) {
        var uU, AU;
        console.assert(void 0 !== eU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(jU)}`);
        const UU = "text" === qU.type && qU.wordCharsOnly;
        return (0, pe.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, pe.jsx)(ee.c, {
            className: "ShopItemUserInputText",
            placeholderText: pU(qU.placeholderText),
            defaultValue: eU,
            domRef: KU,
            onValueChange: (jU, eU) => {
              !0 === UU && (jU = (0, Aj.$)(jU)), KU.current.value = jU, FU(jU)
            },
            onEnter: OU,
            type: qU.type
          }, (null !== (uU = qU.initialValue) && void 0 !== uU ? uU : "") + (null !== (AU = qU.placeholderText) && void 0 !== AU ? AU : ""))
        })
      }
      if ("dropdown" === qU.type) {
        console.assert(void 0 !== eU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(jU)}`);
        const UU = qU.autoSubmit;
        return (0, pe.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, pe.jsx)(vn.e, {
            revealOnOpen: !0,
            options: qU.dropdownOptions.map((UU => (0, Pp.f)(UU))),
            value: eU,
            onChange: jU => {
              let {
                value: eU
              } = jU;
              FU(eU), UU && OU(eU)
            }
          })
        })
      }
      return "player" === qU.type ? (0, pe.jsx)(dw, {
        userInput: qU,
        currInput: eU,
        updateInput: FU
      }) : "color" === qU.type ? (0, pe.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, pe.jsx)("input", {
          type: "color",
          value: eU,
          onChange: UU => {
            FU(UU.target.value)
          }
        })
      }) : null
    }

    function dw(UU) {
      let {
        userInput: jU,
        currInput: eU,
        updateInput: nU
      } = UU;
      const FU = (0, dn.j)("players"),
        OU = (0, dn.j)("hiddenPlayerNames"),
        pU = (0, Pp.j)(FU.ids, FU.localId, jU);
      return (0, pe.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, pe.jsx)(vn.e, {
          revealOnOpen: !0,
          options: pU.map((UU => {
            const {
              name: jU
            } = FU.byId[UU];
            return {
              value: UU,
              label: null === jU ? "" : (0, wK.d)(jU, OU)
            }
          })),
          value: eU,
          onChange: UU => {
            let {
              value: jU
            } = UU;
            nU(jU)
          }
        })
      })
    }

    function Uq(UU) {
      let {
        ids: jU
      } = UU;
      return jU
    }

    function jq(UU) {
      let {
        localId: jU
      } = UU;
      return jU
    }
    var eq = eU(38871),
      nq = eU(39454),
      Fq = eU(39164);
    const Oq = (0, nU.lazy)((() => Promise.resolve().then((() => eU(7402))).then((UU => UU.inGameUiLoaded().then((() => ({
        default: UU.Lobbyleaderboard
      }))))))),
      pq = (0, nU.lazy)((() => eU.e(333).then((() => eU(45064))).then((UU => ({
        default: UU.LobbyManageView
      })))));

    function Kq(UU) {
      let {
        show: jU
      } = UU;
      return jU ? (0, pe.jsx)(Tq, {}) : null
    }

    function Tq() {
      const {
        t: UU
      } = (0, wU.P)(), jU = (0, AK.e)();
      return (0, pe.jsxs)(nU.Suspense, {
        fallback: (0, pe.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, pe.jsx)(je.e, {})
        }),
        children: [jU && (0, pe.jsx)(pq, {
          leaderboard: (0, pe.jsx)(Oq, {})
        }), !jU && (0, pe.jsxs)(Pj.c, {
          bleed: !0,
          children: [(0, pe.jsx)(Fq.d, {
            tabs: [{
              value: "lobby",
              icon: "trophy",
              label: UU("general:lobby")
            }],
            value: "lobby",
            ariaLabel: UU("general:lobby"),
            onChange: () => {}
          }), (0, pe.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, pe.jsx)(nq.e, {}), (0, pe.jsx)(Oq, {})]
          })]
        })]
      })
    }
    var wq = eU(1666),
      qq = eU(5228),
      uq = eU(4542);
    const Aq = (0, uq.d)() ? {
      Label: (0, nU.lazy)((() => Promise.all([eU.e(275), eU.e(320), eU.e(273), eU.e(324), eU.e(358), eU.e(357)]).then((() => eU(44955))).then((UU => ({
        default: UU.AchievementsTabLabel
      }))))),
      Shown: (0, nU.lazy)((() => Promise.all([eU.e(275), eU.e(320), eU.e(273), eU.e(324), eU.e(358), eU.e(357)]).then((() => eU(44955))).then((UU => ({
        default: UU.AchievementsTabShown
      })))))
    } : null;
    const lq = Aq && {
      Label: function(UU) {
        let {
          nameClassName: jU
        } = UU;
        const {
          Label: eU
        } = Aq;
        return (0, pe.jsx)(nU.Suspense, {
          fallback: null,
          children: (0, pe.jsx)(eU, {
            nameClassName: jU
          })
        })
      },
      Shown: function(UU) {
        let {
          children: jU
        } = UU;
        const {
          Shown: eU
        } = Aq;
        return (0, pe.jsx)(nU.Suspense, {
          fallback: jU,
          children: (0, pe.jsx)(eU, {
            children: jU
          })
        })
      }
    };
    var Jq = eU(39175),
      Wq = eU(763),
      aq = eU(4954),
      zq = eU(5750),
      fq = eU(4290),
      tq = eU(1180),
      Hq = eU(39456);
    const Dq = {
      radius: 50,
      min: 36,
      max: 70
    };

    function Rq() {
      const {
        userContext: UU
      } = (0, OU.b)(), jU = (0, nU.useRef)(null), eU = (0, zq.f)("pauseMenu"), FU = (0, tq.f)("(max-aspect-ratio: 2/3)"), [pU, KU] = (0, nU.useState)(!1), TU = (0, nU.useMemo)((() => {
        var jU;
        return {
          name: UU === pj.NULL_USER_CONTEXT ? "" : UU.getPlayerName(),
          ranks: UU.getPlayerRanks(),
          nameColour: null !== (jU = UU.getPlayerCosmetics().nameColour) && void 0 !== jU ? jU : Wq.e
        }
      }), [UU]), wU = UU.getPlayerCosmetics(), qU = JSON.stringify(wU);
      (0, nU.useEffect)((() => {
        var UU;
        null !== (UU = jU.current) && void 0 !== UU && UU.isReady() && jU.current.setAllCosmetics(wU)
      }), [qU]);
      const uU = (0, pe.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, pe.jsx)(fq.b, {
          cosmetics: wU
        })
      });
      return eU || pU ? (0, pe.jsx)("div", {
        className: "PauseMenuCharacter",
        children: uU
      }) : (0, pe.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, pe.jsx)(aq.b, {
          ref: jU,
          owner: "pauseMenu",
          nametag: TU,
          zoom: FU ? void 0 : Dq,
          loadingOutfit: wU,
          still: !(0, Hq.A)(wU),
          onReady: () => {
            jU.current.setAllCosmetics(wU)
          },
          onSetupFailed: () => {
            KU(!0)
          }
        })
      })
    }
    var Lq = eU(4388),
      Sq = eU(39461);

    function cq(UU) {
      let {
        canInvite: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), {
        shownLobbyName: nU
      } = (0, dn.j)("connectedGame"), FU = (0, Sq.d)();
      return (0, pe.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, pe.jsx)(Nq, {
          gameTitle: FU,
          lobbyName: nU
        }), jU && (0, pe.jsxs)(dj.Z, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: Lq.h,
          children: [(0, pe.jsx)(Ue.c, {
            name: "user-plus"
          }), eU("general:invite")]
        })]
      })
    }

    function Nq(UU) {
      let {
        gameTitle: jU,
        lobbyName: eU
      } = UU;
      const FU = (0, nU.useRef)(null),
        [OU, pU] = (0, nU.useState)("closed"),
        [KU, TU] = (0, nU.useState)(!1);
      (0, nU.useLayoutEffect)((() => {
        const UU = FU.current,
          jU = new ResizeObserver((() => {
            const jU = Array.from(UU.children).some((UU => UU.scrollWidth > UU.clientWidth));
            TU(jU), jU || pU("closed")
          }));
        return jU.observe(UU), () => {
          jU.disconnect()
        }
      }), [jU, eU]);
      const wU = "closed" !== OU && KU;
      return (0, pe.jsxs)("div", {
        className: en()("PauseMenuGameNames", {
          Expandable: KU
        }),
        ...KU ? (0, dj.jb)() : {},
        "aria-expanded": KU ? "open" === OU : void 0,
        onClick: KU ? () => {
          pU("open" === OU ? "closing" : "open")
        } : void 0,
        children: [(0, pe.jsxs)("div", {
          ref: FU,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === OU || void 0,
          children: [(0, pe.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === jU && (0, pe.jsx)(je.e, {}), jU]
          }), eU && (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, pe.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: eU
            })]
          })]
        }), wU && (0, pe.jsxs)("div", {
          className: en()("PauseMenuGameNamesFull", {
            Closing: "closing" === OU
          }),
          onAnimationEnd: () => {
            "closing" === OU && pU("closed")
          },
          children: [(0, pe.jsxs)("div", {
            children: [null === jU && (0, pe.jsx)(je.e, {}), jU]
          }), eU && (0, pe.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: eU
          })]
        })]
      })
    }
    var Xq = eU(1456),
      oq = eU(1433),
      Eq = eU(4093),
      Bq = eU(4587);

    function Zq() {
      const {
        t: UU
      } = (0, wU.P)();
      return (0, tU.isDiscordClient)() ? (0, pe.jsx)(dj.T, {
        onClick: () => {
          (0, rn.u)()
        },
        children: (0, pe.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, pe.jsx)(Ue.c, {
            name: "right-from-bracket"
          }), UU("settingsMenu:exitGame")]
        })
      }) : null
    }

    function rq() {
      const {
        t: UU
      } = (0, wU.P)(), {
        userContext: jU,
        isUserContextUpdating: eU
      } = (0, OU.b)(), nU = (0, We.f)({
        enabled: !eU && !jU.isLoggedIn()
      });
      return null === nU || 0 === nU.length ? null : (0, pe.jsx)(dj.f, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          JU.d.openAccountSettings()
        },
        children: (0, pe.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, pe.jsx)(Ue.c, {
            name: "triangle-exclamation"
          }), UU("auth:login")]
        })
      })
    }

    function Yq() {
      const {
        t: UU
      } = (0, wU.P)(), {
        userContext: jU,
        isUserContextUpdating: eU
      } = (0, OU.b)();
      return eU ? null : (0, pe.jsx)(dj.f, {
        padKey: "pauseMenu-profile",
        touchPressOn: "pointerup",
        onClick: () => {
          (0, Bq.c)(jU)
        },
        children: (0, pe.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, pe.jsx)(Ue.c, {
            name: "user"
          }), (0, pe.jsx)("span", {
            className: "PauseMenuIconName",
            children: UU("general:profile")
          })]
        })
      })
    }

    function Iq() {
      const {
        userContext: UU
      } = (0, OU.b)(), jU = UU.getPlayerCosmetics().profileEffect, eU = jU ? Eq.f[jU] : void 0;
      return (0, pe.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [eU && (0, pe.jsx)(eU, {
          simple: !0
        }), (0, Xq.c)().motion && (0, pe.jsx)(oq.b, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var Gq = eU(4595);

    function hq() {
      return (0, pe.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function Vq() {
      const UU = (0, Qe.C)(),
        {
          view: jU
        } = (0, zF.x)();
      return {
        shown: (0, zF.q)(jU),
        badge: null !== UU && void 0 !== UU ? UU : "ready" === (null === jU || void 0 === jU ? void 0 : jU.kind) ? "dot" : null
      }
    }

    function yq(UU) {
      let {
        badge: jU
      } = UU;
      return (0, pe.jsxs)(pe.Fragment, {
        children: ["new" === jU && (0, pe.jsx)(hq, {}), "dot" === jU && (0, pe.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var iq = eU(4318),
      gq = eU(12860);

    function Qq() {
      const {
        gameState: UU
      } = (0, lU.p)(["gameState"]), jU = (0, KU.h)("lobbyLeaderboardInfo"), eU = (0, KU.h)("lobbyManage");
      return (0, gq.f)(UU, {
        lobbyLeaderboardInfo: jU,
        lobbyManage: eU
      })
    }

    function Cq(UU) {
      let {
        action: jU
      } = UU;
      const {
        isTouchScreen: eU
      } = (0, lU.p)(["isTouchScreen"]), nU = (0, LU.v)();
      return eU && !nU ? null : (0, pe.jsx)(yO.d, {
        className: "PauseMenuKey",
        noaAction: jU,
        padHidesKey: !0
      })
    }

    function mq(UU) {
      let {
        page: jU,
        icon: eU,
        Button: nU = dj.f,
        className: FU,
        title: OU,
        analyticsClick: pU,
        padDefaultFocus: KU,
        children: TU
      } = UU;
      return (0, pe.jsx)(nU, {
        className: FU,
        title: OU,
        analyticsClick: pU,
        padDefaultFocus: KU,
        padKey: `pauseMenu-${jU}`,
        touchPressOn: "pointerup",
        onClick: () => {
          JU.d.openPage(jU)
        },
        children: (0, pe.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, pe.jsx)(Ue.c, {
            name: eU
          }), TU]
        })
      })
    }

    function kq(UU) {
      let {
        icon: jU,
        name: eU,
        padKey: nU,
        className: FU,
        analyticsClick: OU,
        onClick: pU,
        children: KU
      } = UU;
      return (0, pe.jsxs)(dj.Z, {
        className: en()("PauseMenuIconButton", FU),
        title: eU,
        analyticsClick: OU,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: nU,
        onClick: pU,
        children: [(0, pe.jsx)(Ue.c, {
          name: jU
        }), eU && (0, pe.jsx)("span", {
          className: "VisuallyHidden",
          children: eU
        }), KU && (0, pe.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: KU
        })]
      })
    }

    function sq(UU) {
      let {
        page: jU,
        labelled: eU = !1,
        ...nU
      } = UU;
      return eU ? (0, pe.jsxs)(mq, {
        page: jU,
        icon: nU.icon,
        className: nU.className,
        title: nU.name,
        analyticsClick: nU.analyticsClick,
        children: [nU.name && (0, pe.jsx)("span", {
          className: "PauseMenuIconName",
          children: nU.name
        }), nU.children]
      }) : (0, pe.jsx)(kq, {
        ...nU,
        padKey: `pauseMenu-${jU}`,
        onClick: () => {
          JU.d.openPage(jU)
        }
      })
    }

    function bq(UU) {
      let {
        show: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), {
        gameState: nU
      } = (0, lU.p)(["gameState"]), FU = (0, Qp.l)(), OU = Vq(), pU = (0, iq.u)().length > 0, qU = !!(0, KU.h)("canCustomiseChar"), uU = (0, iq.r)(), AU = Qq(), WU = (0, iq.o)(), aU = "inGame" === nU, fU = !aU || qU, tU = lq && (0, pe.jsx)(sq, {
        page: zU.z,
        icon: "trophy",
        labelled: !aU,
        children: (0, pe.jsx)(lq.Label, {
          nameClassName: aU ? "VisuallyHidden" : "PauseMenuIconName"
        })
      }), HU = tU && lq && (0, pe.jsx)(lq.Shown, {
        children: tU
      });
      return (0, pe.jsxs)("div", {
        className: en()("PauseMenuScroll", {
          PauseMenuHub: !aU
        }),
        style: jU ? void 0 : {
          display: "none"
        },
        children: [!aU && (0, pe.jsx)(Iq, {}), (0, pe.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, pe.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, pe.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, pe.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, pe.jsx)(je.e, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), aU && (0, pe.jsx)(cq, {
                canInvite: pU
              })]
            }), aU && (0, pe.jsx)(dj.o, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                JU.d.close(), (0, wq.z)(wq.d)
              },
              children: (0, pe.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, pe.jsx)(Ue.c, {
                  name: "play"
                }), eU("general:resume")]
              })
            }), OU.shown && (0, pe.jsxs)(mq, {
              page: zU.q.COSMETIC_SHOP,
              icon: "store",
              Button: dj.M,
              children: [eU("store:title"), (0, pe.jsx)(yq, {
                badge: OU.badge
              })]
            }), (0, pe.jsx)(mq, {
              page: zU.q.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !aU,
              children: eU("general:settings")
            }), aU && (0, pe.jsx)(Jq.b, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !aU && (0, pe.jsx)(rq, {}), !aU && (0, pe.jsx)(Zq, {}), (0, pe.jsxs)("div", {
              className: en()("PauseMenuIconRow", {
                PauseMenuIconRowLabelled: !aU
              }),
              children: [!aU && HU, aU && TU.featureFlags.useSocialFeatures && (0, pe.jsx)(sq, {
                page: zU.q.SOCIAL,
                icon: "user-group",
                name: eU("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, pe.jsx)(Gq.d, {})
              }), FU && (0, pe.jsx)(sq, {
                page: zU.q.SEASON_PASS,
                icon: "ticket-perforated",
                name: aU ? (0, qq.N)(eU, FU.seasonId) : eU("seasonPass:title"),
                className: en()({
                  PauseMenuChristmasButton: !aU && (0, Xq.c)().theme
                }),
                labelled: !aU
              }), aU && HU, !aU && (0, pe.jsx)(Yq, {}), AU && (0, pe.jsx)(kq, {
                icon: iq.m.icon,
                name: eU("general:lobby"),
                padKey: `pauseMenu-${zU.q.LOBBY_LEADERBOARD}`,
                onClick: iq.m.open
              }), aU && uU && (0, pe.jsx)(kq, {
                icon: iq.n.icon,
                name: eU("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: iq.n.open
              }), aU && WU && (0, pe.jsx)(kq, {
                icon: WU.icon,
                name: eU("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: WU.open
              })]
            })]
          }), (0, pe.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [jU && (0, pe.jsx)(Rq, {}), fU && (0, pe.jsxs)(mq, {
              page: zU.q.CUSTOMISATION,
              icon: "shirt",
              children: [eU("general:customize"), (0, pe.jsx)(Cq, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })]
      })
    }
    eU(4739);
    var Mq = eU(5099),
      xq = eU(2089),
      vq = eU(4242),
      Pq = eU(4763),
      dq = eU(1982),
      Uu = eU(4923),
      ju = eU(4772),
      eu = eU(5165),
      nu = eU(3387),
      Fu = eU(5327),
      Ou = eU(3380),
      pu = eU(7410),
      Ku = eU(966),
      Tu = eU(3214),
      wu = eU(4791);
    const qu = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var uu = eU(3321),
      Au = eU(5320),
      lu = eU(5334),
      Ju = eU(5294),
      Wu = eU(2105),
      au = eU(6726),
      zu = eU(6177),
      fu = eU(5738);

    function tu(UU) {
      let {
        wearer: jU
      } = UU;
      return (0, pe.jsx)(fu.c, {
        className: "HyperRankShowcase",
        wearer: jU,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Hu = eU(5273),
      Du = eU(3332);
    const Ru = eU.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Lu() {
      (0, Du.k)(Ru, {
        lowPriority: !1
      })
    }

    function Su() {
      const {
        t: UU
      } = (0, wU.P)(), [jU, eU] = (0, nU.useState)("starting"), FU = (0, nU.useRef)(null), OU = (0, Yn.d)(), pU = (0, nU.useRef)(null), KU = (0, nU.useCallback)((() => {
        const UU = FU.current;
        null !== UU.error && UU.load();
        const jU = UU.play();
        pU.current = jU, jU.catch((UU => {
          (0, au.b)("Failed to play Super Rank video", UU), OU.current && pU.current === jU && eU("failed")
        }))
      }), [OU]);
      return (0, nU.useEffect)((() => {
        const UU = FU.current;
        let jU;

        function eU() {
          clearTimeout(jU), jU = setTimeout(KU, 3e3)
        }
        return KU(), UU.addEventListener("ended", eU), () => {
          clearTimeout(jU), UU.removeEventListener("ended", eU)
        }
      }), [KU]), (0, pe.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, pe.jsx)("video", {
          ref: FU,
          src: `${Oj.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Ru,
          muted: !0,
          playsInline: !0,
          controls: "playing" === jU,
          onPlaying: () => {
            eU("playing")
          },
          onError: () => {
            eU("failed")
          }
        }), ("failed" === jU || "loading" === jU) && (0, pe.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, pe.jsx)(dj.f, {
            ariaLabel: UU("general:play"),
            loading: "loading" === jU,
            onClick: () => {
              eU("loading"), KU()
            },
            touchPressOn: "pointerup",
            children: (0, pe.jsx)(Ue.c, {
              name: "play"
            })
          })
        })]
      })
    }

    function cu(UU) {
      let {
        tierId: jU,
        wearer: eU,
        onBack: nU,
        cta: FU,
        recipient: OU,
        afterCta: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)(), TU = "hyper" === (0, De.j)(jU).look;
      return (0, pe.jsxs)("div", {
        className: en()("StoreSuperRankDetail", {
          StoreHyperRankDetail: TU
        }),
        children: [(0, pe.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, pe.jsx)(dj.c, {
            className: "StoreDetailBackButton",
            onClick: nU,
            padBack: !0,
            showPress: !0,
            children: KU("general:back")
          }), (0, pe.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, pe.jsx)(De.c, {
              tierId: jU
            })
          }), OU]
        }), (0, pe.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [TU && (0, pe.jsx)(tu, {
            wearer: eU
          }), !TU && (0, pe.jsx)(Su, {}), (0, pe.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [TU && (0, pe.jsx)(Hu.e, {}), !TU && (0, pe.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, pe.jsx)(zu.e, {
                tierId: jU
              })
            }), (0, pe.jsxs)("div", {
              className: "StoreTileActions",
              children: [FU, pU]
            })]
          })]
        })]
      })
    }
    const Nu = (0, nU.createContext)(!1);
    var Xu = eU(5122);

    function ou() {
      const {
        t: UU
      } = (0, wU.P)();
      return (0, pe.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, pe.jsxs)("li", {
          children: [(0, pe.jsx)(Ue.c, {
            name: "check"
          }), (0, pe.jsx)(Ju.g, {
            text: UU("store:colourfulNames")
          })]
        }), (0, pe.jsxs)("li", {
          children: [(0, pe.jsx)(Ue.c, {
            name: "check"
          }), UU("store:perkCapes")]
        }), (0, pe.jsxs)("li", {
          children: [(0, pe.jsx)(Ue.c, {
            name: "check"
          }), UU("store:perkNoAdverts")]
        }), (0, pe.jsxs)("li", {
          children: [(0, pe.jsx)(Ue.c, {
            name: "check"
          }), UU("store:perkFriends", {
            count: (0, Se.b)(["super"])
          })]
        })]
      })
    }

    function Eu(UU, jU) {
      return 1 === jU ? UU("store:oneDayLeft") : UU("store:daysLeft", {
        days: jU
      })
    }

    function Bu(UU) {
      let {
        daysLeft: jU,
        totalDays: eU,
        urgent: nU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)(), OU = eU > 0 ? Math.min(1, Math.max(.03, jU / eU)) : 1;
      return (0, pe.jsxs)("div", {
        className: en()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: nU
        }),
        children: [(0, pe.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Eu(FU, jU)
        }), (0, pe.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, pe.jsx)("i", {
            style: {
              width: 100 * OU + "%"
            }
          })
        })]
      })
    }

    function Zu(UU) {
      var jU;
      let {
        state: eU,
        urgent: FU,
        daysLeft: OU,
        totalDays: pU,
        recipientHasSuperRank: KU,
        busy: TU,
        highlight: qU,
        onOpen: uU,
        onAct: AU,
        onNeedRecipient: lU,
        wearer: JU,
        live: WU,
        portrait: aU,
        half: zU = !1
      } = UU;
      const {
        t: fU
      } = (0, wU.P)(), tU = Date.now(), HU = (0, De.n)(tU), DU = "hyper" === HU.look, RU = DU ? void 0 : Lu, LU = (0, Ju.l)(eU), SU = (0, De.q)(tU), {
        days: cU
      } = SU.product, NU = fU("store:recipientHasSuperRank", {
        giftDays: cU
      }), XU = null === (jU = Pe("subscribed" === eU)) || void 0 === jU ? void 0 : jU.text, oU = DU && !LU && "subscribed" !== eU && "pending" !== eU && (0, me.subscriptionsSold)(), [EU, BU] = (0, nU.useState)(!0), ZU = (0, nU.useContext)(Nu), rU = (0, nU.useRef)(null);
      return (0, Xu.d)(rU), (0, pe.jsx)(Fn.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: en()("StoreTile StoreSuperRankTile", {
          StoreTileGift: LU,
          StoreSuperRankTileUrgent: "recharge" === eU && FU,
          StoreSuperRankTileWithChip: KU,
          StoreSuperRankTileGiftReady: "gift" === eU,
          StoreHyperRankTile: DU,
          StoreHyperRankTileHalf: zU
        }),
        ...(0, Ju.j)(fU(HU.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: RU,
        onFocus: RU,
        onClick: uU,
        children: (0, pe.jsxs)("div", {
          className: "StoreTileClip",
          children: [DU && (0, pe.jsx)(fu.c, {
            className: "StoreHyperRankTileStage",
            wearer: JU,
            active: WU && !ZU,
            turnable: !0
          }), !DU && (0, pe.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${HU.artUrl})`
            }
          }), LU && (0, pe.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, pe.jsxs)("div", {
            className: "StoreTileContent",
            children: [KU && (0, pe.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: NU,
              children: NU
            }), (0, pe.jsx)("div", {
              ref: rU,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, pe.jsx)(De.c, {
                tierId: (0, Re.g)(tU).id
              })
            }), LU && (0, pe.jsx)("div", {
              className: "StoreTilePitch",
              children: fU("store:giftPitch", {
                days: cU
              })
            }), "recharge" === eU && (0, pe.jsx)(Bu, {
              daysLeft: OU,
              totalDays: pU,
              urgent: FU
            }), XU && (0, pe.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, pe.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: XU
              })
            }), DU && (0, pe.jsx)(Hu.f, {
              portrait: aU,
              summary: zU
            }), !DU && (0, pe.jsx)(ou, {}), (0, pe.jsxs)("div", {
              className: "StoreTileActions",
              children: [oU && (0, pe.jsx)(Un.c, {
                onOfferedChange: BU
              }), (0, Wu.d)(SU.product.tierId, tU) && (0, pe.jsx)(Ju.h, {
                state: eU,
                item: "superRank",
                price: SU.price,
                busy: TU,
                highlight: qU,
                quiet: oU && EU,
                onAct: AU,
                onNeedRecipient: lU
              }), "needsRecipient" === eU && (0, pe.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: fU("store:pickRecipientFirst")
              }), "recharge" === eU && FU && (0, pe.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === OU ? fU("store:endsInOneDay") : fU("store:endsInDays", {
                  days: OU
                })
              })]
            })]
          })]
        })
      })
    }
    var ru = eU(2083),
      Yu = eU(1417),
      Iu = eU(1988),
      Gu = eU(2098),
      hu = eU(39472);

    function Vu(UU) {
      let {
        character: jU,
        drawn: eU,
        onDrawn: FU
      } = UU;
      const OU = (0, nU.useRef)(null);
      if ((0, nU.useContext)(Nu)) return null;
      const pU = (0, hu.b)(jU);
      return (0, pe.jsx)("div", {
        className: en()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: eU
        }),
        children: (0, pe.jsx)(aq.b, {
          ref: OU,
          framing: "store",
          turntableFromYaw: eU ? pU.yaw : null,
          loadingCover: eU,
          onReady: () => {
            var UU, eU;
            null === (UU = OU.current) || void 0 === UU || UU.setOrbit(pU), null === (eU = OU.current) || void 0 === eU || eU.setAllCosmetics(Gu.e[jU].cosmetics)
          },
          onDrawn: FU
        })
      })
    }
    var yu = eU(5063),
      iu = eU(5072),
      gu = eU(5080),
      Qu = eU(5249);
    const Cu = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      mu = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function ku(UU) {
      var jU;
      let {
        tile: eU,
        seasonPass: FU,
        canGoLive: OU,
        live: pU,
        busy: KU,
        highlight: TU,
        onLiveStart: qU,
        onLiveEnd: uU,
        onOpen: AU,
        onAct: lU,
        onNeedRecipient: JU
      } = UU;
      const {
        t: WU
      } = (0, wU.P)(), {
        pack: aU,
        state: zU
      } = eU, fU = xq.b[aU], tU = (0, xq.e)(aU), HU = (0, uu.o)(aU), DU = Uu.h[HU], RU = mu.has(HU), {
        tier: LU
      } = fU, SU = (0, gu.f)(aU), cU = "legendary" === LU || "mythic" === LU || "ultra" === LU, NU = (0, nU.useRef)(null);
      (0, Iu.d)(NU, "epic" === LU || cU || RU);
      const [XU, oU] = (0, nU.useState)(!1);
      return !pU && XU && oU(!1), (0, pe.jsx)(Fn.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: NU,
        className: en()("StoreCharacterCard", Cu[LU], {
          StoreCharacterCardOwned: "owned" === zU || "recipientOwns" === zU,
          StoreCharacterCardGift: (0, Ju.l)(zU),
          StoreCharacterCardItem: void 0 === tU
        }),
        onPointerMove: UU => {
          "mouse" !== UU.pointerType || 0 === UU.movementX && 0 === UU.movementY || !OU || pU || void 0 === tU || qU()
        },
        onPointerLeave: uU,
        children: (0, pe.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, pe.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: DU && (0, pe.jsx)(DU, {
              simple: !0
            })
          }), cU && (0, pe.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, pe.jsxs)(le.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, ru.e)({
              kind: "pack",
              pack: aU
            }, Date.now()),
            "data-store-item": aU,
            onClick: UU => {
              (0, Yu.d)(UU) && (UU.preventDefault(), AU())
            },
            children: [(0, pe.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, pe.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, pe.jsx)("div", {
                className: en()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: XU
                }),
                style: {
                  backgroundImage: `url(${(0,uu.x)(aU)})`
                }
              }), pU && void 0 !== tU && (0, pe.jsx)(Vu, {
                character: tU,
                drawn: XU,
                onDrawn: () => {
                  oU(!0)
                }
              })]
            }), (0, pe.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (jU = fU.displayName) && void 0 !== jU ? jU : aU
            }), (0, pe.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, pe.jsx)(yu.c, {
                tier: LU
              }), SU && (0, pe.jsxs)("span", {
                className: "StoreTierLabel StoreCharacterAnimated",
                children: [(0, pe.jsx)(Ue.c, {
                  name: "film"
                }), WU("packPerks:badgeAnimated")]
              }), null !== FU && (0, qq.U)(FU, aU) && (0, pe.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: WU("store:inBlockPass", {
                  emoji: FU.emoji
                })
              })]
            })]
          }), (0, pe.jsx)("div", {
            className: "StoreCharacterScrim"
          }), RU && (0, pe.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, pe.jsx)(hq, {})
          }), (0, pe.jsx)(iu.b, {
            pack: aU,
            iconOnly: !0,
            className: en()({
              PackAnimatedBadgeBelowOwned: "owned" === zU
            })
          }), "owned" === zU && (0, pe.jsx)("span", {
            className: "StoreCharacterOwned",
            title: WU("general:owned"),
            "aria-label": WU("general:owned"),
            children: (0, pe.jsx)(Ue.c, {
              name: "check"
            })
          }), (0, pe.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, pe.jsx)(Ju.h, {
              state: zU,
              item: aU,
              price: (0, vq.e)(aU),
              busy: KU,
              highlight: TU,
              onAct: lU,
              onNeedRecipient: JU
            })
          })]
        })
      })
    }

    function su(UU) {
      let {
        tiles: jU,
        busy: eU,
        highlightItem: FU,
        onOpen: OU,
        onAct: pU,
        onNeedRecipient: KU,
        livePack: TU,
        setLivePack: wU
      } = UU;
      const [qU] = (0, nU.useState)(Tu.k), uU = (0, Qu.b)();
      return (0, pe.jsx)("div", {
        className: "StoreCharacterGrid",
        children: jU.map((UU => (0, pe.jsx)(ku, {
          tile: UU,
          seasonPass: uU,
          canGoLive: !qU,
          live: TU === UU.pack,
          busy: eU,
          highlight: FU === UU.pack,
          onLiveStart: () => {
            wU(UU.pack)
          },
          onLiveEnd: () => {
            wU((jU => jU === UU.pack ? null : jU))
          },
          onOpen: () => {
            OU(UU.pack)
          },
          onAct: () => {
            pU(UU.pack)
          },
          onNeedRecipient: KU
        }, UU.pack)))
      })
    }
    const bu = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      Mu = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var xu = eU(843);
    const vu = new URLSearchParams(window.location.search).has("storeFeatured"),
      Pu = vu || "featured" === xu.c.store_featured_v1;
    var du = eU(13385),
      UA = eU(10271);
    const jA = (0, nU.memo)((function(UU) {
      let {
        offer: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), {
        data: nU,
        failed: FU
      } = (0, qn.e)(), OU = null !== nU || FU, pU = null !== nU && nU.ownedCores > 0, KU = pU ? dj.i : dj.o;
      return (0, pe.jsx)(Fn.c, {
        level: 3,
        size: "medium",
        surface: "content",
        className: "StoreTile StoreMemberCoresTile",
        "data-store-item": "memberCores",
        children: (0, pe.jsxs)("div", {
          className: "StoreTileContent StoreMemberCoresContent",
          children: [(0, pe.jsxs)("div", {
            className: "StoreMemberCoresHead",
            children: [(0, pe.jsx)("div", {
              className: "StoreTilePitch StoreMemberCoresPitch",
              children: eU("memberCores:storePitch")
            }), (0, pe.jsx)("div", {
              className: en()("StoreTileActions", {
                StoreMemberCoresUnsettled: !OU
              }),
              children: (0, pe.jsx)("div", {
                className: "StoreCta",
                children: (0, pe.jsx)(KU, {
                  to: Jn.e,
                  analyticsClick: {
                    id: "store.member_cores",
                    value: pU ? "mine" : "get"
                  },
                  onClick: JU.c,
                  children: (0, pe.jsxs)("span", {
                    className: "StoreCtaLabel",
                    children: [pU && eU("memberCores:title"), !pU && (0, pe.jsxs)(pe.Fragment, {
                      children: [(0, pe.jsx)(zn.d, {}), " ", eU("memberCores:fromMonthly", {
                        price: (0, an.f)(jU.smallestPlan)
                      })]
                    })]
                  })
                })
              })
            })]
          }), (0, pe.jsx)(UA.e, {
            games: jU.games,
            layout: "card",
            analyticsValue: "game",
            onClick: JU.c
          })]
        })
      })
    }));
    var eA = eU(39484),
      nA = eU(4273),
      FA = eU(39493),
      OA = eU(4254),
      pA = eU(4265);

    function KA() {
      (0, pA.i)(), Sn()
    }

    function TA() {
      const {
        t: UU
      } = (0, wU.P)();
      return (0, pe.jsxs)(Fn.c, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, pe.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, pe.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: FA.f,
            alt: "",
            draggable: !1
          }), (0, pe.jsx)(Ue.c, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, pe.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: UU("giftCard:subline")
        }), (0, pe.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, pe.jsxs)(dj.o, {
            className: "GiftCardStoreTileBuy",
            onClick: OA.c,
            ariaLabel: UU("giftCard:storeTileBuyLabel"),
            children: [UU("general:buy"), " ", (0, pe.jsx)(Ue.c, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, pe.jsx)(dj.Z, {
            className: "GiftCardStoreTileRedeem",
            onClick: KA,
            children: UU("giftCardRedeem:redeem")
          })]
        })]
      })
    }

    function wA() {
      const {
        t: UU
      } = (0, wU.P)(), jU = (0, fn.k)();
      return null === jU ? null : (0, pe.jsxs)(pe.Fragment, {
        children: [(0, pe.jsx)(eA.c, {
          title: UU("memberCores:planName")
        }), (0, pe.jsx)(jA, {
          offer: jU
        })]
      })
    }

    function qA(UU) {
      let {
        mountAtOnce: jU,
        children: eU
      } = UU;
      const FU = (0, nU.useRef)(null),
        [OU, pU] = (0, nU.useState)(jU),
        KU = (0, du.c)();
      return (0, nU.useLayoutEffect)((() => {
        const UU = FU.current;
        UU && UU.getBoundingClientRect().top < UU.parentElement.getBoundingClientRect().bottom && pU(!0)
      }), []), OU || KU ? (0, pe.jsx)(pe.Fragment, {
        children: eU
      }) : (0, pe.jsx)("div", {
        ref: FU
      })
    }

    function uA(UU) {
      const [jU, eU] = (0, nU.useState)(null), [FU, OU] = (0, nU.useState)(UU.hidden);
      return FU !== UU.hidden && (OU(UU.hidden), UU.hidden || eU(null)), (0, pe.jsx)(Nu.Provider, {
        value: UU.hidden,
        children: (0, pe.jsx)(AA, {
          ...UU,
          livePack: jU,
          setLivePack: eU
        })
      })
    }
    const AA = (0, nU.memo)(lA, ((UU, jU) => jU.hidden));

    function lA(UU) {
      let {
        layout: jU,
        livePack: eU,
        setLivePack: FU,
        mountAtOnce: OU,
        bundleGift: pU,
        superRankTotalDays: KU,
        busy: TU,
        highlightItem: qU,
        onOpen: uU,
        onAct: AU,
        onNeedRecipient: lU,
        dailyDropTile: JU,
        dealBanner: WU,
        rankWearer: aU,
        portrait: zU,
        memberCoresShown: fU
      } = UU;
      const {
        t: tU
      } = (0, wU.P)(), HU = (0, nA.s)(), DU = jU.packs.filter((UU => void 0 === (0, xq.e)(UU.pack) && !(0, xq.i)(UU.pack))), RU = jU.packs.filter((UU => void 0 !== (0, xq.e)(UU.pack))), LU = jU.packs.filter((UU => (0, xq.i)(UU.pack))), {
        featured: SU,
        rest: cU
      } = Pu ? function(UU, jU) {
        const eU = new Map(UU.map((UU => [UU.pack, UU]))),
          nU = UU => UU.flatMap((UU => {
            const jU = eU.get(UU);
            return jU ? [jU] : []
          })),
          FU = nU(bu),
          OU = jU ? FU.slice(0, FU.length - FU.length % 2) : FU,
          pU = new Set([...bu, ...Mu]),
          KU = UU.filter((UU => !pU.has(UU.pack)));
        return {
          featured: OU,
          rest: [...FU.slice(OU.length), ...nU(Mu), ...KU]
        }
      }(RU, zU) : {
        featured: [],
        rest: RU
      }, NU = SU.length > 0, XU = NU && null !== jU.superRank && "hyper" === (0, De.n)(Date.now()).look;
      (0, nU.useEffect)((() => {
        !vu && (0, xu.f)("store_featured_v1") && (0, xu.g)("store_featured_v1")
      }), []);
      const oU = null === eU,
        EU = null !== jU.superRank && (0, pe.jsx)(Zu, {
          state: jU.superRank.state,
          urgent: jU.superRank.urgent,
          daysLeft: jU.superRankDaysLeft,
          totalDays: KU,
          recipientHasSuperRank: jU.recipientHasSuperRank,
          wearer: aU,
          live: oU,
          portrait: zU,
          half: XU,
          busy: TU,
          highlight: "superRank" === qU,
          onOpen: () => {
            uU("superRank")
          },
          onAct: () => {
            AU("superRank")
          },
          onNeedRecipient: lU
        });
      return (0, pe.jsxs)(pe.Fragment, {
        children: [(0, pe.jsx)(an.d, {
          className: "StoreSuperGems",
          gift: pU,
          highlightSku: qU,
          leadingTile: JU,
          afterLeadingTile: WU
        }), EU && !XU && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)(eA.c, {
            title: tU("store:rank")
          }), EU]
        }), NU && (0, pe.jsxs)(pe.Fragment, {
          children: [(0, pe.jsx)(eA.c, {
            title: tU("store:featured")
          }), (0, pe.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, pe.jsxs)("div", {
              className: en()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: XU
              }),
              style: {
                "--featuredCount": SU.length
              },
              children: [XU && EU, (0, pe.jsx)(su, {
                tiles: SU,
                busy: TU,
                highlightItem: qU,
                onOpen: uU,
                onAct: AU,
                onNeedRecipient: lU,
                livePack: eU,
                setLivePack: FU
              })]
            })
          })]
        }), (0, pe.jsxs)(qA, {
          mountAtOnce: OU,
          children: [DU.length > 0 && (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsx)(eA.c, {
              title: tU("store:bundles")
            }), (0, pe.jsx)("div", {
              className: "StorePackGrid",
              children: DU.map((UU => (0, pe.jsx)(Ju.d, {
                pack: UU.pack,
                state: UU.state,
                busy: TU,
                onOpen: () => {
                  uU(UU.pack)
                },
                onAct: () => {
                  AU(UU.pack)
                },
                onNeedRecipient: lU
              }, UU.pack)))
            })]
          }), (0, pe.jsxs)(qA, {
            mountAtOnce: OU,
            children: [fU && (0, pe.jsx)(wA, {}), (0, pe.jsx)(eA.c, {
              title: tU("store:characters")
            }), (0, pe.jsx)(su, {
              tiles: cU,
              busy: TU,
              highlightItem: qU,
              onOpen: uU,
              onAct: AU,
              onNeedRecipient: lU,
              livePack: eU,
              setLivePack: FU
            }), LU.length > 0 && (0, pe.jsxs)(pe.Fragment, {
              children: [(0, pe.jsx)(eA.c, {
                title: tU("store:premiumItems")
              }), (0, pe.jsx)(su, {
                tiles: LU,
                busy: TU,
                highlightItem: qU,
                onOpen: uU,
                onAct: AU,
                onNeedRecipient: lU,
                livePack: eU,
                setLivePack: FU
              })]
            }), HU && (0, pe.jsxs)(pe.Fragment, {
              children: [(0, pe.jsx)(eA.c, {
                title: tU("giftCard:storeTileTitle")
              }), (0, pe.jsx)(TA, {})]
            })]
          })]
        })]
      })
    }
    var JA = eU(38839),
      WA = eU(4257);

    function aA(UU) {
      let {
        giftName: jU,
        onChooseRecipient: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return jU ? (0, pe.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: nU("store:giftFor", {
          name: jU
        }),
        children: [nu.d, " ", nU("store:giftFor", {
          name: jU
        })]
      }) : (0, pe.jsxs)("div", {
        ...(0, dj.jb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: eU,
        children: [nu.d, " ", nU("store:chooseRecipient")]
      })
    }

    function zA(UU) {
      return (0, Re.b)(Date.now()) ? (0, pe.jsx)(tA, {
        ...UU
      }) : (0, pe.jsx)(fA, {
        ...UU
      })
    }

    function fA(UU) {
      let {
        state: jU,
        wearer: eU,
        mode: nU,
        giftName: FU,
        busy: OU,
        highlight: pU,
        purchaseError: KU,
        onBack: TU,
        onChooseRecipient: qU,
        onAct: uU
      } = UU;
      const {
        t: AU
      } = (0, wU.P)(), lU = Pe("gift" !== nU);
      return (0, pe.jsx)(cu, {
        tierId: He.w.id,
        wearer: eU,
        onBack: TU,
        recipient: "gift" === nU && (0, pe.jsx)(aA, {
          giftName: FU,
          onChooseRecipient: qU
        }),
        cta: (0, pe.jsx)(Ju.h, {
          state: jU,
          item: "superRank",
          price: (0, De.q)(Date.now()).price,
          busy: OU,
          highlight: pU,
          onAct: uU,
          onNeedRecipient: qU
        }),
        afterCta: (0, pe.jsxs)(pe.Fragment, {
          children: [lU && (0, pe.jsx)("span", {
            className: "StoreTileNote",
            children: lU.text
          }), (null === lU || void 0 === lU ? void 0 : lU.manageUrl) && (0, pe.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: lU.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: UU => {
              (0, WA.c)(UU, lU.manageUrl)
            },
            children: AU("payments:manageSubscription")
          }), KU && (0, pe.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: AU(KU)
          })]
        })
      })
    }

    function tA(UU) {
      let {
        state: jU,
        daysLeft: eU,
        wearer: FU,
        mode: OU,
        giftName: pU,
        busy: KU,
        highlight: TU,
        purchaseError: qU,
        onBack: uU,
        onChooseRecipient: AU,
        onAct: lU
      } = UU;
      const {
        t: JU
      } = (0, wU.P)(), WU = Date.now(), aU = "gift" !== OU, zU = aU && "subscribed" === jU, fU = aU && !zU && "pending" !== jU && (0, me.subscriptionsSold)(), [tU, HU] = (0, nU.useState)(!0);
      return (0, pe.jsx)(cu, {
        tierId: He.h.id,
        wearer: FU,
        onBack: uU,
        recipient: !aU && (0, pe.jsx)(aA, {
          giftName: pU,
          onChooseRecipient: AU
        }),
        cta: (0, pe.jsxs)(pe.Fragment, {
          children: ["recharge" === jU && eU > 0 && (0, pe.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Eu(JU, eU)
          }), fU && (0, pe.jsx)(Un.c, {
            onOfferedChange: HU
          }), aU && (0, pe.jsx)(ge, {}), !zU && (0, Wu.d)(He.h.id, WU) && (0, pe.jsx)(Ju.h, {
            state: jU,
            item: "superRank",
            price: (0, De.q)(WU).price,
            busy: KU,
            highlight: TU,
            quiet: fU && tU,
            onAct: lU,
            onNeedRecipient: AU
          })]
        }),
        afterCta: qU && (0, pe.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: JU(qU)
        })
      })
    }
    var HA = eU(4936);
    var DA = eU(4666);

    function RA(UU) {
      let {
        state: jU,
        view: eU,
        claiming: FU,
        onOpen: OU
      } = UU;
      const {
        t: pU
      } = (0, wU.P)(), KU = (0, nU.useRef)(null), TU = "ready" === eU.kind;
      return (0, Iu.d)(KU, TU), (0, pe.jsxs)(Fn.c, {
        level: 3,
        ref: KU,
        className: en()("DailyDropTile", {
          DailyDropTileReady: TU
        }),
        children: [TU && (0, pe.jsx)(OK.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, pe.jsx)("div", {
          className: "DailyDropTileTitle",
          children: pU("dailyDrop:name")
        }), (0, pe.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, pe.jsx)(DA.c, {
            className: "DailyDropTileBlock"
          }), (0, pe.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, pe.jsx)("span", {
              children: pU("dailyDrop:basicItems")
            }), " ", (0, pe.jsx)("span", {
              children: pU("dailyDrop:collected", {
                count: jU.collected.length,
                total: jU.total
              })
            })]
          })]
        }), "ready" === eU.kind && (0, pe.jsx)(dj.o, {
          className: "DailyDropTileOpen",
          onClick: OU,
          loading: FU,
          children: pU("dailyDrop:open")
        }), "waiting" === eU.kind && (0, pe.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: pU("dailyDrop:nextIn", {
            count: eU.hours
          })
        })]
      })
    }
    var LA = eU(3368);
    const SA = Math.PI / 180;

    function cA(UU) {
      return UU / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function NA(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const nU = (UU / (2 * Math.PI / eU) % eU + eU) % eU;
      let FU = null,
        OU = 1 / 0;
      for (let pU = 0; pU < eU; pU++) {
        if (!jU[pU]) continue;
        const UU = Math.abs(pU - nU),
          KU = Math.min(UU, eU - UU);
        KU < OU && (FU = pU, OU = KU)
      }
      return FU
    }

    function XA(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const nU = NA(UU, jU, eU);
      if (null === nU) return UU;
      const FU = cA(nU, eU) - UU;
      return UU + FU - 2 * Math.PI * Math.round(FU / (2 * Math.PI))
    }
    const oA = 32;

    function EA(UU) {
      if (0 === UU.width || 0 === UU.height) return !0;
      const jU = document.createElement("canvas");
      jU.width = oA, jU.height = oA;
      const eU = jU.getContext("2d", {
        willReadFrequently: !0
      });
      if (!eU) return !0;
      eU.drawImage(UU, 0, 0, oA, oA);
      const {
        data: nU
      } = eU.getImageData(0, 0, oA, oA);
      for (let FU = 3; FU < nU.length; FU += 4)
        if (nU[FU] > 0) return !1;
      return !0
    }

    function BA(UU) {
      UU.width = 0, UU.height = 0
    }

    function ZA() {
      return "hidden" === document.visibilityState
    }
    async function rA(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (ZA() ? new Promise((UU => {
          const jU = () => {
            ZA() || (document.removeEventListener("visibilitychange", jU), UU())
          };
          document.addEventListener("visibilitychange", jU)
        })) : Promise.resolve());
        const eU = Math.min(jU(), 1e3);
        if (eU <= 0) return null;
        const nU = await UU.captureFrame(eU);
        if (null !== nU || !ZA()) return null !== nU && EA(nU) ? (BA(nU), null) : nU
      }
    }
    async function YA(UU, jU) {
      const eU = performance.now();
      let nU = 0,
        FU = ZA() ? eU : null;
      const OU = () => {
          ZA() ? FU ??= performance.now() : null !== FU && (nU += performance.now() - FU, FU = null)
        },
        pU = () => {
          const UU = performance.now();
          return 3e3 - (UU - eU - nU - (null === FU ? 0 : UU - FU))
        };
      document.addEventListener("visibilitychange", OU);
      try {
        let eU = await rA(UU);
        for (; null === eU && jU() && pU() > 0;) eU = await rA(UU, pU);
        return eU
      } finally {
        document.removeEventListener("visibilitychange", OU)
      }
    }

    function IA(UU) {
      let {
        cosmetics: jU
      } = UU;
      return (0, pe.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, pe.jsx)(fq.b, {
          cosmetics: jU
        })
      })
    }

    function GA(UU) {
      let {
        worn: jU,
        Zj: eU,
        rj: FU,
        prompting: OU,
        className: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)(), TU = (0, nU.useRef)(null), [qU, uU] = (0, nU.useState)(null), [AU, lU] = (0, nU.useState)(!1), JU = (0, nU.useMemo)((() => ({
        ...jU,
        [eU]: FU
      })), [jU, eU, FU]), WU = (0, nU.useRef)([]), aU = (0, nU.useRef)(null), zU = (0, nU.useRef)(0), fU = (0, nU.useRef)(null), tU = (0, nU.useRef)(!0), HU = (0, nU.useCallback)((() => {
        const UU = aU.current,
          jU = WU.current,
          eU = NA(zU.current, jU),
          nU = null === eU ? null : jU[eU],
          FU = null === UU || void 0 === UU ? void 0 : UU.getContext("2d");
        UU && nU && FU && (UU.width === nU.width && UU.height === nU.height || (UU.width = nU.width, UU.height = nU.height), FU.clearRect(0, 0, UU.width, UU.height), FU.drawImage(nU, 0, 0))
      }), []);
      async function DU(UU, jU) {
        const eU = performance.now(),
          nU = () => TU.current === UU;
        let FU = 0;
        for (const OU of function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const jU = [],
              eU = new Set;
            for (let nU = UU / 2; nU >= 1 && Number.isInteger(nU); nU /= 2)
              for (let FU = 0; FU < UU; FU += nU) eU.has(FU) || (eU.add(FU), jU.push(FU));
            for (let nU = 0; nU < UU; nU++) eU.has(nU) || jU.push(nU);
            return jU
          }()) {
          if (!nU()) break;
          UU.turnCamera(cA(OU));
          const eU = 0 === OU ? await YA(jU, nU) : await rA(jU);
          if (!nU()) {
            null !== eU && BA(eU);
            break
          }
          if (null !== eU) WU.current[OU] = eU, FU++, 0 === OU && uU("stills");
          else if (0 === OU) break
        }
        FU > 0 && console.info(`Lucky Skin Block's Before: ${FU} stills in ${Math.round(performance.now()-eU)} ms`)
      }

      function RU(UU) {
        var jU, eU;
        (null === (jU = fU.current) || void 0 === jU ? void 0 : jU.pointerId) === UU.pointerId && (fU.current = null, tU.current || (zU.current = XA(zU.current, WU.current), HU(), null === (eU = TU.current) || void 0 === eU || eU.turnCamera(zU.current)))
      }(0, nU.useEffect)((() => {
        "stills" === qU && HU()
      }), [qU, HU]), (0, nU.useEffect)((() => () => {
        for (const UU of WU.current) UU && BA(UU);
        WU.current = []
      }), []);
      const LU = OU,
        SU = LU ? {
          onPointerDown: UU => {
            null === fU.current && (UU.currentTarget.setPointerCapture(UU.pointerId), fU.current = {
              pointerId: UU.pointerId,
              startX: UU.clientX,
              startTurn: zU.current
            })
          },
          onPointerMove: UU => {
            const jU = fU.current;
            var eU;
            null !== jU && jU.pointerId === UU.pointerId && (zU.current = jU.startTurn - (UU.clientX - jU.startX) * SA, HU(), tU.current || null === (eU = TU.current) || void 0 === eU || eU.turnCamera(zU.current))
          },
          onPointerUp: RU,
          onPointerCancel: RU
        } : {};
      return (0, pe.jsxs)("div", {
        className: en()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: LU
        }, pU),
        children: [(0, pe.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, pe.jsxs)(Fn.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...SU,
            children: ["stills" === qU && (0, pe.jsx)("canvas", {
              ref: aU,
              className: "DailyDropRevealBeforeStill"
            }), "head" === qU && (0, pe.jsx)(IA, {
              cosmetics: jU
            }), null === qU && (0, pe.jsx)(Vp.h, {
              outfit: jU
            })]
          }), (0, pe.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: KU("dailyDrop:before")
          })]
        }), (0, pe.jsx)(Ue.c, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, pe.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, pe.jsxs)(Fn.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, pe.jsx)("div", {
              className: en()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: AU
              }),
              children: (0, pe.jsx)(aq.b, {
                ref: TU,
                loadingCover: !1,
                onReady: () => {
                  var UU, eU;
                  null === (UU = TU.current) || void 0 === UU || UU.resetCamera(), null === (eU = TU.current) || void 0 === eU || eU.setAllCosmetics(jU)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const UU = TU.current;
                      if (!UU) return;
                      const jU = UU.getDevTools();
                      try {
                        jU && await DU(UU, jU)
                      } catch (OU) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", OU)
                      } finally {
                        tU.current = !1
                      }
                      if (TU.current !== UU) return;
                      WU.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, zF.s)("daily_drop.before_head", "no_front_still"), uU("head")), null === fU.current && (zU.current = XA(zU.current, WU.current)), UU.turnCamera(zU.current), HU(), UU.updateCosmetic(eU, FU);
                      const nU = new Promise((UU => {
                        setTimeout(UU, 1e4)
                      }));
                      await Promise.race([UU.ensureReadyForCapture(eU), nU]).catch((UU => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", UU)
                      })), TU.current === UU && lU(!0)
                    }()
                  }))
                }
              })
            }), !AU && (0, pe.jsx)(Vp.h, {
              outfit: JU
            }), (0, pe.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...SU
            })]
          }), (0, pe.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: KU("dailyDrop:after")
          })]
        })]
      })
    }
    const hA = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      VA = {
        opening: 900,
        shrinking: 700
      };

    function yA(UU) {
      let {
        drop: jU,
        onClose: eU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)(), {
        userContext: pU
      } = (0, OU.b)(), {
        state: KU,
        view: TU
      } = (0, zF.x)(), [qU, uU] = (0, nU.useState)("closed"), [AU] = (0, nU.useState)((() => ({
        ...pU.getPlayerCosmetics()
      }))), [WU] = (0, nU.useState)((() => (0, zF.j)(jU, AU))), [aU, fU] = (0, nU.useState)(!1), [tU, HU] = (0, nU.useState)(!1), [DU] = (0, nU.useState)((() => null === KU ? Promise.resolve(null) : DF(KU))), [RU, LU] = (0, nU.useState)(null), cU = (0, Yn.d)(), {
        gameState: NU
      } = (0, lU.p)(["gameState"]);
      async function XU() {
        const UU = await DU;
        cU.current && (null === UU ? (eU(), async function(UU) {
          let jU = null;
          try {
            const eU = await HF();
            null === UU || UU.remindersOn || null !== SU.g.getItem(eU) || (jU = eU)
          } catch (nU) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", nU)
          }
          if (null === jU) return void await (0, fF.j)("dailyDrop");
          const eU = jU;
          await (0, fF.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              SU.g.setItem(eU, !0), LF(null)
            }
          })
        }(KU)) : ((0, fF.f)(), LU(UU), uU("remind")))
      }

      function oU(UU) {
        null !== RU && function(UU, jU) {
          SU.g.setItem(UU.askedKey, !0), (0, JF.j)(), (0, zF.s)("daily_drop.remind", jU ? "yes" : "no"), jU && LF(UU.requester)
        }(RU, UU), eU()
      }(0, nU.useEffect)((() => {
        (0, zF.s)("daily_drop.reveal_step", qU)
      }), [qU]), (0, nU.useEffect)((() => {
        const UU = VA[qU];
        if (void 0 === UU) return;
        const jU = setTimeout((() => {
          uU(hA[qU])
        }), UU);
        return () => {
          clearTimeout(jU)
        }
      }), [qU]);
      const EU = FU(`dailyDrop:kind_${WU.Zj}`),
        BU = KU && FU("dailyDrop:collected", {
          count: KU.collected.length,
          total: KU.total
        }),
        ZU = "revealed" === qU || "shrinking" === qU,
        rU = "equip" !== qU && "remind" !== qU;
      return (0, pe.jsx)(Mp.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === qU ? () => {
          oU(!1)
        } : eU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, pe.jsxs)(Fn.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: en()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === qU,
            DailyDropRevealShrinking: "shrinking" === qU,
            DailyDropRevealFiguresShown: "shrinking" === qU || "equip" === qU || "remind" === qU
          }),
          children: [(0, pe.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, pe.jsx)(GA, {
              className: "DailyDropRevealStageFigures",
              worn: AU,
              Zj: WU.Zj,
              rj: WU.rj,
              prompting: !rU
            }), ("closed" === qU || "opening" === qU) && (0, pe.jsx)(DA.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === qU
            }), ZU && (0, pe.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, pe.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,LA.l)(WU.Zj,WU.rj).previewTex}.png`,
                alt: EU,
                draggable: !1
              })
            })]
          }), rU && (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, pe.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: ZU ? EU : FU("dailyDrop:name")
              }), "closed" === qU && (0, pe.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: FU("dailyDrop:tapToOpen")
              }), "revealed" === qU && (0, pe.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: FU("dailyDrop:tapToContinue")
              })]
            }), (0, pe.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": FU("closed" === qU ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                uU(hA[qU])
              }
            })]
          }), "equip" === qU && (0, pe.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, pe.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: EU
            }), (0, pe.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: FU("dailyDrop:equipQuestion")
            }), (0, pe.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, pe.jsx)(dj.f, {
                className: "DailyDropRevealButton",
                disabled: aU,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, zF.s)("daily_drop.not_now", jU), XU()
                },
                children: FU("dailyDrop:notNow")
              }), (0, pe.jsx)(dj.f, {
                className: "DailyDropRevealButton",
                loading: aU,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, zF.s)("daily_drop.equip", jU), fU(!0), HU(!1);
                    try {
                      await (0, zF.f)(pU, WU.Zj, WU.rj)
                    } catch (UU) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", UU), fU(!1), void HU(!0)
                    }
                    await XU()
                  }()
                },
                children: FU("dailyDrop:equip")
              })]
            }), tU && (0, pe.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: FU("dailyDrop:equipFailed")
            }), !(0, lU.h)(NU) && (0, pe.jsxs)(Dn.e, {
              disabled: aU,
              onClick: () => {
                var UU;
                (0, zF.s)("daily_drop.customise", jU), UU = WU.Zj, YF.m.Au(mp, UU), JU.d.openPage(zU.q.CUSTOMISATION), eU()
              },
              children: [FU("dailyDrop:customise"), " ", (0, pe.jsx)(Ue.c, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), BU && (0, pe.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [BU, "waiting" === (null === TU || void 0 === TU ? void 0 : TU.kind) && ` \xb7 ${FU("dailyDrop:nextInInline",{count:TU.hours})}`]
            })]
          }), "remind" === qU && (0, pe.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, pe.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: FU("dailyDrop:remindTitle")
            }), (0, pe.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: FU("dailyDrop:remindSubtitle")
            }), (0, pe.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, pe.jsx)(dj.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  oU(!1)
                },
                children: FU("dailyDrop:remindNo")
              }), (0, pe.jsx)(dj.o, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  oU(!0)
                },
                children: FU("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function iA() {
      return (0, Ye.c)(Zj.P, null !== Jj.appBridge.appHello && null === (0, me.appHelloStore)())
    }

    function gA() {
      const {
        t: UU
      } = (0, wU.P)();
      return iA() ? (0, pe.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: UU("dailyDrop:updateAppToBuy")
      }) : null
    }

    function QA(UU, jU) {
      const {
        t: eU
      } = (0, wU.P)(), FU = function(UU, jU) {
        const {
          state: eU,
          view: FU
        } = (0, zF.x)(), [OU, pU] = (0, nU.useState)(!1), [KU, TU] = (0, nU.useState)(!1), [wU, qU] = (0, nU.useState)(null), uU = (0, nU.useRef)(null), AU = (0, nU.useRef)(!1), lU = jU && "ready" === (null === FU || void 0 === FU ? void 0 : FU.kind);
        (0, nU.useEffect)((() => {
          UU ? lU && !AU.current && (AU.current = !0, (0, zF.s)("daily_drop.shown", "tile")) : AU.current = !1
        }), [UU, lU]), (0, nU.useEffect)((() => {
          UU || (tU(), TU(!1))
        }), [UU]);
        const WU = UU && null === wU && !(0, zF.q)(FU);
        (0, nU.useEffect)((() => {
          WU && JU.d.openPage(zU.q.CUSTOMISATION)
        }), [WU]);
        const aU = (0, nU.useRef)(!1),
          fU = (0, nU.useRef)(UU);

        function tU() {
          null !== uU.current && (uU.current = null, qU(null))
        }
        return fU.current = UU, {
          state: eU,
          view: FU,
          claiming: OU,
          claimFailed: KU,
          reveal: wU,
          open: async function() {
            if (!aU.current) {
              aU.current = !0, pU(!0), TU(!1);
              try {
                const {
                  state: UU,
                  drop: jU
                } = await (0, zF.d)();
                if (null === UU || null === jU) return;
                if (!fU.current) return;
                (0, zF.s)("daily_drop.open", jU), uU.current = {
                  state: UU,
                  drop: jU
                }, qU(uU.current)
              } catch (UU) {
                console.error("Failed to claim the Lucky Skin Block", UU), fU.current && TU(!0)
              } finally {
                aU.current = !1, pU(!1)
              }
            }
          },
          closeReveal: tU
        }
      }(UU, jU);
      return {
        shown: (0, zF.q)(FU.view) || null !== FU.reveal,
        tile: FU.state && FU.view && (0, pe.jsx)(RA, {
          state: FU.state,
          view: FU.view,
          claiming: FU.claiming,
          onOpen: FU.open
        }),
        claimFailed: FU.claimFailed && (0, pe.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: eU("dailyDrop:claimFailed")
        }),
        reveal: FU.reveal && (0, pe.jsx)(yA, {
          drop: FU.reveal.drop,
          onClose: FU.closeReveal
        })
      }
    }

    function CA(UU) {
      let {
        show: jU
      } = UU;
      const eU = QA(jU, jU);
      return (0, Qe.A)(jU && eU.shown, (0, Qe.B)(), (UU => {
        (0, zF.s)("daily_drop.store_only_open", UU)
      })), jU && eU.shown ? (0, pe.jsx)(Pj.c, {
        className: "Store",
        children: (0, pe.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [eU.claimFailed, eU.tile && (0, pe.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [eU.tile, (0, pe.jsx)(gA, {})]
          }), eU.reveal]
        })
      }) : null
    }
    var mA = eU(2166),
      kA = eU(5515),
      sA = eU(6948),
      bA = eU(1662),
      MA = eU(38922);

    function xA(UU) {
      let {
        close: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), [FU, OU] = (0, nU.useState)(!1), pU = (KU = window.location.origin, TU = eU("giftCard:heading"), {
        link: `${KU}${mA.d}`,
        text: TU
      });
      var KU, TU;
      return (0, pe.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, pe.jsx)(bA.c, {
          children: eU("giftCardExitPrompt:title")
        }), (0, pe.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: eU("giftCardExitPrompt:text")
        }), (0, pe.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, pe.jsxs)(dj.o, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, OA.c)(), jU()
            },
            children: [eU("giftCardExitPrompt:view"), " ", (0, pe.jsx)(Ue.c, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, pe.jsx)(kA.d, {
            getLink: () => pU.link,
            shareText: pU.text,
            label: UU => UU ? (0, pe.jsxs)(pe.Fragment, {
              children: [(0, pe.jsx)(Ue.c, {
                name: "up-from-bracket"
              }), " ", eU("giftCardExitPrompt:share")]
            }) : (0, pe.jsxs)(pe.Fragment, {
              children: [(0, pe.jsx)(Ue.c, {
                name: "copy"
              }), " ", eU("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, pe.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, pe.jsx)(sA.d, {
            checked: FU,
            onChange: UU => {
              var jU;
              jU = UU.target.checked, OU(jU), (0, pA.o)(jU)
            }
          }), eU("giftCardExitPrompt:neverAgain")]
        }), (0, pe.jsx)(dj.T, {
          className: "GiftCardExitPromptCancel",
          onClick: jU,
          children: eU("general:cancel")
        })]
      })
    }

    function vA(UU) {
      const jU = (0, nA.s)(),
        eU = (0, nU.useRef)(null);
      (0, nU.useEffect)((() => {
        const nU = (0, MA.f)();
        if (UU) return void(eU.current = (0, pA.f)());
        const FU = eU.current;
        if (null === FU) return;
        eU.current = null;
        const OU = () => {
            var UU, jU;
            return !nU && "pause" === (null !== (UU = null === (jU = (0, WU.z)(lU.e.get("menuStack"))) || void 0 === jU ? void 0 : jU.kind) && void 0 !== UU ? UU : "pause")
          },
          pU = () => (0, lU.h)(lU.e.get("gameState")),
          KU = (0, pA.v)(Date.now());
        (0, pA.c)({
          giftCardsInStore: jU,
          menuClosed: OU(),
          inGame: pU(),
          idleVisit: (0, pA.y)(FU) && "giftCardRedeem" !== (0, Qe.i)(),
          ...(0, pA.l)(),
          today: KU
        }) && (0, MA.c)((() => {
          OU() && !pU() && (0, pA.l)().lastShownDay !== KU && ((0, pA.r)(KU), Ne.NotificationProvider.showCustomPopup({
            body: UU => (0, pe.jsx)(xA, {
              close: UU
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [UU])
    }
    var PA = eU(4675),
      dA = eU(5142),
      Ul = eU(39523),
      jl = eU(39535);

    function el(UU) {
      let {
        view: jU,
        highlight: eU,
        scrollSignal: FU,
        onScrolledIntoView: OU
      } = UU;
      const {
        t: pU
      } = (0, wU.P)(), {
        purchaseUnderWay: KU,
        notice: TU,
        needsLogin: qU,
        buyPack: uU
      } = (0, jl.c)("banner");
      (0, PA.K)(jU.arm, "banner");
      const AU = (0, nU.useRef)(null);
      return (0, nU.useEffect)((() => {
        var UU;
        FU > 0 && (null === (UU = AU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }), OU())
      }), [FU]), (0, pe.jsxs)(Fn.c, {
        level: 3,
        size: "medium",
        ref: AU,
        className: "NewPlayerDealBanner",
        children: [(0, pe.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, pe.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: pU("newPlayerDeal:title")
          }), (0, pe.jsx)(Ul.d, {
            endsAt: jU.endsAt
          })]
        }), (0, pe.jsx)(Ul.f, {
          view: jU,
          needsLogin: qU,
          busy: KU,
          highlight: eU,
          onBuy: UU => {
            uU(jU, UU)
          }
        }), (0, pe.jsx)(dA.e, {
          notice: TU,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    eU(39530);
    var nl = eU(4677);

    function Fl(UU) {
      let {
        wallet: jU,
        close: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, pe.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, pe.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, pe.jsx)("span", {
            children: nU("newPlayerDeal:giftable")
          }), (0, pe.jsx)(zn.f, {
            amount: (0, Xe.getGiftableBalance)(jU)
          }), (0, pe.jsx)("span", {
            children: nU("newPlayerDeal:ungiftable")
          }), (0, pe.jsx)(zn.f, {
            amount: jU.ungiftable
          })]
        }), (0, pe.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: nU("newPlayerDeal:ungiftableWhy")
        }), (0, pe.jsx)(dj.o, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: eU,
          children: nU("general:ok")
        })]
      })
    }

    function Ol(UU) {
      Ne.NotificationProvider.showCustomPopup({
        body: jU => (0, pe.jsx)(Fl, {
          wallet: UU,
          close: jU
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const pl = {
        kind: "board"
      },
      Kl = {
        display: "none"
      };
    let Tl = !1;
    (0, Qe.w)(JA.prefetchStoreOffers);
    const wl = (0, nU.memo)((function(UU) {
      var jU;
      let {
        show: FU
      } = UU;
      const {
        t: pU
      } = (0, wU.P)(), {
        userContext: KU
      } = (0, OU.b)(), TU = (0, me.usePurchasesAllowed)(), qU = KU !== pj.NULL_USER_CONTEXT, uU = (0, Fu.i)(KU, FU), [AU, WU] = (0, Mq.e)(), {
        pageTabs: aU
      } = (0, nU.useContext)(vj.f), {
        page: zU,
        urlMode: fU,
        goTo: tU
      } = (0, Ou.g)(), HU = function(UU) {
        return "superRank" === UU.kind ? "superRank" : "pack" === UU.kind ? UU.pack : null
      }(zU), {
        gameState: DU
      } = (0, lU.p)(["gameState"]), RU = (0, JU.h)(), SU = "landingPage" === DU;
      ! function(UU, jU) {
        const [FU] = (0, nU.useState)(Tu.k), [OU, pU] = (0, nU.useState)(!1);
        FU && jU && !OU && pU(!0);
        const KU = (0, LU.v)(),
          TU = FU && OU && UU && !KU;
        (0, nU.useEffect)((() => {
          if (!TU) return;
          let UU = null,
            jU = null,
            nU = null;
          const FU = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, wu.getBillingClient)().purchaseUnderWay,
            OU = () => {
              var eU;
              null === (eU = nU) || void 0 === eU || eU(), nU = null, null !== UU && (clearTimeout(UU), UU = null), null !== jU && (clearTimeout(jU), jU = null)
            },
            pU = () => {
              (0, pu.n)(!1), (0, pu.j)(!1), OU(), UU = setTimeout((() => {
                UU = null, nU = (0, Ku.c)((() => {
                  nU = null, FU() ? pU() : ((0, pu.n)(!0), jU = setTimeout((() => {
                    jU = null, nU = (0, Ku.c)((() => {
                      nU = null, FU() ? pU() : (0, pu.j)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => eU(7402))).then((UU => {
                    UU.startBackgroundGameSetup()
                  }), (UU => {
                    console.warn("Background game setup: its chunk failed to load", UU)
                  })))
                }))
              }), 2e3)
            };
          for (const eU of qu) window.addEventListener(eU, pU, {
            capture: !0,
            passive: !0
          });
          return pU(), () => {
            for (const UU of qu) window.removeEventListener(UU, pU, {
              capture: !0
            });
            OU(), (0, pu.n)(!1), (0, pu.j)(!1)
          }
        }), [TU])
      }(FU && RU && SU, "pack" === zU.kind), (0, Ve.k)(FU), vA(FU);
      const cU = (0, nA.s)();
      (0, nU.useEffect)((() => {
        RU && (0, JA.prefetchStoreOffers)(SU)
      }), [RU, SU]), (0, nU.useEffect)((() => {
        RU && !FU && SU && (0, uu.y)()
      }), [RU, FU, SU]);
      const [NU, XU] = (0, nU.useState)(0), oU = (0, nU.useRef)(0), [EU, BU] = (0, nU.useState)(null), [ZU, rU] = (0, nU.useState)(null), [YU, GU] = (0, nU.useState)(null), [hU, VU] = (0, nU.useState)(null), [yU, iU] = (0, nU.useState)(0), gU = (0, nU.useRef)(null), QU = (0, nU.useRef)(null), [CU, mU] = (0, nU.useState)(!1), kU = (0, nU.useRef)(null), sU = (0, nU.useRef)(null), bU = (0, nU.useRef)(null), MU = (0, nU.useRef)(!1), xU = (0, Qe.B)(), vU = (0, nU.useRef)(0);

      function PU() {
        XU((UU => UU + 1))
      }(0, nU.useEffect)((() => {
        if (FU) {
          if (Tl = !0, (0, Qe.o)(), xU && xU.seq !== vU.current) {
            var UU;
            vU.current = xU.seq, "loginResume" !== xU.source && (0, Qe.y)();
            const jU = (0, Qe.c)(xU);
            fU || tU(jU), VU(null !== (UU = xU.highlight) && void 0 !== UU ? UU : null);
            const eU = "newPlayerDeal" === xU.source || "loginResume" === xU.source && void 0 !== xU.highlight && (0, PA.f)(KU).includes(xU.highlight);
            iU((UU => eU ? UU + 1 : 0)), rU(null), "gift" === xU.mode && xU.giftRecipientName ? uU.choose(xU.giftRecipientName, "prefilled") : uU.clear(), "gift" !== xU.mode || xU.giftRecipientName || PU()
          }
        } else iU(0)
      }), [FU, xU]), (0, Qe.A)(FU, xU, (UU => {
        (0, IU.reportAnalyticsClick)({
          id: "store.open",
          value: UU
        })
      }));
      const dU = (0, PA.I)(),
        Uj = null !== hU && null === dU && null === (0, PA.i)((0, PA.e)(KU)) && (0, PA.f)(KU).includes(hU);
      (0, nU.useEffect)((() => {
        if (!hU) return;
        const UU = setTimeout((() => {
          VU(null)
        }), Uj ? 15e3 : 4e3);
        return () => {
          clearTimeout(UU)
        }
      }), [hU, Uj]), (0, nU.useLayoutEffect)((() => {
        if (!FU) return sU.current = null, void(bU.current = null);
        var UU, jU;
        if (HU) return sU.current = HU, void(null === (UU = QU.current) || void 0 === UU || null === (jU = UU.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === jU || jU.focus());
        const eU = gU.current;
        if (eU && sU.current) {
          const UU = bU.current;
          null !== UU && (eU.scrollTop = UU);
          const jU = eU.querySelector(`[data-store-item="${sU.current}"]`);
          if (jU) {
            const nU = jU.getBoundingClientRect(),
              FU = eU.getBoundingClientRect();
            jU.focus({
              preventScroll: null !== UU && nU.bottom > FU.top && nU.top < FU.bottom
            })
          }
          sU.current = null
        }
      }), [HU, FU]), (0, nU.useEffect)((() => {
        rU(null)
      }), [uU.query, HU]), (0, nU.useEffect)((() => {
        if (!YU) return;
        const UU = setTimeout((() => {
          GU(null)
        }), 8e3);
        return () => {
          clearTimeout(UU)
        }
      }), [YU]);
      const jj = KU.superRankInfo,
        ej = KU.getOwnedCosmeticPacks(),
        nj = (0, nu.p)(uU.query),
        Fj = (0, nu.g)({
          mode: nj,
          playerKnown: qU,
          superRankInfo: jj,
          soldTierId: (0, De.q)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: ej,
          packs: xq.t,
          recipient: uU.recipient
        }),
        Oj = KU.isLoggedIn();
      (0, nU.useEffect)((() => {
        if (!Oj || !FU) return;
        const UU = (0, PA.f)(KU),
          jU = (0, Qe.y)((jU => !0 !== jU.newPlayerDeal && !UU.includes(jU.item))),
          eU = jU && (0, nu.m)(jU, xq.t);
        jU && eU && ((0, IU.reportAnalyticsClick)({
          id: "store.login_resume",
          value: jU.item
        }), (0, Qe.s)(eU))
      }), [Oj, FU]);
      const Kj = FU && "gift" === nj,
        Tj = (0, nU.useRef)(Kj);
      Tj.current = Kj;
      const wj = "none" !== uU.recipient.status,
        qj = (0, nU.useRef)(!1);
      (0, nU.useEffect)((() => {
        Kj ? wj && !qj.current && (qj.current = !0, async function(UU) {
          var jU;
          if ("gift" === (null === (jU = (0, nl.f)()) || void 0 === jU ? void 0 : jU.show)) return void Ol(nl.b);
          const eU = await (0, Xe.getPremiumCurrencyWallet)();
          null !== eU && eU.ungiftable > 0 && UU() && Ol(eU)
        }((() => Tj.current))) : qj.current = !1
      }), [Kj, wj]);
      const uj = (0, nu.q)({
        superRankDaysLeft: Fj.superRankDaysLeft,
        openedThisSession: Tl || FU,
        seenNewItems: (0, Qe.k)()
      });
      (0, nU.useEffect)((() => {
        (0, Qe.x)(uj)
      }), [uj]);
      const Aj = "self" === nj,
        lj = QA(FU, FU && Aj && "board" === zU.kind);
      if (!FU || !TU) return CU && mU(!1), null;
      const Jj = WU > AU,
        Wj = Jj && AU <= 700,
        aj = !Wj && WU <= 420,
        zj = "gift" === nj ? (0, nu.i)(uU.recipient) : null,
        fj = null !== EU,
        tj = "gift" === nj ? {
          name: zj,
          cosmetics: uU.recipientCosmetics,
          gift: !0
        } : {
          name: qU && KU.getPlayerName() || null,
          cosmetics: KU.getPlayerCosmetics(),
          gift: !1
        };

      function Hj(UU, jU) {
        (0, IU.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${jU?"gift":"self"}:${UU}`
        }), jU && (uU.recordGift(jU.name, UU), Dj(jU))
      }

      function Dj(UU) {
        (0, Fu.h)({
          name: UU.name,
          cosmetics: UU.cosmetics
        }), tU(pl), GU((jU => {
          var eU;
          return {
            name: UU.name,
            seq: (null !== (eU = null === jU || void 0 === jU ? void 0 : jU.seq) && void 0 !== eU ? eU : 0) + 1
          }
        }))
      }
      async function Rj(UU) {
        var jU, eU;
        if (MU.current) return;
        rU(null), VU(null);
        const nU = "gift" === nj ? {
          name: (0, nu.i)(uU.recipient),
          cosmetics: uU.recipientCosmetics
        } : null;
        if (nU && !nU.name) return void PU();
        const FU = "superRank" === UU ? (0, De.q)(Date.now()).id : (0, vq.b)(UU),
          OU = (0, Qe.i)();
        MU.current = !0;
        const pU = await (0, ju.l)(FU, null !== (jU = null === nU || void 0 === nU ? void 0 : nU.name) && void 0 !== jU ? jU : null, Ae.e, OU);
        if (MU.current = !1, !pU) return;
        BU(UU);
        const KU = await Xe.premiumCurrencyWalletStore.purchase(FU, null !== (eU = null === nU || void 0 === nU ? void 0 : nU.name) && void 0 !== eU ? eU : null, pU, OU);
        if (BU(null), KU) return KU === Pq.g.rankTierNotSold && (0, Ve.e)(FU), void rU(KU);
        Hj(UU, nU), nU ? (0, eu.g)(pU) : (0, HA.e)(FU)
      }
      const Lj = en()("Store", {
        StoreGift: "gift" === nj,
        StorePortrait: Wj,
        StoreCompact: aj
      });
      let Sj = null;
      if ("pack" === zU.kind) {
        const UU = zU.pack,
          jU = Fj.packs.find((jU => jU.pack === UU)),
          eU = "error" === uU.recipient.status ? uU.recipient.error : null,
          nU = null !== ZU && void 0 !== ZU ? ZU : eU;
        Sj = (0, pe.jsx)(Pj.c, {
          ref: QU,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, pe.jsx)(Uu.c, {
            pack: UU,
            onBack: () => {
              tU(pl)
            },
            onPurchased: () => {
              Hj(UU, null)
            },
            giftCta: jU && (0, pe.jsx)(Ju.h, {
              state: "gift" === nj ? jU.state : "needsRecipient",
              item: UU,
              price: (cj = UU, "superRank" === cj ? (0, De.q)(Date.now()).price : (0, vq.e)(cj)),
              busy: fj,
              onAct: () => {
                Rj(UU)
              },
              onNeedRecipient: () => {
                kU.current ? kU.current.focus() : (tU(pl), PU())
              },
              highlight: hU === UU
            }),
            giftNote: nU && pU(nU),
            recipientInput: (0, pe.jsx)(lu.b, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: pU("socialBar:enterPlayerName"),
              giftRecipient: uU,
              inputRef: kU,
              text: uU.query
            }),
            onBuyForYourself: uU.clear,
            ownedPacks: ej,
            startAsGift: "gift" === nj,
            highlightCta: hU === UU
          }, UU)
        })
      }
      var cj;
      "superRank" === zU.kind && null !== Fj.superRank && (Sj = (0, pe.jsx)(Pj.c, {
        ref: QU,
        className: en()(Lj, "StoreDetailView"),
        clearFoot: !0,
        children: (0, pe.jsx)(zA, {
          state: Fj.superRank.state,
          daysLeft: Fj.superRankDaysLeft,
          wearer: tj,
          mode: nj,
          giftName: zj,
          busy: fj,
          highlight: "superRank" === hU,
          purchaseError: ZU,
          onBack: () => {
            tU(pl)
          },
          onChooseRecipient: () => {
            tU(pl), PU()
          },
          onAct: () => {
            Rj("superRank")
          }
        })
      }));
      const Nj = null === Sj;
      if (Nj && !CU && mU(!0), !Nj && !CU) return Sj;
      const Xj = (0, pe.jsx)(Au.c, {
        selfName: qU ? KU.getPlayerName() : "",
        giftRecipient: uU,
        suggestionsVersion: null !== (jU = null === YU || void 0 === YU ? void 0 : YU.seq) && void 0 !== jU ? jU : 0,
        pulseSignal: Nj ? NU : 0,
        focusedSignalRef: oU,
        disabled: fj || !qU,
        self: cU ? "menu" : "radio",
        onAskForName: PU
      });
      return (0, pe.jsxs)(pe.Fragment, {
        children: [Sj, (0, pe.jsx)(Pj.c, {
          className: Lj,
          style: Nj ? void 0 : Kl,
          children: (0, pe.jsxs)("div", {
            ref: gU,
            className: "StoreScroller",
            onScroll: UU => {
              Nj && (bU.current = UU.currentTarget.scrollTop)
            },
            children: [(Jj || aU) && Xj, !Jj && !aU && Nj && (0, pe.jsx)(vj.e, {
              children: (0, pe.jsx)("div", {
                className: en()("StoreBarControls", {
                  StoreCompact: aj
                }),
                children: Xj
              })
            }), YU && (0, pe.jsxs)(Fn.c, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                GU(null)
              },
              children: [(0, pe.jsx)(dq.d, {
                showSignal: YU.seq
              }), nu.d, " ", pU("store:giftSent", {
                name: YU.name
              })]
            }, YU.seq), !YU && ZU && (0, pe.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: pU(ZU)
            }), Aj && lj.claimFailed, (0, pe.jsx)(uA, {
              layout: Fj,
              hidden: !Nj,
              mountAtOnce: null !== sU.current,
              bundleGift: "gift" === nj ? {
                recipientName: zj,
                lookingUp: "pending" === uU.recipient.status,
                busy: fj,
                onNeedRecipient: PU,
                onSent: UU => {
                  (0, IU.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), Dj({
                    name: UU,
                    cosmetics: uU.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, nu.t)(jj),
              busy: fj,
              highlightItem: hU,
              onOpen: function(UU) {
                (0, IU.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: UU
                }), tU((0, Qe.e)(UU))
              },
              onAct: Rj,
              onNeedRecipient: PU,
              dailyDropTile: Aj && lj.tile,
              rankWearer: tj,
              portrait: Wj,
              memberCoresShown: "self" === nj && SU,
              dealBanner: "self" === nj && null !== dU && (0, pe.jsx)(el, {
                view: dU,
                highlight: hU,
                scrollSignal: yU,
                onScrolledIntoView: () => {
                  iU(0)
                }
              })
            }), lj.reveal]
          })
        })]
      })
    }));
    var ql = eU(12814),
      ul = eU(5785),
      Al = (eU(38877), eU(3191)),
      ll = eU(1863),
      Jl = eU(38882),
      Wl = eU(5600),
      al = eU(5468),
      zl = eU(5630),
      fl = eU(5611),
      tl = eU(5708),
      Hl = eU(5658),
      Dl = eU(5492),
      Rl = eU(4280),
      Ll = eU(3139),
      Sl = eU(3241),
      cl = eU(2754),
      Nl = eU(5576),
      Xl = eU(5573),
      ol = eU(3304),
      El = eU(1298),
      Bl = eU(5716);

    function Zl(UU) {
      let {
        friends: jU,
        loading: eU,
        followsLeader: nU,
        showHiddenLocationWarning: FU
      } = UU;
      const {
        t: pU
      } = (0, wU.P)(), {
        userContext: KU
      } = (0, OU.b)();
      return (0, pe.jsxs)(Bl.b, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, pe.jsx)(fl.g, {
          label: (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsx)(Ue.c, {
              name: cl.e
            }), " ", pU("socialBar:friends")]
          }),
          meta: (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsx)(fl.e, {
              count: jU.length
            }), jU.length >= (0, Se.b)(KU.getPlayerRanks()) && (0, pe.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: pU("socialBar:limitReached")
            })]
          })
        }), FU && (0, pe.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, pe.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, pe.jsx)(Ue.c, {
              name: "info-circle"
            })
          }), (0, pe.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: pU("socialBar:locationIsHidden")
          })]
        }), eU && (0, pe.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, pe.jsx)(je.e, {})
        }), !eU && 0 === jU.length && (0, pe.jsx)(tl.b, {
          icon: "user-plus",
          children: pU("socialBar:noFriends")
        }), !eU && jU.length > 0 && (0, pe.jsx)("div", {
          className: "PlayerRows",
          children: (0, pe.jsx)(xK.c, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [jU],
            children: jU.map(((UU, eU) => (0, pe.jsx)(al.f, {
              playerSocialPreview: UU,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: UU => {
                be.d.removeFriendFromState(UU)
              },
              zIndex: jU.length - eU,
              children: (0, pe.jsx)(al.b, {
                friend: UU,
                followsLeader: nU,
                analyticsSurface: "social_menu"
              })
            }, `${UU.name}_${UU.isError}`)))
          })
        })]
      })
    }
    var rl = eU(5568);

    function Yl(UU) {
      let {
        show: jU
      } = UU;
      return jU ? (0, pe.jsx)(Il, {}) : null
    }

    function Il() {
      const {
        t: UU
      } = (0, wU.P)(), {
        followsLeader: jU,
        partyInformation: eU
      } = (0, Al.m)(), {
        loading: FU,
        friends: OU,
        requests: pU,
        invites: KU,
        sameNetwork: TU
      } = (0, be.i)(), {
        hideSocialLocationFrom: qU
      } = (0, lU.p)(["hideSocialLocationFrom"]), uU = El.f && (0, Se.k)(qU), [AU, JU] = (0, nU.useState)(ol.l);
      (0, nU.useEffect)((() => {
        (0, ol.e)()
      }), []);
      const WU = pU.map((UU => UU.name)),
        {
          state: aU,
          recentRequesters: zU
        } = (0, Dl.l)(),
        fU = new Map([...("loaded" === aU.status ? aU.recentPlayers : []).map((UU => [UU.preview.name, UU])), ...zU.map((UU => [UU.name, UU]))]);
      return (0, pe.jsx)(Pj.c, {
        children: (0, pe.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, pe.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, pe.jsx)(Jl.b, {
              children: !(0, rl.b)() && (0, pe.jsx)(Wl.d, {
                title: UU("socialBar:inviteFriendsToParty"),
                players: (0, Wl.g)(OU, eU),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })
            }), (0, pe.jsxs)(Bl.b, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, pe.jsx)(fl.g, {
                label: (0, pe.jsxs)(pe.Fragment, {
                  children: [(0, pe.jsx)(Ue.c, {
                    name: "user-plus"
                  }), " ", UU("socialBar:addFriend")]
                })
              }), (0, pe.jsx)(Xl.d, {
                analyticsValue: "social_menu"
              }), (0, pe.jsx)(Nl.d, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), KU.length > 0 && (0, pe.jsxs)(Bl.b, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, pe.jsx)(fl.g, {
                label: (0, pe.jsxs)(pe.Fragment, {
                  children: [(0, pe.jsx)(Ue.c, {
                    name: "bell"
                  }), " ", UU("socialBar:invites")]
                }),
                meta: (0, pe.jsx)(fl.e, {
                  count: KU.length
                })
              }), KU.map((jU => (0, pe.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, pe.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, pe.jsx)(Rl.b, {
                    invite: jU
                  })
                }), (0, pe.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, pe.jsx)(Rl.e, {
                    invite: jU
                  })
                }), (0, pe.jsx)(dj.o, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Ll.i)(jU)
                  },
                  analyticsClick: (0, Ll.j)(jU, !0, "social_menu"),
                  children: "playRequest" === jU.destination.kind ? UU("general:accept") : UU("general:join")
                }), (0, pe.jsx)(ll.f, {
                  tooltipInner: (0, pe.jsx)(pe.Fragment, {
                    children: UU("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, pe.jsx)(dj.i, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === AU || void 0 === AU ? void 0 : AU.kind) && AU.inviteId === jU.id,
                    onClick: () => {
                      be.d.declineInvite(jU.id)
                    },
                    analyticsClick: (0, Ll.j)(jU, !1, "social_menu"),
                    children: (0, pe.jsx)(Ue.c, {
                      name: "xmark"
                    })
                  })
                })]
              }, jU.id)))]
            }), (0, pe.jsxs)(Bl.b, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, pe.jsx)(fl.g, {
                label: (0, pe.jsxs)(pe.Fragment, {
                  children: [(0, pe.jsx)(Ue.c, {
                    name: cl.f
                  }), " ", UU("socialBar:requests")]
                }),
                meta: (0, pe.jsxs)(pe.Fragment, {
                  children: [(0, pe.jsx)(fl.e, {
                    count: pU.length
                  }), pU.length === Se.r && (0, pe.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: UU("socialBar:limitReached")
                  })]
                })
              }), FU && (0, pe.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, pe.jsx)(je.e, {})
              }), !FU && 0 === pU.length && (0, pe.jsx)(tl.b, {
                icon: "user-check",
                children: UU("socialBar:noFriendRequests")
              }), !FU && pU.length > 0 && (0, pe.jsx)("div", {
                className: "PlayerRows",
                children: (0, pe.jsx)(xK.c, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [pU],
                  children: pU.map(((jU, eU) => {
                    const nU = fU.get(jU.name);
                    return (0, pe.jsxs)(al.f, {
                      playerSocialPreview: jU,
                      zIndex: pU.length - eU,
                      padDefaultFocus: (0, ol.k)(AU, jU.name, eU),
                      status: nU && (0, pe.jsx)(Hl.e, {
                        gameNameWithVariation: nU.gameNameWithVariation,
                        isPrivateLobby: nU.isPrivateLobby
                      }),
                      children: [(0, pe.jsx)(ll.f, {
                        tooltipInner: (0, pe.jsx)(pe.Fragment, {
                          children: UU("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, pe.jsx)(dj.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            JU((0, ol.i)(WU, eU)), (0, Sl.c)(jU.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, pe.jsx)(Ue.c, {
                            name: "check"
                          })
                        })
                      }), (0, pe.jsx)(ll.f, {
                        tooltipInner: (0, pe.jsx)(pe.Fragment, {
                          children: UU("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, pe.jsx)(dj.i, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            JU((0, ol.i)(WU, eU)), (0, Sl.c)(jU.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, pe.jsx)(Ue.c, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${jU.name}_${jU.isError}`)
                  }))
                })
              })]
            }), (0, pe.jsx)(Hl.h, {}), (El.f || (0, OF.h)()) && !FU && TU.length > 0 && (0, pe.jsxs)(Bl.b, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, pe.jsx)(fl.g, {
                label: (0, pe.jsxs)(pe.Fragment, {
                  children: [(0, pe.jsx)(Ue.c, {
                    name: "wifi"
                  }), " ", UU("socialBar:sameNetwork")]
                }),
                meta: (0, pe.jsx)(fl.e, {
                  count: TU.length
                })
              }), (0, pe.jsx)(zl.c, {
                players: TU,
                friends: OU,
                followsLeader: jU
              })]
            })]
          }), (0, pe.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, pe.jsx)(Zl, {
              friends: OU,
              loading: FU,
              followsLeader: jU,
              showHiddenLocationWarning: uU
            })
          })]
        })
      })
    }
    var Gl = eU(5263),
      hl = eU(3306),
      Vl = eU(5400),
      yl = eU(2113);
    let il = null,
      gl = 0;
    var Ql = eU(39538),
      Cl = eU(1215),
      ml = eU(5232);

    function kl(UU) {
      let {
        count: jU,
        claiming: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return 0 === jU ? null : (0, pe.jsx)(dj.o, {
        className: "SeasonPassClaimAllButton",
        loading: eU,
        onClick: () => {
          Qp.e.claimAll().catch((UU => {
            console.error("Failed to claim all season pass rewards", UU)
          }))
        },
        children: nU("seasonPass:claimAll", {
          count: jU
        })
      })
    }

    function sl(UU) {
      let {
        view: jU,
        claiming: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)(), {
        userContext: FU
      } = (0, OU.b)(), {
        config: pU,
        state: KU,
        tier: TU,
        xpIntoTier: qU,
        xpForNextTier: uU,
        placeholder: AU
      } = jU, lU = Date.now(), JU = (0, Vl.p)(jU, lU), WU = TU >= pU.tierCount, aU = !AU && JU && !WU && uU > 0, zU = uU > 0 && !WU ? Math.min(100, qU / uU * 100) : 100, fU = (0, Vl.h)(jU, lU);
      return (0, pe.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, pe.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, pe.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, pe.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: nU("seasonPass:titleSeason", {
                season: (0, qq.N)(nU, KU.seasonId)
              })
            }), (0, pe.jsx)(ll.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, pe.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, pe.jsx)("li", {
                  children: nU("seasonPass:infoEarnXp", {
                    xp: Ql.d
                  })
                }), (0, pe.jsx)("li", {
                  children: nU("seasonPass:infoTiers", {
                    xp: pU.xpPerTier,
                    tiers: pU.tierCount
                  })
                }), (0, pe.jsx)("li", {
                  children: nU("seasonPass:infoTracks")
                }), (0, pe.jsx)("li", {
                  children: nU("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, pe.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, pe.jsx)(Ue.c, {
              name: "hourglass"
            }), " ", JU ? nU("seasonPass:endsIn", {
              time: (0, ml.c)((jU.endsAtMs - lU) / 6e4)
            }) : (0, qq.b)(jU.claimEndsAtMs, nU, lU)]
          })]
        }), (0, pe.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, pe.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, pe.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: nU("seasonPass:tier"),
              "aria-label": AU ? void 0 : `${nU("seasonPass:tier")} ${TU}`,
              children: !AU && TU
            }), (0, pe.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": AU ? void 0 : Math.round(zU),
              "aria-busy": AU,
              children: [(0, pe.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${zU}%`
                }
              }), (0, pe.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!AU && WU && nU("seasonPass:passComplete"), aU && nU("seasonPass:xpProgress", {
                  xp: qU,
                  xpForNextTier: uU
                })]
              })]
            }), aU && (0, pe.jsxs)(pe.Fragment, {
              children: [(0, pe.jsx)(Ue.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, pe.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: TU + 1
              })]
            })]
          }), (0, pe.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [JU && !WU && fU && (0, pe.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, pe.jsx)(Ue.c, {
                name: "angles-up"
              }), " ", nU("seasonPass:xpBoostActive", {
                multiplier: fU.multiplier,
                time: (0, ml.c)(Math.ceil((fU.endsAtMs - lU) / 6e4))
              })]
            }), JU && !WU && !fU && (0, pe.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: nU("seasonPass:playToEarn")
            }), FU.type === Cl.d.ANONYMOUS && (0, pe.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: nU("seasonPass:logInToKeep")
            })]
          })]
        }), (0, pe.jsx)(kl, {
          count: jU.claimable.length,
          claiming: eU
        })]
      })
    }
    var bl = eU(5275),
      Ml = eU(5134),
      xl = eU(39542),
      vl = eU(39560),
      Pl = eU(39555);

    function dl(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: FU
      } = (0, wU.P)(), {
        config: OU,
        state: pU
      } = jU, KU = OU.tierCount, TU = (0, Vl.p)(jU) ? (0, Gl.j)(OU, pU.xp, KU) : null, [qU, uU] = (0, nU.useState)(null), AU = (0, nU.useRef)(!0);
      if ((0, nU.useEffect)((() => (AU.current = !0, () => {
          AU.current = !1
        })), []), null === TU && null === qU) return null;
      return (0, pe.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, pe.jsx)(ll.f, {
          tooltipInner: (0, pe.jsx)("div", {
            className: "CircleInfoTooltip",
            children: eU(pU.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, pe.jsx)(dj.o, {
            loading: null !== qU,
            onClick: () => {
              null !== TU && null === qU && (async UU => {
                const jU = (0, Gl.i)(OU, {
                  tier: KU,
                  track: pU.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, Pl.e)(eU, FU.code, jU, KU, UU)) return;
                uU(UU);
                const nU = await (0, Pl.i)(KU, UU);
                AU.current && uU(null), null !== nU && tF.h.showMessage({
                  translationKey: nU
                })
              })(TU)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${KU}:${TU}`
            },
            children: (0, pe.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [eU("seasonPass:unlockAll"), (0, pe.jsx)("span", {
                children: "\xb7"
              }), (0, pe.jsx)(zn.f, {
                amount: null !== TU && void 0 !== TU ? TU : qU
              })]
            })
          })
        })
      })
    }
    var UJ = eU(39563),
      jJ = eU(39168),
      eJ = eU(7313);
    const nJ = {
      display: "none"
    };

    function FJ(UU) {
      const [jU, eU] = (0, nU.useState)({
        show: UU,
        key: 0,
        hiddenKeys: []
      });
      jU.show !== UU && eU(UU ? {
        ...jU,
        show: UU
      } : {
        show: UU,
        key: jU.key + 1,
        hiddenKeys: [...jU.hiddenKeys, jU.key]
      });
      const FU = jU.hiddenKeys.length > 0;
      return (0, nU.useEffect)((() => {
        if (FU) return (0, Ku.c)((() => {
          eU((UU => ({
            ...UU,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [FU]), UU ? {
        keys: [...jU.hiddenKeys, jU.key],
        shownKey: jU.key
      } : {
        keys: jU.hiddenKeys,
        shownKey: null
      }
    }
    const OJ = {
        left: 1,
        right: 1
      },
      pJ = {
        left: 0,
        right: 0
      };

    function KJ(UU) {
      var jU, eU;
      let {
        view: FU,
        claimingKeys: pU,
        hyperWaitingCount: KU,
        onClaim: TU,
        hidden: qU = !1
      } = UU;
      const {
        t: uU
      } = (0, wU.P)(), AU = (0, nU.useRef)(null), lU = (0, nU.useRef)(null);
      (0, Iu.d)(lU);
      const {
        config: JU,
        tier: WU,
        xpIntoTier: aU,
        xpForNextTier: zU,
        state: fU
      } = FU, tU = (0, OU.b)().userContext.getOwnedCosmeticPacks(), HU = (0, Vl.p)(FU), DU = (0, vl.i)(fU.hasHyperRank, HU), RU = (0, nU.useRef)(!1);
      (0, nU.useLayoutEffect)((() => {
        FU.placeholder || (RU.current = !1)
      }), [FU.placeholder]);
      const LU = null !== (jU = null === (eU = FU.claimable[0]) || void 0 === eU ? void 0 : eU.tier) && void 0 !== jU ? jU : Math.min(WU + 1, JU.tierCount),
        {
          drawn: SU,
          allDrawn: cU,
          show: NU,
          showAll: XU
        } = (0, eJ.j)(JU.tierCount, TJ, qU),
        oU = (0, nU.useRef)(null);
      (0, nU.useLayoutEffect)((() => {
        const UU = AU.current;
        if (!RU.current) {
          var jU;
          const eU = UU.querySelector(`[data-tier="${LU}"]`).getBoundingClientRect(),
            nU = UU.getBoundingClientRect(),
            FU = !0 === (null === (jU = (0, OF.n)()) || void 0 === jU ? void 0 : jU.blockPassTargetClearOfFinal) ? getComputedStyle(UU) : null,
            OU = null === FU ? 0 : parseFloat(FU.scrollPaddingRight),
            pU = null === FU ? 0 : parseFloat(FU.scrollPaddingBottom);
          UU.scrollLeft += eU.left - nU.left - .3 * (UU.clientWidth - OU), UU.scrollTop += eU.top - nU.top - .3 * (UU.clientHeight - pU), oU.current = {
            left: UU.scrollLeft,
            top: UU.scrollTop
          }
        }
        cU || NU((0, eJ.b)(UU, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [LU, FU.placeholder]), (0, nU.useLayoutEffect)((() => {
        if (cU) return;
        const UU = AU.current;
        return (0, eJ.f)(UU, (() => {
          NU((0, eJ.b)(UU, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [cU, NU]), (0, jJ.c)(AU, {
        onWheel: () => {
          RU.current = !0
        }
      });
      const EU = zU > 0 ? aU / zU : 1;
      return (0, pe.jsxs)("div", {
        className: en()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !fU.hasHyperRank
        }),
        style: qU ? nJ : void 0,
        children: [(0, pe.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, pe.jsxs)("div", {
            className: en()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !fU.hasHyperRank || DU
            }),
            ref: lU,
            children: [(0, pe.jsx)(Ml.b, {
              track: "hyper",
              name: uU("seasonPass:hyperTrack"),
              locked: !fU.hasHyperRank
            }), (0, pe.jsx)(vl.e, {
              waitingCount: KU,
              hasHyperRank: fU.hasHyperRank,
              accruing: HU
            })]
          }), (0, pe.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, pe.jsx)(Ml.b, {
              track: "free",
              name: uU("seasonPass:freeTrack")
            })
          })]
        }), (0, pe.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: AU,
          onPointerDown: () => {
            RU.current = !0
          },
          onScroll: UU => {
            const jU = oU.current,
              {
                scrollLeft: eU,
                scrollTop: nU
              } = UU.currentTarget;
            cU || (null === jU || void 0 === jU ? void 0 : jU.left) === eU && jU.top === nU || XU()
          },
          children: (0, pe.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [JU.tiers.map((UU => {
              const jU = UU.tier,
                eU = function(UU, jU, eU) {
                  if (UU <= jU) return "reached";
                  return eU && UU === jU + 1 ? "earning" : "locked"
                }(jU, WU, HU),
                nU = "earning" === eU,
                OU = jU === JU.tierCount,
                KU = function(UU, jU, eU, nU, FU) {
                  const OU = Math.max(0, Math.min(1, FU));
                  if (UU < jU) return OJ;
                  const pU = nU && jU < eU;
                  return UU === jU ? pU ? {
                    left: 1,
                    right: Math.min(1, 2 * OU)
                  } : OJ : pU && UU === jU + 1 ? {
                    left: 0 === jU ? OU : Math.max(0, 2 * OU - 1),
                    right: 0
                  } : pJ
                }(jU, WU, JU.tierCount, HU, EU);
              return (0, pe.jsx)(wJ, {
                tierRewards: UU,
                final: OU,
                drawTiles: OU || jU >= SU.from && jU <= SU.to,
                nodeState: eU,
                roadFillLeft: KU.left,
                roadFillRight: KU.right,
                progress: nU ? EU : 0,
                freeState: FU.tileState({
                  tier: jU,
                  track: "free"
                }),
                hyperState: FU.tileState({
                  tier: jU,
                  track: "hyper"
                }),
                freeClaiming: pU.has((0, Vl.u)({
                  tier: jU,
                  track: "free"
                })),
                hyperClaiming: pU.has((0, Vl.u)({
                  tier: jU,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, qq.h)(JU, {
                  tier: jU,
                  track: "free"
                }, tU),
                hyperOwnedSuperGems: (0, qq.h)(JU, {
                  tier: jU,
                  track: "hyper"
                }, tU),
                hasHyperRank: fU.hasHyperRank,
                onClaim: TU
              }, jU)
            })), !FU.placeholder && (0, pe.jsx)(dl, {
              view: FU
            })]
          })
        })]
      })
    }
    const TJ = 2;
    const wJ = (0, nU.memo)((function(UU) {
      let {
        tierRewards: jU,
        final: eU,
        drawTiles: nU,
        nodeState: FU,
        roadFillLeft: OU,
        roadFillRight: pU,
        progress: KU,
        freeState: TU,
        hyperState: wU,
        freeClaiming: qU,
        hyperClaiming: uU,
        freeOwnedSuperGems: AU,
        hyperOwnedSuperGems: lU,
        hasHyperRank: JU,
        onClaim: WU
      } = UU;
      const {
        tier: aU
      } = jU;
      return (0, pe.jsxs)("div", {
        className: en()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: eU
        }),
        "data-tier": aU,
        children: [(0, pe.jsx)(AJ, {
          tier: aU,
          track: "hyper",
          reward: nU ? jU.hyper : null,
          tileState: wU,
          claiming: uU,
          ownedSuperGems: lU,
          hyperMark: uJ(JU, wU),
          final: eU,
          onClaim: WU
        }), (0, pe.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, pe.jsx)(qJ, {
            side: "left",
            fill: OU
          }), (0, pe.jsx)(qJ, {
            side: "right",
            fill: pU
          }), (0, pe.jsx)(UJ.e, {
            tier: aU,
            state: FU,
            progress: KU
          })]
        }), (0, pe.jsx)(AJ, {
          tier: aU,
          track: "free",
          reward: nU ? jU.free : null,
          tileState: TU,
          claiming: qU,
          ownedSuperGems: AU,
          hyperMark: null,
          final: eU,
          onClaim: WU
        })]
      })
    }));

    function qJ(UU) {
      let {
        side: jU,
        fill: eU
      } = UU;
      return (0, pe.jsx)("span", {
        className: en()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === jU,
          SeasonPassTrackRoadRight: "right" === jU,
          SeasonPassTrackRoadFilled: eU >= 1
        }),
        children: eU > 0 && eU < 1 && (0, pe.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": eU
          }
        })
      })
    }

    function uJ(UU, jU) {
      return UU ? null : "claimed" === jU ? "bolt" : "padlock"
    }

    function AJ(UU) {
      let {
        tier: jU,
        track: eU,
        reward: nU,
        tileState: FU,
        claiming: OU,
        ownedSuperGems: pU,
        hyperMark: KU,
        final: TU,
        onClaim: qU
      } = UU;
      const {
        t: uU
      } = (0, wU.P)();
      return nU ? (0, pe.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${eU}`,
        children: (0, pe.jsx)(bl.g, {
          reward: nU,
          tileState: FU,
          track: eU,
          size: "large",
          onClaim: () => {
            qU({
              tier: jU,
              track: eU
            })
          },
          claiming: OU,
          hyperMark: KU,
          ownedSuperGems: pU,
          onPreview: () => {
            (0, xl.j)(nU, {
              tier: jU,
              track: eU
            })
          },
          children: TU && (0, pe.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: uU("seasonPass:finalReward")
          })
        })
      }) : (0, pe.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${eU}`
      })
    }
    var lJ = eU(5417),
      JJ = (eU(39565), eU(7286)),
      WJ = eU(5088);

    function aJ(UU, jU) {
      return null === UU ? {
        name: jU("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : zJ(UU)
    }

    function zJ(UU) {
      var jU;
      return {
        name: null !== (jU = xq.b[UU].displayName) && void 0 !== jU ? jU : UU,
        previewUrl: (0, WJ.d)(UU)
      }
    }

    function fJ(UU) {
      let {
        className: jU,
        onBeforeOpen: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, me.usePurchasesAllowed)() ? (0, pe.jsxs)(dj.o, {
        className: jU,
        onClick: () => {
          null === eU || void 0 === eU || eU(), (0, Qe.s)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, pe.jsx)(Ue.c, {
          name: "gift"
        }), " ", nU("store:sendGift")]
      }) : null
    }

    function tJ(UU, jU, eU) {
      let nU = null;
      return null !== eU && (nU = eU.unlocked[jU] ? 0 : UU.superGems - eU.superGems), {
        pack: UU.pack,
        earnedBy: (0, pe.jsx)(zn.f, {
          amount: UU.superGems
        }),
        toGo: nU
      }
    }

    function HJ(UU, jU) {
      (0, xl.i)((0, pe.jsx)(DJ, {
        prize: UU,
        accruing: jU
      }))
    }

    function DJ(UU) {
      let {
        prize: {
          pack: jU,
          earnedBy: eU,
          toGo: FU,
          topPlaces: OU
        },
        accruing: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)(), TU = aJ(jU, KU), qU = (0, nU.useMemo)((() => null === jU ? null : (0, qq.j)(jU)), [jU]), uU = function(UU, jU, eU) {
        if (null === jU) return null;
        if (0 === jU) return UU("seasonPass:giftingUnlocked");
        return eU ? UU("seasonPass:giftingPreviewLocked", {
          superGems: jU.toLocaleString()
        }) : UU("seasonPass:seasonOver")
      }(KU, FU, pU);
      return (0, pe.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, pe.jsx)(bA.c, {
          children: TU.name
        }), (0, pe.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, pe.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: eU
          }), (0, pe.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, pe.jsx)(Ue.c, {
              name: "gift"
            }), KU("seasonPass:giftingTab")]
          })]
        }), (0, pe.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== qU && (0, pe.jsx)(xl.d, {
            outfit: qU
          }), null === qU && (0, pe.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, pe.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== TU.previewUrl && (0, pe.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: TU.previewUrl,
                alt: "",
                draggable: !1
              }), null === TU.previewUrl && (0, pe.jsx)(Ue.c, {
                name: "crown"
              })]
            })
          })]
        }), null === jU && (0, pe.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: KU("seasonPass:giftingUltraCharacterText")
        }), null !== jU && void 0 !== OU && (0, pe.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, pe.jsx)(yu.c, {
            tier: xq.b[jU].tier
          }), KU("seasonPass:giftingTopPrizeText", {
            places: OU
          })]
        }), null !== uU && (0, pe.jsxs)("div", {
          className: en()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === FU
          }),
          children: [(0, pe.jsx)(Ue.c, {
            name: 0 === FU ? "check" : "lock"
          }), uU]
        }), 0 !== FU && pU && (0, pe.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, pe.jsx)(fJ, {
            onBeforeOpen: xl.f
          })
        })]
      })
    }
    var RJ = eU(5387);

    function LJ(UU) {
      let {
        config: jU,
        own: eU,
        accruing: nU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)(), OU = (0, me.usePurchasesAllowed)(), pU = (0, RJ.g)(nU && OU);
      return (0, pe.jsxs)(Fn.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, pe.jsxs)("div", {
          children: [(0, pe.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, pe.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: FU("seasonPass:giftingExplainerTitle")
            }), (0, pe.jsx)(ll.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, pe.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, pe.jsx)("li", {
                  children: FU("seasonPass:giftingUltraCharacterText")
                }), (0, pe.jsx)("li", {
                  children: FU("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, pe.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: FU("seasonPass:giftingExplainerText")
          })]
        }), (0, pe.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [jU.tiers.map(((UU, jU) => (0, pe.jsx)(SJ, {
            prize: tJ(UU, jU, eU),
            accruing: nU
          }, UU.pack))), (0, pe.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), jU.topPacks.map(((UU, jU) => {
            let {
              pack: OU,
              places: pU
            } = UU;
            return (0, pe.jsx)(SJ, {
              prize: {
                pack: OU,
                earnedBy: FU("seasonPass:giftingTopPlaces", {
                  places: pU
                }),
                toGo: null !== eU && void 0 !== eU && eU.topPacksOwned[jU] ? 0 : null,
                topPlaces: pU
              },
              accruing: nU
            }, OU)
          })), (0, pe.jsx)(SJ, {
            prize: {
              pack: null,
              earnedBy: FU("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: nU
          })]
        }), nU && (0, pe.jsx)(fJ, {
          className: "SeasonGiftingExplainerCta"
        }), pU && (0, pe.jsx)(RJ.e, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function SJ(UU) {
      let {
        prize: jU,
        accruing: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)(), FU = aJ(jU.pack, nU);
      return (0, pe.jsxs)("button", {
        type: "button",
        className: en()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === jU.pack
        }),
        onClick: () => {
          HJ(jU, eU)
        },
        children: [(0, pe.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== FU.previewUrl && (0, pe.jsx)("img", {
            src: FU.previewUrl,
            alt: "",
            draggable: !1
          }), null === FU.previewUrl && (0, pe.jsx)(Ue.c, {
            name: "crown"
          })]
        }), (0, pe.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: FU.name
        }), (0, pe.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: jU.earnedBy
        })]
      })
    }
    eU(39567);
    var cJ = eU(7288),
      NJ = eU(5257),
      XJ = eU(5005);

    function oJ(UU) {
      var jU, eU;
      let {
        leaderboard: nU,
        config: FU,
        accruing: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)(), TU = (0, JJ.h)(nU), qU = (0, WJ.d)((0, cJ.f)(FU).pack), {
        userContext: uU
      } = (0, OU.b)(), AU = (0, cJ.g)(FU.tiers, nU.own.superGems, uU.playerHasRank("developer"), !0 === nU.totalsForAll) ? nU.own.superGems : null, lU = FU.tiers.length, JU = void 0 !== nU.around && nU.around.length > 0 ? nU.around : null, WU = null !== JU && JU[0].rank > (null !== (jU = null === (eU = nU.entries.at(-1)) || void 0 === eU ? void 0 : eU.rank) && void 0 !== jU ? jU : 0) + 1;
      return (0, pe.jsxs)(Fn.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, pe.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: KU("seasonPass:giftingLeaderboard")
        }), 0 === nU.entries.length && (0, pe.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: KU("seasonPass:giftingEmpty")
        }), nU.entries.length > 0 && (0, pe.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: nU.entries.map((UU => (0, pe.jsx)(EJ, {
            entry: UU,
            totalsForAll: !0 === nU.totalsForAll,
            config: FU,
            accruing: pU,
            topPackUrl: qU,
            lastTier: lU
          }, UU.player.name)))
        }), null !== JU && (0, pe.jsxs)("div", {
          className: en()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === nU.totalsForAll
          }),
          children: [WU && (0, pe.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, pe.jsx)(Ue.c, {
              name: "ellipsis"
            })
          }), (0, pe.jsx)("ol", {
            className: en()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !WU
            }),
            role: "list",
            children: JU.map((UU => (0, pe.jsx)(EJ, {
              entry: UU,
              totalsForAll: !0 === nU.totalsForAll,
              config: FU,
              accruing: pU,
              topPackUrl: qU,
              lastTier: lU
            }, UU.player.name)))
          })]
        }), null === JU && null !== TU && (0, pe.jsxs)("div", {
          className: en()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === nU.totalsForAll
          }),
          children: ["number" === typeof TU && (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsx)("span", {
              className: "SeasonGiftingRank",
              children: TU.toLocaleString()
            }), (0, pe.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: KU("seasonPass:giftingYou")
            })]
          }), "unnumbered" === TU && (0, pe.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: KU("seasonPass:giftingYou")
          }), "unranked" === TU && (0, pe.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: KU("seasonPass:giftingNotRanked", {
              places: NJ.d.toLocaleString()
            })
          }), (0, pe.jsx)(rJ, {
            superGems: AU,
            lastTier: lU
          })]
        })]
      })
    }

    function EJ(UU) {
      let {
        entry: jU,
        totalsForAll: eU,
        config: nU,
        accruing: FU,
        topPackUrl: OU,
        lastTier: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)();
      return (0, pe.jsxs)("li", {
        className: en()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: jU.isOwn,
          SeasonGiftingRowTop: null !== jU.topPlace
        }),
        children: [(0, pe.jsx)("span", {
          className: "SeasonGiftingRank",
          children: jU.rank.toLocaleString()
        }), (0, pe.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, pe.jsx)(XJ.f, {
            playerSocialPreview: {
              ...jU.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), eU && (0, pe.jsx)(ZJ, {
          topPlace: jU.topPlace,
          config: nU,
          accruing: FU
        }), !eU && (0, pe.jsxs)(pe.Fragment, {
          children: [1 === jU.topPlace && (0, pe.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: KU("seasonPass:giftingWinsCharacter"),
            "aria-label": KU("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, pe.jsx)(Ue.c, {
              name: "crown"
            })
          }), null !== jU.topPlace && null !== OU && (0, pe.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: OU,
            alt: KU("seasonPass:giftingWinsCape"),
            title: KU("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, pe.jsx)(rJ, {
          superGems: jU.superGems,
          lastTier: pU
        })]
      })
    }
    const BJ = {
      seasonGifting1GiftBot: "robot"
    };

    function ZJ(UU) {
      let {
        topPlace: jU,
        config: eU,
        accruing: nU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)(), pU = (0, OU.b)().userContext.getOwnedCosmeticPacks();
      if (null === jU) return null;
      const KU = [];
      1 === jU && KU.push({
        key: "ultra",
        name: FU("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: FU("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const TU = [...eU.topPacks].sort(((UU, jU) => UU.places - jU.places));
      for (const {
          pack: OU,
          places: wU
        }
        of TU)
        if (jU <= wU) {
          var qU;
          const UU = zJ(OU);
          KU.push({
            key: OU,
            name: UU.name,
            previewUrl: UU.previewUrl,
            icon: null !== (qU = BJ[OU]) && void 0 !== qU ? qU : null,
            prize: {
              pack: OU,
              earnedBy: FU("seasonPass:giftingTopPlaces", {
                places: wU
              }),
              toGo: pU.includes(OU) ? 0 : null,
              topPlaces: wU
            }
          })
        } return (0, pe.jsx)(pe.Fragment, {
        children: KU.map((UU => {
          let {
            key: jU,
            name: eU,
            previewUrl: FU,
            icon: OU,
            prize: pU
          } = UU;
          return (0, pe.jsxs)("button", {
            type: "button",
            className: en()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === OU
            }),
            title: eU,
            "aria-label": eU,
            onClick: () => {
              HJ(pU, nU)
            },
            children: [null !== OU && (0, pe.jsx)(Ue.c, {
              name: OU
            }), null === OU && null !== FU && (0, pe.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: FU,
              alt: "",
              draggable: !1
            })]
          }, jU)
        }))
      })
    }

    function rJ(UU) {
      let {
        superGems: jU,
        lastTier: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return null === jU ? (0, pe.jsx)(ll.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: nU("seasonPass:giftingTotalsHidden", {
          tier: eU
        })
      }) : (0, pe.jsx)(zn.f, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: jU
      })
    }

    function YJ(UU) {
      var jU, eU;
      let {
        config: FU,
        own: OU,
        accruing: pU
      } = UU;
      const {
        t: KU
      } = (0, wU.P)(), TU = null !== (jU = null === OU || void 0 === OU ? void 0 : OU.superGems) && void 0 !== jU ? jU : 0, qU = null !== (eU = null === OU || void 0 === OU ? void 0 : OU.unlocked) && void 0 !== eU ? eU : [], uU = FU.tiers[FU.tiers.length - 1], AU = null !== OU && qU.every(Boolean), lU = Math.min((0, cJ.c)(FU.tiers, TU), FU.tiers.length - 1);
      return (0, pe.jsxs)(Fn.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, pe.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, pe.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: KU("seasonPass:giftingYourGifts")
          }), AU && pU && (0, pe.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: KU("seasonPass:giftingAllUnlocked")
          }), !pU && (0, pe.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: KU("seasonPass:seasonOver")
          })]
        }), null !== OU && (0, pe.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": KU("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": uU.superGems,
          "aria-valuenow": Math.min(TU, uU.superGems),
          "aria-valuetext": KU("seasonPass:giftingTotalA11y", {
            superGems: TU.toLocaleString()
          })
        }), (0, pe.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: FU.tiers.map(((UU, jU) => {
            const eU = zJ(UU.pack),
              wU = (0, JJ.d)(FU.tiers, jU, TU);
            return (0, pe.jsxs)(nU.Fragment, {
              children: [(0, pe.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, pe.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * wU + "%"
                  }
                }), null !== OU && jU === lU && (0, pe.jsx)(Fn.c, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": wU
                  },
                  children: (0, pe.jsx)(zn.f, {
                    amount: TU
                  })
                })]
              }), (0, pe.jsxs)("button", {
                type: "button",
                className: en()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: qU[jU]
                }),
                onClick: () => {
                  HJ(tJ(UU, jU, OU), pU)
                },
                children: [(0, pe.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, pe.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: KU("seasonPass:previewTier", {
                      tier: jU + 1
                    })
                  }), null !== eU.previewUrl && (0, pe.jsx)("img", {
                    src: eU.previewUrl,
                    alt: "",
                    draggable: !1
                  }), qU[jU] && (0, pe.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: KU("seasonPass:giftingUnlocked"),
                    children: (0, pe.jsx)(Ue.c, {
                      name: "check"
                    })
                  })]
                }), (0, pe.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: eU.name
                }), (0, pe.jsx)(zn.f, {
                  className: "SeasonGiftingRoadAmount",
                  amount: UU.superGems
                })]
              })]
            }, UU.pack)
          }))
        })]
      })
    }

    function IJ(UU) {
      let {
        message: jU,
        onRetry: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, pe.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, pe.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: jU
        }), (0, pe.jsx)(dj.f, {
          className: "SeasonPassScreenRetry",
          onClick: eU,
          children: nU("seasonPass:retry")
        })]
      })
    }
    var GJ = eU(7292);

    function hJ(UU) {
      let {
        seasonId: jU,
        config: eU,
        accruing: nU
      } = UU;
      const {
        t: FU
      } = (0, wU.P)(), {
        state: pU,
        retry: KU
      } = (0, GJ.b)(jU, !0), TU = (0, OU.b)().userContext.getOwnedCosmeticPacks(), qU = "loaded" === pU.status ? {
        superGems: pU.leaderboard.own.superGems,
        unlocked: (0, JJ.l)(eU.tiers, pU.leaderboard.own.superGems, TU),
        topPacksOwned: eU.topPacks.map((UU => {
          let {
            pack: jU
          } = UU;
          return TU.includes(jU)
        }))
      } : null;
      return (0, pe.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, pe.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === pU.status && (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsx)(YJ, {
              config: eU,
              own: null,
              accruing: nU
            }), (0, pe.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, pe.jsx)(je.e, {})
            })]
          }), "error" === pU.status && (0, pe.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, pe.jsx)(IJ, {
              message: FU("seasonPass:errorLoadGifting"),
              onRetry: KU
            })
          }), "loaded" === pU.status && null !== qU && (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsx)(YJ, {
              config: eU,
              own: qU,
              accruing: nU
            }), (0, pe.jsx)(oJ, {
              leaderboard: pU.leaderboard,
              config: eU,
              accruing: nU
            })]
          })]
        }), (0, pe.jsx)(LJ, {
          config: eU,
          own: qU,
          accruing: nU
        })]
      })
    }
    var VJ = eU(10477);

    function yJ(UU) {
      let {
        show: jU
      } = UU;
      const {
        keys: eU,
        shownKey: nU
      } = FJ(jU);
      return (0, pe.jsx)(pe.Fragment, {
        children: eU.map((UU => (0, pe.jsx)(iJ, {
          show: UU === nU
        }, UU)))
      })
    }

    function iJ(UU) {
      let {
        show: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), FU = (0, Qp.h)();
      (0, nU.useEffect)((() => jU ? xl.f : void 0), [jU]);
      const [pU, KU] = (0, hl.f)(jU, (UU => {
        (0, IU.reportAnalyticsClick)({
          id: "season_pass.open",
          value: UU
        })
      })), {
        userContext: TU
      } = (0, OU.b)(), qU = "loaded" === FU.status ? FU.view : "noSeason" === FU.status ? null : function(UU) {
        var jU;
        let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const nU = (0, Qu.A)(eU),
          FU = (0, yl.g)(nU);
        if (null === FU) return null;
        if ((null === (jU = il) || void 0 === jU ? void 0 : jU.config) !== FU || il.state.hasHyperRank !== UU || gl !== (0, Qu.e)()) {
          gl = (0, Qu.e)();
          const jU = {
            seasonId: FU.seasonId,
            seasonNumber: FU.seasonNumber,
            xp: 0,
            endsInMs: FU.endsAtMs - nU,
            claimEndsInMs: FU.endsAtMs + FU.claimGraceMs - nU,
            hasHyperRank: UU,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          il = {
            ...(0, Vl.f)(FU, jU, eU),
            claimable: [],
            placeholder: !0
          }
        }
        return il
      }(TU.getPlayerRanks().includes("hyper"));
      return (0, pe.jsxs)(Pj.c, {
        className: "SeasonPassScreen",
        style: jU ? void 0 : nJ,
        bleed: !0,
        children: [null === qU && "loading" === FU.status && (0, pe.jsx)(je.e, {}), null === qU && "error" === FU.status && (0, pe.jsx)(gJ, {}), "noSeason" === FU.status && (0, pe.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, pe.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, qq.d)(eU)
          })
        }), null !== qU && (0, pe.jsx)(CJ, {
          show: jU,
          view: qU,
          claimingKeys: "loaded" === FU.status ? FU.claimingKeys : QJ,
          loadFailed: "error" === FU.status,
          tab: pU,
          onTabChange: KU
        })]
      })
    }

    function gJ() {
      const {
        t: UU
      } = (0, wU.P)();
      return (0, pe.jsx)(IJ, {
        message: UU("seasonPass:errorLoad"),
        onRetry: () => {
          Qp.e.retry()
        }
      })
    }
    const QJ = new Set;

    function CJ(UU) {
      let {
        show: jU,
        view: eU,
        claimingKeys: FU,
        loadFailed: OU,
        tab: pU,
        onTabChange: KU
      } = UU;
      const {
        t: TU
      } = (0, wU.P)(), qU = eU.config.gifting, uU = null !== qU && "gifting" === pU, AU = eU.config.tiers.filter((UU => "needsHyper" === eU.tileState({
        tier: UU.tier,
        track: "hyper"
      }))).length, lU = FU.size > 0, JU = (0, lJ.z)(), WU = (0, nU.useRef)({
        view: eU,
        itemsEnabled: JU
      });
      WU.current = {
        view: eU,
        itemsEnabled: JU
      };
      const aU = (0, nU.useCallback)((UU => {
          const {
            view: jU,
            itemsEnabled: eU
          } = WU.current, nU = (0, Gl.i)(jU.config, UU);
          null !== nU && (0, Vl.r)(nU, jU, eU) ? (0, xl.j)(nU, UU) : function(UU) {
            Qp.e.claim(UU).catch((UU => {
              console.error("Failed to claim season pass reward", UU)
            }))
          }(UU)
        }), []),
        {
          body: zU,
          pageTabs: fU
        } = (0, nU.useContext)(vj.f);
      (0, VJ.d)(zU, jU && null !== qU && fU, (UU => {
        KU(1 === UU ? "gifting" : "pass")
      }));
      const {
        keys: tU,
        shownKey: HU
      } = FJ(!uU && !OU);
      return (0, pe.jsxs)("div", {
        className: en()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: uU,
          SeasonPassScreenPlaceholder: eU.placeholder
        }),
        children: [(0, pe.jsx)(sl, {
          view: eU,
          claiming: lU
        }), jU && null !== qU && !fU && (0, pe.jsx)(Fq.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: TU("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: TU("seasonPass:giftingTab")
          }],
          value: pU,
          ariaLabel: TU("seasonPass:title"),
          onChange: KU,
          swipeable: !0
        }), uU && (0, pe.jsx)(hJ, {
          seasonId: eU.state.seasonId,
          config: qU,
          accruing: (0, Vl.p)(eU)
        }, eU.state.seasonId), !uU && OU && (0, pe.jsx)(gJ, {}), tU.map((UU => {
          const OU = !jU || UU !== HU;
          return (0, pe.jsxs)(nU.Fragment, {
            children: [(0, pe.jsx)(KJ, {
              view: eU,
              claimingKeys: FU,
              hyperWaitingCount: AU,
              onClaim: aU,
              hidden: OU
            }), (0, pe.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: OU ? nJ : void 0,
              children: [(0, pe.jsx)(kl, {
                count: eU.claimable.length,
                claiming: lU
              }), (0, pe.jsx)(vl.e, {
                waitingCount: AU,
                hasHyperRank: eU.state.hasHyperRank,
                accruing: (0, Vl.p)(eU)
              })]
            })]
          }, UU)
        }))]
      })
    }
    var mJ = eU(4693);

    function kJ() {
      return (0, pe.jsx)(mJ.c, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var sJ = eU(1629);

    function bJ(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return eU => (0, pe.jsxs)(pe.Fragment, {
        children: [(0, pe.jsx)("span", {
          className: eU,
          children: UU
        }), jU]
      })
    }

    function MJ(UU) {
      return (0, WU.l)((0, WU.t)(UU))
    }

    function xJ() {
      const {
        t: UU
      } = (0, wU.P)(), {
        gameState: jU
      } = (0, lU.p)(["gameState"]), eU = (0, Qp.l)(), nU = Vq(), FU = !!(0, KU.h)("canCustomiseChar"), OU = Qq(), pU = "inGame" === jU, qU = UU => () => {
        JU.d.openPage(UU)
      }, uU = [{
        key: MJ(zU.q.SETTINGS),
        page: zU.q.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: UU("general:settings"),
        name: bJ(UU("general:settings")),
        open: qU(zU.q.SETTINGS),
        Shown: null
      }];
      if (pU && !FU || uU.push({
          key: MJ(zU.q.CUSTOMISATION),
          page: zU.q.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: UU("general:customize"),
          name: bJ(UU("general:customize")),
          open: qU(zU.q.CUSTOMISATION),
          Shown: null
        }), TU.featureFlags.useSocialFeatures && uU.push({
          key: MJ(zU.q.SOCIAL),
          page: zU.q.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: UU("socialBar:social"),
          name: bJ(UU("socialBar:social"), (0, pe.jsx)(Gq.d, {})),
          open: () => {
            (0, IU.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), JU.d.openPage(zU.q.SOCIAL)
          },
          Shown: null
        }), eU) {
        const jU = null !== eU.gifting;
        uU.push({
          key: MJ(zU.q.SEASON_PASS),
          page: zU.q.SEASON_PASS,
          seasonPassTab: jU ? "pass" : null,
          icon: "ticket-perforated",
          title: UU("seasonPass:title"),
          name: bJ(UU("seasonPass:title")),
          open: () => {
            (0, hl.e)("menuTab")
          },
          Shown: null
        }), jU && uU.push({
          key: `${MJ(zU.q.SEASON_PASS)}_gifting`,
          page: zU.q.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: UU("seasonPass:giftingTab"),
          name: bJ(UU("seasonPass:giftingTab")),
          open: () => {
            (0, hl.e)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (lq) {
        const {
          Label: UU,
          Shown: jU
        } = lq;
        uU.push({
          key: MJ(zU.z),
          page: zU.z,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: jU => (0, pe.jsx)(UU, {
            nameClassName: jU
          }),
          open: qU(zU.z),
          Shown: jU
        })
      }
      return nU.shown && uU.push({
        key: MJ(zU.q.COSMETIC_SHOP),
        page: zU.q.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: UU("store:title"),
        name: bJ(UU("store:title"), (0, pe.jsx)(yq, {
          badge: nU.badge
        })),
        open: qU(zU.q.COSMETIC_SHOP),
        Shown: null
      }), OU && uU.push({
        key: MJ(zU.q.LOBBY_LEADERBOARD),
        page: zU.q.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: iq.m.icon,
        title: UU("general:lobby"),
        name: bJ(UU("general:lobby")),
        open: iq.m.open,
        Shown: null
      }), uU
    }

    function vJ(UU) {
      let {
        entry: jU,
        children: eU
      } = UU;
      const {
        Shown: nU
      } = jU;
      return null === nU ? (0, pe.jsx)(pe.Fragment, {
        children: eU
      }) : (0, pe.jsx)(nU, {
        children: eU
      })
    }

    function PJ(UU, jU, eU) {
      return UU.page === jU && (null === UU.seasonPassTab || UU.seasonPassTab === eU)
    }
    var dJ = eU(1466);
    const UW = ["full", "named", "compact", "icons"];

    function jW(UU) {
      var jU;
      let {
        entry: eU,
        open: nU,
        joined: FU,
        inGame: OU
      } = UU;
      const pU = {
          ...OU ? {
            role: "button"
          } : (0, dj.jb)({
            focusOnClick: !1
          }),
          ...sJ.e
        },
        KU = (0, lw.h)((UU => {
          (0, dj.eb)(UU.currentTarget), nU || eU.open()
        }), "pointerup");
      return (0, pe.jsxs)("div", {
        ...pU,
        ...(0, IU.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: eU.key
        }, nU),
        onPointerDown: UU => {
          pU.onPointerDown(UU), KU.onPointerDown(UU)
        },
        onPointerUp: UU => {
          pU.onPointerUp(UU), KU.onPointerUp(UU)
        },
        onClick: KU.onClick,
        title: null !== (jU = eU.title) && void 0 !== jU ? jU : void 0,
        "aria-current": nU ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": nU ? "true" : void 0,
        className: en()("MenuPageTab", {
          MenuPageTabOpen: nU,
          MenuPageTabJoined: FU
        }),
        children: [(0, pe.jsx)(Ue.c, {
          name: eU.icon,
          fixedWidth: !0
        }), eU.name("MenuPageTabName")]
      })
    }

    function eW(UU) {
      let {
        page: jU
      } = UU;
      const {
        t: eU
      } = (0, wU.P)(), {
        gameState: FU
      } = (0, lU.p)(["gameState"]), OU = xJ(), pU = (0, hl.g)(), [KU, TU] = (0, nU.useState)(null), [qU, uU] = (0, nU.useState)(null);
      ! function(UU, jU) {
        (0, nU.useLayoutEffect)((() => {
          if (!UU || !jU) return;
          const eU = UU.parentElement,
            nU = () => jU.offsetWidth <= UU.clientWidth + 1,
            FU = new ResizeObserver((() => {
              var UU;
              if ((0, dJ.s)(window.innerWidth, window.innerHeight)) return void(eU.dataset.pageTabs = "dropdown");
              let jU = UW.indexOf(null !== (UU = eU.dataset.pageTabs) && void 0 !== UU ? UU : "");
              if (-1 === jU && (jU = void 0 === eU.dataset.pageTabs ? 0 : UW.length - 1, eU.dataset.pageTabs = UW[jU]), nU()) {
                for (; jU > 0; jU--)
                  if (eU.dataset.pageTabs = UW[jU - 1], !nU()) return void(eU.dataset.pageTabs = UW[jU])
              } else {
                for (jU++; jU < UW.length; jU++)
                  if (eU.dataset.pageTabs = UW[jU], nU()) return;
                eU.dataset.pageTabs = "dropdown"
              }
            }));
          FU.observe(eU), FU.observe(UU), FU.observe(jU);
          for (const jU of eU.children)
            if (jU !== UU) {
              FU.observe(jU);
              for (const UU of jU.children) FU.observe(UU)
            } return () => {
            FU.disconnect(), delete eU.dataset.pageTabs
          }
        }), [UU, jU])
      }(KU, qU);
      const AU = "inGame" === FU;
      return (0, pe.jsx)("div", {
        ref: TU,
        className: "MenuPageTabs",
        children: (0, pe.jsx)("div", {
          ref: uU,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": eU("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: OU.map(((UU, eU) => (0, pe.jsx)(vJ, {
            entry: UU,
            children: (0, pe.jsx)(jW, {
              entry: UU,
              open: PJ(UU, jU, pU),
              joined: eU > 0 && OU[eU - 1].page === UU.page,
              inGame: AU
            })
          }, UU.key)))
        })
      })
    }
    var nW = eU(2228);

    function FW(UU) {
      let {
        entryKey: jU,
        onCount: eU
      } = UU;
      return (0, nU.useEffect)((() => (eU(jU, 1), () => {
        eU(jU, -1)
      })), [jU, eU]), null
    }

    function OW(UU) {
      let {
        entry: jU,
        onTouchPick: eU
      } = UU;
      const nU = (0, lw.h)((() => {
        eU(jU)
      }), "pointerup");
      return (0, pe.jsxs)("div", {
        ...sJ.e,
        onPointerDown: UU => {
          sJ.e.onPointerDown(UU), nU.onPointerDown(UU)
        },
        onPointerUp: UU => {
          sJ.e.onPointerUp(UU), nU.onPointerUp(UU)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, pe.jsx)(Ue.c, {
          name: jU.icon,
          fixedWidth: !0
        }), jU.name("MenuPageTabsDropdownRowName")]
      })
    }

    function pW(UU) {
      var jU, eU;
      let {
        page: FU
      } = UU;
      const {
        t: OU
      } = (0, wU.P)(), {
        gameState: pU
      } = (0, lU.p)(["gameState"]), KU = xJ(), TU = (0, hl.g)(), qU = (0, nU.useRef)(null), [uU, AU] = (0, nU.useState)((() => new Map)), JU = (0, nU.useCallback)(((UU, jU) => {
        AU((eU => {
          var nU;
          return new Map(eU).set(UU, (null !== (nU = eU.get(UU)) && void 0 !== nU ? nU : 0) + jU)
        }))
      }), []);
      (0, nU.useEffect)((() => {
        const UU = qU.current;
        return (0, nW.d)((() => (0, nW.t)() && (0, vn.i)(UU)))
      }), []), (0, nU.useEffect)((() => {
        const UU = qU.current,
          jU = new ResizeObserver((jU => {
            let [eU] = jU;
            0 === eU.contentRect.height && (0, vn.i)(UU)
          }));
        return jU.observe(UU), () => {
          jU.disconnect()
        }
      }), []);
      const WU = KU.filter((UU => null !== UU.Shown)),
        aU = KU.filter((UU => {
          var jU;
          return null === UU.Shown || (null !== (jU = uU.get(UU.key)) && void 0 !== jU ? jU : 0) > 0
        })),
        zU = KU.find((UU => PJ(UU, FU, TU))),
        fU = UU => {
          UU !== zU && ((0, IU.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: UU.key
          }), UU.open())
        },
        tU = UU => {
          (0, vn.i)(qU.current), fU(UU)
        };
      return (0, pe.jsxs)("div", {
        ref: qU,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: UU => {
          (0, dj.eb)(UU.currentTarget)
        },
        children: [WU.map((UU => (0, pe.jsx)(vJ, {
          entry: UU,
          children: (0, pe.jsx)(FW, {
            entryKey: UU.key,
            onCount: JU
          })
        }, UU.key))), (0, pe.jsx)(vn.e, {
          options: aU.map((UU => ({
            value: UU.key,
            label: (0, pe.jsx)(OW, {
              entry: UU,
              onTouchPick: tU
            })
          }))),
          value: null !== (jU = null === zU || void 0 === zU ? void 0 : zU.key) && void 0 !== jU ? jU : "",
          label: (0, pe.jsxs)(pe.Fragment, {
            children: [(0, pe.jsx)(Ue.c, {
              name: null !== (eU = null === zU || void 0 === zU ? void 0 : zU.icon) && void 0 !== eU ? eU : "layer-group",
              fixedWidth: !0
            }), (0, pe.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === zU || void 0 === zU ? void 0 : zU.name("MenuPageTabsDropdownName"), void 0 === zU && (0, pe.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: OU("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== pU,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: UU => {
            const jU = aU.find((jU => jU.key === UU.value));
            fU(jU)
          }
        })]
      })
    }
    var KW = eU(4193),
      TW = eU(39576),
      wW = eU(39585),
      qW = eU(6054),
      uW = eU(39588),
      AW = eU(1427);
    const lW = (0, nU.lazy)((() => Promise.all([eU.e(155), eU.e(265), eU.e(266)]).then((() => eU(42577))).then((UU => ({
      default: UU.CodeEditor
    })))));

    function JW() {
      JU.d.openPage(zU.q.WORLD_CODE)
    }

    function WW() {
      null === JU.d.topDialog() ? JU.d.close() : JU.d.closePage(zU.q.WORLD_CODE)
    }
    const aW = (0, nU.memo)((function(UU) {
        let {
          show: jU
        } = UU;
        const {
          gameState: eU
        } = (0, lU.p)(["gameState"]);
        return "inGame" === eU && (0, pe.jsx)(nU.Suspense, {
          fallback: null,
          children: (0, pe.jsx)(lW, {
            show: jU,
            onOpen: JW,
            onClose: WW,
            isLobbyCode: !0
          })
        })
      })),
      zW = (0, uq.d)() ? (0, nU.lazy)((() => Promise.all([eU.e(275), eU.e(320), eU.e(273), eU.e(324), eU.e(358), eU.e(357)]).then((() => eU(44955))))) : null;
    let fW = null;

    function tW() {
      return (0, uq.d)() ? Promise.all([eU.e(275), eU.e(320), eU.e(273), eU.e(324), eU.e(358), eU.e(357)]).then((() => eU(44955))).then((UU => {
        fW = UU.default
      })) : Promise.resolve()
    }
    const HW = (0, nU.memo)((function() {
      var UU, jU, eU;
      const {
        t: pU
      } = (0, wU.P)(), {
        gameState: KU,
        crosshairGameView: qU,
        everythingMenuOverLoadingScreen: uU,
        worldPanelHud: AU
      } = (0, lU.p)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), fU = function() {
        const [UU, jU] = (0, nU.useState)((() => lU.e.get("clientEscMenuOptions").legacyNavigationBar));
        return (0, aU.f)("appManagerUpdated|clientEscMenuOptions", (UU => {
          jU(UU.legacyNavigationBar)
        })), UU
      }(), HU = (0, JU.i)(), DU = (0, AW.b)(HU), RU = (0, WU.r)(DU), LU = (0, WU.k)(DU), SU = (0, WU.e)(HU), cU = "inGame" === KU, {
        userContext: NU
      } = (0, OU.b)(), XU = (0, me.usePurchasesAllowed)(), [oU, EU] = (0, nU.useState)(null), BU = (0, nU.useRef)(null);
      (0, nU.useEffect)((() => {
        RU === zU.q.CUSTOMISATION && (0, IU.reportAnalyticsClick)({
          id: "customise.open",
          value: (0, KW.g)()
        })
      }), [RU]), (0, nU.useEffect)((() => {
        !SU && lU.e.get("everythingMenuOverLoadingScreen") && lU.e.set({
          everythingMenuOverLoadingScreen: !1
        })
      }), [SU]);
      const ZU = RU === zU.q.SHOP,
        rU = null !== (UU = fW) && void 0 !== UU ? UU : zW,
        YU = (0, nU.useRef)(null),
        GU = (0, nU.useCallback)((() => null !== YU.current && (0, ql.i)(YU.current)), []);
      (0, nU.useEffect)((() => JU.d.registerStepBack(GU)), [GU]);
      const hU = SU && !qU && null === (0, WU.w)(HU),
        VU = !(0, TU.isMobileApp)() && (0, qW.h)() && (0, vp.e)(NU.getPlayerRanks()) && (cU || !0 !== (null === (jU = (0, OF.n)()) || void 0 === jU || null === (eU = jU.ads) || void 0 === eU ? void 0 : eU.everyPage)),
        yU = VU && hU && RU !== zU.q.COSMETIC_SHOP && RU !== zU.q.WORLD_CODE;
      const iU = !cU,
        gU = hU && iU;
      let QU = iU || RU === zU.z ? "1" : "0.85";
      null !== AU && (QU = "0"), (0, nU.useLayoutEffect)((() => {
        if (gU) return lU.e.set({
          menuCoversPage: !0
        }), () => {
          lU.e.set({
            menuCoversPage: !1
          })
        }
      }), [gU]), (0, wW.b)("EverythingMenuShown", hU), (0, wW.b)("EverythingMenuCoversPage", gU);
      const CU = (0, nU.useRef)(null),
        mU = hU && cU;
      (0, TW.d)(CU, mU && LU, ".PauseMenuLeave", "leave"), (0, TW.d)(CU, mU, ".EverythingMenuBody", "menu");
      const kU = null !== RU && !ZU,
        sU = kU && RU !== zU.q.WORLD_CODE && fU,
        [bU, MU] = (0, nU.useState)(null),
        [xU, vU] = (0, nU.useState)(null),
        PU = (0, nU.useMemo)((() => ({
          page: bU,
          tabs: xU,
          body: YU,
          pageTabs: sU
        })), [bU, xU, sU]),
        [dU, Uj] = (0, nU.useState)(0),
        jj = dU > 0;
      (0, TW.d)(CU, mU && kU, jj ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
      const ej = (0, pe.jsx)("div", {
          className: "EverythingMenuBarTabs",
          ref: vU
        }),
        nj = (0, pe.jsx)("div", {
          className: en()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== oU,
            EverythingMenuCloseButtonInBar: kU
          }),
          onClick: function() {
            var UU;
            const jU = cU || null === (UU = (0, OF.n)()) || void 0 === UU ? void 0 : UU.closeToHome;
            if (void 0 !== jU) {
              if (RU === zU.q.SETTINGS) {
                JU.d.back();
                const UU = JU.d.stack();
                if (UU.length > 0 && !(0, WU.k)(UU)) return
              }
              jU()
            } else JU.d.back()
          },
          children: (0, pe.jsx)(dj.l, {
            className: "EverythingMenuCloseButton",
            padBack: null === oU
          })
        });
      return (0, pe.jsx)(bp.c, {
        showing: SU,
        globallyUniqueKey: wq.d,
        alwaysMountChildren: !0,
        keepsMovement: ZU,
        doGameplayStartStopOnShow: cU && RU !== zU.q.WORLD_CODE,
        children: (0, pe.jsx)(xp.e, {
          className: en()("EverythingMenuContainer", {
            EverythingMenuOverLoadingScreen: uU,
            EverythingMenuWorldTouchControl: "touchControls" === AU
          }),
          show: hU,
          children: (0, pe.jsx)(Mp.d, {
            close: () => {
              JU.d.back()
            },
            escDoesExit: RU !== zU.q.WORLD_CODE,
            togglePointerLock: !1,
            closeClassnameList: null !== oU ? Gw : void 0,
            closeOnPressBackground: Vw,
            children: (0, pe.jsxs)("div", {
              className: en()("EverythingMenu", {
                EverythingMenuWithBar: kU && !jj,
                EverythingMenuWithAd: yU
              }),
              ref: CU,
              style: {
                "--everythingMenuBodyBackgroundOpacity": QU
              },
              children: [(null !== RU && !kU || LU && !cU) && null === oU && nj, null !== RU && null !== oU && (0, FU.createPortal)(nj, oU), (0, pe.jsx)("div", {
                ref: YU,
                className: "EverythingMenuBody",
                "data-pad-initial-area": !0,
                "data-pad-tab-panel": !0,
                children: (0, pe.jsx)(vj.f.Provider, {
                  value: PU,
                  children: (0, pe.jsxs)(vj.b.Provider, {
                    value: Uj,
                    children: [HU.some((UU => "pause" === UU.kind)) && (0, pe.jsx)(bq, {
                      show: LU
                    }), (0, pe.jsx)(hp, {
                      show: RU === zU.q.SETTINGS
                    }), (0, pe.jsx)(sp, {
                      show: RU === zU.q.CUSTOMISATION
                    }), (0, pe.jsx)(Ow.Provider, {
                      value: EU,
                      children: (0, pe.jsx)(nU.Suspense, {
                        fallback: null,
                        children: (0, pe.jsx)(xw, {
                          show: ZU
                        })
                      })
                    }), (0, pe.jsx)(Kq, {
                      show: RU === zU.q.LOBBY_LEADERBOARD
                    }), XU && (0, pe.jsx)(wl, {
                      show: RU === zU.q.COSMETIC_SHOP
                    }), !XU && (0, pe.jsx)(CA, {
                      show: RU === zU.q.COSMETIC_SHOP
                    }), (0, pe.jsx)(Yl, {
                      show: RU === zU.q.SOCIAL
                    }), (0, pe.jsx)(yJ, {
                      show: RU === zU.q.SEASON_PASS
                    }), (0, pe.jsx)(aW, {
                      show: RU === zU.q.WORLD_CODE
                    }), rU && RU === zU.z && (0, pe.jsx)(nU.Suspense, {
                      fallback: null,
                      children: (0, pe.jsx)(rU, {})
                    })]
                  })
                })
              }), kU && (0, pe.jsxs)("div", {
                className: en()("EverythingMenuBar", {
                  EverythingMenuBarCornerOnly: jj,
                  EverythingMenuBarWithPageTabs: sU
                }),
                "data-taps-while-playing": "touchControls" === AU ? "" : void 0,
                children: [(0, pe.jsxs)("div", {
                  className: "EverythingMenuBarStart",
                  children: [!jj && (0, pe.jsx)(Jq.f, {
                    place: "bar"
                  }), !sU && (0, pe.jsx)(eq.e, {
                    page: RU
                  }), sU && (0, pe.jsx)(pW, {
                    page: RU
                  }), sU && ej, (0, pe.jsx)("div", {
                    className: "EverythingMenuBarPage",
                    ref: MU
                  })]
                }), !sU && ej, sU && (0, pe.jsx)(eW, {
                  page: RU
                }), (0, pe.jsxs)("div", {
                  className: "EverythingMenuBarControls",
                  children: [!cU && (0, tU.isDiscordClient)() && (0, pe.jsx)(dj.T, {
                    className: "EverythingMenuDiscordExit",
                    onClick: () => {
                      (0, rn.u)()
                    },
                    children: pU("settingsMenu:exitGame")
                  }), XU && (0, pe.jsx)(kJ, {}), null === oU && nj]
                })]
              }), (0, pe.jsx)(nU.Suspense, {
                fallback: null,
                children: (0, pe.jsx)(uW.e, {})
              }), VU && (0, pe.jsx)(xp.e, {
                ref: BU,
                className: en()("EverythingMenuBannerDiv", {
                  EverythingMenuBannerDivShop: ZU
                }),
                show: yU,
                "data-pad-hint-bar-avoid": !0,
                "data-pad-no-step-in": !0,
                children: (0, pe.jsx)(ul.b, {
                  info: {
                    adId: 2,
                    adType: "leaderboard",
                    adAlias: "banner_shop"
                  },
                  sizeInfo: {
                    parentRef: BU
                  },
                  showing: yU,
                  verticalAlign: "center",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })
          })
        })
      })
    }))
  },
  39493: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU,
      f: () => qU
    });
    const nU = eU.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      FU = eU.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      OU = eU.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      pU = eU.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      KU = eU.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      TU = new Map([
        [2100, nU],
        [5250, OU],
        [11e3, pU],
        [22e3, KU]
      ]);

    function wU(UU) {
      return TU.get(UU)
    }
    const qU = FU
  },
  39523: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => WU,
      f: () => zU
    });
    eU(39530);
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(1621),
      TU = eU(1979),
      wU = eU(4691),
      qU = eU(1899),
      uU = eU(4297),
      AU = eU(5106),
      lU = eU(3321),
      JU = eU(1435);

    function WU(UU) {
      let {
        endsAt: jU,
        className: eU,
        children: nU
      } = UU;
      return (0, JU.jsxs)(KU.c, {
        level: 2,
        as: "span",
        className: OU()("NewPlayerDealClock", eU),
        children: [(0, JU.jsx)(qU.c, {
          name: "hourglass"
        }), (0, JU.jsx)(wU.d, {
          toTime: jU
        }), nU]
      })
    }

    function aU(UU) {
      let {
        offered: jU,
        needsLogin: eU,
        busy: nU,
        highlight: FU,
        lit: wU,
        onBuy: qU
      } = UU;
      const {
        t: WU
      } = (0, pU.P)(), {
        pack: aU
      } = jU, zU = (0, AU.f)(jU.package), fU = WU("newPlayerDeal:split", {
        usual: aU.usualGems.toLocaleString(),
        bonus: (aU.gems - aU.usualGems).toLocaleString()
      });
      return (0, JU.jsxs)(KU.c, {
        level: 2,
        className: OU()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: FU
        }),
        children: [(0, JU.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [wU && (0, JU.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, JU.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, JU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, JU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, JU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, JU.jsx)("img", {
            src: lU.e[jU.tier],
            alt: "",
            draggable: !1
          }), (0, JU.jsx)(KU.c, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: WU("newPlayerDeal:tag")
          })]
        }), (0, JU.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, JU.jsx)(uU.f, {
            className: "NewPlayerDealPackAmount",
            amount: aU.gems
          }), wU && (0, JU.jsx)(KU.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: fU
          }), !wU && (0, JU.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: fU
          })]
        }), (0, JU.jsx)(TU.o, {
          className: "NewPlayerDealBuy",
          loading: nU,
          onClick: qU,
          ariaLabel: WU("newPlayerDeal:buyLabel", {
            amount: aU.gems.toLocaleString(),
            price: zU
          }),
          children: WU(eU ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: zU
          })
        })]
      })
    }

    function zU(UU) {
      let {
        view: jU,
        needsLogin: eU,
        busy: FU,
        highlight: TU,
        lit: wU = !1,
        limitBelow: qU = !0,
        onBuy: uU
      } = UU;
      const {
        t: AU
      } = (0, pU.P)();
      return (0, JU.jsxs)("div", {
        className: OU()("NewPlayerDealPacks", jU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [jU.packs.map(((UU, jU) => (0, JU.jsxs)(nU.Fragment, {
          children: [jU > 0 && (0, JU.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, JU.jsx)("i", {})
          }), (0, JU.jsx)(aU, {
            offered: UU,
            needsLogin: eU,
            busy: FU,
            highlight: TU === UU.pack.packageId,
            lit: wU,
            onBuy: () => {
              uU(UU)
            }
          })]
        }, UU.pack.packageId))), qU && (0, JU.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, JU.jsx)(KU.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: AU("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39535: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => LU,
      c: () => cU
    });
    eU(39530);
    var nU = eU(4763),
      FU = eU(2004),
      OU = eU(4750),
      pU = eU(4814),
      KU = eU(4885),
      TU = eU(4791),
      wU = eU(1527),
      qU = eU(1853),
      uU = eU(1468),
      AU = eU(1979),
      lU = eU(1899),
      JU = eU(4297),
      WU = eU(4702),
      aU = eU(4828),
      zU = eU(4675),
      fU = eU(4677),
      tU = eU(4680),
      HU = eU(1435);
    const DU = new KU.b(TU.getBillingClient, TU.addPurchaseRecordListener);

    function RU(UU, jU) {
      return (null === UU || !(0, zU.m)(UU)) && ((0, FU.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${jU.pack.packageId}`
      }), null !== UU && (0, zU.q)(UU), (0, aU.s)() || LU(jU.pack.gems), !0)
    }

    function LU(UU) {
      qU.NotificationProvider.showCustomPopup({
        body: jU => (0, HU.jsx)(SU, {
          gems: UU,
          close: jU
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function SU(UU) {
      let {
        gems: jU,
        close: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, HU.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, HU.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, HU.jsx)(lU.c, {
            name: "circle-check"
          }), (0, HU.jsx)(JU.f, {
            amount: jU
          }), (0, HU.jsx)("span", {
            children: nU("newPlayerDeal:added")
          })]
        }), (0, HU.jsx)(AU.o, {
          className: "NewPlayerDealAddedOk",
          onClick: eU,
          children: nU("general:ok")
        })]
      })
    }

    function cU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: eU
      } = (0, uU.b)(), FU = (UU, eU) => {
        jU(), (0, OU.b)(UU, eU, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: KU,
        notice: wU,
        buy: qU
      } = (0, pU.b)(FU), AU = (0, TU.usePageBillingEligible)(eU), lU = (0, fU.f)(), JU = null === lU ? !AU : lU.guest && !eU.isLoggedIn();
      return {
        purchaseUnderWay: KU,
        notice: wU,
        needsLogin: JU,
        buyPack: function(jU, OU) {
          (0, zU.y)("new_player_deal.buy", (0, tU.d)(jU.arm, UU, OU.pack.packageId)), null === lU ? qU(function(UU) {
            return {
              sku: UU.pack.packageId,
              tier: UU.tier,
              amount: UU.pack.gems,
              bonusPercent: 0,
              package: UU.package
            }
          }(OU), null, "newPlayerDeal", {
            followPending: !1
          }).then((UU => {
            ! function(UU, jU, eU) {
              const FU = (0, zU.e)(jU);
              switch (UU.kind) {
                case "completed":
                  RU(FU, eU);
                  break;
                case "pending":
                case "blocked":
                  DU.followForPage(UU.intentId, (() => {
                    WU.premiumCurrencyWalletStore.refresh(), RU(FU, eU)
                  }));
                  break;
                case "unknownPackage":
                  (0, zU.F)(jU, null);
                  break;
                case "failed":
                  UU.errorKey === nU.g.newPlayerDealUnavailable && (0, zU.F)(jU, null)
              }
            }(UU, eU, OU)
          })) : JU ? FU(OU.pack.packageId, null) : RU((0, zU.e)(eU), OU) && (0, aU.s)() && (0, aU.y)({
            amount: OU.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: OU.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39588: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => RU,
      h: () => SU,
      j: () => LU
    });
    var nU = eU(70),
      FU = eU(460),
      OU = eU(4340),
      pU = eU(1621),
      KU = eU(1979),
      TU = eU(1899),
      wU = eU(1527),
      qU = eU(15),
      uU = eU(1424),
      AU = eU(39597),
      lU = eU(39601),
      JU = eU(39637);
    const WU = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function aU(UU, jU) {
      const eU = 0 === UU.kills ? null : jU(1 === UU.kills && UU.finalKill ? "postMatch:potgFinalKill" : WU[Math.min(UU.kills, WU.length - 1)]);
      if (0 === UU.beds) return null !== eU && void 0 !== eU ? eU : "";
      if (null === eU) return 1 === UU.beds ? jU("postMatch:potgBedBreak") : jU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      const nU = 1 === UU.beds ? jU("postMatch:potgBedBreakJoined") : jU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      return jU("postMatch:potgKillsAndBeds", {
        kills: eU,
        beds: nU
      })
    }
    var zU = eU(39640),
      fU = eU(1435);
    let tU = null;
    const HU = new Set;

    function DU() {
      const UU = LU(),
        jU = function() {
          const [UU, jU] = (0, nU.useState)(tU);
          return (0, nU.useEffect)((() => {
            const UU = () => {
              jU(tU)
            };
            return HU.add(UU), UU(), () => {
              HU.delete(UU)
            }
          }), []), UU
        }(),
        eU = (0, zU.g)(),
        FU = (0, AU.b)(),
        {
          isUiHidden: OU
        } = (0, qU.p)(["isUiHidden"]);
      return null === UU || jU === UU.key || eU || FU || OU ? null : UU
    }

    function RU() {
      const UU = DU(),
        jU = function() {
          const {
            isTouchScreen: UU,
            menuStack: jU
          } = (0, qU.p)(["isTouchScreen", "menuStack"]);
          return !UU && (0, uU.e)(jU) && !(0, uU.g)(jU, FU.q.SHOP) && !(0, uU.g)(jU, FU.q.WORLD_CODE)
        }(),
        {
          crosshairGameView: eU
        } = (0, qU.p)(["crosshairGameView"]);
      return null === UU || !jU || eU ? null : (0, fU.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, fU.jsx)(SU, {
          offer: UU,
          close: () => {
            ! function(UU) {
              tU = UU;
              for (const jU of HU) jU()
            }(UU.key)
          }
        })
      })
    }

    function LU() {
      const UU = (0, OU.h)("matchReplay");
      return null !== UU && (0, lU.b)(UU.key) ? null : UU
    }

    function SU(UU) {
      let {
        offer: jU,
        close: eU
      } = UU;
      const {
        t: nU
      } = (0, wU.P)();
      return (0, fU.jsxs)(pU.c, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== jU.play && (0, fU.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, fU.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: nU("postMatch:playOfTheGame", {
              name: jU.play.name
            })
          }), (0, fU.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: aU(jU.play, nU)
          })]
        }), (0, fU.jsxs)(KU.i, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var UU, eU;
            (0, lU.h)(jU.key, null !== (UU = null === (eU = jU.play) || void 0 === eU ? void 0 : eU.playerEntityId) && void 0 !== UU ? UU : null).catch(JU.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, fU.jsx)(TU.c, {
            name: "play"
          }), " ", null !== jU.play ? nU("postMatch:watch") : nU("postMatch:watchMatch")]
        }), void 0 !== eU && (0, fU.jsx)(KU.l, {
          className: "MatchReplayCardClose",
          onClick: eU,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39207: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => lU
    });
    var nU = eU(70),
      FU = eU(1609),
      OU = eU(1527),
      pU = eU(113),
      KU = eU(39211),
      TU = eU(1468),
      wU = eU(1979),
      qU = eU(2351),
      uU = eU(1899),
      AU = eU(1435);

    function lU(UU) {
      var jU;
      let {
        onRenamed: eU,
        passEscape: lU = !1,
        autoFocus: JU = !1
      } = UU;
      const {
        t: WU
      } = (0, OU.P)(), {
        userContext: aU
      } = (0, TU.b)(), [zU, fU] = (0, nU.useState)(null !== (jU = aU.getPlayerName()) && void 0 !== jU ? jU : ""), [tU, HU] = (0, nU.useState)(null), [DU, RU] = (0, nU.useState)(!1), LU = (0, nU.useRef)(null), SU = (0, nU.useRef)(eU);
      SU.current = eU;
      const cU = (0, nU.useRef)(!0);

      function NU(UU) {
        UU !== zU && ((0, FU.o)(UU) ? (UU = (0, FU.r)(UU), HU(WU("homePage:nameCharacters"))) : HU(null), LU.current && (LU.current.value = UU), fU(UU))
      }
      return (0, nU.useEffect)((() => (cU.current = !0, () => {
        cU.current = !1
      })), []), (0, nU.useEffect)((() => {
        var UU;
        fU(null !== (UU = aU.getPlayerName()) && void 0 !== UU ? UU : "")
      }), [aU]), (0, nU.useEffect)((() => {
        var UU;
        JU && (null === (UU = LU.current) || void 0 === UU || UU.focus())
      }), []), (0, AU.jsxs)(AU.Fragment, {
        children: [(0, AU.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, AU.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [pU.featureFlags.canChangeName && (0, AU.jsx)(qU.c, {
              className: "EnterName",
              placeholderText: WU("homePage:enterName"),
              maxLength: FU.i,
              defaultValue: zU,
              onValueChange: UU => {
                NU(UU)
              },
              forcedText: DU || !pU.featureFlags.canChangeName ? zU : null,
              blurOnEnter: !0,
              passEscape: lU,
              domRef: LU
            }), (0, AU.jsx)(wU.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                NU((0, FU.h)())
              },
              children: (0, AU.jsx)(uU.c, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !pU.featureFlags.canChangeName && (0, AU.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, FU.d)(zU, !pU.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, AU.jsx)(wU.f, {
            className: "ChooseNameButton",
            disabled: DU || zU === aU.getPlayerName(),
            onClick: () => {
              zU.length < FU.l ? HU(WU("homePage:changeNameMinLengthError", {
                length: FU.l
              })) : zU.length > FU.i ? HU(WU("homePage:changeNameMaxLengthError", {
                length: FU.i
              })) : (RU(!0), HU(null), (0, KU.k)(aU, zU).then((UU => {
                var jU;
                "changed" === UU.outcome && (null === (jU = SU.current) || void 0 === jU || jU.call(SU, UU.name));
                cU.current && (RU(!1), "taken" === UU.outcome ? HU(WU("homePage:nameTaken")) : "refused" === UU.outcome ? HU(UU.message) : "failed" === UU.outcome && HU(WU((0, KU.h)(UU.failure))))
              })))
            },
            children: WU("general:choose")
          })]
        }), tU && (0, AU.jsx)("div", {
          className: "ChooseAccNameError",
          children: tU
        })]
      })
    }
  },
  39400: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU
    });
    var nU = eU(1621),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(2004),
      KU = eU(1995),
      TU = eU(2869),
      wU = eU(2648),
      qU = eU(1435);

    function uU(UU) {
      return Array.isArray(UU) ? UU.map((UU => "object" === typeof UU && "style" in UU && UU.style ? {
        ...UU,
        style: {
          ...UU.style,
          colour: void 0,
          color: void 0
        }
      } : UU)) : UU
    }

    function AU(UU) {
      var jU, eU;
      let {
        title: FU,
        buttonText: AU,
        onClick: lU,
        analyticsClick: JU,
        touchPressOn: WU,
        compact: aU = !1
      } = UU;
      return (0, qU.jsxs)(nU.c, {
        level: 2,
        className: OU()("ShopHyperOffer", {
          Compact: aU
        }),
        "data-pad-focusable": !0,
        ...(0, pU.getAnalyticsClickAttributes)(JU),
        ...WU ? (0, KU.h)(lU, WU) : {
          onClick: lU
        },
        children: [(0, qU.jsx)(TU.d, {
          className: "ShopHyperOfferLogo"
        }), (0, qU.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, qU.jsx)(wU.c, {
            text: null !== (jU = uU(FU)) && void 0 !== jU ? jU : ""
          })
        }), !aU && void 0 !== AU && (0, qU.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, qU.jsx)(wU.c, {
            text: null !== (eU = uU(AU)) && void 0 !== eU ? eU : ""
          })
        })]
      })
    }
  },
  39202: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => uU,
      d: () => qU
    });
    var nU = eU(1527),
      FU = eU(113),
      OU = eU(7394),
      pU = eU(1468),
      KU = eU(1979),
      TU = eU(1899),
      wU = eU(1435);

    function qU(UU) {
      return FU.featureFlags.useLogin && (null !== UU.loggedInInfo || UU.isLoggedIn())
    }

    function uU(UU) {
      let {
        className: jU
      } = UU;
      const {
        t: eU
      } = (0, nU.P)(), {
        userContext: FU
      } = (0, pU.b)();
      return qU(FU) ? (0, wU.jsxs)(KU.T, {
        onClick: () => {
          (0, OU.f)(FU.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: FU.type
        },
        className: jU,
        children: [(0, wU.jsx)(TU.c, {
          name: "right-from-bracket"
        }), eU("auth:signOut")]
      }) : null
    }
  },
  39217: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => zU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(7249),
      pU = eU(1527),
      KU = eU(1899),
      TU = eU(1979),
      wU = eU(2020),
      qU = eU(1853),
      uU = eU(4505),
      AU = eU(1621),
      lU = eU(1435);
    const JU = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function WU(UU) {
      let {
        platform: jU
      } = UU;
      const eU = "youtube" === jU;
      return (0, lU.jsxs)("span", {
        className: FU()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: eU
        }),
        children: [eU && (0, lU.jsx)(uU.b, {
          variant: "white"
        }), !eU && (0, lU.jsx)(KU.c, {
          name: JU[jU].icon,
          kit: "brands"
        })]
      })
    }

    function aU(UU) {
      let {
        platform: jU,
        link: eU,
        editable: nU,
        userContext: FU,
        onLinksUpdated: uU
      } = UU;
      const {
        t: aU
      } = (0, pU.P)(), zU = JU[jU];
      if (!eU && !nU) return null;

      function fU() {
        var UU;
        if (!FU || !uU) return;
        qU.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: zU.name
            }
          },
          prefixText: OU.u[jU],
          placeholderText: "playBloxd",
          initialValue: null !== (UU = null === eU || void 0 === eU ? void 0 : eU.handle) && void 0 !== UU ? UU : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: eU ? "general:remove" : void 0
        }).getResult().then((async UU => {
          if ("notificationTornDown" !== UU && null !== UU) try {
            "submit" === UU.type ? await wU.e.setSocialLink(FU, jU, UU.value) : await wU.e.clearSocialLink(FU, jU), uU()
          } catch (eU) {
            console.error("Failed to update social link", eU), qU.NotificationProvider.showAlertPopup({
              title: eU.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (eU) {
        const UU = `@${eU.handle}`;
        return (0, lU.jsxs)(AU.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": zU.color
          },
          href: eU.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, lU.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, lU.jsx)(WU, {
              platform: jU
            }), (0, lU.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, lU.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: UU
              })
            })]
          }), nU && (0, lU.jsx)(AU.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, TU.jb)({
              stopPropagation: !0
            }),
            onClick: UU => {
              UU.stopPropagation(), UU.preventDefault(), fU()
            },
            children: (0, lU.jsx)(KU.c, {
              name: "pen-to-square"
            })
          }), !nU && (0, lU.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, lU.jsx)(KU.c, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, lU.jsxs)(AU.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": zU.color
        },
        ...(0, TU.jb)(),
        onClick: () => {
          fU()
        },
        children: [(0, lU.jsx)(WU, {
          platform: jU
        }), (0, lU.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, lU.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: zU.name
          }), (0, lU.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: aU("homePage:profileSocialLinkAdd")
          })]
        }), (0, lU.jsx)(AU.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, lU.jsx)(KU.c, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function zU(UU) {
      let {
        socialLinks: jU,
        editable: eU = !1,
        userContext: nU,
        onLinksUpdated: FU
      } = UU;
      if (!eU && 0 === jU.length) return null;
      const pU = new Map(jU.map((UU => [UU.platform, UU]))),
        KU = eU ? OU.r : jU.map((UU => UU.platform));
      return (0, lU.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, lU.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: KU.map((UU => (0, lU.jsx)(aU, {
            platform: UU,
            link: pU.get(UU),
            editable: eU,
            userContext: nU,
            onLinksUpdated: FU
          }, UU)))
        })
      })
    }
  },
  39484: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    var nU = eU(1435);

    function FU(UU) {
      let {
        title: jU
      } = UU;
      return (0, nU.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, nU.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: jU
        })
      })
    }
  },
  38839: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      prefetchStoreOffers: () => pU
    });
    var nU = eU(15),
      FU = eU(4786),
      OU = eU(10278);

    function pU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === nU.e.get("gameState");
      (0, FU.i)(), UU && (0, OU.c)()
    }
  },
  39433: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1435);

    function pU(UU) {
      let {
        owned: jU,
        total: eU
      } = UU;
      return eU <= 1 ? null : (0, OU.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: eU
        }, ((UU, eU) => (0, OU.jsx)("span", {
          className: FU()("TierPip", {
            Filled: eU < jU
          })
        }, eU)))
      })
    }
  },
  13385: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(70),
      FU = eU(2207);

    function OU() {
      const [UU, jU] = (0, nU.useState)(!1);
      return (0, nU.useLayoutEffect)((() => {
        let UU = !0;
        return (0, FU.h)().then((() => {
          UU && jU(!0)
        })), () => {
          UU = !1
        }
      }), []), UU
    }
  },
  39585: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(70);

    function FU(UU, jU) {
      (0, nU.useLayoutEffect)((() => {
        if (!jU) return;
        const eU = document.documentElement.classList;
        return eU.add(UU), () => {
          eU.remove(UU)
        }
      }), [UU, jU])
    }
  },
  39454: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = (0, eU(1921).g)((UU => UU.PadLobbyShortcuts))
  },
  39440: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => TU,
      E: () => qU,
      I: () => fU,
      c: () => OU,
      d: () => FU,
      f: () => KU,
      g: () => uU,
      k: () => wU,
      n: () => pU,
      q: () => WU,
      t: () => aU,
      u: () => tU,
      y: () => lU,
      z: () => AU
    });
    var nU = eU(474);
    const FU = "bedwarsHud:",
      OU = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function pU(UU) {
      if ("" !== UU) return {
        "--team": (0, nU.V)(UU),
        "--teamText": (0, nU.W)(UU)
      }
    }

    function KU(UU) {
      return `${(0,nU.U)(UU)} Bed`
    }

    function TU(UU) {
      const jU = /^_?(\w+) Bed$/.exec(UU);
      return jU ? (0, nU.K)(jU[1]) : null
    }

    function wU(UU, jU) {
      return UU(`${FU}team_${jU}`)
    }

    function qU(UU, jU) {
      return [...UU.filter((UU => {
        let [eU] = UU;
        return eU === jU
      })), ...UU.filter((UU => {
        let [eU] = UU;
        return eU !== jU
      }))]
    }

    function uU(UU, jU) {
      return UU(`${FU}phase_${jU}`)
    }

    function AU(UU) {
      switch (UU) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function lU(UU) {
      return "slowerRespawns" === UU ? "hourglass" : "shield-halved"
    }
    const JU = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function WU(UU, jU, eU) {
      return JU.has(jU) ? UU(`${FU}upgrade_${jU}`, {
        level: (0, nU.N)(eU)
      }) : UU("alarm" === jU && eU >= 2 ? `${FU}upgrade_recallAlarm` : `${FU}upgrade_${jU}`)
    }

    function aU(UU) {
      return UU.chest ? null : OU.map((jU => {
        let eU = 0;
        for (const FU of UU.player) {
          var nU;
          if ((null === FU || void 0 === FU ? void 0 : FU.name) === jU) eU += null !== (nU = FU.amount) && void 0 !== nU ? nU : 1
        }
        return eU
      })).join(",")
    }

    function zU(UU) {
      return UU.split(",").map(Number)
    }

    function fU(UU, jU) {
      const eU = null === jU ? void 0 : zU(jU);
      return Object.fromEntries(OU.map(((jU, nU) => {
        var FU;
        const OU = UU[jU],
          pU = null !== (FU = null === OU || void 0 === OU ? void 0 : OU.amount) && void 0 !== FU ? FU : 0,
          KU = null === OU || void 0 === OU ? void 0 : OU.inventoryAmount;
        return [jU, eU && void 0 !== KU ? Math.max(0, pU + eU[nU] - KU) : pU]
      })))
    }

    function tU(UU, jU) {
      const eU = zU(jU);
      return OU.every(((jU, nU) => {
        var FU;
        return (null === (FU = UU[jU]) || void 0 === FU ? void 0 : FU.inventoryAmount) === eU[nU]
      }))
    }
  },
  39282: (UU, jU, eU) => {
    function nU(UU, jU) {
      return UU && !jU
    }
    eU.d(jU, {
      e: () => nU
    })
  },
  39211: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => fU,
      h: () => wU,
      k: () => WU,
      m: () => JU
    });
    var nU = eU(769),
      FU = eU(1609),
      OU = eU(1538),
      pU = eU(1475),
      KU = eU(2418);
    const TU = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function wU(UU) {
      return TU[UU]
    }

    function qU(UU) {
      return (0, KU.c)(UU) ? "outdated" : UU instanceof nU.e ? 429 === UU.httpCode ? "busy" : "server" : "offline"
    }

    function uU(UU, jU, eU) {
      return (0, pU.postJsonWithMetricsCookiesAndJsonResponse)(`${OU.clientSideServerUrls.indexUrl}${jU}`, eU, {
        retries: 3
      }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", jU, UU), {
        outcome: "failed",
        failure: qU(UU)
      })))
    }

    function AU(UU) {
      return "outcome" in UU && "failed" === UU.outcome
    }

    function lU(UU) {
      return console.error("Error when trying to get with new name from DB", UU), {
        outcome: "refused",
        message: UU
      }
    }
    async function JU(UU) {
      const jU = await uU(UU, "/index/name/random", {});
      return AU(jU) ? jU : "err" in jU ? lU(jU.err) : (UU.setPlayerName(jU.name), {
        outcome: "changed",
        name: jU.name
      })
    }
    async function WU(UU, jU) {
      const eU = await uU(UU, "/index/name/update", {
        name: jU
      });
      return AU(eU) ? eU : "err" in eU ? lU(eU.err) : eU.nameExists ? {
        outcome: "taken"
      } : (UU.setPlayerName(jU), {
        outcome: "changed",
        name: jU
      })
    }

    function aU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const nU = 1 === jU ? 1 : 10 ** (jU - 1),
        OU = String(nU + Math.floor(eU() * (10 ** jU - nU)));
      return `${UU.slice(0,FU.i-jU)}${OU}`
    }
    const zU = [1, 2, 3, 4];
    async function fU(UU, jU) {
      const eU = await WU(UU, jU);
      if ("taken" !== eU.outcome) return eU;
      for (const nU of zU) {
        const eU = aU(jU, nU),
          FU = await WU(UU, eU);
        if ("taken" !== FU.outcome) return FU
      }
      return {
        outcome: "taken"
      }
    }
  },
  39306: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      g: () => OU,
      k: () => pU
    });
    var nU = eU(39137);
    let FU = null;

    function OU(UU) {
      FU = null === UU ? null : {
        ...UU
      }
    }

    function pU(UU) {
      return null === FU ? UU : {
        horizontal: Math.min(UU.horizontal, FU.horizontal),
        vertical: Math.min(UU.vertical, FU.vertical)
      }
    }

    function KU(UU) {
      const [jU, eU] = (0, nU.e)(UU);
      return null === FU ? [jU, eU] : [Math.max(UU[0], Math.min(jU, FU.horizontal)), Math.max(UU[1], Math.min(eU, FU.vertical))]
    }
  },
  39300: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => TU
    });
    var nU = eU(15);
    const FU = 24,
      OU = "farNametags",
      pU = 1e5;

    function KU() {
      var UU;
      return null === (UU = nU.e.get("showDistantNametags")) || void 0 === UU || UU
    }

    function TU() {
      var UU;
      return null !== (UU = function() {
        const UU = new URLSearchParams(window.location.search).get(OU),
          jU = null === UU || "" === UU ? NaN : Number(UU);
        return Number.isFinite(jU) && jU >= 0 ? Math.min(jU, pU) : null
      }()) && void 0 !== UU ? UU : KU() ? 0 : FU
    }
  },
  39315: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      f: () => qU,
      i: () => wU
    });
    var nU = eU(977),
      FU = eU(113),
      OU = eU(832),
      pU = eU(1070);
    const KU = new Set;

    function TU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KU;
      if (pU.e) return;
      const jU = (0, FU.pageOperatingSystem)();
      if ("android" !== jU && "windows" !== jU) return;
      if ("windows" === jU) {
        if ((0, pU.b)("webgl_default")) return;
        return UU => "qualcomm" === (0, FU.normaliseGpuVendor)((0, OU.b)(UU).vendor)
      }
      const eU = (0, nU.u)();
      return null !== eU && UU.has(eU) ? UU => (0, nU.q)((0, OU.b)(UU).vendor, eU) : void 0
    }

    function wU(UU, jU) {
      return "override" === UU ? () => !0 : jU()
    }
    async function qU() {
      try {
        const UU = TU(),
          jU = navigator.gpu;
        if (void 0 === UU || void 0 === jU) return !1;
        const eU = await (0, OU.n)(jU, {
          seed: !1,
          compatibility: UU
        });
        return "string" !== typeof eU && eU.compatibility && !(0, OU.g)(eU.adapter)
      } catch (UU) {
        return console.error("WebGPU compatibility-mode adapter request failed.", UU), !1
      }
    }
  },
  39448: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU,
      g: () => pU
    });
    const nU = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function FU(UU) {
      let jU, eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof UU) {
        if (!Number.isFinite(UU)) return "0";
        if (Math.abs(UU) < 100) {
          const jU = UU < 0 ? "-" : "",
            eU = Math.abs(UU);
          return eU >= 10 ? `${jU}${eU.toFixed(1).replace(/\.0$/,"")}` : `${jU}${eU.toFixed(2).replace(/\.?0+$/,"")}`
        }
        jU = BigInt(Math.floor(UU))
      } else jU = UU;
      const FU = jU < 0n ? -jU : jU,
        OU = jU < 0n ? "-" : "",
        pU = FU.toString();
      if (pU.length <= eU) return `${OU}${pU}`;
      const KU = 3 * Math.floor((pU.length - 1) / 3);
      if (KU < 3) return `${OU}${pU}`;
      if (KU > 3 * nU.length) {
        const UU = pU[0],
          jU = pU.slice(1, 3).replace(/0+$/, "");
        return `${OU}${jU?`${UU}.${jU}`:UU}e${pU.length-1}`
      }
      const {
        threshold: TU,
        suffix: wU
      } = nU[nU.length - KU / 3], qU = FU / TU, uU = Number(1000n * (FU % TU) / TU), AU = Number(qU) + uU / 1e3;
      let lU;
      return lU = AU >= 100 ? Math.floor(AU).toString() : AU >= 10 ? AU.toFixed(1).replace(/\.0$/, "") : AU.toFixed(2).replace(/\.?0+$/, ""), `${OU}${lU}${wU}`
    }
    const OU = nU.map((UU => {
      let {
        threshold: jU,
        suffix: eU
      } = UU;
      return {
        threshold: Number(jU),
        suffix: eU
      }
    })).filter((UU => {
      let {
        threshold: jU
      } = UU;
      return Number.isFinite(jU)
    }));

    function pU(UU) {
      const jU = Math.abs(UU),
        eU = UU < 0 ? "-" : "";
      for (const {
          threshold: nU,
          suffix: FU
        }
        of OU)
        if (jU >= nU) {
          const UU = jU / nU;
          if (UU >= 1e3) return `${eU}${jU.toExponential(2).replace("e+","e")}`;
          let OU;
          return OU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${eU}${OU}${FU}`
        } return `${eU}${jU}`
    }
  },
  39137: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = eU(938);

    function FU(UU) {
      return [Math.max(nU.g.maxChunkHorizAddDistance, UU[0]), Math.max(nU.g.maxChunkVertAddDistance, UU[1])]
    }
  },
  39538: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    const nU = 10
  },
  39148: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      f: () => FU,
      j: () => KU,
      k: () => OU,
      o: () => pU
    });
    const nU = 4194304,
      FU = 16777216,
      OU = 25,
      pU = 4096,
      KU = 8192
  },
  39143: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      h: () => TU,
      k: () => FU,
      m: () => KU,
      o: () => pU,
      p: () => qU,
      r: () => wU,
      s: () => uU
    });
    var nU = eU(39148);
    const FU = "/v1/part",
      OU = "/v1/finish",
      pU = "/v1/release",
      KU = "/v1/relay",
      TU = nU.e,
      wU = 6e4,
      qU = 15e3;

    function uU(UU) {
      return Math.ceil(UU / 16384 * 1e3)
    }
  },
  39530: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);