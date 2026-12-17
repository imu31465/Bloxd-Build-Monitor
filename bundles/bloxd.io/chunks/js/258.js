export const id = 258;
export const ids = [258, 302];
export const modules = {
  38698: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      EverythingMenu: () => PP,
      preloadAchievementsBody: () => EP
    });
    var TO = MO(63),
      SO = MO(80),
      HO = MO(1410),
      IO = MO(1142),
      uO = MO(4238),
      kO = MO(96),
      aO = MO(1489),
      QO = MO(2601),
      LO = MO(6918),
      gO = MO(1869),
      zO = MO(13),
      EO = MO(1357),
      PO = MO(1372),
      xO = MO(1926),
      XO = MO(383),
      pO = MO(675),
      wO = MO(761),
      CO = MO(38706),
      ZO = MO(2555),
      KO = MO(5032),
      UO = MO(1856),
      sO = MO(27),
      AO = MO(6805);
    const RO = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function jO(OO) {
      return RO.has(OO) ? QO.gameBridge.lookup("hC", null) : null
    }

    function eO(OO) {
      if (!(0, pO.B)(zO.e.get("clientEscMenuOptions")[OO])) return zO.e.get("clientEscMenuOptions")[OO];
      const DO = jO(OO);
      return null !== DO ? DO[RO.get(OO)] : sO.g.getItem(OO)
    }

    function yO(OO, DO, MO) {
      return null !== MO && OO >= DO && MO > OO
    }

    function iO(OO) {
      let DO, MO = null;
      const TO = {
        own(TO) {
          const SO = function(OO, DO) {
            if ((0, pO.B)(sO.g.getItem(OO))) return null;
            const MO = "vertical" === RO.get(OO) ? 1 : 0;
            return (0, ZO.e)((0, LO.e)()[MO], DO[MO], (0, CO.e)(DO)[MO])
          }(OO, TO);
          return void 0 !== DO && SO === DO || (MO = SO), MO
        },
        toSave(OO, MO, SO) {
          const HO = TO.own(SO);
          return DO = yO(OO, MO, HO) ? HO : OO, DO
        }
      };
      return TO
    }

    function YO(OO, DO, MO) {
      return TO => {
        const SO = DO.own(MO);
        return yO(TO, OO, SO) ? `\u2066${`${SO}\xa0\u2192\xa0${TO}`}\u2069` : String(TO)
      }
    }

    function WO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DO;
      if ("useTouchControls" === OO) return void(0, AO.c)(DO);
      OO in zO.e.get("clientEscMenuOptions") && zO.e.setClientEscMenuOptions({
        [OO]: DO
      });
      const TO = jO(OO);
      null !== TO && QO.gameBridge.send("setChunkAddDistance", {
        ...TO,
        [RO.get(OO)]: DO
      }), sO.g.setItem(OO, MO)
    }
    var fO = MO(854),
      NO = MO(1960);
    const lO = /party\s*voice/i;
    let dO = !1;

    function qO(OO) {
      return Object.keys(OO).some((OO => OO.startsWith("__reactFiber$")))
    }
    const hO = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function rO(OO) {
      var DO;
      return (null !== (DO = OO.textContent) && void 0 !== DO ? DO : "").replace(/\s+/g, " ").trim()
    }

    function cO(OO) {
      for (const DO of function(OO) {
          const DO = new Set;
          for (const MO of OO.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) DO.add(MO);
          for (const MO of [OO, ...OO.querySelectorAll(hO)])
            for (const OO of MO.children) DO.add(OO);
          return [...DO]
        }(OO))
        if (!qO(DO) || !DO.matches(hO) && lO.test(rO(DO))) return DO;
      return null
    }

    function JO(OO) {
      return OO.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const BO = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function mO(OO) {
      const DO = document.createTreeWalker(OO, NodeFilter.SHOW_TEXT, {
        acceptNode: OO => {
          var DO, MO;
          return BO.has(null !== (DO = null === (MO = OO.parentElement) || void 0 === MO ? void 0 : MO.tagName.toUpperCase()) && void 0 !== DO ? DO : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let HO = DO.nextNode(); null !== HO; HO = DO.nextNode()) {
        var MO;
        const OO = (null !== (MO = HO.textContent) && void 0 !== MO ? MO : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== OO) {
          var TO, SO;
          return (null !== (TO = null === (SO = OO.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === SO ? void 0 : SO[0]) && void 0 !== TO ? TO : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function FO(OO, DO) {
      const MO = JO(DO).slice(0, 40) || "blank";
      return `${(JO(OO.toLowerCase())||"none").slice(0,Math.max(23,fO.pb-1-MO.length))}:${MO}`.slice(0, fO.pb)
    }
    const tO = ["bug", "feedback"],
      oO = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      vO = ["idea", "balance", "like", "dislike", "other"],
      VO = {
        bug: oO,
        feedback: vO
      },
      bO = ["minor", "moderate", "urgent"];
    const GO = ["image/png", "image/jpeg", "image/webp"],
      nO = [...GO, "video/mp4", "video/webm"];
    const OD = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      DD = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var MD = MO(38713),
      TD = MO(662),
      SD = MO(1520),
      HD = MO(1501),
      ID = MO(1415);
    const uD = 1024 * Number.parseInt("32KB", 10),
      kD = ["recentErrors", "deviceLines"];

    function aD(OO) {
      var DO;
      return (new TextEncoder).encode(null !== (DO = JSON.stringify(OO)) && void 0 !== DO ? DO : "").length
    }

    function QD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var OO, DO;
          const MO = null !== (OO = null === (DO = ID.userContextManager.peekCurrentUserContext()) || void 0 === DO ? void 0 : DO.getMetricsCookies()) && void 0 !== OO ? OO : null;
          return uD - (null === MO ? 4096 : aD(MO) + 512)
        }(),
        MO = OO;
      for (const TO of kD) {
        if (aD(MO) <= DO) break;
        const OO = {
          ...MO.context
        };
        delete OO[TO], MO = {
          ...MO,
          context: OO
        }
      }
      return MO
    }
    var LD = MO(679),
      gD = MO(372),
      zD = MO(1966),
      ED = MO(2256),
      PD = MO(5966),
      xD = MO(2444),
      XD = MO(1779),
      pD = MO(1186),
      wD = MO(1540);
    async function CD(OO, DO) {
      let MO;
      const TO = new Promise((OO => {
        MO = setTimeout((() => {
          OO(!1)
        }), DO)
      }));
      try {
        return await Promise.race([OO.then((() => !0)), TO])
      } finally {
        clearTimeout(MO)
      }
    }
    var ZD = MO(1173),
      KD = MO(1785),
      UD = MO(1913);

    function sD(OO, DO) {
      const MO = 10 ** DO;
      return Math.round(OO * MO) / MO
    }

    function AD(OO, DO) {
      return `${sD(OO,1)}x${sD(DO,1)}`
    }

    function RD(OO, DO, MO, TO) {
      return `${AD(OO,DO)}+${sD(MO,1)}+${sD(TO,1)}`
    }

    function jD() {
      var OO, DO;
      const MO = [`inner ${AD(window.innerWidth,window.innerHeight)}`, `screen ${AD(window.screen.width,window.screen.height)}`],
        TO = window.visualViewport;
      TO && MO.push(`visual ${RD(TO.width,TO.height,TO.offsetLeft,TO.offsetTop)}@${sD(TO.scale,2)}`), MO.push(`dpr ${sD(window.devicePixelRatio,2)}`, "fullscreen " + ((0, UD.r)() ? "yes" : "no"));
      const SO = null === (OO = window.screen.orientation) || void 0 === OO ? void 0 : OO.type;
      SO && MO.push(`orientation ${SO}`);
      const HO = null !== (DO = document.getElementById("wasm-game-canvas")) && void 0 !== DO ? DO : document.getElementById("noa-canvas");
      if (HO) {
        const OO = HO.getBoundingClientRect(),
          DO = "hidden" === getComputedStyle(HO).visibility ? " hidden" : "";
        MO.push(`canvas ${RD(OO.width,OO.height,OO.left,OO.top)}${DO}`)
      } else MO.push("canvas none");
      return MO.join(" ")
    }
    let eD = null;
    var yD = MO(2412);
    async function iD(OO) {
      const DO = OD,
        TO = (0, pD.c)(),
        SO = {
          build: "" === TO ? String(LD.b) : `${LD.b}+${TO}`,
          client: xD.p.client,
          site: wO.siteUsed,
          userAgent: navigator.userAgent.slice(0, DO.userAgentLength),
          language: wD.d.get().getCurrentLanguageCode()
        },
        HO = (0, ZD.peekVisitSessionId)();
      null !== HO && (SO.visitSessionId = HO);
      const IO = (0, zD.e)().route.slice(0, DO.routeLength);
      "" !== IO && (SO.route = IO), SO.viewport = function() {
        var OO;
        return null !== (OO = eD) && void 0 !== OO ? OO : jD()
      }().slice(0, DO.stringLength);
      const uO = (0, PD.h)();
      null !== uO && (SO.replayRecordingId = uO);
      const kO = ED.appBridge.appHello;
      if (kO) {
        SO.app = {
          platform: kO.platform
        };
        const OO = [kO.appVersion, "" === kO.build ? "" : `(${kO.build})`].filter(Boolean).join(" ");
        "" !== OO && (SO.app.version = OO.slice(0, DO.stringLength))
      }
      const aO = (0, KD.o)();
      null !== aO.renderBackend && (SO.renderBackend = aO.renderBackend.slice(0, DO.stringLength));
      const QO = (0, XD.b)();
      if (null !== QO.gameNameWithVariation) {
        SO.game = QO.gameNameWithVariation, null !== QO.lobbyName && (SO.lobby = (0, gD.H)(QO.lobbyName) ? String(QO.lobbyName) : "private");
        const OO = function(OO) {
          if (null !== OO) try {
            return new URL(OO).host || void 0
          } catch {
            return
          }
        }(QO.websocketUrl);
        void 0 !== OO && (SO.serverId = OO.slice(0, DO.stringLength)), null !== aO.fps && (SO.fps = Math.round(10 * aO.fps) / 10), null !== aO.pingMs && (SO.pingMs = Math.round(aO.pingMs))
      } else void 0 !== OO && "" !== OO && (SO.game = OO.slice(0, DO.stringLength));
      const LO = function() {
        const OO = OD.recentErrorFieldLength;
        return (0, yD.o)().slice(-OD.recentErrors).map((DO => {
          let {
            atMs: MO,
            kind: TO,
            code: SO,
            message: HO,
            fingerprint: IO
          } = DO;
          const uO = {
            atMs: Math.round(MO),
            kind: TO.slice(0, OO),
            code: SO.slice(0, OO),
            message: HO
          };
          return null !== IO && (uO.fingerprint = IO), uO
        }))
      }();
      LO.length > 0 && (SO.recentErrors = LO);
      const gO = await async function() {
        let OO;
        return await CD((async () => {
          const DO = await MO.e(39).then((() => MO(10168)));
          await CD(DO.clientHintsRead, 300), OO = DO.debugDeviceLines().slice(0, OD.deviceLines).map((OO => OO.slice(0, OD.deviceLineLength)))
        })().catch((OO => {
          console.warn("The player report's device lines didn't load", OO)
        })), 1500), OO
      }();
      return void 0 !== gO && (SO.deviceLines = gO), SO
    }
    var YD = MO(937),
      WD = MO(1748);
    let fD = null,
      ND = !1,
      lD = null,
      dD = 0;
    const qD = new Set;

    function hD() {
      return !0 === fD && !ND
    }

    function rD() {
      for (const DO of [...qD]) try {
        DO()
      } catch (OO) {
        console.warn("A player report listener threw", OO)
      }
    }

    function cD() {
      return null !== lD || null !== fD || performance.now() < dD || (lD = (0, WD.l)(YD.J).catch((OO => (console.warn("The player reports flag couldn't be read", OO), null))).then((OO => {
        if (lD = null, null === OO) return void(dD = performance.now() + 6e4);
        const DO = hD();
        fD = OO, hD() !== DO && rD()
      }))), hD()
    }

    function JD(OO) {
      const {
        maxAttachments: DO,
        contentTypes: MO
      } = function(OO) {
        return OO ? {
          maxAttachments: 2,
          contentTypes: GO
        } : {
          maxAttachments: 5,
          contentTypes: nO
        }
      }(OO);
      return {
        maxFiles: DO,
        contentTypes: MO,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function BD() {
      return JD(function() {
        var OO;
        const DO = null === (OO = ID.userContextManager.peekCurrentUserContext()) || void 0 === OO ? void 0 : OO.signedInAccountId();
        return void 0 === DO || null === DO
      }())
    }

    function mD(OO, DO) {
      let {
        kind: MO,
        category: TO,
        severity: SO,
        text: HO,
        files: IO
      } = OO;
      if (!(MO in VO)) return "invalid";
      if (!VO[MO].includes(TO)) return "badCategory";
      if (! function(OO, DO) {
          return void 0 === DO || null === DO ? "bug" !== OO : bO.includes(DO)
        }(MO, SO)) return "badSeverity";
      if (HO.length < DO.minTextLength) return "textTooShort";
      if (HO.length > DO.maxTextLength) return "textTooLong";
      if (IO.length > DO.maxFiles) return "tooManyAttachments";
      for (const uO of IO) {
        if (!DO.contentTypes.includes(uO.type)) return "attachmentTypeNotAllowed";
        if (uO.size < 1) return "invalid";
        if (uO.size > DO.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function FD(OO, DO) {
      const MO = new Set,
        TO = new Set;
      return await Promise.all(OO.map((async OO => {
        const SO = DO[OO.index];
        void 0 === SO || TO.has(OO.index) || (TO.add(OO.index), await async function(OO, DO) {
          try {
            const MO = await fetch(OO.uploadUrl, {
                method: "PUT",
                headers: OO.headers,
                body: DO,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, SD.A)(MD.r + (0, MD.v)(DO.size))
              }),
              TO = MO.ok || 412 === MO.status;
            return TO || console.warn(`A player report attachment's upload was answered ${MO.status}`), TO
          } catch (MO) {
            return console.warn("A player report attachment didn't upload", MO instanceof Error ? MO.name : ""), !1
          }
        }(OO, SO) && MO.add(OO.index))
      }))), DO.flatMap(((OO, DO) => MO.has(DO) ? [] : [DO]))
    }

    function tD(OO) {
      if (!(OO instanceof TD.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === OO.httpCode) {
        const DO = OO.responseBody,
          MO = function(OO) {
            return "string" === typeof OO && DD.includes(OO)
          }(null === DO || void 0 === DO ? void 0 : DO.reason) ? DO.reason : "invalid";
        return "disabled" === MO ? (function() {
          const OO = hD();
          ND = !0, OO && rD()
        }(), {
          ok: !1,
          reason: MO
        }) : "rateLimited" === MO ? {
          ok: !1,
          reason: MO
        } : {
          ok: !1,
          reason: "refused",
          refusal: MO
        }
      }
      return 429 === OO.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === OO.httpCode || 400 === OO.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function oD(OO) {
      return (0, ID.postJsonWithMetricsCookiesAndJsonResponse)(`${HD.clientSideServerUrls.indexUrl}/index/player-report/submit`, OO, {
        retries: 0
      })
    }
    async function vD(OO) {
      try {
        if (!1 === fD || ND) return {
          ok: !1,
          reason: "disabled"
        };
        const MO = {
            ...OO,
            text: OO.text.trim(),
            files: [...OO.files]
          },
          TO = mD(MO, BD());
        if (null !== TO) return {
          ok: !1,
          reason: "refused",
          refusal: TO
        };
        const SO = MO.files.map((OO => ({
            contentType: OO.type,
            byteLength: OO.size
          }))),
          HO = await iD(MO.game).catch((OO => (console.warn("A player report's context couldn't be read", OO), {}))),
          IO = {
            kind: MO.kind,
            category: MO.category,
            text: MO.text,
            attachments: SO,
            context: HO
          };
        let uO;
        void 0 !== MO.severity && (IO.severity = MO.severity);
        try {
          uO = await async function(OO) {
            const DO = QD(OO);
            try {
              return await oD(DO)
            } catch (MO) {
              const TO = QD(OO, 0);
              if (!(MO instanceof TD.b) || 413 !== MO.httpCode || JSON.stringify(TO) === JSON.stringify(DO)) throw MO;
              return await oD(TO)
            }
          }(IO)
        } catch (DO) {
          return tD(DO)
        }
        const kO = !0 === uO.attachmentsRefused,
          aO = kO ? [] : await FD(Array.isArray(uO.uploads) ? uO.uploads : [], MO.files);
        return {
          ok: !0,
          reportId: String(uO.reportId),
          attachmentsFailed: aO.length,
          attachmentsRefused: kO
        }
      } catch (MO) {
        return console.warn("A player report couldn't be sent", MO instanceof Error ? MO.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }

    function VD() {
      const [OO, DO] = (0, TO.useState)(cD);
      return (0, TO.useEffect)((() => {
        const OO = () => {
          DO(cD())
        };
        return OO(), MO = OO, qD.add(MO), () => {
          qD.delete(MO)
        };
        var MO
      }), []), OO
    }
    var bD = MO(38719),
      GD = MO(38727),
      nD = MO(1940),
      OM = MO(1844),
      DM = MO(1951),
      MM = MO(2236),
      TM = MO(10125),
      SM = MO(38762),
      HM = MO(4438),
      IM = MO(1386);

    function uM(OO) {
      let {
        setApplySettingsCallback: DO
      } = OO;
      const {
        clientEscMenuOptions: MO
      } = (0, zO.n)(["clientEscMenuOptions"]), [SO, HO] = (0, TO.useState)(!1), [IO, uO] = (0, TO.useState)(!1), [kO, aO] = (0, TO.useState)(6400), [QO, LO] = (0, TO.useState)(3600), [gO, EO] = (0, TO.useState)(!1), [PO, xO] = (0, TO.useState)(!1);

      function XO(OO) {
        const DO = "screenshot" === OO ? uO : HO;
        DO(!0);
        const MO = gO ? "normals" : PO ? "depth" : null;
        SM.devTools.downloadScene(OO, {
          width: kO,
          height: QO,
          colouring: MO
        }).catch((OO => {
          console.error("Couldn't download the scene", OO)
        })).finally((() => {
          DO(!1)
        }))
      }
      return (0, IM.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, IM.jsxs)("div", {
          className: "SettingBox",
          children: [(0, IM.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, IM.jsx)(nD.f, {
            onClick: HM.e,
            children: "Open Console"
          })]
        }), (0, IM.jsx)(TM.b, {
          label: "Disable Ambient Occlusion",
          checked: MO.disableAmbientOcclusion,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              disableAmbientOcclusion: OO
            }), DO(TM.k)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), SM.devTools.supports("ambientLight") && (0, IM.jsx)(TM.g, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: MO.ambientLightIntensity,
          onChange: OO => {
            SM.devTools.setAmbientLightIntensity(OO).then((() => {
              zO.e.setClientEscMenuOptions({
                ambientLightIntensity: OO
              })
            })).catch((OO => {
              console.error("Couldn't set the ambient light", OO)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), SM.devTools.supports("weaponRaycasts") && (0, IM.jsx)(TM.b, {
          label: "Show Weapon Raycasts",
          checked: MO.showWeaponRaycasts,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              showWeaponRaycasts: OO
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, IM.jsx)(TM.b, {
          label: "Hide Nametags",
          checked: MO.hideNametags,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              hideNametags: OO
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), SM.devTools.supports("sceneDownload") && (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, IM.jsx)(TM.b, {
            label: "Apply normal-based coloring",
            checked: gO,
            onClick: OO => {
              EO(OO), OO && xO(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, IM.jsx)(TM.b, {
            label: "Apply depth-based coloring",
            checked: PO,
            onClick: OO => {
              xO(OO), OO && EO(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, IM.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, IM.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, IM.jsx)(MM.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (OO, DO) => {
                const MO = parseInt(OO) || 6400;
                aO(MO)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: kO.toString()
            }), (0, IM.jsx)("span", {
              children: "X"
            }), (0, IM.jsx)(MM.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (OO, DO) => {
                const MO = parseInt(OO) || 3600;
                LO(MO)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: QO.toString()
            }), (0, IM.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, IM.jsxs)(nD.f, {
                onClick: () => {
                  XO("screenshot")
                },
                disabled: IO,
                children: [IO && (0, IM.jsx)(DM.c, {}), "Download Screenshot"]
              }), (0, IM.jsxs)(nD.f, {
                onClick: () => {
                  XO("glb")
                },
                disabled: SO,
                children: [SO && (0, IM.jsx)(DM.c, {}), "Download GLB"]
              })]
            })]
          }), (0, IM.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var kM = MO(3928),
      aM = MO(5598),
      QM = MO(38774),
      LM = MO(4771),
      gM = MO(4792),
      zM = MO(2005),
      EM = MO(702),
      PM = MO(2792),
      xM = MO(2910),
      XM = MO(38781),
      pM = MO(1989),
      wM = MO(390),
      CM = MO(647),
      ZM = MO(4129),
      KM = MO(2722),
      UM = MO(6752),
      sM = MO(1525),
      AM = MO(4631),
      RM = MO(1804),
      jM = MO(4571),
      eM = MO(5020);

    function yM(OO) {
      let {
        preview: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), TO = (0, eM.i)(DO, "store:retiredRankRefundText"), SO = DO.premiumCurrency.toLocaleString();
      return (0, IM.jsx)(IM.Fragment, {
        children: MO("store:retiredRankRefundText", {
          time: TO,
          amount: SO,
          superFriendLimit: (0, sM.d)([CM.o.rank]),
          friendLimit: (0, sM.d)([])
        })
      })
    }

    function iM(OO, DO) {
      RM.NotificationProvider.showAlertPopup({
        title: OO,
        textOpts: DO,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function YM(OO, DO, MO) {
      const TO = DO instanceof TD.b ? DO.errorMessageForUser : null;
      null === TO && console.error(`Retired rank refund: ${OO} failed:`, DO), iM(null !== TO && void 0 !== TO ? TO : MO)
    }

    function WM(OO) {
      let {
        className: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), [SO, HO] = (0, TO.useState)(!1);
      return (0, IM.jsx)(nD.i, {
        className: DO,
        loading: SO,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          HO(!0), async function() {
            let OO;
            try {
              OO = await (0, AM.g)()
            } catch (DO) {
              return void YM("loading the preview", DO, "store:rankCheckFailed")
            }
            if (!0 === await RM.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, IM.jsx)(yM, {
                  preview: OO
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const OO = await (0, AM.m)();
              (await ID.userContextManager.getCurrentUserContext()).setRanks(OO.ranks), jM.premiumCurrencyWalletStore.refresh(), iM("store:retiredRankRefunded", {
                title: {
                  amount: OO.premiumCurrency.toLocaleString()
                }
              })
            } catch (DO) {
              YM("refunding", DO, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            HO(!1)
          }))
        },
        children: MO("store:retiredRankRefund")
      })
    }
    var fM = MO(4650),
      NM = MO(6737),
      lM = MO(6746);
    var dM = MO(6619),
      qM = MO(4780),
      hM = MO(9883);
    var rM = MO(9904);

    function cM(OO) {
      let {
        className: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), TO = function() {
        const {
          userContext: OO
        } = (0, HO.d)(), {
          superRankInfo: DO
        } = OO, MO = (0, wM.Mc)(DO) ? DO.tier : null, TO = null === MO ? null : (0, CM.g)(MO), SO = null === TO ? null : {
          entitlementId: TO,
          placementId: (0, ZM.m)(CM.d.id).placementId
        }, IO = (0, hM.b)(SO, null !== MO || OO.ranksMayChange);
        return {
          ...IO,
          tierId: null === IO.subscription ? null : MO
        }
      }();
      return (0, IM.jsx)(rM.e, {
        management: TO,
        name: null === TO.tierId ? "" : MO((0, ZM.m)(TO.tierId).nameKey),
        className: DO
      })
    }
    var JM = MO(3204),
      BM = MO(4607),
      mM = MO(2685),
      FM = MO(4663),
      tM = MO(4575),
      oM = MO(2153),
      vM = MO(4709),
      VM = MO(9890),
      bM = MO(9895);

    function GM(OO) {
      const {
        t: DO,
        selectedLanguage: MO
      } = (0, aO.E)(), {
        userContext: SO
      } = (0, HO.d)(), {
        superRankInfo: IO
      } = SO, uO = (0, mM.usePurchasesAllowed)(), kO = OO && ((0, wM.Mc)(IO) || SO.ranksMayChange) && uO, {
        accountId: QO,
        data: LO
      } = (0, tM.f)(vM.c, kO);
      if ((0, TO.useEffect)((() => {
          if (kO) return vM.c.watchAccount(), vM.c.refreshOnPush(oM.b, "billing")
        }), [kO]), !kO || !(0, wM.Mc)(IO) || null === LO || QO !== SO.whamm) return null;
      const gO = (0, CM.g)(IO.tier),
        zO = null === gO ? null : (0, bM.e)(LO, gO, Date.now());
      if (null === zO) return null;
      const EO = zO.renews ? "store:renewsOn" : "store:endsOn",
        PO = (0, aO.g)(MO.code, EO, zO.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        xO = (0, mM.getBillingStore)(),
        XO = null !== xO && (0, FM.i)(xO) ? (0, VM.i)(LO, xO) : null;
      return {
        text: DO(EO, {
          date: PO
        }),
        manageUrl: XO
      }
    }
    var nM = MO(5127),
      OT = MO(5200),
      DT = MO(1348),
      MT = MO.n(DT);

    function TT(OO) {
      let {
        subscribable: DO,
        days: MO,
        price: SO,
        buying: HO,
        onBuyDays: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)(), [kO, QO] = (0, TO.useState)(mM.subscriptionsSold), LO = (0, nM.f)(DO && kO), gO = DO && kO && !LO;
      return (0, IM.jsxs)(IM.Fragment, {
        children: [DO && (0, IM.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, IM.jsx)(OT.e, {
            onOfferedChange: QO,
            source: "accountSettings"
          })
        }), gO && (0, IM.jsx)(nM.b, {
          days: MO,
          price: SO,
          disabled: HO,
          onClick: IO
        }), !gO && (0, IM.jsxs)(nD.m, {
          className: MT()("AccountSettingsHyperRankProlong", {
            GemSalientB: LO
          }),
          loading: HO,
          onClick: IO,
          children: [(0, IM.jsx)(ZM.j, {}), uO("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: MO,
            price: SO
          })]
        })]
      })
    }
    var ST = MO(1564),
      HT = MO(38789),
      IT = MO(5526),
      uT = MO(4198);

    function kT() {
      const {
        t: OO
      } = (0, aO.E)(), {
        data: DO,
        failed: MO
      } = (0, tM.f)(IT.e, !0);
      return 0 === (null === DO || void 0 === DO ? void 0 : DO.length) || null === DO && !MO ? null : (0, IM.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, IM.jsx)("div", {
          className: "AccountSettingsLabel",
          children: OO("paymentHistory:title")
        }), null === DO && MO && (0, IM.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: OO("paymentHistory:loadFailed")
        }), null !== DO && (0, IM.jsx)("ul", {
          className: "PaymentHistoryList",
          children: DO.map((DO => (0, IM.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, IM.jsx)(uT.d, {
              entry: DO
            }), (0, IM.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, IM.jsx)("div", {
                children: (0, uT.j)(OO, DO)
              }), (0, IM.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(DO.at).toLocaleDateString(), "number" === typeof DO.orderId && ` \xb7 ${OO("paymentHistory:order",{orderId:DO.orderId})}`]
              })]
            })]
          }, (0, IT.d)(DO))))
        })]
      })
    }
    var aT = MO(2710),
      QT = MO(9867),
      LT = MO(9873),
      gT = MO(9925),
      zT = MO(3149),
      ET = MO(9899),
      PT = MO(4937),
      xT = MO(4203),
      XT = MO(9918);

    function pT() {
      return aT.g ? (0, IM.jsx)(wT, {}) : null
    }

    function wT() {
      var OO;
      const {
        t: DO
      } = (0, aO.E)(), {
        data: MO,
        failed: TO
      } = (0, QT.g)(), SO = (0, hM.b)(LT.n, !0), HO = null !== (OO = null === MO || void 0 === MO ? void 0 : MO.active) && void 0 !== OO ? OO : [], IO = null !== MO && (MO.ownedCores > 0 || HO.length > 0) || null !== SO.subscription && (null !== MO || TO), uO = null !== MO && SO.loaded && !IO, kO = (0, XT.g)(uO);
      return IO || null !== kO ? (0, IM.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, IM.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, IM.jsx)(xT.f, {}), DO("memberCores:planName"), null !== MO && MO.ownedCores > 0 && (0, IM.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", DO("memberCores:freeCount", {
              free: String(MO.freeCores),
              owned: String(MO.ownedCores)
            }), ")"]
          })]
        }), null !== kO && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)("div", {
            className: "SettingNote",
            children: DO("memberCores:getNote")
          }), (0, IM.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, IM.jsxs)(nD.m, {
              className: "AccountSettingsMemberCoresAction",
              to: zT.i,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: EO.e,
              children: [(0, IM.jsx)(xT.f, {}), DO("memberCores:fromMonthly", {
                price: (0, PT.e)(kO.smallestPlan)
              })]
            })
          })]
        }), IO && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)(ET.b, {
            management: SO,
            backsMemberships: null === MO || HO.length > 0
          }), null === MO && (0, IM.jsx)("div", {
            className: "SettingNote",
            children: DO("memberCores:loadFailed")
          }), HO.length > 0 && (0, IM.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, QT.f)(MO, SO) && (0, IM.jsx)("div", {
              className: "SettingNote",
              children: DO("memberCores:coresEnded")
            }), HO.map((OO => (0, IM.jsx)(gT.c, {
              delegation: OO,
              compact: !0
            }, OO.delegationId)))]
          }), (0, IM.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, IM.jsx)(nD.i, {
              className: "AccountSettingsMemberCoresAction",
              to: zT.i,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: EO.e,
              children: DO("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var CT = MO(2918),
      ZT = MO(38791),
      KT = MO(38793);

    function UT() {
      RM.NotificationProvider.showCustomPopup({
        body: OO => (0, IM.jsx)(KT.b, {
          initialCode: null,
          onSpend: () => {
            OO(), (0, JM.s)({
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

    function sT() {
      const {
        t: OO
      } = (0, aO.E)();
      return (0, ZT.g)() ? (0, IM.jsxs)("div", {
        className: "SettingBox",
        children: [(0, IM.jsx)("div", {
          className: "AccountSettingsLabel",
          children: OO("giftCardRedeem:settingsLabel")
        }), (0, IM.jsx)(CT.b, {
          onClick: UT,
          children: OO("giftCardRedeem:link")
        })]
      }) : null
    }
    var AT = MO(5212),
      RT = MO(1538),
      jT = MO(1552),
      eT = MO(7224),
      yT = MO(1093),
      iT = MO(1770),
      YT = MO(2951),
      WT = MO(4383);
    const fT = {
      appStore: {
        name: VM.l.appStore,
        ...XO.rc.appStore
      },
      googlePlay: {
        name: VM.l.googlePlay,
        ...XO.rc.googlePlay
      },
      discord: {
        name: VM.l.discord,
        ...XO.rc.discord
      }
    };

    function NT(OO) {
      let {
        warnings: DO,
        subscriptions: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, IM.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [DO.map((OO => (0, IM.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: TO(OO)
        }, OO))), null === MO && (0, IM.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: TO("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== MO && MO.length > 0 && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: TO("auth:deleteAccountStoreSubscriptions")
          }), (0, IM.jsx)(WT.e, {
            className: "DeleteAccountSubtitleLinks",
            links: MO.map((OO => {
              let {
                store: DO,
                managementUrl: MO
              } = OO;
              return {
                ...fT[DO],
                url: MO
              }
            }))
          })]
        })]
      })
    }

    function lT(OO) {
      let {
        deletion: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, aO.E)(), SO = OO => null === OO ? "" : (0, aO.g)(TO.code, DO.message, OO, {
        dateStyle: "medium"
      });
      return (0, IM.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [MO(DO.message, {
          date: SO(DO.erasesAt),
          until: SO(DO.keptUntil),
          reviewDate: SO(DO.reviewAt)
        }), (0, IM.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: MO("auth:accountDeletionFooter")
        })]
      })
    }
    var dT = MO(7243);

    function qT() {
      const {
        userContext: OO,
        isUserContextUpdating: DO
      } = (0, HO.d)(), {
        t: MO
      } = (0, aO.E)(), [SO, IO] = (0, TO.useState)(!1), [uO, QO] = (0, TO.useState)(null), [LO, gO] = (0, TO.useState)(null), EO = (0, YT.b)(), PO = DO || SO, xO = SO || DO && (null === LO || void 0 === LO ? void 0 : LO.account) === OO.whamm;
      return (0, IM.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, IM.jsxs)(CT.b, {
          onClick: async function() {
            if (!SO) {
              IO(!0);
              try {
                const DO = await async function() {
                  const [DO, TO] = await Promise.all([(0, VM.d)(), rT(OO)]);
                  if (!EO.current) return RT.d.ok();
                  const SO = (0, jT.c)(OO.getPlayerName(), !kO.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await RM.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: SO
                        }
                      },
                      subtitle: (0, IM.jsx)(NT, {
                        warnings: hT(OO.hasLogin(), TO),
                        subscriptions: DO
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: TO ? MO("auth:deleteAccountTypedConfirm", {
                        playerName: SO
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return RT.d.ok();
                  const HO = await (0, ID.postJsonWithMetricsCookiesAndJsonResponse)(`${HD.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: zO.e.get("gameState")
                  }, {
                    retries: 3
                  }, OO.getMetricsCookies());
                  if (HO.error) return RT.d.error(HO.error);
                  const {
                    deletion: IO
                  } = HO;
                  return await RM.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, IM.jsx)(lT, {
                      deletion: IO
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, wO.isDiscordClient)() && (0, iT.u)("User deleted their account"), dT.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), gO({
                    account: OO.whamm
                  }), (0, eT.h)(OO.whamm, {
                    keepStoredGuest: !0
                  }), RT.d.ok()
                }(), TO = DO.isError() ? DO.asError().message : null;
                QO(TO)
              } catch (DO) {
                console.error("Failed to delete account:", DO), QO(MO("auth:genericDeleteAccountError"))
              }
              IO(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: PO,
          children: [MO("auth:deleteAccount"), xO ? (0, IM.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, IM.jsx)(DM.c, {})
          }) : (0, IM.jsx)(OM.b, {
            name: "arrow-up-right-from-square"
          })]
        }), uO && (0, IM.jsx)("div", {
          className: "DeleteAccountError",
          children: uO
        })]
      })
    }

    function hT(OO, DO) {
      const MO = OO ? ["auth:deleteAccountPromptWarning"] : [DO ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, wO.isDiscordClient)() ? [...MO, "auth:discordActivityKickWarning"] : MO
    }
    async function rT(OO) {
      try {
        const {
          accountCreatedAt: DO
        } = await (0, yT.k)(pM.d.getPlayerProfile(OO, {
          lowerCaseName: OO.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== DO && Date.now() - DO >= 7 * wM.l
      } catch (DO) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", DO), !0
      }
    }
    var cT = MO(5316),
      JT = MO(6593),
      BT = MO(6585);

    function mT() {
      const {
        t: OO
      } = (0, aO.E)(), {
        data: DO,
        failed: MO
      } = (0, tM.f)(cT.d, !0), TO = null === DO ? null : (0, cT.f)(DO);
      return (0, IM.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, IM.jsx)("div", {
          className: "AccountSettingsLabel",
          children: OO("settingsMenu:blockedAndIgnoredPlayers")
        }), null === TO && !MO && (0, IM.jsx)(DM.c, {}), null === TO && MO && (0, IM.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [OO("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, IM.jsx)(nD.f, {
            className: "SmallTextLight",
            onClick: () => {
              cT.d.refresh()
            },
            children: OO("general:tryAgain")
          })]
        }), 0 === (null === TO || void 0 === TO ? void 0 : TO.length) && (0, IM.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: OO("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== TO && TO.length > 0 && (0, IM.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: TO.map((DO => {
            let {
              name: MO,
              exclusion: TO
            } = DO;
            const SO = BT.e[TO];
            return (0, IM.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, IM.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: MO
              }), (0, IM.jsx)(nD.i, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, JT.h)(SO, MO, {
                    chatMessage: null
                  })
                },
                children: OO(BT.g[SO].text)
              })]
            }, MO)
          }))
        })]
      })
    }
    const FT = (0, TO.memo)((function(OO) {
      var DO;
      let {
        inGame: MO
      } = OO;
      const {
        t: SO,
        selectedLanguage: IO
      } = (0, aO.E)(), {
        hideSocialLocationFrom: uO
      } = (0, zO.n)(["hideSocialLocationFrom"]), QO = (0, mM.usePurchasesAllowed)(), LO = (0, AT.i)();
      (0, qM.d)();
      const gO = (0, kM.e)(),
        {
          userContext: PO,
          isUserContextUpdating: xO
        } = (0, HO.d)(),
        XO = (0, wM.rc)((0, aO.q)(IO.code, "general:timeLeft"), PO.superRankInfo),
        pO = null === (DO = GM(!0)) || void 0 === DO ? void 0 : DO.text,
        wO = Date.now(),
        CO = (0, KM.i)(wO),
        ZO = (0, ZM.v)(wO),
        KO = (0, KM.g)(wO),
        UO = (0, ZM.m)(CO.id),
        {
          purchasing: sO,
          error: AO,
          purchase: RO
        } = (0, LM.c)(gM.c),
        jO = KO && (0, IM.jsxs)(nD.m, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, BM.d)({
              productId: ZO.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, IM.jsx)(ZM.j, {}), SO(UO.giftKey)]
        }),
        eO = (0, ZM.k)(PO.getPlayerRanks(), wO),
        yO = (0, ZM.p)(PO.superRankInfo, wO),
        iO = function() {
          var OO;
          return (0, fM.e)(YD.bb, (null !== (OO = (0, lM.c)()) && void 0 !== OO ? OO : NM.k).settingsLine)
        }(),
        YO = (0, dM.c)(null !== yO && void 0 !== yO ? yO : wO, "superRankEnds:settingsLine"),
        WO = CO.id !== CM.o.id || (0, wM.Mc)(PO.superRankInfo),
        fO = WO && !eO && (0, wM.Mc)(PO.superRankInfo) ? PO.superRankInfo : null,
        lO = XO ? SO("general:timeLeft", {
          time: XO
        }) : !(WO && QO) && pO,
        [dO, qO] = (0, TO.useState)(!1),
        hO = (0, TO.useRef)(null);
      (0, aM.d)(hO, MO);
      const rO = (0, PM.f)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        cO = PO !== ID.NULL_USER_CONTEXT && !PO.isLoggedIn() && 0 !== (null === rO || void 0 === rO ? void 0 : rO.length),
        [JO, BO] = (0, TO.useState)([]),
        [mO, FO] = (0, TO.useState)(!1),
        tO = PO.playerHasRank("youtuber"),
        oO = (0, TO.useCallback)((() => pM.d.getPlayerProfile(PO, {
          lowerCaseName: PO.getPlayerName().toLowerCase()
        }).then((OO => {
          BO(OO.socialLinks)
        })).catch((OO => {
          console.error("Failed to refresh social links", OO)
        }))), [PO]);
      (0, TO.useEffect)((() => {
        const OO = setInterval(gO, 1e3);
        return () => {
          clearInterval(OO)
        }
      }), [gO]), (0, TO.useEffect)((() => {
        if (!tO || xO) return;
        let OO = !1;
        return FO(!0), BO([]), pM.d.getPlayerProfile(PO, {
          lowerCaseName: PO.getPlayerName().toLowerCase()
        }).then((DO => {
          OO || BO(DO.socialLinks)
        })).catch((OO => {
          console.error("Failed to load social links", OO)
        })).finally((() => {
          OO || FO(!1)
        })), () => {
          OO = !0
        }
      }), [tO, xO, PO]);
      const vO = (0, IM.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [SO("homePage:discordNamePopupTitle"), (0, IM.jsxs)(zM.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, EM.l)({
            name: PO.getPlayerName()
          }),
          onClick: MO ? void 0 : () => {
            EO.i.close()
          },
          children: [(0, IM.jsx)(OM.b, {
            name: "arrow-up-right-from-square"
          }), " ", SO(MO ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, IM.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [MO && (0, IM.jsx)(ST.b, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: SO("settingsMenu:accountSettingsInGameWarning")
        }), MO && (0, IM.jsx)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: vO
        }), (0, IM.jsxs)("div", {
          ref: hO,
          className: MT()("AccountSettingsLockable", {
            AccountSettingsLocked: MO
          }),
          "data-pad-ignore": MO || void 0,
          children: [(0, IM.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [!MO && vO, (0, IM.jsx)(XM.b, {})]
          }), (0, IM.jsx)(TM.b, {
            label: (() => {
              if ((0, sM.j)(uO)) {
                const OO = (0, aO.q)(IO.code, "general:timeLeft"),
                  DO = (0, wM.ib)(OO, Date.now(), uO + sM.i);
                return `${SO("settingsMenu:hideSocialLocation")} (${SO("general:timeLeft",{time:DO})})`
              }
              return SO("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const OO = !(0, sM.j)(uO);
              (0, NO.reportAnalyticsClick)({
                id: "social.hide_location",
                value: OO ? "on" : "off"
              }), qO(!0), pM.d.setHideSocialLocation(PO, OO).then((() => {
                zO.e.set({
                  hideSocialLocationFrom: OO ? Date.now() : null
                })
              })).finally((() => {
                qO(!1)
              }))
            },
            checked: (0, sM.j)(uO),
            disabled: dO
          }), tO && (0, IM.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, IM.jsx)("div", {
              className: "AccountSettingsLabel",
              children: SO("settingsMenu:socialLinks")
            }), mO && (0, IM.jsx)(DM.c, {}), !mO && (0, IM.jsx)(HT.d, {
              socialLinks: JO,
              editable: !0,
              userContext: PO,
              onLinksUpdated: oO
            })]
          }), (0, IM.jsxs)("div", {
            className: "SettingBox",
            children: [(0, IM.jsx)("div", {
              className: "AccountSettingsLabel",
              children: SO(cO ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, IM.jsx)(xM.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, QM.d)(PO) && (0, IM.jsxs)(IM.Fragment, {
              children: [(0, IM.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, IM.jsx)(QM.b, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, IM.jsx)(qT, {})]
          }), null !== fO && (0, IM.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, IM.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, IM.jsx)(ZM.g, {
                tierId: fO.tier
              })
            }), (0, IM.jsx)(cM, {})]
          }), !eO && QO && (0, IM.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, IM.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, IM.jsx)(ZM.g, {
                tierId: CO.id
              })
            }), null !== yO && (0, IM.jsx)(UM.d, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: yO,
              timeLeft: iO ? YO : void 0
            }), (0, IM.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, IM.jsxs)(nD.m, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, JM.s)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, IM.jsx)(ZM.j, {}), SO(null !== yO ? "store:upgradeToHyperRank" : UO.getKey)]
              }), null !== yO && (0, IM.jsx)(WM, {
                className: "AccountSettingsHyperRankProlong"
              }), jO]
            }), (0, IM.jsx)(AT.d, {
              ...LO
            })]
          }), eO && (0, IM.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, IM.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, IM.jsx)(ZM.g, {
                tierId: CO.id
              }), lO && (0, IM.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", lO, ")"]
              })]
            }), WO && (0, IM.jsx)(cM, {}), QO && KO && (0, IM.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, wM.Mc)(PO.superRankInfo) && (0, IM.jsx)(TT, {
                subscribable: CO.id === CM.d.id,
                days: ZO.product.days,
                price: ZO.price,
                buying: sO,
                onBuyDays: () => {
                  RO(ZO.id, "accountSettings")
                }
              }), jO]
            }), AO && (0, IM.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: SO(AO)
            }), (0, IM.jsx)(AT.d, {
              ...LO
            })]
          }), (0, IM.jsx)(pT, {}), (0, IM.jsx)(sT, {}), (0, IM.jsx)(kT, {}), kO.featureFlags.useSocialFeatures && (0, IM.jsx)(mT, {})]
        })]
      })
    }));
    var tT = MO(38822),
      oT = MO(5173),
      vT = MO(38834),
      VT = MO(2654),
      bT = MO(12780),
      GT = MO(38842);

    function nT() {
      const {
        t: OO
      } = (0, aO.E)();
      return (0, VT.i)("localPlayerAlive") ? (0, IM.jsx)(bT.c, {
        icon: "camera-alt",
        title: OO("screenshotMode:title"),
        sub: OO("screenshotMode:entrySub"),
        onClick: GT.e
      }) : null
    }
    var OS = MO(38853),
      DS = MO(6714),
      MS = MO(4464);

    function TS() {
      const {
        state: OO
      } = (0, DS.z)();
      return (0, MS.j)() && (0, DS.i)(OO) ? (0, IM.jsxs)("div", {
        className: "SettingBox SettingsGamePicks",
        children: [(0, IM.jsx)("span", {
          className: "SliderText",
          children: "Your game picks"
        }), (0, IM.jsx)(nD.f, {
          onClick: () => {
            var OO, DO;
            EO.i.close();
            (null !== (OO = null === (DO = (0, MS.n)()) || void 0 === DO ? void 0 : DO.changePicks) && void 0 !== OO ? OO : DS.j)()
          },
          children: "Change"
        })]
      }) : null
    }
    const SS = [.8, .9, 1, 1.1, 1.25];

    function HS(OO, DO) {
      if (null !== OO && "site" !== OO) return DO("disableChat" === OO ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const IS = (0, TO.memo)((function(OO) {
      let {
        inGame: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, aO.E)(), {
        clientEscMenuOptions: SO,
        showDebugOverlay: HO,
        isTouchScreen: IO
      } = (0, zO.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), QO = (0, uO.i)("hideCoordinates"), LO = (0, vT.e)();
      let gO = "settingsMenu:showCoordinates",
        EO = "settingsMenu:showChunkCoordinates";

      function PO(OO) {
        const DO = new Intl.DisplayNames([OO], {
          type: "language"
        }).of(OO);
        return DO.charAt(0).toUpperCase() + DO.slice(1)
      }
      return QO && (gO = "settingsMenu:showCoordinatesHidden", EO = "settingsMenu:showChunkCoordinatesHidden"), (0, IM.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, IM.jsx)(TS, {}), DO && kO.featureFlags.canUseInviteLinks && (0, IM.jsxs)("div", {
          className: "SettingBox",
          children: [(0, IM.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: MO("settingsMenu:inviteLink")
          }), (0, IM.jsx)(tT.f, {})]
        }), (0, IM.jsxs)("div", {
          className: "SettingBox",
          children: [(0, IM.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: MO("settingsMenu:language")
          }), (0, IM.jsx)(oT.d, {
            options: Object.entries(aO.j).map((OO => {
              let [DO, MO] = OO;
              return {
                label: (0, IM.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, IM.jsx)("img", {
                    src: MO.flagImg,
                    alt: "flag"
                  }), (0, IM.jsxs)("span", {
                    children: [PO(DO), " ", (0, IM.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", DO, ")"]
                    })]
                  })]
                }),
                value: DO
              }
            })),
            value: TO.code,
            onChange: OO => {
              wD.d.get().setCurrentLanguage(OO.value)
            }
          })]
        }), (0, IM.jsx)(TM.e, {
          label: MO("settingsMenu:uiSize"),
          options: SS.map((OO => ({
            value: String(OO),
            label: `${Math.round(100*OO)}%`
          }))),
          value: String(SO.uiSize),
          onChange: OO => {
            zO.e.setClientEscMenuOptions({
              uiSize: Number(OO)
            })
          },
          circleInfoText: MO("settingsMenu:uiSizeInfo")
        }), DO && IO && (0, OS.c)() && (0, IM.jsx)(nT, {}), !(0, kO.isMobileApp)() && (0, UD.m)() && kO.featureFlags.useForceRotateForceFullscreenOverlay && (0, IM.jsx)(TM.b, {
          label: MO("settingsMenu:disableFullscreenMode"),
          checked: SO.disableFullscreen,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              disableFullscreen: OO
            })
          }
        }), (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, IM.jsx)(TM.b, {
            label: MO(gO),
            checked: SO.showCoordinates,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showCoordinates: OO
              })
            },
            disabled: QO
          }), (0, IM.jsx)(TM.b, {
            label: MO(EO),
            checked: SO.showChunkCoordinates,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showChunkCoordinates: OO
              })
            },
            disabled: QO
          }), (0, IM.jsx)(TM.b, {
            label: MO("settingsMenu:showFps"),
            checked: SO.showFPS,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showFPS: OO
              })
            }
          }), "site" !== LO && (0, IM.jsx)(TM.b, {
            label: MO("settingsMenu:showChat"),
            checked: null === LO && SO.showChat,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showChat: OO
              })
            },
            disabled: null !== LO,
            note: HS(LO, MO)
          }), (0, IM.jsx)(TM.b, {
            label: MO("settingsMenu:showDebugOverlay"),
            checked: HO,
            onClick: OO => {
              zO.e.set({
                showDebugOverlay: OO
              })
            }
          }), (0, IM.jsx)(TM.b, {
            label: MO("settingsMenu:showNewItemIndicator"),
            checked: SO.showNewItemIndicator,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showNewItemIndicator: OO
              })
            }
          }), (0, IM.jsx)(TM.b, {
            label: MO("settingsMenu:showTeamSymbols"),
            checked: SO.showTeamSymbols,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showTeamSymbols: OO
              })
            },
            circleInfoText: MO("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, IM.jsx)(TM.b, {
          label: MO("settingsMenu:legacyNavigationBar"),
          checked: SO.legacyNavigationBar,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              legacyNavigationBar: OO
            })
          },
          circleInfoText: MO("settingsMenu:legacyNavigationBarInfo")
        })]
      })
    }));

    function uS(OO) {
      return `${Math.round(100*OO)}%`
    }
    const kS = (0, TO.memo)((function() {
      const {
        t: OO
      } = (0, aO.E)(), {
        soundVolume: DO,
        musicVolume: MO,
        clientEscMenuOptions: TO
      } = (0, zO.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, IM.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, IM.jsx)(TM.g, {
            name: OO("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: MO,
            onChange: OO => {
              zO.e.set({
                musicVolume: Math.round(100 * OO) / 100
              })
            },
            format: uS
          }), (0, IM.jsx)(TM.g, {
            name: OO("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: DO,
            onChange: OO => {
              zO.e.set({
                soundVolume: Math.round(100 * OO) / 100
              })
            },
            format: uS
          })]
        }), (0, IM.jsx)(TM.b, {
          label: OO("settingsMenu:showSoundDirections"),
          checked: TO.showSoundDirections,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              showSoundDirections: OO
            })
          },
          circleInfoText: OO("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var aS = MO(1061),
      QS = MO(3160),
      LS = MO(3153);
    const gS = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function zS() {
      const {
        t: OO
      } = (0, aO.E)(), DO = (0, YT.b)(), {
        mobilePushNotificationsCanAsk: MO
      } = (0, zO.n)(["mobilePushNotificationsCanAsk"]), [SO, HO] = (0, TO.useState)(null), [IO, uO] = (0, TO.useState)(!1), [kO, QO] = (0, TO.useState)(null), [LO, gO] = (0, TO.useState)(!1), EO = (0, TO.useCallback)((() => {
        (0, QS.e)().then((OO => {
          DO.current && (HO(OO), uO(!1))
        })).catch((OO => {
          console.error("Failed to load push notification targets:", OO), DO.current && uO(!0)
        }))
      }), [DO]), PO = (0, TO.useCallback)((() => {
        (0, LS.e)().then((OO => {
          DO.current && QO((() => OO))
        }))
      }), [DO]);
      (0, TO.useEffect)((() => {
        EO()
      }), [EO]), (0, TO.useEffect)((() => {
        PO()
      }), [PO, MO]), (0, xO.f)(QS.l, EO);
      const XO = null === SO ? [] : Object.keys(gS).filter((OO => SO[OO] > 0));
      return (0, IM.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, IM.jsx)("div", {
          className: "SliderText",
          children: OO("notificationSettings:pushNotifications")
        }), null === SO && IO && (0, IM.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: OO("notificationSettings:pushTargetsLoadFailed")
        }), null !== SO && 0 === XO.length && (0, IM.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: OO("notificationSettings:pushTargetsNone")
        }), XO.length > 0 && (0, IM.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: XO.map((DO => {
            var MO;
            return (0, IM.jsx)("li", {
              children: OO(gS[DO], {
                count: null !== (MO = null === SO || void 0 === SO ? void 0 : SO[DO]) && void 0 !== MO ? MO : 0
              })
            }, DO)
          }))
        }), null !== kO && (0, IM.jsx)(nD.f, {
          className: "PushNotificationSettingsButton",
          loading: LO,
          onClick: () => {
            gO(!0), kO().catch((OO => {
              console.error("Failed to turn on push notifications:", OO)
            })).finally((() => {
              DO.current && (gO(!1), PO())
            }))
          },
          children: OO("notificationSettings:pushTurnOn")
        })]
      })
    }
    var ES = MO(4479),
      PS = MO(3132),
      xS = MO(2160);
    async function XS() {
      return "dailyDropReminderAsked_" + (await ID.userContextManager.getCurrentUserContext()).whamm
    }

    function pS(OO) {
      return async function(OO) {
        if (OO.remindersOn || (0, zO.g)(zO.e.get("gameState"))) return null;
        const DO = await XS();
        if (null !== sO.g.getItem(DO)) return null;
        const [MO, TO] = await Promise.all([(0, LS.e)().catch((OO => (console.error("Couldn't tell whether this device can take push notifications:", OO), null))), wS()]);
        if (null === MO && !TO) return null;
        if (null !== MO && ((0, PS.b)() || (0, LS.f)())) return null;
        return {
          askedKey: DO,
          requester: MO
        }
      }(OO).catch((OO => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", OO), null)))
    }

    function wS() {
      return (0, QS.e)().then((OO => OO.app + OO.browser + OO.msnPlay > 0), (OO => (console.error("Couldn't tell where push notifications reach this account:", OO), !0)))
    }
    async function CS(OO) {
      const DO = (0, ES.t)({
          remindersOn: !0
        }),
        MO = null === OO ? Promise.resolve() : OO(),
        [TO, SO] = await Promise.allSettled([DO, MO]);
      "rejected" === TO.status && console.error("Failed to turn on Lucky Skin Block reminders:", TO.reason), "rejected" === SO.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", SO.reason), "rejected" !== TO.status && "rejected" !== SO.status || xS.g.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const ZS = {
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
      KS = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function US(OO) {
      let {
        setting: DO,
        value: MO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)(), HO = (0, YT.b)(), [IO, uO] = (0, TO.useState)(null), [kO, QO] = (0, TO.useState)(!1), [LO, gO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        "remindersOn" === DO && (0, LS.e)().then((OO => {
          HO.current && gO((() => OO))
        }), (OO => {
          console.error("Couldn't tell whether this device can take push notifications:", OO)
        }))
      }), [DO, HO]), (0, IM.jsx)(TM.b, {
        className: MT()({
          DailyDropSettingFailed: kO
        }),
        label: SO(KS[DO].label),
        checked: null !== IO && void 0 !== IO ? IO : MO,
        note: kO ? SO("dailyDrop:settingFailed") : void 0,
        onClick: OO => {
          null === IO && (uO(OO), QO(!1), OO && null !== LO && LO().catch((OO => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", OO)
          })), (0, ES.q)("daily_drop.setting", `${KS[DO].reportAs}_${OO?"on":"off"}`), "remindersOn" === DO && XS().then((OO => {
            sO.g.setItem(OO, !0)
          }), (OO => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", OO)
          })), (0, ES.t)("hidden" === DO ? {
            hidden: OO
          } : {
            remindersOn: OO
          }).catch((OO => {
            console.error(`Failed to save the Lucky Skin Block's ${DO} setting:`, OO), HO.current && QO(!0)
          })).finally((() => {
            HO.current && uO(null)
          })))
        }
      })
    }
    const sS = (0, TO.memo)((function() {
      const {
        t: OO
      } = (0, aO.E)(), {
        clientEscMenuOptions: DO
      } = (0, zO.n)(["clientEscMenuOptions"]), {
        userContext: MO
      } = (0, HO.d)(), TO = MO.dailyDrop;
      return (0, IM.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [kO.featureFlags.useSocialFeatures && (0, IM.jsx)(TM.e, {
          label: OO("notificationSettings:friendRequests"),
          options: aS.b.map((DO => ({
            value: DO,
            label: OO(ZS[DO].label)
          }))),
          value: DO.friendRequestNotifications,
          onChange: OO => {
            zO.e.setClientEscMenuOptions({
              friendRequestNotifications: OO
            })
          },
          circleInfoText: (0, IM.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: aS.b.map((DO => (0, IM.jsxs)("div", {
              children: [(0, IM.jsx)("b", {
                children: OO(ZS[DO].label)
              }), ": ", OO(ZS[DO].info)]
            }, DO)))
          })
        }), kO.featureFlags.useSocialFeatures && (0, IM.jsx)(TM.b, {
          label: OO("settingsMenu:showFriendOnlineToasts"),
          checked: DO.showFriendOnlineToasts,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              showFriendOnlineToasts: OO
            })
          }
        }), null !== TO && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)(US, {
            setting: "remindersOn",
            value: TO.remindersOn
          }), (0, IM.jsx)(US, {
            setting: "hidden",
            value: TO.hidden
          })]
        }), (0, IM.jsx)(zS, {})]
      })
    }));
    var AS = MO(861),
      RS = MO(964),
      jS = MO(1022),
      eS = MO(5689),
      yS = MO(5684),
      iS = MO(18),
      YS = MO(1105),
      WS = MO(1121),
      fS = MO(1109);

    function NS() {
      const {
        t: OO
      } = (0, aO.E)(), {
        clientEscMenuOptions: DO
      } = (0, zO.n)(["clientEscMenuOptions"]), MO = (0, fS.r)(YS.i), SO = (0, TO.useRef)({
        landscape: !1,
        portrait: !1
      });
      SO.current.landscape ||= (0, WS.e)(), SO.current.portrait ||= (0, WS.h)();
      const HO = function(OO, DO, MO) {
        return OO ? DO ? ["portrait", "landscape"] : ["portrait"] : MO ? ["landscape", "portrait"] : ["landscape"]
      }(MO, SO.current.landscape, SO.current.portrait);
      return (0, IM.jsx)(IM.Fragment, {
        children: HO.map((MO => {
          const TO = function(OO) {
              return "portrait" === OO ? "cameraFOVPortrait" : "cameraFOV"
            }(MO),
            SO = "portrait" === MO || HO.length > 1,
            IO = OO("portrait" === MO ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, IM.jsx)(TM.g, {
            name: SO ? `${OO("settingsMenu:fieldOfView")} (${IO})` : OO("settingsMenu:fieldOfView"),
            min: YS.f,
            max: YS.e,
            step: 1,
            initValue: DO[TO],
            onChange: OO => {
              zO.e.setClientEscMenuOptions("cameraFOVPortrait" === TO ? {
                cameraFOVPortrait: OO
              } : {
                cameraFOV: OO
              })
            }
          }, MO)
        }))
      })
    }
    var lS = MO(38855);
    var dS = MO(6925),
      qS = MO(38863);

    function hS() {
      var OO;
      const {
        t: DO
      } = (0, aO.E)(), {
        clientEscMenuOptions: MO
      } = (0, zO.n)(["clientEscMenuOptions"]), [SO, HO] = (0, TO.useState)(!1), [IO, uO] = (0, TO.useState)(!1), kO = () => {
        HO((0, qS.v)()), uO((0, dS.d)("pixelScale"))
      };
      (0, TO.useEffect)((() => (kO(), (0, qS.F)(kO))), []), (0, xO.f)("appManagerUpdated|clientEscMenuOptions", kO);
      const QO = MO.pixelSmoothing && (IO || SO) ? (0, IM.jsx)(rS, {
        on: !IO
      }) : null;
      return (0, IM.jsx)(TM.g, {
        name: DO("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (OO = MO.pixelScale) && void 0 !== OO ? OO : 1,
        onChange: OO => {
          const DO = OO !== zO.e.get("clientEscMenuOptions").pixelScale || (0, qS.r)();
          DO && (0, dS.h)("pixelScale"), zO.e.setClientEscMenuOptions({
            pixelScale: OO
          }), DO && (0, qS.g)()
        },
        circleInfoText: DO("settingsMenu:pixelScaleInfo"),
        note: SO ? DO("settingsMenu:pixelScaleLowered") : void 0,
        format: OO => `${OO}x`,
        labelAction: QO
      })
    }

    function rS(OO) {
      let {
        on: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)();
      return (0, IM.jsx)(nD.X, {
        ariaLabel: MO("settingsMenu:pixelScaleAutoLabel"),
        active: DO,
        pressed: DO,
        onClick: () => {
          DO ? (0, dS.h)("pixelScale") : ((0, dS.b)("pixelScale"), zO.e.setClientEscMenuOptions({
            pixelScale: (0, kO.getDeviceDefaultPixelScale)()
          })), (0, qS.g)()
        },
        children: MO("settingsMenu:pixelScaleAuto")
      })
    }
    var cS = MO(38877),
      JS = MO(38882),
      BS = MO(38891);

    function mS(OO) {
      var DO, SO, HO;
      let {
        minChunkAddDist: IO,
        getValue: QO,
        onChange: LO,
        setApplySettingsCallback: gO
      } = OO;
      const {
        t: EO
      } = (0, aO.E)(), {
        clientEscMenuOptions: PO
      } = (0, zO.n)(["clientEscMenuOptions", "showDistantNametags"]), [, wO] = (0, TO.useReducer)((OO => OO + 1), 0);
      (0, xO.f)("updatedChunkLoadDist", wO);
      const ZO = (0, TO.useRef)(PO.antiAliasing),
        KO = (0, TO.useRef)(PO.useWebGpu),
        [UO, AO] = (0, TO.useState)(null),
        [RO, jO] = (0, TO.useState)(!1),
        [eO, yO] = (0, TO.useState)((() => (0, yS.f)(kO.featureFlags.settings.canUseShaderPacks))),
        [WO] = (0, TO.useState)((() => zO.e.isWebGpuDefaultOff())),
        [fO] = (0, TO.useState)(RS.l),
        [NO] = (0, TO.useState)(jS.l),
        [lO] = (0, TO.useState)((() => !0 === sO.g.getItem(XO.Bc)));
      (0, TO.useEffect)((() => {
        let OO = !1;
        return (0, kO.hasUsableWebGpuAdapter)().then((async DO => {
          const MO = !DO && await (0, BS.e)();
          OO || (AO(DO || MO), jO(MO))
        })), (0, yS.m)(kO.featureFlags.settings.canUseShaderPacks) && (0, eS.f)().then((async DO => {
          const TO = null !== DO && await async function(OO) {
            const [{
              isShaderPackActive: DO
            }, {
              loadPageShaderPackCompiler: TO
            }] = await Promise.all([MO.e(204).then((() => MO(10096))), Promise.all([MO.e(110), MO.e(197)]).then((() => MO(10060)))]);
            return DO(OO, await TO())
          }(DO);
          OO || yO(TO)
        })), () => {
          OO = !0
        }
      }), []);
      const dO = (!(eO && !lO) || !RO) && UO,
        qO = function(OO, DO, MO, TO, SO, HO) {
          return HO ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : (0, lS.c)(MO, TO) && !0 === DO ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== DO ? "settingsMenu:newWebGpu" : SO ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: OO && !1 !== DO,
            disabled: !0 !== DO
          }
        }(PO.useWebGpu, dO, eO, WO, fO, NO),
        hO = (0, uO.i)("lightingOverride"),
        rO = !(0, pO.B)(hO);
      let cO = "settingsMenu:enableLighting";
      rO && (cO = hO ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const JO = OO => {
          var DO, MO;
          const TO = null !== (DO = OO.antiAliasing) && void 0 !== DO ? DO : PO.antiAliasing,
            SO = null !== (MO = OO.useWebGpu) && void 0 !== MO ? MO : PO.useWebGpu,
            HO = TO !== ZO.current || SO !== KO.current;
          gO(HO ? TM.k : null)
        },
        BO = (0, uO.i)("fogChunkDistanceOverride"),
        mO = (0, uO.i)("fogBlockDistanceOverride"),
        FO = !(0, pO.B)(BO) || !(0, pO.B)(mO),
        tO = FO ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [oO, vO] = (0, CO.e)(IO),
        [VO, bO] = (0, JS.e)(IO),
        GO = EO("settingsMenu:chunkLoadDistanceDeviceLimit"),
        nO = Math.min(null !== (DO = QO("chunkHorizAddDist")) && void 0 !== DO ? DO : IO[0], VO),
        [OD] = (0, TO.useState)((() => iO("chunkHorizAddDist"))),
        [DD] = (0, TO.useState)((() => iO("chunkVertAddDist"))),
        MD = !FO && function(OO, DO) {
          return !0 === OO.showFog && OO.fogChunkDistance > DO
        }(PO, nO);
      return (0, IM.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, IM.jsx)(TM.g, {
            name: EO("settingsMenu:horizontalChunkLoadDistance"),
            min: IO[0],
            max: oO,
            selectableMax: VO,
            cappedNote: GO,
            cappedNoteOnPush: !0,
            formatLabel: YO(VO, OD, IO),
            step: 1,
            initValue: nO,
            onChange: OO => {
              !0 === QO("showFog") && OO < QO("fogChunkDistance") && LO("fogChunkDistance", OO), LO("chunkHorizAddDist", OO, OD.toSave(OO, VO, IO)), iS.k.kL("updatedChunkLoadDist")
            },
            circleInfoText: EO("settingsMenu:chunkLoadDistanceInfo")
          }), (0, IM.jsx)(TM.g, {
            name: EO("settingsMenu:verticalChunkLoadDistance"),
            min: IO[1],
            max: vO,
            selectableMax: bO,
            cappedNote: GO,
            cappedNoteOnPush: !0,
            formatLabel: YO(bO, DD, IO),
            step: 1,
            initValue: Math.min(null !== (SO = QO("chunkVertAddDist")) && void 0 !== SO ? SO : IO[1], bO),
            onChange: OO => {
              LO("chunkVertAddDist", OO, DD.toSave(OO, bO, IO)), iS.k.kL("updatedChunkLoadDist")
            },
            circleInfoText: EO("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, IM.jsx)(TM.b, {
            label: EO(tO),
            checked: PO.showFog,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showFog: OO
              })
            },
            disabled: FO,
            className: MT()({
              SettingBoxWarning: MD
            })
          }), (0, IM.jsx)(TM.g, {
            name: EO("settingsMenu:fogChunkDistance"),
            min: IO[0],
            max: AS.g.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (HO = PO.fogChunkDistance) && void 0 !== HO ? HO : IO[0],
            onChange: OO => {
              zO.e.setClientEscMenuOptions({
                fogChunkDistance: OO
              }), iS.k.kL("fogChunkDistanceChanged", OO)
            },
            circleInfoText: EO("settingsMenu:fogChunkDistanceInfo"),
            disabled: FO || !1 === QO("showFog"),
            className: MT()({
              SettingBoxWarning: MD
            })
          }), MD && (0, IM.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: EO("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, IM.jsx)(NS, {}), (0, IM.jsx)(hS, {})]
        }), (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, IM.jsx)(TM.b, {
            label: EO("settingsMenu:chunkFadeIn"),
            checked: PO.chunkFadeIn,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                chunkFadeIn: OO
              })
            },
            circleInfoText: EO("settingsMenu:chunkFadeInInfo")
          }), SM.devTools.supports("chunkBorders") && (0, IM.jsx)(TM.b, {
            label: EO("settingsMenu:showChunkBorders"),
            checked: PO.showChunkBorders,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showChunkBorders: OO
              })
            },
            circleInfoText: EO("settingsMenu:showChunkBordersInfo")
          }), (0, IM.jsx)(TM.b, {
            label: EO(cO),
            checked: PO.enableLighting,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                enableLighting: OO
              })
            },
            disabled: rO
          }), (0, IM.jsx)(TM.b, {
            label: EO("settingsMenu:disableViewBobbing"),
            checked: PO.disableBobbing,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                disableBobbing: OO
              })
            },
            circleInfoText: EO("settingsMenu:disableViewBobbingInfo")
          }), (0, IM.jsx)(TM.b, {
            label: EO("settingsMenu:antiAliasing"),
            checked: PO.antiAliasing,
            onClick: OO => {
              JO({
                antiAliasing: OO
              }), (0, dS.h)("antiAliasing"), zO.e.setClientEscMenuOptions({
                antiAliasing: OO
              })
            },
            circleInfoText: EO("settingsMenu:antiAliasingInfo")
          }), (0, IM.jsx)(TM.b, {
            label: EO("settingsMenu:pixelSmoothing"),
            checked: PO.pixelSmoothing,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                pixelSmoothing: OO
              })
            },
            circleInfoText: EO("settingsMenu:pixelSmoothingInfo")
          }), (0, IM.jsx)(TM.b, {
            label: EO("settingsMenu:distantNametags"),
            checked: (0, cS.b)(),
            onClick: OO => {
              zO.e.set({
                showDistantNametags: OO
              })
            },
            circleInfoText: EO("settingsMenu:distantNametagsInfo")
          }), (0, IM.jsx)(TM.b, {
            label: EO(qO.translationKey),
            checked: qO.checked,
            onClick: OO => {
              JO({
                useWebGpu: OO
              }), zO.e.setWebGpuSettingByToggle(OO)
            },
            circleInfoText: EO("settingsMenu:newWebGpuInfo"),
            disabled: qO.disabled
          })]
        })]
      })
    }
    var FS = MO(12755),
      tS = MO(38897),
      oS = MO(12764),
      vS = MO(12861),
      VS = MO(38900);
    const bS = {
        color: 16777215,
        name: "white"
      },
      GS = {
        color: 0,
        name: "black"
      },
      nS = [bS, {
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
      }, GS],
      OH = [GS, bS];

    function DH(OO) {
      return `${OO} px`
    }

    function MH(OO) {
      return `${OO}%`
    }

    function TH(OO) {
      let {
        settings: DO,
        onChange: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)(), SO = (OO, TO) => {
        MO((0, VS.t)(DO, OO, TO))
      }, HO = function(OO, MO) {
        let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DH;
        const {
          min: HO,
          max: IO,
          step: uO
        } = VS.b[OO];
        return (0, IM.jsx)(TM.g, {
          name: MO,
          min: HO,
          max: IO,
          step: uO,
          initValue: DO[OO],
          format: TO,
          onChange: DO => {
            SO(OO, DO)
          }
        }, OO)
      }, IO = (OO, MO, HO) => (0, IM.jsx)(vS.e, {
        label: OO,
        value: (0, VS.g)(DO[MO]),
        swatches: HO.map((OO => {
          let {
            color: DO,
            name: MO
          } = OO;
          return {
            colour: (0, VS.g)(DO),
            label: TO(`crosshairSettings:color_${MO}`)
          }
        })),
        customLabel: TO("crosshairSettings:customColor"),
        onChange: OO => {
          const DO = (0, VS.o)(OO);
          null !== DO && SO(MO, DO)
        }
      }), uO = ["lines", "dot", "circle"].filter((OO => DO[OO])), kO = (OO, MO, TO) => (0, IM.jsx)(TM.b, {
        label: MO,
        checked: DO[OO],
        disabled: 1 === uO.length && uO[0] === OO,
        circleInfoText: TO,
        onClick: DO => {
          SO(OO, DO)
        }
      }, OO), QO = "shapes" === DO.style;
      return (0, IM.jsxs)(IM.Fragment, {
        children: [(0, IM.jsx)(TM.e, {
          label: TO("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: TO("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: TO("crosshairSettings:styleShapes")
          }],
          value: DO.style,
          onChange: OO => {
            SO("style", OO)
          }
        }), IO(TO("crosshairSettings:color"), "color", nS), HO("opacity", TO("crosshairSettings:opacity"), MH), !QO && HO("size", TO("crosshairSettings:size"), MH), QO && (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [kO("lines", TO("crosshairSettings:lines")), DO.lines && HO("lineLength", TO("crosshairSettings:lineLength")), DO.lines && HO("lineThickness", TO("crosshairSettings:lineThickness")), DO.lines && HO("gap", TO("crosshairSettings:gap")), DO.lines && kO("tStyle", TO("crosshairSettings:tStyle"))]
        }), QO && (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [kO("dot", TO("crosshairSettings:dot")), DO.dot && HO("dotSize", TO("crosshairSettings:dotSize"))]
        }), QO && (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [kO("circle", TO("crosshairSettings:circle")), DO.circle && HO("circleRadius", TO("crosshairSettings:circleRadius")), DO.circle && HO("circleThickness", TO("crosshairSettings:circleThickness"))]
        }), (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [HO("outline", TO("crosshairSettings:outline"), (OO => OO > 0 ? DH(OO) : TO("crosshairSettings:off"))), DO.outline > 0 && IO(TO("crosshairSettings:outlineColor"), "outlineColor", OH)]
        }), kO("growOnClick", TO("crosshairSettings:growOnClick")), QO && kO("forGuns", TO("crosshairSettings:forGuns"), TO("crosshairSettings:forGunsInfo"))]
      })
    }
    var SH = MO(1579),
      HH = MO(7348),
      IH = MO(7451),
      uH = MO(7483),
      kH = MO(7497);
    const aH = ["sky", "grass", "stone", "sand", "snow", "night"],
      QH = "4rem";

    function LH(OO) {
      return {
        backgroundImage: `url(${OO})`,
        backgroundSize: `${QH} ${QH}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function gH(OO) {
      return {
        ...(() => {
          switch (OO) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return LH(HH);
            case "stone":
              return LH(IH);
            case "sand":
              return LH(uH);
            case "snow":
              return LH(kH);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function zH(OO) {
      return Object.freeze({
        ...VS.c,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...OO
      })
    }
    const EH = [{
        id: "default",
        settings: VS.c
      }, {
        id: "cross",
        settings: zH({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: zH({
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
        settings: zH({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: zH({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: zH({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: zH({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: zH({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      PH = ["growOnClick", "forGuns"];
    var xH = MO(38906);

    function XH(OO) {
      let {
        label: DO,
        selected: MO,
        onClick: TO,
        className: SO,
        style: HO,
        children: IO
      } = OO;
      return (0, IM.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": MO,
        title: DO,
        "aria-label": DO,
        "data-pad-focusable": !0,
        className: MT()("CrosshairBackdropSwatch", SO, {
          Selected: MO
        }),
        style: HO,
        onClick: TO,
        children: IO
      })
    }

    function pH(OO) {
      let {
        backdrop: DO,
        onChange: MO,
        game: TO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)();
      return (0, IM.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": SO("crosshairSettings:background"),
        children: [TO && (0, IM.jsx)(XH, {
          label: SO("crosshairSettings:bg_game"),
          selected: TO.selected,
          onClick: TO.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, IM.jsx)(OM.b, {
            name: "cube"
          })
        }), aH.map((OO => (0, IM.jsx)(XH, {
          label: SO(`crosshairSettings:bg_${OO}`),
          selected: !(null !== TO && void 0 !== TO && TO.selected) && OO === DO,
          style: gH(OO),
          onClick: () => {
            MO(OO)
          }
        }, OO)))]
      })
    }

    function wH(OO) {
      let {
        settings: DO,
        touch: MO,
        backdrop: TO,
        onChange: SO
      } = OO;
      const {
        t: HO
      } = (0, aO.E)(), IO = function(OO) {
        var DO;
        return null !== (DO = EH.find((DO => (0, VS.s)(DO.settings, OO, PH)))) && void 0 !== DO ? DO : null
      }(DO);
      return (0, IM.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": HO("crosshairSettings:presets"),
        children: EH.map((OO => {
          const uO = (null === IO || void 0 === IO ? void 0 : IO.id) === OO.id;
          return (0, IM.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": uO,
            "data-pad-focusable": !0,
            className: MT()("CrosshairPreset", {
              Selected: uO
            }),
            onClick: () => {
              SO(function(OO, DO) {
                return {
                  ...DO.settings,
                  growOnClick: OO.growOnClick,
                  forGuns: OO.forGuns
                }
              }(DO, OO))
            },
            children: [(0, IM.jsx)("div", {
              className: "CrosshairPresetStage",
              style: gH(TO),
              children: (0, IM.jsx)(xH.e, {
                settings: OO.settings,
                touch: MO,
                inPreview: !0
              })
            }), (0, IM.jsx)("div", {
              className: "CrosshairPresetName",
              children: HO(`crosshairSettings:preset_${OO.id}`)
            })]
          }, OO.id)
        }))
      })
    }
    var CH = MO(2226);

    function ZH(OO, DO) {
      const [MO, SO] = (0, TO.useState)(!1), HO = () => {
        SO(!1)
      }, [IO, uO] = (0, TO.useState)(!1), kO = (0, TO.useRef)({
        growOnClick: OO.growOnClick,
        forGuns: OO.forGuns
      });
      (0, TO.useEffect)((() => {
        const DO = kO.current;
        kO.current = {
          growOnClick: OO.growOnClick,
          forGuns: OO.forGuns
        }, (OO.growOnClick && !DO.growOnClick || OO.forGuns && !DO.forGuns) && uO(!0)
      }), [OO.growOnClick, OO.forGuns]), (0, TO.useEffect)((() => {
        if (!IO) return;
        const OO = setTimeout((() => {
          uO(!1)
        }), 600);
        return () => {
          clearTimeout(OO)
        }
      }), [IO]);
      const aO = MO || IO;
      return {
        view: {
          pressed: aO,
          spread: aO && OO.forGuns && !OO.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: OO => {
            !OO.target.closest(DO) && (0, CH.d)(OO.currentTarget, OO.pointerId) && SO(!0)
          },
          onPointerUp: HO,
          onPointerCancel: HO,
          onLostPointerCapture: HO
        }
      }
    }

    function KH(OO) {
      let {
        settings: DO,
        touch: MO,
        backdrop: TO,
        className: SO,
        children: HO,
        label: IO
      } = OO;
      const uO = ZH(DO, ".CrosshairStageControls");
      return (0, IM.jsxs)(ST.b, {
        level: 2,
        className: MT()("CrosshairStage", SO),
        style: gH(TO),
        ...uO.handlers,
        children: [(0, IM.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": IO,
          children: (0, IM.jsx)(xH.e, {
            settings: DO,
            touch: MO,
            inPreview: !0,
            ...uO.view
          })
        }), HO]
      })
    }
    const UH = "crosshairFullScreen";

    function sH(OO) {
      let {
        settings: DO,
        touch: MO,
        backdrop: HO,
        onBackdrop: IO,
        inGame: uO,
        onChange: kO,
        onClose: QO
      } = OO;
      const {
        t: LO
      } = (0, aO.E)(), gO = (0, TO.useRef)(null);
      (0, SH.r)("popup", gO, QO),
      function(OO) {
        const DO = (0, TO.useRef)(OO);
        DO.current = OO, (0, TO.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [UH]: !0
          }, "");
          let OO = !1;
          const MO = () => {
            OO = !0, DO.current()
          };
          return window.addEventListener("popstate", MO), () => {
            var DO;
            window.removeEventListener("popstate", MO), !OO && null !== (DO = window.history.state) && void 0 !== DO && DO[UH] && window.history.back()
          }
        }), [])
      }(QO);
      const EO = (0, TO.useRef)(QO);
      EO.current = QO, (0, TO.useEffect)((() => {
        function OO(OO) {
          "Escape" === OO.key && (OO.stopPropagation(), EO.current())
        }
        return window.addEventListener("keydown", OO, !0), () => {
          window.removeEventListener("keydown", OO, !0)
        }
      }), []);
      const PO = ZH(DO, ".CrosshairFullScreenPanel"),
        [xO, XO] = (0, TO.useState)(!0),
        pO = xO && uO;
      (0, TO.useEffect)((() => {
        if (pO) return zO.e.set({
          crosshairGameView: !0
        }), () => {
          zO.e.set({
            crosshairGameView: !1
          })
        }
      }), [pO]);
      const [wO, CO] = (0, TO.useState)(!0);
      return (0, SO.createPortal)((0, IM.jsxs)("div", {
        ref: gO,
        className: "CrosshairFullScreen",
        style: pO ? void 0 : gH(HO),
        ...PO.handlers,
        children: [(0, IM.jsx)(xH.e, {
          settings: DO,
          touch: MO,
          inEditor: !0,
          ...PO.view
        }), (0, IM.jsxs)(ST.b, {
          level: 2,
          className: MT()("CrosshairFullScreenPanel", {
            Collapsed: !wO
          }),
          children: [(0, IM.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, IM.jsx)(pH, {
              backdrop: HO,
              onChange: OO => {
                XO(!1), IO(OO)
              },
              game: uO ? {
                selected: pO,
                onSelect: () => {
                  XO(!0)
                }
              } : void 0
            }), (0, IM.jsx)(nD.X, {
              className: "CrosshairPanelToggle",
              ariaLabel: LO(wO ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                CO(!wO)
              },
              children: (0, IM.jsx)(OM.b, {
                name: wO ? "caret-up" : "pen"
              })
            }), (0, IM.jsx)(nD.f, {
              className: "CrosshairFullScreenDone",
              onClick: QO,
              padDefaultFocus: !0,
              children: LO("crosshairSettings:done")
            })]
          }), wO && (0, IM.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, IM.jsx)(wH, {
              settings: DO,
              touch: MO,
              backdrop: HO,
              onChange: kO
            }), (0, IM.jsx)(TH, {
              settings: DO,
              onChange: kO
            })]
          })]
        })]
      }), document.body)
    }
    var AH = MO(5342),
      RH = MO(38917);

    function jH(OO) {
      let {
        settings: DO,
        onChange: MO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)(), HO = (0, RH.l)(DO), [IO, uO] = (0, AH.k)(), [kO, QO] = (0, TO.useState)(!1), LO = (0, TO.useRef)(null), [gO, zO] = (0, AH.k)(), [EO, PO] = (0, TO.useState)(!1);
      return (0, IM.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, IM.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, IM.jsxs)(nD.X, {
            className: MT()("CrosshairCopy", {
              ActiveSecondaryButton: IO
            }),
            onClick: () => {
              (0, AH.i)(HO, {
                useShareSheet: !1,
                onOutcome: OO => {
                  QO("failed" === OO), "copied" === OO && uO()
                }
              })
            },
            children: [(0, IM.jsx)(OM.b, {
              name: IO ? "check" : "copy"
            }), " ", SO(IO ? "general:copied" : "crosshairSettings:copy")]
          }), (0, IM.jsx)(MM.b, {
            className: "CrosshairPaste",
            domRef: LO,
            ariaLabel: SO("crosshairSettings:paste"),
            placeholderText: SO("crosshairSettings:paste"),
            onValueChange: OO => {
              const DO = (0, RH.i)(OO);
              PO(!DO && OO.trim().length >= RH.e), DO && (MO(DO), LO.current.value = "", zO())
            }
          })]
        }), kO && (0, IM.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: HO,
          "aria-label": SO("crosshairSettings:copy"),
          onFocus: OO => {
            OO.currentTarget.select()
          }
        }), (0, IM.jsxs)("div", {
          "aria-live": "polite",
          children: [EO && (0, IM.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: SO("crosshairSettings:pasteInvalid")
          }), gO && !EO && (0, IM.jsx)("div", {
            className: "CrosshairShareNote",
            children: SO("crosshairSettings:applied")
          })]
        })]
      })
    }
    var eH = MO(38926);
    let yH = "sky";

    function iH() {
      const {
        t: OO
      } = (0, aO.E)(), {
        isTouchScreen: DO,
        gameState: MO,
        clientEscMenuOptions: SO
      } = (0, zO.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), HO = (0, eH.i)(), [IO, uO] = (0, TO.useState)(yH), kO = OO => {
        yH = OO, uO(OO)
      }, [QO, LO] = (0, TO.useState)(!1);
      return (0, IM.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, IM.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, IM.jsx)(KH, {
            className: "CrosshairPreviewStage",
            settings: HO,
            touch: DO,
            backdrop: IO,
            label: OO("crosshairSettings:preview"),
            children: (0, IM.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, IM.jsx)(pH, {
                backdrop: IO,
                onChange: kO
              }), (0, IM.jsxs)(nD.X, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  LO(!0)
                },
                children: [(0, IM.jsx)(OM.b, {
                  name: "expand"
                }), " ", OO("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, IM.jsx)("div", {
          className: "SettingBox",
          children: (0, IM.jsx)(wH, {
            settings: HO,
            touch: DO,
            backdrop: IO,
            onChange: eH.d
          })
        }), (0, IM.jsx)(jH, {
          settings: HO,
          onChange: eH.d
        }), DO && (0, IM.jsx)(oS.e, {
          note: (0, tS.g)(DO, SO.touchActionButtons) ? OO("crosshairSettings:touchNote") : void 0
        }), (0, IM.jsx)(TH, {
          settings: HO,
          onChange: eH.d
        }), QO && (0, IM.jsx)(sH, {
          settings: HO,
          touch: DO,
          backdrop: IO,
          onBackdrop: kO,
          inGame: "inGame" === MO,
          onChange: eH.d,
          onClose: () => {
            LO(!1)
          }
        })]
      })
    }
    var YH = MO(12757),
      WH = MO(7931),
      fH = MO(38931),
      NH = MO(6610),
      lH = MO(2564),
      dH = MO(38938),
      qH = MO(12899),
      hH = MO(1064);
    const rH = (0, TO.memo)((function() {
      const {
        clientEscMenuOptions: OO
      } = (0, zO.n)(["clientEscMenuOptions"]), {
        recording: DO,
        clipping: MO,
        hasClipBuffer: SO
      } = (0, VT.i)("replayRecorder"), HO = (0, VT.e)("connectedGame", (OO => OO.replay)), IO = (0, NH.k)(), kO = !1 === (0, uO.i)("canRecordReplays"), aO = !(0, dH.h)();
      (0, TO.useEffect)((() => {
        QO.gameBridge.send("setRecorderPrefs", {
          clipping: OO.enableClipping,
          clipSeconds: OO.clipDurationSeconds
        })
      }), [OO.enableClipping, OO.clipDurationSeconds]);
      const LO = IO || HO,
        gO = !LO && !kO && !aO,
        PO = DO || gO,
        xO = gO,
        XO = xO && MO && !DO;

      function pO() {
        PO && QO.gameBridge.send("toggleRecording", null)
      }
      return (0, IM.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, IM.jsxs)("div", {
          className: "SettingBox",
          children: [(0, IM.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: DO ? (0, IM.jsxs)(IM.Fragment, {
              children: [(0, IM.jsxs)(nD.R, {
                className: "ReplayViewerCategoryButton",
                onClick: pO,
                disabled: !PO,
                children: [(0, IM.jsx)("span", {
                  children: "Stop Recording"
                }), (0, IM.jsx)(lH.c, {
                  noaAction: "recordGame"
                })]
              }), (0, IM.jsx)(fH.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, IM.jsxs)(nD.f, {
              className: "ReplayViewerCategoryButton",
              onClick: pO,
              disabled: !PO,
              children: [(0, IM.jsx)("span", {
                children: "Start Recording"
              }), (0, IM.jsx)(lH.c, {
                noaAction: "recordGame"
              })]
            })
          }), aO && (0, IM.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: qH.e.appCantSave.text
          }), kO && !aO && (0, IM.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), LO && !DO && !aO && (0, IM.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, IM.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, IM.jsx)(TM.b, {
            label: "Enable clipping",
            checked: OO.enableClipping,
            disabled: !xO,
            onClick: function(OO) {
              xO && zO.e.setClientEscMenuOptions({
                enableClipping: OO
              })
            },
            className: MT()({
              SettingBoxDisabled: !xO
            })
          }), (0, IM.jsx)(TM.g, {
            name: "Clip duration (seconds)",
            min: hH.l,
            max: hH.j,
            step: hH.b,
            initValue: OO.clipDurationSeconds,
            onChange: function(OO) {
              zO.e.setClientEscMenuOptions({
                clipDurationSeconds: OO
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !xO || !OO.enableClipping
          })]
        }), (0, IM.jsxs)("div", {
          className: "SettingBox",
          children: [(0, IM.jsxs)(nD.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              XO && QO.gameBridge.send("saveClip", null)
            },
            disabled: !XO,
            children: [(0, IM.jsx)("span", {
              children: "Record clip"
            }), (0, IM.jsx)(lH.c, {
              noaAction: "recordClip"
            })]
          }), OO.enableClipping && !SO && xO && !DO && (0, IM.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), DO && (0, IM.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, IM.jsxs)("div", {
          className: "SettingBox",
          children: [(0, IM.jsxs)(nD.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, NH.j)(!0), EO.i.close()
            },
            disabled: IO,
            children: [(0, IM.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, IM.jsx)(lH.c, {
              noaAction: "replayViewerOpen"
            })]
          }), IO && (0, IM.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, IM.jsxs)("div", {
          className: "SettingBox",
          children: [(0, IM.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, IM.jsx)("iframe", {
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
    var cH = MO(4987);
    const JH = {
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
    let BH = JH,
      mH = null,
      FH = 0;

    function tH() {
      var OO;
      const DO = ID.userContextManager.peekCurrentUserContextOwner();
      return null === DO ? null : null !== (OO = DO.signedInAccountId()) && void 0 !== OO ? OO : "guest"
    }

    function oH(OO, DO) {
      return OO.kind === DO.kind && OO.categories.bug === DO.categories.bug && OO.categories.feedback === DO.categories.feedback && OO.severities.bug === DO.severities.bug && OO.severities.feedback === DO.severities.feedback && OO.text === DO.text && OO.game === DO.game
    }

    function vH() {
      const OO = tH();
      return null !== OO && null !== mH && OO !== mH && bH(), {
        opened: BH,
        owner: null !== OO && void 0 !== OO ? OO : mH,
        confirmedSends: FH
      }
    }

    function VH(OO, DO) {
      BH = function(OO) {
        let {
          categories: DO,
          text: MO,
          game: TO
        } = OO;
        return null === DO.bug && null === DO.feedback && "" === MO && "" === TO
      }(OO) ? JH : OO, mH = null !== DO && void 0 !== DO ? DO : tH()
    }

    function bH() {
      BH = JH, mH = null
    }
    const GH = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      nH = {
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
      OI = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      DI = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      MI = {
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
      TI = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      SI = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      HI = 1048576;

    function II(OO) {
      return OO.contentTypes.some((OO => OO.startsWith("video/")))
    }

    function uI(OO) {
      return {
        min: String(OO.minTextLength),
        max: String(OO.maxFiles),
        size: String(Math.floor(OO.maxFileBytes / HI))
      }
    }
    const kI = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function aI(OO, DO) {
      return "attachmentTypeNotAllowed" !== OO || II(DO) ? kI[OO] : "feedback:fileTypeImages"
    }
    var QI = MO(6020);
    const LI = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function gI(OO) {
      var DO;
      const MO = null === (DO = /\.([a-z0-9]+)$/i.exec(OO.name)) || void 0 === DO ? void 0 : DO[1].toLowerCase(),
        TO = "" === OO.type && void 0 !== MO ? LI[MO] : void 0;
      return void 0 === TO ? OO : new File([OO], OO.name, {
        type: TO,
        lastModified: OO.lastModified
      })
    }

    function zI(OO, DO) {
      return OO.contentTypes.some((OO => OO === DO))
    }

    function EI(OO) {
      let {
        files: DO,
        onChange: MO,
        limits: SO,
        disabled: HO
      } = OO;
      const {
        t: IO
      } = (0, aO.E)(), uO = (0, TO.useRef)(null), [kO, QO] = (0, TO.useState)(null), LO = uI(SO);
      return (0, IM.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, IM.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, IM.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [II(SO) && IO("feedback:attachHintClips", LO), !II(SO) && IO("feedback:attachHintImages", LO)]
          }), (0, IM.jsx)("input", {
            ref: uO,
            type: "file",
            accept: SO.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: OO => {
              var TO;
              const HO = Array.from(null !== (TO = OO.target.files) && void 0 !== TO ? TO : []);
              OO.target.value = "";
              const IO = function(OO, DO, MO) {
                const TO = [...OO];
                let SO = null;
                for (const HO of DO.map(gI)) {
                  let OO = null;
                  zI(MO, HO.type) ? 0 === HO.size ? OO = "invalid" : HO.size > MO.maxFileBytes ? OO = "attachmentTooLarge" : TO.length >= MO.maxFiles && (OO = "tooManyAttachments") : OO = "attachmentTypeNotAllowed", null === OO ? TO.push(HO) : SO ??= OO
                }
                return {
                  files: TO,
                  refusal: SO
                }
              }(DO, HO, SO);
              QO(IO.refusal), MO(IO.files)
            }
          }), (0, IM.jsx)(nD.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: HO || DO.length >= SO.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, QI.e)(uO.current)
            },
            children: IO("feedback:attach")
          })]
        }), DO.length > 0 && (0, IM.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: DO.map(((OO, TO) => {
            return (0, IM.jsxs)(ST.b, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, IM.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: OO.name
              }), (0, IM.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (SO = OO.size, SO >= HI ? `${(SO/HI).toFixed(1)} MB` : `${Math.max(1,Math.round(SO/1024))} KB`)
              }), (0, IM.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": IO("feedback:removeFile", {
                  name: OO.name
                }),
                onClick: () => {
                  QO(null), MO(DO.filter(((OO, DO) => DO !== TO)))
                },
                children: (0, IM.jsx)(OM.b, {
                  name: "xmark"
                })
              })]
            }, `${TO}:${OO.name}`);
            var SO
          }))
        }), null !== kO && (0, IM.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: IO(aI(kO, SO), LO)
        })]
      })
    }

    function PI(OO, DO, MO) {
      return OO.attachmentsRefused && DO > 0 ? "feedback:sentWithoutAttachments" : OO.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : SI[MO]
    }

    function xI(OO) {
      let {
        onSent: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), {
        gameState: SO
      } = (0, zO.n)(["gameState"]), HO = BD(), [IO] = (0, TO.useState)(vH), {
        opened: uO
      } = IO, [QO, LO] = (0, TO.useState)(uO.kind), [gO, PO] = (0, TO.useState)(uO.categories), [xO, pO] = (0, TO.useState)(uO.severities), [wO, CO] = (0, TO.useState)(uO.text), [ZO, KO] = (0, TO.useState)(uO.game), [UO, sO] = (0, TO.useState)([]), [AO, RO] = (0, TO.useState)(!1), [jO, eO] = (0, TO.useState)(null), [yO, iO] = (0, TO.useState)(0), YO = (0, TO.useRef)(!0), WO = (0, TO.useRef)(!1), fO = (0, TO.useRef)(uO);
      fO.current = {
        kind: QO,
        categories: gO,
        severities: xO,
        text: wO,
        game: ZO
      }, (0, TO.useEffect)((() => () => {
        YO.current = !1, WO.current || function(OO, DO) {
          DO.confirmedSends !== FH && oH(OO, DO.opened) || VH(OO, DO.owner)
        }(fO.current, IO)
      }), [IO]);
      const NO = "bug" === QO,
        lO = gO[QO],
        dO = xO[QO],
        qO = wO.trim(),
        hO = qO.length >= HO.minTextLength,
        rO = null !== lO && hO && !AO,
        cO = "inGame" !== SO,
        JO = !(0, kO.isMobileApp)(),
        BO = uI(HO),
        mO = async () => {
          if (null === lO || !rO) return;
          RO(!0), eO(null);
          const OO = ZO.trim(),
            MO = {
              kind: QO,
              category: lO,
              ...null === dO ? {} : {
                severity: dO
              },
              text: qO,
              files: UO,
              ...cO && "" !== OO ? {
                game: OO
              } : {}
            },
            TO = fO.current;
          let SO;
          WO.current = !0, VH(TO, IO.owner);
          try {
            SO = await vD(MO)
          } catch (kO) {
            console.warn("The feedback form's report threw", kO), SO = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === SO.ok) return FH++, oH(BH, TO) && bH(), xS.g.showMessage({
            translationKey: PI(SO, UO.length, QO)
          }), void DO();
          if (!YO.current) {
            const OO = "disabled" === SO.reason ? "feedback:disabled" : function(OO) {
              const DO = tH();
              return oH(BH, OO) && (null === DO || null === mH || DO === mH)
            }(TO) ? "feedback:failedKept" : "feedback:failed";
            return void xS.g.showMessage({
              translationKey: OO
            })
          }
          const uO = function(OO, DO) {
            switch (OO.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return aI(OO.refusal, DO);
              default:
                return "feedback:failed"
            }
          }(SO, HO);
          WO.current = !1, RO(!1), eO(uO)
        }, FO = NO ? oO.map((OO => ({
          value: OO,
          label: MO(nH[OO])
        }))) : vO.map((OO => ({
          value: OO,
          label: MO(OI[OO])
        })));
      return (0, IM.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, IM.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: AO,
          children: (0, IM.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, IM.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, IM.jsx)(cH.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: MO("feedback:title"),
                options: tO.map((OO => ({
                  value: OO,
                  label: MO(GH[OO])
                }))),
                value: QO,
                onChange: LO
              })
            }), (0, IM.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, IM.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: MO("feedback:type")
              }), (0, IM.jsx)(oT.d, {
                options: FO,
                value: null !== lO && void 0 !== lO ? lO : "",
                placeholder: MO("feedback:chooseType"),
                disabled: AO,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: OO => {
                  if (NO && "social" === OO.value) return iO(yO + 1), void
                  function(OO) {
                    "inGame" === OO ? (EO.i.openPage(XO.s.LOBBY_LEADERBOARD), xS.g.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : kO.featureFlags.useSocialFeatures ? (EO.i.openPage(XO.s.SOCIAL), xS.g.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : xS.g.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(SO);
                  PO(NO ? {
                    ...gO,
                    bug: OO.value
                  } : {
                    ...gO,
                    feedback: OO.value
                  })
                }
              }, `${QO}-${yO}`)]
            }), (0, IM.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, IM.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: MO(DI[QO])
              }), (0, IM.jsx)(cH.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: MO(DI[QO]),
                options: bO.map((OO => ({
                  value: OO,
                  label: MO(MI[QO][OO])
                }))),
                value: dO,
                onChange: OO => {
                  pO({
                    ...xO,
                    [QO]: OO
                  })
                }
              })]
            }), cO && (0, IM.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, IM.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: MO("general:game")
              }), (0, IM.jsx)(MM.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: uO.game,
                placeholderText: MO("feedback:gamePlaceholder"),
                ariaLabel: MO("feedback:gamePlaceholder"),
                onValueChange: KO
              })]
            }), (0, IM.jsx)(MM.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: HO.maxTextLength,
              defaultValue: uO.text,
              placeholderText: MO(TI[QO]),
              ariaLabel: MO(TI[QO]),
              onValueChange: CO
            }), (0, IM.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, IM.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!hO && MO("feedback:tooShort", BO), hO && null === lO && MO("feedback:chooseTypeToSend")]
              }), (0, IM.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${wO.length} / ${HO.maxTextLength}`
              })]
            }), JO && (0, IM.jsx)(EI, {
              files: UO,
              onChange: sO,
              limits: HO,
              disabled: AO
            }), NO && (0, IM.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: MO("feedback:playerReportNote")
            })]
          })
        }), null !== jO && (0, IM.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: MO(jO, BO)
        }), (0, IM.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, IM.jsx)(nD.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              mO()
            },
            disabled: !rO,
            loading: AO,
            children: MO("feedback:send")
          })
        })]
      })
    }

    function XI() {
      const [OO, DO] = (0, TO.useState)(0);
      return (0, TO.useEffect)((() => {
        ! function() {
          try {
            eD = jD()
          } catch (OO) {
            eD = null, console.warn("The player report's viewport wasn't read", OO)
          }
        }()
      }), []), (0, IM.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, IM.jsx)(xI, {
          onSent: () => {
            DO((OO => OO + 1))
          }
        }, OO)
      })
    }
    var pI = MO(4125),
      wI = MO(4116);

    function CI() {
      EO.i.close()
    }

    function ZI() {
      const [OO, DO] = (0, TO.useState)([]);
      return (0, TO.useEffect)((() => {
        let OO = !1;
        return (0, pI.d)().then((MO => {
          OO || DO(MO)
        })).catch((OO => {
          console.warn("Failed to load the update logs", OO)
        })), () => {
          OO = !0
        }
      }), []), (0, IM.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, IM.jsx)("div", {
          className: "UpdateLogsContainer",
          children: OO.map(((OO, DO) => (0, IM.jsx)(wI.c, {
            updateLog: OO,
            index: DO,
            close: CI
          }, DO)))
        })
      })
    }

    function KI() {
      return Promise.all([MO.e(110), MO.e(196), MO.e(197), MO.e(142)]).then((() => MO(44709))).then((OO => ({
        default: OO.ShaderPackCategory
      })), (OO => (console.error("Failed to load the shader pack settings", OO), {
        default: UI
      })))
    }

    function UI() {
      const {
        t: OO
      } = (0, aO.E)();
      return (0, IM.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: OO("shaderPack:tabLoadFailed")
      })
    }
    const sI = (0, TO.lazy)((() => MO.e(359).then((() => MO(44698))).then((OO => ({
        default: OO.BloxdInformation
      }))))),
      AI = (0, TO.lazy)(KI);

    function RI() {
      const OO = new Date,
        DO = 6 * (OO.getMonth() + OO.getDate()) % XO.K.length;
      return [...XO.K, ...XO.K].slice(DO, DO + 6)
    }

    function jI() {
      const {
        t: OO
      } = (0, aO.E)(), [DO] = (0, TO.useState)(RI);
      return (0, IM.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, IM.jsxs)("div", {
          className: "SettingBox",
          children: [(0, IM.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: OO("settingsMenu:unblockedDomainsDescription")
          }), (0, IM.jsx)("div", {
            className: "AlternativeDomainsList",
            children: DO.map((OO => (0, IM.jsxs)(nD.f, {
              onClick: () => {
                window.open(`https://${OO}`)
              },
              children: [(0, IM.jsx)(OM.b, {
                name: "arrow-up-right-from-square"
              }), " ", OO]
            }, OO)))
          })]
        })
      })
    }
    const eI = (0, TO.memo)((function(OO) {
      let {
        tab: DO,
        inGame: MO,
        minChunkAddDist: SO,
        setApplySettingsCallback: HO
      } = OO;
      switch (DO) {
        case "account":
          return (0, IM.jsx)(FT, {
            inGame: MO
          });
        case "general":
          return (0, IM.jsx)(IS, {
            inGame: MO
          });
        case "audio":
          return (0, IM.jsx)(kS, {});
        case "notifications":
          return (0, IM.jsx)(sS, {});
        case "graphics":
          return (0, IM.jsx)(mS, {
            minChunkAddDist: SO,
            getValue: eO,
            onChange: WO,
            setApplySettingsCallback: HO
          });
        case "texturePack":
          return (0, IM.jsx)(WH.e, {});
        case "Xg":
          return (0, IM.jsx)(TO.Suspense, {
            fallback: (0, IM.jsx)(DM.c, {}),
            children: (0, IM.jsx)(AI, {
              setApplySettingsCallback: HO
            })
          });
        case "controls":
          return (0, IM.jsx)(FS.d, {});
        case "crosshair":
          return (0, IM.jsx)(iH, {});
        case "controller":
          return (0, IM.jsx)(YH.b, {});
        case "updateLog":
          return (0, IM.jsx)(ZI, {});
        case "information":
          return (0, IM.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, IM.jsx)("div", {
              className: "SettingBox",
              children: (0, IM.jsx)(TO.Suspense, {
                fallback: null,
                children: (0, IM.jsx)(sI, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, IM.jsx)(jI, {});
        case "replayViewer":
          return (0, IM.jsx)(rH, {});
        case "developerTools":
          return (0, IM.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, IM.jsx)(uM, {
              setApplySettingsCallback: HO
            })
          });
        case "feedback":
          return (0, IM.jsx)(XI, {})
      }
    }));

    function yI(OO) {
      return OO ? "general" : "account"
    }
    const iI = new Map,
      YI = [2, 2],
      WI = (0, TO.memo)((function(OO) {
        let {
          show: DO
        } = OO;
        const {
          gameState: MO,
          openSettingsCategory: SO
        } = (0, zO.n)(["gameState", "openSettingsCategory"]), {
          userContext: sO
        } = (0, HO.d)(), {
          t: AO
        } = (0, aO.E)(), RO = VD(), jO = (0, TO.useContext)(bD.f).tabs, [yO, iO] = (0, TO.useState)(null), YO = (0, TO.useRef)(null), fO = (0, uO.i)("minChunkAddDist"), lO = "inGame" === MO, [qO, hO] = (0, TO.useState)({
          tab: yI(lO),
          seq: 0
        }), rO = (0, TO.useRef)(0), [JO, BO] = (0, TO.useState)(null), tO = (0, TO.useRef)(JO);
        tO.current = JO;
        const [oO, vO] = (0, TO.useState)(!1), VO = (0, TO.useRef)(null), bO = (0, xO.g)(gO.f, (0, gO.c)()), GO = (OO, DO, MO) => {
          switch (OO) {
            case "replayViewer":
              return lO;
            case "developerTools":
              return (0, IO.e)(sO);
            case "texturePack":
              return kO.featureFlags.settings.canChangeTexturePack;
            case "Xg":
              return kO.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return kO.featureFlags.useSocialFeatures || null !== sO.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== wO.siteUsed;
            case "controller":
              return kO.featureFlags.useControllerSupport && (bO || "controller" === DO);
            case "feedback":
              return MO;
            default:
              return !0
          }
        }, nO = qO.tab, OD = Object.keys(KO.e).filter((OO => GO(OO, nO, RO || oO))), DD = OD.includes(nO) ? nO : yI(lO), [MD, TD] = (0, TO.useState)(!1);
        if (MD !== DO && (TD(DO), rO.current++, DO)) {
          const OO = zO.e.get("openSettingsCategory");
          VO.current = OO, vO(RO);
          const DO = (0, UO.m)() ? iI.get(lO) : void 0,
            MO = null !== OO && void 0 !== OO ? OO : DO;
          hO({
            tab: void 0 !== MO && GO(MO, MO, RO) ? MO : yI(lO),
            seq: qO.seq + 1
          }), BO(null)
        }(0, xO.f)("toggleFullCoordinateOverlay", (() => {
          const OO = eO("showCoordinates") && eO("showChunkCoordinates") && eO("showFPS");
          WO("showCoordinates", !OO), WO("showChunkCoordinates", !OO), WO("showFPS", !OO)
        }));
        const SD = null !== yO && void 0 !== yO ? yO : jO;
        (0, TO.useEffect)((() => {
          if (DO && null !== SD) return function(OO) {
            if (dO) return () => {};
            let DO = null,
              MO = null;
            const TO = () => {
                var OO;
                null !== MO && (clearTimeout(MO), MO = null), null === (OO = DO) || void 0 === OO || OO.disconnect(), DO = null
              },
              SO = () => {
                const DO = cO(OO);
                null !== DO && (dO = !0, TO(), (0, NO.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: FO(window.location.hostname, mO(DO))
                }))
              };
            return MO = setTimeout((() => {
              MO = null, SO(), dO || (DO = new MutationObserver(SO), DO.observe(OO, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), TO
          }(SD)
        }), [DO, SD]), (0, TO.useLayoutEffect)((() => {
          null !== YO.current && (YO.current.scrollTop = 0)
        }), [qO.seq]), (0, TO.useEffect)((() => {
          if ((0, pO.B)(fO)) return;
          const [OO, DO] = (0, LO.e)(), [MO, TO] = (0, CO.e)(fO), SO = (0, ZO.e)(fO[0], OO, MO), HO = (0, ZO.e)(fO[1], DO, TO);
          QO.gameBridge.send("setChunkAddDistance", {
            horizontal: SO,
            vertical: HO
          })
        }), [fO]);
        const HD = (0, TO.useCallback)((OO => {
            BO((() => OO))
          }), []),
          ID = (0, TO.useRef)(!1),
          uD = (0, TO.useCallback)((async () => {
            const OO = tO.current;
            if (null !== OO) {
              tO.current = null, BO(null), ID.current = !0;
              try {
                await OO()
              } finally {
                ID.current = !1
              }
            }
          }), []),
          kD = (0, TO.useCallback)((async OO => {
            iI.set(lO, OO);
            const DO = ++rO.current;
            OO !== DD && await uD(), DO === rO.current && hO((DO => ({
              tab: OO,
              seq: DO.seq + 1
            })))
          }), [lO, DD, uD]);
        return (0, TO.useEffect)((() => {
          if (null !== SO) {
            if (zO.e.set({
                openSettingsCategory: null
              }), VO.current === SO) return VO.current = null, void iI.set(lO, SO);
            kD(SO)
          }
        }), [SO, lO, kD]), (0, TO.useEffect)((() => {
          if (!DO) return;
          const OO = EO.i.registerStepBack((() => !!ID.current || null !== tO.current && (uD().then((() => {
            (0, PO.q)(EO.i.stack()) === XO.s.SETTINGS && EO.i.back()
          })), !0)));
          return () => {
            OO(), uD()
          }
        }), [DO, uD]), DO ? (0, IM.jsx)(GD.d, {
          tabs: OD.map((OO => ({
            value: OO,
            icon: KO.e[OO].icon,
            label: AO(KO.e[OO].displayName)
          }))),
          value: DD,
          ariaLabel: AO("general:settings"),
          swipeable: !0,
          tabsRef: iO,
          tallTabs: !0,
          onChange: OO => {
            kD(OO)
          },
          children: (0, IM.jsx)("div", {
            ref: YO,
            className: "SettingsMenu",
            children: (0, IM.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, IM.jsx)(eI, {
                tab: DD,
                inGame: lO,
                minChunkAddDist: null !== fO && void 0 !== fO ? fO : YI,
                setApplySettingsCallback: HD
              }, DD), null !== JO && (0, IM.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, IM.jsx)(nD.f, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    uD()
                  },
                  children: AO("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var fI = MO(4803);

    function NI() {
      const {
        userContext: OO
      } = (0, HO.d)(), [DO] = (0, TO.useState)(fI.h);
      return (0, IM.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, IM.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, IM.jsx)("div", {
          className: MT()("CharacterCustomisationLoadingFigure", {
            CharacterCustomisationLoadingJsCanvas: DO
          }),
          children: (0, IM.jsx)(fI.c, {
            outfit: OO.getPlayerCosmetics()
          })
        })]
      })
    }
    var lI = MO(4828),
      dI = MO(3260),
      qI = MO(5257);
    const hI = (0, TO.lazy)((() => (0, lI.b)((OO => OO.loadCharacterCustomisationUI()), (OO => OO.CharacterCustomisationUI)))),
      rI = "openCustomisationTab";

    function cI() {
      const {
        t: OO
      } = (0, aO.E)(), {
        userContext: DO
      } = (0, HO.d)(), MO = (0, GD.h)(), {
        pageTabs: SO
      } = (0, TO.useContext)(bD.f), IO = (0, IM.jsxs)(zM.LinkPreserveSearch, {
        className: "CharCustomisationViewProfile",
        to: (0, EM.l)({
          name: DO.getPlayerName()
        }),
        onClick: () => {
          EO.i.close()
        },
        children: [(0, IM.jsx)(OM.b, {
          name: "arrow-up-right-from-square"
        }), " ", OO("profileCard:viewProfile")]
      });
      return "sideways" !== MO || SO ? IO : (0, IM.jsx)(bD.e, {
        children: IO
      })
    }

    function JI(OO) {
      var DO, MO, SO;
      let {
        show: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)(), {
        userContext: kO
      } = (0, HO.d)(), QO = (0, mM.usePurchasesAllowed)(), LO = (0, TO.useRef)(null);
      var gO, zO;
      kO !== ID.NULL_USER_CONTEXT && (null === (DO = LO.current) || void 0 === DO ? void 0 : DO.whamm) !== kO.whamm && (LO.current = {
        whamm: kO.whamm,
        mountKey: (null !== (gO = null === (zO = LO.current) || void 0 === zO ? void 0 : zO.mountKey) && void 0 !== gO ? gO : -1) + 1
      });
      const [EO, PO] = (0, TO.useState)("characters"), [pO, wO] = (0, TO.useState)({
        tab: "characters",
        seq: 0
      }), CO = OO => {
        wO((DO => ({
          tab: OO,
          seq: DO.seq + 1
        })))
      };
      (0, xO.f)(rI, CO);
      const ZO = null !== (0, qI.i)(),
        KO = kO.getOwnedCosmeticPacks(),
        UO = XO.mc.filter((OO => "pet" === OO || "aura" === OO || "hands" === OO || "walk" === OO ? ZO || (0, dI.m)(OO).some((DO => DO !== `${OO}_none` && (0, dI.y)(OO, DO, KO))) : "cape" !== OO && "nameColour" !== OO || ((0, CM.b)(kO.getPlayerRanks()) || QO || "cape" === OO && (0, dI.m)(OO).some((DO => !(0, dI.q)(OO, DO) && (0, dI.y)(OO, DO, KO)))))).join(),
        sO = (0, TO.useMemo)((() => UO.split(",")), [UO]);
      return IO ? (0, IM.jsx)(GD.d, {
        tabs: sO.map((OO => ({
          value: OO,
          icon: XO.S[OO],
          label: uO(XO.V[OO])
        }))),
        value: EO,
        ariaLabel: uO("general:customize"),
        reselectable: !0,
        onChange: CO,
        children: (0, IM.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, IM.jsxs)("div", {
            className: "CharCustomisationMain",
            children: [(0, MS.j)() && (0, IM.jsx)(cI, {}), (0, IM.jsx)(TO.Suspense, {
              fallback: (0, IM.jsx)(NI, {}),
              children: (0, IM.jsx)(hI, {
                sections: sO,
                jump: pO,
                onSectionShown: PO
              }, null !== (MO = null === (SO = LO.current) || void 0 === SO ? void 0 : SO.mountKey) && void 0 !== MO ? MO : 0)
            })]
          })
        })
      }) : null
    }
    var BI = MO(38945),
      mI = MO(6974),
      FI = MO(6345),
      tI = MO(6457),
      oI = MO(12615),
      vI = MO(38948),
      VI = MO(38958),
      bI = MO(2743),
      GI = MO(7848);

    function nI(OO) {
      let {
        item: DO,
        size: MO
      } = OO;
      const {
        image: TO,
        schematicId: SO,
        imageColour: HO
      } = DO;
      if (SO) return (0, IM.jsx)("div", {
        className: "ShopSchematic",
        style: MO && {
          width: `${MO.width}rem`,
          height: `${MO.height}rem`
        },
        children: (0, IM.jsx)(GI.e, {
          game: {
            schematicId: SO
          }
        })
      });
      var IO, uO, kO;
      if ((0, bI.i)(TO)) return MO ? (0, IM.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${MO.width}rem`,
          height: "0",
          minHeight: `${MO.height}rem`
        },
        children: (0, IM.jsx)(bI.e, {
          itemName: TO,
          amount: null !== (IO = DO.amount) && void 0 !== IO ? IO : 0,
          amountFontSize: MO.height / 4 + "rem",
          enchantmentTier: null === (uO = DO.enchant) || void 0 === uO ? void 0 : uO.tier
        })
      }) : (0, IM.jsx)(bI.e, {
        itemName: TO,
        amount: 0,
        enchantmentTier: null === (kO = DO.enchant) || void 0 === kO ? void 0 : kO.tier
      });
      const aO = TO.slice(-4);
      return ".jpg" === aO || ".png" === aO ? (0, IM.jsx)(Ou, {
        image: TO,
        width: null === MO || void 0 === MO ? void 0 : MO.width
      }) : (0, IM.jsx)(OM.b, {
        name: TO,
        className: "SelectedItemImage",
        style: {
          color: HO
        }
      })
    }

    function Ou(OO) {
      let {
        image: DO,
        width: MO
      } = OO;
      const {
        gameNameWithVariation: TO
      } = (0, VT.i)("connectedGame"), SO = DO.endsWith(".jpg");
      return (0, IM.jsx)("img", {
        className: MT()({
          ShopPixelImage: !SO
        }),
        style: void 0 === MO ? void 0 : {
          width: `${SO?1.6*MO:MO}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,wM.Xb)(TO)}/${DO}`,
        alt: DO,
        draggable: !1
      })
    }
    var Du = MO(2828),
      Mu = MO(38755),
      Tu = MO(2558),
      Su = MO(38970),
      Hu = MO(1548),
      Iu = MO(2222),
      uu = MO(12736),
      ku = MO(4248),
      au = MO(4256),
      Qu = MO(38976);
    const Lu = [{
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

    function gu(OO) {
      for (const {
          threshold: DO,
          suffix: MO
        }
        of Lu)
        if (OO >= DO) {
          const TO = OO / DO;
          return TO >= 100 ? `${Math.floor(TO)}${MO}` : TO >= 10 ? `${TO.toFixed(1).replace(/\.0$/,"")}${MO}` : `${TO.toFixed(2).replace(/\.?0+$/,"")}${MO}`
        } return String(OO)
    }
    const zu = {
        normal: "0.8em",
        big: "1em"
      },
      Eu = (0, TO.memo)((function(OO) {
        let {
          item: DO,
          amount: MO = 0,
          size: TO = "normal",
          tier: SO = null
        } = OO;
        return (0, IM.jsx)("div", {
          className: MT()("SmpSlot", `SmpSlot-${TO}`),
          children: DO && (0, IM.jsx)(bI.e, {
            itemName: DO,
            amount: MO > 1 ? MO : 0,
            amountFontSize: zu[TO],
            enchantmentTier: SO
          })
        })
      }));

    function Pu(OO) {
      let {
        enchant: DO
      } = OO;
      const MO = DO ? (0, vI.j)(DO.enchantments) : [];
      return 0 === MO.length ? null : (0, IM.jsx)("small", {
        className: "SmpEnchantments",
        children: MO.map((OO => {
          let [MO, TO] = OO;
          return (0, IM.jsxs)("span", {
            children: [(0, IM.jsx)(Tu.d, {
              text: [{
                icon: (0, vI.e)(MO, null === DO || void 0 === DO ? void 0 : DO.enchantmentData)
              }]
            }), (0, vI.i)(MO, TO)]
          }, MO)
        }))
      })
    }

    function xu(OO) {
      let {
        amount: DO,
        exact: MO = !1,
        className: TO
      } = OO;
      return (0, IM.jsxs)("span", {
        className: MT()("SmpGold", TO),
        children: [(0, IM.jsx)("span", {
          className: "SmpCoin",
          children: (0, IM.jsx)(bI.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), MO ? DO.toLocaleString("en-US") : gu(DO)]
      })
    }

    function Xu(OO) {
      let {
        className: DO,
        children: MO
      } = OO;
      return (0, IM.jsx)(ST.b, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: DO,
        children: MO
      })
    }

    function pu(OO) {
      let {
        className: DO,
        children: MO,
        ...TO
      } = OO;
      return (0, IM.jsx)(ST.b, {
        ...TO,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: DO,
        children: MO
      })
    }

    function wu(OO) {
      let {
        count: DO = 5,
        grid: MO = !1
      } = OO;
      return (0, IM.jsx)("div", {
        className: MO ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: DO
        }, ((OO, DO) => (0, IM.jsxs)(Xu, {
          className: MT()(MO ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, IM.jsx)("div", {
            className: MT()("SmpSlot", MO ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, IM.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, IM.jsx)("b", {}), (0, IM.jsx)("small", {})]
          }), (0, IM.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, DO)))
      })
    }

    function Cu(OO) {
      let {
        title: DO,
        children: MO
      } = OO;
      return (0, IM.jsxs)(ST.b, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, IM.jsx)("b", {
          children: DO
        }), MO && (0, IM.jsx)("small", {
          children: MO
        })]
      })
    }

    function Zu(OO) {
      let {
        entry: DO
      } = OO;
      return (0, IM.jsx)(Cu, {
        title: (0, IM.jsx)(Tu.d, {
          text: DO.item.customTitle
        }),
        children: (0, IM.jsx)(Tu.d, {
          text: DO.item.description
        })
      })
    }

    function Ku(OO) {
      return 0 === OO.options.length ? null : (0, IM.jsx)(cH.c, {
        ...OO,
        className: MT()("SmpChoice", OO.className),
        reselectable: !0
      })
    }

    function Uu() {
      return (0, IM.jsx)("span", {
        className: "SmpLoader",
        children: (0, IM.jsx)(DM.c, {})
      })
    }

    function su(OO) {
      let {
        value: DO,
        onChange: MO,
        min: SO = 1,
        max: HO,
        step: IO = 1,
        label: uO
      } = OO;
      const kO = (0, TO.useRef)(null),
        aO = (0, TO.useRef)(DO);
      aO.current = DO;
      const [QO, LO] = (0, TO.useState)(null), gO = OO => Math.max(SO, Math.min(HO, Math.floor(OO))), zO = OO => {
        const DO = aO.current,
          TO = "function" === typeof IO ? IO(DO, OO) : IO,
          SO = gO(DO + TO * OO);
        aO.current = SO, MO(SO)
      };
      (0, TO.useEffect)((() => {
        if (null === QO) return;
        let OO;
        const DO = () => {
            LO(null)
          },
          MO = setTimeout((() => {
            OO = setInterval((() => {
              zO(QO);
              const OO = aO.current;
              (QO > 0 ? OO >= HO : OO <= SO) && DO()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", DO), window.addEventListener("pointercancel", DO), window.addEventListener("blur", DO), () => {
          clearTimeout(MO), clearInterval(OO), window.removeEventListener("pointerup", DO), window.removeEventListener("pointercancel", DO), window.removeEventListener("blur", DO)
        }
      }), [QO]), (0, TO.useEffect)((() => {
        const OO = kO.current;
        OO && document.activeElement !== OO && OO.value !== String(DO) && (OO.value = String(DO))
      }), [DO]), (0, TO.useEffect)((() => {
        const OO = kO.current;
        if (!OO) return;
        const DO = () => {
          OO.value = String(aO.current)
        };
        return OO.addEventListener("blur", DO), () => {
          OO.removeEventListener("blur", DO)
        }
      }), []);
      const EO = OO => (0, IM.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${OO>0?"More":"Less"} ${uO}`,
        disabled: OO > 0 ? DO >= HO : DO <= SO,
        onPointerDown: DO => {
          0 === DO.button && (zO(OO), LO(OO))
        },
        onKeyDown: DO => {
          "Enter" !== DO.key && " " !== DO.key || zO(OO)
        },
        onContextMenu: OO => {
          OO.preventDefault()
        },
        children: OO > 0 ? "+" : "\u2212"
      });
      return (0, IM.jsxs)("div", {
        className: "SmpStepper",
        children: [EO(-1), (0, IM.jsx)(MM.b, {
          className: "SmpStepperInput",
          domRef: kO,
          defaultValue: String(DO),
          ariaLabel: uO,
          type: "text",
          blurOnEnter: !0,
          onValueChange: OO => {
            const DO = OO.replace(/[^\d]/g, "");
            kO.current && DO !== OO && (kO.current.value = DO), "" !== DO && MO(gO(Number(DO)))
          }
        }), EO(1)]
      })
    }

    function Au(OO) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, OO))) - 1))
    }
    var Ru = MO(38979),
      ju = MO(706);
    const eu = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    ju.v, wM.Tc.length;
    new Map;
    var yu = MO(6199);

    function iu(OO, DO) {
      var MO;
      return DO && (null === (MO = OO[DO]) || void 0 === MO ? void 0 : MO.smp) || null
    }

    function Yu(OO, DO) {
      const MO = [];
      for (const SO of (0, Qu.q)(OO)) {
        var TO;
        const HO = OO[SO];
        (null === (TO = HO.smp) || void 0 === TO ? void 0 : TO.kind) === DO && MO.push({
          key: SO,
          item: HO,
          meta: HO.smp
        })
      }
      return MO
    }

    function Wu(OO, DO) {
      var MO;
      return null !== (MO = Yu(OO, DO)[0]) && void 0 !== MO ? MO : null
    }
    const fu = "50% 0% 50% 0%",
      Nu = [{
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

    function lu(OO) {
      const DO = OO - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: MO,
          suffix: TO
        }
        of Nu)
        if (DO >= MO) return `${Math.floor(DO/MO)}${TO}`;
      return "<1s"
    }

    function du(OO) {
      const DO = OO.map(oI.g),
        MO = [];
      return DO.forEach(((OO, TO) => {
        const SO = function(OO) {
            const DO = OO.match(/\d+/);
            return DO ? Number(DO[0]) : 0
          }(OO),
          HO = TO === DO.length - 1;
        (HO || 1 === SO || 10 === SO || 100 === SO) && MO.push({
          label: OO,
          quantity: SO,
          isAll: HO
        })
      })), MO
    }
    let qu = null;

    function hu(OO, DO) {
      const MO = DO.trim().toLowerCase();
      if (!MO) return [];
      const TO = OO => {
          if (OO === MO) return 0;
          if (OO.startsWith(MO)) return 1;
          const DO = OO.indexOf(MO);
          return -1 === DO ? -1 : 2 + DO
        },
        SO = [];
      for (const uO of OO) {
        const OO = [TO(uO.lowerLabel), TO(uO.lowerName)].filter((OO => -1 !== OO));
        OO.length && SO.push({
          item: uO,
          rank: Math.min(...OO)
        })
      }
      if (SO.length > 0) return SO.sort(((OO, DO) => OO.rank - DO.rank)).map((OO => OO.item));
      const HO = [...MO],
        IO = OO => {
          let DO = 0;
          for (const MO of HO) {
            if (DO = OO.indexOf(MO, DO), -1 === DO) return !1;
            DO++
          }
          return !0
        };
      return OO.filter((OO => IO(OO.lowerLabel) || IO(OO.lowerName)))
    }

    function ru(OO, DO) {
      var MO;
      return null !== (MO = null === OO || void 0 === OO ? void 0 : OO[DO]) && void 0 !== MO ? MO : DO
    }

    function cu(OO, DO) {
      const MO = OO.userInput;
      return void 0 !== DO && "dropdown" === (null === MO || void 0 === MO ? void 0 : MO.type) && MO.dropdownOptions.map(oI.g).includes(DO) ? DO : function(OO) {
        const DO = OO.userInput;
        if ("dropdown" !== (null === DO || void 0 === DO ? void 0 : DO.type) || 0 === DO.dropdownOptions.length) return null;
        const MO = DO.dropdownOptions.map(oI.g);
        return DO.initialValue && MO.includes(DO.initialValue) ? DO.initialValue : MO[MO.length - 1]
      }(OO)
    }

    function Ju(OO) {
      return void 0 === OO ? "" : JSON.stringify(OO)
    }
    const Bu = (0, TO.createContext)(null);

    function mu() {
      return (0, TO.useContext)(Bu)
    }
    var Fu = MO(5430);
    const tu = (0, TO.memo)((function(OO) {
        let {
          name: DO,
          label: MO,
          onPick: TO
        } = OO;
        return (0, IM.jsxs)(pu, {
          className: "SmpCatalogueTile",
          title: MO,
          onClick: () => {
            TO(DO)
          },
          children: [(0, IM.jsx)(Eu, {
            item: DO,
            size: "big"
          }), (0, IM.jsx)("span", {
            children: MO
          })]
        })
      })),
      ou = (0, TO.memo)((function(OO) {
        let {
          items: DO,
          query: MO,
          onPick: SO
        } = OO;
        const {
          t: HO
        } = (0, aO.E)(), [IO, uO] = (0, TO.useState)(new Set), kO = (0, TO.useMemo)((() => function(OO) {
          const DO = new Map;
          for (const MO of OO) {
            let OO = DO.get(MO.category);
            OO || (OO = [], DO.set(MO.category, OO)), OO.push(MO)
          }
          return [...eu, "other"].filter((OO => DO.has(OO))).map((OO => ({
            category: OO,
            items: DO.get(OO)
          })))
        }(DO)), [DO]), QO = (0, TO.useMemo)((() => hu(DO, MO).slice(0, 60)), [DO, MO]);
        return MO.trim() ? 0 === QO.length ? (0, IM.jsx)(Cu, {
          title: HO("smpShop:noItemsFound", {
            query: MO.trim()
          }),
          children: HO("smpShop:tryShorterName")
        }) : (0, IM.jsx)(Fu.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: fu,
          observerUpdateDeps: [MO],
          children: QO.map((OO => (0, IM.jsx)(tu, {
            name: OO.name,
            label: OO.label,
            onPick: SO
          }, OO.name)))
        }) : (0, IM.jsx)(IM.Fragment, {
          children: kO.map((OO => {
            let {
              category: DO,
              items: MO
            } = OO;
            const TO = IO.has(DO) || MO.length <= 48,
              kO = TO ? MO : MO.slice(0, 48);
            return (0, IM.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, IM.jsxs)("h4", {
                children: [HO("other" === DO ? "smpShop:otherItems" : `creativeInventory:${DO}`), !TO && (0, IM.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    uO(new Set([...IO, DO]))
                  },
                  children: HO("smpShop:showAll", {
                    count: MO.length
                  })
                })]
              }), (0, IM.jsx)(Fu.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: fu,
                observerUpdateDeps: [TO],
                children: kO.map((OO => (0, IM.jsx)(tu, {
                  name: OO.name,
                  label: OO.label,
                  onPick: SO
                }, OO.name)))
              })]
            }, DO)
          }))
        })
      }));

    function vu(OO, DO) {
      const {
        searched: MO,
        shown: SO,
        searchFor: HO,
        loading: IO
      } = function(OO, DO) {
        var MO;
        const SO = mu(),
          [HO, IO] = (0, TO.useState)(void 0),
          uO = (0, TO.useRef)(void 0),
          kO = (0, TO.useRef)(0),
          aO = (0, TO.useRef)(void 0),
          QO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.meta.item) && void 0 !== MO ? MO : null,
          LO = !!OO && SO.isPending(OO.key);
        (0, TO.useEffect)((() => {
          if (!OO || LO || !DO || void 0 === HO || HO === QO) return;
          const MO = HO === uO.current && SO.gaveUpAt(OO.key) > kO.current && aO.current !== HO;
          (HO !== uO.current || MO) && SO.act(OO.key, null !== HO && void 0 !== HO ? HO : "*", MO) && (MO && (aO.current = HO), uO.current = HO, kO.current = Date.now())
        }), [OO, LO, DO, HO, QO, SO]);
        const gO = (0, TO.useCallback)((OO => {
            uO.current = void 0, aO.current = void 0, IO(OO)
          }), []),
          zO = void 0 !== HO && HO !== QO && (LO || uO.current !== HO);
        return {
          searched: QO,
          shown: zO ? HO : QO,
          searchFor: gO,
          loading: zO || LO || null !== QO && !DO
        }
      }(OO, DO), uO = (0, TO.useMemo)((() => function() {
        var OO;
        let DO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const SO = `${(0,yu.l)()}\x1f${DO.join("\x1e")}\x1f${MO.join("\x1e")}\x1f${JSON.stringify(TO)}`;
        if ((null === (OO = qu) || void 0 === OO ? void 0 : OO.key) === SO) return qu.items;
        const HO = new Set(MO),
          IO = new Set,
          uO = [],
          kO = (OO, DO) => {
            var MO;
            if (!OO || IO.has(OO) || HO.has(OO)) return;
            IO.add(OO);
            const SO = null !== (MO = TO[OO]) && void 0 !== MO ? MO : OO;
            uO.push({
              name: OO,
              label: SO,
              lowerLabel: SO.toLowerCase(),
              lowerName: OO.toLowerCase(),
              category: DO
            })
          };
        for (const QO of (0, Ru.creativeItemIds)()) {
          var aO;
          (0, Ru.itemIsDisabled)(QO, !0, !0, !1) || (0, Ru.showOnlyInCreativeSearch)(QO) || kO((0, yu.i)(QO), null !== (aO = (0, Ru.creativeCategoryOf)(QO)) && void 0 !== aO ? aO : "other")
        }
        for (const QO of DO) kO(QO, "other");
        return qu = {
          key: SO,
          items: uO
        }, uO
      }(null === OO || void 0 === OO ? void 0 : OO.meta.extra, null === OO || void 0 === OO ? void 0 : OO.meta.excluded, null === OO || void 0 === OO ? void 0 : OO.meta.names)), [null === OO || void 0 === OO ? void 0 : OO.meta.extra, null === OO || void 0 === OO ? void 0 : OO.meta.excluded, null === OO || void 0 === OO ? void 0 : OO.meta.names]), [kO, aO] = (0, TO.useState)(""), [QO, LO] = (0, TO.useState)(0), [gO, zO] = (0, TO.useState)("recent"), EO = (0, TO.useCallback)((OO => {
        aO(""), LO((OO => OO + 1)), HO(OO)
      }), [HO]), PO = "browse" === gO || "" !== kO.trim();
      return {
        searched: MO,
        shown: SO,
        searchFor: HO,
        loading: IO,
        catalogue: uO,
        names: null === OO || void 0 === OO ? void 0 : OO.meta.names,
        query: kO,
        setQuery: aO,
        searchBoxKey: QO,
        pickItem: EO,
        setView: zO,
        browsing: PO
      }
    }

    function Vu(OO) {
      let {
        browser: DO,
        children: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)(), SO = mu();
      return (0, IM.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, IM.jsx)("div", {
          className: "SmpSearch",
          children: (0, IM.jsx)(MM.b, {
            className: "SmpSearchInput",
            placeholderText: TO("smpShop:searchPlaceholder"),
            defaultValue: DO.query,
            onValueChange: OO => {
              DO.setQuery(OO), DO.searched && OO.trim() && DO.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const OO = hu(DO.catalogue, DO.query)[0];
              OO ? DO.pickItem(OO.name) : DO.query.trim() && SO.notify(TO("smpShop:noItemsFound", {
                query: DO.query.trim()
              }))
            }
          }, DO.searchBoxKey)
        }), MO]
      })
    }

    function bu(OO) {
      let {
        browser: DO,
        recentLabel: MO,
        children: TO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)();
      return (0, IM.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, IM.jsx)(Ku, {
          options: [{
            value: "recent",
            label: MO
          }, {
            value: "browse",
            label: SO("smpShop:browseItems")
          }],
          value: DO.browsing ? "browse" : "recent",
          onChange: DO.setView,
          ariaLabel: SO("smpShop:show")
        }), !DO.browsing && TO]
      })
    }

    function Gu(OO) {
      let {
        item: DO,
        names: MO,
        summary: TO,
        onBack: SO,
        children: HO
      } = OO;
      const {
        t: IO
      } = (0, aO.E)();
      return (0, IM.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, IM.jsx)(nD.b, {
          className: "SmpBackButton",
          onClick: SO,
          children: IO("general:back")
        }), (0, IM.jsx)(Eu, {
          item: DO,
          size: "big"
        }), (0, IM.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, IM.jsx)("b", {
            children: ru(MO, DO)
          }), TO && (0, IM.jsx)("small", {
            children: TO
          })]
        }), HO]
      })
    }

    function nu(OO) {
      let {
        browser: DO,
        className: MO,
        action: TO,
        above: SO,
        list: HO,
        summary: IO,
        recentLabel: uO,
        listControls: kO,
        onBack: aO
      } = OO;
      return (0, IM.jsxs)("div", {
        className: MT()("SmpScreen", MO),
        children: [(0, IM.jsx)(Vu, {
          browser: DO,
          children: TO
        }), DO.shown && (0, IM.jsx)(Gu, {
          item: DO.shown,
          names: DO.names,
          summary: !DO.loading && IO,
          onBack: () => {
            null === aO || void 0 === aO || aO(), DO.searchFor(null)
          },
          children: kO
        }), SO, DO.shown ? HO : (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)(bu, {
            browser: DO,
            recentLabel: uO,
            children: kO
          }), DO.browsing ? (0, IM.jsx)(ou, {
            items: DO.catalogue,
            query: DO.query,
            onPick: DO.pickItem
          }) : HO]
        })]
      })
    }

    function Ok(OO, DO) {
      const MO = OO.map((OO => {
        let {
          meta: DO
        } = OO;
        return DO.pricePerItem
      }));
      return "min" === DO ? Math.min(...MO) : Math.max(...MO)
    }
    var Dk = MO(10020);
    const Mk = (0, TO.memo)((function(OO) {
      var DO, MO, TO;
      const {
        t: SO
      } = (0, aO.E)(), HO = null === OO.seller, IO = OO.quantity * OO.pricePerItem;
      return (0, IM.jsxs)(Xu, {
        className: OO.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, IM.jsx)(Eu, {
          item: OO.item,
          amount: OO.quantity,
          size: OO.grid ? "big" : "normal",
          tier: null !== (DO = null === (MO = OO.enchant) || void 0 === MO ? void 0 : MO.tier) && void 0 !== DO ? DO : null
        }), (0, IM.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, IM.jsx)("b", {
            children: (0, IM.jsx)(Tu.d, {
              text: null !== (TO = OO.title) && void 0 !== TO ? TO : `${OO.quantity}x ${OO.item}`
            })
          }), (0, IM.jsx)(Pu, {
            enchant: OO.enchant
          }), (0, IM.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, IM.jsx)("span", {
              children: HO ? SO("smpShop:you") : (0, IM.jsx)(Tu.d, {
                text: [{
                  entityName: OO.seller
                }]
              })
            }), (0, IM.jsx)("span", {
              children: SO("smpShop:timeLeft", {
                time: lu(OO.expiresAt)
              })
            })]
          })]
        }), (0, IM.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, IM.jsx)(xu, {
            amount: OO.pricePerItem
          }), (0, IM.jsx)("small", {
            children: SO("smpShop:each")
          })]
        }), (0, IM.jsx)(nD.f, {
          className: "SmpBuyButton",
          disabled: HO || !OO.canAfford && !OO.busy,
          loading: OO.busy,
          onClick: () => {
            OO.onBuy(OO.itemKey)
          },
          children: HO ? SO("smpShop:yours") : (0, IM.jsx)(xu, {
            amount: IO
          })
        })]
      })
    }));

    function Tk(OO) {
      let {
        view: DO,
        onChange: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, IM.jsx)(cH.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: TO("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, IM.jsx)(OM.b, {
            name: "list"
          }),
          ariaLabel: TO("smpShop:listView")
        }, {
          value: "grid",
          label: (0, IM.jsx)(OM.b, {
            name: "grid-2"
          }),
          ariaLabel: TO("smpShop:gridView")
        }],
        value: DO,
        onChange: MO
      })
    }

    function Sk(OO) {
      let {
        entries: DO,
        view: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)(), SO = mu(), HO = "grid" === MO;
      return (0, IM.jsxs)(IM.Fragment, {
        children: [!HO && (0, IM.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, IM.jsx)("span", {}), (0, IM.jsx)("span", {
            children: TO("smpShop:columnItem")
          }), (0, IM.jsx)("span", {
            children: TO("smpShop:columnPriceEach")
          }), (0, IM.jsx)("span", {
            children: TO("smpShop:columnTotal")
          })]
        }), (0, IM.jsx)(Fu.b, {
          lazyLoadedClassName: HO ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: fu,
          observerUpdateDeps: [DO.length],
          children: DO.map((OO => {
            let {
              key: DO,
              item: MO,
              meta: TO
            } = OO;
            const IO = TO.quantity * TO.pricePerItem;
            return (0, IM.jsx)(Mk, {
              itemKey: DO,
              item: TO.item,
              title: MO.customTitle,
              quantity: TO.quantity,
              pricePerItem: TO.pricePerItem,
              seller: TO.seller,
              expiresAt: TO.expiresAt,
              enchant: MO.enchant,
              busy: SO.isPending(DO) || null !== TO.seller && !1 === MO.canBuy,
              canAfford: SO.canAfford(MO, IO),
              grid: HO,
              onBuy: SO.act
            }, DO)
          }))
        }, MO)]
      })
    }
    const Hk = [1, 10, 100],
      Ik = [1, 10, 100, 999];

    function uk(OO) {
      var DO, MO, SO, HO, IO, uO, kO, QO, LO, gO;
      const {
        t: zO
      } = (0, aO.E)(), EO = mu(), {
        creator: PO,
        mode: xO
      } = OO, [XO, pO] = (0, TO.useState)(null !== (DO = null === PO || void 0 === PO ? void 0 : PO.meta.item) && void 0 !== DO ? DO : null), [wO, CO] = (0, TO.useState)(1), [ZO, KO] = (0, TO.useState)(0), [UO, sO] = (0, TO.useState)(""), [AO, RO] = (0, TO.useState)(0), jO = (0, TO.useRef)(XO), eO = (0, TO.useRef)(!1), [yO, iO] = (0, TO.useState)(!1), YO = null !== (MO = null === PO || void 0 === PO ? void 0 : PO.meta.item) && void 0 !== MO ? MO : null, WO = null !== (SO = null === PO || void 0 === PO ? void 0 : PO.meta.owned) && void 0 !== SO ? SO : 0;
      (0, TO.useEffect)((() => {
        OO.searching || null === YO || YO === jO.current || (jO.current = YO, eO.current = !1, pO(YO), KO(0), CO("list" === xO ? Math.max(1, WO) : 1))
      }), [YO, OO.searching]);
      const fO = !!PO && !!XO && PO.meta.item === XO,
        NO = fO ? PO.meta.owned : null !== (HO = null === (IO = OO.inventory) || void 0 === IO || null === (uO = IO.find((OO => OO.item === XO))) || void 0 === uO ? void 0 : uO.quantity) && void 0 !== HO ? HO : 0,
        lO = "list" === xO ? Math.max(1, NO) : 45954,
        dO = null !== (kO = OO.prices[0]) && void 0 !== kO ? kO : null,
        qO = OO.prices.length ? Math.round(OO.prices.reduce(((OO, DO) => OO + DO), 0) / OO.prices.length) : null,
        hO = null === (QO = OO.inventory) || void 0 === QO || null === (LO = QO.find((OO => OO.item === XO))) || void 0 === LO ? void 0 : LO.sellPrice;
      (0, TO.useEffect)((() => {
        var OO;
        fO && (CO((OO => "list" === xO ? Math.min(Math.max(1, OO), Math.max(1, NO)) : OO)), eO.current || KO(null !== (OO = null !== dO && void 0 !== dO ? dO : qO) && void 0 !== OO ? OO : Math.max(1, null !== hO && void 0 !== hO ? hO : 1)))
      }), [fO, NO, XO, dO, qO]);
      const rO = OO => {
          eO.current = !0, KO(OO)
        },
        cO = DO => {
          var MO, TO, SO;
          jO.current = DO, eO.current = !1, iO(!1), sO(""), RO((OO => OO + 1)), pO(DO), KO(0), CO("list" === xO && null !== (MO = null === (TO = OO.inventory) || void 0 === TO || null === (SO = TO.find((OO => OO.item === DO))) || void 0 === SO ? void 0 : SO.quantity) && void 0 !== MO ? MO : 1), (null === PO || void 0 === PO ? void 0 : PO.meta.item) !== DO && OO.onPickItem(DO)
        },
        JO = wO * ZO,
        BO = "list" === xO && null !== PO && void 0 !== PO && PO.meta.fee ? function(OO, DO) {
          const MO = Math.max(0, DO - OO.taxFreeAllowance);
          return Math.ceil(Math.round(MO * OO.rate * 1e6) / 1e6)
        }(PO.meta.fee, JO) : 0,
        mO = !!PO && EO.isPending(PO.key),
        FO = fO && !OO.searching && wO >= 1 && ZO >= 1 && ("order" === xO || NO >= wO) && !mO,
        tO = !!XO && !fO && !OO.searching && wO >= 1 && ZO >= 1,
        oO = () => {
          FO ? EO.act(PO.key, `${wO}|${ZO}`) : tO && (OO.onPickItem(XO), iO(!0))
        };
      (0, TO.useEffect)((() => {
        yO && fO && !OO.searching && (iO(!1), oO())
      }), [yO, fO, OO.searching]);
      const vO = !!XO && !fO && (OO.searching || yO),
        VO = XO ? ru(OO.names, XO) : "",
        bO = (0, TO.useMemo)((() => hu(OO.catalogue, UO).slice(0, 8)), [OO.catalogue, UO]),
        GO = ("list" === xO ? Hk.filter((OO => OO < NO)) : Ik).map((OO => ({
          value: OO,
          label: String(OO)
        })));
      "list" === xO && NO > 0 && GO.push({
        value: NO,
        label: zO("smpShop:all", {
          count: NO
        })
      });
      const nO = [];
      return null !== dO && (dO > 1 && nO.push({
        value: dO - 1,
        label: zO("smpShop:undercut", {
          price: gu(dO - 1)
        })
      }), nO.push({
        value: dO,
        label: zO("smpShop:lowest", {
          price: gu(dO)
        })
      })), null !== qO && qO !== dO && nO.push({
        value: qO,
        label: zO("smpShop:average", {
          price: gu(qO)
        })
      }), (0, IM.jsxs)(ST.b, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, IM.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, IM.jsx)("b", {
            children: zO("list" === xO ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, IM.jsx)(pu, {
            className: "SmpIconButton",
            "aria-label": zO("smpShop:close"),
            onClick: OO.onClose,
            children: (0, IM.jsx)(OM.b, {
              name: "xmark"
            })
          })]
        }), "list" === xO && (0, IM.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (gO = OO.inventory) && void 0 !== gO && gO.length ? OO.inventory.map((OO => {
            let {
              item: DO,
              quantity: MO
            } = OO;
            return (0, IM.jsx)(pu, {
              title: DO,
              className: MT()("SmpPickerSlot", {
                SmpPickerSlotOn: DO === XO
              }),
              onClick: () => {
                cO(DO)
              },
              children: (0, IM.jsx)(Eu, {
                item: DO,
                amount: MO
              })
            }, DO)
          })) : (0, IM.jsx)("span", {
            className: "SmpMuted",
            children: zO("smpShop:nothingToList")
          })
        }), ("list" === xO || !XO) && (0, IM.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, IM.jsx)(MM.b, {
            className: "SmpSearchInput",
            placeholderText: zO("list" === xO ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: UO,
            onValueChange: sO,
            blurOnEnter: !0,
            onEnter: () => {
              bO[0] && cO(bO[0].name)
            }
          }, AO), bO.length > 0 && (0, IM.jsx)("div", {
            className: "SmpPicker",
            children: bO.map((OO => {
              let {
                name: DO
              } = OO;
              return (0, IM.jsx)(pu, {
                title: DO,
                className: MT()("SmpPickerSlot", {
                  SmpPickerSlotOn: DO === XO
                }),
                onClick: () => {
                  cO(DO)
                },
                children: (0, IM.jsx)(Eu, {
                  item: DO
                })
              }, DO)
            }))
          })]
        }), XO && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsxs)("div", {
            className: "SmpPickedName",
            children: [VO, vO && (0, IM.jsx)(Uu, {})]
          }), (0, IM.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, IM.jsxs)("div", {
              className: "SmpField",
              children: [(0, IM.jsxs)("span", {
                children: [zO("smpShop:quantity"), "list" === xO && fO && (0, IM.jsx)("small", {
                  children: zO("smpShop:youHave", {
                    count: NO
                  })
                })]
              }), (0, IM.jsx)(su, {
                value: wO,
                onChange: CO,
                max: lO,
                label: zO("smpShop:quantity")
              }), (0, IM.jsx)(Ku, {
                options: GO,
                value: wO,
                onChange: CO,
                ariaLabel: zO("smpShop:quantity")
              })]
            }), (0, IM.jsxs)("div", {
              className: "SmpField",
              children: [(0, IM.jsx)("span", {
                children: zO("smpShop:pricePerItem")
              }), (0, IM.jsx)(su, {
                value: Math.max(1, ZO),
                onChange: rO,
                max: 9999999,
                step: Au,
                label: zO("smpShop:pricePerItem")
              }), (0, IM.jsx)(Ku, {
                options: nO,
                value: ZO,
                onChange: rO,
                ariaLabel: zO("smpShop:pricePerItem")
              })]
            })]
          }), "list" === xO && (0, IM.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, IM.jsxs)("span", {
              children: [zO("smpShop:youGet"), " ", (0, IM.jsx)(xu, {
                amount: Math.max(0, JO - BO),
                exact: !0
              })]
            }), (0, IM.jsx)("small", {
              children: BO > 0 ? zO("smpShop:listingFee", {
                fee: BO.toLocaleString("en-US")
              }) : zO("smpShop:listingRules")
            })]
          }), (0, IM.jsx)(nD.r, {
            className: "SmpSubmit",
            disabled: !FO && !tO && !mO,
            loading: mO || vO || fO && OO.searching,
            onClick: oO,
            children: "list" === xO ? zO("smpShop:listButton", {
              count: wO,
              item: VO
            }) : (0, IM.jsxs)(IM.Fragment, {
              children: [zO("smpShop:orderButton", {
                count: wO,
                item: VO
              }), " ", ZO >= 1 && (0, IM.jsx)(xu, {
                amount: JO
              })]
            })
          })]
        })]
      })
    }

    function kk() {
      var OO;
      const {
        t: DO
      } = (0, aO.E)(), MO = mu(), SO = null === (OO = MO.shopInfo[MO.categoryKey]) || void 0 === OO ? void 0 : OO.items, HO = Wu(SO, "search"), IO = Wu(SO, "creator"), uO = Yu(SO, "enchantedCreator"), kO = Yu(SO, "listing"), QO = Wu(SO, "empty"), LO = vu(HO, kO.length > 0 || null !== QO), {
        searched: gO,
        shown: zO,
        loading: EO
      } = LO, [PO, xO] = (0, TO.useState)(!1), [XO, pO] = function() {
        const [OO, DO] = (0, Dk.c)("smpMarketView", "list");
        return ["grid" === OO ? "grid" : "list", DO]
      }(), wO = "grid" === XO, CO = (0, TO.useMemo)((() => kO.filter((OO => {
        let {
          meta: DO
        } = OO;
        return null !== DO.seller && DO.item === gO
      })).map((OO => {
        let {
          meta: DO
        } = OO;
        return DO.pricePerItem
      })).sort(((OO, DO) => OO - DO))), [kO, gO]), ZO = (0, TO.useMemo)((() => {
        const OO = new Set(LO.catalogue.map((OO => {
          let {
            name: DO
          } = OO;
          return DO
        })));
        return function(OO) {
          for (const DO in OO)
            if ("sell" === OO[DO].smp) return Yu(OO[DO].items, "sell").filter((OO => {
              let {
                item: DO
              } = OO;
              return !DO.enchant
            })).map((OO => {
              let {
                meta: DO
              } = OO;
              return {
                item: DO.item,
                quantity: DO.quantity,
                sellPrice: DO.pricePerItem
              }
            }));
          return []
        }(MO.shopInfo).filter((DO => {
          let {
            item: MO
          } = DO;
          return OO.has(MO)
        }))
      }), [MO.shopInfo, LO.catalogue]);
      return (0, IM.jsx)(nu, {
        browser: LO,
        className: "SmpMarketTab",
        recentLabel: DO("smpShop:recentlyListed"),
        action: (0, IM.jsx)(nD.r, {
          className: "SmpSellButton",
          onClick: () => {
            xO((OO => !OO))
          },
          children: DO("smpShop:sell")
        }),
        above: PO && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)(uk, {
            mode: "list",
            creator: IO,
            inventory: ZO,
            catalogue: LO.catalogue,
            names: LO.names,
            searching: EO,
            prices: CO,
            onPickItem: LO.searchFor,
            onClose: () => {
              xO(!1)
            }
          }), uO.length > 0 && (0, IM.jsx)(ak, {
            entries: uO
          })]
        }),
        listControls: (0, IM.jsx)(Tk, {
          view: XO,
          onChange: pO
        }),
        summary: zO && (kO.length > 0 ? DO(1 === kO.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: kO.length,
          price: gu(Ok(kO, "min"))
        }) : DO("smpShop:noOneSelling", {
          item: ru(LO.names, zO)
        })),
        list: EO ? (0, IM.jsx)(wu, {
          grid: wO
        }) : kO.length > 0 ? (0, IM.jsx)(Sk, {
          entries: kO,
          view: XO
        }) : QO ? (0, IM.jsx)(Zu, {
          entry: QO
        }) : (0, IM.jsx)(wu, {
          count: 3,
          grid: wO
        })
      })
    }

    function ak(OO) {
      let {
        entries: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), SO = mu(), [HO, IO] = (0, TO.useState)({});
      return (0, IM.jsx)("div", {
        className: "SmpList",
        children: DO.map((OO => {
          var DO, TO, uO;
          let {
            key: kO,
            item: aO,
            meta: QO
          } = OO;
          const LO = null !== (DO = HO[kO]) && void 0 !== DO ? DO : 1;
          return (0, IM.jsxs)(Xu, {
            className: "SmpRow",
            children: [(0, IM.jsx)(Eu, {
              item: QO.item,
              amount: QO.quantity,
              tier: null !== (TO = null === (uO = aO.enchant) || void 0 === uO ? void 0 : uO.tier) && void 0 !== TO ? TO : null
            }), (0, IM.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, IM.jsx)("b", {
                children: (0, IM.jsx)(Tu.d, {
                  text: aO.customTitle
                })
              }), (0, IM.jsx)(Pu, {
                enchant: aO.enchant
              })]
            }), (0, IM.jsx)(su, {
              value: LO,
              onChange: OO => {
                IO({
                  ...HO,
                  [kO]: OO
                })
              },
              max: 9999999,
              step: Au,
              label: MO("smpShop:pricePerItem")
            }), (0, IM.jsxs)(nD.r, {
              loading: SO.isPending(kO),
              onClick: () => {
                SO.act(kO, String(LO))
              },
              children: [MO("smpShop:list"), " ", (0, IM.jsx)(xu, {
                amount: LO
              })]
            })]
          }, kO)
        }))
      })
    }
    const Qk = (0, TO.memo)((function(OO) {
      let {
        itemKey: DO,
        item: MO,
        quantity: TO,
        pricePerItem: SO,
        tier: HO,
        selected: IO,
        onSelect: uO
      } = OO;
      return (0, IM.jsxs)(pu, {
        className: MT()("SmpInventorySlot", {
          SmpInventorySlotOn: IO
        }),
        title: MO,
        onClick: () => {
          uO(DO)
        },
        children: [(0, IM.jsx)(Eu, {
          item: MO,
          amount: TO,
          tier: HO
        }), (0, IM.jsx)(xu, {
          amount: SO
        })]
      })
    }));

    function Lk() {
      var OO;
      const {
        t: DO
      } = (0, aO.E)(), MO = mu(), SO = null === (OO = MO.shopInfo[MO.categoryKey]) || void 0 === OO ? void 0 : OO.items, HO = Yu(SO, "sell"), IO = Wu(SO, "empty"), [uO, kO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)({}), gO = HO.find((OO => {
        let {
          key: DO
        } = OO;
        return DO === uO
      }));
      return 0 === HO.length ? (0, IM.jsx)("div", {
        className: "SmpScreen",
        children: (0, IM.jsx)(Cu, {
          title: IO ? (0, IM.jsx)(Tu.d, {
            text: IO.item.customTitle
          }) : DO("smpShop:nothingToSell"),
          children: IO && (0, IM.jsx)(Tu.d, {
            text: IO.item.description
          })
        })
      }) : (0, IM.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, IM.jsx)("div", {
          className: "SmpInventoryGrid",
          children: HO.map((OO => {
            var DO, MO;
            let {
              key: TO,
              item: SO,
              meta: HO
            } = OO;
            return (0, IM.jsx)(Qk, {
              itemKey: TO,
              item: HO.item,
              quantity: HO.quantity,
              pricePerItem: HO.pricePerItem,
              tier: null !== (DO = null === (MO = SO.enchant) || void 0 === MO ? void 0 : MO.tier) && void 0 !== DO ? DO : null,
              selected: TO === uO,
              onSelect: kO
            }, TO)
          }))
        }), (0, IM.jsx)(ST.b, {
          level: 3,
          surface: "panel",
          className: MT()("SmpSellBar", {
            SmpSellBarIdle: !gO
          }),
          children: gO ? (0, IM.jsx)(gk, {
            entry: gO,
            choice: cu(gO.item, QO[gO.key]),
            onChoose: OO => {
              LO({
                ...QO,
                [gO.key]: OO
              })
            }
          }) : (0, IM.jsx)("span", {
            className: "SmpMuted",
            children: DO("smpShop:tapToSell")
          })
        })]
      })
    }

    function gk(OO) {
      var DO, MO, TO, SO;
      let {
        entry: HO,
        choice: IO,
        onChoose: uO
      } = OO;
      const {
        t: kO
      } = (0, aO.E)(), QO = mu(), {
        key: LO,
        item: gO,
        meta: zO
      } = HO, EO = du("dropdown" === (null === (DO = gO.userInput) || void 0 === DO ? void 0 : DO.type) ? gO.userInput.dropdownOptions : []), PO = null === IO ? 0 : -(0, oI.e)(gO, IO);
      return (0, IM.jsxs)(IM.Fragment, {
        children: [(0, IM.jsx)(Eu, {
          item: zO.item,
          amount: zO.quantity,
          tier: null !== (MO = null === (TO = gO.enchant) || void 0 === TO ? void 0 : TO.tier) && void 0 !== MO ? MO : null
        }), (0, IM.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, IM.jsx)("b", {
            children: (0, IM.jsx)(Tu.d, {
              text: null !== (SO = gO.customTitle) && void 0 !== SO ? SO : zO.item
            })
          }), (0, IM.jsx)(Pu, {
            enchant: gO.enchant
          }), (0, IM.jsx)("small", {
            children: kO("smpShop:sellEach", {
              count: zO.quantity
            })
          })]
        }), (0, IM.jsx)(Ku, {
          options: EO.map((OO => {
            let {
              label: DO,
              quantity: MO,
              isAll: TO
            } = OO;
            return {
              value: DO,
              label: TO ? kO("smpShop:all", {
                count: MO
              }) : String(MO)
            }
          })),
          value: IO,
          onChange: uO,
          ariaLabel: kO("smpShop:quantity")
        }), (0, IM.jsxs)(nD.r, {
          loading: QO.isPending(LO),
          disabled: null === IO,
          onClick: () => {
            QO.act(LO, IO)
          },
          children: [kO("smpShop:sellButton"), " ", (0, IM.jsx)(xu, {
            amount: PO
          })]
        })]
      })
    }
    var zk = MO(3941),
      Ek = MO(2768),
      Pk = MO(2680),
      xk = MO(3936);

    function Xk(OO) {
      let {
        count: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), TO = (0, HO.d)().userContext.getPlayerRanks().includes(CM.d.rank), SO = (0, Pk.f)(), IO = TO ? zk.h : zk.e;
      return (0, IM.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [MO(DO > IO ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: DO,
          limit: IO
        }), !TO && SO && (0, IM.jsxs)(pu, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, xk.p)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, IM.jsx)(Ek.e, {}), " ", MO("smpShop:hyperRankUpTo", {
            count: zk.h
          })]
        })]
      })
    }

    function pk() {
      var OO;
      const {
        t: DO
      } = (0, aO.E)(), MO = mu(), TO = null === (OO = MO.shopInfo[MO.categoryKey]) || void 0 === OO ? void 0 : OO.items, SO = Yu(TO, "collect"), HO = Yu(TO, "myListing"), IO = (OO, DO) => MO.isPending(OO) || !1 === DO.canBuy;
      return (0, IM.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, IM.jsx)("h3", {
          className: "SmpSectionTitle",
          children: DO("smpShop:readyToCollect")
        }), SO.length > 0 ? (0, IM.jsx)("div", {
          className: "SmpList",
          children: SO.map((OO => {
            var TO, SO;
            let {
              key: HO,
              item: uO,
              meta: kO
            } = OO;
            return (0, IM.jsxs)(Xu, {
              className: "SmpRow",
              children: [(0, IM.jsx)(Eu, {
                item: "sold" === kO.type ? "Gold Coin" : kO.item,
                amount: "sold" === kO.type ? 0 : kO.quantity,
                tier: null !== (TO = null === (SO = uO.enchant) || void 0 === SO ? void 0 : SO.tier) && void 0 !== TO ? TO : null
              }), (0, IM.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, IM.jsx)("b", {
                  children: (0, IM.jsx)(Tu.d, {
                    text: uO.customTitle
                  })
                }), (0, IM.jsx)(Pu, {
                  enchant: uO.enchant
                }), (0, IM.jsx)("small", {
                  children: (0, IM.jsx)(Tu.d, {
                    text: uO.description
                  })
                })]
              }), (0, IM.jsx)(nD.m, {
                loading: IO(HO, uO),
                onClick: () => {
                  MO.act(HO)
                },
                children: DO("smpShop:collect")
              })]
            }, HO)
          }))
        }) : (0, IM.jsx)(Cu, {
          title: DO("smpShop:nothingToCollect"),
          children: DO("smpShop:nothingToCollectHint")
        }), (0, IM.jsx)(Xk, {
          count: HO.length
        }), HO.length > 0 ? (0, IM.jsx)("div", {
          className: "SmpList",
          children: HO.map((OO => {
            var TO, SO;
            let {
              key: HO,
              item: uO,
              meta: kO
            } = OO;
            return (0, IM.jsxs)(Xu, {
              className: "SmpRow",
              children: [(0, IM.jsx)(Eu, {
                item: kO.item,
                amount: kO.quantity,
                tier: null !== (TO = null === (SO = uO.enchant) || void 0 === SO ? void 0 : SO.tier) && void 0 !== TO ? TO : null
              }), (0, IM.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, IM.jsx)("b", {
                  children: (0, IM.jsx)(Tu.d, {
                    text: uO.customTitle
                  })
                }), (0, IM.jsx)(Pu, {
                  enchant: uO.enchant
                }), (0, IM.jsx)("small", {
                  children: DO("smpShop:timeLeft", {
                    time: lu(kO.expiresAt)
                  })
                })]
              }), (0, IM.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, IM.jsx)(xu, {
                  amount: kO.pricePerItem
                }), (0, IM.jsx)("small", {
                  children: DO("smpShop:each")
                })]
              }), (0, IM.jsx)(nD.R, {
                loading: IO(HO, uO),
                onClick: () => {
                  MO.act(HO)
                },
                children: DO("smpShop:cancel")
              })]
            }, HO)
          }))
        }) : (0, IM.jsx)(Cu, {
          title: DO("smpShop:noActiveListings"),
          children: DO("smpShop:noActiveListingsHint")
        })]
      })
    }

    function wk(OO) {
      let {
        done: DO,
        of: MO
      } = OO;
      return (0, IM.jsx)("span", {
        className: "SmpProgress",
        children: (0, IM.jsx)("i", {
          style: {
            width: `${Math.min(100,DO/Math.max(1,MO)*100)}%`
          }
        })
      })
    }

    function Ck(OO) {
      var DO, MO, TO;
      let {
        entry: SO,
        choice: HO,
        onChoose: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)(), kO = mu(), {
        key: QO,
        item: LO,
        meta: gO
      } = SO, zO = "dropdown" === (null === (DO = LO.userInput) || void 0 === DO ? void 0 : DO.type) ? LO.userInput.dropdownOptions : [], EO = !0 === gO.processing, PO = null !== gO.creator && (gO.owned > 0 || EO), xO = PO && gO.owned > 0 ? du(zO) : [], XO = null === HO ? 0 : null !== (MO = null === (TO = xO.find((OO => OO.label === HO))) || void 0 === TO ? void 0 : TO.quantity) && void 0 !== MO ? MO : 0;
      return (0, IM.jsxs)(Xu, {
        className: "SmpRow SmpOrderRow",
        children: [(0, IM.jsx)(Eu, {
          item: gO.item
        }), (0, IM.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, IM.jsx)("b", {
            children: (0, IM.jsx)(Tu.d, {
              text: LO.customTitle
            })
          }), (0, IM.jsxs)("small", {
            children: [(0, IM.jsx)(xu, {
              amount: gO.pricePerItem
            }), " ", uO("smpShop:each"), " \xb7", " ", null === gO.creator ? uO("smpShop:you") : (0, IM.jsx)(Tu.d, {
              text: [{
                entityName: gO.creator
              }]
            })]
          }), (0, IM.jsx)(wk, {
            done: gO.delivered,
            of: gO.wanted
          })]
        }), PO ? (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)(Ku, {
            options: xO.map((OO => {
              let {
                label: DO,
                quantity: MO,
                isAll: TO
              } = OO;
              return {
                value: DO,
                label: TO ? uO("smpShop:max", {
                  count: MO
                }) : String(MO)
              }
            })),
            value: HO,
            onChange: IO,
            ariaLabel: uO("smpShop:quantity")
          }), (0, IM.jsxs)(nD.r, {
            loading: kO.isPending(QO) || EO,
            disabled: null === HO,
            onClick: () => {
              kO.act(QO, HO)
            },
            children: [uO("smpShop:deliver"), " ", (0, IM.jsx)(xu, {
              amount: XO * gO.pricePerItem
            })]
          })]
        }) : (0, IM.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === gO.creator ? uO("smpShop:yourOrder") : uO("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Zk() {
      var OO;
      const {
        t: DO
      } = (0, aO.E)(), MO = mu(), SO = null === (OO = MO.shopInfo[MO.categoryKey]) || void 0 === OO ? void 0 : OO.items, HO = Wu(SO, "search"), IO = Wu(SO, "creator"), uO = Yu(SO, "order"), kO = Wu(SO, "empty"), QO = vu(HO, uO.length > 0 || null !== kO), [LO, gO] = (0, TO.useState)(!1), [zO, EO] = (0, TO.useState)({});
      return (0, IM.jsx)(nu, {
        browser: QO,
        recentLabel: DO("smpShop:recentOrders"),
        action: (0, IM.jsx)(nD.r, {
          onClick: () => {
            gO((OO => !OO))
          },
          children: DO("smpShop:createOrder")
        }),
        above: LO && (0, IM.jsx)(uk, {
          mode: "order",
          creator: IO,
          catalogue: QO.catalogue,
          names: QO.names,
          searching: QO.loading,
          prices: [],
          onPickItem: QO.searchFor,
          onClose: () => {
            gO(!1)
          }
        }),
        onBack: () => {
          gO(!1)
        },
        summary: uO.length > 0 && DO(1 === uO.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: uO.length,
          price: gu(Ok(uO, "max"))
        }),
        list: QO.loading ? (0, IM.jsx)(wu, {}) : uO.length > 0 ? (0, IM.jsx)(Fu.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: fu,
          observerUpdateDeps: [uO.length],
          children: uO.map((OO => (0, IM.jsx)(Ck, {
            entry: OO,
            choice: cu(OO.item, zO[OO.key]),
            onChoose: DO => {
              EO({
                ...zO,
                [OO.key]: DO
              })
            }
          }, OO.key)))
        }) : kO ? (0, IM.jsx)(Zu, {
          entry: kO
        }) : (0, IM.jsx)(wu, {
          count: 3
        })
      })
    }

    function Kk() {
      var OO;
      const {
        t: DO
      } = (0, aO.E)(), MO = mu(), TO = Yu(null === (OO = MO.shopInfo[MO.categoryKey]) || void 0 === OO ? void 0 : OO.items, "myOrder");
      return 0 === TO.length ? (0, IM.jsx)("div", {
        className: "SmpScreen",
        children: (0, IM.jsx)(Cu, {
          title: DO("smpShop:noOrders"),
          children: DO("smpShop:noOrdersHint")
        })
      }) : (0, IM.jsx)("div", {
        className: "SmpScreen",
        children: (0, IM.jsx)("div", {
          className: "SmpList",
          children: TO.map((OO => {
            let {
              key: TO,
              item: SO,
              meta: HO
            } = OO;
            const IO = MO.isPending(TO) || !1 === SO.canBuy;
            return (0, IM.jsxs)(Xu, {
              className: "SmpRow",
              children: [(0, IM.jsx)(Eu, {
                item: HO.item,
                amount: HO.collectable
              }), (0, IM.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, IM.jsx)("b", {
                  children: (0, IM.jsx)(Tu.d, {
                    text: SO.customTitle
                  })
                }), (0, IM.jsxs)("small", {
                  children: [(0, IM.jsx)(xu, {
                    amount: HO.pricePerItem
                  }), " ", DO("smpShop:each"), HO.collectable > 0 && ` \xb7 ${DO("smpShop:readyCount",{count:HO.collectable})}`]
                }), (0, IM.jsx)(wk, {
                  done: HO.delivered,
                  of: HO.wanted
                })]
              }), HO.collectable > 0 ? (0, IM.jsx)(nD.m, {
                loading: IO,
                onClick: () => {
                  MO.act(TO)
                },
                children: DO("smpShop:collectCount", {
                  count: HO.collectable
                })
              }) : (0, IM.jsx)(nD.R, {
                loading: IO,
                onClick: () => {
                  MO.act(TO)
                },
                children: DO("smpShop:cancel")
              })]
            }, TO)
          }))
        })
      })
    }
    const Uk = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      sk = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Ak(OO, DO) {
      let MO = !1;
      const TO = {};
      for (const SO in OO) DO(SO, OO[SO]) ? TO[SO] = OO[SO] : MO = !0;
      return MO ? TO : OO
    }

    function Rk(OO) {
      var DO, MO, SO, HO;
      const {
        show: IO,
        shopInfo: uO,
        selectedCategoryKey: kO
      } = OO, {
        t: QO
      } = (0, aO.E)(), LO = null !== kO && void 0 !== kO ? kO : "", gO = iu(uO, LO), zO = null === (DO = uO[LO]) || void 0 === DO ? void 0 : DO.items, EO = null !== gO, [PO, xO] = (0, TO.useState)({}), [XO, pO] = (0, TO.useState)([]), [wO, CO] = (0, TO.useState)(!1), [ZO, KO] = (0, TO.useState)(null), [, UO] = (0, TO.useState)(0), sO = (0, TO.useRef)(0), AO = (0, TO.useRef)({}), RO = (0, TO.useRef)({
        items: zO,
        pending: PO,
        shopInfo: uO,
        active: EO,
        show: IO,
        canAfford: OO.canAfford,
        buy: OO.buy
      });
      RO.current = {
        items: zO,
        pending: PO,
        shopInfo: uO,
        active: EO,
        show: IO,
        canAfford: OO.canAfford,
        buy: OO.buy
      };
      const jO = (0, TO.useCallback)((OO => {
        sO.current++;
        const DO = sO.current;
        pO((MO => [{
          id: DO,
          text: OO
        }, ...MO].slice(0, 8))), KO(DO)
      }), []);
      (0, TO.useEffect)((() => {
        if (null === ZO) return;
        const OO = setTimeout((() => {
          KO(null)
        }), Qu.e);
        return () => {
          clearTimeout(OO)
        }
      }), [ZO]), (0, TO.useEffect)((() => {
        const DO = OO.message;
        if (!DO) return;
        const {
          shopInfo: MO,
          active: TO,
          items: SO
        } = RO.current, HO = null !== DO.categoryKey ? null !== iu(MO, DO.categoryKey) : TO;
        (HO || TO) && jO(DO.text), HO && xO((OO => Ak(OO, (OO => {
          var DO, MO;
          return !Uk.has(null === SO || void 0 === SO || null === (DO = SO[OO]) || void 0 === DO || null === (MO = DO.smp) || void 0 === MO ? void 0 : MO.kind)
        }))))
      }), [OO.message, jO]), (0, TO.useEffect)((() => {
        xO((OO => Ak(OO, ((OO, DO) => Ju(null === zO || void 0 === zO ? void 0 : zO[OO]) === DO.snapshot))))
      }), [uO, zO]);
      const eO = Object.keys(PO).length > 0;
      (0, TO.useEffect)((() => {
        if (!eO) return;
        const OO = setInterval((() => {
          const {
            pending: OO,
            items: DO,
            show: MO
          } = RO.current;
          if (!MO) return;
          UO((OO => OO + 1));
          const TO = Date.now(),
            SO = Object.keys(OO).filter((MO => TO - OO[MO].at >= 12e3 && Ju(null === DO || void 0 === DO ? void 0 : DO[MO]) === OO[MO].snapshot));
          if (0 === SO.length) return;
          const HO = SO.some((MO => {
            var TO, SO;
            return "search" !== (null === DO || void 0 === DO || null === (TO = DO[MO]) || void 0 === TO || null === (SO = TO.smp) || void 0 === SO ? void 0 : SO.kind) || OO[MO].resend
          }));
          for (const IO of SO) AO.current[IO] = TO;
          xO((OO => Ak(OO, (OO => !SO.includes(OO))))), HO && jO(QO("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(OO)
        }
      }), [eO]), (0, TO.useEffect)((() => {
        xO({})
      }), [LO]), (0, TO.useEffect)((() => {
        IO || CO(!1)
      }), [IO]);
      const yO = (0, TO.useCallback)((function(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: TO,
            pending: SO,
            canAfford: HO,
            buy: IO
          } = RO.current, uO = null === TO || void 0 === TO ? void 0 : TO[OO];
          if (!uO || OO in SO || !1 === uO.canBuy) return !1;
          if (!HO(uO, (0, oI.e)(uO, DO))) return !1;
          IO(OO, uO, DO);
          const kO = {
            snapshot: Ju(uO),
            at: Date.now(),
            resend: MO
          };
          return RO.current.pending = {
            ...RO.current.pending,
            [OO]: kO
          }, xO((DO => ({
            ...DO,
            [OO]: kO
          }))), !0
        }), []),
        iO = (0, TO.useMemo)((() => ({
          shopInfo: uO,
          categoryKey: LO,
          canAfford: OO.canAfford,
          isPending: OO => OO in PO,
          gaveUpAt: OO => {
            var DO;
            return null !== (DO = AO.current[OO]) && void 0 !== DO ? DO : 0
          },
          act: yO,
          notify: jO
        })), [uO, LO, OO.canAfford, PO, yO, jO]),
        YO = Math.min(...Object.values(PO).map((OO => OO.at))),
        WO = eO && Date.now() - YO > 1500,
        fO = XO.length > 1,
        NO = null !== (MO = null === (SO = uO[LO]) || void 0 === SO ? void 0 : SO.customTitle) && void 0 !== MO ? MO : LO,
        lO = null === (HO = uO[LO]) || void 0 === HO ? void 0 : HO.description;
      let dO = null;
      return "market" === gO ? dO = (0, IM.jsx)(kk, {}) : "sell" === gO ? dO = (0, IM.jsx)(Lk, {}) : "collect" === gO ? dO = (0, IM.jsx)(pk, {}) : "orders" === gO ? dO = (0, IM.jsx)(Zk, {}) : "myOrders" === gO && (dO = (0, IM.jsx)(Kk, {})), (0, IM.jsx)(Bu.Provider, {
        value: iO,
        children: (0, IM.jsx)("div", {
          className: "SmpShopHost",
          hidden: !EO,
          children: (0, IM.jsxs)("div", {
            className: "SmpShop",
            children: [(0, IM.jsx)("header", {
              className: "SmpHeader",
              children: (0, IM.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, IM.jsxs)("h2", {
                  children: [gO && (0, IM.jsx)(OM.b, {
                    name: sk[gO]
                  }), QO(NO)]
                }), lO && (0, IM.jsx)("p", {
                  children: (0, IM.jsx)(Tu.d, {
                    text: lO
                  })
                })]
              })
            }), (0, IM.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: IO && dO
            }), (0, IM.jsxs)("button", {
              type: "button",
              className: MT()("SmpStatus", {
                SmpStatusWaiting: eO,
                SmpStatusFresh: !eO && null !== ZO,
                SmpStatusHasHistory: fO
              }),
              "aria-live": "polite",
              "aria-expanded": fO ? wO : void 0,
              onClick: () => {
                fO && CO((OO => !OO))
              },
              children: [eO ? (0, IM.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, IM.jsx)(Uu, {}), QO(WO ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : XO[0] ? (0, IM.jsx)("span", {
                className: "SmpStatusText",
                children: (0, IM.jsx)(Tu.d, {
                  text: XO[0].text
                })
              }, XO[0].id) : (0, IM.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: QO("smpShop:ready")
              }), fO && (0, IM.jsx)("small", {
                children: QO("smpShop:recentMessages", {
                  count: XO.length
                })
              })]
            }), wO && fO && (0, IM.jsx)(ST.b, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: XO.map((OO => (0, IM.jsx)("div", {
                children: (0, IM.jsx)(Tu.d, {
                  text: OO.text
                })
              }, OO.id)))
            })]
          })
        })
      })
    }
    var jk = MO(2627),
      ek = MO(9734);
    const yk = "\x1floadout";

    function ik(OO) {
      const DO = [];
      for (const MO in OO) {
        const TO = OO[MO].loadout;
        TO && DO.push({
          categoryKey: MO,
          config: TO
        })
      }
      return DO.sort(((OO, DO) => Yk(OO.config) - Yk(DO.config)))
    }

    function Yk(OO) {
      return "gun" === OO.slot ? 0 : OO.tier
    }

    function Wk(OO) {
      const DO = [];
      for (const MO of (0, Qu.q)(OO)) OO[MO].loadout ? DO.includes(yk) || DO.push(yk) : DO.push(MO);
      return DO
    }

    function fk(OO, DO) {
      const MO = [];
      for (const TO in OO) {
        const SO = OO[TO].loadout;
        (null === SO || void 0 === SO ? void 0 : SO.kind) === DO && MO.push({
          key: TO,
          item: OO[TO],
          meta: SO
        })
      }
      return MO.sort(((OO, DO) => {
        const MO = lk(OO.meta) - lk(DO.meta);
        return 0 !== MO ? MO : OO.meta.free !== DO.meta.free ? OO.meta.free ? -1 : 1 : OO.key.localeCompare(DO.key)
      }))
    }
    const Nk = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function lk(OO) {
      return "gun" === OO.kind ? Nk.indexOf(OO.gunClass) : 0
    }
    const dk = ["damage", "fireRate", "accuracy"];

    function qk(OO, DO) {
      var MO, TO, SO;
      const HO = ek.b[OO];
      if (!HO) return null;
      const IO = {
        ...HO,
        ...DO
      };
      return {
        damage: IO.damage * (null !== (MO = IO.shotPelletCount) && void 0 !== MO ? MO : 1),
        fireRate: hk(IO.fireRate, null !== (TO = IO.burstCount) && void 0 !== TO ? TO : 1, null !== (SO = IO.burstDelay) && void 0 !== SO ? SO : 0),
        accuracy: -(IO.altInaccuracyStanding + IO.altInaccuracyFromShot),
        clipSize: IO.clipSize
      }
    }

    function hk(OO, DO, MO) {
      return 6e4 * DO / (6e4 / OO + (DO - 1) * MO)
    }

    function rk(OO, DO, MO, TO) {
      if ("accuracy" !== OO) return MO <= 0 ? 1 : DO / MO;
      const SO = Math.sqrt(-TO) - Math.sqrt(-MO);
      return SO <= 0 ? 1 : 1 - (Math.sqrt(-DO) - Math.sqrt(-MO)) / SO * .94
    }

    function ck(OO) {
      let {
        iconName: DO
      } = OO;
      return QO.gameBridge.lookup("isItemName", DO) ? (0, IM.jsx)(bI.e, {
        itemName: DO,
        amount: 1
      }) : (0, IM.jsx)(OM.b, {
        name: DO,
        className: "2x"
      })
    }

    function Jk(OO) {
      let {
        currency: DO,
        className: MO,
        iconRef: TO
      } = OO;
      return (0, IM.jsx)("span", {
        ref: TO,
        className: MO,
        style: {
          color: DO.iconColour
        },
        children: (0, IM.jsx)(ck, {
          iconName: DO.icon
        })
      })
    }
    const Bk = {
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

    function mk(OO) {
      let {
        entry: DO,
        stats: MO,
        bars: TO,
        compared: SO,
        buy: HO,
        canAfford: IO,
        currency: uO
      } = OO;
      const {
        t: kO
      } = (0, aO.E)(), {
        meta: QO
      } = DO;
      return (0, IM.jsxs)("div", {
        className: MT()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: QO.equipped,
          LoadoutCardLocked: !QO.unlocked
        }),
        children: [!QO.unlocked && (0, IM.jsx)(OM.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, IM.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, IM.jsx)(bI.e, {
            itemName: QO.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, IM.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, IM.jsx)("b", {
            children: DO.key
          }), (0, IM.jsxs)("small", {
            children: [kO(Bk[QO.gunClass]), MO && (0, IM.jsxs)(IM.Fragment, {
              children: [" \xb7 ", kO("loadoutShop:rounds", {
                count: MO.clipSize
              })]
            })]
          })]
        }), MO && TO && (0, IM.jsx)("div", {
          className: "LoadoutStats",
          children: dk.map((OO => {
            const DO = SO ? function(OO, DO) {
              const MO = Math.max(Math.abs(OO), Math.abs(DO), 1);
              return Math.abs(OO - DO) / MO < .05 ? null : OO > DO ? "better" : "worse"
            }(MO[OO], SO[OO]) : null;
            return (0, IM.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, IM.jsx)("span", {
                children: kO(`loadoutShop:${OO}`)
              }), (0, IM.jsx)("div", {
                className: "LoadoutBar",
                children: (0, IM.jsx)("i", {
                  className: MT()({
                    LoadoutBarBetter: "better" === DO,
                    LoadoutBarWorse: "worse" === DO
                  }),
                  style: {
                    width: 100 * TO[OO] + "%"
                  }
                })
              })]
            }, OO)
          }))
        }), (0, IM.jsx)(tk, {
          entry: DO,
          buy: HO,
          canAfford: IO,
          currency: uO
        })]
      })
    }

    function Fk(OO) {
      let {
        entry: DO,
        buy: MO,
        canAfford: TO,
        currency: SO
      } = OO;
      const {
        meta: HO
      } = DO;
      return (0, IM.jsxs)("div", {
        className: MT()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: HO.equipped,
          LoadoutCardLocked: !HO.unlocked
        }),
        children: [!HO.unlocked && (0, IM.jsx)(OM.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, IM.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, IM.jsx)(OM.b, {
            name: HO.icon
          })
        }), (0, IM.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, IM.jsx)("b", {
            children: DO.key
          }), (0, IM.jsx)("small", {
            children: HO.description
          })]
        }), (0, IM.jsx)(tk, {
          entry: DO,
          buy: MO,
          canAfford: TO,
          currency: SO
        })]
      })
    }

    function tk(OO) {
      let {
        entry: DO,
        buy: MO,
        canAfford: TO,
        currency: SO
      } = OO;
      const {
        t: HO
      } = (0, aO.E)(), {
        meta: IO,
        item: uO
      } = DO, kO = () => {
        MO(DO.key, uO)
      };
      return (0, IM.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [IO.equipped && (0, IM.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, IM.jsx)(OM.b, {
            name: "check"
          }), HO("loadoutShop:equipped")]
        }), IO.unlocked && !IO.equipped && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)("span", {
            className: "LoadoutCardState",
            children: IO.free ? HO("loadoutShop:free") : HO("loadoutShop:owned")
          }), (0, IM.jsx)(nD.f, {
            className: "LoadoutCardButton",
            disabled: !TO,
            onClick: kO,
            children: HO("loadoutShop:equip")
          })]
        }), !IO.unlocked && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsxs)("span", {
            className: MT()("LoadoutPrice", {
              LoadoutPriceShort: !TO
            }),
            children: [SO && (0, IM.jsx)(Jk, {
              currency: SO,
              className: "LoadoutPriceIcon"
            }), uO.cost]
          }), (0, IM.jsx)(nD.m, {
            className: "LoadoutCardButton",
            disabled: !TO,
            onClick: kO,
            children: HO("loadoutShop:unlock")
          })]
        })]
      })
    }

    function vk(OO) {
      let {
        shopInfo: DO,
        selectedCategoryKey: MO,
        selectCategory: SO,
        buy: HO,
        canAfford: IO,
        currencyAmounts: uO
      } = OO;
      const {
        t: kO
      } = (0, aO.E)(), QO = ik(DO), {
        loadout: LO,
        items: gO
      } = DO[MO], zO = OO => IO(OO, (0, oI.e)(OO, null)), EO = {
        buy: (OO, DO) => {
          zO(DO) && HO(OO, DO)
        },
        affordable: zO,
        currencyAmounts: uO
      };
      return (0, IM.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, IM.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, IM.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, IM.jsx)("h2", {
              children: kO("loadoutShop:title")
            }), (0, IM.jsx)("p", {
              children: kO("loadoutShop:subtitle")
            })]
          }), (0, IM.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: QO.map((OO => {
              var HO, IO;
              const {
                config: kO
              } = OO;
              return (0, IM.jsxs)(TO.Fragment, {
                children: ["perk" === kO.slot && (0, IM.jsx)(bk, {
                  points: kO.points,
                  reached: (null !== (HO = null === uO || void 0 === uO || null === (IO = uO[kO.pointsCurrency]) || void 0 === IO ? void 0 : IO.amount) && void 0 !== HO ? HO : 0) >= kO.points
                }), (0, IM.jsx)(Gk, {
                  slot: OO,
                  items: DO[OO.categoryKey].items,
                  selected: OO.categoryKey === MO,
                  onClick: () => {
                    SO(OO.categoryKey)
                  }
                })]
              }, OO.categoryKey)
            }))
          }), (0, IM.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === LO || void 0 === LO ? void 0 : LO.slot) && (0, IM.jsx)(Oa, {
              items: gO,
              ...EO
            }), "perk" === (null === LO || void 0 === LO ? void 0 : LO.slot) && (0, IM.jsxs)(IM.Fragment, {
              children: [(0, IM.jsx)("p", {
                className: "LoadoutPickerNote",
                children: kO("loadoutShop:tierPicker", {
                  tier: LO.tier,
                  points: LO.points
                })
              }), (0, IM.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: fk(gO, "perk").map((OO => (0, IM.jsx)(Fk, {
                  entry: OO,
                  buy: EO.buy,
                  canAfford: zO(OO.item),
                  currency: Vk(uO, OO.item)
                }, OO.key)))
              })]
            })]
          })]
        })
      })
    }

    function Vk(OO, DO) {
      return DO.currency ? null === OO || void 0 === OO ? void 0 : OO[DO.currency] : void 0
    }

    function bk(OO) {
      let {
        points: DO,
        reached: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, IM.jsxs)("div", {
        className: MT()("LoadoutStep", {
          LoadoutStepReached: MO
        }),
        title: TO("loadoutShop:pointsTooltip", {
          points: DO
        }),
        children: [(0, IM.jsx)(OM.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, IM.jsxs)("span", {
          children: [MO && (0, IM.jsx)(OM.b, {
            name: "check"
          }), TO("loadoutShop:points", {
            points: DO
          })]
        })]
      })
    }

    function Gk(OO) {
      let {
        slot: DO,
        items: MO,
        selected: TO,
        onClick: SO
      } = OO;
      const {
        t: HO
      } = (0, aO.E)(), {
        config: IO
      } = DO, uO = "gun" === IO.slot ? nk(fk(MO, "gun")) : nk(fk(MO, "perk")), kO = "gun" === IO.slot ? HO("loadoutShop:gun") : HO("loadoutShop:tier", {
        tier: IO.tier
      });
      return (0, IM.jsxs)("button", {
        type: "button",
        className: MT()("LoadoutSlot", {
          LoadoutSlotSelected: TO,
          LoadoutSlotEmpty: !uO
        }),
        "data-pad-tab": !0,
        "data-pad-selected": TO ? "true" : void 0,
        "aria-pressed": TO,
        onClick: SO,
        children: [(0, IM.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === uO || void 0 === uO ? void 0 : uO.meta.kind) && (0, IM.jsx)(bI.e, {
            itemName: uO.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === uO || void 0 === uO ? void 0 : uO.meta.kind) && (0, IM.jsx)(OM.b, {
            name: uO.meta.icon
          }), !uO && (0, IM.jsx)(OM.b, {
            name: "plus"
          })]
        }), (0, IM.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, IM.jsx)("small", {
            children: kO
          }), (0, IM.jsx)("b", {
            children: uO ? uO.key : HO("gun" === IO.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function nk(OO) {
      var DO;
      return null !== (DO = OO.find((OO => OO.meta.equipped))) && void 0 !== DO ? DO : null
    }

    function Oa(OO) {
      let {
        items: DO,
        buy: MO,
        affordable: TO,
        currencyAmounts: SO
      } = OO;
      const {
        t: HO
      } = (0, aO.E)(), IO = fk(DO, "gun"), uO = nk(IO), kO = {};
      for (const {
          meta: aO
        }
        of IO) {
        const OO = jk.c.get(`${aO.gun}GunStats`),
          DO = qk(aO.gun, OO);
        DO && (kO[aO.gun] = DO)
      }
      const QO = function(OO) {
          const DO = {},
            MO = {};
          for (const SO of dk) {
            DO[SO] = -1 / 0, MO[SO] = 1 / 0;
            for (const TO in OO) DO[SO] = Math.max(DO[SO], OO[TO][SO]), MO[SO] = Math.min(MO[SO], OO[TO][SO])
          }
          const TO = {};
          for (const SO in OO) {
            TO[SO] = {};
            for (const HO of dk) TO[SO][HO] = Math.max(.06, rk(HO, OO[SO][HO], DO[HO], MO[HO]))
          }
          return TO
        }(kO),
        LO = uO ? kO[uO.meta.gun] : void 0,
        [gO, zO] = HO("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, IM.jsxs)(IM.Fragment, {
        children: [uO && (0, IM.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [gO, (0, IM.jsx)("b", {
            className: "LoadoutGold",
            children: uO.key
          }), zO]
        }), (0, IM.jsx)("div", {
          className: "LoadoutGunGrid",
          children: IO.map((OO => (0, IM.jsx)(mk, {
            entry: OO,
            stats: kO[OO.meta.gun],
            bars: QO[OO.meta.gun],
            compared: OO.meta.equipped ? void 0 : LO,
            buy: MO,
            canAfford: TO(OO.item),
            currency: Vk(SO, OO.item)
          }, OO.key)))
        })]
      })
    }
    var Da = MO(2341);
    const Ma = (0, TO.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var Ta = MO(6336),
      Sa = MO(38985);

    function Ha(OO, DO, MO) {
      const TO = OO.filter((OO => OO !== DO));
      return TO.splice(MO, 0, DO), TO
    }

    function Ia(OO, DO) {
      return OO.length === DO.length && OO.every(((OO, MO) => OO === DO[MO]))
    }
    var ua = MO(39e3);

    function ka(OO) {
      let {
        count: DO,
        max: MO,
        canReset: SO,
        onReset: HO,
        onDone: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)(), [kO, QO] = (0, TO.useState)(!1);
      return (0, TO.useEffect)((() => {
        if (!kO) return;
        const OO = window.setTimeout((() => {
          QO(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(OO)
        }
      }), [kO]), (0, IM.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, IM.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: uO("bedwarsShop:editing")
        }), (0, IM.jsxs)(ST.b, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: MT()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: DO >= MO
          }),
          title: uO("bedwarsShop:pinnedCount", {
            pinned: DO,
            max: MO
          }),
          children: [(0, IM.jsx)(OM.b, {
            name: "thumbs-up"
          }), DO, "/", MO]
        }), (0, IM.jsxs)(ST.b, {
          level: 3,
          surface: "raised",
          interactive: SO,
          as: "button",
          type: "button",
          className: MT()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: kO
          }),
          disabled: !SO,
          "aria-label": uO("bedwarsShop:resetQuickBuy"),
          title: uO("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            kO ? (QO(!1), HO()) : QO(!0)
          },
          children: [(0, IM.jsx)(OM.b, {
            name: "rotate-left"
          }), kO && uO("bedwarsShop:resetConfirm")]
        }), (0, IM.jsxs)(ST.b, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: IO,
          children: [(0, IM.jsx)(OM.b, {
            name: "check"
          }), uO("bedwarsShop:done")]
        })]
      })
    }
    var aa = MO(39003),
      Qa = MO(1957);

    function La(OO) {
      let {
        item: DO,
        state: MO,
        currency: TO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)();
      if ((0, Sa.C)(MO)) {
        var HO;
        const OO = null === (HO = DO.bedwars) || void 0 === HO ? void 0 : HO.tiers,
          TO = void 0 !== OO && OO.owned >= OO.total;
        return (0, IM.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, IM.jsx)(OM.b, {
            name: "done" === MO ? "check" : "xmark"
          }), TO && SO("bedwarsShop:max"), !TO && DO.buyButtonText && (0, IM.jsx)(Tu.d, {
            text: DO.buyButtonText
          })]
        })
      }
      return (0, IM.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [TO && (0, IM.jsx)(Jk, {
          currency: TO,
          className: "BedwarsTilePriceIcon"
        }), (0, IM.jsx)("b", {
          children: (0, oI.e)(DO, null)
        }), "short" === MO && (0, IM.jsx)(OM.b, {
          name: "lock"
        })]
      })
    }

    function ga(OO) {
      let {
        paid: DO,
        price: MO
      } = OO;
      return (0, IM.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, IM.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * DO / MO + "%"
          }
        }), (0, IM.jsxs)("b", {
          children: [DO, "/", MO]
        })]
      })
    }

    function za(OO) {
      var DO;
      let {
        item: MO
      } = OO;
      return (0, IM.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, IM.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [MO.image && (0, IM.jsx)(nI, {
            item: MO
          }), (null !== (DO = MO.amount) && void 0 !== DO ? DO : 0) > 1 && (0, IM.jsx)("b", {
            className: "BedwarsTileAmount",
            children: MO.amount
          })]
        })
      })
    }

    function Ea(OO) {
      var DO, MO, SO, HO, IO, uO;
      let {
        itemKey: kO,
        keyCode: QO,
        touch: LO,
        item: gO,
        state: zO,
        currency: EO,
        waiting: PO,
        actions: xO
      } = OO;
      const {
        t: XO
      } = (0, aO.E)(), pO = (0, TO.useRef)(null), wO = (0, TO.useRef)({
        itemKey: kO,
        state: zO,
        actions: xO
      });
      wO.current = {
        itemKey: kO,
        state: zO,
        actions: xO
      };
      const CO = (0, TO.useRef)(null),
        ZO = (0, TO.useRef)(0),
        KO = (0, TO.useRef)(0),
        UO = (0, TO.useRef)(null),
        sO = (0, TO.useRef)(!1),
        AO = !0 === (null === (DO = gO.bedwars) || void 0 === DO ? void 0 : DO.stackable),
        RO = null === (MO = gO.bedwars) || void 0 === MO ? void 0 : MO.board,
        jO = () => {
          var OO, DO;
          window.clearTimeout(ZO.current), window.clearInterval(KO.current), null === (OO = UO.current) || void 0 === OO || OO.abort(), UO.current = null, CO.current = null, null === (DO = pO.current) || void 0 === DO || DO.classList.remove("BedwarsTileHolding")
        };
      (0, TO.useEffect)((() => jO), []);
      const eO = (0, Sa.C)(zO);
      return (0, IM.jsxs)(ST.b, {
        as: "button",
        level: 3,
        interactive: !eO,
        ref: pO,
        type: "button",
        className: MT()("BedwarsTile", `BedwarsTile-${zO}`),
        "data-key-code": null !== QO && void 0 !== QO ? QO : void 0,
        "aria-disabled": eO || void 0,
        "data-pad-repeat": null !== (SO = (0, uu.b)(gO)) && void 0 !== SO ? SO : void 0,
        "data-pad-repeat-wait": PO || void 0,
        onPointerDown: OO => {
          if (OO.button > 0 || (0, Iu.p)(OO.nativeEvent)) return;
          jO(), sO.current = !1, CO.current = {
            x: OO.clientX,
            y: OO.clientY
          };
          const DO = "mouse" !== OO.pointerType;
          ZO.current = window.setTimeout((() => {
            (OO => {
              const DO = pO.current;
              if (!CO.current || !DO) return;
              const MO = AO && "buy" === wO.current.state;
              if ((MO || OO) && (sO.current = !0, OO && wO.current.actions.showTip(wO.current.itemKey, DO), MO && wO.current.actions.attempt(wO.current.itemKey, DO, !1))) {
                DO.classList.add("BedwarsTileHolding");
                const OO = new AbortController;
                window.addEventListener("pointerdown", jO, {
                  capture: !0,
                  signal: OO.signal
                }), window.addEventListener("blur", jO, {
                  signal: OO.signal
                }), document.addEventListener("visibilitychange", jO, {
                  signal: OO.signal
                }), UO.current = OO;
                let MO = 0;
                KO.current = window.setInterval((() => {
                  (++MO > 16 || !wO.current.actions.attempt(wO.current.itemKey, DO, !0)) && jO()
                }), 250)
              }
            })(DO)
          }), 380)
        },
        onPointerMove: OO => {
          const DO = CO.current;
          !DO || sO.current || (0, Qa.c)(DO, OO) || window.clearTimeout(ZO.current)
        },
        onPointerUp: jO,
        onPointerCancel: jO,
        onPointerLeave: OO => {
          jO(), "mouse" === OO.pointerType && xO.showTip(null, null)
        },
        onPointerEnter: OO => {
          "mouse" === OO.pointerType && pO.current && xO.showTip(kO, pO.current)
        },
        onContextMenu: OO => {
          OO.preventDefault()
        },
        onClick: OO => {
          const DO = sO.current && OO.detail > 0;
          OO.detail > 0 && (sO.current = !1), DO || pO.current && xO.attempt(kO, pO.current, !1)
        },
        children: [(QO || LO || gO.badge) && (0, IM.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [QO && (0, IM.jsx)(lH.c, {
            keyCode: QO,
            padHidesKey: !0
          }), LO && (0, IM.jsx)(ST.b, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: OO => {
              OO.stopPropagation()
            },
            onClick: OO => {
              OO.stopPropagation(), xO.showTip(kO, pO.current)
            },
            children: (0, IM.jsx)(OM.b, {
              name: "circle-info"
            })
          }), gO.badge && (0, IM.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, IM.jsx)(Tu.d, {
              text: gO.badge.text
            })
          })]
        }), (null === (HO = gO.bedwars) || void 0 === HO ? void 0 : HO.tiers) && (0, IM.jsx)(aa.e, {
          owned: gO.bedwars.tiers.owned,
          total: gO.bedwars.tiers.total
        }), (0, IM.jsx)(za, {
          item: gO
        }), (0, IM.jsxs)("span", {
          className: "BedwarsTileName",
          children: [RO && XO(`bedwarsShop:${RO}`), !RO && (0, IM.jsx)(Tu.d, {
            text: null !== (IO = gO.customTitle) && void 0 !== IO ? IO : kO
          })]
        }), RO && (0, IM.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, IM.jsx)(Tu.d, {
            text: gO.description
          })
        }), (null === (uO = gO.bedwars) || void 0 === uO ? void 0 : uO.chipIn) && (0, IM.jsx)(ga, {
          paid: gO.bedwars.chipIn.paid,
          price: gO.bedwars.chipIn.price
        }), (0, IM.jsx)(La, {
          item: gO,
          state: zO,
          currency: EO
        })]
      })
    }

    function Pa(OO) {
      OO.animate([{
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

    function xa(OO) {
      var DO, MO;
      let {
        itemKey: TO,
        item: SO,
        className: HO,
        corner: IO,
        extra: uO,
        bar: kO,
        ...aO
      } = OO;
      return (0, IM.jsxs)(ST.b, {
        as: "button",
        level: 3,
        type: "button",
        className: MT()("BedwarsTile", "BedwarsEditTile", HO),
        onContextMenu: OO => {
          OO.preventDefault()
        },
        ...aO,
        children: [(0, IM.jsx)("span", {
          className: "BedwarsTileCorner",
          children: IO
        }), uO, (null === (DO = SO.bedwars) || void 0 === DO ? void 0 : DO.tiers) && (0, IM.jsx)(aa.e, {
          owned: SO.bedwars.tiers.owned,
          total: SO.bedwars.tiers.total
        }), (0, IM.jsx)(za, {
          item: SO
        }), (0, IM.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, IM.jsx)(Tu.d, {
            text: null !== (MO = SO.customTitle) && void 0 !== MO ? MO : TO
          })
        }), kO]
      })
    }

    function Xa(OO) {
      let {
        shopInfo: DO,
        categoryKey: MO,
        editable: SO,
        draft: HO,
        setDraft: IO,
        touch: uO,
        tileStateOf: kO,
        currencyOf: QO,
        keyCodes: LO
      } = OO;
      const {
        t: gO
      } = (0, aO.E)(), zO = SO.maxPins, [EO, PO] = (0, TO.useState)(null), xO = null !== EO && HO.includes(EO) ? EO : null, XO = function(OO) {
        const [DO, MO] = (0, TO.useState)(null), SO = (0, TO.useRef)(null), HO = (0, TO.useRef)(null), IO = (0, TO.useRef)(!1), uO = (0, TO.useRef)(OO);
        return uO.current = OO, (0, TO.useEffect)((() => () => {
          var OO;
          null === (OO = HO.current) || void 0 === OO || OO.abort()
        }), []), {
          dragging: DO,
          ghostRef: SO,
          onPointerDown: (OO, DO) => {
            var TO;
            if (IO.current = !1, DO.button > 0 || (0, Iu.p)(DO.nativeEvent)) return;
            null === (TO = HO.current) || void 0 === TO || TO.abort();
            const kO = new AbortController;
            HO.current = kO;
            const aO = {
                x: DO.clientX,
                y: DO.clientY
              },
              QO = DO.pointerId;
            let LO = !1;
            window.addEventListener("pointermove", (DO => {
              if (DO.pointerId !== QO || !LO && (0, Qa.c)(aO, DO)) return;
              LO || (LO = !0, MO({
                pin: OO,
                x: DO.clientX,
                y: DO.clientY
              }));
              const TO = SO.current;
              TO && (TO.style.left = `${DO.clientX}px`, TO.style.top = `${DO.clientY}px`), uO.current(OO, DO.clientX, DO.clientY)
            }), {
              signal: kO.signal
            });
            const gO = OO => {
              OO.pointerId === QO && (kO.abort(), LO && (IO.current = !0, MO(null)))
            };
            window.addEventListener("pointerup", gO, {
              signal: kO.signal
            }), window.addEventListener("pointercancel", gO, {
              signal: kO.signal
            })
          },
          endsDrag: () => {
            const OO = IO.current;
            return IO.current = !1, OO
          }
        }
      }(((OO, DO, MO) => {
        var TO;
        const SO = null === (TO = document.elementFromPoint(DO, MO)) || void 0 === TO ? void 0 : TO.closest("[data-qb-slot]"),
          uO = SO ? Math.min(Number(SO.dataset.qbSlot), HO.length - 1) : -1; - 1 !== uO && HO[uO] !== OO && IO(Ha(HO, OO, uO))
      })), pO = DO[MO].items;
      if (MO !== SO.categoryKey) return (0, IM.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Sa.K)(pO).map((OO => {
          var DO;
          const MO = pO[OO],
            TO = null === (DO = MO.bedwars) || void 0 === DO ? void 0 : DO.pin,
            SO = void 0 !== TO && HO.includes(TO);
          return (0, IM.jsx)(xa, {
            itemKey: OO,
            item: MO,
            className: MT()({
              BedwarsEditTilePinned: SO,
              BedwarsEditTileOff: void 0 === TO || !SO && HO.length >= zO
            }),
            "aria-disabled": void 0 === TO || void 0,
            "aria-pressed": SO,
            corner: null,
            bar: (0, IM.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, IM.jsx)(OM.b, {
                name: SO ? "check" : "plus"
              }), gO(SO ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: OO => {
              const DO = void 0 === TO ? null : function(OO, DO, MO) {
                return OO.includes(DO) ? OO.filter((OO => OO !== DO)) : OO.length < MO ? [...OO, DO] : null
              }(HO, TO, zO);
              DO ? IO(DO) : Pa(OO.currentTarget)
            }
          }, OO)
        }))
      });
      const wO = function(OO) {
          const DO = new Map;
          for (const {
              categoryKey: TO,
              tab: SO
            }
            of(0, Sa.h)(OO)) {
            if (null === SO || "quickBuy" === SO) continue;
            const HO = OO[TO].items;
            for (const OO in HO) {
              var MO;
              const SO = null === (MO = HO[OO].bedwars) || void 0 === MO ? void 0 : MO.pin;
              void 0 === SO || DO.has(SO) || DO.set(SO, {
                categoryKey: TO,
                itemKey: OO
              })
            }
          }
          return DO
        }(DO),
        CO = HO.flatMap((OO => {
          const MO = wO.get(OO);
          return MO ? [{
            pin: OO,
            ...MO,
            item: DO[MO.categoryKey].items[MO.itemKey]
          }] : []
        })),
        ZO = function(OO) {
          return (0, Sa.K)(OO).filter((DO => {
            var MO;
            return void 0 === (null === (MO = OO[DO].bedwars) || void 0 === MO ? void 0 : MO.pin)
          }))
        }(pO),
        KO = Math.max(0, zO - CO.length),
        UO = XO.dragging && wO.get(XO.dragging.pin),
        sO = OO => {
          null !== xO && IO(Ha(HO, xO, Math.min(OO, HO.length - 1))), PO(null)
        };
      return (0, IM.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [CO.map(((OO, DO) => {
          var MO, TO;
          let {
            pin: SO,
            itemKey: aO,
            item: zO
          } = OO;
          const EO = uO ? null : null !== (MO = LO[DO]) && void 0 !== MO ? MO : null;
          return (0, IM.jsx)(xa, {
            itemKey: aO,
            item: zO,
            className: MT()("BedwarsEditTileMovable", `BedwarsTile-${kO(zO)}`, {
              BedwarsEditTileSelected: xO === SO,
              BedwarsEditTileDragging: (null === (TO = XO.dragging) || void 0 === TO ? void 0 : TO.pin) === SO
            }),
            "data-qb-slot": DO,
            "data-pad-key": `quickBuy-${SO}`,
            "aria-pressed": xO === SO,
            corner: (0, IM.jsxs)(IM.Fragment, {
              children: [EO && (0, IM.jsx)(lH.c, {
                keyCode: EO,
                padHidesKey: !0
              }), uO && (0, IM.jsx)(OM.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, IM.jsx)(ST.b, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": gO("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: OO => {
                OO.stopPropagation()
              },
              onClick: OO => {
                OO.stopPropagation(), PO(null), IO(HO.filter((OO => OO !== SO)))
              },
              children: (0, IM.jsx)(OM.b, {
                name: "xmark"
              })
            }),
            bar: (0, IM.jsx)(La, {
              item: zO,
              state: kO(zO),
              currency: QO(zO)
            }),
            onPointerDown: OO => {
              XO.onPointerDown(SO, OO)
            },
            onClick: () => {
              XO.endsDrag() || (null === xO || xO === SO ? PO(xO === SO ? null : SO) : sO(DO))
            }
          }, SO)
        })), ZO.map(((OO, DO) => {
          var MO;
          const TO = pO[OO],
            SO = uO ? null : null !== (MO = LO[CO.length + DO]) && void 0 !== MO ? MO : null;
          return (0, IM.jsx)(xa, {
            itemKey: OO,
            item: TO,
            className: MT()("BedwarsEditTileLocked", `BedwarsTile-${kO(TO)}`),
            "data-qb-slot": CO.length + DO,
            title: gO("bedwarsShop:luckyLocked"),
            corner: (0, IM.jsxs)(IM.Fragment, {
              children: [SO && (0, IM.jsx)(lH.c, {
                keyCode: SO,
                padHidesKey: !0
              }), TO.badge && (0, IM.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, IM.jsx)(Tu.d, {
                  text: TO.badge.text
                })
              })]
            }),
            extra: (0, IM.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, IM.jsx)(OM.b, {
                name: "lock"
              })
            }),
            bar: (0, IM.jsx)(La, {
              item: TO,
              state: kO(TO),
              currency: QO(TO)
            }),
            onClick: OO => {
              null === xO ? Pa(OO.currentTarget) : sO(HO.length - 1)
            }
          }, OO)
        })), Array.from({
          length: KO
        }, ((OO, DO) => (0, IM.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": CO.length + ZO.length + DO,
          children: (0, IM.jsx)(OM.b, {
            name: "plus"
          })
        }, DO))), XO.dragging && UO && (0, IM.jsx)("span", {
          ref: XO.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: XO.dragging.x,
            top: XO.dragging.y
          },
          children: (0, IM.jsx)(nI, {
            item: DO[UO.categoryKey].items[UO.itemKey]
          })
        })]
      })
    }
    var pa = MO(2631);
    const wa = {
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
      Ca = new Map([
        [pa.j, "shield-halved"],
        [pa.k, "gavel"],
        [pa.o, "hammer"]
      ]);

    function Za(OO) {
      let {
        tabs: DO,
        labels: MO,
        named: TO,
        selectedCategoryKey: SO,
        selectCategory: HO,
        traderDot: IO,
        disabled: uO,
        editKey: kO,
        manageLobby: QO
      } = OO;
      const {
        t: LO
      } = (0, aO.E)();
      return (0, IM.jsxs)("nav", {
        className: MT()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: TO
        }),
        "data-pad-tabs": "2",
        children: [DO.map(((OO, DO) => {
          var kO;
          const {
            categoryKey: aO,
            tab: QO
          } = OO, LO = aO === SO, gO = MO[DO], zO = uO(OO);
          return (0, IM.jsxs)(ST.b, {
            level: 3,
            surface: "raised",
            interactive: !zO,
            as: "button",
            type: "button",
            className: MT()("BedwarsShopTab", {
              BedwarsShopTabSelected: LO
            }),
            "aria-label": TO ? void 0 : gO,
            title: TO ? void 0 : gO,
            "aria-pressed": LO,
            disabled: zO,
            "data-pad-tab": !0,
            "data-pad-selected": LO ? "true" : void 0,
            "data-pad-default-focus": LO && (0, uu.f)(aO) || void 0,
            onClick: () => {
              HO(aO)
            },
            children: [(0, IM.jsx)(OM.b, {
              name: null === QO ? null !== (kO = Ca.get(aO)) && void 0 !== kO ? kO : "list" : wa[QO]
            }), TO && (0, IM.jsx)("span", {
              className: "BedwarsShopTabName",
              children: gO
            }), (0, Sa.D)(QO) && !LO && IO && (0, IM.jsx)(Du.c, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, aO)
        })), kO && (0, IM.jsx)(ST.b, {
          level: 3,
          surface: "raised",
          interactive: !kO.disabled,
          as: "button",
          type: "button",
          className: MT()("BedwarsShopTab", {
            BedwarsShopTabSelected: kO.editing
          }),
          "aria-label": LO(kO.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: LO(kO.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": kO.editing,
          disabled: kO.disabled,
          onClick: kO.toggle,
          children: (0, IM.jsx)(OM.b, {
            name: kO.editing ? "check" : "pen"
          })
        }), QO && (0, IM.jsx)(ST.b, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": LO("lobbyManageEntry:manageLobby"),
          title: LO("lobbyManageEntry:manageLobby"),
          onClick: QO,
          "data-pad-destructive": !0,
          children: (0, IM.jsx)(OM.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function Ka(OO) {
      var DO;
      const MO = function(OO) {
          var DO;
          const MO = (0, Sa.h)(OO).find((OO => {
              let {
                tab: DO
              } = OO;
              return "quickBuy" === DO
            })),
            TO = MO && (null === (DO = OO[MO.categoryKey].bedwars) || void 0 === DO ? void 0 : DO.quickBuy);
          return MO && TO ? {
            categoryKey: MO.categoryKey,
            ...TO
          } : null
        }(OO),
        [SO, HO] = (0, TO.useState)(null),
        IO = (0, TO.useRef)(SO);
      IO.current = SO;
      const uO = null === MO || void 0 === MO ? void 0 : MO.pins,
        kO = (0, TO.useRef)(uO);
      kO.current = uO;
      const [aO, LO] = (0, TO.useState)(null), gO = () => {
        var OO;
        const DO = IO.current;
        if (!DO) return null;
        const MO = null !== (OO = kO.current) && void 0 !== OO ? OO : DO.from;
        return Ia(DO.pins, DO.from) || Ia(DO.pins, MO) ? null : (QO.gameBridge.send("saveBedwarsQuickBuy", {
          pins: DO.pins
        }), MO)
      }, zO = () => {
        const OO = gO();
        OO && LO(OO), HO(null)
      }, EO = null !== MO;
      (0, TO.useEffect)((() => {
        !EO && IO.current && zO()
      }), [EO]), (0, TO.useEffect)((() => () => {
        gO()
      }), []);
      const PO = null !== aO && void 0 !== uO && Ia(uO, aO);
      return aO && !PO && LO(null), {
        editable: MO,
        saving: PO,
        draft: null !== (DO = null === SO || void 0 === SO ? void 0 : SO.pins) && void 0 !== DO ? DO : null,
        setDraft: OO => {
          HO((DO => DO && {
            from: DO.from,
            pins: OO
          }))
        },
        start: () => {
          MO && HO({
            from: MO.pins,
            pins: [...MO.pins]
          })
        },
        finish: zO
      }
    }

    function Ua(OO) {
      let {
        scrollerRef: DO
      } = OO;
      const MO = (0, TO.useRef)(null),
        SO = (0, TO.useRef)(null);
      (0, TO.useEffect)((() => {
        const OO = DO.current,
          TO = MO.current,
          HO = SO.current;
        if (!OO || !TO || !HO) return;
        const IO = () => {
          const DO = OO.clientHeight / Math.max(1, OO.scrollHeight);
          TO.classList.toggle("BedwarsShopScrollbarIdle", OO.scrollHeight - OO.clientHeight <= 1);
          const MO = Math.max(28, Math.round(TO.clientHeight * Math.min(1, DO))),
            SO = Math.max(1, OO.scrollHeight - OO.clientHeight);
          HO.style.height = `${MO}px`, HO.style.transform = `translateY(${Math.round((TO.clientHeight-MO)*OO.scrollTop/SO)}px)`
        };
        IO(), OO.addEventListener("scroll", IO, {
          passive: !0
        });
        const uO = new ResizeObserver(IO);
        return uO.observe(OO), OO.firstElementChild && uO.observe(OO.firstElementChild), () => {
          OO.removeEventListener("scroll", IO), uO.disconnect()
        }
      }), [DO]);
      return (0, IM.jsx)("div", {
        ref: MO,
        className: "BedwarsShopScrollbar",
        onPointerDown: OO => {
          const MO = DO.current,
            TO = SO.current;
          if (!MO || !TO || OO.target !== OO.currentTarget) return;
          const HO = OO.clientY < TO.getBoundingClientRect().top;
          MO.scrollBy({
            top: (HO ? -1 : 1) * MO.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, IM.jsx)(ST.b, {
          level: 2,
          surface: "control",
          ref: SO,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: OO => {
            const TO = DO.current,
              HO = MO.current,
              IO = SO.current;
            if (!TO || !HO || !IO) return;
            OO.preventDefault(), OO.stopPropagation(), IO.setPointerCapture(OO.pointerId);
            const uO = OO.clientY,
              kO = TO.scrollTop,
              aO = (TO.scrollHeight - TO.clientHeight) / Math.max(1, HO.clientHeight - IO.offsetHeight),
              QO = OO => {
                TO.scrollTop = kO + (OO.clientY - uO) * aO
              },
              LO = () => {
                IO.removeEventListener("pointermove", QO), IO.removeEventListener("pointerup", LO), IO.removeEventListener("pointercancel", LO)
              };
            IO.addEventListener("pointermove", QO), IO.addEventListener("pointerup", LO), IO.addEventListener("pointercancel", LO)
          }
        })
      })
    }
    var sa = MO(39017),
      Aa = MO(4584),
      Ra = MO(39008);

    function ja(OO) {
      let {
        currencyAmounts: DO,
        fx: MO,
        onFxEnd: TO
      } = OO;
      return (0, IM.jsx)("div", {
        className: "BedwarsShopWallet",
        children: DO && ea(Object.keys(DO)).map((OO => {
          const SO = DO[OO];
          return SO.hidden ? null : (0, IM.jsx)(ya, {
            currency: OO,
            info: SO,
            fx: MO.filter((DO => DO.currency === OO)),
            onFxEnd: TO
          }, OO)
        }))
      })
    }

    function ea(OO) {
      const DO = OO => {
        const DO = Ra.c.indexOf(OO);
        return -1 === DO ? Ra.c.length : DO
      };
      return [...OO].sort(((OO, MO) => DO(OO) - DO(MO)))
    }

    function ya(OO) {
      var DO;
      let {
        currency: MO,
        info: SO,
        fx: HO,
        onFxEnd: IO
      } = OO;
      const uO = (0, TO.useRef)(null),
        kO = (0, TO.useRef)(null);
      (0, Aa.k)(MO, kO);
      const aO = (0, Aa.o)(MO, SO.amount),
        QO = null === (DO = HO.findLast((OO => null === OO.amount))) || void 0 === DO ? void 0 : DO.id;
      return (0, TO.useEffect)((() => {
        var OO;
        void 0 !== QO && (null === (OO = uO.current) || void 0 === OO || OO.animate([{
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
      }), [QO]), (0, IM.jsxs)(ST.b, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: uO,
        className: MT()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === aO
        }),
        title: MO,
        children: [(0, IM.jsx)(Jk, {
          currency: SO,
          className: "BedwarsShopChipIcon",
          iconRef: kO
        }), (0, IM.jsx)("b", {
          children: (0, sa.b)(aO, 4)
        }), HO.map((OO => (0, IM.jsx)("i", {
          className: null === OO.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            IO(OO.id)
          },
          children: null !== OO.amount && `-${OO.amount}`
        }, OO.id)))]
      })
    }
    const ia = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const Ya = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let Wa = !1;

    function fa() {
      return !Wa
    }
    const Na = ["upgrades", "luckyUpgrades"],
      la = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function da(OO) {
      var DO, MO, SO;
      const {
        shopInfo: HO,
        selectedCategoryKey: IO,
        selectCategory: uO,
        canAfford: kO,
        currencyAmounts: QO,
        awaitingPurchase: LO,
        message: gO,
        renderCategoryRows: EO,
        manageLobby: PO
      } = OO, {
        t: xO
      } = (0, aO.E)(), {
        isTouchScreen: XO
      } = (0, zO.n)(["isTouchScreen"]), pO = !0 === (null === (DO = (0, ua.c)()) || void 0 === DO ? void 0 : DO.goldDot), wO = (0, TO.useContext)(Ma), CO = (0, fS.r)(Sa.f), ZO = (0, Sa.b)(HO, CO), KO = (0, Sa.H)(HO, ZO), UO = (0, Sa.W)(HO, ZO, CO), sO = (0, TO.useRef)(null), AO = (0, TO.useRef)(null), RO = (0, TO.useRef)(null), jO = (0, TO.useRef)(0), [eO, yO] = (0, TO.useState)(null), [iO, YO] = (0, TO.useState)([]), [WO, fO] = (0, TO.useState)([]), NO = Ka(HO), lO = NO.draft, dO = (0, Sa.h)(HO), qO = (0, TO.useRef)(null), hO = dO.map((OO => {
        var DO;
        let {
          categoryKey: MO,
          tab: TO
        } = OO;
        return xO(null === TO ? null !== (DO = HO[MO].customTitle) && void 0 !== DO ? DO : MO : `bedwarsShop:${TO}`)
      })), rO = [...hO, PO && "manageLobby", NO.editable && "editQuickBuy", lO && "editing"].join(), cO = function(OO, DO) {
        const [MO, SO] = (0, TO.useState)(""), [HO, IO] = (0, TO.useState)("measureIcons"), uO = (0, TO.useRef)(0), [kO, aO] = (0, TO.useState)(""), QO = `${MO}|${DO}`, LO = (0, TO.useRef)(null);
        return (0, TO.useLayoutEffect)((() => {
          const DO = OO.current;
          if (!DO) return;
          const MO = new ResizeObserver((() => {
            var OO, MO;
            const TO = DO.querySelector(ia);
            SO(`${DO.offsetWidth}:${null!==(OO=null===TO||void 0===TO?void 0:TO.offsetWidth)&&void 0!==OO?OO:0}x${null!==(MO=null===TO||void 0===TO?void 0:TO.offsetHeight)&&void 0!==MO?MO:0}`)
          }));
          return MO.observe(DO), LO.current = MO, () => {
            MO.disconnect(), LO.current = null
          }
        }), [OO]), (0, TO.useLayoutEffect)((() => {
          var DO;
          const MO = LO.current,
            TO = null === (DO = OO.current) || void 0 === DO ? void 0 : DO.querySelector(ia);
          if (MO && TO) return MO.observe(TO), () => {
            MO.unobserve(TO)
          }
        }), [OO, DO]), (0, TO.useLayoutEffect)((() => {
          IO("measureIcons")
        }), [MO, DO]), (0, TO.useLayoutEffect)((() => {
          const DO = OO.current;
          if (DO && 0 !== DO.offsetWidth)
            if ("measureIcons" === HO) uO.current = DO.offsetHeight, IO("measureNames");
            else if ("measureNames" === HO) {
            aO(QO);
            const OO = DO.querySelector(".BedwarsShopTabs"),
              MO = DO.getBoundingClientRect().right - parseFloat(getComputedStyle(DO).paddingRight),
              TO = DO.scrollWidth > DO.clientWidth + 1 || null !== OO && OO.getBoundingClientRect().right > MO + 1;
            IO(DO.offsetHeight > uO.current || TO ? "icons" : "names")
          }
        }), [HO, MO, OO, QO]), {
          named: "names" === HO || "measureNames" === HO,
          settled: ("names" === HO || "icons" === HO) && kO === QO
        }
      }(qO, rO), JO = function(OO, DO, MO, SO, HO) {
        const [IO, uO] = (0, TO.useState)(""), [kO, aO] = (0, TO.useState)(!1);
        return (0, TO.useLayoutEffect)((() => {
          const DO = OO.current;
          if (!DO) return;
          const MO = new ResizeObserver((() => {
            uO(`${DO.offsetWidth}x${DO.offsetHeight}`)
          }));
          return MO.observe(DO), () => {
            MO.disconnect()
          }
        }), [OO]), (0, TO.useLayoutEffect)((() => {
          aO(!1)
        }), [IO, SO]), (0, TO.useLayoutEffect)((() => {
          const OO = DO.current,
            TO = MO.current;
          !kO && HO && OO && TO && OO.offsetHeight > 0 && TO.offsetHeight > OO.offsetHeight + 1 && aO(!0)
        }), [DO, MO, kO, HO, IO, SO]), kO
      }(sO, AO, RO, `${UO}|${rO}`, cO.settled), BO = null === (MO = dO.find((OO => OO.categoryKey === IO))) || void 0 === MO ? void 0 : MO.tab, mO = (0, Sa.z)(null !== BO && void 0 !== BO ? BO : null), FO = HO[IO].items, tO = (0, Sa.k)(FO), oO = (0, Sa.K)(FO), vO = (0, Sa.S)(HO, IO, CO), VO = OO => kO(OO, (0, oI.e)(OO, null)), bO = OO => OO.currency ? null === QO || void 0 === QO ? void 0 : QO[OO.currency] : void 0, GO = (0, TO.useRef)({
        props: OO,
        items: FO,
        selectedTab: BO
      });
      GO.current = {
        props: OO,
        items: FO,
        selectedTab: BO
      }, (0, TO.useEffect)((() => {
        var OO;
        null === (OO = AO.current) || void 0 === OO || OO.scrollTo({
          top: 0
        }), yO(null)
      }), [IO]), (0, Ta.d)((OO => !XO && la.includes(OO.code) && !OO.ctrlKey && !OO.altKey && !OO.metaKey && !(0, Da.isTypingInInput)()), (OO => {
        var DO, MO;
        (OO.stopPropagation(), OO.repeat) || (null === (DO = AO.current) || void 0 === DO || null === (MO = DO.querySelector(`.BedwarsTile[data-key-code="${OO.code}"]`)) || void 0 === MO || MO.click())
      }));
      const nO = OO => {
          YO((DO => [...DO, OO]))
        },
        OD = {
          attempt: (OO, DO, MO) => {
            const {
              props: TO,
              items: SO,
              selectedTab: HO
            } = GO.current, IO = SO[OO];
            if (!IO) return !1;
            if (MO && TO.awaitingPurchase) return !0;
            const uO = (0, oI.e)(IO, null),
              kO = (0, Sa.O)(IO, TO.canAfford(IO, uO));
            if ("buy" !== kO) return DO.animate([{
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
            }), "short" === kO && IO.currency && nO({
              id: jO.current++,
              currency: IO.currency,
              amount: null
            }), !1;
            TO.buy(OO, IO), DO.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), IO.currency && uO > 0 && nO({
              id: jO.current++,
              currency: IO.currency,
              amount: uO
            });
            const aO = DO.querySelector(".BedwarsTileArtBox");
            if (aO && HO && !Na.includes(HO)) {
              const OO = aO.getBoundingClientRect(),
                DO = {
                  id: jO.current++,
                  item: IO,
                  left: OO.left,
                  top: OO.top,
                  size: OO.width,
                  drop: window.innerHeight - OO.top
                };
              fO((OO => [...OO, DO]))
            }
            return !0
          },
          showTip: (OO, DO) => {
            if (null === OO || null === DO) return void yO(null);
            const MO = DO.getBoundingClientRect();
            yO({
              itemKey: OO,
              left: MO.left + MO.width / 2,
              top: MO.top,
              bottom: MO.bottom
            })
          }
        },
        DD = (OO, DO, MO) => {
          var TO;
          const SO = FO[DO];
          return (0, IM.jsx)(Ea, {
            itemKey: DO,
            keyCode: null !== (TO = la[MO]) && void 0 !== TO ? TO : null,
            touch: XO,
            item: SO,
            state: (0, Sa.O)(SO, VO(SO)),
            currency: bO(SO),
            waiting: LO,
            actions: OD
          }, OO)
        },
        MD = NO.editable,
        TD = MD && {
          editing: null !== lO,
          disabled: NO.saving,
          toggle: () => {
            null === lO ? NO.start() : NO.finish(), uO(MD.categoryKey)
          }
        },
        SD = eO ? FO[eO.itemKey] : void 0;
      ! function(OO, DO) {
        const MO = (0, TO.useRef)(OO);
        MO.current = OO, (0, TO.useEffect)((() => {
          const OO = () => {
            Wa = MO.current, DO(null)
          };
          return window.addEventListener("pointerdown", OO, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", OO, {
              capture: !0
            }), Wa = !1
          }
        }), [DO])
      }(void 0 !== SD, yO);
      const HD = {
        "--bwRows": KO,
        "--bwCols": ZO.columns,
        "--bwTileMinW": `${ZO.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, IM.jsxs)("div", {
        ref: sO,
        className: MT()("BedwarsShopHost", {
          BedwarsShopTouch: XO,
          BedwarsShopScrolls: JO,
          BedwarsShopFullTiles: ZO.fullTiles
        }),
        style: HD,
        children: [(0, IM.jsxs)(ST.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: MT()("BedwarsShop", {
            BedwarsShopEditing: lO
          }),
          children: [(0, IM.jsxs)("header", {
            ref: qO,
            className: "BedwarsShopHead",
            children: [(0, IM.jsx)(Za, {
              tabs: dO,
              labels: hO,
              named: cO.named,
              selectedCategoryKey: IO,
              selectCategory: uO,
              traderDot: pO,
              disabled: OO => {
                let {
                  categoryKey: DO,
                  tab: MO
                } = OO;
                return null !== lO && ! function(OO, DO) {
                  return "quickBuy" === OO || Object.values(DO).some((OO => {
                    var DO;
                    return void 0 !== (null === (DO = OO.bedwars) || void 0 === DO ? void 0 : DO.pin)
                  }))
                }(MO, HO[DO].items)
              },
              editKey: TD,
              manageLobby: PO
            }), lO && MD && TD && (0, IM.jsx)(ka, {
              count: lO.length,
              max: MD.maxPins,
              canReset: !Ia(lO, MD.defaults),
              onReset: () => {
                NO.setDraft([...MD.defaults])
              },
              onDone: TD.toggle
            }), !lO && (0, IM.jsx)(ja, {
              currencyAmounts: QO,
              fx: iO,
              onFxEnd: OO => {
                YO((DO => DO.filter((DO => DO.id !== OO))))
              }
            }), (0, IM.jsx)("div", {
              ref: wO,
              className: "BedwarsShopClose"
            })]
          }), (0, IM.jsxs)(ST.b, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": UO
            },
            children: [(0, IM.jsx)("div", {
              ref: RO,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, IM.jsx)("div", {
              ref: AO,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                yO(null)
              },
              children: (0, IM.jsxs)("div", {
                className: MT()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, Sa.r)(FO)
                }),
                children: [mO && (0, IM.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: EO()
                }), tO.length > 0 && (0, IM.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": tO.length
                  },
                  children: tO.map(((OO, DO) => {
                    let {
                      stat: MO,
                      itemKey: TO
                    } = OO;
                    return DD(MO, TO, DO)
                  }))
                }), lO && MD && !mO && (0, IM.jsx)(Xa, {
                  shopInfo: HO,
                  categoryKey: IO,
                  editable: MD,
                  draft: lO,
                  setDraft: NO.setDraft,
                  touch: XO,
                  tileStateOf: OO => (0, Sa.O)(OO, VO(OO)),
                  currencyOf: bO,
                  keyCodes: la
                }, IO), !lO && !mO && (0, IM.jsx)("div", {
                  className: MT()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== vO
                  }),
                  style: null === vO ? void 0 : {
                    "--bwGridRows": vO
                  },
                  children: oO.map(((OO, DO) => DD(OO, OO, tO.length + DO)))
                })]
              })
            }), (0, IM.jsx)(Ua, {
              scrollerRef: AO
            })]
          }), gO]
        }), eO && SD && (0, IM.jsxs)(ST.b, {
          level: 3,
          surface: "page",
          className: MT()("BedwarsShopTip", {
            BedwarsShopTipBelow: eO.top < 120
          }),
          style: {
            "--bwTipX": `${eO.left}px`,
            top: eO.top < 120 ? eO.bottom : eO.top
          },
          children: [(0, IM.jsx)("b", {
            children: (0, IM.jsx)(Tu.d, {
              text: null !== (SO = SD.customTitle) && void 0 !== SO ? SO : eO.itemKey
            })
          }), (0, IM.jsx)(Tu.d, {
            text: SD.description
          })]
        }), WO.map((OO => (0, IM.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: OO.left,
            top: OO.top,
            width: OO.size,
            height: OO.size,
            "--bwDrop": `${OO.drop}px`
          },
          onAnimationEnd: () => {
            fO((DO => DO.filter((DO => DO.id !== OO.id))))
          },
          children: OO.item.image && (0, IM.jsx)(nI, {
            item: OO.item
          })
        }, OO.id)))]
      })
    }

    function qa(OO) {
      let {
        currency: DO,
        info: MO,
        smaller: SO,
        show: HO
      } = OO;
      const IO = (0, TO.useRef)(null);
      (0, Aa.k)(DO, IO, HO);
      const uO = (0, Aa.o)(DO, MO.amount);
      return (0, IM.jsxs)("div", {
        className: MT()("ShopCurrencyDiv", {
          SmallText: SO
        }),
        children: [(0, IM.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, IM.jsx)("div", {
            ref: IO,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: MO.iconColour
            },
            children: (0, IM.jsx)(ck, {
              iconName: MO.icon
            })
          }), "\xa0", (0, sa.b)(uO, 6)]
        }), void 0 !== MO.subtext && MO.subtext.length > 0 && (0, IM.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, IM.jsx)(Tu.d, {
            text: MO.subtext
          })
        })]
      })
    }
    class ha {
      constructor(OO) {
        this.info = OO
      }
      static fromShopInfo(OO) {
        const DO = {};
        for (const MO in OO) {
          const TO = !0 === OO[MO].redDot && !0 !== OO[MO].forceRemoveRedDot;
          DO[MO] = {
            redDot: TO,
            items: {}
          };
          for (const SO in OO[MO].items) {
            const TO = OO[MO].items[SO],
              HO = !0 === TO.redDot && !0 !== TO.forceRemoveRedDot;
            DO[MO].items[SO] = {
              redDot: HO
            }
          }
        }
        return new ha(DO)
      }
      anyCategoryHasRedDots() {
        for (const OO in this.info)
          if (this.categoryHasRedDot(OO)) return !0;
        return !1
      }
      doesCategoryExist(OO) {
        return !(0, pO.B)(this.info[OO])
      }
      categoryHasRedDot(OO) {
        return !0 === this.info[OO].redDot
      }
      updateCategoryRedDot(OO, DO) {
        this.info[OO].redDot = DO
      }
      doesItemExist(OO, DO) {
        return this.doesCategoryExist(OO) && !(0, pO.B)(this.info[OO].items[DO])
      }
      itemHasRedDot(OO, DO) {
        return !0 === this.info[OO].items[DO].redDot
      }
      updateItemRedDot(OO, DO, MO) {
        this.info[OO].items[DO].redDot = MO
      }
      shallowCopy() {
        return new ha(this.info)
      }
    }

    function ra(OO, DO) {
      return `${OO}\x1f${DO}`
    }

    function ca(OO, DO, MO) {
      const TO = ha.fromShopInfo(OO);
      for (const uO in OO) {
        var SO;
        if (MO.doesCategoryExist(uO)) {
          (null === (SO = DO[uO]) || void 0 === SO ? void 0 : SO.redDot) === OO[uO].redDot && TO.updateCategoryRedDot(uO, MO.categoryHasRedDot(uO));
          for (const SO in OO[uO].items) {
            var HO, IO;
            MO.doesItemExist(uO, SO) && ((null === (HO = DO[uO]) || void 0 === HO || null === (IO = HO.items[SO]) || void 0 === IO ? void 0 : IO.redDot) === OO[uO].items[SO].redDot && TO.updateItemRedDot(uO, SO, MO.itemHasRedDot(uO, SO)))
          }
        }
      }
      return TO
    }

    function Ja(OO, DO, MO, TO, SO) {
      if (null !== DO && !TO) return DO;
      if (null === MO || !OO[MO] || SO && !TO) {
        const DO = (0, Sa.n)(OO);
        return DO.length > 0 ? DO[0] : null
      }
      return MO
    }

    function Ba(OO, DO, MO) {
      if ((0, pO.B)(OO) || 0 === Object.keys(OO).length) return {
        shopInfo: {},
        redDotInfo: ha.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: TO,
        autoSelectCategory: SO
      } = function(OO) {
        const DO = wO.siteUsedData[wO.siteUsed].adConfig.showRewardedAds,
          MO = {};
        let TO = null;
        for (const SO in OO) {
          const HO = OO[SO],
            IO = {};
          let uO = !1;
          for (const OO in HO.items) {
            const MO = HO.items[OO];
            (0, oI.m)(MO, DO) && (IO[OO] = MO, uO = !0)
          }
          uO && (MO[SO] = {
            ...HO,
            items: IO
          }, !0 === HO.autoSelectCategory && (TO = SO))
        }
        return {
          shopInfo: MO,
          autoSelectCategory: TO
        }
      }(OO);
      return {
        shopInfo: TO,
        redDotInfo: ca(TO, DO.shopInfo, DO.redDotInfo),
        selectedCategoryKey: Ja(TO, SO, DO.selectedCategoryKey, MO, (0, Sa.v)(TO) && !(0, Sa.v)(DO.shopInfo))
      }
    }

    function ma(OO, DO, MO, TO, SO) {
      const HO = {},
        IO = (OO, DO, IO, uO) => {
          var kO, aO;
          const QO = ra(OO, DO),
            LO = null !== (kO = MO[QO]) && void 0 !== kO ? kO : MO[DO];
          if (null !== (aO = uO.userInput) && void 0 !== aO && aO.type) switch (uO.userInput.type) {
            case "dropdown": {
              var gO;
              const OO = !LO || !uO.userInput.dropdownOptions.some((OO => (0, oI.g)(OO) === LO)),
                DO = uO.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === IO || void 0 === IO || null === (gO = IO.userInput) || void 0 === gO ? void 0 : gO.type) || JSON.stringify(IO.userInput.dropdownOptions) !== JSON.stringify(uO.userInput.dropdownOptions)),
                MO = uO.userInput,
                TO = !(0, pO.B)(MO.initialValue) && MO.dropdownOptions.some((OO => (0, oI.g)(OO) === MO.initialValue));
              var zO;
              if (OO || DO)
                if (TO) HO[QO] = null !== (zO = uO.userInput.initialValue) && void 0 !== zO ? zO : null;
                else uO.userInput.dropdownOptions.length > 0 ? HO[QO] = (0, oI.g)(uO.userInput.dropdownOptions[0]) : HO[QO] = null;
              else HO[QO] = LO;
              return
            }
            case "text":
            case "number":
              var EO, PO, xO;
              if ((null === IO || void 0 === IO ? void 0 : IO.userInput) !== uO.userInput) HO[QO] = null !== (EO = null !== (PO = uO.userInput.initialValue) && void 0 !== PO ? PO : LO) && void 0 !== EO ? EO : "";
              else HO[QO] = null !== (xO = null !== LO && void 0 !== LO ? LO : uO.userInput.initialValue) && void 0 !== xO ? xO : "";
              return;
            case "color":
              var XO, wO, CO;
              if ((null === IO || void 0 === IO ? void 0 : IO.userInput) !== uO.userInput) HO[QO] = null !== (XO = null !== (wO = uO.userInput.initialValue) && void 0 !== wO ? wO : LO) && void 0 !== XO ? XO : "#000000";
              else HO[QO] = null !== (CO = null !== LO && void 0 !== LO ? LO : uO.userInput.initialValue) && void 0 !== CO ? CO : "#000000";
              return;
            case "player": {
              const OO = (0, oI.j)(TO, SO, uO.userInput);
              return void(LO && OO.includes(LO) ? HO[QO] = LO : HO[QO] = OO.length > 0 ? OO[0] : null)
            }
          }
        };
      for (const kO in OO)
        for (const MO in OO[kO].items) {
          var uO;
          const TO = OO[kO].items[MO];
          IO(kO, MO, null === (uO = DO[kO]) || void 0 === uO ? void 0 : uO.items[MO], TO)
        }
      return HO
    }
    const Fa = (0, TO.memo)((function(OO) {
      let {
        show: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), SO = (0, VT.e)("players", Va), HO = (0, VT.e)("players", ba), IO = (0, ku.b)(), [kO, LO] = (0, TO.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: ha.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), gO = (0, TO.useRef)(""), zO = (0, TO.useRef)(null), PO = (0, TO.useRef)(0), pO = (0, TO.useRef)(void 0), wO = (0, TO.useRef)(null), CO = (0, TO.useRef)(kO), ZO = (0, TO.useRef)(null), KO = (0, TO.useRef)(!1), UO = kO.redDotInfo.anyCategoryHasRedDots(), [sO, AO] = (0, TO.useState)(null), RO = (0, TO.useRef)(!1);
      let jO = !1,
        eO = 0,
        yO = 0;
      if (kO.currencyAmounts) {
        for (const OO in kO.currencyAmounts) {
          var iO;
          const DO = kO.currencyAmounts[OO];
          DO.hidden || (eO++, (null === (iO = DO.subtext) || void 0 === iO ? void 0 : iO.length) > 0 && yO++)
        }
        jO = eO + yO > 4
      }(0, TO.useEffect)((() => {
        iS.k.kL("showShopIconRedDot", UO, !0)
      }), [UO]), (0, TO.useEffect)((() => {
        QO.gameBridge.send("setShopOpen", DO), DO || (clearTimeout(pO.current), LO((OO => OO.awaitingPurchase ? {
          ...OO,
          awaitingPurchase: !1
        } : OO)))
      }), [DO]), (0, TO.useEffect)((() => () => {
        QO.gameBridge.send("setShopOpen", !1), clearTimeout(pO.current)
      }), []), (0, TO.useEffect)((() => {
        var OO;
        CO.current = kO, (0, ua.b)((null !== (OO = ZO.current) && void 0 !== OO ? OO : kO).shopInfo, kO.currencyAmounts)
      }), [kO]), (0, TO.useEffect)((() => {
        if (null === sO) return;
        return (0, Iu.b)("pointerdown", (OO => {
          const DO = OO.target;
          null !== DO && void 0 !== DO && DO.closest(".ShopItem") || AO(null)
        }))
      }), [sO]);
      const YO = OO => {
          LO((DO => ({
            ...DO,
            ...OO
          })))
        },
        WO = OO => {
          var DO;
          clearTimeout(null === (DO = kO.onBoughtInfo) || void 0 === DO ? void 0 : DO.timeout);
          const MO = setTimeout((() => {
            YO({
              onBoughtInfo: null
            })
          }), Qu.e);
          gO.current = OO, YO({
            onBoughtInfo: {
              text: OO,
              timeout: MO,
              categoryKey: zO.current
            }
          })
        },
        fO = OO => {
          const DO = Ba(OO, kO, !0);
          return (0 === Object.keys(DO.shopInfo).length || KO.current && !(0, Sa.v)(DO.shopInfo)) && EO.i.closePage(XO.s.SHOP), {
            ...DO,
            userInputsPerItem: ma(DO.shopInfo, kO.shopInfo, kO.userInputsPerItem, SO, HO)
          }
        },
        NO = () => {
          var OO;
          return null !== (OO = ZO.current) && void 0 !== OO ? OO : kO
        },
        lO = OO => {
          const DO = NO(),
            MO = Ba(OO, DO, !1);
          ZO.current = MO, (0, ua.b)(MO.shopInfo, CO.current.currencyAmounts);
          const TO = MO.redDotInfo.anyCategoryHasRedDots();
          TO !== DO.redDotInfo.anyCategoryHasRedDots() && iS.k.kL("showShopIconRedDot", TO, !0)
        },
        dO = () => {
          const OO = ZO.current;
          null !== OO && (ZO.current = null, LO((DO => {
            const MO = ma(OO.shopInfo, DO.shopInfo, DO.userInputsPerItem, SO, HO);
            return {
              ...DO,
              ...OO,
              userInputsPerItem: MO
            }
          })))
        },
        qO = (OO, DO, MO) => {
          const TO = kO.selectedCategoryKey,
            SO = ra(TO, OO),
            HO = null !== MO && void 0 !== MO ? MO : kO.userInputsPerItem[SO],
            IO = {
              categoryKey: TO,
              itemKey: OO,
              userInput: HO
            };
          if (zO.current = TO, DO.isRewardedAd) {
            if (Date.now() - PO.current < 5e3) return;
            (0, iT.ib)((() => {
              var MO, TO, HO;
              console.log("bought rewarded ad");
              const uO = ZO.current,
                kO = (null !== uO && void 0 !== uO ? uO : CO.current).shopInfo,
                aO = IO.categoryKey ? null === (MO = kO[IO.categoryKey]) || void 0 === MO ? void 0 : MO.items[OO] : null;
              if (!aO || !aO.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (TO = DO.userInput) || void 0 === TO ? void 0 : TO.type) === (null === aO || void 0 === aO || null === (HO = aO.userInput) || void 0 === HO ? void 0 : HO.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: LO,
                userInputsPerItem: gO
              } = CO.current, zO = cO.current;
              IO.userInput = (null === uO ? gO : ma(uO.shopInfo, LO, gO, zO.playerIds, zO.localPlayerId))[SO], QO.gameBridge.send("buyShopItem", IO), DO.onBoughtMessage && WO(DO.onBoughtMessage)
            })), PO.current = Date.now()
          } else {
            QO.gameBridge.send("buyShopItem", IO), YO({
              awaitingPurchase: !0
            }), clearTimeout(pO.current), pO.current = setTimeout((() => {
              wO.current = null, YO({
                awaitingPurchase: !1
              })
            }), 1e3);
            const OO = (0, oI.e)(DO, HO);
            if (wO.current = null, !isNaN(OO) && (0, Qu.j)(kO.currencyAmounts, DO.currency)) {
              0 !== OO && (wO.current = {
                currency: DO.currency,
                amountBefore: kO.currencyAmounts[DO.currency].amount
              });
              const MO = {
                ...kO.currencyAmounts
              };
              MO[DO.currency].amount -= OO, YO({
                currencyAmounts: MO
              })
            }
            DO.onBoughtMessage && WO(DO.onBoughtMessage)
          }
        },
        hO = (OO, DO) => {
          if (null === DO || !OO.shopInfo[DO]) return OO;
          let MO = OO.redDotInfo;
          return MO.categoryHasRedDot(DO) && (MO.updateCategoryRedDot(DO, !1), MO = MO.shallowCopy()), {
            ...OO,
            selectedCategoryKey: DO,
            redDotInfo: MO
          }
        },
        rO = OO => {
          dO(), LO((DO => hO(DO, OO)))
        };
      (0, xO.f)(uu.l, (() => {
        dO(), LO((OO => {
          const DO = (0, uu.p)((0, Sa.n)(OO.shopInfo), OO.selectedCategoryKey, (DO => (0, uu.j)(OO.shopInfo[DO].items)));
          return DO === OO.selectedCategoryKey ? OO : hO(OO, DO)
        }))
      })), (0, xO.f)("showShopFromServer", (OO => {
        let {
          toggle: MO,
          xD: TO
        } = OO;
        const SO = 0 !== Object.keys(NO().shopInfo).length;
        TO && rO(TO), !SO || MO && DO ? EO.i.closePage(XO.s.SHOP) : EO.i.openPage(XO.s.SHOP)
      })), (0, xO.f)(Qu.m, (OO => {
        rO(OO), EO.i.openPage(XO.s.SHOP)
      })), (0, xO.f)("closeShopOnDamaged", (() => {
        DO && EO.i.close()
      })), (0, xO.f)("overShopInfo", (OO => {
        WO(OO)
      })), (0, uO.g)("currencyAmounts", (OO => {
        var DO;
        const MO = wO.current;
        MO && (null === OO || void 0 === OO || null === (DO = OO[MO.currency]) || void 0 === DO ? void 0 : DO.amount) === MO.amountBefore ? YO({
          currencyAmounts: OO
        }) : (wO.current = null, YO({
          currencyAmounts: OO,
          awaitingPurchase: !1
        }))
      })), (0, uO.g)("shopInfo", (OO => {
        DO ? YO({
          ...fO(OO),
          awaitingPurchase: !1
        }) : lO(OO)
      })), (0, TO.useLayoutEffect)((() => {
        DO && (KO.current = (0, Sa.v)(NO().shopInfo), dO())
      }), [DO]);
      const cO = (0, TO.useRef)({
        playerIds: SO,
        localPlayerId: HO
      });
      (0, TO.useEffect)((() => {
        cO.current.playerIds === SO && cO.current.localPlayerId === HO || (cO.current = {
          playerIds: SO,
          localPlayerId: HO
        }, DO ? LO((OO => {
          const DO = fO(OO.shopInfo);
          return {
            ...OO,
            ...DO
          }
        })) : lO(NO().shopInfo))
      }), [SO, HO]);
      const JO = kO.selectedCategoryKey,
        BO = (0, Pk.f)(),
        mO = (OO, DO) => (0, Qu.g)(kO.currencyAmounts, OO, DO),
        FO = (OO, DO) => {
          var MO, TO, SO;
          const HO = ra(JO, OO),
            IO = kO.shopInfo[JO].items[OO],
            uO = BO ? IO : function(OO) {
              var DO, MO, TO, SO, HO;
              const IO = OO.ifHyperRankUnsold;
              if (!IO) return OO;
              return {
                ...OO,
                canBuy: null !== (DO = IO.canBuy) && void 0 !== DO ? DO : OO.canBuy,
                buyButtonText: null !== (MO = IO.buyButtonText) && void 0 !== MO ? MO : OO.buyButtonText,
                customTitle: null !== (TO = IO.customTitle) && void 0 !== TO ? TO : OO.customTitle,
                description: null !== (SO = IO.description) && void 0 !== SO ? SO : OO.description,
                hidden: null !== (HO = IO.hidden) && void 0 !== HO ? HO : OO.hidden
              }
            }(IO);
          if (uO.hidden) return null;
          const aO = kO.userInputsPerItem[HO],
            QO = (0, oI.e)(uO, aO),
            LO = mO(uO, QO),
            gO = uO.enchant,
            zO = gO ? (0, wM.zb)(null !== (MO = uO.customTitle) && void 0 !== MO ? MO : OO, {
              colour: wM.sb[gO.tier]
            }) : null !== (TO = uO.customTitle) && void 0 !== TO ? TO : OO,
            EO = DO => {
              const MO = null !== DO && void 0 !== DO ? DO : aO,
                TO = void 0 !== DO ? (0, oI.e)(uO, DO) : QO;
              mO(uO, TO) && null !== MO && qO(OO, uO, DO);
              let SO = kO.redDotInfo;
              SO.itemHasRedDot(JO, OO) && (SO.updateItemRedDot(JO, OO, !1), SO = SO.shallowCopy()), YO({
                redDotInfo: SO
              })
            };
          return uO.hyperRankOffer && !uO.userInput ? (0, IM.jsx)(Su.e, {
            title: zO,
            buttonText: uO.buyButtonText,
            onClick: () => {
              EO()
            }
          }, HO) : (0, IM.jsxs)(ST.b, {
            level: 3,
            size: "medium",
            interactive: !uO.userInput && LO,
            className: MT()("ShopItem", {
              ShopItemNoInput: !uO.userInput,
              ShopItemNoInputCanBuy: !uO.userInput && LO,
              ShopItemNoInputSelected: uO.isSelected,
              ShopItemEnchant: !!gO
            }),
            "data-pad-focusable": !uO.userInput || void 0,
            "data-pad-unavailable": !uO.userInput && !LO || void 0,
            "data-pad-repeat": null !== (SO = (0, uu.b)(uO)) && void 0 !== SO ? SO : void 0,
            "data-pad-repeat-wait": kO.awaitingPurchase || void 0,
            onClick: () => {
              if (gO && RO.current) {
                if (sO !== HO) return void AO(HO);
                AO(null)
              }
              uO.userInput || EO()
            },
            onPointerDown: OO => {
              gO && (RO.current = (0, VI.r)(OO))
            },
            onPointerEnter: OO => {
              gO && !(0, VI.r)(OO) && AO(HO)
            },
            onPointerLeave: OO => {
              gO && !(0, VI.r)(OO) && AO((OO => OO === HO ? null : OO))
            },
            style: {
              zIndex: Object.keys(kO.shopInfo[JO].items).length - DO
            },
            children: [kO.redDotInfo.itemHasRedDot(JO, OO) && (0, IM.jsx)(Du.c, {
              top: "-6px",
              right: "-6px"
            }), uO.badge && (0, IM.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, IM.jsx)("div", {
                className: MT()("ShopBadgeMain", uO.badge.type),
                children: (0, IM.jsx)(Tu.d, {
                  text: uO.badge.text
                })
              })
            }), (0, IM.jsx)("div", {
              className: "ShopItemLeft",
              children: uO.image && (0, IM.jsx)(nI, {
                item: uO,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, IM.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, IM.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, IM.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, IM.jsx)(Tu.d, {
                    text: zO
                  })
                }), (0, IM.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, IM.jsx)(Tu.d, {
                    text: uO.description
                  })
                })]
              }), uO.userInput && (0, IM.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: OO => {
                  OO.stopPropagation()
                },
                children: [(0, IM.jsx)(oa, {
                  item: uO,
                  currInput: aO,
                  updateInput: DO => {
                    ((OO, DO, MO) => {
                      const TO = ra(OO, DO),
                        SO = {
                          ...kO.userInputsPerItem
                        };
                      SO[TO] = MO, YO({
                        userInputsPerItem: SO
                      })
                    })(JO, OO, DO)
                  },
                  onSubmit: OO => {
                    EO(OO)
                  }
                }), ("dropdown" !== uO.userInput.type || !uO.userInput.autoSubmit) && (0, IM.jsx)(nD.f, {
                  className: "ItemCostButton",
                  disabled: !LO && null !== aO,
                  onClick: () => {
                    EO()
                  },
                  children: (0, IM.jsx)(ta, {
                    item: uO,
                    cost: QO,
                    currencyAmounts: kO.currencyAmounts
                  })
                })]
              })]
            }), !uO.userInput && (0, IM.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, IM.jsx)(ta, {
                item: uO,
                cost: QO,
                currencyAmounts: kO.currencyAmounts
              })
            }), gO && sO === HO && (0, IM.jsxs)(ST.b, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, IM.jsx)(Tu.d, {
                text: zO
              }), (0, IM.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, IM.jsx)(Tu.d, {
                  text: (0, vI.d)("", gO.enchantments, gO.enchantmentData)
                })
              })]
            })]
          }, HO)
        },
        tO = function(OO) {
          for (const DO in OO)
            if (OO[DO].smp) return !0;
          return !1
        }(kO.shopInfo),
        oO = iu(kO.shopInfo, JO),
        vO = function(OO, DO) {
          var MO;
          return !!DO && !(null === (MO = OO[DO]) || void 0 === MO || !MO.loadout)
        }(kO.shopInfo, JO),
        VO = () => {
          (0, au.h)({
            page: (0, au.d)(),
            source: "shop"
          })
        },
        bO = (0, Sa.v)(kO.shopInfo),
        GO = bO && DO,
        nO = () => {
          var OO, MO;
          return (0, IM.jsxs)(IM.Fragment, {
            children: [(null === (OO = kO.shopInfo[JO]) || void 0 === OO ? void 0 : OO.description) && (0, IM.jsx)(ST.b, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, IM.jsx)(Tu.d, {
                text: kO.shopInfo[JO].description
              })
            }), DO && (0, IM.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, Qu.q)(null === (MO = kO.shopInfo[JO]) || void 0 === MO ? void 0 : MO.items).map(((OO, DO) => FO(OO, DO)))
            })]
          })
        },
        OD = (0, IM.jsx)("div", {
          className: MT()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== kO.onBoughtInfo
          }),
          children: (0, IM.jsx)(Tu.d, {
            text: gO.current
          })
        });
      return (0, IM.jsxs)(FI.d, {
        className: MT()("Menu ShopBody", {
          ShopBodyBedwars: GO
        }),
        show: DO,
        children: [GO && kO.shopInfo[JO] && (0, IM.jsx)(da, {
          shopInfo: kO.shopInfo,
          selectedCategoryKey: JO,
          selectCategory: rO,
          buy: qO,
          canAfford: mO,
          currencyAmounts: kO.currencyAmounts,
          awaitingPurchase: kO.awaitingPurchase,
          message: OD,
          renderCategoryRows: nO,
          manageLobby: IO ? VO : null
        }), 0 !== Object.keys(kO.shopInfo).length && !bO && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, IM.jsx)(Mu.b, {
              items: Wk(kO.shopInfo).map((OO => {
                var DO;
                return OO === yk ? {
                  id: OO,
                  title: MO("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: OO,
                  title: MO(null !== (DO = kO.shopInfo[OO].customTitle) && void 0 !== DO ? DO : OO),
                  redDot: kO.redDotInfo.categoryHasRedDot(OO)
                }
              })),
              link: IO ? {
                faIcon: "users-gear",
                title: MO("lobbyManageEntry:manageLobby"),
                onClick: VO
              } : void 0,
              selectedItemId: vO ? yk : JO,
              onClick: OO => {
                OO !== yk ? rO(OO) : vO || rO(ik(kO.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, uu.f)(JO)
            }), (0, IM.jsx)("div", {
              className: "MenuSideBarFooter",
              children: kO.currencyAmounts && Object.keys(kO.currencyAmounts).map((OO => {
                const MO = kO.currencyAmounts[OO];
                return MO.hidden ? null : (0, IM.jsx)(qa, {
                  currency: OO,
                  info: MO,
                  smaller: jO,
                  show: DO
                }, OO)
              }))
            })]
          }), (0, IM.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [tO && (0, IM.jsx)(Rk, {
              show: DO,
              shopInfo: kO.shopInfo,
              selectedCategoryKey: JO,
              buy: (OO, DO, MO) => {
                qO(OO, DO, MO)
              },
              canAfford: mO,
              message: kO.onBoughtInfo
            }), vO && DO && (0, IM.jsxs)(IM.Fragment, {
              children: [OD, (0, IM.jsx)(vk, {
                shopInfo: kO.shopInfo,
                selectedCategoryKey: JO,
                selectCategory: rO,
                buy: qO,
                canAfford: mO,
                currencyAmounts: kO.currencyAmounts
              })]
            }), null === oO && !vO && (0, IM.jsxs)(IM.Fragment, {
              children: [OD, (0, IM.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, IM.jsx)("div", {
                  className: "ShopItemsInner",
                  children: nO()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function ta(OO) {
      let {
        item: DO,
        cost: MO,
        currencyAmounts: TO
      } = OO;
      const SO = !isNaN(MO) && 0 !== MO && (0, Qu.j)(TO, DO.currency);
      let HO = null;
      return DO.buyButtonText ? HO = DO.buyButtonText : SO ? (HO = MO, DO.sell && (HO = -1 * MO), HO = HO.toString()) : 0 === MO ? HO = "Free" : DO.isRewardedAd && (HO = "Watch ad"), (0, pO.B)(HO) || " " === HO ? null : (0, IM.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [SO && (0, IM.jsx)("div", {
          style: {
            color: TO[DO.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, IM.jsx)(ck, {
            iconName: TO[DO.currency].icon
          })
        }), (0, IM.jsx)("div", {
          className: "BuyItemCost",
          children: (0, IM.jsx)(Tu.d, {
            text: HO
          })
        })]
      })
    }

    function oa(OO) {
      let {
        item: DO,
        currInput: MO,
        updateInput: SO,
        onSubmit: HO
      } = OO;
      const {
        t: IO
      } = (0, aO.E)(), uO = (0, TO.useRef)(null);
      if ((0, TO.useEffect)((() => {
          const OO = uO.current;
          OO && OO.value !== MO && document.activeElement !== OO && (OO.value = null !== MO && void 0 !== MO ? MO : "")
        }), [MO]), !DO.userInput) return null;
      let QO = DO.userInput;
      if (kO.featureFlags.sanitizeShopInput && "text" === DO.userInput.type && (QO = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === QO.type || "number" === QO.type) {
        var LO, gO;
        console.assert(void 0 !== MO, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(DO)}`);
        const OO = "text" === QO.type && QO.wordCharsOnly;
        return (0, IM.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, IM.jsx)(MM.b, {
            className: "ShopItemUserInputText",
            placeholderText: IO(QO.placeholderText),
            defaultValue: MO,
            domRef: uO,
            onValueChange: (DO, MO) => {
              !0 === OO && (DO = (0, gD.hb)(DO)), uO.current.value = DO, SO(DO)
            },
            onEnter: HO,
            type: QO.type
          }, (null !== (LO = QO.initialValue) && void 0 !== LO ? LO : "") + (null !== (gO = QO.placeholderText) && void 0 !== gO ? gO : ""))
        })
      }
      if ("dropdown" === QO.type) {
        console.assert(void 0 !== MO, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(DO)}`);
        const OO = QO.autoSubmit;
        return (0, IM.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, IM.jsx)(oT.d, {
            revealOnOpen: !0,
            options: QO.dropdownOptions.map((OO => (0, oI.g)(OO))),
            value: MO,
            onChange: DO => {
              let {
                value: MO
              } = DO;
              SO(MO), OO && HO(MO)
            }
          })
        })
      }
      return "player" === QO.type ? (0, IM.jsx)(va, {
        userInput: QO,
        currInput: MO,
        updateInput: SO
      }) : "color" === QO.type ? (0, IM.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, IM.jsx)("input", {
          type: "color",
          value: MO,
          onChange: OO => {
            SO(OO.target.value)
          }
        })
      }) : null
    }

    function va(OO) {
      let {
        userInput: DO,
        currInput: MO,
        updateInput: TO
      } = OO;
      const SO = (0, VT.i)("players"),
        HO = (0, VT.i)("hiddenPlayerNames"),
        IO = (0, oI.j)(SO.ids, SO.localId, DO);
      return (0, IM.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, IM.jsx)(oT.d, {
          revealOnOpen: !0,
          options: IO.map((OO => {
            const {
              name: DO
            } = SO.byId[OO];
            return {
              value: OO,
              label: null === DO ? "" : (0, Hu.h)(DO, HO)
            }
          })),
          value: MO,
          onChange: OO => {
            let {
              value: DO
            } = OO;
            TO(DO)
          }
        })
      })
    }

    function Va(OO) {
      let {
        ids: DO
      } = OO;
      return DO
    }

    function ba(OO) {
      let {
        localId: DO
      } = OO;
      return DO
    }
    var Ga = MO(38469),
      na = MO(39022),
      OQ = MO(38733);
    const DQ = (0, TO.lazy)((() => Promise.resolve().then((() => MO(7228))).then((OO => OO.inGameUiLoaded().then((() => ({
        default: OO.Lobbyleaderboard
      }))))))),
      MQ = (0, TO.lazy)((() => MO.e(333).then((() => MO(44716))).then((OO => ({
        default: OO.LobbyManageView
      })))));

    function TQ(OO) {
      let {
        show: DO
      } = OO;
      return DO ? (0, IM.jsx)(SQ, {}) : null
    }

    function SQ() {
      const {
        t: OO
      } = (0, aO.E)(), DO = (0, ku.b)();
      return (0, IM.jsxs)(TO.Suspense, {
        fallback: (0, IM.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, IM.jsx)(DM.c, {})
        }),
        children: [DO && (0, IM.jsx)(MQ, {
          leaderboard: (0, IM.jsx)(DQ, {})
        }), !DO && (0, IM.jsxs)(GD.b, {
          bleed: !0,
          children: [(0, IM.jsx)(OQ.b, {
            tabs: [{
              value: "lobby",
              icon: "trophy",
              label: OO("general:lobby")
            }],
            value: "lobby",
            ariaLabel: OO("general:lobby"),
            onChange: () => {}
          }), (0, IM.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, IM.jsx)(na.d, {}), (0, IM.jsx)(DQ, {})]
          })]
        })]
      })
    }
    var HQ = MO(1609),
      IQ = MO(5034),
      uQ = MO(4418);
    const kQ = (0, uQ.e)() ? {
      Label: (0, TO.lazy)((() => Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(324), MO.e(358), MO.e(357)]).then((() => MO(44623))).then((OO => ({
        default: OO.AchievementsTabLabel
      }))))),
      Shown: (0, TO.lazy)((() => Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(324), MO.e(358), MO.e(357)]).then((() => MO(44623))).then((OO => ({
        default: OO.AchievementsTabShown
      })))))
    } : null;
    const aQ = kQ && {
      Label: function(OO) {
        let {
          nameClassName: DO
        } = OO;
        const {
          Label: MO
        } = kQ;
        return (0, IM.jsx)(TO.Suspense, {
          fallback: null,
          children: (0, IM.jsx)(MO, {
            nameClassName: DO
          })
        })
      },
      Shown: function(OO) {
        let {
          children: DO
        } = OO;
        const {
          Shown: MO
        } = kQ;
        return (0, IM.jsx)(TO.Suspense, {
          fallback: DO,
          children: (0, IM.jsx)(MO, {
            children: DO
          })
        })
      }
    };
    var QQ = MO(38749),
      LQ = MO(654),
      gQ = MO(4798),
      zQ = MO(5555),
      EQ = MO(4189),
      PQ = MO(1116),
      xQ = MO(39030);
    const XQ = {
      radius: 50,
      min: 36,
      max: 70
    };

    function pQ() {
      const {
        userContext: OO
      } = (0, HO.d)(), DO = (0, TO.useRef)(null), MO = (0, zQ.e)("pauseMenu"), SO = (0, PQ.e)("(max-aspect-ratio: 2/3)"), [IO, uO] = (0, TO.useState)(!1), kO = (0, TO.useMemo)((() => {
        var DO;
        return {
          name: OO === ID.NULL_USER_CONTEXT ? "" : OO.getPlayerName(),
          ranks: OO.getPlayerRanks(),
          nameColour: null !== (DO = OO.getPlayerCosmetics().nameColour) && void 0 !== DO ? DO : LQ.c
        }
      }), [OO]), aO = OO.getPlayerCosmetics(), QO = JSON.stringify(aO);
      (0, TO.useEffect)((() => {
        var OO;
        null !== (OO = DO.current) && void 0 !== OO && OO.isReady() && DO.current.setAllCosmetics(aO)
      }), [QO]);
      const LO = (0, IM.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, IM.jsx)(EQ.e, {
          cosmetics: aO
        })
      });
      return MO || IO ? (0, IM.jsx)("div", {
        className: "PauseMenuCharacter",
        children: LO
      }) : (0, IM.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, IM.jsx)(gQ.e, {
          ref: DO,
          owner: "pauseMenu",
          nametag: kO,
          zoom: SO ? void 0 : XQ,
          loadingOutfit: aO,
          still: !(0, xQ.w)(aO),
          onReady: () => {
            DO.current.setAllCosmetics(aO)
          },
          onSetupFailed: () => {
            uO(!0)
          }
        })
      })
    }
    var wQ = MO(4272),
      CQ = MO(39039);

    function ZQ(OO) {
      let {
        canInvite: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), {
        shownLobbyName: TO
      } = (0, VT.i)("connectedGame"), SO = (0, CQ.b)();
      return (0, IM.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, IM.jsx)(KQ, {
          gameTitle: SO,
          lobbyName: TO
        }), DO && (0, IM.jsxs)(nD.X, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: wQ.g,
          children: [(0, IM.jsx)(OM.b, {
            name: "user-plus"
          }), MO("general:invite")]
        })]
      })
    }

    function KQ(OO) {
      let {
        gameTitle: DO,
        lobbyName: MO
      } = OO;
      const SO = (0, TO.useRef)(null),
        [HO, IO] = (0, TO.useState)("closed"),
        [uO, kO] = (0, TO.useState)(!1);
      (0, TO.useLayoutEffect)((() => {
        const OO = SO.current,
          DO = new ResizeObserver((() => {
            const DO = Array.from(OO.children).some((OO => OO.scrollWidth > OO.clientWidth));
            kO(DO), DO || IO("closed")
          }));
        return DO.observe(OO), () => {
          DO.disconnect()
        }
      }), [DO, MO]);
      const aO = "closed" !== HO && uO;
      return (0, IM.jsxs)("div", {
        className: MT()("PauseMenuGameNames", {
          Expandable: uO
        }),
        ...uO ? (0, nD.kb)() : {},
        "aria-expanded": uO ? "open" === HO : void 0,
        onClick: uO ? () => {
          IO("open" === HO ? "closing" : "open")
        } : void 0,
        children: [(0, IM.jsxs)("div", {
          ref: SO,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === HO || void 0,
          children: [(0, IM.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === DO && (0, IM.jsx)(DM.c, {}), DO]
          }), MO && (0, IM.jsxs)(IM.Fragment, {
            children: [(0, IM.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, IM.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: MO
            })]
          })]
        }), aO && (0, IM.jsxs)("div", {
          className: MT()("PauseMenuGameNamesFull", {
            Closing: "closing" === HO
          }),
          onAnimationEnd: () => {
            "closing" === HO && IO("closed")
          },
          children: [(0, IM.jsxs)("div", {
            children: [null === DO && (0, IM.jsx)(DM.c, {}), DO]
          }), MO && (0, IM.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: MO
          })]
        })]
      })
    }
    var UQ = MO(1400),
      sQ = MO(1383),
      AQ = MO(3994),
      RQ = MO(4458);

    function jQ() {
      const {
        t: OO
      } = (0, aO.E)();
      return (0, wO.isDiscordClient)() ? (0, IM.jsx)(nD.R, {
        onClick: () => {
          (0, iT.u)()
        },
        children: (0, IM.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, IM.jsx)(OM.b, {
            name: "right-from-bracket"
          }), OO("settingsMenu:exitGame")]
        })
      }) : null
    }

    function eQ() {
      const {
        t: OO
      } = (0, aO.E)(), {
        userContext: DO,
        isUserContextUpdating: MO
      } = (0, HO.d)(), TO = (0, PM.j)({
        enabled: !MO && !DO.isLoggedIn()
      });
      return null === TO || 0 === TO.length ? null : (0, IM.jsx)(nD.f, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          EO.i.openAccountSettings()
        },
        children: (0, IM.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, IM.jsx)(OM.b, {
            name: "triangle-exclamation"
          }), OO("auth:login")]
        })
      })
    }

    function yQ() {
      const {
        t: OO
      } = (0, aO.E)(), {
        userContext: DO,
        isUserContextUpdating: MO
      } = (0, HO.d)();
      return MO ? null : (0, IM.jsx)(nD.f, {
        padKey: "pauseMenu-profile",
        touchPressOn: "pointerup",
        onClick: () => {
          (0, RQ.c)(DO)
        },
        children: (0, IM.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, IM.jsx)(OM.b, {
            name: "user"
          }), (0, IM.jsx)("span", {
            className: "PauseMenuIconName",
            children: OO("general:profile")
          })]
        })
      })
    }

    function iQ() {
      const {
        userContext: OO
      } = (0, HO.d)(), DO = OO.getPlayerCosmetics().profileEffect, MO = DO ? AQ.f[DO] : void 0;
      return (0, IM.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [MO && (0, IM.jsx)(MO, {
          simple: !0
        }), (0, UQ.e)().motion && (0, IM.jsx)(sQ.c, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var YQ = MO(4461);

    function WQ() {
      return (0, IM.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function fQ() {
      const OO = (0, JM.M)(),
        {
          view: DO
        } = (0, ES.v)();
      return {
        shown: (0, ES.p)(DO),
        badge: null !== OO && void 0 !== OO ? OO : "ready" === (null === DO || void 0 === DO ? void 0 : DO.kind) ? "dot" : null
      }
    }

    function NQ(OO) {
      let {
        badge: DO
      } = OO;
      return (0, IM.jsxs)(IM.Fragment, {
        children: ["new" === DO && (0, IM.jsx)(WQ, {}), "dot" === DO && (0, IM.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var lQ = MO(4224),
      dQ = MO(12521);

    function qQ() {
      const {
        gameState: OO
      } = (0, zO.n)(["gameState"]), DO = (0, uO.i)("lobbyLeaderboardInfo"), MO = (0, uO.i)("lobbyManage");
      return (0, dQ.d)(OO, {
        lobbyLeaderboardInfo: DO,
        lobbyManage: MO
      })
    }

    function hQ(OO) {
      let {
        action: DO
      } = OO;
      const {
        isTouchScreen: MO
      } = (0, zO.n)(["isTouchScreen"]), TO = (0, UO.u)();
      return MO && !TO ? null : (0, IM.jsx)(lH.c, {
        className: "PauseMenuKey",
        noaAction: DO,
        padHidesKey: !0
      })
    }

    function rQ(OO) {
      let {
        page: DO,
        icon: MO,
        Button: TO = nD.f,
        className: SO,
        title: HO,
        analyticsClick: IO,
        padDefaultFocus: uO,
        children: kO
      } = OO;
      return (0, IM.jsx)(TO, {
        className: SO,
        title: HO,
        analyticsClick: IO,
        padDefaultFocus: uO,
        padKey: `pauseMenu-${DO}`,
        touchPressOn: "pointerup",
        onClick: () => {
          EO.i.openPage(DO)
        },
        children: (0, IM.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, IM.jsx)(OM.b, {
            name: MO
          }), kO]
        })
      })
    }

    function cQ(OO) {
      let {
        icon: DO,
        name: MO,
        padKey: TO,
        className: SO,
        analyticsClick: HO,
        onClick: IO,
        children: uO
      } = OO;
      return (0, IM.jsxs)(nD.X, {
        className: MT()("PauseMenuIconButton", SO),
        title: MO,
        analyticsClick: HO,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: TO,
        onClick: IO,
        children: [(0, IM.jsx)(OM.b, {
          name: DO
        }), MO && (0, IM.jsx)("span", {
          className: "VisuallyHidden",
          children: MO
        }), uO && (0, IM.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: uO
        })]
      })
    }

    function JQ(OO) {
      let {
        page: DO,
        labelled: MO = !1,
        ...TO
      } = OO;
      return MO ? (0, IM.jsxs)(rQ, {
        page: DO,
        icon: TO.icon,
        className: TO.className,
        title: TO.name,
        analyticsClick: TO.analyticsClick,
        children: [TO.name && (0, IM.jsx)("span", {
          className: "PauseMenuIconName",
          children: TO.name
        }), TO.children]
      }) : (0, IM.jsx)(cQ, {
        ...TO,
        padKey: `pauseMenu-${DO}`,
        onClick: () => {
          EO.i.openPage(DO)
        }
      })
    }

    function BQ(OO) {
      let {
        show: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), {
        gameState: TO
      } = (0, zO.n)(["gameState"]), SO = (0, qI.i)(), HO = fQ(), IO = (0, lQ.x)().length > 0, QO = !!(0, uO.i)("canCustomiseChar"), LO = (0, lQ.w)(), gO = qQ(), PO = (0, lQ.v)(), xO = "inGame" === TO, pO = !xO || QO, wO = aQ && (0, IM.jsx)(JQ, {
        page: XO.G,
        icon: "trophy",
        labelled: !xO,
        children: (0, IM.jsx)(aQ.Label, {
          nameClassName: xO ? "VisuallyHidden" : "PauseMenuIconName"
        })
      }), CO = wO && aQ && (0, IM.jsx)(aQ.Shown, {
        children: wO
      });
      return (0, IM.jsxs)("div", {
        className: MT()("PauseMenuScroll", {
          PauseMenuHub: !xO
        }),
        style: DO ? void 0 : {
          display: "none"
        },
        children: [!xO && (0, IM.jsx)(iQ, {}), (0, IM.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, IM.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, IM.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, IM.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, IM.jsx)(DM.c, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), xO && (0, IM.jsx)(ZQ, {
                canInvite: IO
              })]
            }), xO && (0, IM.jsx)(nD.m, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                EO.i.close(), (0, HQ.p)(HQ.c)
              },
              children: (0, IM.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, IM.jsx)(OM.b, {
                  name: "play"
                }), MO("general:resume")]
              })
            }), HO.shown && (0, IM.jsxs)(rQ, {
              page: XO.s.COSMETIC_SHOP,
              icon: "store",
              Button: nD.G,
              children: [MO("store:title"), (0, IM.jsx)(NQ, {
                badge: HO.badge
              })]
            }), (0, IM.jsx)(rQ, {
              page: XO.s.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !xO,
              children: MO("general:settings")
            }), xO && (0, IM.jsx)(QQ.d, {
              className: "PauseMenuLeave",
              labelClassName: "PauseMenuButtonLabel"
            }), !xO && (0, IM.jsx)(eQ, {}), !xO && (0, IM.jsx)(jQ, {}), (0, IM.jsxs)("div", {
              className: MT()("PauseMenuIconRow", {
                PauseMenuIconRowLabelled: !xO
              }),
              children: [!xO && CO, xO && kO.featureFlags.useSocialFeatures && (0, IM.jsx)(JQ, {
                page: XO.s.SOCIAL,
                icon: "user-group",
                name: MO("socialBar:social"),
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, IM.jsx)(YQ.c, {})
              }), SO && (0, IM.jsx)(JQ, {
                page: XO.s.SEASON_PASS,
                icon: "ticket-perforated",
                name: xO ? (0, IQ.G)(MO, SO.seasonId) : MO("seasonPass:title"),
                className: MT()({
                  PauseMenuChristmasButton: !xO && (0, UQ.e)().theme
                }),
                labelled: !xO
              }), xO && CO, !xO && (0, IM.jsx)(yQ, {}), gO && (0, IM.jsx)(cQ, {
                icon: lQ.q.icon,
                name: MO("general:lobby"),
                padKey: `pauseMenu-${XO.s.LOBBY_LEADERBOARD}`,
                onClick: lQ.q.open
              }), xO && LO && (0, IM.jsx)(cQ, {
                icon: lQ.s.icon,
                name: MO("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: lQ.s.open
              }), xO && PO && (0, IM.jsx)(cQ, {
                icon: PO.icon,
                name: MO("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: PO.open
              })]
            })]
          }), (0, IM.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [DO && (0, IM.jsx)(pQ, {}), pO && (0, IM.jsxs)(rQ, {
              page: XO.s.CUSTOMISATION,
              icon: "shirt",
              children: [MO("general:customize"), (0, IM.jsx)(hQ, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })]
      })
    }
    MO(4610);
    var mQ = MO(4935),
      FQ = MO(2042),
      tQ = MO(4133),
      oQ = MO(4636),
      vQ = MO(1943),
      VQ = MO(4768),
      bQ = MO(4645),
      GQ = MO(4991),
      nQ = MO(3286),
      OL = MO(5151),
      DL = MO(3280),
      ML = MO(7238),
      TL = MO(888),
      SL = MO(3096),
      HL = MO(4654);
    const IL = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
    var uL = MO(3208),
      kL = MO(5147),
      aL = MO(5167),
      QL = MO(5113),
      LL = MO(2056),
      gL = MO(6553),
      zL = MO(5981),
      EL = MO(5543);

    function PL(OO) {
      let {
        wearer: DO
      } = OO;
      return (0, IM.jsx)(EL.c, {
        className: "HyperRankShowcase",
        wearer: DO,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var xL = MO(5082),
      XL = MO(3223);
    const pL = MO.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function wL() {
      (0, XL.g)(pL, {
        lowPriority: !1
      })
    }

    function CL() {
      const {
        t: OO
      } = (0, aO.E)(), [DO, MO] = (0, TO.useState)("starting"), SO = (0, TO.useRef)(null), HO = (0, YT.b)(), IO = (0, TO.useRef)(null), uO = (0, TO.useCallback)((() => {
        const OO = SO.current;
        null !== OO.error && OO.load();
        const DO = OO.play();
        IO.current = DO, DO.catch((OO => {
          (0, gL.b)("Failed to play Super Rank video", OO), HO.current && IO.current === DO && MO("failed")
        }))
      }), [HO]);
      return (0, TO.useEffect)((() => {
        const OO = SO.current;
        let DO;

        function MO() {
          clearTimeout(DO), DO = setTimeout(uO, 3e3)
        }
        return uO(), OO.addEventListener("ended", MO), () => {
          clearTimeout(DO), OO.removeEventListener("ended", MO)
        }
      }), [uO]), (0, IM.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, IM.jsx)("video", {
          ref: SO,
          src: `${HD.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: pL,
          muted: !0,
          playsInline: !0,
          controls: "playing" === DO,
          onPlaying: () => {
            MO("playing")
          },
          onError: () => {
            MO("failed")
          }
        }), ("failed" === DO || "loading" === DO) && (0, IM.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, IM.jsx)(nD.f, {
            ariaLabel: OO("general:play"),
            loading: "loading" === DO,
            onClick: () => {
              MO("loading"), uO()
            },
            touchPressOn: "pointerup",
            children: (0, IM.jsx)(OM.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function ZL(OO) {
      let {
        tierId: DO,
        wearer: MO,
        onBack: TO,
        cta: SO,
        recipient: HO,
        afterCta: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)(), kO = "hyper" === (0, ZM.m)(DO).look;
      return (0, IM.jsxs)("div", {
        className: MT()("StoreSuperRankDetail", {
          StoreHyperRankDetail: kO
        }),
        children: [(0, IM.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, IM.jsx)(nD.b, {
            className: "StoreDetailBackButton",
            onClick: TO,
            padBack: !0,
            showPress: !0,
            children: uO("general:back")
          }), (0, IM.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, IM.jsx)(ZM.g, {
              tierId: DO
            })
          }), HO]
        }), (0, IM.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [kO && (0, IM.jsx)(PL, {
            wearer: MO
          }), !kO && (0, IM.jsx)(CL, {}), (0, IM.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [kO && (0, IM.jsx)(xL.d, {}), !kO && (0, IM.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, IM.jsx)(zL.e, {
                tierId: DO
              })
            }), (0, IM.jsxs)("div", {
              className: "StoreTileActions",
              children: [SO, IO]
            })]
          })]
        })]
      })
    }
    const KL = (0, TO.createContext)(!1);
    var UL = MO(4951);

    function sL() {
      const {
        t: OO
      } = (0, aO.E)();
      return (0, IM.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, IM.jsxs)("li", {
          children: [(0, IM.jsx)(OM.b, {
            name: "check"
          }), (0, IM.jsx)(QL.e, {
            text: OO("store:colourfulNames")
          })]
        }), (0, IM.jsxs)("li", {
          children: [(0, IM.jsx)(OM.b, {
            name: "check"
          }), OO("store:perkCapes")]
        }), (0, IM.jsxs)("li", {
          children: [(0, IM.jsx)(OM.b, {
            name: "check"
          }), OO("store:perkNoAdverts")]
        }), (0, IM.jsxs)("li", {
          children: [(0, IM.jsx)(OM.b, {
            name: "check"
          }), OO("store:perkFriends", {
            count: (0, sM.d)(["super"])
          })]
        })]
      })
    }

    function AL(OO, DO) {
      return 1 === DO ? OO("store:oneDayLeft") : OO("store:daysLeft", {
        days: DO
      })
    }

    function RL(OO) {
      let {
        daysLeft: DO,
        totalDays: MO,
        urgent: TO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)(), HO = MO > 0 ? Math.min(1, Math.max(.03, DO / MO)) : 1;
      return (0, IM.jsxs)("div", {
        className: MT()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: TO
        }),
        children: [(0, IM.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: AL(SO, DO)
        }), (0, IM.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, IM.jsx)("i", {
            style: {
              width: 100 * HO + "%"
            }
          })
        })]
      })
    }

    function jL(OO) {
      var DO;
      let {
        state: MO,
        urgent: SO,
        daysLeft: HO,
        totalDays: IO,
        recipientHasSuperRank: uO,
        busy: kO,
        highlight: QO,
        onOpen: LO,
        onAct: gO,
        onNeedRecipient: zO,
        wearer: EO,
        live: PO,
        portrait: xO,
        half: XO = !1
      } = OO;
      const {
        t: pO
      } = (0, aO.E)(), wO = Date.now(), CO = (0, ZM.t)(wO), ZO = "hyper" === CO.look, KO = ZO ? void 0 : wL, UO = (0, QL.l)(MO), sO = (0, ZM.v)(wO), {
        days: AO
      } = sO.product, RO = pO("store:recipientHasSuperRank", {
        giftDays: AO
      }), jO = null === (DO = GM("subscribed" === MO)) || void 0 === DO ? void 0 : DO.text, eO = ZO && !UO && "subscribed" !== MO && "pending" !== MO && (0, mM.subscriptionsSold)(), [yO, iO] = (0, TO.useState)(!0), YO = (0, TO.useContext)(KL), WO = (0, TO.useRef)(null);
      return (0, UL.b)(WO), (0, IM.jsx)(ST.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: MT()("StoreTile StoreSuperRankTile", {
          StoreTileGift: UO,
          StoreSuperRankTileUrgent: "recharge" === MO && SO,
          StoreSuperRankTileWithChip: uO,
          StoreSuperRankTileGiftReady: "gift" === MO,
          StoreHyperRankTile: ZO,
          StoreHyperRankTileHalf: XO
        }),
        ...(0, QL.i)(pO(CO.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: KO,
        onFocus: KO,
        onClick: LO,
        children: (0, IM.jsxs)("div", {
          className: "StoreTileClip",
          children: [ZO && (0, IM.jsx)(EL.c, {
            className: "StoreHyperRankTileStage",
            wearer: EO,
            active: PO && !YO,
            turnable: !0
          }), !ZO && (0, IM.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${CO.artUrl})`
            }
          }), UO && (0, IM.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, IM.jsxs)("div", {
            className: "StoreTileContent",
            children: [uO && (0, IM.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: RO,
              children: RO
            }), (0, IM.jsx)("div", {
              ref: WO,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, IM.jsx)(ZM.g, {
                tierId: (0, KM.i)(wO).id
              })
            }), UO && (0, IM.jsx)("div", {
              className: "StoreTilePitch",
              children: pO("store:giftPitch", {
                days: AO
              })
            }), "recharge" === MO && (0, IM.jsx)(RL, {
              daysLeft: HO,
              totalDays: IO,
              urgent: SO
            }), jO && (0, IM.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, IM.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: jO
              })
            }), ZO && (0, IM.jsx)(xL.e, {
              portrait: xO,
              summary: XO
            }), !ZO && (0, IM.jsx)(sL, {}), (0, IM.jsxs)("div", {
              className: "StoreTileActions",
              children: [eO && (0, IM.jsx)(OT.e, {
                onOfferedChange: iO
              }), (0, LL.i)(sO.product.tierId, wO) && (0, IM.jsx)(QL.g, {
                state: MO,
                item: "superRank",
                price: sO.price,
                busy: kO,
                highlight: QO,
                quiet: eO && yO,
                onAct: gO,
                onNeedRecipient: zO
              }), "needsRecipient" === MO && (0, IM.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: pO("store:pickRecipientFirst")
              }), "recharge" === MO && SO && (0, IM.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === HO ? pO("store:endsInOneDay") : pO("store:endsInDays", {
                  days: HO
                })
              })]
            })]
          })]
        })
      })
    }
    var eL = MO(2037),
      yL = MO(1366),
      iL = MO(1955),
      YL = MO(2048),
      WL = MO(39046);

    function fL(OO) {
      let {
        character: DO,
        drawn: MO,
        onDrawn: SO
      } = OO;
      const HO = (0, TO.useRef)(null);
      if ((0, TO.useContext)(KL)) return null;
      const IO = (0, WL.e)(DO);
      return (0, IM.jsx)("div", {
        className: MT()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: MO
        }),
        children: (0, IM.jsx)(gQ.e, {
          ref: HO,
          framing: "store",
          turntableFromYaw: MO ? IO.yaw : null,
          loadingCover: MO,
          onReady: () => {
            var OO, MO;
            null === (OO = HO.current) || void 0 === OO || OO.setOrbit(IO), null === (MO = HO.current) || void 0 === MO || MO.setAllCosmetics(YL.e[DO].cosmetics)
          },
          onDrawn: SO
        })
      })
    }
    var NL = MO(4900),
      lL = MO(4908),
      dL = MO(4917),
      qL = MO(5044);
    const hL = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      rL = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function cL(OO) {
      var DO;
      let {
        tile: MO,
        seasonPass: SO,
        canGoLive: HO,
        live: IO,
        busy: uO,
        highlight: kO,
        onLiveStart: QO,
        onLiveEnd: LO,
        onOpen: gO,
        onAct: zO,
        onNeedRecipient: EO
      } = OO;
      const {
        t: PO
      } = (0, aO.E)(), {
        pack: xO,
        state: XO
      } = MO, pO = FQ.c[xO], wO = (0, FQ.e)(xO), CO = (0, uL.n)(xO), ZO = VQ.j[CO], KO = rL.has(CO), {
        tier: UO
      } = pO, sO = (0, dL.e)(xO), AO = "legendary" === UO || "mythic" === UO || "ultra" === UO, RO = (0, TO.useRef)(null);
      (0, iL.b)(RO, "epic" === UO || AO || KO);
      const [jO, eO] = (0, TO.useState)(!1);
      return !IO && jO && eO(!1), (0, IM.jsx)(ST.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: RO,
        className: MT()("StoreCharacterCard", hL[UO], {
          StoreCharacterCardOwned: "owned" === XO || "recipientOwns" === XO,
          StoreCharacterCardGift: (0, QL.l)(XO),
          StoreCharacterCardItem: void 0 === wO
        }),
        onPointerMove: OO => {
          "mouse" !== OO.pointerType || 0 === OO.movementX && 0 === OO.movementY || !HO || IO || void 0 === wO || QO()
        },
        onPointerLeave: LO,
        children: (0, IM.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, IM.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: ZO && (0, IM.jsx)(ZO, {
              simple: !0
            })
          }), AO && (0, IM.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, IM.jsxs)(zM.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, eL.h)({
              kind: "pack",
              pack: xO
            }, Date.now()),
            "data-store-item": xO,
            onClick: OO => {
              (0, yL.e)(OO) && (OO.preventDefault(), gO())
            },
            children: [(0, IM.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, IM.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, IM.jsx)("div", {
                className: MT()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: jO
                }),
                style: {
                  backgroundImage: `url(${(0,uL.x)(xO)})`
                }
              }), IO && void 0 !== wO && (0, IM.jsx)(fL, {
                character: wO,
                drawn: jO,
                onDrawn: () => {
                  eO(!0)
                }
              })]
            }), (0, IM.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (DO = pO.displayName) && void 0 !== DO ? DO : xO
            }), (0, IM.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, IM.jsx)(NL.d, {
                tier: UO
              }), sO && (0, IM.jsxs)("span", {
                className: "StoreTierLabel StoreCharacterAnimated",
                children: [(0, IM.jsx)(OM.b, {
                  name: "film"
                }), PO("packPerks:badgeAnimated")]
              }), null !== SO && (0, IQ.M)(SO, xO) && (0, IM.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: PO("store:inBlockPass", {
                  emoji: SO.emoji
                })
              })]
            })]
          }), (0, IM.jsx)("div", {
            className: "StoreCharacterScrim"
          }), KO && (0, IM.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, IM.jsx)(WQ, {})
          }), (0, IM.jsx)(lL.b, {
            pack: xO,
            iconOnly: !0,
            className: MT()({
              PackAnimatedBadgeBelowOwned: "owned" === XO
            })
          }), "owned" === XO && (0, IM.jsx)("span", {
            className: "StoreCharacterOwned",
            title: PO("general:owned"),
            "aria-label": PO("general:owned"),
            children: (0, IM.jsx)(OM.b, {
              name: "check"
            })
          }), (0, IM.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, IM.jsx)(QL.g, {
              state: XO,
              item: xO,
              price: (0, tQ.f)(xO),
              busy: uO,
              highlight: kO,
              onAct: zO,
              onNeedRecipient: EO
            })
          })]
        })
      })
    }

    function JL(OO) {
      let {
        tiles: DO,
        busy: MO,
        highlightItem: SO,
        onOpen: HO,
        onAct: IO,
        onNeedRecipient: uO,
        livePack: kO,
        setLivePack: aO
      } = OO;
      const [QO] = (0, TO.useState)(SL.k), LO = (0, qL.e)();
      return (0, IM.jsx)("div", {
        className: "StoreCharacterGrid",
        children: DO.map((OO => (0, IM.jsx)(cL, {
          tile: OO,
          seasonPass: LO,
          canGoLive: !QO,
          live: kO === OO.pack,
          busy: MO,
          highlight: SO === OO.pack,
          onLiveStart: () => {
            aO(OO.pack)
          },
          onLiveEnd: () => {
            aO((DO => DO === OO.pack ? null : DO))
          },
          onOpen: () => {
            HO(OO.pack)
          },
          onAct: () => {
            IO(OO.pack)
          },
          onNeedRecipient: uO
        }, OO.pack)))
      })
    }
    const BL = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      mL = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var FL = MO(748);
    const tL = new URLSearchParams(window.location.search).has("storeFeatured"),
      oL = tL || "featured" === FL.b.store_featured_v1;
    var vL = MO(13092),
      VL = MO(9909);
    const bL = (0, TO.memo)((function(OO) {
      let {
        offer: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), {
        data: TO,
        failed: SO
      } = (0, QT.g)(), HO = null !== TO || SO, IO = null !== TO && TO.ownedCores > 0, uO = IO ? nD.i : nD.m;
      return (0, IM.jsx)(ST.b, {
        level: 3,
        size: "medium",
        surface: "content",
        className: "StoreTile StoreMemberCoresTile",
        "data-store-item": "memberCores",
        children: (0, IM.jsxs)("div", {
          className: "StoreTileContent StoreMemberCoresContent",
          children: [(0, IM.jsxs)("div", {
            className: "StoreMemberCoresHead",
            children: [(0, IM.jsx)("div", {
              className: "StoreTilePitch StoreMemberCoresPitch",
              children: MO("memberCores:storePitch")
            }), (0, IM.jsx)("div", {
              className: MT()("StoreTileActions", {
                StoreMemberCoresUnsettled: !HO
              }),
              children: (0, IM.jsx)("div", {
                className: "StoreCta",
                children: (0, IM.jsx)(uO, {
                  to: zT.i,
                  analyticsClick: {
                    id: "store.member_cores",
                    value: IO ? "mine" : "get"
                  },
                  onClick: EO.e,
                  children: (0, IM.jsxs)("span", {
                    className: "StoreCtaLabel",
                    children: [IO && MO("memberCores:title"), !IO && (0, IM.jsxs)(IM.Fragment, {
                      children: [(0, IM.jsx)(xT.f, {}), " ", MO("memberCores:fromMonthly", {
                        price: (0, PT.e)(DO.smallestPlan)
                      })]
                    })]
                  })
                })
              })
            })]
          }), (0, IM.jsx)(VL.d, {
            games: DO.games,
            layout: "card",
            analyticsValue: "game",
            onClick: EO.e
          })]
        })
      })
    }));
    var GL = MO(39052),
      nL = MO(4166),
      Og = MO(39055),
      Dg = MO(4143),
      Mg = MO(4158);

    function Tg() {
      (0, Mg.f)(), UT()
    }

    function Sg() {
      const {
        t: OO
      } = (0, aO.E)();
      return (0, IM.jsxs)(ST.b, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, IM.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, IM.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: Og.f,
            alt: "",
            draggable: !1
          }), (0, IM.jsx)(OM.b, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, IM.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: OO("giftCard:subline")
        }), (0, IM.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, IM.jsxs)(nD.m, {
            className: "GiftCardStoreTileBuy",
            onClick: Dg.c,
            ariaLabel: OO("giftCard:storeTileBuyLabel"),
            children: [OO("general:buy"), " ", (0, IM.jsx)(OM.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, IM.jsx)(nD.X, {
            className: "GiftCardStoreTileRedeem",
            onClick: Tg,
            children: OO("giftCardRedeem:redeem")
          })]
        })]
      })
    }

    function Hg() {
      const {
        t: OO
      } = (0, aO.E)(), DO = (0, XT.g)();
      return null === DO ? null : (0, IM.jsxs)(IM.Fragment, {
        children: [(0, IM.jsx)(GL.b, {
          title: OO("memberCores:planName")
        }), (0, IM.jsx)(bL, {
          offer: DO
        })]
      })
    }

    function Ig(OO) {
      let {
        mountAtOnce: DO,
        children: MO
      } = OO;
      const SO = (0, TO.useRef)(null),
        [HO, IO] = (0, TO.useState)(DO),
        uO = (0, vL.e)();
      return (0, TO.useLayoutEffect)((() => {
        const OO = SO.current;
        OO && OO.getBoundingClientRect().top < OO.parentElement.getBoundingClientRect().bottom && IO(!0)
      }), []), HO || uO ? (0, IM.jsx)(IM.Fragment, {
        children: MO
      }) : (0, IM.jsx)("div", {
        ref: SO
      })
    }

    function ug(OO) {
      const [DO, MO] = (0, TO.useState)(null), [SO, HO] = (0, TO.useState)(OO.hidden);
      return SO !== OO.hidden && (HO(OO.hidden), OO.hidden || MO(null)), (0, IM.jsx)(KL.Provider, {
        value: OO.hidden,
        children: (0, IM.jsx)(kg, {
          ...OO,
          livePack: DO,
          setLivePack: MO
        })
      })
    }
    const kg = (0, TO.memo)(ag, ((OO, DO) => DO.hidden));

    function ag(OO) {
      let {
        layout: DO,
        livePack: MO,
        setLivePack: SO,
        mountAtOnce: HO,
        bundleGift: IO,
        superRankTotalDays: uO,
        busy: kO,
        highlightItem: QO,
        onOpen: LO,
        onAct: gO,
        onNeedRecipient: zO,
        dailyDropTile: EO,
        dealBanner: PO,
        rankWearer: xO,
        portrait: XO,
        memberCoresShown: pO
      } = OO;
      const {
        t: wO
      } = (0, aO.E)(), CO = (0, nL.k)(), ZO = DO.packs.filter((OO => void 0 === (0, FQ.e)(OO.pack) && !(0, FQ.l)(OO.pack))), KO = DO.packs.filter((OO => void 0 !== (0, FQ.e)(OO.pack))), UO = DO.packs.filter((OO => (0, FQ.l)(OO.pack))), {
        featured: sO,
        rest: AO
      } = oL ? function(OO, DO) {
        const MO = new Map(OO.map((OO => [OO.pack, OO]))),
          TO = OO => OO.flatMap((OO => {
            const DO = MO.get(OO);
            return DO ? [DO] : []
          })),
          SO = TO(BL),
          HO = DO ? SO.slice(0, SO.length - SO.length % 2) : SO,
          IO = new Set([...BL, ...mL]),
          uO = OO.filter((OO => !IO.has(OO.pack)));
        return {
          featured: HO,
          rest: [...SO.slice(HO.length), ...TO(mL), ...uO]
        }
      }(KO, XO) : {
        featured: [],
        rest: KO
      }, RO = sO.length > 0, jO = RO && null !== DO.superRank && "hyper" === (0, ZM.t)(Date.now()).look;
      (0, TO.useEffect)((() => {
        !tL && (0, FL.h)("store_featured_v1") && (0, FL.j)("store_featured_v1")
      }), []);
      const eO = null === MO,
        yO = null !== DO.superRank && (0, IM.jsx)(jL, {
          state: DO.superRank.state,
          urgent: DO.superRank.urgent,
          daysLeft: DO.superRankDaysLeft,
          totalDays: uO,
          recipientHasSuperRank: DO.recipientHasSuperRank,
          wearer: xO,
          live: eO,
          portrait: XO,
          half: jO,
          busy: kO,
          highlight: "superRank" === QO,
          onOpen: () => {
            LO("superRank")
          },
          onAct: () => {
            gO("superRank")
          },
          onNeedRecipient: zO
        });
      return (0, IM.jsxs)(IM.Fragment, {
        children: [(0, IM.jsx)(PT.c, {
          className: "StoreSuperGems",
          gift: IO,
          highlightSku: QO,
          leadingTile: EO,
          afterLeadingTile: PO
        }), yO && !jO && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)(GL.b, {
            title: wO("store:rank")
          }), yO]
        }), RO && (0, IM.jsxs)(IM.Fragment, {
          children: [(0, IM.jsx)(GL.b, {
            title: wO("store:featured")
          }), (0, IM.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, IM.jsxs)("div", {
              className: MT()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: jO
              }),
              style: {
                "--featuredCount": sO.length
              },
              children: [jO && yO, (0, IM.jsx)(JL, {
                tiles: sO,
                busy: kO,
                highlightItem: QO,
                onOpen: LO,
                onAct: gO,
                onNeedRecipient: zO,
                livePack: MO,
                setLivePack: SO
              })]
            })
          })]
        }), (0, IM.jsxs)(Ig, {
          mountAtOnce: HO,
          children: [ZO.length > 0 && (0, IM.jsxs)(IM.Fragment, {
            children: [(0, IM.jsx)(GL.b, {
              title: wO("store:bundles")
            }), (0, IM.jsx)("div", {
              className: "StorePackGrid",
              children: ZO.map((OO => (0, IM.jsx)(QL.d, {
                pack: OO.pack,
                state: OO.state,
                busy: kO,
                onOpen: () => {
                  LO(OO.pack)
                },
                onAct: () => {
                  gO(OO.pack)
                },
                onNeedRecipient: zO
              }, OO.pack)))
            })]
          }), (0, IM.jsxs)(Ig, {
            mountAtOnce: HO,
            children: [pO && (0, IM.jsx)(Hg, {}), (0, IM.jsx)(GL.b, {
              title: wO("store:characters")
            }), (0, IM.jsx)(JL, {
              tiles: AO,
              busy: kO,
              highlightItem: QO,
              onOpen: LO,
              onAct: gO,
              onNeedRecipient: zO,
              livePack: MO,
              setLivePack: SO
            }), UO.length > 0 && (0, IM.jsxs)(IM.Fragment, {
              children: [(0, IM.jsx)(GL.b, {
                title: wO("store:premiumItems")
              }), (0, IM.jsx)(JL, {
                tiles: UO,
                busy: kO,
                highlightItem: QO,
                onOpen: LO,
                onAct: gO,
                onNeedRecipient: zO,
                livePack: MO,
                setLivePack: SO
              })]
            }), CO && (0, IM.jsxs)(IM.Fragment, {
              children: [(0, IM.jsx)(GL.b, {
                title: wO("giftCard:storeTileTitle")
              }), (0, IM.jsx)(Sg, {})]
            })]
          })]
        })]
      })
    }
    var Qg = MO(38426),
      Lg = MO(4151);

    function gg(OO) {
      let {
        giftName: DO,
        onChooseRecipient: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return DO ? (0, IM.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: TO("store:giftFor", {
          name: DO
        }),
        children: [nQ.b, " ", TO("store:giftFor", {
          name: DO
        })]
      }) : (0, IM.jsxs)("div", {
        ...(0, nD.kb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: MO,
        children: [nQ.b, " ", TO("store:chooseRecipient")]
      })
    }

    function zg(OO) {
      return (0, KM.e)(Date.now()) ? (0, IM.jsx)(Pg, {
        ...OO
      }) : (0, IM.jsx)(Eg, {
        ...OO
      })
    }

    function Eg(OO) {
      let {
        state: DO,
        wearer: MO,
        mode: TO,
        giftName: SO,
        busy: HO,
        highlight: IO,
        purchaseError: uO,
        onBack: kO,
        onChooseRecipient: QO,
        onAct: LO
      } = OO;
      const {
        t: gO
      } = (0, aO.E)(), zO = GM("gift" !== TO);
      return (0, IM.jsx)(ZL, {
        tierId: CM.o.id,
        wearer: MO,
        onBack: kO,
        recipient: "gift" === TO && (0, IM.jsx)(gg, {
          giftName: SO,
          onChooseRecipient: QO
        }),
        cta: (0, IM.jsx)(QL.g, {
          state: DO,
          item: "superRank",
          price: (0, ZM.v)(Date.now()).price,
          busy: HO,
          highlight: IO,
          onAct: LO,
          onNeedRecipient: QO
        }),
        afterCta: (0, IM.jsxs)(IM.Fragment, {
          children: [zO && (0, IM.jsx)("span", {
            className: "StoreTileNote",
            children: zO.text
          }), (null === zO || void 0 === zO ? void 0 : zO.manageUrl) && (0, IM.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: zO.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: OO => {
              (0, Lg.g)(OO, zO.manageUrl)
            },
            children: gO("payments:manageSubscription")
          }), uO && (0, IM.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: gO(uO)
          })]
        })
      })
    }

    function Pg(OO) {
      let {
        state: DO,
        daysLeft: MO,
        wearer: SO,
        mode: HO,
        giftName: IO,
        busy: uO,
        highlight: kO,
        purchaseError: QO,
        onBack: LO,
        onChooseRecipient: gO,
        onAct: zO
      } = OO;
      const {
        t: EO
      } = (0, aO.E)(), PO = Date.now(), xO = "gift" !== HO, XO = xO && "subscribed" === DO, pO = xO && !XO && "pending" !== DO && (0, mM.subscriptionsSold)(), [wO, CO] = (0, TO.useState)(!0);
      return (0, IM.jsx)(ZL, {
        tierId: CM.d.id,
        wearer: SO,
        onBack: LO,
        recipient: !xO && (0, IM.jsx)(gg, {
          giftName: IO,
          onChooseRecipient: gO
        }),
        cta: (0, IM.jsxs)(IM.Fragment, {
          children: ["recharge" === DO && MO > 0 && (0, IM.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: AL(EO, MO)
          }), pO && (0, IM.jsx)(OT.e, {
            onOfferedChange: CO
          }), xO && (0, IM.jsx)(cM, {}), !XO && (0, LL.i)(CM.d.id, PO) && (0, IM.jsx)(QL.g, {
            state: DO,
            item: "superRank",
            price: (0, ZM.v)(PO).price,
            busy: uO,
            highlight: kO,
            quiet: pO && wO,
            onAct: zO,
            onNeedRecipient: gO
          })]
        }),
        afterCta: QO && (0, IM.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: EO(QO)
        })
      })
    }
    var xg = MO(4783);
    var Xg = MO(4518);

    function pg(OO) {
      let {
        state: DO,
        view: MO,
        claiming: SO,
        onOpen: HO
      } = OO;
      const {
        t: IO
      } = (0, aO.E)(), uO = (0, TO.useRef)(null), kO = "ready" === MO.kind;
      return (0, iL.b)(uO, kO), (0, IM.jsxs)(ST.b, {
        level: 3,
        ref: uO,
        className: MT()("DailyDropTile", {
          DailyDropTileReady: kO
        }),
        children: [kO && (0, IM.jsx)(Du.c, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, IM.jsx)("div", {
          className: "DailyDropTileTitle",
          children: IO("dailyDrop:name")
        }), (0, IM.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, IM.jsx)(Xg.d, {
            className: "DailyDropTileBlock"
          }), (0, IM.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, IM.jsx)("span", {
              children: IO("dailyDrop:basicItems")
            }), " ", (0, IM.jsx)("span", {
              children: IO("dailyDrop:collected", {
                count: DO.collected.length,
                total: DO.total
              })
            })]
          })]
        }), "ready" === MO.kind && (0, IM.jsx)(nD.m, {
          className: "DailyDropTileOpen",
          onClick: HO,
          loading: SO,
          children: IO("dailyDrop:open")
        }), "waiting" === MO.kind && (0, IM.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: IO("dailyDrop:nextIn", {
            count: MO.hours
          })
        })]
      })
    }
    var wg = MO(3269);
    const Cg = Math.PI / 180;

    function Zg(OO) {
      return OO / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Kg(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const TO = (OO / (2 * Math.PI / MO) % MO + MO) % MO;
      let SO = null,
        HO = 1 / 0;
      for (let IO = 0; IO < MO; IO++) {
        if (!DO[IO]) continue;
        const OO = Math.abs(IO - TO),
          uO = Math.min(OO, MO - OO);
        uO < HO && (SO = IO, HO = uO)
      }
      return SO
    }

    function Ug(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const TO = Kg(OO, DO, MO);
      if (null === TO) return OO;
      const SO = Zg(TO, MO) - OO;
      return OO + SO - 2 * Math.PI * Math.round(SO / (2 * Math.PI))
    }
    const sg = 32;

    function Ag(OO) {
      if (0 === OO.width || 0 === OO.height) return !0;
      const DO = document.createElement("canvas");
      DO.width = sg, DO.height = sg;
      const MO = DO.getContext("2d", {
        willReadFrequently: !0
      });
      if (!MO) return !0;
      MO.drawImage(OO, 0, 0, sg, sg);
      const {
        data: TO
      } = MO.getImageData(0, 0, sg, sg);
      for (let SO = 3; SO < TO.length; SO += 4)
        if (TO[SO] > 0) return !1;
      return !0
    }

    function Rg(OO) {
      OO.width = 0, OO.height = 0
    }

    function jg() {
      return "hidden" === document.visibilityState
    }
    async function eg(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (jg() ? new Promise((OO => {
          const DO = () => {
            jg() || (document.removeEventListener("visibilitychange", DO), OO())
          };
          document.addEventListener("visibilitychange", DO)
        })) : Promise.resolve());
        const MO = Math.min(DO(), 1e3);
        if (MO <= 0) return null;
        const TO = await OO.captureFrame(MO);
        if (null !== TO || !jg()) return null !== TO && Ag(TO) ? (Rg(TO), null) : TO
      }
    }
    async function yg(OO, DO) {
      const MO = performance.now();
      let TO = 0,
        SO = jg() ? MO : null;
      const HO = () => {
          jg() ? SO ??= performance.now() : null !== SO && (TO += performance.now() - SO, SO = null)
        },
        IO = () => {
          const OO = performance.now();
          return 3e3 - (OO - MO - TO - (null === SO ? 0 : OO - SO))
        };
      document.addEventListener("visibilitychange", HO);
      try {
        let MO = await eg(OO);
        for (; null === MO && DO() && IO() > 0;) MO = await eg(OO, IO);
        return MO
      } finally {
        document.removeEventListener("visibilitychange", HO)
      }
    }

    function ig(OO) {
      let {
        cosmetics: DO
      } = OO;
      return (0, IM.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, IM.jsx)(EQ.e, {
          cosmetics: DO
        })
      })
    }

    function Yg(OO) {
      let {
        worn: DO,
        lD: MO,
        dD: SO,
        prompting: HO,
        className: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)(), kO = (0, TO.useRef)(null), [QO, LO] = (0, TO.useState)(null), [gO, zO] = (0, TO.useState)(!1), EO = (0, TO.useMemo)((() => ({
        ...DO,
        [MO]: SO
      })), [DO, MO, SO]), PO = (0, TO.useRef)([]), xO = (0, TO.useRef)(null), XO = (0, TO.useRef)(0), pO = (0, TO.useRef)(null), wO = (0, TO.useRef)(!0), CO = (0, TO.useCallback)((() => {
        const OO = xO.current,
          DO = PO.current,
          MO = Kg(XO.current, DO),
          TO = null === MO ? null : DO[MO],
          SO = null === OO || void 0 === OO ? void 0 : OO.getContext("2d");
        OO && TO && SO && (OO.width === TO.width && OO.height === TO.height || (OO.width = TO.width, OO.height = TO.height), SO.clearRect(0, 0, OO.width, OO.height), SO.drawImage(TO, 0, 0))
      }), []);
      async function ZO(OO, DO) {
        const MO = performance.now(),
          TO = () => kO.current === OO;
        let SO = 0;
        for (const HO of function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const DO = [],
              MO = new Set;
            for (let TO = OO / 2; TO >= 1 && Number.isInteger(TO); TO /= 2)
              for (let SO = 0; SO < OO; SO += TO) MO.has(SO) || (MO.add(SO), DO.push(SO));
            for (let TO = 0; TO < OO; TO++) MO.has(TO) || DO.push(TO);
            return DO
          }()) {
          if (!TO()) break;
          OO.turnCamera(Zg(HO));
          const MO = 0 === HO ? await yg(DO, TO) : await eg(DO);
          if (!TO()) {
            null !== MO && Rg(MO);
            break
          }
          if (null !== MO) PO.current[HO] = MO, SO++, 0 === HO && LO("stills");
          else if (0 === HO) break
        }
        SO > 0 && console.info(`Lucky Skin Block's Before: ${SO} stills in ${Math.round(performance.now()-MO)} ms`)
      }

      function KO(OO) {
        var DO, MO;
        (null === (DO = pO.current) || void 0 === DO ? void 0 : DO.pointerId) === OO.pointerId && (pO.current = null, wO.current || (XO.current = Ug(XO.current, PO.current), CO(), null === (MO = kO.current) || void 0 === MO || MO.turnCamera(XO.current)))
      }(0, TO.useEffect)((() => {
        "stills" === QO && CO()
      }), [QO, CO]), (0, TO.useEffect)((() => () => {
        for (const OO of PO.current) OO && Rg(OO);
        PO.current = []
      }), []);
      const UO = HO,
        sO = UO ? {
          onPointerDown: OO => {
            null === pO.current && (OO.currentTarget.setPointerCapture(OO.pointerId), pO.current = {
              pointerId: OO.pointerId,
              startX: OO.clientX,
              startTurn: XO.current
            })
          },
          onPointerMove: OO => {
            const DO = pO.current;
            var MO;
            null !== DO && DO.pointerId === OO.pointerId && (XO.current = DO.startTurn - (OO.clientX - DO.startX) * Cg, CO(), wO.current || null === (MO = kO.current) || void 0 === MO || MO.turnCamera(XO.current))
          },
          onPointerUp: KO,
          onPointerCancel: KO
        } : {};
      return (0, IM.jsxs)("div", {
        className: MT()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: UO
        }, IO),
        children: [(0, IM.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, IM.jsxs)(ST.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...sO,
            children: ["stills" === QO && (0, IM.jsx)("canvas", {
              ref: xO,
              className: "DailyDropRevealBeforeStill"
            }), "head" === QO && (0, IM.jsx)(ig, {
              cosmetics: DO
            }), null === QO && (0, IM.jsx)(fI.d, {
              outfit: DO
            })]
          }), (0, IM.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: uO("dailyDrop:before")
          })]
        }), (0, IM.jsx)(OM.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, IM.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, IM.jsxs)(ST.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, IM.jsx)("div", {
              className: MT()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: gO
              }),
              children: (0, IM.jsx)(gQ.e, {
                ref: kO,
                loadingCover: !1,
                onReady: () => {
                  var OO, MO;
                  null === (OO = kO.current) || void 0 === OO || OO.resetCamera(), null === (MO = kO.current) || void 0 === MO || MO.setAllCosmetics(DO)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const OO = kO.current;
                      if (!OO) return;
                      const DO = OO.getDevTools();
                      try {
                        DO && await ZO(OO, DO)
                      } catch (HO) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", HO)
                      } finally {
                        wO.current = !1
                      }
                      if (kO.current !== OO) return;
                      PO.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, ES.q)("daily_drop.before_head", "no_front_still"), LO("head")), null === pO.current && (XO.current = Ug(XO.current, PO.current)), OO.turnCamera(XO.current), CO(), OO.updateCosmetic(MO, SO);
                      const TO = new Promise((OO => {
                        setTimeout(OO, 1e4)
                      }));
                      await Promise.race([OO.ensureReadyForCapture(MO), TO]).catch((OO => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", OO)
                      })), kO.current === OO && zO(!0)
                    }()
                  }))
                }
              })
            }), !gO && (0, IM.jsx)(fI.d, {
              outfit: EO
            }), (0, IM.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...sO
            })]
          }), (0, IM.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: uO("dailyDrop:after")
          })]
        })]
      })
    }
    const Wg = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      fg = {
        opening: 900,
        shrinking: 700
      };

    function Ng(OO) {
      let {
        drop: DO,
        onClose: MO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)(), {
        userContext: IO
      } = (0, HO.d)(), {
        state: uO,
        view: kO
      } = (0, ES.v)(), [QO, LO] = (0, TO.useState)("closed"), [gO] = (0, TO.useState)((() => ({
        ...IO.getPlayerCosmetics()
      }))), [PO] = (0, TO.useState)((() => (0, ES.i)(DO, gO))), [xO, pO] = (0, TO.useState)(!1), [wO, CO] = (0, TO.useState)(!1), [ZO] = (0, TO.useState)((() => null === uO ? Promise.resolve(null) : pS(uO))), [KO, UO] = (0, TO.useState)(null), AO = (0, YT.b)(), {
        gameState: RO
      } = (0, zO.n)(["gameState"]);
      async function jO() {
        const OO = await ZO;
        AO.current && (null === OO ? (MO(), async function(OO) {
          let DO = null;
          try {
            const MO = await XS();
            null === OO || OO.remindersOn || null !== sO.g.getItem(MO) || (DO = MO)
          } catch (TO) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", TO)
          }
          if (null === DO) return void await (0, PS.j)("dailyDrop");
          const MO = DO;
          await (0, PS.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              sO.g.setItem(MO, !0), CS(null)
            }
          })
        }(uO)) : ((0, PS.e)(), UO(OO), LO("remind")))
      }

      function eO(OO) {
        null !== KO && function(OO, DO) {
          sO.g.setItem(OO.askedKey, !0), (0, LS.g)(), (0, ES.q)("daily_drop.remind", DO ? "yes" : "no"), DO && CS(OO.requester)
        }(KO, OO), MO()
      }(0, TO.useEffect)((() => {
        (0, ES.q)("daily_drop.reveal_step", QO)
      }), [QO]), (0, TO.useEffect)((() => {
        const OO = fg[QO];
        if (void 0 === OO) return;
        const DO = setTimeout((() => {
          LO(Wg[QO])
        }), OO);
        return () => {
          clearTimeout(DO)
        }
      }), [QO]);
      const yO = SO(`dailyDrop:kind_${PO.lD}`),
        iO = uO && SO("dailyDrop:collected", {
          count: uO.collected.length,
          total: uO.total
        }),
        YO = "revealed" === QO || "shrinking" === QO,
        WO = "equip" !== QO && "remind" !== QO;
      return (0, IM.jsx)(mI.b, {
        className: "DailyDropRevealScreen",
        close: "remind" === QO ? () => {
          eO(!1)
        } : MO,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, IM.jsxs)(ST.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: MT()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === QO,
            DailyDropRevealShrinking: "shrinking" === QO,
            DailyDropRevealFiguresShown: "shrinking" === QO || "equip" === QO || "remind" === QO
          }),
          children: [(0, IM.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, IM.jsx)(Yg, {
              className: "DailyDropRevealStageFigures",
              worn: gO,
              lD: PO.lD,
              dD: PO.dD,
              prompting: !WO
            }), ("closed" === QO || "opening" === QO) && (0, IM.jsx)(Xg.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === QO
            }), YO && (0, IM.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, IM.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,wg.e)(PO.lD,PO.dD).previewTex}.png`,
                alt: yO,
                draggable: !1
              })
            })]
          }), WO && (0, IM.jsxs)(IM.Fragment, {
            children: [(0, IM.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, IM.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: YO ? yO : SO("dailyDrop:name")
              }), "closed" === QO && (0, IM.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: SO("dailyDrop:tapToOpen")
              }), "revealed" === QO && (0, IM.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: SO("dailyDrop:tapToContinue")
              })]
            }), (0, IM.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": SO("closed" === QO ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                LO(Wg[QO])
              }
            })]
          }), "equip" === QO && (0, IM.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, IM.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: yO
            }), (0, IM.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: SO("dailyDrop:equipQuestion")
            }), (0, IM.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, IM.jsx)(nD.f, {
                className: "DailyDropRevealButton",
                disabled: xO,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, ES.q)("daily_drop.not_now", DO), jO()
                },
                children: SO("dailyDrop:notNow")
              }), (0, IM.jsx)(nD.f, {
                className: "DailyDropRevealButton",
                loading: xO,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, ES.q)("daily_drop.equip", DO), pO(!0), CO(!1);
                    try {
                      await (0, ES.e)(IO, PO.lD, PO.dD)
                    } catch (OO) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", OO), pO(!1), void CO(!0)
                    }
                    await jO()
                  }()
                },
                children: SO("dailyDrop:equip")
              })]
            }), wO && (0, IM.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: SO("dailyDrop:equipFailed")
            }), !(0, zO.g)(RO) && (0, IM.jsxs)(CT.b, {
              disabled: xO,
              onClick: () => {
                var OO;
                (0, ES.q)("daily_drop.customise", DO), OO = PO.lD, iS.k.kL(rI, OO), EO.i.openPage(XO.s.CUSTOMISATION), MO()
              },
              children: [SO("dailyDrop:customise"), " ", (0, IM.jsx)(OM.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), iO && (0, IM.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [iO, "waiting" === (null === kO || void 0 === kO ? void 0 : kO.kind) && ` \xb7 ${SO("dailyDrop:nextInInline",{count:kO.hours})}`]
            })]
          }), "remind" === QO && (0, IM.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, IM.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: SO("dailyDrop:remindTitle")
            }), (0, IM.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: SO("dailyDrop:remindSubtitle")
            }), (0, IM.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, IM.jsx)(nD.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  eO(!1)
                },
                children: SO("dailyDrop:remindNo")
              }), (0, IM.jsx)(nD.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  eO(!0)
                },
                children: SO("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }

    function lg() {
      return (0, fM.e)(YD.U, null !== ED.appBridge.appHello && null === (0, mM.appHelloStore)())
    }

    function dg() {
      const {
        t: OO
      } = (0, aO.E)();
      return lg() ? (0, IM.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: OO("dailyDrop:updateAppToBuy")
      }) : null
    }

    function qg(OO, DO) {
      const {
        t: MO
      } = (0, aO.E)(), SO = function(OO, DO) {
        const {
          state: MO,
          view: SO
        } = (0, ES.v)(), [HO, IO] = (0, TO.useState)(!1), [uO, kO] = (0, TO.useState)(!1), [aO, QO] = (0, TO.useState)(null), LO = (0, TO.useRef)(null), gO = (0, TO.useRef)(!1), zO = DO && "ready" === (null === SO || void 0 === SO ? void 0 : SO.kind);
        (0, TO.useEffect)((() => {
          OO ? zO && !gO.current && (gO.current = !0, (0, ES.q)("daily_drop.shown", "tile")) : gO.current = !1
        }), [OO, zO]), (0, TO.useEffect)((() => {
          OO || (wO(), kO(!1))
        }), [OO]);
        const PO = OO && null === aO && !(0, ES.p)(SO);
        (0, TO.useEffect)((() => {
          PO && EO.i.openPage(XO.s.CUSTOMISATION)
        }), [PO]);
        const xO = (0, TO.useRef)(!1),
          pO = (0, TO.useRef)(OO);

        function wO() {
          null !== LO.current && (LO.current = null, QO(null))
        }
        return pO.current = OO, {
          state: MO,
          view: SO,
          claiming: HO,
          claimFailed: uO,
          reveal: aO,
          open: async function() {
            if (!xO.current) {
              xO.current = !0, IO(!0), kO(!1);
              try {
                const {
                  state: OO,
                  drop: DO
                } = await (0, ES.c)();
                if (null === OO || null === DO) return;
                if (!pO.current) return;
                (0, ES.q)("daily_drop.open", DO), LO.current = {
                  state: OO,
                  drop: DO
                }, QO(LO.current)
              } catch (OO) {
                console.error("Failed to claim the Lucky Skin Block", OO), pO.current && kO(!0)
              } finally {
                xO.current = !1, IO(!1)
              }
            }
          },
          closeReveal: wO
        }
      }(OO, DO);
      return {
        shown: (0, ES.p)(SO.view) || null !== SO.reveal,
        tile: SO.state && SO.view && (0, IM.jsx)(pg, {
          state: SO.state,
          view: SO.view,
          claiming: SO.claiming,
          onOpen: SO.open
        }),
        claimFailed: SO.claimFailed && (0, IM.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: MO("dailyDrop:claimFailed")
        }),
        reveal: SO.reveal && (0, IM.jsx)(Ng, {
          drop: SO.reveal.drop,
          onClose: SO.closeReveal
        })
      }
    }

    function hg(OO) {
      let {
        show: DO
      } = OO;
      const MO = qg(DO, DO);
      return (0, JM.H)(DO && MO.shown, (0, JM.I)(), (OO => {
        (0, ES.q)("daily_drop.store_only_open", OO)
      })), DO && MO.shown ? (0, IM.jsx)(GD.b, {
        className: "Store",
        children: (0, IM.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [MO.claimFailed, MO.tile && (0, IM.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [MO.tile, (0, IM.jsx)(dg, {})]
          }), MO.reveal]
        })
      }) : null
    }
    var rg = MO(2096),
      cg = MO(5338),
      Jg = MO(6797),
      Bg = MO(1602);

    function mg(OO) {
      let {
        close: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), [SO, HO] = (0, TO.useState)(!1), IO = (uO = window.location.origin, kO = MO("giftCard:heading"), {
        link: `${uO}${rg.f}`,
        text: kO
      });
      var uO, kO;
      return (0, IM.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, IM.jsx)(Bg.b, {
          children: MO("giftCardExitPrompt:title")
        }), (0, IM.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: MO("giftCardExitPrompt:text")
        }), (0, IM.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, IM.jsxs)(nD.m, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, Dg.c)(), DO()
            },
            children: [MO("giftCardExitPrompt:view"), " ", (0, IM.jsx)(OM.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, IM.jsx)(cg.b, {
            getLink: () => IO.link,
            shareText: IO.text,
            label: OO => OO ? (0, IM.jsxs)(IM.Fragment, {
              children: [(0, IM.jsx)(OM.b, {
                name: "up-from-bracket"
              }), " ", MO("giftCardExitPrompt:share")]
            }) : (0, IM.jsxs)(IM.Fragment, {
              children: [(0, IM.jsx)(OM.b, {
                name: "copy"
              }), " ", MO("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, IM.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, IM.jsx)(Jg.c, {
            checked: SO,
            onChange: OO => {
              var DO;
              DO = OO.target.checked, HO(DO), (0, Mg.h)(DO)
            }
          }), MO("giftCardExitPrompt:neverAgain")]
        }), (0, IM.jsx)(nD.R, {
          className: "GiftCardExitPromptCancel",
          onClick: DO,
          children: MO("general:cancel")
        })]
      })
    }

    function Fg(OO) {
      const DO = (0, nL.k)(),
        MO = (0, TO.useRef)(null);
      (0, TO.useEffect)((() => {
        var TO, SO;
        if (OO) return void(MO.current = (0, Mg.c)());
        const HO = MO.current;
        if (null === HO) return;
        MO.current = null;
        const IO = (0, Mg.l)(Date.now());
        (0, Mg.b)({
          giftCardsInStore: DO,
          menuClosed: "pause" === (null !== (TO = null === (SO = (0, PO.z)(zO.e.get("menuStack"))) || void 0 === SO ? void 0 : SO.kind) && void 0 !== TO ? TO : "pause"),
          inGame: (0, zO.g)(zO.e.get("gameState")),
          idleVisit: (0, Mg.p)(HO) && "giftCardRedeem" !== (0, JM.i)(),
          ...(0, Mg.g)(),
          today: IO
        }) && ((0, Mg.i)(IO), RM.NotificationProvider.showCustomPopup({
          body: OO => (0, IM.jsx)(mg, {
            close: OO
          }),
          disableExitButton: !0,
          unlockPointerKey: "GiftCardExitPrompt"
        }))
      }), [OO])
    }
    var tg = MO(4529),
      og = MO(4970),
      vg = MO(39090),
      Vg = MO(39098);

    function bg(OO) {
      let {
        view: DO,
        highlight: MO,
        scrollSignal: SO,
        onScrolledIntoView: HO
      } = OO;
      const {
        t: IO
      } = (0, aO.E)(), {
        purchaseUnderWay: uO,
        notice: kO,
        needsLogin: QO,
        buyPack: LO
      } = (0, Vg.f)("banner");
      (0, tg.R)(DO.arm, "banner");
      const gO = (0, TO.useRef)(null);
      return (0, TO.useEffect)((() => {
        var OO;
        SO > 0 && (null === (OO = gO.current) || void 0 === OO || OO.scrollIntoView({
          block: "nearest"
        }), HO())
      }), [SO]), (0, IM.jsxs)(ST.b, {
        level: 3,
        size: "medium",
        ref: gO,
        className: "NewPlayerDealBanner",
        children: [(0, IM.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, IM.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: IO("newPlayerDeal:title")
          }), (0, IM.jsx)(vg.c, {
            endsAt: DO.endsAt
          })]
        }), (0, IM.jsx)(vg.f, {
          view: DO,
          needsLogin: QO,
          busy: uO,
          highlight: MO,
          onBuy: OO => {
            LO(DO, OO)
          }
        }), (0, IM.jsx)(og.b, {
          notice: kO,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    MO(39094);
    var Gg = MO(4538);

    function ng(OO) {
      let {
        wallet: DO,
        close: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, IM.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, IM.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, IM.jsx)("span", {
            children: TO("newPlayerDeal:giftable")
          }), (0, IM.jsx)(xT.j, {
            amount: (0, jM.getGiftableBalance)(DO)
          }), (0, IM.jsx)("span", {
            children: TO("newPlayerDeal:ungiftable")
          }), (0, IM.jsx)(xT.j, {
            amount: DO.ungiftable
          })]
        }), (0, IM.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: TO("newPlayerDeal:ungiftableWhy")
        }), (0, IM.jsx)(nD.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: MO,
          children: TO("general:ok")
        })]
      })
    }

    function Oz(OO) {
      RM.NotificationProvider.showCustomPopup({
        body: DO => (0, IM.jsx)(ng, {
          wallet: OO,
          close: DO
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Dz = {
        kind: "board"
      },
      Mz = {
        display: "none"
      };
    let Tz = !1;
    (0, JM.z)(Qg.prefetchStoreOffers);
    const Sz = (0, TO.memo)((function(OO) {
      var DO;
      let {
        show: SO
      } = OO;
      const {
        t: IO
      } = (0, aO.E)(), {
        userContext: uO
      } = (0, HO.d)(), kO = (0, mM.usePurchasesAllowed)(), QO = uO !== ID.NULL_USER_CONTEXT, LO = (0, OL.k)(uO, SO), [gO, PO] = (0, mQ.b)(), {
        pageTabs: xO
      } = (0, TO.useContext)(bD.f), {
        page: XO,
        urlMode: pO,
        goTo: wO
      } = (0, DL.d)(), CO = function(OO) {
        return "superRank" === OO.kind ? "superRank" : "pack" === OO.kind ? OO.pack : null
      }(XO), {
        gameState: ZO
      } = (0, zO.n)(["gameState"]), KO = (0, EO.k)(), sO = "landingPage" === ZO;
      ! function(OO, DO) {
        const [SO] = (0, TO.useState)(SL.k), [HO, IO] = (0, TO.useState)(!1);
        SO && DO && !HO && IO(!0);
        const uO = (0, UO.u)(),
          kO = SO && HO && OO && !uO;
        (0, TO.useEffect)((() => {
          if (!kO) return;
          let OO = null,
            DO = null,
            TO = null;
          const SO = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, HL.getBillingClient)().purchaseUnderWay,
            HO = () => {
              var MO;
              null === (MO = TO) || void 0 === MO || MO(), TO = null, null !== OO && (clearTimeout(OO), OO = null), null !== DO && (clearTimeout(DO), DO = null)
            },
            IO = () => {
              (0, ML.r)(!1), (0, ML.p)(!1), HO(), OO = setTimeout((() => {
                OO = null, TO = (0, TL.d)((() => {
                  TO = null, SO() ? IO() : ((0, ML.r)(!0), DO = setTimeout((() => {
                    DO = null, TO = (0, TL.d)((() => {
                      TO = null, SO() ? IO() : (0, ML.p)(!0)
                    }))
                  }), 3e3), Promise.resolve().then((() => MO(7228))).then((OO => {
                    OO.startBackgroundGameSetup()
                  }), (OO => {
                    console.warn("Background game setup: its chunk failed to load", OO)
                  })))
                }))
              }), 2e3)
            };
          for (const MO of IL) window.addEventListener(MO, IO, {
            capture: !0,
            passive: !0
          });
          return IO(), () => {
            for (const OO of IL) window.removeEventListener(OO, IO, {
              capture: !0
            });
            HO(), (0, ML.r)(!1), (0, ML.p)(!1)
          }
        }), [kO])
      }(SO && KO && sO, "pack" === XO.kind), (0, qM.d)(SO), Fg(SO);
      const AO = (0, nL.k)();
      (0, TO.useEffect)((() => {
        KO && (0, Qg.prefetchStoreOffers)(sO)
      }), [KO, sO]), (0, TO.useEffect)((() => {
        KO && !SO && sO && (0, uL.z)()
      }), [KO, SO, sO]);
      const [RO, jO] = (0, TO.useState)(0), eO = (0, TO.useRef)(0), [yO, iO] = (0, TO.useState)(null), [YO, WO] = (0, TO.useState)(null), [fO, lO] = (0, TO.useState)(null), [dO, qO] = (0, TO.useState)(null), [hO, rO] = (0, TO.useState)(0), cO = (0, TO.useRef)(null), JO = (0, TO.useRef)(null), [BO, mO] = (0, TO.useState)(!1), FO = (0, TO.useRef)(null), tO = (0, TO.useRef)(null), oO = (0, TO.useRef)(null), vO = (0, TO.useRef)(!1), VO = (0, JM.I)(), bO = (0, TO.useRef)(0);

      function GO() {
        jO((OO => OO + 1))
      }(0, TO.useEffect)((() => {
        if (SO) {
          if (Tz = !0, (0, JM.o)(), VO && VO.seq !== bO.current) {
            var OO;
            bO.current = VO.seq, "loginResume" !== VO.source && (0, JM.E)();
            const DO = (0, JM.d)(VO);
            pO || wO(DO), qO(null !== (OO = VO.highlight) && void 0 !== OO ? OO : null);
            const MO = "newPlayerDeal" === VO.source || "loginResume" === VO.source && void 0 !== VO.highlight && (0, tg.i)(uO).includes(VO.highlight);
            rO((OO => MO ? OO + 1 : 0)), WO(null), "gift" === VO.mode && VO.giftRecipientName ? LO.choose(VO.giftRecipientName, "prefilled") : LO.clear(), "gift" !== VO.mode || VO.giftRecipientName || GO()
          }
        } else rO(0)
      }), [SO, VO]), (0, JM.H)(SO, VO, (OO => {
        (0, NO.reportAnalyticsClick)({
          id: "store.open",
          value: OO
        })
      }));
      const nO = (0, tg.P)(),
        OD = null !== dO && null === nO && null === (0, tg.l)((0, tg.e)(uO)) && (0, tg.i)(uO).includes(dO);
      (0, TO.useEffect)((() => {
        if (!dO) return;
        const OO = setTimeout((() => {
          qO(null)
        }), OD ? 15e3 : 4e3);
        return () => {
          clearTimeout(OO)
        }
      }), [dO, OD]), (0, TO.useLayoutEffect)((() => {
        if (!SO) return tO.current = null, void(oO.current = null);
        var OO, DO;
        if (CO) return tO.current = CO, void(null === (OO = JO.current) || void 0 === OO || null === (DO = OO.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === DO || DO.focus());
        const MO = cO.current;
        if (MO && tO.current) {
          const OO = oO.current;
          null !== OO && (MO.scrollTop = OO);
          const DO = MO.querySelector(`[data-store-item="${tO.current}"]`);
          if (DO) {
            const TO = DO.getBoundingClientRect(),
              SO = MO.getBoundingClientRect();
            DO.focus({
              preventScroll: null !== OO && TO.bottom > SO.top && TO.top < SO.bottom
            })
          }
          tO.current = null
        }
      }), [CO, SO]), (0, TO.useEffect)((() => {
        WO(null)
      }), [LO.query, CO]), (0, TO.useEffect)((() => {
        if (!fO) return;
        const OO = setTimeout((() => {
          lO(null)
        }), 8e3);
        return () => {
          clearTimeout(OO)
        }
      }), [fO]);
      const DD = uO.superRankInfo,
        MD = uO.getOwnedCosmeticPacks(),
        TD = (0, nQ.q)(LO.query),
        SD = (0, nQ.d)({
          mode: TD,
          playerKnown: QO,
          superRankInfo: DD,
          soldTierId: (0, ZM.v)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: MD,
          packs: FQ.t,
          recipient: LO.recipient
        }),
        HD = uO.isLoggedIn();
      (0, TO.useEffect)((() => {
        if (!HD || !SO) return;
        const OO = (0, tg.i)(uO),
          DO = (0, JM.E)((DO => !0 !== DO.newPlayerDeal && !OO.includes(DO.item))),
          MO = DO && (0, nQ.p)(DO, FQ.t);
        DO && MO && ((0, NO.reportAnalyticsClick)({
          id: "store.login_resume",
          value: DO.item
        }), (0, JM.s)(MO))
      }), [HD, SO]);
      const uD = SO && "gift" === TD,
        kD = (0, TO.useRef)(uD);
      kD.current = uD;
      const aD = "none" !== LO.recipient.status,
        QD = (0, TO.useRef)(!1);
      (0, TO.useEffect)((() => {
        uD ? aD && !QD.current && (QD.current = !0, async function(OO) {
          var DO;
          if ("gift" === (null === (DO = (0, Gg.l)()) || void 0 === DO ? void 0 : DO.show)) return void Oz(Gg.e);
          const MO = await (0, jM.getPremiumCurrencyWallet)();
          null !== MO && MO.ungiftable > 0 && OO() && Oz(MO)
        }((() => kD.current))) : QD.current = !1
      }), [uD, aD]);
      const LD = (0, nQ.r)({
        superRankDaysLeft: SD.superRankDaysLeft,
        openedThisSession: Tz || SO,
        seenNewItems: (0, JM.m)()
      });
      (0, TO.useEffect)((() => {
        (0, JM.D)(LD)
      }), [LD]);
      const gD = "self" === TD,
        zD = qg(SO, SO && gD && "board" === XO.kind);
      if (!SO || !kO) return BO && mO(!1), null;
      const ED = PO > gO,
        PD = ED && gO <= 700,
        xD = !PD && PO <= 420,
        XD = "gift" === TD ? (0, nQ.l)(LO.recipient) : null,
        pD = null !== yO,
        wD = "gift" === TD ? {
          name: XD,
          cosmetics: LO.recipientCosmetics,
          gift: !0
        } : {
          name: QO && uO.getPlayerName() || null,
          cosmetics: uO.getPlayerCosmetics(),
          gift: !1
        };

      function CD(OO, DO) {
        (0, NO.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${DO?"gift":"self"}:${OO}`
        }), DO && (LO.recordGift(DO.name, OO), ZD(DO))
      }

      function ZD(OO) {
        (0, OL.g)({
          name: OO.name,
          cosmetics: OO.cosmetics
        }), wO(Dz), lO((DO => {
          var MO;
          return {
            name: OO.name,
            seq: (null !== (MO = null === DO || void 0 === DO ? void 0 : DO.seq) && void 0 !== MO ? MO : 0) + 1
          }
        }))
      }
      async function KD(OO) {
        var DO, MO;
        if (vO.current) return;
        WO(null), qO(null);
        const TO = "gift" === TD ? {
          name: (0, nQ.l)(LO.recipient),
          cosmetics: LO.recipientCosmetics
        } : null;
        if (TO && !TO.name) return void GO();
        const SO = "superRank" === OO ? (0, ZM.v)(Date.now()).id : (0, tQ.c)(OO),
          HO = (0, JM.i)();
        vO.current = !0;
        const IO = await (0, bQ.h)(SO, null !== (DO = null === TO || void 0 === TO ? void 0 : TO.name) && void 0 !== DO ? DO : null, gM.g, HO);
        if (vO.current = !1, !IO) return;
        iO(OO);
        const uO = await jM.premiumCurrencyWalletStore.purchase(SO, null !== (MO = null === TO || void 0 === TO ? void 0 : TO.name) && void 0 !== MO ? MO : null, IO, HO);
        if (iO(null), uO) return uO === oQ.d.rankTierNotSold && (0, qM.b)(SO), void WO(uO);
        CD(OO, TO), TO ? (0, GQ.j)(IO) : (0, xg.d)(SO)
      }
      const UD = MT()("Store", {
        StoreGift: "gift" === TD,
        StorePortrait: PD,
        StoreCompact: xD
      });
      let sD = null;
      if ("pack" === XO.kind) {
        const OO = XO.pack,
          DO = SD.packs.find((DO => DO.pack === OO)),
          MO = "error" === LO.recipient.status ? LO.recipient.error : null,
          TO = null !== YO && void 0 !== YO ? YO : MO;
        sD = (0, IM.jsx)(GD.b, {
          ref: JO,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, IM.jsx)(VQ.e, {
            pack: OO,
            onBack: () => {
              wO(Dz)
            },
            onPurchased: () => {
              CD(OO, null)
            },
            giftCta: DO && (0, IM.jsx)(QL.g, {
              state: "gift" === TD ? DO.state : "needsRecipient",
              item: OO,
              price: (AD = OO, "superRank" === AD ? (0, ZM.v)(Date.now()).price : (0, tQ.f)(AD)),
              busy: pD,
              onAct: () => {
                KD(OO)
              },
              onNeedRecipient: () => {
                FO.current ? FO.current.focus() : (wO(Dz), GO())
              },
              highlight: dO === OO
            }),
            giftNote: TO && IO(TO),
            recipientInput: (0, IM.jsx)(aL.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: IO("socialBar:enterPlayerName"),
              giftRecipient: LO,
              inputRef: FO,
              text: LO.query
            }),
            onBuyForYourself: LO.clear,
            ownedPacks: MD,
            startAsGift: "gift" === TD,
            highlightCta: dO === OO
          }, OO)
        })
      }
      var AD;
      "superRank" === XO.kind && null !== SD.superRank && (sD = (0, IM.jsx)(GD.b, {
        ref: JO,
        className: MT()(UD, "StoreDetailView"),
        clearFoot: !0,
        children: (0, IM.jsx)(zg, {
          state: SD.superRank.state,
          daysLeft: SD.superRankDaysLeft,
          wearer: wD,
          mode: TD,
          giftName: XD,
          busy: pD,
          highlight: "superRank" === dO,
          purchaseError: YO,
          onBack: () => {
            wO(Dz)
          },
          onChooseRecipient: () => {
            wO(Dz), GO()
          },
          onAct: () => {
            KD("superRank")
          }
        })
      }));
      const RD = null === sD;
      if (RD && !BO && mO(!0), !RD && !BO) return sD;
      const jD = (0, IM.jsx)(kL.d, {
        selfName: QO ? uO.getPlayerName() : "",
        giftRecipient: LO,
        suggestionsVersion: null !== (DO = null === fO || void 0 === fO ? void 0 : fO.seq) && void 0 !== DO ? DO : 0,
        pulseSignal: RD ? RO : 0,
        focusedSignalRef: eO,
        disabled: pD || !QO,
        self: AO ? "menu" : "radio",
        onAskForName: GO
      });
      return (0, IM.jsxs)(IM.Fragment, {
        children: [sD, (0, IM.jsx)(GD.b, {
          className: UD,
          style: RD ? void 0 : Mz,
          children: (0, IM.jsxs)("div", {
            ref: cO,
            className: "StoreScroller",
            onScroll: OO => {
              RD && (oO.current = OO.currentTarget.scrollTop)
            },
            children: [(ED || xO) && jD, !ED && !xO && RD && (0, IM.jsx)(bD.e, {
              children: (0, IM.jsx)("div", {
                className: MT()("StoreBarControls", {
                  StoreCompact: xD
                }),
                children: jD
              })
            }), fO && (0, IM.jsxs)(ST.b, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                lO(null)
              },
              children: [(0, IM.jsx)(vQ.b, {
                showSignal: fO.seq
              }), nQ.b, " ", IO("store:giftSent", {
                name: fO.name
              })]
            }, fO.seq), !fO && YO && (0, IM.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: IO(YO)
            }), gD && zD.claimFailed, (0, IM.jsx)(ug, {
              layout: SD,
              hidden: !RD,
              mountAtOnce: null !== tO.current,
              bundleGift: "gift" === TD ? {
                recipientName: XD,
                lookingUp: "pending" === LO.recipient.status,
                busy: pD,
                onNeedRecipient: GO,
                onSent: OO => {
                  (0, NO.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), ZD({
                    name: OO,
                    cosmetics: LO.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, nQ.t)(DD),
              busy: pD,
              highlightItem: dO,
              onOpen: function(OO) {
                (0, NO.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: OO
                }), wO((0, JM.e)(OO))
              },
              onAct: KD,
              onNeedRecipient: GO,
              dailyDropTile: gD && zD.tile,
              rankWearer: wD,
              portrait: PD,
              memberCoresShown: "self" === TD && sO,
              dealBanner: "self" === TD && null !== nO && (0, IM.jsx)(bg, {
                view: nO,
                highlight: dO,
                scrollSignal: hO,
                onScrolledIntoView: () => {
                  rO(0)
                }
              })
            }), zD.reveal]
          })
        })]
      })
    }));
    var Hz = MO(12472),
      Iz = MO(5585),
      uz = (MO(38475), MO(3075)),
      kz = MO(1812),
      az = MO(38480),
      Qz = MO(5422),
      Lz = MO(5299),
      gz = MO(5448),
      zz = MO(5438),
      Ez = MO(5507),
      Pz = MO(5462),
      xz = MO(5319),
      Xz = MO(4175),
      pz = MO(3020),
      wz = MO(3119),
      Cz = MO(2665),
      Zz = MO(5403),
      Kz = MO(5401),
      Uz = MO(3185),
      sz = MO(1224),
      Az = MO(5512);

    function Rz(OO) {
      let {
        friends: DO,
        loading: MO,
        followsLeader: TO,
        showHiddenLocationWarning: SO
      } = OO;
      const {
        t: IO
      } = (0, aO.E)(), {
        userContext: uO
      } = (0, HO.d)();
      return (0, IM.jsxs)(Az.b, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, IM.jsx)(zz.d, {
          label: (0, IM.jsxs)(IM.Fragment, {
            children: [(0, IM.jsx)(OM.b, {
              name: Cz.c
            }), " ", IO("socialBar:friends")]
          }),
          meta: (0, IM.jsxs)(IM.Fragment, {
            children: [(0, IM.jsx)(zz.b, {
              count: DO.length
            }), DO.length >= (0, sM.d)(uO.getPlayerRanks()) && (0, IM.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: IO("socialBar:limitReached")
            })]
          })
        }), SO && (0, IM.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, IM.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, IM.jsx)(OM.b, {
              name: "info-circle"
            })
          }), (0, IM.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: IO("socialBar:locationIsHidden")
          })]
        }), MO && (0, IM.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, IM.jsx)(DM.c, {})
        }), !MO && 0 === DO.length && (0, IM.jsx)(Ez.d, {
          icon: "user-plus",
          children: IO("socialBar:noFriends")
        }), !MO && DO.length > 0 && (0, IM.jsx)("div", {
          className: "PlayerRows",
          children: (0, IM.jsx)(Fu.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [DO],
            children: DO.map(((OO, MO) => (0, IM.jsx)(Lz.i, {
              playerSocialPreview: OO,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: OO => {
                oM.b.removeFriendFromState(OO)
              },
              zIndex: DO.length - MO,
              children: (0, IM.jsx)(Lz.e, {
                friend: OO,
                followsLeader: TO,
                analyticsSurface: "social_menu"
              })
            }, `${OO.name}_${OO.isError}`)))
          })
        })]
      })
    }
    var jz = MO(5395);

    function ez(OO) {
      let {
        show: DO
      } = OO;
      return DO ? (0, IM.jsx)(yz, {}) : null
    }

    function yz() {
      const {
        t: OO
      } = (0, aO.E)(), {
        followsLeader: DO,
        partyInformation: MO
      } = (0, uz.m)(), {
        loading: SO,
        friends: HO,
        requests: IO,
        invites: uO,
        sameNetwork: kO
      } = (0, oM.l)(), {
        hideSocialLocationFrom: QO
      } = (0, zO.n)(["hideSocialLocationFrom"]), LO = sz.k && (0, sM.j)(QO), [gO, EO] = (0, TO.useState)(Uz.l);
      (0, TO.useEffect)((() => {
        (0, Uz.c)()
      }), []);
      const PO = IO.map((OO => OO.name)),
        {
          state: xO,
          recentRequesters: XO
        } = (0, xz.i)(),
        pO = new Map([...("loaded" === xO.status ? xO.recentPlayers : []).map((OO => [OO.preview.name, OO])), ...XO.map((OO => [OO.name, OO]))]);
      return (0, IM.jsx)(GD.b, {
        children: (0, IM.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, IM.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, IM.jsx)(az.b, {
              children: !(0, jz.c)() && (0, IM.jsx)(Qz.c, {
                title: OO("socialBar:inviteFriendsToParty"),
                players: (0, Qz.e)(HO, MO),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })
            }), (0, IM.jsxs)(Az.b, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, IM.jsx)(zz.d, {
                label: (0, IM.jsxs)(IM.Fragment, {
                  children: [(0, IM.jsx)(OM.b, {
                    name: "user-plus"
                  }), " ", OO("socialBar:addFriend")]
                })
              }), (0, IM.jsx)(Kz.b, {
                analyticsValue: "social_menu"
              }), (0, IM.jsx)(Zz.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), uO.length > 0 && (0, IM.jsxs)(Az.b, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, IM.jsx)(zz.d, {
                label: (0, IM.jsxs)(IM.Fragment, {
                  children: [(0, IM.jsx)(OM.b, {
                    name: "bell"
                  }), " ", OO("socialBar:invites")]
                }),
                meta: (0, IM.jsx)(zz.b, {
                  count: uO.length
                })
              }), uO.map((DO => (0, IM.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, IM.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, IM.jsx)(Xz.c, {
                    invite: DO
                  })
                }), (0, IM.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, IM.jsx)(Xz.d, {
                    invite: DO
                  })
                }), (0, IM.jsx)(nD.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, pz.d)(DO)
                  },
                  analyticsClick: (0, pz.f)(DO, !0, "social_menu"),
                  children: "playRequest" === DO.destination.kind ? OO("general:accept") : OO("general:join")
                }), (0, IM.jsx)(kz.d, {
                  tooltipInner: (0, IM.jsx)(IM.Fragment, {
                    children: OO("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, IM.jsx)(nD.i, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === gO || void 0 === gO ? void 0 : gO.kind) && gO.inviteId === DO.id,
                    onClick: () => {
                      oM.b.declineInvite(DO.id)
                    },
                    analyticsClick: (0, pz.f)(DO, !1, "social_menu"),
                    children: (0, IM.jsx)(OM.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, DO.id)))]
            }), (0, IM.jsxs)(Az.b, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, IM.jsx)(zz.d, {
                label: (0, IM.jsxs)(IM.Fragment, {
                  children: [(0, IM.jsx)(OM.b, {
                    name: Cz.f
                  }), " ", OO("socialBar:requests")]
                }),
                meta: (0, IM.jsxs)(IM.Fragment, {
                  children: [(0, IM.jsx)(zz.b, {
                    count: IO.length
                  }), IO.length === sM.o && (0, IM.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: OO("socialBar:limitReached")
                  })]
                })
              }), SO && (0, IM.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, IM.jsx)(DM.c, {})
              }), !SO && 0 === IO.length && (0, IM.jsx)(Ez.d, {
                icon: "user-check",
                children: OO("socialBar:noFriendRequests")
              }), !SO && IO.length > 0 && (0, IM.jsx)("div", {
                className: "PlayerRows",
                children: (0, IM.jsx)(Fu.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [IO],
                  children: IO.map(((DO, MO) => {
                    const TO = pO.get(DO.name);
                    return (0, IM.jsxs)(Lz.i, {
                      playerSocialPreview: DO,
                      zIndex: IO.length - MO,
                      padDefaultFocus: (0, Uz.h)(gO, DO.name, MO),
                      status: TO && (0, IM.jsx)(Pz.c, {
                        gameNameWithVariation: TO.gameNameWithVariation,
                        isPrivateLobby: TO.isPrivateLobby
                      }),
                      children: [(0, IM.jsx)(kz.d, {
                        tooltipInner: (0, IM.jsx)(IM.Fragment, {
                          children: OO("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, IM.jsx)(nD.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            EO((0, Uz.d)(PO, MO)), (0, wz.i)(DO.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, IM.jsx)(OM.b, {
                            name: "check"
                          })
                        })
                      }), (0, IM.jsx)(kz.d, {
                        tooltipInner: (0, IM.jsx)(IM.Fragment, {
                          children: OO("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, IM.jsx)(nD.i, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            EO((0, Uz.d)(PO, MO)), (0, wz.i)(DO.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, IM.jsx)(OM.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${DO.name}_${DO.isError}`)
                  }))
                })
              })]
            }), (0, IM.jsx)(Pz.g, {}), (sz.k || (0, MS.j)()) && !SO && kO.length > 0 && (0, IM.jsxs)(Az.b, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, IM.jsx)(zz.d, {
                label: (0, IM.jsxs)(IM.Fragment, {
                  children: [(0, IM.jsx)(OM.b, {
                    name: "wifi"
                  }), " ", OO("socialBar:sameNetwork")]
                }),
                meta: (0, IM.jsx)(zz.b, {
                  count: kO.length
                })
              }), (0, IM.jsx)(gz.e, {
                players: kO,
                friends: HO,
                followsLeader: DO
              })]
            })]
          }), (0, IM.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, IM.jsx)(Rz, {
              friends: HO,
              loading: SO,
              followsLeader: DO,
              showHiddenLocationWarning: LO
            })
          })]
        })
      })
    }
    var iz = MO(5064),
      Yz = MO(3190),
      Wz = MO(5237),
      fz = MO(2061);
    let Nz = null,
      lz = 0;
    var dz = MO(39102),
      qz = MO(1150),
      hz = MO(5036);

    function rz(OO) {
      let {
        count: DO,
        claiming: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return 0 === DO ? null : (0, IM.jsx)(nD.m, {
        className: "SeasonPassClaimAllButton",
        loading: MO,
        onClick: () => {
          qI.c.claimAll().catch((OO => {
            console.error("Failed to claim all season pass rewards", OO)
          }))
        },
        children: TO("seasonPass:claimAll", {
          count: DO
        })
      })
    }

    function cz(OO) {
      let {
        view: DO,
        claiming: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)(), {
        userContext: SO
      } = (0, HO.d)(), {
        config: IO,
        state: uO,
        tier: kO,
        xpIntoTier: QO,
        xpForNextTier: LO,
        placeholder: gO
      } = DO, zO = Date.now(), EO = (0, Wz.p)(DO, zO), PO = kO >= IO.tierCount, xO = !gO && EO && !PO && LO > 0, XO = LO > 0 && !PO ? Math.min(100, QO / LO * 100) : 100, pO = (0, Wz.j)(DO, zO);
      return (0, IM.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, IM.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, IM.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, IM.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: TO("seasonPass:titleSeason", {
                season: (0, IQ.G)(TO, uO.seasonId)
              })
            }), (0, IM.jsx)(kz.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, IM.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, IM.jsx)("li", {
                  children: TO("seasonPass:infoEarnXp", {
                    xp: dz.e
                  })
                }), (0, IM.jsx)("li", {
                  children: TO("seasonPass:infoTiers", {
                    xp: IO.xpPerTier,
                    tiers: IO.tierCount
                  })
                }), (0, IM.jsx)("li", {
                  children: TO("seasonPass:infoTracks")
                }), (0, IM.jsx)("li", {
                  children: TO("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, IM.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, IM.jsx)(OM.b, {
              name: "hourglass"
            }), " ", EO ? TO("seasonPass:endsIn", {
              time: (0, hz.c)((DO.endsAtMs - zO) / 6e4)
            }) : (0, IQ.b)(DO.claimEndsAtMs, TO, zO)]
          })]
        }), (0, IM.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, IM.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, IM.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: TO("seasonPass:tier"),
              "aria-label": gO ? void 0 : `${TO("seasonPass:tier")} ${kO}`,
              children: !gO && kO
            }), (0, IM.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": gO ? void 0 : Math.round(XO),
              "aria-busy": gO,
              children: [(0, IM.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${XO}%`
                }
              }), (0, IM.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!gO && PO && TO("seasonPass:passComplete"), xO && TO("seasonPass:xpProgress", {
                  xp: QO,
                  xpForNextTier: LO
                })]
              })]
            }), xO && (0, IM.jsxs)(IM.Fragment, {
              children: [(0, IM.jsx)(OM.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, IM.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: kO + 1
              })]
            })]
          }), (0, IM.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [EO && !PO && pO && (0, IM.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, IM.jsx)(OM.b, {
                name: "angles-up"
              }), " ", TO("seasonPass:xpBoostActive", {
                multiplier: pO.multiplier,
                time: (0, hz.c)(Math.ceil((pO.endsAtMs - zO) / 6e4))
              })]
            }), EO && !PO && !pO && (0, IM.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: TO("seasonPass:playToEarn")
            }), SO.type === qz.c.ANONYMOUS && (0, IM.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: TO("seasonPass:logInToKeep")
            })]
          })]
        }), (0, IM.jsx)(rz, {
          count: DO.claimable.length,
          claiming: MO
        })]
      })
    }
    var Jz = MO(5086),
      Bz = MO(4968),
      mz = MO(39106),
      Fz = MO(39130),
      tz = MO(39121);

    function oz(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: SO
      } = (0, aO.E)(), {
        config: HO,
        state: IO
      } = DO, uO = HO.tierCount, kO = (0, Wz.p)(DO) ? (0, iz.e)(HO, IO.xp, uO) : null, [QO, LO] = (0, TO.useState)(null), gO = (0, TO.useRef)(!0);
      if ((0, TO.useEffect)((() => (gO.current = !0, () => {
          gO.current = !1
        })), []), null === kO && null === QO) return null;
      return (0, IM.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, IM.jsx)(kz.d, {
          tooltipInner: (0, IM.jsx)("div", {
            className: "CircleInfoTooltip",
            children: MO(IO.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, IM.jsx)(nD.m, {
            loading: null !== QO,
            onClick: () => {
              null !== kO && null === QO && (async OO => {
                const DO = (0, iz.d)(HO, {
                  tier: uO,
                  track: IO.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, tz.b)(MO, SO.code, DO, uO, OO)) return;
                LO(OO);
                const TO = await (0, tz.e)(uO, OO);
                gO.current && LO(null), null !== TO && xS.g.showMessage({
                  translationKey: TO
                })
              })(kO)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${uO}:${kO}`
            },
            children: (0, IM.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [MO("seasonPass:unlockAll"), (0, IM.jsx)("span", {
                children: "\xb7"
              }), (0, IM.jsx)(xT.j, {
                amount: null !== kO && void 0 !== kO ? kO : QO
              })]
            })
          })
        })
      })
    }
    var vz = MO(39132),
      Vz = MO(38746),
      bz = MO(7150);
    const Gz = {
      display: "none"
    };

    function nz(OO) {
      const [DO, MO] = (0, TO.useState)({
        show: OO,
        key: 0,
        hiddenKeys: []
      });
      DO.show !== OO && MO(OO ? {
        ...DO,
        show: OO
      } : {
        show: OO,
        key: DO.key + 1,
        hiddenKeys: [...DO.hiddenKeys, DO.key]
      });
      const SO = DO.hiddenKeys.length > 0;
      return (0, TO.useEffect)((() => {
        if (SO) return (0, TL.d)((() => {
          MO((OO => ({
            ...OO,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [SO]), OO ? {
        keys: [...DO.hiddenKeys, DO.key],
        shownKey: DO.key
      } : {
        keys: DO.hiddenKeys,
        shownKey: null
      }
    }
    const OE = {
        left: 1,
        right: 1
      },
      DE = {
        left: 0,
        right: 0
      };

    function ME(OO) {
      var DO, MO;
      let {
        view: SO,
        claimingKeys: IO,
        hyperWaitingCount: uO,
        onClaim: kO,
        hidden: QO = !1
      } = OO;
      const {
        t: LO
      } = (0, aO.E)(), gO = (0, TO.useRef)(null), zO = (0, TO.useRef)(null);
      (0, iL.b)(zO);
      const {
        config: EO,
        tier: PO,
        xpIntoTier: xO,
        xpForNextTier: XO,
        state: pO
      } = SO, wO = (0, HO.d)().userContext.getOwnedCosmeticPacks(), CO = (0, Wz.p)(SO), ZO = (0, Fz.h)(pO.hasHyperRank, CO), KO = (0, TO.useRef)(!1);
      (0, TO.useLayoutEffect)((() => {
        SO.placeholder || (KO.current = !1)
      }), [SO.placeholder]);
      const UO = null !== (DO = null === (MO = SO.claimable[0]) || void 0 === MO ? void 0 : MO.tier) && void 0 !== DO ? DO : Math.min(PO + 1, EO.tierCount),
        {
          drawn: sO,
          allDrawn: AO,
          show: RO,
          showAll: jO
        } = (0, bz.h)(EO.tierCount, TE, QO),
        eO = (0, TO.useRef)(null);
      (0, TO.useLayoutEffect)((() => {
        const OO = gO.current;
        if (!KO.current) {
          var DO;
          const MO = OO.querySelector(`[data-tier="${UO}"]`).getBoundingClientRect(),
            TO = OO.getBoundingClientRect(),
            SO = !0 === (null === (DO = (0, MS.n)()) || void 0 === DO ? void 0 : DO.blockPassTargetClearOfFinal) ? getComputedStyle(OO) : null,
            HO = null === SO ? 0 : parseFloat(SO.scrollPaddingRight),
            IO = null === SO ? 0 : parseFloat(SO.scrollPaddingBottom);
          OO.scrollLeft += MO.left - TO.left - .3 * (OO.clientWidth - HO), OO.scrollTop += MO.top - TO.top - .3 * (OO.clientHeight - IO), eO.current = {
            left: OO.scrollLeft,
            top: OO.scrollTop
          }
        }
        AO || RO((0, bz.c)(OO, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [UO, SO.placeholder]), (0, TO.useLayoutEffect)((() => {
        if (AO) return;
        const OO = gO.current;
        return (0, bz.g)(OO, (() => {
          RO((0, bz.c)(OO, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [AO, RO]), (0, Vz.d)(gO, {
        onWheel: () => {
          KO.current = !0
        }
      });
      const yO = XO > 0 ? xO / XO : 1;
      return (0, IM.jsxs)("div", {
        className: MT()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !pO.hasHyperRank
        }),
        style: QO ? Gz : void 0,
        children: [(0, IM.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, IM.jsxs)("div", {
            className: MT()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !pO.hasHyperRank || ZO
            }),
            ref: zO,
            children: [(0, IM.jsx)(Bz.b, {
              track: "hyper",
              name: LO("seasonPass:hyperTrack"),
              locked: !pO.hasHyperRank
            }), (0, IM.jsx)(Fz.c, {
              waitingCount: uO,
              hasHyperRank: pO.hasHyperRank,
              accruing: CO
            })]
          }), (0, IM.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, IM.jsx)(Bz.b, {
              track: "free",
              name: LO("seasonPass:freeTrack")
            })
          })]
        }), (0, IM.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: gO,
          onPointerDown: () => {
            KO.current = !0
          },
          onScroll: OO => {
            const DO = eO.current,
              {
                scrollLeft: MO,
                scrollTop: TO
              } = OO.currentTarget;
            AO || (null === DO || void 0 === DO ? void 0 : DO.left) === MO && DO.top === TO || jO()
          },
          children: (0, IM.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [EO.tiers.map((OO => {
              const DO = OO.tier,
                MO = function(OO, DO, MO) {
                  if (OO <= DO) return "reached";
                  return MO && OO === DO + 1 ? "earning" : "locked"
                }(DO, PO, CO),
                TO = "earning" === MO,
                HO = DO === EO.tierCount,
                uO = function(OO, DO, MO, TO, SO) {
                  const HO = Math.max(0, Math.min(1, SO));
                  if (OO < DO) return OE;
                  const IO = TO && DO < MO;
                  return OO === DO ? IO ? {
                    left: 1,
                    right: Math.min(1, 2 * HO)
                  } : OE : IO && OO === DO + 1 ? {
                    left: 0 === DO ? HO : Math.max(0, 2 * HO - 1),
                    right: 0
                  } : DE
                }(DO, PO, EO.tierCount, CO, yO);
              return (0, IM.jsx)(SE, {
                tierRewards: OO,
                final: HO,
                drawTiles: HO || DO >= sO.from && DO <= sO.to,
                nodeState: MO,
                roadFillLeft: uO.left,
                roadFillRight: uO.right,
                progress: TO ? yO : 0,
                freeState: SO.tileState({
                  tier: DO,
                  track: "free"
                }),
                hyperState: SO.tileState({
                  tier: DO,
                  track: "hyper"
                }),
                freeClaiming: IO.has((0, Wz.s)({
                  tier: DO,
                  track: "free"
                })),
                hyperClaiming: IO.has((0, Wz.s)({
                  tier: DO,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, IQ.i)(EO, {
                  tier: DO,
                  track: "free"
                }, wO),
                hyperOwnedSuperGems: (0, IQ.i)(EO, {
                  tier: DO,
                  track: "hyper"
                }, wO),
                hasHyperRank: pO.hasHyperRank,
                onClaim: kO
              }, DO)
            })), !SO.placeholder && (0, IM.jsx)(oz, {
              view: SO
            })]
          })
        })]
      })
    }
    const TE = 2;
    const SE = (0, TO.memo)((function(OO) {
      let {
        tierRewards: DO,
        final: MO,
        drawTiles: TO,
        nodeState: SO,
        roadFillLeft: HO,
        roadFillRight: IO,
        progress: uO,
        freeState: kO,
        hyperState: aO,
        freeClaiming: QO,
        hyperClaiming: LO,
        freeOwnedSuperGems: gO,
        hyperOwnedSuperGems: zO,
        hasHyperRank: EO,
        onClaim: PO
      } = OO;
      const {
        tier: xO
      } = DO;
      return (0, IM.jsxs)("div", {
        className: MT()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: MO
        }),
        "data-tier": xO,
        children: [(0, IM.jsx)(uE, {
          tier: xO,
          track: "hyper",
          reward: TO ? DO.hyper : null,
          tileState: aO,
          claiming: LO,
          ownedSuperGems: zO,
          hyperMark: IE(EO, aO),
          final: MO,
          onClaim: PO
        }), (0, IM.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, IM.jsx)(HE, {
            side: "left",
            fill: HO
          }), (0, IM.jsx)(HE, {
            side: "right",
            fill: IO
          }), (0, IM.jsx)(vz.d, {
            tier: xO,
            state: SO,
            progress: uO
          })]
        }), (0, IM.jsx)(uE, {
          tier: xO,
          track: "free",
          reward: TO ? DO.free : null,
          tileState: kO,
          claiming: QO,
          ownedSuperGems: gO,
          hyperMark: null,
          final: MO,
          onClaim: PO
        })]
      })
    }));

    function HE(OO) {
      let {
        side: DO,
        fill: MO
      } = OO;
      return (0, IM.jsx)("span", {
        className: MT()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === DO,
          SeasonPassTrackRoadRight: "right" === DO,
          SeasonPassTrackRoadFilled: MO >= 1
        }),
        children: MO > 0 && MO < 1 && (0, IM.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": MO
          }
        })
      })
    }

    function IE(OO, DO) {
      return OO ? null : "claimed" === DO ? "bolt" : "padlock"
    }

    function uE(OO) {
      let {
        tier: DO,
        track: MO,
        reward: TO,
        tileState: SO,
        claiming: HO,
        ownedSuperGems: IO,
        hyperMark: uO,
        final: kO,
        onClaim: QO
      } = OO;
      const {
        t: LO
      } = (0, aO.E)();
      return TO ? (0, IM.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${MO}`,
        children: (0, IM.jsx)(Jz.e, {
          reward: TO,
          tileState: SO,
          track: MO,
          size: "large",
          onClaim: () => {
            QO({
              tier: DO,
              track: MO
            })
          },
          claiming: HO,
          hyperMark: uO,
          ownedSuperGems: IO,
          onPreview: () => {
            (0, mz.h)(TO, {
              tier: DO,
              track: MO
            })
          },
          children: kO && (0, IM.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: LO("seasonPass:finalReward")
          })
        })
      }) : (0, IM.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${MO}`
      })
    }
    var kE = MO(5254),
      aE = (MO(39140), MO(7114)),
      QE = MO(4925);

    function LE(OO, DO) {
      return null === OO ? {
        name: DO("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : gE(OO)
    }

    function gE(OO) {
      var DO;
      return {
        name: null !== (DO = FQ.c[OO].displayName) && void 0 !== DO ? DO : OO,
        previewUrl: (0, QE.d)(OO)
      }
    }

    function zE(OO) {
      let {
        className: DO,
        onBeforeOpen: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, mM.usePurchasesAllowed)() ? (0, IM.jsxs)(nD.m, {
        className: DO,
        onClick: () => {
          null === MO || void 0 === MO || MO(), (0, JM.s)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, IM.jsx)(OM.b, {
          name: "gift"
        }), " ", TO("store:sendGift")]
      }) : null
    }

    function EE(OO, DO, MO) {
      let TO = null;
      return null !== MO && (TO = MO.unlocked[DO] ? 0 : OO.superGems - MO.superGems), {
        pack: OO.pack,
        earnedBy: (0, IM.jsx)(xT.j, {
          amount: OO.superGems
        }),
        toGo: TO
      }
    }

    function PE(OO, DO) {
      (0, mz.g)((0, IM.jsx)(xE, {
        prize: OO,
        accruing: DO
      }))
    }

    function xE(OO) {
      let {
        prize: {
          pack: DO,
          earnedBy: MO,
          toGo: SO,
          topPlaces: HO
        },
        accruing: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)(), kO = LE(DO, uO), QO = (0, TO.useMemo)((() => null === DO ? null : (0, IQ.k)(DO)), [DO]), LO = function(OO, DO, MO) {
        if (null === DO) return null;
        if (0 === DO) return OO("seasonPass:giftingUnlocked");
        return MO ? OO("seasonPass:giftingPreviewLocked", {
          superGems: DO.toLocaleString()
        }) : OO("seasonPass:seasonOver")
      }(uO, SO, IO);
      return (0, IM.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, IM.jsx)(Bg.b, {
          children: kO.name
        }), (0, IM.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, IM.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: MO
          }), (0, IM.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, IM.jsx)(OM.b, {
              name: "gift"
            }), uO("seasonPass:giftingTab")]
          })]
        }), (0, IM.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== QO && (0, IM.jsx)(mz.e, {
            outfit: QO
          }), null === QO && (0, IM.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, IM.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== kO.previewUrl && (0, IM.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: kO.previewUrl,
                alt: "",
                draggable: !1
              }), null === kO.previewUrl && (0, IM.jsx)(OM.b, {
                name: "crown"
              })]
            })
          })]
        }), null === DO && (0, IM.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: uO("seasonPass:giftingUltraCharacterText")
        }), null !== DO && void 0 !== HO && (0, IM.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, IM.jsx)(NL.d, {
            tier: FQ.c[DO].tier
          }), uO("seasonPass:giftingTopPrizeText", {
            places: HO
          })]
        }), null !== LO && (0, IM.jsxs)("div", {
          className: MT()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === SO
          }),
          children: [(0, IM.jsx)(OM.b, {
            name: 0 === SO ? "check" : "lock"
          }), LO]
        }), 0 !== SO && IO && (0, IM.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, IM.jsx)(zE, {
            onBeforeOpen: mz.f
          })
        })]
      })
    }
    var XE = MO(5230);

    function pE(OO) {
      let {
        config: DO,
        own: MO,
        accruing: TO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)(), HO = (0, mM.usePurchasesAllowed)(), IO = (0, XE.h)(TO && HO);
      return (0, IM.jsxs)(ST.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, IM.jsxs)("div", {
          children: [(0, IM.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, IM.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: SO("seasonPass:giftingExplainerTitle")
            }), (0, IM.jsx)(kz.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, IM.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, IM.jsx)("li", {
                  children: SO("seasonPass:giftingUltraCharacterText")
                }), (0, IM.jsx)("li", {
                  children: SO("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, IM.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: SO("seasonPass:giftingExplainerText")
          })]
        }), (0, IM.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [DO.tiers.map(((OO, DO) => (0, IM.jsx)(wE, {
            prize: EE(OO, DO, MO),
            accruing: TO
          }, OO.pack))), (0, IM.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), DO.topPacks.map(((OO, DO) => {
            let {
              pack: HO,
              places: IO
            } = OO;
            return (0, IM.jsx)(wE, {
              prize: {
                pack: HO,
                earnedBy: SO("seasonPass:giftingTopPlaces", {
                  places: IO
                }),
                toGo: null !== MO && void 0 !== MO && MO.topPacksOwned[DO] ? 0 : null,
                topPlaces: IO
              },
              accruing: TO
            }, HO)
          })), (0, IM.jsx)(wE, {
            prize: {
              pack: null,
              earnedBy: SO("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: TO
          })]
        }), TO && (0, IM.jsx)(zE, {
          className: "SeasonGiftingExplainerCta"
        }), IO && (0, IM.jsx)(XE.e, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function wE(OO) {
      let {
        prize: DO,
        accruing: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)(), SO = LE(DO.pack, TO);
      return (0, IM.jsxs)("button", {
        type: "button",
        className: MT()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === DO.pack
        }),
        onClick: () => {
          PE(DO, MO)
        },
        children: [(0, IM.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== SO.previewUrl && (0, IM.jsx)("img", {
            src: SO.previewUrl,
            alt: "",
            draggable: !1
          }), null === SO.previewUrl && (0, IM.jsx)(OM.b, {
            name: "crown"
          })]
        }), (0, IM.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: SO.name
        }), (0, IM.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: DO.earnedBy
        })]
      })
    }
    MO(39148);
    var CE = MO(7123),
      ZE = MO(5060),
      KE = MO(4848);

    function UE(OO) {
      var DO, MO;
      let {
        leaderboard: TO,
        config: SO,
        accruing: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)(), kO = (0, aE.h)(TO), QO = (0, QE.d)((0, CE.e)(SO).pack), {
        userContext: LO
      } = (0, HO.d)(), gO = (0, CE.g)(SO.tiers, TO.own.superGems, LO.playerHasRank("developer"), !0 === TO.totalsForAll) ? TO.own.superGems : null, zO = SO.tiers.length, EO = void 0 !== TO.around && TO.around.length > 0 ? TO.around : null, PO = null !== EO && EO[0].rank > (null !== (DO = null === (MO = TO.entries.at(-1)) || void 0 === MO ? void 0 : MO.rank) && void 0 !== DO ? DO : 0) + 1;
      return (0, IM.jsxs)(ST.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, IM.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: uO("seasonPass:giftingLeaderboard")
        }), 0 === TO.entries.length && (0, IM.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: uO("seasonPass:giftingEmpty")
        }), TO.entries.length > 0 && (0, IM.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: TO.entries.map((OO => (0, IM.jsx)(sE, {
            entry: OO,
            totalsForAll: !0 === TO.totalsForAll,
            config: SO,
            accruing: IO,
            topPackUrl: QO,
            lastTier: zO
          }, OO.player.name)))
        }), null !== EO && (0, IM.jsxs)("div", {
          className: MT()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === TO.totalsForAll
          }),
          children: [PO && (0, IM.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, IM.jsx)(OM.b, {
              name: "ellipsis"
            })
          }), (0, IM.jsx)("ol", {
            className: MT()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !PO
            }),
            role: "list",
            children: EO.map((OO => (0, IM.jsx)(sE, {
              entry: OO,
              totalsForAll: !0 === TO.totalsForAll,
              config: SO,
              accruing: IO,
              topPackUrl: QO,
              lastTier: zO
            }, OO.player.name)))
          })]
        }), null === EO && null !== kO && (0, IM.jsxs)("div", {
          className: MT()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === TO.totalsForAll
          }),
          children: ["number" === typeof kO && (0, IM.jsxs)(IM.Fragment, {
            children: [(0, IM.jsx)("span", {
              className: "SeasonGiftingRank",
              children: kO.toLocaleString()
            }), (0, IM.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: uO("seasonPass:giftingYou")
            })]
          }), "unnumbered" === kO && (0, IM.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: uO("seasonPass:giftingYou")
          }), "unranked" === kO && (0, IM.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: uO("seasonPass:giftingNotRanked", {
              places: ZE.h.toLocaleString()
            })
          }), (0, IM.jsx)(jE, {
            superGems: gO,
            lastTier: zO
          })]
        })]
      })
    }

    function sE(OO) {
      let {
        entry: DO,
        totalsForAll: MO,
        config: TO,
        accruing: SO,
        topPackUrl: HO,
        lastTier: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)();
      return (0, IM.jsxs)("li", {
        className: MT()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: DO.isOwn,
          SeasonGiftingRowTop: null !== DO.topPlace
        }),
        children: [(0, IM.jsx)("span", {
          className: "SeasonGiftingRank",
          children: DO.rank.toLocaleString()
        }), (0, IM.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, IM.jsx)(KE.h, {
            playerSocialPreview: {
              ...DO.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), MO && (0, IM.jsx)(RE, {
          topPlace: DO.topPlace,
          config: TO,
          accruing: SO
        }), !MO && (0, IM.jsxs)(IM.Fragment, {
          children: [1 === DO.topPlace && (0, IM.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: uO("seasonPass:giftingWinsCharacter"),
            "aria-label": uO("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, IM.jsx)(OM.b, {
              name: "crown"
            })
          }), null !== DO.topPlace && null !== HO && (0, IM.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: HO,
            alt: uO("seasonPass:giftingWinsCape"),
            title: uO("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, IM.jsx)(jE, {
          superGems: DO.superGems,
          lastTier: IO
        })]
      })
    }
    const AE = {
      seasonGifting1GiftBot: "robot"
    };

    function RE(OO) {
      let {
        topPlace: DO,
        config: MO,
        accruing: TO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)(), IO = (0, HO.d)().userContext.getOwnedCosmeticPacks();
      if (null === DO) return null;
      const uO = [];
      1 === DO && uO.push({
        key: "ultra",
        name: SO("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: SO("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const kO = [...MO.topPacks].sort(((OO, DO) => OO.places - DO.places));
      for (const {
          pack: HO,
          places: aO
        }
        of kO)
        if (DO <= aO) {
          var QO;
          const OO = gE(HO);
          uO.push({
            key: HO,
            name: OO.name,
            previewUrl: OO.previewUrl,
            icon: null !== (QO = AE[HO]) && void 0 !== QO ? QO : null,
            prize: {
              pack: HO,
              earnedBy: SO("seasonPass:giftingTopPlaces", {
                places: aO
              }),
              toGo: IO.includes(HO) ? 0 : null,
              topPlaces: aO
            }
          })
        } return (0, IM.jsx)(IM.Fragment, {
        children: uO.map((OO => {
          let {
            key: DO,
            name: MO,
            previewUrl: SO,
            icon: HO,
            prize: IO
          } = OO;
          return (0, IM.jsxs)("button", {
            type: "button",
            className: MT()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === HO
            }),
            title: MO,
            "aria-label": MO,
            onClick: () => {
              PE(IO, TO)
            },
            children: [null !== HO && (0, IM.jsx)(OM.b, {
              name: HO
            }), null === HO && null !== SO && (0, IM.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: SO,
              alt: "",
              draggable: !1
            })]
          }, DO)
        }))
      })
    }

    function jE(OO) {
      let {
        superGems: DO,
        lastTier: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return null === DO ? (0, IM.jsx)(kz.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: TO("seasonPass:giftingTotalsHidden", {
          tier: MO
        })
      }) : (0, IM.jsx)(xT.j, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: DO
      })
    }

    function eE(OO) {
      var DO, MO;
      let {
        config: SO,
        own: HO,
        accruing: IO
      } = OO;
      const {
        t: uO
      } = (0, aO.E)(), kO = null !== (DO = null === HO || void 0 === HO ? void 0 : HO.superGems) && void 0 !== DO ? DO : 0, QO = null !== (MO = null === HO || void 0 === HO ? void 0 : HO.unlocked) && void 0 !== MO ? MO : [], LO = SO.tiers[SO.tiers.length - 1], gO = null !== HO && QO.every(Boolean), zO = Math.min((0, CE.d)(SO.tiers, kO), SO.tiers.length - 1);
      return (0, IM.jsxs)(ST.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, IM.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, IM.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: uO("seasonPass:giftingYourGifts")
          }), gO && IO && (0, IM.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: uO("seasonPass:giftingAllUnlocked")
          }), !IO && (0, IM.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: uO("seasonPass:seasonOver")
          })]
        }), null !== HO && (0, IM.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": uO("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": LO.superGems,
          "aria-valuenow": Math.min(kO, LO.superGems),
          "aria-valuetext": uO("seasonPass:giftingTotalA11y", {
            superGems: kO.toLocaleString()
          })
        }), (0, IM.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: SO.tiers.map(((OO, DO) => {
            const MO = gE(OO.pack),
              aO = (0, aE.e)(SO.tiers, DO, kO);
            return (0, IM.jsxs)(TO.Fragment, {
              children: [(0, IM.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, IM.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * aO + "%"
                  }
                }), null !== HO && DO === zO && (0, IM.jsx)(ST.b, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": aO
                  },
                  children: (0, IM.jsx)(xT.j, {
                    amount: kO
                  })
                })]
              }), (0, IM.jsxs)("button", {
                type: "button",
                className: MT()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: QO[DO]
                }),
                onClick: () => {
                  PE(EE(OO, DO, HO), IO)
                },
                children: [(0, IM.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, IM.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: uO("seasonPass:previewTier", {
                      tier: DO + 1
                    })
                  }), null !== MO.previewUrl && (0, IM.jsx)("img", {
                    src: MO.previewUrl,
                    alt: "",
                    draggable: !1
                  }), QO[DO] && (0, IM.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: uO("seasonPass:giftingUnlocked"),
                    children: (0, IM.jsx)(OM.b, {
                      name: "check"
                    })
                  })]
                }), (0, IM.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: MO.name
                }), (0, IM.jsx)(xT.j, {
                  className: "SeasonGiftingRoadAmount",
                  amount: OO.superGems
                })]
              })]
            }, OO.pack)
          }))
        })]
      })
    }

    function yE(OO) {
      let {
        message: DO,
        onRetry: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, IM.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, IM.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: DO
        }), (0, IM.jsx)(nD.f, {
          className: "SeasonPassScreenRetry",
          onClick: MO,
          children: TO("seasonPass:retry")
        })]
      })
    }
    var iE = MO(7125);

    function YE(OO) {
      let {
        seasonId: DO,
        config: MO,
        accruing: TO
      } = OO;
      const {
        t: SO
      } = (0, aO.E)(), {
        state: IO,
        retry: uO
      } = (0, iE.e)(DO, !0), kO = (0, HO.d)().userContext.getOwnedCosmeticPacks(), QO = "loaded" === IO.status ? {
        superGems: IO.leaderboard.own.superGems,
        unlocked: (0, aE.i)(MO.tiers, IO.leaderboard.own.superGems, kO),
        topPacksOwned: MO.topPacks.map((OO => {
          let {
            pack: DO
          } = OO;
          return kO.includes(DO)
        }))
      } : null;
      return (0, IM.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, IM.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === IO.status && (0, IM.jsxs)(IM.Fragment, {
            children: [(0, IM.jsx)(eE, {
              config: MO,
              own: null,
              accruing: TO
            }), (0, IM.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, IM.jsx)(DM.c, {})
            })]
          }), "error" === IO.status && (0, IM.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, IM.jsx)(yE, {
              message: SO("seasonPass:errorLoadGifting"),
              onRetry: uO
            })
          }), "loaded" === IO.status && null !== QO && (0, IM.jsxs)(IM.Fragment, {
            children: [(0, IM.jsx)(eE, {
              config: MO,
              own: QO,
              accruing: TO
            }), (0, IM.jsx)(UE, {
              leaderboard: IO.leaderboard,
              config: MO,
              accruing: TO
            })]
          })]
        }), (0, IM.jsx)(pE, {
          config: MO,
          own: QO,
          accruing: TO
        })]
      })
    }
    var WE = MO(10151);

    function fE(OO) {
      let {
        show: DO
      } = OO;
      const {
        keys: MO,
        shownKey: TO
      } = nz(DO);
      return (0, IM.jsx)(IM.Fragment, {
        children: MO.map((OO => (0, IM.jsx)(NE, {
          show: OO === TO
        }, OO)))
      })
    }

    function NE(OO) {
      let {
        show: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), SO = (0, qI.g)();
      (0, TO.useEffect)((() => DO ? mz.f : void 0), [DO]);
      const [IO, uO] = (0, Yz.e)(DO, (OO => {
        (0, NO.reportAnalyticsClick)({
          id: "season_pass.open",
          value: OO
        })
      })), {
        userContext: kO
      } = (0, HO.d)(), QO = "loaded" === SO.status ? SO.view : "noSeason" === SO.status ? null : function(OO) {
        var DO;
        let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const TO = (0, qL.t)(MO),
          SO = (0, fz.i)(TO);
        if (null === SO) return null;
        if ((null === (DO = Nz) || void 0 === DO ? void 0 : DO.config) !== SO || Nz.state.hasHyperRank !== OO || lz !== (0, qL.i)()) {
          lz = (0, qL.i)();
          const DO = {
            seasonId: SO.seasonId,
            seasonNumber: SO.seasonNumber,
            xp: 0,
            endsInMs: SO.endsAtMs - TO,
            claimEndsInMs: SO.endsAtMs + SO.claimGraceMs - TO,
            hasHyperRank: OO,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          Nz = {
            ...(0, Wz.h)(SO, DO, MO),
            claimable: [],
            placeholder: !0
          }
        }
        return Nz
      }(kO.getPlayerRanks().includes("hyper"));
      return (0, IM.jsxs)(GD.b, {
        className: "SeasonPassScreen",
        style: DO ? void 0 : Gz,
        bleed: !0,
        children: [null === QO && "loading" === SO.status && (0, IM.jsx)(DM.c, {}), null === QO && "error" === SO.status && (0, IM.jsx)(lE, {}), "noSeason" === SO.status && (0, IM.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, IM.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, IQ.f)(MO)
          })
        }), null !== QO && (0, IM.jsx)(qE, {
          show: DO,
          view: QO,
          claimingKeys: "loaded" === SO.status ? SO.claimingKeys : dE,
          loadFailed: "error" === SO.status,
          tab: IO,
          onTabChange: uO
        })]
      })
    }

    function lE() {
      const {
        t: OO
      } = (0, aO.E)();
      return (0, IM.jsx)(yE, {
        message: OO("seasonPass:errorLoad"),
        onRetry: () => {
          qI.c.retry()
        }
      })
    }
    const dE = new Set;

    function qE(OO) {
      let {
        show: DO,
        view: MO,
        claimingKeys: SO,
        loadFailed: HO,
        tab: IO,
        onTabChange: uO
      } = OO;
      const {
        t: kO
      } = (0, aO.E)(), QO = MO.config.gifting, LO = null !== QO && "gifting" === IO, gO = MO.config.tiers.filter((OO => "needsHyper" === MO.tileState({
        tier: OO.tier,
        track: "hyper"
      }))).length, zO = SO.size > 0, EO = (0, kE.y)(), PO = (0, TO.useRef)({
        view: MO,
        itemsEnabled: EO
      });
      PO.current = {
        view: MO,
        itemsEnabled: EO
      };
      const xO = (0, TO.useCallback)((OO => {
          const {
            view: DO,
            itemsEnabled: MO
          } = PO.current, TO = (0, iz.d)(DO.config, OO);
          null !== TO && (0, Wz.r)(TO, DO, MO) ? (0, mz.h)(TO, OO) : function(OO) {
            qI.c.claim(OO).catch((OO => {
              console.error("Failed to claim season pass reward", OO)
            }))
          }(OO)
        }), []),
        {
          body: XO,
          pageTabs: pO
        } = (0, TO.useContext)(bD.f);
      (0, WE.f)(XO, DO && null !== QO && pO, (OO => {
        uO(1 === OO ? "gifting" : "pass")
      }));
      const {
        keys: wO,
        shownKey: CO
      } = nz(!LO && !HO);
      return (0, IM.jsxs)("div", {
        className: MT()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: LO,
          SeasonPassScreenPlaceholder: MO.placeholder
        }),
        children: [(0, IM.jsx)(cz, {
          view: MO,
          claiming: zO
        }), DO && null !== QO && !pO && (0, IM.jsx)(OQ.b, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: kO("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: kO("seasonPass:giftingTab")
          }],
          value: IO,
          ariaLabel: kO("seasonPass:title"),
          onChange: uO,
          swipeable: !0
        }), LO && (0, IM.jsx)(YE, {
          seasonId: MO.state.seasonId,
          config: QO,
          accruing: (0, Wz.p)(MO)
        }, MO.state.seasonId), !LO && HO && (0, IM.jsx)(lE, {}), wO.map((OO => {
          const HO = !DO || OO !== CO;
          return (0, IM.jsxs)(TO.Fragment, {
            children: [(0, IM.jsx)(ME, {
              view: MO,
              claimingKeys: SO,
              hyperWaitingCount: gO,
              onClaim: xO,
              hidden: HO
            }), (0, IM.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: HO ? Gz : void 0,
              children: [(0, IM.jsx)(rz, {
                count: MO.claimable.length,
                claiming: zO
              }), (0, IM.jsx)(Fz.c, {
                waitingCount: gO,
                hasHyperRank: MO.state.hasHyperRank,
                accruing: (0, Wz.p)(MO)
              })]
            })]
          }, OO)
        }))]
      })
    }
    var hE = MO(4565);

    function rE() {
      return (0, IM.jsx)(hE.d, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var cE = MO(1570);

    function JE(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return MO => (0, IM.jsxs)(IM.Fragment, {
        children: [(0, IM.jsx)("span", {
          className: MO,
          children: OO
        }), DO]
      })
    }

    function BE(OO) {
      return (0, PO.m)((0, PO.t)(OO))
    }

    function mE() {
      const {
        t: OO
      } = (0, aO.E)(), {
        gameState: DO
      } = (0, zO.n)(["gameState"]), MO = (0, qI.i)(), TO = fQ(), SO = !!(0, uO.i)("canCustomiseChar"), HO = qQ(), IO = "inGame" === DO, QO = OO => () => {
        EO.i.openPage(OO)
      }, LO = [{
        key: BE(XO.s.SETTINGS),
        page: XO.s.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: OO("general:settings"),
        name: JE(OO("general:settings")),
        open: QO(XO.s.SETTINGS),
        Shown: null
      }];
      if (IO && !SO || LO.push({
          key: BE(XO.s.CUSTOMISATION),
          page: XO.s.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: OO("general:customize"),
          name: JE(OO("general:customize")),
          open: QO(XO.s.CUSTOMISATION),
          Shown: null
        }), kO.featureFlags.useSocialFeatures && LO.push({
          key: BE(XO.s.SOCIAL),
          page: XO.s.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: OO("socialBar:social"),
          name: JE(OO("socialBar:social"), (0, IM.jsx)(YQ.c, {})),
          open: () => {
            (0, NO.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), EO.i.openPage(XO.s.SOCIAL)
          },
          Shown: null
        }), MO) {
        const DO = null !== MO.gifting;
        LO.push({
          key: BE(XO.s.SEASON_PASS),
          page: XO.s.SEASON_PASS,
          seasonPassTab: DO ? "pass" : null,
          icon: "ticket-perforated",
          title: OO("seasonPass:title"),
          name: JE(OO("seasonPass:title")),
          open: () => {
            (0, Yz.c)("menuTab")
          },
          Shown: null
        }), DO && LO.push({
          key: `${BE(XO.s.SEASON_PASS)}_gifting`,
          page: XO.s.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: OO("seasonPass:giftingTab"),
          name: JE(OO("seasonPass:giftingTab")),
          open: () => {
            (0, Yz.c)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (aQ) {
        const {
          Label: OO,
          Shown: DO
        } = aQ;
        LO.push({
          key: BE(XO.G),
          page: XO.G,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: DO => (0, IM.jsx)(OO, {
            nameClassName: DO
          }),
          open: QO(XO.G),
          Shown: DO
        })
      }
      return TO.shown && LO.push({
        key: BE(XO.s.COSMETIC_SHOP),
        page: XO.s.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: OO("store:title"),
        name: JE(OO("store:title"), (0, IM.jsx)(NQ, {
          badge: TO.badge
        })),
        open: QO(XO.s.COSMETIC_SHOP),
        Shown: null
      }), HO && LO.push({
        key: BE(XO.s.LOBBY_LEADERBOARD),
        page: XO.s.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: lQ.q.icon,
        title: OO("general:lobby"),
        name: JE(OO("general:lobby")),
        open: lQ.q.open,
        Shown: null
      }), LO
    }

    function FE(OO) {
      let {
        entry: DO,
        children: MO
      } = OO;
      const {
        Shown: TO
      } = DO;
      return null === TO ? (0, IM.jsx)(IM.Fragment, {
        children: MO
      }) : (0, IM.jsx)(TO, {
        children: MO
      })
    }

    function tE(OO, DO, MO) {
      return OO.page === DO && (null === OO.seasonPassTab || OO.seasonPassTab === MO)
    }
    var oE = MO(1407);
    const vE = ["full", "named", "compact", "icons"];

    function VE(OO) {
      var DO;
      let {
        entry: MO,
        open: TO,
        joined: SO,
        inGame: HO
      } = OO;
      const IO = {
          ...HO ? {
            role: "button"
          } : (0, nD.kb)({
            focusOnClick: !1
          }),
          ...cE.e
        },
        uO = (0, Qa.d)((OO => {
          (0, nD.cb)(OO.currentTarget), TO || MO.open()
        }), "pointerup");
      return (0, IM.jsxs)("div", {
        ...IO,
        ...(0, NO.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: MO.key
        }, TO),
        onPointerDown: OO => {
          IO.onPointerDown(OO), uO.onPointerDown(OO)
        },
        onPointerUp: OO => {
          IO.onPointerUp(OO), uO.onPointerUp(OO)
        },
        onClick: uO.onClick,
        title: null !== (DO = MO.title) && void 0 !== DO ? DO : void 0,
        "aria-current": TO ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": TO ? "true" : void 0,
        className: MT()("MenuPageTab", {
          MenuPageTabOpen: TO,
          MenuPageTabJoined: SO
        }),
        children: [(0, IM.jsx)(OM.b, {
          name: MO.icon,
          fixedWidth: !0
        }), MO.name("MenuPageTabName")]
      })
    }

    function bE(OO) {
      let {
        page: DO
      } = OO;
      const {
        t: MO
      } = (0, aO.E)(), {
        gameState: SO
      } = (0, zO.n)(["gameState"]), HO = mE(), IO = (0, Yz.h)(), [uO, kO] = (0, TO.useState)(null), [QO, LO] = (0, TO.useState)(null);
      ! function(OO, DO) {
        (0, TO.useLayoutEffect)((() => {
          if (!OO || !DO) return;
          const MO = OO.parentElement,
            TO = () => DO.offsetWidth <= OO.clientWidth + 1,
            SO = new ResizeObserver((() => {
              var OO;
              if ((0, oE.y)(window.innerWidth, window.innerHeight)) return void(MO.dataset.pageTabs = "dropdown");
              let DO = vE.indexOf(null !== (OO = MO.dataset.pageTabs) && void 0 !== OO ? OO : "");
              if (-1 === DO && (DO = void 0 === MO.dataset.pageTabs ? 0 : vE.length - 1, MO.dataset.pageTabs = vE[DO]), TO()) {
                for (; DO > 0; DO--)
                  if (MO.dataset.pageTabs = vE[DO - 1], !TO()) return void(MO.dataset.pageTabs = vE[DO])
              } else {
                for (DO++; DO < vE.length; DO++)
                  if (MO.dataset.pageTabs = vE[DO], TO()) return;
                MO.dataset.pageTabs = "dropdown"
              }
            }));
          SO.observe(MO), SO.observe(OO), SO.observe(DO);
          for (const DO of MO.children)
            if (DO !== OO) {
              SO.observe(DO);
              for (const OO of DO.children) SO.observe(OO)
            } return () => {
            SO.disconnect(), delete MO.dataset.pageTabs
          }
        }), [OO, DO])
      }(uO, QO);
      const gO = "inGame" === SO;
      return (0, IM.jsx)("div", {
        ref: kO,
        className: "MenuPageTabs",
        children: (0, IM.jsx)("div", {
          ref: LO,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": MO("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: HO.map(((OO, MO) => (0, IM.jsx)(FE, {
            entry: OO,
            children: (0, IM.jsx)(VE, {
              entry: OO,
              open: tE(OO, DO, IO),
              joined: MO > 0 && HO[MO - 1].page === OO.page,
              inGame: gO
            })
          }, OO.key)))
        })
      })
    }
    var GE = MO(2146);

    function nE(OO) {
      let {
        entryKey: DO,
        onCount: MO
      } = OO;
      return (0, TO.useEffect)((() => (MO(DO, 1), () => {
        MO(DO, -1)
      })), [DO, MO]), null
    }

    function OP(OO) {
      let {
        entry: DO,
        onTouchPick: MO
      } = OO;
      const TO = (0, Qa.d)((() => {
        MO(DO)
      }), "pointerup");
      return (0, IM.jsxs)("div", {
        ...cE.e,
        onPointerDown: OO => {
          cE.e.onPointerDown(OO), TO.onPointerDown(OO)
        },
        onPointerUp: OO => {
          cE.e.onPointerUp(OO), TO.onPointerUp(OO)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, IM.jsx)(OM.b, {
          name: DO.icon,
          fixedWidth: !0
        }), DO.name("MenuPageTabsDropdownRowName")]
      })
    }

    function DP(OO) {
      var DO, MO;
      let {
        page: SO
      } = OO;
      const {
        t: HO
      } = (0, aO.E)(), {
        gameState: IO
      } = (0, zO.n)(["gameState"]), uO = mE(), kO = (0, Yz.h)(), QO = (0, TO.useRef)(null), [LO, gO] = (0, TO.useState)((() => new Map)), EO = (0, TO.useCallback)(((OO, DO) => {
        gO((MO => {
          var TO;
          return new Map(MO).set(OO, (null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : 0) + DO)
        }))
      }), []);
      (0, TO.useEffect)((() => {
        const OO = QO.current;
        return (0, GE.c)((() => (0, GE.w)() && (0, oT.g)(OO)))
      }), []), (0, TO.useEffect)((() => {
        const OO = QO.current,
          DO = new ResizeObserver((DO => {
            let [MO] = DO;
            0 === MO.contentRect.height && (0, oT.g)(OO)
          }));
        return DO.observe(OO), () => {
          DO.disconnect()
        }
      }), []);
      const PO = uO.filter((OO => null !== OO.Shown)),
        xO = uO.filter((OO => {
          var DO;
          return null === OO.Shown || (null !== (DO = LO.get(OO.key)) && void 0 !== DO ? DO : 0) > 0
        })),
        XO = uO.find((OO => tE(OO, SO, kO))),
        pO = OO => {
          OO !== XO && ((0, NO.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: OO.key
          }), OO.open())
        },
        wO = OO => {
          (0, oT.g)(QO.current), pO(OO)
        };
      return (0, IM.jsxs)("div", {
        ref: QO,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: OO => {
          (0, nD.cb)(OO.currentTarget)
        },
        children: [PO.map((OO => (0, IM.jsx)(FE, {
          entry: OO,
          children: (0, IM.jsx)(nE, {
            entryKey: OO.key,
            onCount: EO
          })
        }, OO.key))), (0, IM.jsx)(oT.d, {
          options: xO.map((OO => ({
            value: OO.key,
            label: (0, IM.jsx)(OP, {
              entry: OO,
              onTouchPick: wO
            })
          }))),
          value: null !== (DO = null === XO || void 0 === XO ? void 0 : XO.key) && void 0 !== DO ? DO : "",
          label: (0, IM.jsxs)(IM.Fragment, {
            children: [(0, IM.jsx)(OM.b, {
              name: null !== (MO = null === XO || void 0 === XO ? void 0 : XO.icon) && void 0 !== MO ? MO : "layer-group",
              fixedWidth: !0
            }), (0, IM.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === XO || void 0 === XO ? void 0 : XO.name("MenuPageTabsDropdownName"), void 0 === XO && (0, IM.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: HO("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== IO,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: OO => {
            const DO = xO.find((DO => DO.key === OO.value));
            pO(DO)
          }
        })]
      })
    }
    var MP = MO(4101),
      TP = MO(39155),
      SP = MO(39160),
      HP = MO(5863),
      IP = MO(39163),
      uP = MO(1381);
    const kP = (0, TO.lazy)((() => Promise.all([MO.e(155), MO.e(265), MO.e(266)]).then((() => MO(42218))).then((OO => ({
      default: OO.CodeEditor
    })))));

    function aP() {
      EO.i.openPage(XO.s.WORLD_CODE)
    }

    function QP() {
      null === EO.i.topDialog() ? EO.i.close() : EO.i.closePage(XO.s.WORLD_CODE)
    }
    const LP = (0, TO.memo)((function(OO) {
        let {
          show: DO
        } = OO;
        const {
          gameState: MO
        } = (0, zO.n)(["gameState"]);
        return "inGame" === MO && (0, IM.jsx)(TO.Suspense, {
          fallback: null,
          children: (0, IM.jsx)(kP, {
            show: DO,
            onOpen: aP,
            onClose: QP,
            isLobbyCode: !0
          })
        })
      })),
      gP = (0, uQ.e)() ? (0, TO.lazy)((() => Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(324), MO.e(358), MO.e(357)]).then((() => MO(44623))))) : null;
    let zP = null;

    function EP() {
      return (0, uQ.e)() ? Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(324), MO.e(358), MO.e(357)]).then((() => MO(44623))).then((OO => {
        zP = OO.default
      })) : Promise.resolve()
    }
    const PP = (0, TO.memo)((function() {
      var OO, DO, MO;
      const {
        t: IO
      } = (0, aO.E)(), {
        gameState: uO,
        crosshairGameView: QO,
        everythingMenuOverLoadingScreen: LO,
        worldPanelHud: gO
      } = (0, zO.n)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), pO = function() {
        const [OO, DO] = (0, TO.useState)((() => zO.e.get("clientEscMenuOptions").legacyNavigationBar));
        return (0, xO.f)("appManagerUpdated|clientEscMenuOptions", (OO => {
          DO(OO.legacyNavigationBar)
        })), OO
      }(), CO = (0, EO.n)(), ZO = (0, uP.b)(CO), KO = (0, PO.q)(ZO), UO = (0, PO.j)(ZO), sO = (0, PO.f)(CO), AO = "inGame" === uO, {
        userContext: RO
      } = (0, HO.d)(), jO = (0, mM.usePurchasesAllowed)(), [eO, yO] = (0, TO.useState)(null), iO = (0, TO.useRef)(null);
      (0, TO.useEffect)((() => {
        KO === XO.s.CUSTOMISATION && (0, NO.reportAnalyticsClick)({
          id: "customise.open",
          value: (0, MP.e)()
        })
      }), [KO]), (0, TO.useEffect)((() => {
        !sO && zO.e.get("everythingMenuOverLoadingScreen") && zO.e.set({
          everythingMenuOverLoadingScreen: !1
        })
      }), [sO]);
      const YO = KO === XO.s.SHOP,
        WO = null !== (OO = zP) && void 0 !== OO ? OO : gP,
        fO = (0, TO.useRef)(null),
        lO = (0, TO.useCallback)((() => null !== fO.current && (0, Hz.f)(fO.current)), []);
      (0, TO.useEffect)((() => EO.i.registerStepBack(lO)), [lO]);
      const dO = sO && !QO && null === (0, PO.y)(CO),
        qO = !(0, kO.isMobileApp)() && (0, HP.i)() && (0, tI.d)(RO.getPlayerRanks()) && (AO || !0 !== (null === (DO = (0, MS.n)()) || void 0 === DO || null === (MO = DO.ads) || void 0 === MO ? void 0 : MO.everyPage)),
        hO = qO && dO && KO !== XO.s.COSMETIC_SHOP && KO !== XO.s.WORLD_CODE;
      const rO = !AO,
        cO = dO && rO;
      let JO = rO || KO === XO.G ? "1" : "0.85";
      null !== gO && (JO = "0"), (0, TO.useLayoutEffect)((() => {
        if (cO) return zO.e.set({
          menuCoversPage: !0
        }), () => {
          zO.e.set({
            menuCoversPage: !1
          })
        }
      }), [cO]), (0, SP.d)("EverythingMenuShown", dO), (0, SP.d)("EverythingMenuCoversPage", cO);
      const BO = (0, TO.useRef)(null),
        mO = dO && AO;
      (0, TP.f)(BO, mO && UO, ".PauseMenuLeave", "leave"), (0, TP.f)(BO, mO, ".EverythingMenuBody", "menu");
      const FO = null !== KO && !YO,
        tO = FO && KO !== XO.s.WORLD_CODE && pO,
        [oO, vO] = (0, TO.useState)(null),
        [VO, bO] = (0, TO.useState)(null),
        GO = (0, TO.useMemo)((() => ({
          page: oO,
          tabs: VO,
          body: fO,
          pageTabs: tO
        })), [oO, VO, tO]),
        [nO, OD] = (0, TO.useState)(0),
        DD = nO > 0;
      (0, TP.f)(BO, mO && FO, DD ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
      const MD = (0, IM.jsx)("div", {
          className: "EverythingMenuBarTabs",
          ref: bO
        }),
        TD = (0, IM.jsx)("div", {
          className: MT()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== eO,
            EverythingMenuCloseButtonInBar: FO
          }),
          onClick: function() {
            var OO;
            const DO = AO || null === (OO = (0, MS.n)()) || void 0 === OO ? void 0 : OO.closeToHome;
            if (void 0 !== DO) {
              if (KO === XO.s.SETTINGS) {
                EO.i.back();
                const OO = EO.i.stack();
                if (OO.length > 0 && !(0, PO.j)(OO)) return
              }
              DO()
            } else EO.i.back()
          },
          children: (0, IM.jsx)(nD.k, {
            className: "EverythingMenuCloseButton",
            padBack: null === eO
          })
        });
      return (0, IM.jsx)(BI.b, {
        showing: sO,
        globallyUniqueKey: HQ.c,
        alwaysMountChildren: !0,
        keepsMovement: YO,
        doGameplayStartStopOnShow: AO && KO !== XO.s.WORLD_CODE,
        children: (0, IM.jsx)(FI.d, {
          className: MT()("EverythingMenuContainer", {
            EverythingMenuOverLoadingScreen: LO,
            EverythingMenuWorldTouchControl: "touchControls" === gO
          }),
          show: dO,
          children: (0, IM.jsx)(mI.b, {
            close: () => {
              EO.i.back()
            },
            escDoesExit: KO !== XO.s.WORLD_CODE,
            togglePointerLock: !1,
            closeClassnameList: null !== eO ? Ya : void 0,
            closeOnPressBackground: fa,
            children: (0, IM.jsxs)("div", {
              className: MT()("EverythingMenu", {
                EverythingMenuWithBar: FO && !DD,
                EverythingMenuWithAd: hO
              }),
              ref: BO,
              style: {
                "--everythingMenuBodyBackgroundOpacity": JO
              },
              children: [(null !== KO && !FO || UO && !AO) && null === eO && TD, null !== KO && null !== eO && (0, SO.createPortal)(TD, eO), (0, IM.jsx)("div", {
                ref: fO,
                className: "EverythingMenuBody",
                "data-pad-initial-area": !0,
                "data-pad-tab-panel": !0,
                children: (0, IM.jsx)(bD.f.Provider, {
                  value: GO,
                  children: (0, IM.jsxs)(bD.c.Provider, {
                    value: OD,
                    children: [CO.some((OO => "pause" === OO.kind)) && (0, IM.jsx)(BQ, {
                      show: UO
                    }), (0, IM.jsx)(WI, {
                      show: KO === XO.s.SETTINGS
                    }), (0, IM.jsx)(JI, {
                      show: KO === XO.s.CUSTOMISATION
                    }), (0, IM.jsx)(Ma.Provider, {
                      value: yO,
                      children: (0, IM.jsx)(TO.Suspense, {
                        fallback: null,
                        children: (0, IM.jsx)(Fa, {
                          show: YO
                        })
                      })
                    }), (0, IM.jsx)(TQ, {
                      show: KO === XO.s.LOBBY_LEADERBOARD
                    }), jO && (0, IM.jsx)(Sz, {
                      show: KO === XO.s.COSMETIC_SHOP
                    }), !jO && (0, IM.jsx)(hg, {
                      show: KO === XO.s.COSMETIC_SHOP
                    }), (0, IM.jsx)(ez, {
                      show: KO === XO.s.SOCIAL
                    }), (0, IM.jsx)(fE, {
                      show: KO === XO.s.SEASON_PASS
                    }), (0, IM.jsx)(LP, {
                      show: KO === XO.s.WORLD_CODE
                    }), WO && KO === XO.G && (0, IM.jsx)(TO.Suspense, {
                      fallback: null,
                      children: (0, IM.jsx)(WO, {})
                    })]
                  })
                })
              }), FO && (0, IM.jsxs)("div", {
                className: MT()("EverythingMenuBar", {
                  EverythingMenuBarCornerOnly: DD,
                  EverythingMenuBarWithPageTabs: tO
                }),
                "data-taps-while-playing": "touchControls" === gO ? "" : void 0,
                children: [(0, IM.jsxs)("div", {
                  className: "EverythingMenuBarStart",
                  children: [!DD && (0, IM.jsx)(QQ.e, {
                    place: "bar"
                  }), !tO && (0, IM.jsx)(Ga.c, {
                    page: KO
                  }), tO && (0, IM.jsx)(DP, {
                    page: KO
                  }), tO && MD, (0, IM.jsx)("div", {
                    className: "EverythingMenuBarPage",
                    ref: vO
                  })]
                }), !tO && MD, tO && (0, IM.jsx)(bE, {
                  page: KO
                }), (0, IM.jsxs)("div", {
                  className: "EverythingMenuBarControls",
                  children: [!AO && (0, wO.isDiscordClient)() && (0, IM.jsx)(nD.R, {
                    className: "EverythingMenuDiscordExit",
                    onClick: () => {
                      (0, iT.u)()
                    },
                    children: IO("settingsMenu:exitGame")
                  }), jO && (0, IM.jsx)(rE, {}), null === eO && TD]
                })]
              }), (0, IM.jsx)(TO.Suspense, {
                fallback: null,
                children: (0, IM.jsx)(IP.b, {})
              }), qO && (0, IM.jsx)(FI.d, {
                ref: iO,
                className: MT()("EverythingMenuBannerDiv", {
                  EverythingMenuBannerDivShop: YO
                }),
                show: hO,
                "data-pad-hint-bar-avoid": !0,
                "data-pad-no-step-in": !0,
                children: (0, IM.jsx)(Iz.b, {
                  info: {
                    adId: 2,
                    adType: "leaderboard",
                    adAlias: "banner_shop"
                  },
                  sizeInfo: {
                    parentRef: iO
                  },
                  showing: hO,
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
  39055: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => aO,
      f: () => QO
    });
    const TO = MO.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      SO = MO.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      HO = MO.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      IO = MO.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      uO = MO.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      kO = new Map([
        [2100, TO],
        [5250, HO],
        [11e3, IO],
        [22e3, uO]
      ]);

    function aO(OO) {
      return kO.get(OO)
    }
    const QO = SO
  },
  39090: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => PO,
      f: () => XO
    });
    MO(39094);
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(1564),
      kO = MO(1940),
      aO = MO(4557),
      QO = MO(1844),
      LO = MO(4203),
      gO = MO(4937),
      zO = MO(3208),
      EO = MO(1386);

    function PO(OO) {
      let {
        endsAt: DO,
        className: MO,
        children: TO
      } = OO;
      return (0, EO.jsxs)(uO.b, {
        level: 2,
        as: "span",
        className: HO()("NewPlayerDealClock", MO),
        children: [(0, EO.jsx)(QO.b, {
          name: "hourglass"
        }), (0, EO.jsx)(aO.f, {
          toTime: DO
        }), TO]
      })
    }

    function xO(OO) {
      let {
        offered: DO,
        needsLogin: MO,
        busy: TO,
        highlight: SO,
        lit: aO,
        onBuy: QO
      } = OO;
      const {
        t: PO
      } = (0, IO.E)(), {
        pack: xO
      } = DO, XO = (0, gO.e)(DO.package), pO = PO("newPlayerDeal:split", {
        usual: xO.usualGems.toLocaleString(),
        bonus: (xO.gems - xO.usualGems).toLocaleString()
      });
      return (0, EO.jsxs)(uO.b, {
        level: 2,
        className: HO()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: SO
        }),
        children: [(0, EO.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [aO && (0, EO.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, EO.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, EO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, EO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, EO.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, EO.jsx)("img", {
            src: zO.b[DO.tier],
            alt: "",
            draggable: !1
          }), (0, EO.jsx)(uO.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: PO("newPlayerDeal:tag")
          })]
        }), (0, EO.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, EO.jsx)(LO.j, {
            className: "NewPlayerDealPackAmount",
            amount: xO.gems
          }), aO && (0, EO.jsx)(uO.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: pO
          }), !aO && (0, EO.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: pO
          })]
        }), (0, EO.jsx)(kO.m, {
          className: "NewPlayerDealBuy",
          loading: TO,
          onClick: QO,
          ariaLabel: PO("newPlayerDeal:buyLabel", {
            amount: xO.gems.toLocaleString(),
            price: XO
          }),
          children: PO(MO ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: XO
          })
        })]
      })
    }

    function XO(OO) {
      let {
        view: DO,
        needsLogin: MO,
        busy: SO,
        highlight: kO,
        lit: aO = !1,
        limitBelow: QO = !0,
        onBuy: LO
      } = OO;
      const {
        t: gO
      } = (0, IO.E)();
      return (0, EO.jsxs)("div", {
        className: HO()("NewPlayerDealPacks", DO.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [DO.packs.map(((OO, DO) => (0, EO.jsxs)(TO.Fragment, {
          children: [DO > 0 && (0, EO.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, EO.jsx)("i", {})
          }), (0, EO.jsx)(xO, {
            offered: OO,
            needsLogin: MO,
            busy: SO,
            highlight: kO === OO.pack.packageId,
            lit: aO,
            onBuy: () => {
              LO(OO)
            }
          })]
        }, OO.pack.packageId))), QO && (0, EO.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, EO.jsx)(uO.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: gO("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39098: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => UO,
      f: () => AO
    });
    MO(39094);
    var TO = MO(4636),
      SO = MO(1960),
      HO = MO(4626),
      IO = MO(4674),
      uO = MO(4737),
      kO = MO(4654),
      aO = MO(1489),
      QO = MO(1804),
      LO = MO(1410),
      gO = MO(1940),
      zO = MO(1844),
      EO = MO(4203),
      PO = MO(4571),
      xO = MO(4688),
      XO = MO(4529),
      pO = MO(4538),
      wO = MO(4547),
      CO = MO(1386);
    const ZO = new uO.c(kO.getBillingClient, kO.addPurchaseRecordListener);

    function KO(OO, DO) {
      return (null === OO || !(0, XO.r)(OO)) && ((0, SO.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${DO.pack.packageId}`
      }), null !== OO && (0, XO.z)(OO), (0, xO.t)() || UO(DO.pack.gems), !0)
    }

    function UO(OO) {
      QO.NotificationProvider.showCustomPopup({
        body: DO => (0, CO.jsx)(sO, {
          gems: OO,
          close: DO
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function sO(OO) {
      let {
        gems: DO,
        close: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, CO.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, CO.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, CO.jsx)(zO.b, {
            name: "circle-check"
          }), (0, CO.jsx)(EO.j, {
            amount: DO
          }), (0, CO.jsx)("span", {
            children: TO("newPlayerDeal:added")
          })]
        }), (0, CO.jsx)(gO.m, {
          className: "NewPlayerDealAddedOk",
          onClick: MO,
          children: TO("general:ok")
        })]
      })
    }

    function AO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: MO
      } = (0, LO.d)(), SO = (OO, MO) => {
        DO(), (0, HO.d)(OO, MO, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: uO,
        notice: aO,
        buy: QO
      } = (0, IO.c)(SO), gO = (0, kO.usePageBillingEligible)(MO), zO = (0, pO.l)(), EO = null === zO ? !gO : zO.guest && !MO.isLoggedIn();
      return {
        purchaseUnderWay: uO,
        notice: aO,
        needsLogin: EO,
        buyPack: function(DO, HO) {
          (0, XO.D)("new_player_deal.buy", (0, wO.c)(DO.arm, OO, HO.pack.packageId)), null === zO ? QO(function(OO) {
            return {
              sku: OO.pack.packageId,
              tier: OO.tier,
              amount: OO.pack.gems,
              bonusPercent: 0,
              package: OO.package
            }
          }(HO), null, "newPlayerDeal", {
            followPending: !1
          }).then((OO => {
            ! function(OO, DO, MO) {
              const SO = (0, XO.e)(DO);
              switch (OO.kind) {
                case "completed":
                  KO(SO, MO);
                  break;
                case "pending":
                case "blocked":
                  ZO.followForPage(OO.intentId, (() => {
                    PO.premiumCurrencyWalletStore.refresh(), KO(SO, MO)
                  }));
                  break;
                case "unknownPackage":
                  (0, XO.M)(DO, null);
                  break;
                case "failed":
                  OO.errorKey === TO.d.newPlayerDealUnavailable && (0, XO.M)(DO, null)
              }
            }(OO, MO, HO)
          })) : EO ? SO(HO.pack.packageId, null) : KO((0, XO.e)(MO), HO) && (0, xO.t)() && (0, xO.H)({
            amount: HO.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: HO.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39163: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => KO,
      c: () => sO,
      e: () => UO
    });
    var TO = MO(63),
      SO = MO(383),
      HO = MO(4238),
      IO = MO(1564),
      uO = MO(1940),
      kO = MO(1844),
      aO = MO(1489),
      QO = MO(13),
      LO = MO(1372),
      gO = MO(39166),
      zO = MO(39171),
      EO = MO(39197);
    const PO = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function xO(OO, DO) {
      const MO = 0 === OO.kills ? null : DO(1 === OO.kills && OO.finalKill ? "postMatch:potgFinalKill" : PO[Math.min(OO.kills, PO.length - 1)]);
      if (0 === OO.beds) return null !== MO && void 0 !== MO ? MO : "";
      if (null === MO) return 1 === OO.beds ? DO("postMatch:potgBedBreak") : DO("postMatch:potgBedBreaks", {
        count: String(OO.beds)
      });
      const TO = 1 === OO.beds ? DO("postMatch:potgBedBreakJoined") : DO("postMatch:potgBedBreaks", {
        count: String(OO.beds)
      });
      return DO("postMatch:potgKillsAndBeds", {
        kills: MO,
        beds: TO
      })
    }
    var XO = MO(39203),
      pO = MO(1386);
    let wO = null;
    const CO = new Set;

    function ZO() {
      const OO = UO(),
        DO = function() {
          const [OO, DO] = (0, TO.useState)(wO);
          return (0, TO.useEffect)((() => {
            const OO = () => {
              DO(wO)
            };
            return CO.add(OO), OO(), () => {
              CO.delete(OO)
            }
          }), []), OO
        }(),
        MO = (0, XO.l)(),
        SO = (0, gO.d)(),
        {
          isUiHidden: HO
        } = (0, QO.n)(["isUiHidden"]);
      return null === OO || DO === OO.key || MO || SO || HO ? null : OO
    }

    function KO() {
      const OO = ZO(),
        DO = function() {
          const {
            isTouchScreen: OO,
            menuStack: DO
          } = (0, QO.n)(["isTouchScreen", "menuStack"]);
          return !OO && (0, LO.f)(DO) && !(0, LO.i)(DO, SO.s.SHOP) && !(0, LO.i)(DO, SO.s.WORLD_CODE)
        }(),
        {
          crosshairGameView: MO
        } = (0, QO.n)(["crosshairGameView"]);
      return null === OO || !DO || MO ? null : (0, pO.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, pO.jsx)(sO, {
          offer: OO,
          close: () => {
            ! function(OO) {
              wO = OO;
              for (const DO of CO) DO()
            }(OO.key)
          }
        })
      })
    }

    function UO() {
      const OO = (0, HO.i)("matchReplay");
      return null !== OO && (0, zO.d)(OO.key) ? null : OO
    }

    function sO(OO) {
      let {
        offer: DO,
        close: MO
      } = OO;
      const {
        t: TO
      } = (0, aO.E)();
      return (0, pO.jsxs)(IO.b, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== DO.play && (0, pO.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, pO.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: TO("postMatch:playOfTheGame", {
              name: DO.play.name
            })
          }), (0, pO.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: xO(DO.play, TO)
          })]
        }), (0, pO.jsxs)(uO.i, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var OO, MO;
            (0, zO.k)(DO.key, null !== (OO = null === (MO = DO.play) || void 0 === MO ? void 0 : MO.playerEntityId) && void 0 !== OO ? OO : null).catch(EO.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, pO.jsx)(kO.b, {
            name: "play"
          }), " ", null !== DO.play ? TO("postMatch:watch") : TO("postMatch:watchMatch")]
        }), void 0 !== MO && (0, pO.jsx)(uO.k, {
          className: "MatchReplayCardClose",
          onClick: MO,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38781: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => zO
    });
    var TO = MO(63),
      SO = MO(1552),
      HO = MO(1489),
      IO = MO(96),
      uO = MO(38787),
      kO = MO(1410),
      aO = MO(1940),
      QO = MO(2236),
      LO = MO(1844),
      gO = MO(1386);

    function zO(OO) {
      var DO;
      let {
        onRenamed: MO,
        passEscape: zO = !1,
        autoFocus: EO = !1
      } = OO;
      const {
        t: PO
      } = (0, HO.E)(), {
        userContext: xO
      } = (0, kO.d)(), [XO, pO] = (0, TO.useState)(null !== (DO = xO.getPlayerName()) && void 0 !== DO ? DO : ""), [wO, CO] = (0, TO.useState)(null), [ZO, KO] = (0, TO.useState)(!1), UO = (0, TO.useRef)(null), sO = (0, TO.useRef)(MO);
      sO.current = MO;
      const AO = (0, TO.useRef)(!0);

      function RO(OO) {
        OO !== XO && ((0, SO.k)(OO) ? (OO = (0, SO.m)(OO), CO(PO("homePage:nameCharacters"))) : CO(null), UO.current && (UO.current.value = OO), pO(OO))
      }
      return (0, TO.useEffect)((() => (AO.current = !0, () => {
        AO.current = !1
      })), []), (0, TO.useEffect)((() => {
        var OO;
        pO(null !== (OO = xO.getPlayerName()) && void 0 !== OO ? OO : "")
      }), [xO]), (0, TO.useEffect)((() => {
        var OO;
        EO && (null === (OO = UO.current) || void 0 === OO || OO.focus())
      }), []), (0, gO.jsxs)(gO.Fragment, {
        children: [(0, gO.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, gO.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [IO.featureFlags.canChangeName && (0, gO.jsx)(QO.b, {
              className: "EnterName",
              placeholderText: PO("homePage:enterName"),
              maxLength: SO.f,
              defaultValue: XO,
              onValueChange: OO => {
                RO(OO)
              },
              forcedText: ZO || !IO.featureFlags.canChangeName ? XO : null,
              blurOnEnter: !0,
              passEscape: zO,
              domRef: UO
            }), (0, gO.jsx)(aO.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                RO((0, SO.e)())
              },
              children: (0, gO.jsx)(LO.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !IO.featureFlags.canChangeName && (0, gO.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, SO.c)(XO, !IO.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, gO.jsx)(aO.f, {
            className: "ChooseNameButton",
            disabled: ZO || XO === xO.getPlayerName(),
            onClick: () => {
              XO.length < SO.h ? CO(PO("homePage:changeNameMinLengthError", {
                length: SO.h
              })) : XO.length > SO.f ? CO(PO("homePage:changeNameMaxLengthError", {
                length: SO.f
              })) : (KO(!0), CO(null), (0, uO.k)(xO, XO).then((OO => {
                var DO;
                "changed" === OO.outcome && (null === (DO = sO.current) || void 0 === DO || DO.call(sO, OO.name));
                AO.current && (KO(!1), "taken" === OO.outcome ? CO(PO("homePage:nameTaken")) : "refused" === OO.outcome ? CO(OO.message) : "failed" === OO.outcome && CO(PO((0, uO.g)(OO.failure))))
              })))
            },
            children: PO("general:choose")
          })]
        }), wO && (0, gO.jsx)("div", {
          className: "ChooseAccNameError",
          children: wO
        })]
      })
    }
  },
  38970: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    var TO = MO(1564),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1960),
      uO = MO(1957),
      kO = MO(2768),
      aO = MO(2558),
      QO = MO(1386);

    function LO(OO) {
      return Array.isArray(OO) ? OO.map((OO => "object" === typeof OO && "style" in OO && OO.style ? {
        ...OO,
        style: {
          ...OO.style,
          colour: void 0,
          color: void 0
        }
      } : OO)) : OO
    }

    function gO(OO) {
      var DO, MO;
      let {
        title: SO,
        buttonText: gO,
        onClick: zO,
        analyticsClick: EO,
        touchPressOn: PO,
        compact: xO = !1
      } = OO;
      return (0, QO.jsxs)(TO.b, {
        level: 2,
        className: HO()("ShopHyperOffer", {
          Compact: xO
        }),
        "data-pad-focusable": !0,
        ...(0, IO.getAnalyticsClickAttributes)(EO),
        ...PO ? (0, uO.d)(zO, PO) : {
          onClick: zO
        },
        children: [(0, QO.jsx)(kO.e, {
          className: "ShopHyperOfferLogo"
        }), (0, QO.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, QO.jsx)(aO.d, {
            text: null !== (DO = LO(SO)) && void 0 !== DO ? DO : ""
          })
        }), !xO && void 0 !== gO && (0, QO.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, QO.jsx)(aO.d, {
            text: null !== (MO = LO(gO)) && void 0 !== MO ? MO : ""
          })
        })]
      })
    }
  },
  38774: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO,
      d: () => QO
    });
    var TO = MO(1489),
      SO = MO(96),
      HO = MO(7224),
      IO = MO(1410),
      uO = MO(1940),
      kO = MO(1844),
      aO = MO(1386);

    function QO(OO) {
      return SO.featureFlags.useLogin && (null !== OO.loggedInInfo || OO.isLoggedIn())
    }

    function LO(OO) {
      let {
        className: DO
      } = OO;
      const {
        t: MO
      } = (0, TO.E)(), {
        userContext: SO
      } = (0, IO.d)();
      return QO(SO) ? (0, aO.jsxs)(uO.R, {
        onClick: () => {
          (0, HO.h)(SO.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: SO.type
        },
        className: DO,
        children: [(0, aO.jsx)(kO.b, {
          name: "right-from-bracket"
        }), MO("auth:signOut")]
      }) : null
    }
  },
  38789: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => XO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(7081),
      IO = MO(1489),
      uO = MO(1844),
      kO = MO(1940),
      aO = MO(1989),
      QO = MO(1804),
      LO = MO(4389),
      gO = MO(1564),
      zO = MO(1386);
    const EO = {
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

    function PO(OO) {
      let {
        platform: DO
      } = OO;
      const MO = "youtube" === DO;
      return (0, zO.jsxs)("span", {
        className: SO()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: MO
        }),
        children: [MO && (0, zO.jsx)(LO.d, {
          variant: "white"
        }), !MO && (0, zO.jsx)(uO.b, {
          name: EO[DO].icon,
          kit: "brands"
        })]
      })
    }

    function xO(OO) {
      let {
        platform: DO,
        link: MO,
        editable: TO,
        userContext: SO,
        onLinksUpdated: LO
      } = OO;
      const {
        t: xO
      } = (0, IO.E)(), XO = EO[DO];
      if (!MO && !TO) return null;

      function pO() {
        var OO;
        if (!SO || !LO) return;
        QO.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: XO.name
            }
          },
          prefixText: HO.v[DO],
          placeholderText: "playBloxd",
          initialValue: null !== (OO = null === MO || void 0 === MO ? void 0 : MO.handle) && void 0 !== OO ? OO : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: MO ? "general:remove" : void 0
        }).getResult().then((async OO => {
          if ("notificationTornDown" !== OO && null !== OO) try {
            "submit" === OO.type ? await aO.d.setSocialLink(SO, DO, OO.value) : await aO.d.clearSocialLink(SO, DO), LO()
          } catch (MO) {
            console.error("Failed to update social link", MO), QO.NotificationProvider.showAlertPopup({
              title: MO.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (MO) {
        const OO = `@${MO.handle}`;
        return (0, zO.jsxs)(gO.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": XO.color
          },
          href: MO.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, zO.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, zO.jsx)(PO, {
              platform: DO
            }), (0, zO.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, zO.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: OO
              })
            })]
          }), TO && (0, zO.jsx)(gO.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, kO.kb)({
              stopPropagation: !0
            }),
            onClick: OO => {
              OO.stopPropagation(), OO.preventDefault(), pO()
            },
            children: (0, zO.jsx)(uO.b, {
              name: "pen-to-square"
            })
          }), !TO && (0, zO.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, zO.jsx)(uO.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, zO.jsxs)(gO.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": XO.color
        },
        ...(0, kO.kb)(),
        onClick: () => {
          pO()
        },
        children: [(0, zO.jsx)(PO, {
          platform: DO
        }), (0, zO.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, zO.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: XO.name
          }), (0, zO.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: xO("homePage:profileSocialLinkAdd")
          })]
        }), (0, zO.jsx)(gO.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, zO.jsx)(uO.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function XO(OO) {
      let {
        socialLinks: DO,
        editable: MO = !1,
        userContext: TO,
        onLinksUpdated: SO
      } = OO;
      if (!MO && 0 === DO.length) return null;
      const IO = new Map(DO.map((OO => [OO.platform, OO]))),
        uO = MO ? HO.s : DO.map((OO => OO.platform));
      return (0, zO.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, zO.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: uO.map((OO => (0, zO.jsx)(xO, {
            platform: OO,
            link: IO.get(OO),
            editable: MO,
            userContext: TO,
            onLinksUpdated: SO
          }, OO)))
        })
      })
    }
  },
  39052: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    var TO = MO(1386);

    function SO(OO) {
      let {
        title: DO
      } = OO;
      return (0, TO.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, TO.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: DO
        })
      })
    }
  },
  38426: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      prefetchStoreOffers: () => IO
    });
    var TO = MO(13),
      SO = MO(4652),
      HO = MO(9918);

    function IO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === TO.e.get("gameState");
      (0, SO.m)(), OO && (0, HO.e)()
    }
  },
  39003: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1386);

    function IO(OO) {
      let {
        owned: DO,
        total: MO
      } = OO;
      return MO <= 1 ? null : (0, HO.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: MO
        }, ((OO, MO) => (0, HO.jsx)("span", {
          className: SO()("TierPip", {
            Filled: MO < DO
          })
        }, MO)))
      })
    }
  },
  13092: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(63),
      SO = MO(2136);

    function HO() {
      const [OO, DO] = (0, TO.useState)(!1);
      return (0, TO.useLayoutEffect)((() => {
        let OO = !0;
        return (0, SO.d)().then((() => {
          OO && DO(!0)
        })), () => {
          OO = !1
        }
      }), []), OO
    }
  },
  39160: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    var TO = MO(63);

    function SO(OO, DO) {
      (0, TO.useLayoutEffect)((() => {
        if (!DO) return;
        const MO = document.documentElement.classList;
        return MO.add(OO), () => {
          MO.remove(OO)
        }
      }), [OO, DO])
    }
  },
  39022: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO
    });
    const TO = (0, MO(1873).e)((OO => OO.PadLobbyShortcuts))
  },
  39008: (OO, DO, MO) => {
    MO.d(DO, {
      C: () => QO,
      F: () => pO,
      c: () => HO,
      d: () => SO,
      e: () => uO,
      i: () => LO,
      l: () => aO,
      m: () => IO,
      n: () => PO,
      p: () => xO,
      t: () => wO,
      u: () => zO,
      w: () => gO,
      y: () => kO
    });
    var TO = MO(390);
    const SO = "bedwarsHud:",
      HO = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function IO(OO) {
      if ("" !== OO) return {
        "--team": (0, TO.$)(OO),
        "--teamText": (0, TO.ab)(OO)
      }
    }

    function uO(OO) {
      return `${(0,TO._)(OO)} Bed`
    }

    function kO(OO) {
      const DO = /^_?(\w+) Bed$/.exec(OO);
      return DO ? (0, TO.N)(DO[1]) : null
    }

    function aO(OO, DO) {
      return OO(`${SO}team_${DO}`)
    }

    function QO(OO, DO) {
      return [...OO.filter((OO => {
        let [MO] = OO;
        return MO === DO
      })), ...OO.filter((OO => {
        let [MO] = OO;
        return MO !== DO
      }))]
    }

    function LO(OO, DO) {
      return OO(`${SO}phase_${DO}`)
    }

    function gO(OO) {
      switch (OO) {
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

    function zO(OO) {
      return "slowerRespawns" === OO ? "hourglass" : "shield-halved"
    }
    const EO = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function PO(OO, DO, MO) {
      return EO.has(DO) ? OO(`${SO}upgrade_${DO}`, {
        level: (0, TO.R)(MO)
      }) : OO("alarm" === DO && MO >= 2 ? `${SO}upgrade_recallAlarm` : `${SO}upgrade_${DO}`)
    }

    function xO(OO) {
      return OO.chest ? null : HO.map((DO => {
        let MO = 0;
        for (const SO of OO.player) {
          var TO;
          if ((null === SO || void 0 === SO ? void 0 : SO.name) === DO) MO += null !== (TO = SO.amount) && void 0 !== TO ? TO : 1
        }
        return MO
      })).join(",")
    }

    function XO(OO) {
      return OO.split(",").map(Number)
    }

    function pO(OO, DO) {
      const MO = null === DO ? void 0 : XO(DO);
      return Object.fromEntries(HO.map(((DO, TO) => {
        var SO;
        const HO = OO[DO],
          IO = null !== (SO = null === HO || void 0 === HO ? void 0 : HO.amount) && void 0 !== SO ? SO : 0,
          uO = null === HO || void 0 === HO ? void 0 : HO.inventoryAmount;
        return [DO, MO && void 0 !== uO ? Math.max(0, IO + MO[TO] - uO) : IO]
      })))
    }

    function wO(OO, DO) {
      const MO = XO(DO);
      return HO.every(((DO, TO) => {
        var SO;
        return (null === (SO = OO[DO]) || void 0 === SO ? void 0 : SO.inventoryAmount) === MO[TO]
      }))
    }
  },
  38855: (OO, DO, MO) => {
    function TO(OO, DO) {
      return OO && !DO
    }
    MO.d(DO, {
      c: () => TO
    })
  },
  38787: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => pO,
      g: () => aO,
      k: () => PO,
      l: () => EO
    });
    var TO = MO(662),
      SO = MO(1552),
      HO = MO(1501),
      IO = MO(1415),
      uO = MO(2332);
    const kO = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function aO(OO) {
      return kO[OO]
    }

    function QO(OO) {
      return (0, uO.d)(OO) ? "outdated" : OO instanceof TO.b ? 429 === OO.httpCode ? "busy" : "server" : "offline"
    }

    function LO(OO, DO, MO) {
      return (0, IO.postJsonWithMetricsCookiesAndJsonResponse)(`${HO.clientSideServerUrls.indexUrl}${DO}`, MO, {
        retries: 3
      }, OO.getMetricsCookies()).catch((OO => (console.error("Bad response from the server when trying to change name:", DO, OO), {
        outcome: "failed",
        failure: QO(OO)
      })))
    }

    function gO(OO) {
      return "outcome" in OO && "failed" === OO.outcome
    }

    function zO(OO) {
      return console.error("Error when trying to get with new name from DB", OO), {
        outcome: "refused",
        message: OO
      }
    }
    async function EO(OO) {
      const DO = await LO(OO, "/index/name/random", {});
      return gO(DO) ? DO : "err" in DO ? zO(DO.err) : (OO.setPlayerName(DO.name), {
        outcome: "changed",
        name: DO.name
      })
    }
    async function PO(OO, DO) {
      const MO = await LO(OO, "/index/name/update", {
        name: DO
      });
      return gO(MO) ? MO : "err" in MO ? zO(MO.err) : MO.nameExists ? {
        outcome: "taken"
      } : (OO.setPlayerName(DO), {
        outcome: "changed",
        name: DO
      })
    }

    function xO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const TO = 1 === DO ? 1 : 10 ** (DO - 1),
        HO = String(TO + Math.floor(MO() * (10 ** DO - TO)));
      return `${OO.slice(0,SO.f-DO)}${HO}`
    }
    const XO = [1, 2, 3, 4];
    async function pO(OO, DO) {
      const MO = await PO(OO, DO);
      if ("taken" !== MO.outcome) return MO;
      for (const TO of XO) {
        const MO = xO(DO, TO),
          SO = await PO(OO, MO);
        if ("taken" !== SO.outcome) return SO
      }
      return {
        outcome: "taken"
      }
    }
  },
  38882: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      f: () => HO,
      h: () => IO
    });
    var TO = MO(38706);
    let SO = null;

    function HO(OO) {
      SO = null === OO ? null : {
        ...OO
      }
    }

    function IO(OO) {
      return null === SO ? OO : {
        horizontal: Math.min(OO.horizontal, SO.horizontal),
        vertical: Math.min(OO.vertical, SO.vertical)
      }
    }

    function uO(OO) {
      const [DO, MO] = (0, TO.e)(OO);
      return null === SO ? [DO, MO] : [Math.max(OO[0], Math.min(DO, SO.horizontal)), Math.max(OO[1], Math.min(MO, SO.vertical))]
    }
  },
  38877: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      c: () => kO
    });
    var TO = MO(13);
    const SO = 24,
      HO = "farNametags",
      IO = 1e5;

    function uO() {
      var OO;
      return null === (OO = TO.e.get("showDistantNametags")) || void 0 === OO || OO
    }

    function kO() {
      var OO;
      return null !== (OO = function() {
        const OO = new URLSearchParams(window.location.search).get(HO),
          DO = null === OO || "" === OO ? NaN : Number(OO);
        return Number.isFinite(DO) && DO >= 0 ? Math.min(DO, IO) : null
      }()) && void 0 !== OO ? OO : uO() ? 0 : SO
    }
  },
  38891: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      e: () => QO,
      i: () => aO
    });
    var TO = MO(901),
      SO = MO(96),
      HO = MO(727),
      IO = MO(1e3);
    const uO = new Set;

    function kO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uO;
      if (IO.g) return;
      const DO = (0, SO.pageOperatingSystem)();
      if ("android" !== DO && "windows" !== DO) return;
      if ("windows" === DO) {
        if ((0, IO.d)("webgl_default")) return;
        return OO => "qualcomm" === (0, SO.normaliseGpuVendor)((0, HO.d)(OO).vendor)
      }
      const MO = (0, TO.p)();
      return null !== MO && OO.has(MO) ? OO => (0, TO.l)((0, HO.d)(OO).vendor, MO) : void 0
    }

    function aO(OO, DO) {
      return "override" === OO ? () => !0 : DO()
    }
    async function QO() {
      try {
        const OO = kO(),
          DO = navigator.gpu;
        if (void 0 === OO || void 0 === DO) return !1;
        const MO = await (0, HO.n)(DO, {
          seed: !1,
          compatibility: OO
        });
        return "string" !== typeof MO && MO.compatibility && !(0, HO.h)(MO.adapter)
      } catch (OO) {
        return console.error("WebGPU compatibility-mode adapter request failed.", OO), !1
      }
    }
  },
  39017: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      f: () => IO
    });
    const TO = [{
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

    function SO(OO) {
      let DO, MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof OO) {
        if (!Number.isFinite(OO)) return "0";
        if (Math.abs(OO) < 100) {
          const DO = OO < 0 ? "-" : "",
            MO = Math.abs(OO);
          return MO >= 10 ? `${DO}${MO.toFixed(1).replace(/\.0$/,"")}` : `${DO}${MO.toFixed(2).replace(/\.?0+$/,"")}`
        }
        DO = BigInt(Math.floor(OO))
      } else DO = OO;
      const SO = DO < 0n ? -DO : DO,
        HO = DO < 0n ? "-" : "",
        IO = SO.toString();
      if (IO.length <= MO) return `${HO}${IO}`;
      const uO = 3 * Math.floor((IO.length - 1) / 3);
      if (uO < 3) return `${HO}${IO}`;
      if (uO > 3 * TO.length) {
        const OO = IO[0],
          DO = IO.slice(1, 3).replace(/0+$/, "");
        return `${HO}${DO?`${OO}.${DO}`:OO}e${IO.length-1}`
      }
      const {
        threshold: kO,
        suffix: aO
      } = TO[TO.length - uO / 3], QO = SO / kO, LO = Number(1000n * (SO % kO) / kO), gO = Number(QO) + LO / 1e3;
      let zO;
      return zO = gO >= 100 ? Math.floor(gO).toString() : gO >= 10 ? gO.toFixed(1).replace(/\.0$/, "") : gO.toFixed(2).replace(/\.?0+$/, ""), `${HO}${zO}${aO}`
    }
    const HO = TO.map((OO => {
      let {
        threshold: DO,
        suffix: MO
      } = OO;
      return {
        threshold: Number(DO),
        suffix: MO
      }
    })).filter((OO => {
      let {
        threshold: DO
      } = OO;
      return Number.isFinite(DO)
    }));

    function IO(OO) {
      const DO = Math.abs(OO),
        MO = OO < 0 ? "-" : "";
      for (const {
          threshold: TO,
          suffix: SO
        }
        of HO)
        if (DO >= TO) {
          const OO = DO / TO;
          if (OO >= 1e3) return `${MO}${DO.toExponential(2).replace("e+","e")}`;
          let HO;
          return HO = OO >= 100 ? Math.floor(OO).toString() : OO >= 10 ? OO.toFixed(1).replace(/\.0$/, "") : OO.toFixed(2).replace(/\.?0+$/, ""), `${MO}${HO}${SO}`
        } return `${MO}${DO}`
    }
  },
  38706: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(861);

    function SO(OO) {
      return [Math.max(TO.g.maxChunkHorizAddDistance, OO[0]), Math.max(TO.g.maxChunkVertAddDistance, OO[1])]
    }
  },
  39102: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = 10
  },
  38715: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      f: () => SO,
      i: () => uO,
      j: () => HO,
      l: () => IO
    });
    const TO = 4194304,
      SO = 16777216,
      HO = 25,
      IO = 4096,
      uO = 8192
  },
  38713: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      g: () => kO,
      h: () => SO,
      l: () => uO,
      p: () => IO,
      q: () => QO,
      r: () => aO,
      v: () => LO
    });
    var TO = MO(38715);
    const SO = "/v1/part",
      HO = "/v1/finish",
      IO = "/v1/release",
      uO = "/v1/relay",
      kO = TO.b,
      aO = 6e4,
      QO = 15e3;

    function LO(OO) {
      return Math.ceil(OO / 16384 * 1e3)
    }
  },
  39094: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);