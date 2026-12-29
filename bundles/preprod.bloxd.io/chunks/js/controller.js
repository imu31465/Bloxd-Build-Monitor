export const id = 37;
export const ids = [37];
export const modules = {
  13088: (kk, ek, Ck) => {
    var Xk = {
      "./nintendo/A.svg": 13097,
      "./nintendo/B.svg": 13099,
      "./nintendo/Down.svg": 13104,
      "./nintendo/Home.svg": 13109,
      "./nintendo/LB.svg": 13112,
      "./nintendo/LS.svg": 13118,
      "./nintendo/LT.svg": 13127,
      "./nintendo/Left.svg": 13133,
      "./nintendo/LeftStick.svg": 13141,
      "./nintendo/Menu.svg": 13150,
      "./nintendo/RB.svg": 13153,
      "./nintendo/RS.svg": 13155,
      "./nintendo/RT.svg": 13159,
      "./nintendo/Right.svg": 13163,
      "./nintendo/RightStick.svg": 13167,
      "./nintendo/Up.svg": 13173,
      "./nintendo/View.svg": 13179,
      "./nintendo/X.svg": 13185,
      "./nintendo/Y.svg": 13194,
      "./playstation/A.svg": 13197,
      "./playstation/B.svg": 13201,
      "./playstation/Down.svg": 13207,
      "./playstation/Home.svg": 13213,
      "./playstation/LB.svg": 13218,
      "./playstation/LS.svg": 13223,
      "./playstation/LT.svg": 13228,
      "./playstation/Left.svg": 13237,
      "./playstation/LeftStick.svg": 13246,
      "./playstation/Menu.svg": 13248,
      "./playstation/RB.svg": 13257,
      "./playstation/RS.svg": 13261,
      "./playstation/RT.svg": 13270,
      "./playstation/Right.svg": 13275,
      "./playstation/RightStick.svg": 13278,
      "./playstation/Up.svg": 13286,
      "./playstation/View.svg": 13289,
      "./playstation/X.svg": 13294,
      "./playstation/Y.svg": 13301,
      "./steamdeck/A.svg": 13308,
      "./steamdeck/B.svg": 13317,
      "./steamdeck/Down.svg": 13321,
      "./steamdeck/Home.svg": 13324,
      "./steamdeck/LB.svg": 13332,
      "./steamdeck/LS.svg": 13341,
      "./steamdeck/LT.svg": 13348,
      "./steamdeck/Left.svg": 13351,
      "./steamdeck/LeftStick.svg": 13356,
      "./steamdeck/Menu.svg": 13359,
      "./steamdeck/RB.svg": 13364,
      "./steamdeck/RS.svg": 13369,
      "./steamdeck/RT.svg": 13375,
      "./steamdeck/Right.svg": 13383,
      "./steamdeck/RightStick.svg": 13385,
      "./steamdeck/Up.svg": 13390,
      "./steamdeck/View.svg": 13398,
      "./steamdeck/X.svg": 13402,
      "./steamdeck/Y.svg": 13411,
      "./xbox/A.svg": 13418,
      "./xbox/B.svg": 13427,
      "./xbox/Down.svg": 13431,
      "./xbox/Home.svg": 13434,
      "./xbox/LB.svg": 13441,
      "./xbox/LS.svg": 13449,
      "./xbox/LT.svg": 13454,
      "./xbox/Left.svg": 13456,
      "./xbox/LeftStick.svg": 13464,
      "./xbox/Menu.svg": 13473,
      "./xbox/RB.svg": 13481,
      "./xbox/RS.svg": 13487,
      "./xbox/RT.svg": 13490,
      "./xbox/Right.svg": 13499,
      "./xbox/RightStick.svg": 13507,
      "./xbox/Up.svg": 13515,
      "./xbox/View.svg": 13519,
      "./xbox/X.svg": 13525,
      "./xbox/Y.svg": 13530
    };

    function Sk(kk) {
      var ek = Tk(kk);
      return Ck(ek)
    }

    function Tk(kk) {
      if (!Ck.o(Xk, kk)) {
        var ek = new Error("Cannot find module '" + kk + "'");
        throw ek.code = "MODULE_NOT_FOUND", ek
      }
      return Xk[kk]
    }
    Sk.keys = function() {
      return Object.keys(Xk)
    }, Sk.resolve = Tk, kk.exports = Sk, Sk.id = 13088
  },
  11266: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      f: () => dk
    });
    var Xk = Ck(62);
    const Sk = "data-tab-swipe-ignore",
      Tk = {
        [Sk]: ""
      },
      wk = 60,
      ik = 2.5,
      Gk = 700,
      Vk = 24,
      Yk = `input, textarea, select, [contenteditable], [${Sk}]`;

    function dk(kk, ek, Ck) {
      const Sk = (0, Xk.useRef)(Ck);
      Sk.current = Ck, (0, Xk.useEffect)((() => {
        const Ck = kk.current;
        if (!ek || null === Ck) return;
        let Xk = null;
        const Tk = kk => {
            Xk = null;
            const ek = kk.touches[0];
            1 !== kk.touches.length || !(kk.target instanceof Element) || ek.clientX < Vk || ek.clientX > window.innerWidth - Vk || null !== kk.target.closest(Yk) || (Xk = {
              x: ek.clientX,
              y: ek.clientY,
              time: kk.timeStamp,
              target: kk.target
            })
          },
          dk = kk => {
            const ek = Xk;
            if (Xk = null, null === ek || kk.touches.length > 0 || kk.timeStamp - ek.time > Gk) return;
            const Tk = kk.changedTouches[0],
              Vk = Tk.clientX - ek.x,
              Yk = Tk.clientY - ek.y;
            Math.abs(Vk) >= wk && Math.abs(Vk) >= ik * Math.abs(Yk) && ! function(kk, ek) {
              for (let Ck = kk; null !== Ck && Ck !== ek; Ck = Ck.parentElement)
                if (Ck.scrollWidth > Ck.clientWidth + 1) {
                  const kk = getComputedStyle(Ck).overflowX;
                  if ("auto" === kk || "scroll" === kk) return !0
                } return !1
            }(ek.target, Ck) && Sk.current(Vk < 0 ? 1 : -1)
          },
          uk = () => {
            Xk = null
          };
        return Ck.addEventListener("touchstart", Tk, {
          passive: !0
        }), Ck.addEventListener("touchend", dk, {
          passive: !0
        }), Ck.addEventListener("touchcancel", uk, {
          passive: !0
        }), () => {
          Ck.removeEventListener("touchstart", Tk), Ck.removeEventListener("touchend", dk), Ck.removeEventListener("touchcancel", uk)
        }
      }), [kk, ek])
    }
  },
  13626: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => Yk,
      i: () => wk,
      k: () => Gk,
      o: () => Vk,
      s: () => dk
    });
    var Xk = Ck(26),
      Sk = Ck(2792);

    function Tk() {
      var kk, ek;
      return null !== (kk = null === (ek = Sk.c.get("_spectatorHud")) || void 0 === ek ? void 0 : ek.watchingId) && void 0 !== kk ? kk : null
    }

    function wk() {
      return null !== Tk()
    }

    function ik() {
      var kk;
      return null !== (null !== (kk = Sk.c.get("_spectatorHud")) && void 0 !== kk ? kk : null)
    }

    function Gk(kk) {
      return function() {
        wk() || kk(...arguments)
      }
    }

    function Vk(kk) {
      const ek = Gk(kk),
        Ck = [(0, Xk.l)("yourAttackHit", ek), (0, Xk.l)("damagedByOtherPlayer", ek), (0, Xk.l)("localGunHitmarker", kk)];
      return () => {
        for (const kk of Ck) kk()
      }
    }

    function Yk(kk, ek) {
      if (null === kk || void 0 === kk) return !1;
      const Ck = Tk();
      return null === Ck ? ek(kk) : `${kk}` === `${Ck}`
    }

    function dk(kk) {
      let ek = Tk();
      return Sk.c.subscribe("_spectatorHud", (() => {
        const Ck = Tk();
        Ck !== ek && (ek = Ck, kk(Ck))
      }))
    }
  },
  13041: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Qk,
      d: () => wk,
      f: () => Sk,
      j: () => Tk,
      m: () => uk,
      n: () => dk,
      p: () => Vk,
      r: () => ik,
      v: () => Xk,
      w: () => Kk
    });
    const Xk = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Sk = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Xk
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Tk = {
        jump: "A",
        sneak: "B",
        sneakToggle: "RS",
        zoom: "RS",
        sprint: "LS",
        attack: "RT",
        use: "LT",
        hotbarPrevious: "LB",
        hotbarNext: "RB",
        inventory: "Y",
        actionButton: "X",
        perspective: "Up",
        pickBlock: "Up",
        drop: "Down",
        emoteWheel: "Left",
        chat: "Right",
        pause: "Menu",
        leaderboard: "View",
        menuConfirm: "A",
        menuBack: "B",
        menuTabPrevious: "LB",
        menuTabNext: "RB",
        menuPageUp: "LT",
        menuPageDown: "RT",
        menuSecondary: "X",
        menuToggleCursor: "LS",
        inventoryPrimary: "A",
        inventorySecondary: "X",
        inventoryQuickMove: "RS",
        inventoryClose: "B",
        inventoryPanelPrevious: "LB",
        inventoryPanelNext: "RB",
        inventoryDrop: "View",
        inventoryHotbarSwap: "LS",
        keyboardType: "A",
        keyboardBackspace: "X",
        keyboardSpace: "Y",
        keyboardCaretLeft: "LB",
        keyboardCaretRight: "RB",
        keyboardShift: "LT",
        keyboardSymbols: "RT",
        keyboardSubmit: "Menu",
        keyboardClose: "B",
        keyboardChannel: "View"
      },
      wk = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      ik = kk => {
        var ek;
        return null !== (ek = wk.find((ek => ek.includes(kk)))) && void 0 !== ek ? ek : [kk]
      },
      Gk = Object.fromEntries(Sk.flatMap((kk => {
        let {
          group: ek,
          actions: Ck
        } = kk;
        return Ck.map((kk => [kk, ek]))
      }))),
      Vk = kk => Gk[kk],
      Yk = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      dk = kk => {
        var ek;
        return [Vk(kk), ...null !== (ek = Yk[kk]) && void 0 !== ek ? ek : []]
      },
      uk = new Set(["menu", "inventory", "keyboard"]),
      Kk = {
        jump: "jump",
        crouch: "sneak",
        sprint: "sprint",
        "primary-fire": "attack",
        "alt-fire": "use",
        SpecialAction1: "actionButton",
        SpecialAction2: "actionButton",
        ReloadGun: "actionButton",
        DropItem: "drop",
        SwapCameraZoom: "perspective",
        Zoom: "zoom",
        "mid-fire": "pickBlock",
        OpenInventory: "inventory",
        OpenSettings: "pause",
        OpenLobbyLeaderboard: "leaderboard",
        OpenShop: "leaderboard",
        OpenEmoteWheel: "emoteWheel"
      },
      Qk = new Set(["forward", "backward", "left", "right"])
  },
  13039: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Ak,
      B: () => fk,
      F: () => Yk,
      J: () => nk,
      L: () => qk,
      b: () => ck,
      e: () => Uk,
      g: () => uk,
      k: () => Kk,
      o: () => rk,
      q: () => ak,
      r: () => Zk,
      v: () => yk,
      x: () => bk,
      y: () => pk
    });
    var Xk = Ck(13041),
      Sk = Ck(13047),
      Tk = Ck(13020),
      wk = Ck(13062);
    const ik = kk => {
        var ek, Ck;
        return null !== (ek = null === (Ck = Xk.d.find((ek => {
          let [Ck] = ek;
          return Ck === kk
        }))) || void 0 === Ck ? void 0 : Ck[1]) && void 0 !== ek ? ek : kk
      },
      Gk = (kk, ek) => {
        var Ck;
        const Sk = ik(ek);
        return null !== (Ck = kk[Sk]) && void 0 !== Ck ? Ck : Xk.j[Sk]
      },
      Vk = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((kk => {
        let [ek, Ck] = kk;
        return [
          [ek, Ck],
          [Ck, ek]
        ]
      }))),
      Yk = (kk, ek) => null !== kk && void 0 !== kk ? kk : "nintendo" === ek,
      dk = kk => Yk((0, Sk.j)().swapConfirmBack, (0, Sk.m)()) && Vk.get(kk) || kk,
      uk = kk => Gk((0, Sk.j)().bindings, dk(kk)),
      Kk = kk => Xk.j[ik(dk(kk))],
      Qk = Object.keys(Xk.j),
      Jk = kk => "gameplay" === (0, Xk.p)(kk) ? ["gameplay"] : (0, Xk.n)(kk),
      Pk = (kk, ek) => {
        const Ck = Jk(ek);
        return Jk(kk).some((kk => Ck.includes(kk)))
      },
      xk = (kk, ek, Ck) => {
        const Sk = Gk(kk, ek),
          wk = new Set((0, Xk.r)(ek)),
          Vk = [...wk];
        for (let Xk = Vk.pop(); Xk; Xk = Vk.pop())
          for (const ek of Qk) {
            const Tk = Gk(kk, ek);
            wk.has(ek) || Tk !== Ck && Tk !== Sk || !Pk(Xk, ek) || (wk.add(ek), Vk.push(ek))
          }
        const Yk = {
          ...kk
        };
        for (const dk of wk) {
          const ek = Gk(kk, dk) === Sk ? Ck : Sk,
            wk = (0, Xk.n)(dk).some((kk => Xk.m.has(kk)));
          if ((0, Tk.G)(ek) && wk) return null;
          Yk[ik(dk)] = ek
        }
        for (const Tk of Object.keys(Yk)) Yk[Tk] === Xk.j[Tk] && delete Yk[Tk];
        return Yk
      },
      ck = (kk, ek) => null !== xk((0, Sk.j)().bindings, dk(kk), ek),
      Ak = (kk, ek) => {
        if (uk(kk) === ek) return !0;
        const Ck = xk((0, Sk.j)().bindings, dk(kk), ek);
        return !!Ck && ((0, Sk.o)({
          bindings: Ck
        }), !0)
      },
      yk = (kk, ek) => {
        const Ck = (0, Xk.r)(ek);
        return Qk.filter((ek => ik(ek) === ek && !Ck.includes(ek) && Gk(kk, dk(ek)) !== uk(ek)))
      },
      Uk = ["southpaw", "triggersSwapped"],
      Rk = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      lk = kk => Object.keys(Rk[kk]),
      pk = (kk, ek) => "southpaw" === kk ? ek.swapSticks : lk(kk).every((Ck => Gk(ek.bindings, Ck) === Rk[kk][Ck])),
      nk = (kk, ek) => {
        const Ck = (0, Sk.j)();
        let Tk = Ck.bindings;
        for (const Sk of lk(kk)) {
          const Ck = ek ? Rk[kk][Sk] : Xk.j[Sk];
          if (Tk = xk(Tk, Sk, Ck), !Tk) return !1
        }
        return (0, Sk.o)({
          swapSticks: "southpaw" === kk ? ek : Ck.swapSticks,
          bindings: Tk
        }), !0
      },
      fk = () => {
        (0, Sk.o)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Zk = () => (0, Sk.j)().swapSticks ? "RightStick" : "LeftStick",
      ak = () => (0, Sk.j)().swapSticks ? "LeftStick" : "RightStick",
      qk = kk => (0, Sk.j)().swapSticks && (0, Tk.G)(kk),
      bk = kk => qk(kk) ? Zk() : ak(),
      rk = kk => {
        if (Xk.A.has(kk)) return Zk();
        const ek = Xk.w[kk];
        return ek && ("leaderboard" !== ek || (0, wk.g)(kk, (0, wk.e)())) ? uk(ek) : null
      }
  },
  13005: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      ControllerCategory: () => dw,
      ControllerGlyph: () => dS,
      ControllerRoot: () => YT,
      PadLobbyShortcuts: () => ZT,
      PadSneakChip: () => xT,
      PadTooltip: () => AT,
      attachPressToContinue: () => zT,
      getBoundButton: () => Yk.g,
      getControllerSettings: () => uk.j,
      getGlyphForNoaAction: () => Yk.o,
      getInventoryCursorState: () => Kw,
      getMenuShortcutButton: () => IC,
      getPadGlyphIconName: () => QT,
      getPadGlyphIconUrl: () => JT,
      getPadRepeatTiming: () => Jk.h,
      handOverPadFocus: () => Jw,
      hasActivePad: () => uw,
      isPadSteppingSlots: () => Qw
    });
    const Xk = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Sk = Ck(1510),
      Tk = Ck(1954),
      wk = Ck(13011),
      ik = Ck(83),
      Gk = Ck(21),
      Vk = Ck(26),
      Yk = Ck(13039),
      dk = Ck(13071),
      uk = Ck(13047),
      Kk = Ck(13075),
      Qk = Ck(13020),
      Jk = Ck(13544),
      Pk = Ck(13549),
      xk = Ck(2372);
    const ck = (kk, ek, Ck) => Math.max(ek, Math.min(Ck, kk)),
      Ak = kk => Math.min(kk.width, kk.height) / 720,
      yk = kk => Math.max(.15, kk);
    class Uk {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(kk, ek) {
        const Ck = Math.hypot(kk.x, kk.y) >= (kk => Math.max(.3, kk))(ek);
        return this.locked ? (this.locked = Ck, !1) : Ck
      }
    }
    const Rk = (kk, ek) => {
        const Ck = ck(ek.dtMs, 0, 100),
          Xk = Ck / 1e3,
          Sk = Ak(ek.viewport) * (ek.cursorSpeedPercent / 100),
          Tk = (0, Qk.h)(ek.stick, yk(ek.moveDeadzone)),
          wk = Math.hypot(Tk.x, Tk.y),
          ik = ((kk, ek, Ck) => {
            if (ek < .3) return 0;
            const Xk = Ck / 350;
            return ek >= .85 ? Math.min(1, kk + Xk) : Math.max(0, kk - Xk)
          })(kk.speedRamp, wk, Ck);
        let Gk = kk.x,
          Vk = kk.y;
        if (wk > 0) {
          const kk = .45 + .55 * ik,
            Ck = ek.context.overInteractive ? .45 : 1,
            Yk = 1400 * (kk => {
              const ek = ck(kk, 0, 1);
              return .3 * ek + .7 * ek * ek
            })(wk) * Sk * kk * Ck;
          Gk += Tk.x / wk * Yk * Xk, Vk += Tk.y / wk * Yk * Xk
        }
        const Yk = Math.hypot(ek.dpad.x, ek.dpad.y);
        if (Yk > 0) {
          const kk = 500 * Sk;
          Gk += ek.dpad.x / Yk * kk * Xk, Vk += ek.dpad.y / Yk * kk * Xk
        }
        const dk = ek.context.magnetTarget;
        if (dk && wk < .3 && 0 === Yk) {
          const kk = ((kk, ek, Ck, Xk, Sk) => {
            const Tk = ek.x - kk.x,
              wk = ek.y - kk.y,
              ik = Math.hypot(Tk, wk);
            if (0 === ik) return {
              x: 0,
              y: 0
            };
            const Gk = Math.min(ik, Sk * (1 - Xk / .3));
            let Vk = Tk / ik * Gk,
              Yk = wk / ik * Gk;
            if (Xk > 0) {
              const kk = Ck.x / Xk,
                ek = Ck.y / Xk,
                Sk = Vk * kk + Yk * ek;
              Sk < 0 && (Vk -= Sk * kk, Yk -= Sk * ek)
            }
            return {
              x: Vk,
              y: Yk
            }
          })({
            x: Gk,
            y: Vk
          }, dk, Tk, wk, 120 * Ak(ek.viewport) * Xk);
          Gk += kk.x, Vk += kk.y
        }
        return {
          x: ck(Gk, 0, Math.max(0, ek.viewport.width - 1)),
          y: ck(Vk, 0, Math.max(0, ek.viewport.height - 1)),
          speedRamp: ik
        }
      },
      lk = kk => {
        const ek = (0, Qk.h)(kk, .2);
        return 0 !== ek.x || 0 !== ek.y
      },
      pk = (kk, ek) => {
        const Ck = (0, Qk.h)(kk, .2),
          Xk = Math.hypot(Ck.x, Ck.y);
        if (0 === Xk) return {
          x: 0,
          y: 0
        };
        const Sk = Xk * Xk * 1600,
          Tk = ck(ek, 0, 100) / 1e3;
        return {
          x: Ck.x / Xk * Sk * Tk,
          y: Ck.y / Xk * Sk * Tk
        }
      };
    var nk = Ck(5868),
      fk = Ck(62),
      Zk = Ck(1363),
      ak = Ck.n(Zk),
      qk = Ck(1402);
    let bk = 0,
      rk = !1;
    class Mk {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(kk) {
        this.element = kk, this.shownKey = "", this.gap = null
      }
      show(kk) {
        const ek = this.element;
        if (!ek) return;
        const Ck = kk ? this.keepOnScreen(ek, kk) : null,
          Xk = Ck ? `${Ck.left},${Ck.top},${Ck.width},${Ck.height}` : "";
        if (Xk === this.shownKey) return;
        const Sk = "" === this.shownKey;
        this.shownKey = Xk, ek.classList.toggle("Visible", null !== Ck), Ck && (ek.classList.toggle("Snap", Sk), ek.style.width = `${Ck.width}px`, ek.style.height = `${Ck.height}px`, ek.style.transform = `translate(${Ck.left}px, ${Ck.top}px)`, Sk && (ek.offsetWidth, ek.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(kk, ek) {
        var Ck;
        const Xk = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!rk){rk=!0;const kk=document.createElement("div");kk.setAttribute("aria-hidden","true"),kk.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(kk),new ResizeObserver((()=>{bk++})).observe(kk)}return String(bk)})()}`;
        (null === (Ck = this.gap) || void 0 === Ck ? void 0 : Ck.key) !== Xk && (this.gap = {
          px: parseFloat(getComputedStyle(kk).paddingLeft) || 0,
          key: Xk
        });
        const Sk = this.gap.px + 2,
          Tk = Math.max(ek.left, Sk),
          wk = Math.max(ek.top, Sk),
          ik = Math.min(ek.left + ek.width, window.innerWidth - Sk),
          Gk = Math.min(ek.top + ek.height, window.innerHeight - Sk);
        return ik <= Tk || Gk <= wk ? ek : {
          left: Tk,
          top: wk,
          width: ik - Tk,
          height: Gk - wk
        }
      }
    }
    const jk = kk => {
      let {
        placer: ek,
        className: Ck
      } = kk;
      const Xk = (0, fk.useCallback)((kk => {
        ek.setElement(kk)
      }), [ek]);
      return (0, qk.jsx)("div", {
        ref: Xk,
        className: ak()("PadReticle", Ck),
        "aria-hidden": !0
      })
    };
    var Lk = Ck(13551);
    const zk = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const hk = new class {
      constructor() {
        this.state = zk, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(kk) {
        if (ek = this.state, Ck = kk, (ek.visible || Ck.visible) && (ek.visible !== Ck.visible || ek.x !== Ck.x || ek.y !== Ck.y || ek.pressed !== Ck.pressed)) {
          var ek, Ck;
          this.state = kk;
          for (const ek of this.listeners) ek(kk)
        }
      }
      hide() {
        this.set(zk)
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    };
    var Dk = Ck(13562);
    const Ek = (kk, ek) => {
        let {
          kind: Ck,
          holding: Xk,
          hasPress: Sk,
          hasBack: Tk,
          slotHasItem: wk
        } = ek;
        switch (kk) {
          case "primary":
            return "slot" === Ck ? "slotPrimary" : "recipe" === Ck || "button" === Ck ? Sk ? "pressPrimary" : "click" : "textField" === Ck ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Ck ? "slotSecondary" : "button" !== Ck && "recipe" !== Ck || !Sk ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Ck && wk ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Ck && wk && !Xk ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Xk ? "cancel" : Tk ? "pressBack" : "close"
        }
      },
      sk = kk => {
        const ek = [];
        if (kk.hotbarPicking) return ek.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), ek.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), ek;
        if (kk.holding) "slot" === kk.kind ? (ek.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), ek.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === kk.kind && ek.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), ek.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), ek.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), kk.openButtonCloses && ek.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Ck;
          "slot" === kk.kind && kk.slotHasItem ? (ek.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), ek.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), ek.push({
            actions: ["inventoryQuickMove"],
            labelKey: kk.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), ek.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), ek.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== kk.kind && "recipe" !== kk.kind || !kk.pressHints ? "button" === kk.kind || "recipe" === kk.kind ? ek.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === kk.kind && ek.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (kk.pressHints.primary && ek.push({
            actions: ["inventoryPrimary"],
            labelKey: kk.pressHints.primary
          }), kk.pressHints.secondary && ek.push({
            actions: ["inventorySecondary"],
            labelKey: kk.pressHints.secondary
          }));
          const Xk = null === (Ck = kk.pressHints) || void 0 === Ck ? void 0 : Ck.back;
          Xk && ek.push({
            actions: ["inventoryClose"],
            labelKey: Xk
          });
          const Sk = [];
          kk.openButtonCloses && Sk.push("inventory"), Xk || Sk.push("inventoryClose"), Sk.length > 0 && ek.push({
            actions: Sk,
            labelKey: "inventoryClose"
          })
        }
        return ek.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), kk.hasCategories ? ek.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : kk.hasList && ek.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), ek
      };
    var Ik = Ck(13568),
      tk = Ck(3346);
    class Wk {
      constructor(kk) {
        this.probes = kk, this.byContainer = new Map, this.byParent = new Map
      }
      find(kk, ek) {
        const Ck = (0, nk.i)(kk, "y", ek);
        if (!Ck) return null;
        let Xk = this.byContainer.get(Ck);
        return Xk || (this.probes.push({
          element: Ck,
          rect: Ok(Ck.getBoundingClientRect())
        }), Xk = {
          container: Ck,
          box: (0, nk.m)(Ck),
          group: mk(Ck)
        }, this.byContainer.set(Ck, Xk)), Xk
      }
      findForParent(kk, ek) {
        let Ck = this.byParent.get(kk);
        return void 0 === Ck && (Ck = this.find(kk, ek), this.byParent.set(kk, Ck)), Ck
      }
    }
    const Hk = new WeakMap;
    let vk = 0;
    const mk = kk => {
        let ek = Hk.get(kk);
        return ek || (ek = "el:" + vk++, Hk.set(kk, ek)), ek
      },
      Ok = kk => ({
        left: kk.left,
        top: kk.top,
        width: kk.width,
        height: kk.height
      }),
      gk = kk => kk.width > 0 && kk.height > 0,
      Nk = (kk, ek) => gk(kk) && kk.left + kk.width > 0 && kk.top + kk.height > 0 && kk.left < ek.width && kk.top < ek.height,
      Bk = (kk, ek, Ck) => {
        const Xk = kk.top + kk.height / 2;
        return Nk(kk, ek) && (!Ck || Xk >= Ck.top && Xk <= Ck.bottom)
      },
      Fk = kk => ({
        x: kk.left + kk.width / 2,
        y: kk.top + kk.height / 2
      }),
      ke = (kk, ek, Ck) => kk < 0 ? Ck >= 0 ? 0 : ek - 1 : ((kk + Ck) % ek + ek) % ek,
      ee = kk => "Left" === kk || "Right" === kk,
      Ce = (kk, ek, Ck) => {
        const Xk = ee(Ck),
          Sk = Xk ? kk.top : kk.left,
          Tk = Xk ? kk.height : kk.width,
          wk = Xk ? ek.top : ek.left,
          ik = Xk ? ek.height : ek.width,
          Gk = Math.max(0, Math.max(wk - (Sk + Tk), Sk - (wk + ik)));
        return Tk > 1.5 * ik ? {
          gap: Gk,
          offset: Math.max(0, wk - Sk) + .1 * Math.max(0, Sk - wk)
        } : {
          gap: Gk,
          offset: Math.abs(wk + ik / 2 - (Sk + Tk / 2))
        }
      },
      Xe = (kk, ek, Ck) => {
        const Xk = ((kk, ek, Ck) => {
          const Xk = Fk(kk),
            Sk = Fk(ek),
            Tk = ee(Ck) ? Math.min(kk.width, ek.width) / 4 : Math.min(kk.height, ek.height) / 4;
          switch (Ck) {
            case "Right":
              return Sk.x - Xk.x >= Tk ? Math.max(0, ek.left - (kk.left + kk.width)) : null;
            case "Left":
              return Xk.x - Sk.x >= Tk ? Math.max(0, kk.left - (ek.left + ek.width)) : null;
            case "Down":
              return Sk.y - Xk.y >= Tk ? Math.max(0, ek.top - (kk.top + kk.height)) : null;
            case "Up":
              return Xk.y - Sk.y >= Tk ? Math.max(0, kk.top - (ek.top + ek.height)) : null
          }
        })(kk, ek, Ck);
        if (null === Xk) return null;
        const Sk = Ce(kk, ek, Ck);
        return Xk + 3 * Sk.gap + .5 * Sk.offset
      },
      Se = (kk, ek) => ek.visible || null !== ek.scrollGroup && ek.scrollGroup === kk.scrollGroup,
      oe = (kk, ek, Ck, Xk) => {
        let Sk = null,
          Tk = 1 / 0;
        for (const wk of ek) {
          if (wk.key === kk.key || !Se(kk, wk) || !Xk(wk)) continue;
          const ek = Xe(kk.rect, wk.rect, Ck);
          null !== ek && ek < Tk && (Sk = wk, Tk = ek)
        }
        return Sk
      },
      Te = (kk, ek, Ck) => {
        const Xk = oe(kk, ek, Ck, (() => !0));
        if (!Xk || ee(Ck) || null === kk.scrollGroup || Xk.scrollGroup === kk.scrollGroup) return Xk;
        const Sk = oe(kk, ek, Ck, (ek => 0 === Ce(kk.rect, ek.rect, Ck).gap));
        return null !== Sk && void 0 !== Sk ? Sk : Xk
      },
      we = (kk, ek, Ck) => {
        let Xk = null,
          Sk = 1 / 0;
        for (const Tk of ek) {
          if (!Tk.visible || Ck && !Ck(Tk)) continue;
          const ek = Fk(Tk.rect),
            wk = Math.hypot(ek.x - kk.x, ek.y - kk.y);
          wk < Sk && (Xk = Tk, Sk = wk)
        }
        return Xk
      },
      ie = kk => {
        const {
          rect: ek,
          clip: Ck
        } = kk;
        if (!Ck) return ek;
        const Xk = Math.max(ek.left, Ck.left),
          Sk = Math.max(ek.top, Ck.top);
        return {
          left: Xk,
          top: Sk,
          width: Math.min(ek.left + ek.width, Ck.left + Ck.width) - Xk,
          height: Math.min(ek.top + ek.height, Ck.top + Ck.height) - Sk
        }
      },
      Ge = (kk, ek) => ek.x >= kk.left && ek.x < kk.left + kk.width && ek.y >= kk.top && ek.y < kk.top + kk.height,
      Ve = (kk, ek) => {
        let Ck = null,
          Xk = 1 / 0;
        for (const Sk of ek) {
          const ek = ie(Sk);
          (Sk.visible || Sk.clip) && Ge(ek, kk) && (ek.width * ek.height < Xk && (Ck = Sk, Xk = ek.width * ek.height))
        }
        return Ck
      },
      Ye = kk => {
        let ek = null;
        for (const Ck of kk) {
          if (!Ck.visible) continue;
          if (!ek) {
            ek = Ck;
            continue
          }
          const kk = Math.min(ek.rect.height, Ck.rect.height) / 2,
            Xk = Ck.rect.top - ek.rect.top;
          (Xk < -kk || Math.abs(Xk) <= kk && Ck.rect.left < ek.rect.left) && (ek = Ck)
        }
        return ek
      },
      de = (kk, ek, Ck, Xk, Sk) => {
        const Tk = Sk % ek,
          wk = Math.floor(Sk / ek);
        return {
          left: kk.left + Tk * Ck,
          top: kk.top + wk * Xk,
          width: kk.width,
          height: kk.height
        }
      },
      ue = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Ke = ".LazyLoadedItemWrapper",
      Qe = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Je = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Pe = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      xe = kk => kk.hasAttribute("data-inven-idx") ? "slot" : kk.hasAttribute("data-recipe-key") ? "recipe" : kk.hasAttribute("data-craft-ingredient") || (0, tk.t)(kk) ? "info" : (0, Lk.T)(kk) ? "textField" : "button",
      ce = (kk, ek) => "slot" === ek ? Number(kk.getAttribute("data-inven-idx")) : null,
      Ae = kk => kk.matches(Ke) ? kk.querySelector(Qe) : kk,
      ye = kk => {
        var ek, Ck;
        return {
          element: kk,
          recipe: null !== (ek = kk && (null === (Ck = Ae(kk)) || void 0 === Ck ? void 0 : Ck.getAttribute("data-recipe-key"))) && void 0 !== ek ? ek : null
        }
      },
      Ue = kk => {
        const ek = Ae(kk);
        if (!ek) return {
          kind: "pending",
          idx: null
        };
        const Ck = xe(ek);
        return {
          kind: Ck,
          idx: ce(ek, Ck)
        }
      },
      Re = kk => {
        const ek = [];
        for (const [Ck, Xk] of Je) {
          kk.matches(Xk) && ek.push([Ck, kk]);
          for (const Sk of kk.querySelectorAll(Xk)) ek.push([Ck, Sk])
        }
        return ek
      },
      le = (kk, ek) => {
        for (const [Ck, Xk] of kk)
          if (Xk.contains(ek)) return Ck;
        return "other"
      },
      pe = (kk, ek, Ck, Xk, Sk, Tk, wk, ik) => {
        var Gk;
        const Vk = kk.children,
          Yk = Ok(Vk[0].getBoundingClientRect()),
          dk = [{
            element: Vk[0],
            rect: Yk
          }];
        if (Tk.push(dk[0]), 0 === Yk.width || 0 === Yk.height) return;
        let uk = 1;
        for (; uk < Vk.length && Math.abs(Vk[uk].getBoundingClientRect().top - Yk.top) < 1;) uk++;
        const Kk = kk => {
            const ek = {
              element: Vk[kk],
              rect: Ok(Vk[kk].getBoundingClientRect())
            };
            return Tk.push(ek), dk.push(ek), ek.rect
          },
          Qk = uk > 1 ? Kk(1).left - Yk.left : Yk.width,
          Jk = Vk.length > uk ? Kk(uk).top - Yk.top : Yk.height,
          Pk = wk.find(kk, ek);
        let xk = null;
        if (Pk) {
          var ck;
          const {
            container: kk,
            box: ek
          } = Pk;
          xk = null !== (ck = ik.get(kk)) && void 0 !== ck ? ck : null, xk || (xk = {
            top: kk.scrollTop,
            left: kk.scrollLeft,
            box: ek,
            viewport: Xk,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, ik.set(kk, xk)), xk.probes.push(...dk)
        }
        const Ak = Sk.length;
        for (let lk = 0; lk < Vk.length; lk++) {
          var yk, Uk, Rk;
          const kk = Vk[lk],
            ek = de(Yk, uk, Qk, Jk, lk),
            Tk = kk.firstElementChild ? kk.querySelector(Qe) : null,
            wk = Tk ? xe(Tk) : "pending";
          Sk.push({
            key: mk(kk),
            rect: ek,
            panel: Ck,
            scrollGroup: null !== (yk = null === Pk || void 0 === Pk ? void 0 : Pk.group) && void 0 !== yk ? yk : null,
            visible: Bk(ek, Xk, null === Pk || void 0 === Pk ? void 0 : Pk.box),
            clip: null !== (Uk = null === Pk || void 0 === Pk ? void 0 : Pk.box) && void 0 !== Uk ? Uk : null,
            element: kk,
            kind: wk,
            idx: Tk ? ce(Tk, wk) : null,
            scrollContainer: null !== (Rk = null === Pk || void 0 === Pk ? void 0 : Pk.container) && void 0 !== Rk ? Rk : null
          })
        }
        null === (Gk = xk) || void 0 === Gk || Gk.targets.push(...Sk.slice(Ak))
      },
      ne = kk => kk instanceof Element && null !== kk.closest(Ke),
      fe = kk => null !== kk.scrollContainer && ne(kk.element);
    class Ze {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(kk, ek, Ck, Xk) {
        this.latched = {
          source: kk,
          focusKey: ek,
          sinceMs: Ck,
          hold: {
            id: ++this.presses,
            holdMs: Xk
          }
        }
      }
      update(kk, ek, Ck) {
        const Xk = this.latched;
        return Xk ? kk && ek === Xk.focusKey ? Ck - Xk.sinceMs < Xk.hold.holdMs ? null : (this.latched = null, Xk.source) : (this.latched = null, null) : null
      }
      getHold() {
        var kk, ek;
        return null !== (kk = null === (ek = this.latched) || void 0 === ek ? void 0 : ek.hold) && void 0 !== kk ? kk : null
      }
      reset() {
        this.latched = null
      }
    }
    var ae = Ck(13571);
    const qe = {
        kind: "none"
      },
      be = kk => ({
        x: kk.clientX,
        y: kk.clientY
      }),
      re = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Me {
      constructor() {
        this.hovered = qe, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(kk, ek, Ck, Xk, Sk) {
        const Tk = null !== ek ? {
            kind: "slot",
            idx: ek
          } : Ck ? {
            kind: "element",
            element: Ck
          } : qe,
          wk = `${Sk}|${Math.round(Xk.clientX)},${Math.round(Xk.clientY)}`,
          ik = (Gk = this.hovered, Vk = Tk, "slot" === Gk.kind && "slot" === Vk.kind ? Gk.idx === Vk.idx : "element" === Gk.kind && "element" === Vk.kind ? Gk.element === Vk.element : Gk.kind === Vk.kind);
        var Gk, Vk;
        if (ik && wk === this.signature) return;
        const Yk = !ik || Sk !== this.holding || "" === this.signature;
        this.signature = wk, this.holding = Sk, this.lastPoint = Xk;
        const dk = this.hovered;
        if (this.hovered = Tk, "slot" === Tk.kind) return this.leaveElement(dk, null, Xk), void(Yk ? kk.hover(Tk.idx, Xk) : kk.moveTo(Xk));
        if (ik) return void("element" === Tk.kind ? (0, Lk.o)(Tk.element, Tk.element, be(Xk)) : kk.hover(null, Xk));
        kk.hover(null, Xk);
        const uk = "element" === Tk.kind ? Tk.element : null;
        "element" === dk.kind ? (0, Lk.o)(dk.element, uk, be(Xk)) : uk && (0, Lk.o)(null, uk, be(Xk))
      }
      invalidate() {
        this.signature = ""
      }
      clear(kk) {
        const ek = this.hovered;
        this.hovered = qe, this.signature = "", "none" !== ek.kind && (this.leaveElement(ek, null, this.lastPoint), kk && "slot" === ek.kind && kk.hover(null, this.lastPoint))
      }
      leaveElement(kk, ek, Ck) {
        "element" === kk.kind && (0, Lk.o)(kk.element, ek, be(Ck))
      }
    }
    class je {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(kk, ek) {
        lk(kk) && (this.lastTiltedMs = ek)
      }
      allowsClick(kk) {
        return kk - this.lastTiltedMs > 150
      }
    }
    class Le {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(kk) {
        return 0 !== (0, Qk.h)(kk, .2).y
      }
      step(kk, ek, Ck) {
        kk !== this.container && (this.container = kk, this.remainder = 0);
        const Xk = pk(ek, Ck).y;
        if (0 === Xk) return this.remainder = 0, !1;
        const Sk = this.remainder + Xk,
          Tk = Math.trunc(Sk);
        if (this.remainder = Sk - Tk, 0 === Tk) return !1;
        const wk = kk.scrollTop;
        return kk.scrollTop = wk + Tk, kk.scrollTop !== wk
      }
      current() {
        var kk;
        return null !== (kk = this.container) && void 0 !== kk && kk.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var ze = Ck(13579);
    const he = "[data-pad-inventory-default]",
      De = ".HotBarGameItemsContainer .InvenItem.Selected",
      Ee = {
        Up: {
          x: 0,
          y: -1
        },
        Down: {
          x: 0,
          y: 1
        },
        Left: {
          x: -1,
          y: 0
        },
        Right: {
          x: 1,
          y: 0
        }
      },
      se = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      Ie = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      te = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      We = [...Ie, ...te],
      He = () => {
        return kk = (0, Yk.g)("inventory"), !We.map(Yk.g).includes(kk) && !(0, Qk.G)(kk);
        var kk
      },
      ve = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      me = (kk, ek) => {
        const Ck = !(null === ek || void 0 === ek || !ek.isHolding());
        return function(kk, ek) {
          const Ck = kk.find((kk => kk.visible && ek(kk)));
          if (Ck) return Ck;
          for (var Xk = arguments.length, Sk = new Array(Xk > 2 ? Xk - 2 : 0), Tk = 2; Tk < Xk; Tk++) Sk[Tk - 2] = arguments[Tk];
          for (const wk of Sk) {
            const ek = Ye(kk.filter(wk));
            if (ek) return ek
          }
          return Ye(kk)
        }(kk, (kk => {
          const {
            element: ek
          } = kk;
          return ek.matches(he) || null !== ek.querySelector(he) || ek.matches(De)
        }), (kk => "slot" === kk.kind ? Ck || null !== kk.idx && !(null === ek || void 0 === ek || !ek.hasItemAt(kk.idx)) : "recipe" === kk.kind || "pending" === kk.kind), (kk => "slot" === kk.kind || "button" === kk.kind))
      };
    class Oe {
      constructor() {
        this.set = null, this.observer = new MutationObserver((kk => {
          kk.some((kk => !ne(kk.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = kk => {
          this.scrolled(kk.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const kk = [],
              ek = [];
            let Ck = !1;
            const Xk = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Sk = new Map,
              Tk = new Wk(ek);
            for (const dk of document.querySelectorAll(ue)) {
              const Yk = Re(dk);
              Ck ||= null !== dk.querySelector(".CreativeCategoryTab");
              for (const Ck of dk.querySelectorAll(`${Ke}:first-child`)) {
                const wk = Ck.parentElement;
                pe(wk, dk, le(Yk, wk), Xk, kk, ek, Tk, Sk)
              }
              for (const Ck of dk.querySelectorAll(Qe)) {
                var wk, ik, Gk, Vk;
                if (Ck.closest(Ke) || Ck.closest("[data-pad-ignore]")) continue;
                const uk = null === (wk = Ck.parentElement) || void 0 === wk ? void 0 : wk.closest(Qe);
                if (uk && dk.contains(uk)) continue;
                const Kk = xe(Ck),
                  Qk = ce(Ck, Kk);
                if (-1 === Qk) continue;
                const Jk = Ok(Ck.getBoundingClientRect());
                ek.push({
                  element: Ck,
                  rect: Jk
                });
                const Pk = Tk.findForParent(Ck.parentElement, dk),
                  xk = Pk && !Sk.has(Pk.container) ? Pk : null;
                (xk ? gk(Jk) : Nk(Jk, Xk)) && kk.push({
                  key: mk(Ck),
                  rect: Jk,
                  panel: le(Yk, Ck),
                  scrollGroup: null !== (ik = null === xk || void 0 === xk ? void 0 : xk.group) && void 0 !== ik ? ik : null,
                  visible: Bk(Jk, Xk, null === xk || void 0 === xk ? void 0 : xk.box),
                  clip: null !== (Gk = null === xk || void 0 === xk ? void 0 : xk.box) && void 0 !== Gk ? Gk : null,
                  element: Ck,
                  kind: Kk,
                  idx: Qk,
                  scrollContainer: null !== (Vk = null === xk || void 0 === xk ? void 0 : xk.container) && void 0 !== Vk ? Vk : null
                })
              }
            }
            for (const [dk, uk] of Sk) uk.holdsOthers = ek.some((kk => kk.element !== dk && dk.contains(kk.element) && !kk.element.closest(Ke)));
            const Yk = new Map;
            for (const dk of kk) Yk.set(dk.element, dk);
            return {
              targets: kk,
              byElement: Yk,
              hasCategories: Ck,
              probes: ek,
              scrollers: Sk
            }
          })(), this.observer.disconnect();
          for (const kk of document.querySelectorAll(ue)) this.observer.observe(kk, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(kk) {
        !this.set || kk instanceof Element && ((kk, ek) => {
          const Ck = kk.scrollers.get(ek);
          if (!Ck || Ck.holdsOthers || ek.scrollLeft !== Ck.left) return !1;
          const Xk = ek.scrollTop - Ck.top;
          if (0 === Xk) return !0;
          Ck.top = ek.scrollTop;
          for (const Sk of Ck.probes) Sk.rect.top -= Xk;
          for (const Sk of Ck.targets) Sk.rect.top -= Xk, Sk.visible = Bk(Sk.rect, Ck.viewport, Ck.box);
          return !0
        })(this.set, kk) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((kk => {
          return ek = kk.rect, Ck = kk.element.getBoundingClientRect(), !(ek.left === Ck.left && ek.top === Ck.top && ek.width === Ck.width && ek.height === Ck.height);
          var ek, Ck
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const ge = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Qk.B.map((kk => [kk, (0, Jk.d)(Qk.C)]))), this.stickRepeat = new Qk.b((0, Jk.d)(Qk.db)), this.pageUpTimer = (0, Jk.d)(Qk.Z), this.pageDownTimer = (0, Jk.d)(Qk.Z), this.stickGate = new Uk, this.pointer = null, this.activePress = null, this.dropLatch = new Ze, this.scroller = new Le, this.scrollStickClick = new je, this.hover = new Me, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Mk, this.targets = new Oe, this.hasCategories = !1, this.wasShowing = !1, this.state = ae.b, this.isActive = () => (0, Ik.k)(), this.isShowing = () => "inventory" === dk.d.getActiveConsumerName() && (0, Kk.k)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Ik.h)()), (0, Ik.k)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var kk;
            this.reopenSlotIdx = null !== (kk = this.focused ? Ue(this.focused).idx : null) && void 0 !== kk ? kk : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Ik.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = kk => {
            (0, ik.unstable_batchedUpdates)((() => {
              this.frame(kk)
            }))
          }, this.shouldBlockRealPointer = kk => kk.isTrusted && !(0, xk.s)(kk) && this.isShowing(), this.noteRealPointer = kk => {
            kk instanceof MouseEvent && kk.isTrusted && !(0, xk.s)(kk) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = kk.clientX, this.lastRealPointer.y = kk.clientY)
          }, this.wakePressActs = kk => {
            var ek;
            return kk === (0, Yk.g)("inventoryClose") ? !(null !== (ek = (0, Ik.h)()) && void 0 !== ek && ek.isHolding()) : !(kk !== (0, Yk.g)("inventory") || !He()) || ((0, Qk.G)(kk) ? this.isNavButton(kk) : te.some((ek => (0, Yk.g)(ek) === kk)))
          }
        }
        frame(kk) {
          var ek, Ck, Xk, Sk, Tk;
          const wk = (0, Ik.h)();
          if (!(0, Kk.k)()) return void(this.wasShowing && (this.endInteraction(wk), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), kk.wokeDevice && this.focusWakePointer(!(null === wk || void 0 === wk || !wk.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, uk.j)().inventoryNavigation || this.pointer || this.engagePointer();
          const ik = performance.now();
          this.handleNavigation(kk, ik), this.handlePanels(kk), this.handlePaging(kk, ik), this.handleScroll(kk), this.handleButtons(kk, ik, wk), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Gk = this.ensureFocus(),
            Vk = this.focusContext(wk);
          this.ring.show(Gk);
          const dk = "slot" === Vk.kind ? Vk.idx : null,
            Qk = null !== (ek = null === (Ck = Vk.actionElement) || void 0 === Ck ? void 0 : Ck.querySelector(".DoCraftItem")) && void 0 !== ek ? ek : Vk.actionElement;
          this.pointer ? (this.hover.sync(wk, dk, Qk, ((kk, ek) => {
            const Ck = ek ? re() : 0;
            return {
              clientX: kk.x - Ck,
              clientY: kk.y - Ck
            }
          })(this.pointer, Vk.holding), Vk.holding), hk.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: kk.isHeld((0, Yk.g)("inventoryPrimary"))
          })) : Gk && this.focused && this.hover.sync(wk, dk, Qk, ((kk, ek) => {
            if (!ek) return {
              clientX: kk.left + kk.width - 10,
              clientY: kk.top + kk.height / 2 - 10
            };
            const Ck = re();
            return {
              clientX: kk.left + kk.width / 2 - Ck,
              clientY: kk.top + kk.height / 2 - Ck
            }
          })(Gk, Vk.holding), Vk.holding), this.publishState({
            showing: !0,
            kind: Vk.kind,
            holding: Vk.holding,
            slotHasItem: Vk.slotHasItem,
            pressHints: null !== (Xk = null === (Sk = Vk.press) || void 0 === Sk ? void 0 : Sk.hints) && void 0 !== Xk ? Xk : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && fe(this.focusTarget),
            openButtonCloses: He(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Vk.kind && !(null === (Tk = Vk.actionElement) || void 0 === Tk || !Tk.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(kk) {
          var ek;
          const Ck = (0, Kk.e)();
          if (!Ck) return;
          this.targets.revalidate();
          const Xk = this.getTargets().targets;
          this.setFocus(null !== (ek = Ve(Ck, Xk)) && void 0 !== ek ? ek : kk ? we(Ck, Xk, (kk => {
            let {
              rect: ek
            } = kk;
            const Xk = Math.max(ek.left - Ck.x, 0, Ck.x - (ek.left + ek.width)),
              Sk = Math.max(ek.top - Ck.y, 0, Ck.y - (ek.top + ek.height));
            return Math.hypot(Xk, Sk) <= Math.min(ek.width, ek.height) / 2
          })) : null, !1), "cursor" === (0, uk.j)().inventoryNavigation && (this.pointer = {
            x: Ck.x,
            y: Ck.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const kk = this.lastRealPointer;
          if (!kk || "keyboardMouse" !== Gk.b.get("activeInputDevice")) return;
          const ek = document.elementFromPoint(kk.x, kk.y);
          ek && (0, Lk.o)(null, ek, kk)
        }
        endInteraction(kk) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const ek of this.dpadTimers.values()) ek.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(kk), this.ring.hide(), this.releasePointer(), this.publishState(ae.b)
        }
        getTargets() {
          const kk = this.targets.get();
          return this.hasCategories = kk.hasCategories, kk
        }
        currentTarget() {
          var kk;
          return this.focused && null !== (kk = this.getTargets().byElement.get(this.focused)) && void 0 !== kk ? kk : null
        }
        readFocusRect() {
          const kk = this.focused;
          if (null === kk || void 0 === kk || !kk.isConnected || !kk.closest(ue)) return null;
          const ek = kk.getBoundingClientRect();
          return ek.width > 0 && ek.height > 0 ? {
            left: ek.left,
            top: ek.top,
            width: ek.width,
            height: ek.height
          } : null
        }
        ensureFocus() {
          const kk = this.readFocusRect();
          if (kk || this.pointer) return kk;
          const {
            targets: ek,
            byElement: Ck
          } = this.getTargets();
          let Xk = null,
            Sk = !1;
          if (this.lastRect) Xk = we(Fk(this.lastRect), ek);
          else {
            var Tk, wk;
            const kk = ((kk, ek) => {
                const Ck = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Ck ? me(kk.filter((kk => Ck.contains(kk.element))), ek) : null
              })(ek, (0, Ik.h)()),
              ik = ek.find((kk => null !== kk.idx && kk.idx === this.reopenSlotIdx)),
              Gk = document.querySelector(De);
            Sk = null !== kk || void 0 !== ik, Xk = null !== (Tk = null !== (wk = null !== kk && void 0 !== kk ? kk : ik) && void 0 !== wk ? wk : Gk && Ck.get(Gk)) && void 0 !== Tk ? Tk : Ye(ek)
          }
          return this.setFocus(Xk, Sk), this.lastRect
        }
        setFocus(kk) {
          let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          kk && (this.focused = kk.element, this.focusTarget = kk, this.panelMemory.set(kk.panel, kk.element), ek && kk.scrollContainer && ((kk, ek) => {
            const Ck = kk.getBoundingClientRect(),
              Xk = (0, nk.m)(ek),
              Sk = ek.scrollTop;
            return Ck.top < Xk.top ? ek.scrollTop -= Xk.top - Ck.top : Ck.bottom > Xk.bottom && (ek.scrollTop += Ck.bottom - Xk.bottom), ek.scrollTop !== Sk
          })(kk.element, kk.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, uk.j)().inventoryNavigation) {
              if (this.lastRect) {
                const kk = Fk(this.lastRect);
                this.pointer = {
                  x: kk.x,
                  y: kk.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const kk = this.lastRect ? Fk(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: kk.x,
            y: kk.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, hk.hide()
        }
        hoverAtPointer() {
          var kk;
          const ek = Ve(this.pointer, this.getTargets().targets);
          this.focusTarget = ek, (null === ek || void 0 === ek ? void 0 : ek.element) !== this.focused && (this.focused = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.element) && void 0 !== kk ? kk : null, ek && (this.panelMemory.set(ek.panel, ek.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(kk, ek) {
          const Ck = this.focusTarget,
            Xk = Ck && (0, uk.j)().cursorMagnetism ? Fk(ie(Ck)) : null;
          this.pointer = Rk(this.pointer, {
            stick: kk.leftStick,
            moveDeadzone: (0, uk.j)().moveDeadzone,
            dpad: ek,
            dtMs: kk.dtMs,
            cursorSpeedPercent: (0, uk.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Xk
            }
          })
        }
        move(kk) {
          this.targets.revalidate();
          const ek = this.currentTarget();
          ek && this.setFocus(Te(ek, this.getTargets().targets, kk))
        }
        step(kk) {
          const ek = this.pointer;
          if (ek && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((kk, ek, Ck) => {
            var Xk;
            const Sk = {
              key: "",
              rect: {
                left: kk.x,
                top: kk.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (Xk = Te(Sk, ek, Ck)) && void 0 !== Xk ? Xk : we(kk, ek)
          })(ek, this.getTargets().targets, kk));
          this.move(kk)
        }
        isNavButton(kk) {
          return !Ie.some((ek => (0, Yk.g)(ek) === kk)) && !(kk === (0, Yk.g)("inventory") && He())
        }
        handleNavigation(kk, ek) {
          const Ck = (0, uk.j)().inventoryNavigation,
            Xk = {
              x: 0,
              y: 0
            };
          let Sk = null;
          for (const Gk of Qk.B) {
            const Tk = this.isNavButton(Gk) && kk.isHeld(Gk);
            Tk && (Xk.x += Ee[Gk].x, Xk.y += Ee[Gk].y), this.dpadTimers.get(Gk).update(Tk, ek) && "cursor" !== Ck && (Sk ??= Gk)
          }
          const Tk = this.stickGate.update(kk.leftStick, (0, uk.j)().moveDeadzone);
          if (Sk && (this.step(Sk), this.stickGate.lock()), "slot" !== Ck) {
            const ek = ((kk, ek, Ck, Xk) => "hybrid" !== kk ? "cursor" === kk : !Xk && (ek || Ck))(Ck, null !== this.pointer, Tk, null !== Sk);
            return ek && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(kk, "cursor" === Ck ? Xk : {
              x: 0,
              y: 0
            }))
          }
          const wk = (0, Qk.h)(kk.leftStick, (0, uk.j)().moveDeadzone),
            ik = this.stickRepeat.update(Tk ? (0, Qk.hb)(wk) : null, ek);
          ik && this.move(ik)
        }
        applyCategoryPlace() {
          const kk = this.placeAfterCategory;
          if (!kk) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const ek = we(Fk(kk.rect), this.getTargets().targets, (ek => ek.scrollGroup === kk.scrollGroup));
          this.setFocus(ek, !1)
        }
        applyFocusRequest() {
          const kk = (0, Ik.t)();
          kk && (this.targets.invalidate(), this.setFocus((0, Ik.e)(this.getTargets().targets, kk)))
        }
        handlePanels(kk) {
          var ek, Ck, Xk;
          const Sk = kk.wasPressed((0, Yk.g)("inventoryPanelPrevious")),
            Tk = kk.wasPressed((0, Yk.g)("inventoryPanelNext"));
          if (!Sk && !Tk) return;
          const {
            targets: wk
          } = this.getTargets(), ik = (Gk = ((kk, ek) => {
            const Ck = [];
            for (const Sk of kk) Sk.visible && !Ck.includes(Sk.panel) && Ck.push(Sk.panel);
            const Xk = kk => {
              const Xk = ek.indexOf(kk);
              return -1 === Xk ? ek.length + Ck.indexOf(kk) : Xk
            };
            return Ck.sort(((kk, ek) => Xk(kk) - Xk(ek)))
          })(wk, Pe), Vk = null !== (ek = null === (Ck = this.focusTarget) || void 0 === Ck ? void 0 : Ck.panel) && void 0 !== ek ? ek : null, dk = Tk ? 1 : -1, 0 === Gk.length ? null : Gk[ke(null === Vk ? -1 : Gk.indexOf(Vk), Gk.length, dk)]);
          var Gk, Vk, dk;
          if (null === ik) return;
          const uk = this.panelMemory.get(ik),
            Kk = wk.filter((kk => kk.panel === ik)),
            Qk = null !== (Xk = Kk.find((kk => kk.element === uk && kk.visible))) && void 0 !== Xk ? Xk : me(Kk, (0, Ik.h)());
          this.setFocus(Qk)
        }
        handlePaging(kk, ek) {
          const Ck = (0, Yk.g)("menuPageUp"),
            Xk = (0, Yk.g)("menuPageDown"),
            Sk = this.pageUpTimer.update(kk.isHeld(Ck), ek),
            Tk = this.pageDownTimer.update(kk.isHeld(Xk), ek);
          if (!Sk && !Tk) return;
          const wk = Tk ? 1 : -1;
          if (!kk.wasPressed(Tk ? Xk : Ck) && this.hasCategories) return;
          if ((kk => {
              const ek = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === ek.length) return !1;
              const Ck = ek.findIndex((kk => kk.classList.contains("Selected"))),
                Xk = ek[ke(Ck, ek.length, kk)];
              return (0, Lk.l)(Xk, (0, Lk.z)(Xk)), !0
            })(wk)) {
            var ik, Gk;
            this.targets.invalidate();
            const kk = null !== (ik = null === (Gk = this.focusTarget) || void 0 === Gk ? void 0 : Gk.scrollGroup) && void 0 !== ik ? ik : null,
              ek = this.readFocusRect();
            return void(this.placeAfterCategory = null !== kk && ek && !this.pointer ? {
              rect: ek,
              scrollGroup: kk
            } : null)
          }
          const {
            targets: Vk
          } = this.getTargets(), dk = this.currentTarget(), uk = dk && fe(dk) ? dk : Vk.find((kk => fe(kk) && kk.visible));
          if (!uk) return;
          const Kk = ((kk, ek, Ck, Xk) => {
            if (null === kk.scrollGroup) return null;
            const Sk = Fk(kk.rect),
              Tk = Sk.x,
              wk = Sk.y + ("Down" === Ck ? Xk : -Xk);
            let ik = null,
              Gk = 1 / 0;
            for (const Vk of ek) {
              if (Vk.scrollGroup !== kk.scrollGroup || Vk.key === kk.key) continue;
              const ek = Fk(Vk.rect);
              if ("Down" === Ck ? ek.y <= Sk.y : ek.y >= Sk.y) continue;
              const Xk = Math.hypot(ek.x - Tk, ek.y - wk);
              Xk < Gk && (ik = Vk, Gk = Xk)
            }
            return ik
          })(uk, Vk, wk > 0 ? "Down" : "Up", uk.scrollContainer.clientHeight);
          this.setFocus(null !== Kk && void 0 !== Kk ? Kk : uk)
        }
        handleScroll(kk) {
          var ek, Ck, Xk, Sk, Tk, wk;
          if (!this.scroller.isScrolling(kk.rightStick)) return void this.scroller.reset();
          const {
            targets: ik
          } = this.getTargets(), Gk = this.pointer, Vk = !Gk && this.focusTarget && fe(this.focusTarget) ? this.focusTarget.scrollContainer : null, Yk = Gk && (null === (ek = ik.find((kk => kk.clip && Ge(kk.clip, Gk)))) || void 0 === ek ? void 0 : ek.scrollContainer), dk = null !== (Ck = null !== (Xk = null !== (Sk = this.scroller.current()) && void 0 !== Sk ? Sk : Yk) && void 0 !== Xk ? Xk : Vk) && void 0 !== Ck ? Ck : null === (Tk = ik.find(fe)) || void 0 === Tk ? void 0 : Tk.scrollContainer;
          if (!dk || !this.scroller.step(dk, kk.rightStick, kk.dtMs)) return;
          this.targets.scrolled(dk);
          const uk = Gk || (null === (wk = this.focusTarget) || void 0 === wk ? void 0 : wk.scrollContainer) !== dk ? null : this.readFocusRect();
          if (!uk) return;
          const Kk = (0, nk.m)(dk),
            Qk = Fk(uk);
          if (Qk.y < Kk.top || Qk.y > Kk.bottom) {
            const kk = this.focusTarget.scrollGroup,
              ek = we(Qk, this.getTargets().targets, (ek => ek.scrollGroup === kk));
            this.setFocus(ek, !1)
          }
        }
        focusContext(kk) {
          const {
            kind: ek,
            idx: Ck
          } = this.focused ? Ue(this.focused) : {
            kind: null,
            idx: null
          }, Xk = this.focused ? Ae(this.focused) : null, Sk = Xk ? (0, ze.b)(Xk) : null;
          return {
            kind: ek,
            idx: Ck,
            actionElement: Xk,
            press: Sk,
            hasPress: null !== Sk,
            hasBack: !(null === Sk || void 0 === Sk || !Sk.back),
            holding: kk.isHolding(),
            slotHasItem: null !== Ck && kk.hasItemAt(Ck)
          }
        }
        handleButtons(kk, ek, Ck) {
          var Xk, Sk;
          if (!this.activePress || kk.isHeld(this.activePress.button) && (Xk = this.activePress.target, Sk = this.focused, null !== Xk.recipe ? ye(Sk).recipe === Xk.recipe : Sk === Xk.element) || this.releasePress(), this.scrollStickClick.update(kk.rightStick, ek), !this.handleHotbarPick(kk, Ck)) {
            for (const [Xk, Sk] of se) {
              const Tk = (0, Yk.g)(Sk);
              if (!kk.wasPressed(Tk) || "openButton" === Xk && !He()) continue;
              if ("RS" === Tk && !this.scrollStickClick.allowsClick(ek)) continue;
              const wk = this.focusContext(Ck),
                ik = Ek(Xk, wk);
              ik && this.runIntent(ik, wk, Tk, Ck)
            }
            this.handleDrop(kk, ek, Ck)
          }
        }
        handleHotbarPick(kk, ek) {
          const Ck = this.hotbarPick;
          if (!Ck) return !1;
          const Xk = kk.wasPressed((0, Yk.g)("inventoryPrimary")) || kk.wasPressed((0, Yk.g)("inventoryHotbarSwap"));
          if (!Xk && !kk.wasPressed((0, Yk.g)("inventoryClose")) && !ek.isHolding()) return !(kk.wasPressed((0, Yk.g)("inventory")) && He());
          const Sk = this.focusTarget;
          Xk && "hotbar" === (null === Sk || void 0 === Sk ? void 0 : Sk.panel) && null !== Sk.idx && Sk.idx !== Ck.idx && (ek.swapWithHotbar(Sk.idx, Ck.idx), this.afterAction()), this.hotbarPick = null;
          const Tk = Ck.element.isConnected ? this.getTargets().byElement.get(Ck.element) : void 0;
          return Tk && this.setFocus(Tk), !0
        }
        startHotbarPick(kk) {
          var ek;
          const {
            targets: Ck,
            byElement: Xk
          } = this.getTargets(), Sk = document.querySelector(De), Tk = null !== (ek = Sk && Xk.get(Sk)) && void 0 !== ek ? ek : Ck.find((kk => "hotbar" === kk.panel));
          Tk && this.focused && (this.hotbarPick = {
            idx: kk,
            element: this.focused
          }, this.setFocus(Tk))
        }
        focusKey() {
          return this.focused ? mk(this.focused) : null
        }
        handleDrop(kk, ek, Ck) {
          const Xk = (0, Yk.g)("inventoryDrop");
          if (kk.wasPressed(Xk)) {
            const kk = (Sk = this.focusContext(Ck)).holding ? {
              kind: "held"
            } : "slot" === Sk.kind && Sk.slotHasItem && null !== Sk.idx ? {
              kind: "slot",
              idx: Sk.idx
            } : null;
            return void(kk && (this.dropFrom(kk, !1, Ck), this.dropLatch.press(kk, this.focusKey(), ek, Pk.c[(0, uk.j)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Sk;
          const Tk = this.dropLatch.update(kk.isHeld(Xk), this.focusKey(), ek);
          Tk && ((kk, ek, Ck) => "held" === kk.kind ? ek : !ek && Ck(kk.idx))(Tk, Ck.isHolding(), Ck.hasItemAt) && (this.dropFrom(Tk, !0, Ck), this.afterAction())
        }
        dropFrom(kk, ek, Ck) {
          "held" === kk.kind ? Ck.dropHeld(ek, this.slotPoint()) : Ck.dropSlot(kk.idx, ek)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (kk => {
            const ek = Fk(kk);
            return {
              clientX: ek.x,
              clientY: ek.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(kk, ek, Ck, Xk) {
          const Sk = ek.idx,
            Tk = ek.actionElement;
          switch (Tk && ve.has(kk) && (0, xk.A)(Tk), kk) {
            case "slotPrimary":
              Xk.primary(Sk, this.slotPoint());
              break;
            case "slotSecondary":
              Xk.secondary(Sk, this.slotPoint());
              break;
            case "slotQuickMove":
              Xk.quickMove(Sk, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Sk);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(ek.press, "pressPrimary" === kk ? "primary" : "secondary", Ck);
              break;
            case "click":
              (0, Lk.l)(Tk, (0, Lk.z)(Tk));
              break;
            case "openKeyboard":
              (0, Lk.T)(Tk) && (0, Lk.P)(Tk);
              break;
            case "pressBack":
              ek.press.back();
              break;
            case "cancel":
              Xk.cancel();
              break;
            case "close":
              return this.releasePress(), void Xk.close()
          }
          this.afterAction()
        }
        startPress(kk, ek, Ck) {
          this.releasePress(), kk.press(ek) && (this.activePress = {
            handlers: kk,
            button: Ck,
            target: ye(this.focused)
          })
        }
        releasePress() {
          var kk, ek, Ck;
          null === (kk = this.activePress) || void 0 === kk || null === (ek = (Ck = kk.handlers).release) || void 0 === ek || ek.call(Ck), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(kk) {
          ((kk, ek) => {
            var Ck, Xk, Sk, Tk, wk, ik;
            return kk.showing === ek.showing && kk.kind === ek.kind && kk.holding === ek.holding && kk.slotHasItem === ek.slotHasItem && (null === (Ck = kk.pressHints) || void 0 === Ck ? void 0 : Ck.primary) === (null === (Xk = ek.pressHints) || void 0 === Xk ? void 0 : Xk.primary) && (null === (Sk = kk.pressHints) || void 0 === Sk ? void 0 : Sk.secondary) === (null === (Tk = ek.pressHints) || void 0 === Tk ? void 0 : Tk.secondary) && (null === (wk = kk.pressHints) || void 0 === wk ? void 0 : wk.back) === (null === (ik = ek.pressHints) || void 0 === ik ? void 0 : ik.back) && kk.hasCategories === ek.hasCategories && kk.hasList === ek.hasList && kk.openButtonCloses === ek.openButtonCloses && kk.steppingSlots === ek.steppingSlots && kk.hotbarPicking === ek.hotbarPicking && kk.quickMoveToHotbar === ek.quickMoveToHotbar && kk.dropStackHold === ek.dropStackHold
          })(kk, this.state) || (this.state = kk, Vk.k.Xd(ae.c, kk))
        }
      },
      Ne = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Be = Ck(13586),
      Fe = Ck(2388),
      kC = Ck(447),
      eC = Ck(2251),
      CC = Ck(1369),
      XC = Ck(1386),
      SC = Ck(2792),
      oC = Ck(4814),
      TC = Ck(4791),
      wC = Ck(13041);
    const iC = "[data-pad-secondary]",
      GC = kk => kk instanceof HTMLElement && (0, tk.r)(kk) && !(0, tk.t)(kk),
      VC = kk => {
        const ek = kk.querySelector(iC);
        if (ek && GC(ek)) return ek;
        for (const Sk of null !== (Ck = null === (Xk = kk.parentElement) || void 0 === Xk ? void 0 : Xk.children) && void 0 !== Ck ? Ck : []) {
          var Ck, Xk;
          if (Sk !== kk && Sk.matches(iC) && GC(Sk)) return Sk
        }
        return null
      },
      YC = (kk, ek, Ck, Xk) => Math.max(0, Math.max(kk, Ck) - Math.min(ek, Xk)),
      dC = (kk, ek, Ck, Xk) => Math.max(0, Math.min(ek, Xk) - Math.max(kk, Ck)),
      uC = (kk, ek, Ck) => {
        const Xk = (kk.left + kk.right) / 2,
          Sk = (kk.top + kk.bottom) / 2,
          Tk = (ek.left + ek.right) / 2,
          wk = (ek.top + ek.bottom) / 2;
        if ("Left" === Ck || "Right" === Ck) {
          const ik = "Right" === Ck ? 1 : -1;
          return {
            forwardGap: "Right" === Ck ? ek.left - kk.right : kk.left - ek.right,
            centreForward: (Tk - Xk) * ik,
            sidewaysGap: YC(kk.top, kk.bottom, ek.top, ek.bottom),
            sidewaysOverlap: dC(kk.top, kk.bottom, ek.top, ek.bottom),
            centreSideways: Math.abs(wk - Sk),
            startSideways: Math.abs(ek.top - kk.top),
            fromSidewaysSize: kk.bottom - kk.top,
            toSidewaysSize: ek.bottom - ek.top,
            toLength: ek.right - ek.left
          }
        }
        const ik = "Down" === Ck ? 1 : -1;
        return {
          forwardGap: "Down" === Ck ? ek.top - kk.bottom : kk.top - ek.bottom,
          centreForward: (wk - Sk) * ik,
          sidewaysGap: YC(kk.left, kk.right, ek.left, ek.right),
          sidewaysOverlap: dC(kk.left, kk.right, ek.left, ek.right),
          centreSideways: Math.abs(Tk - Xk),
          startSideways: Math.abs(ek.left - kk.left),
          fromSidewaysSize: kk.right - kk.left,
          toSidewaysSize: ek.right - ek.left,
          toLength: ek.bottom - ek.top
        }
      },
      KC = kk => kk.centreForward > .5 && kk.forwardGap >= -kk.toLength / 2,
      QC = kk => {
        const ek = kk.sidewaysOverlap > 0 ? 0 : 2 * kk.fromSidewaysSize,
          Ck = kk.fromSidewaysSize > 1.5 * kk.toSidewaysSize ? kk.startSideways : kk.centreSideways;
        return Math.max(0, kk.forwardGap) + 3 * kk.sidewaysGap + ek + .1 * Ck
      },
      JC = (kk, ek) => dC(kk.top, kk.bottom, ek.top, ek.bottom) > 0 || ek.bottom - ek.top > ek.right - ek.left,
      PC = (kk, ek, Ck, Xk, Sk, Tk) => {
        const wk = Sk ? cC(kk, ek, Ck, Sk) : new Set,
          ik = yC(kk, ek, Ck, wk);
        return ik < 0 && wk.size > 0 && Tk ? xC(kk, ek, Ck, Tk) : Xk && ik >= 0 ? AC(kk, ek, Ck, Xk, ik, wk) : ik
      },
      xC = (kk, ek, Ck, Xk) => {
        const Sk = new Set,
          Tk = yC(kk, ek, "Up", Sk) >= 0,
          wk = yC(kk, ek, "Down", Sk) >= 0,
          ik = new Set;
        return ek.forEach(((ek, Ck) => {
          const Sk = ek.top + ek.bottom < kk.top + kk.bottom;
          Xk[Ck] && !(Sk ? Tk : wk) || ik.add(Ck)
        })), yC(kk, ek, Ck, ik)
      },
      cC = (kk, ek, Ck, Xk) => {
        const Sk = new Set;
        return "Left" !== Ck && "Right" !== Ck || ek.forEach(((ek, Ck) => {
          Xk[Ck] && dC(kk.top, kk.bottom, ek.top, ek.bottom) <= 0 && Sk.add(Ck)
        })), Sk
      },
      AC = (kk, ek, Ck, Xk, Sk, Tk) => {
        const wk = uC(kk, ek[Sk], Ck).forwardGap;
        let ik = Sk,
          Gk = Xk[Sk],
          Vk = 1 / 0;
        return ek.forEach(((ek, Yk) => {
          const dk = Xk[Yk];
          if (Tk.has(Yk) || dk < Gk || dk === Gk && ik === Sk) return;
          const uk = uC(kk, ek, Ck);
          if (!KC(uk) || uk.forwardGap < 0 || uk.forwardGap >= wk) return;
          const Kk = QC(uk);
          (dk > Gk || Kk < Vk) && (ik = Yk, Gk = dk, Vk = Kk)
        })), ik
      },
      yC = (kk, ek, Ck, Xk) => {
        let Sk = -1,
          Tk = 1 / 0;
        if (ek.forEach(((ek, wk) => {
            const ik = ((kk, ek, Ck) => {
              const Xk = uC(kk, ek, Ck);
              if (!KC(Xk)) return null;
              const Sk = Math.max(0, Xk.forwardGap);
              return Xk.sidewaysOverlap <= 0 && Xk.sidewaysGap > 2 * (Sk + 1) ? null : QC(Xk)
            })(kk, ek, Ck);
            null !== ik && ik < Tk && !Xk.has(wk) && (Tk = ik, Sk = wk)
          })), Sk < 0) return -1;
        const wk = ek[Sk],
          ik = uC(kk, wk, Ck).forwardGap;
        let Gk = ik,
          Vk = Sk;
        return ek.forEach(((ek, Tk) => {
          if (Tk === Sk || Xk.has(Tk) || !((kk, ek, Ck) => {
              const Xk = "Left" === Ck || "Right" === Ck,
                Sk = Xk ? dC(kk.top, kk.bottom, ek.top, ek.bottom) : dC(kk.left, kk.right, ek.left, ek.right),
                Tk = Xk ? Math.min(kk.bottom - kk.top, ek.bottom - ek.top) : Math.min(kk.right - kk.left, ek.right - ek.left);
              return Sk > 0 && Sk >= Tk / 2
            })(ek, wk, Ck)) return;
          const Yk = uC(kk, ek, Ck);
          KC(Yk) && Yk.forwardGap + Yk.toLength <= ik + 1 && Yk.forwardGap < Gk && (Gk = Yk.forwardGap, Vk = Tk)
        })), Vk
      },
      UC = (kk, ek) => {
        let Ck = -1,
          Xk = 1 / 0;
        return ek.forEach(((ek, Sk) => {
          const Tk = Math.max(ek.left - kk.x, 0, kk.x - ek.right),
            wk = Math.max(ek.top - kk.y, 0, kk.y - ek.bottom),
            ik = Math.hypot(Tk, wk);
          ik < Xk && (Xk = ik, Ck = Sk)
        })), Ck
      },
      RC = (kk, ek) => {
        const Ck = Math.min(kk.bottom - kk.top, ek.bottom - ek.top) / 2;
        return Math.abs(kk.top - ek.top) > Ck ? kk.top - ek.top : kk.left - ek.left
      },
      lC = kk => {
        let ek = -1;
        for (let Ck = 0; Ck < kk.length; Ck++)(ek < 0 || RC(kk[Ck], kk[ek]) < 0) && (ek = Ck);
        return ek
      };
    var pC = Ck(2398),
      nC = Ck(13588),
      fC = Ck(13597);
    const ZC = kk => {
        if ("death" !== kk || "inGame" !== Gk.b.get("gameState") || "off" === (0, uk.j)().quickChat || null === (0, pC.e)()) return !1;
        const ek = (0, Yk.g)("chat");
        return ek !== (0, Yk.g)("menuConfirm") && ek !== (0, Yk.g)("menuBack")
      },
      aC = new nC.b;
    var qC = Ck(7311),
      bC = Ck(13606),
      rC = Ck(13615);
    const MC = kk => {
        let ek = null;
        for (const Ck of kk.querySelectorAll("[data-pad-tabs]"))(0, tk.r)(Ck) && (!ek || Number(Ck.dataset.padTabs) < Number(ek.dataset.padTabs)) && (ek = Ck);
        return ek
      },
      jC = (kk, ek, Ck, Xk) => {
        kk.focusWhenFound((() => {
          const Sk = kk.pickInitial(ek);
          if (Sk && !Ck.has(Sk) && (null === Xk || void 0 === Xk || !Xk.contains(Sk))) return Sk;
          const Tk = ((kk, ek) => {
              const Ck = ek => kk.getEnabledCandidates(ek).filter((kk => !kk.closest("[data-pad-tabs]")));
              for (const Xk of (0, tk.g)(ek)) {
                const kk = Ck(Xk);
                if (kk.length > 0) return kk
              }
              return Ck(ek)
            })(kk, ek).filter((kk => !Ck.has(kk))),
            wk = lC(Tk.map((kk => kk.getBoundingClientRect())));
          return wk >= 0 ? Tk[wk] : null
        }), 3e3)
      },
      LC = (kk, ek, Ck, Xk) => {
        var Sk;
        const Tk = ((kk, ek) => {
          if (0 === kk.length) return null;
          const Ck = kk.findIndex((kk => "true" === kk.dataset.padSelected));
          return Ck < 0 ? ek > 0 ? kk[0] : kk[kk.length - 1] : kk[(Ck + ek + kk.length) % kk.length]
        })([...Ck.querySelectorAll("[data-pad-tab]")].filter((kk => (0, tk.r)(kk) && !(0, tk.t)(kk))), Xk);
        if (!Tk) return;
        const wk = null !== (Sk = null === kk || void 0 === kk ? void 0 : kk.getFocused()) && void 0 !== Sk ? Sk : null,
          ik = !(null === wk || void 0 === wk || !wk.isConnected) && Ck.contains(wk),
          Gk = kk && !ik ? new Set(kk.getEnabledCandidates(ek)) : null;
        (0, Lk.d)(Tk), kk && (Gk ? jC(kk, ek, Gk, Ck) : kk.setFocus(Tk, {
          byUser: !0
        }))
      },
      zC = kk => {
        var ek;
        const Ck = (0, nk.m)(null !== (ek = (0, nk.i)(kk, "x")) && void 0 !== ek ? ek : kk),
          Xk = (0, tk.f)(kk).filter((kk => !(0, tk.t)(kk))),
          Sk = Xk.filter((kk => (0, nk.q)(kk.getBoundingClientRect(), Ck)));
        return (Sk.length > 0 ? Sk : Xk).sort(((kk, ek) => RC(kk.getBoundingClientRect(), ek.getBoundingClientRect())))
      },
      hC = (kk, ek, Ck) => {
        const Xk = [...ek.querySelectorAll("[data-pad-row]")].filter(tk.r),
          Sk = kk.getFocused(),
          Tk = Sk ? Xk.findIndex((kk => kk.contains(Sk))) : -1;
        let wk = 0,
          ik = Ck > 0 ? 0 : Xk.length - 1;
        if (Tk >= 0 && Sk) wk = Math.max(0, zC(Xk[Tk]).indexOf(Sk)), ik = Tk + Ck;
        else if (Sk) {
          const kk = Sk.getBoundingClientRect(),
            ek = Xk.map((ek => {
              const Xk = ek.getBoundingClientRect();
              return Ck > 0 ? Xk.top >= kk.top : Xk.bottom <= kk.bottom
            }));
          ik = Ck > 0 ? ek.indexOf(!0) : ek.lastIndexOf(!0)
        }
        for (let Gk = ik; Gk >= 0 && Gk < Xk.length; Gk += Ck) {
          const ek = zC(Xk[Gk]);
          if (ek.length > 0) return void kk.setFocus(ek[Math.min(wk, ek.length - 1)], {
            byUser: !0
          })
        }
      },
      DC = (kk, ek, Ck) => {
        var Xk, Sk;
        const Tk = null !== (Xk = null === kk || void 0 === kk ? void 0 : kk.getFocused()) && void 0 !== Xk ? Xk : null,
          wk = null !== Tk && void 0 !== Tk && Tk.closest("[data-pad-row]") ? "x" : "y",
          ik = null !== (Sk = Tk ? (0, nk.i)(Tk, wk, ek) : null) && void 0 !== Sk ? Sk : (0, nk.f)(ek, wk);
        if (!ik) return;
        const Gk = Tk ? (0, Lk.z)(Tk) : null;
        if ((0, nk.r)(ik, wk, Ck * ("y" === wk ? ik.clientHeight : ik.clientWidth) * .85), !kk || !Gk) return;
        const Vk = (0, nk.m)(ik),
          Yk = kk.getEnabledCandidates(ek).filter((kk => ik.contains(kk) && (0, nk.q)(kk.getBoundingClientRect(), Vk))),
          dk = UC(Gk, Yk.map((kk => kk.getBoundingClientRect())));
        dk >= 0 && kk.setFocus(Yk[dk], {
          scroll: !1,
          byUser: !0
        })
      };
    let EC = null;
    const sC = (kk, ek) => {
        var Ck, Xk;
        const Sk = ek.querySelector("[data-pad-friends-column]"),
          Tk = kk.getFocused();
        if (!Sk || !Tk || !Sk.contains(Tk)) return !1;
        const wk = kk.getEnabledCandidates(ek).filter((kk => !Sk.contains(kk))),
          ik = UC((0, Lk.z)(Tk), wk.map((kk => kk.getBoundingClientRect()))),
          Gk = null === (Ck = EC) || void 0 === Ck ? void 0 : Ck.deref();
        return kk.setFocus(null !== Gk && void 0 !== Gk && Gk.isConnected ? Gk : null !== (Xk = wk[ik]) && void 0 !== Xk ? Xk : null, {
          byUser: !0
        }), !0
      },
      IC = kk => {
        const ek = (0, Yk.g)(kk);
        return (0, Qk.G)(ek) || wC.v.some((kk => (0, Yk.g)(kk) === ek)) ? null : ek
      },
      tC = (kk, ek) => {
        const Ck = IC(ek);
        return null !== Ck && kk.wasPressed(Ck)
      },
      WC = () => ((0, Be.c)(), (0, rC.c)("padMenuShortcut")),
      HC = () => (0, oC.c)(Gk.b.get("gameState"), {
        lobbyLeaderboardInfo: SC.c.get("lobbyLeaderboardInfo"),
        lobbyManage: SC.c.get("lobbyManage")
      }),
      vC = kk => null !== kk.closest(".Dropdown-root") || null !== kk.querySelector(".Dropdown-root.is-open"),
      mC = kk => null !== (0, bC.d)() && "popup" !== kk.layer.kind && !MC(kk.root) && !vC(kk.root),
      OC = (0, Jk.d)(Qk.Z),
      gC = (0, Jk.d)(Qk.Z),
      NC = (kk, ek, Ck) => {
        if (((kk, ek) => {
            const Ck = (0, Yk.g)("chat");
            return ZC(ek) && kk.isHeld(Ck) ? "hold" === aC.update(kk.wasPressed(Ck), kk.isHeld(Ck), performance.now(), Pk.c[(0, uk.j)().tapHoldTime].wheelMs) && (dk.d.consumeButton(Ck), Vk.k.Xd(fC.m), !0) : (aC.release(), !1)
          })(ek, Ck.layer.kind)) return !0;
        const Xk = Ck.root;
        for (const [wk, ik] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (ek.wasPressed((0, Yk.g)(wk))) {
            const ek = vC(Xk) ? null : MC(Xk);
            if (ek) LC(kk, Xk, ek, ik);
            else if (mC(Ck)) {
              var Sk;
              const ek = kk ? new Set(kk.getEnabledCandidates(Xk)) : null;
              null !== (Sk = (0, bC.d)()) && void 0 !== Sk && Sk(ik) && kk && ek && jC(kk, Xk, ek, null)
            } else kk && hC(kk, Xk, ik);
            return !0
          } for (const [wk, ik, Gk] of [
            ["menuPageUp", -1, OC],
            ["menuPageDown", 1, gC]
          ]) {
          const Ck = (0, Yk.g)(wk);
          if (ek.wasPressed(Ck) && Gk.reset(), Gk.update(ek.isHeld(Ck), performance.now())) return DC(kk, Xk, ik), !0
        }
        const Tk = "popup" === Ck.layer.kind;
        if (tC(ek, "pause")) return Tk || (0, eC.u)() && "menu" !== Ck.layer.kind || (0, qC.f)(WC()), !0;
        if (tC(ek, "leaderboard")) {
          if ("home" === Ck.layer.kind)(kk => {
            const ek = [...kk.querySelectorAll("[data-pad-notifications]")].find(tk.r);
            ek && (0, Lk.d)(ek)
          })(Xk);
          else if (!Tk) {
            const ek = HC(),
              Ck = ek ? (0, TC.s)() : null,
              Sk = kk && ek && null === Ck && (0, XC.o)(CC.g.stack()) ? new Set(kk.getEnabledCandidates(Xk)) : null;
            (0, eC.R)(WC(), ek, Ck), kk && Sk && jC(kk, Xk, Sk, null)
          }
          return !0
        }
        return !1
      },
      BC = (kk, ek, Ck) => {
        if (NC(kk, ek, Ck)) return !0;
        const Xk = "home" === Ck.layer.kind;
        if (ek.wasPressed((0, Yk.g)("menuSecondary"))) {
          const ek = kk.getFocused(),
            Sk = ek ? VC(ek) : null;
          if (Sk) return (0, Lk.d)(Sk), !0;
          if (Xk) {
            const ek = Ck.root.querySelector("[data-pad-search] input");
            return ek && (0, tk.s)(ek, Ck.root) ? (kk.setFocus(ek, {
              byUser: !0
            }), (0, Lk.d)(ek)) : Gk.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Xk || !tC(ek, "inventory")) && (((kk, ek) => {
          var Ck, Xk;
          const Sk = ek.querySelector("[data-pad-friends-column]");
          if (!Sk || !(0, tk.r)(Sk)) return void(0, eC.P)((0, rC.c)("padMenuShortcut"), kC.q.SOCIAL);
          if (sC(kk, ek)) return;
          const Tk = null !== (Ck = null === (Xk = Sk.querySelector("[data-pad-friends-start]")) || void 0 === Xk ? void 0 : Xk.getBoundingClientRect().top) && void 0 !== Ck ? Ck : -1 / 0,
            wk = kk.getEnabledCandidates(Sk),
            ik = wk.filter((kk => kk.getBoundingClientRect().top >= Tk)),
            Gk = ik.length > 0 ? ik : wk,
            Vk = lC(Gk.map((kk => kk.getBoundingClientRect())));
          kk.setFocus(Vk >= 0 ? Gk[Vk] : null, {
            byUser: !0
          })
        })(kk, Ck.root), !0)
      },
      FC = kk => {
        var ek, Ck, Xk;
        const Sk = (0, Lk.D)(kk);
        if (null !== Sk) return Sk;
        const Tk = (null !== (ek = null !== (Ck = null !== (Xk = kk.getAttribute("aria-label")) && void 0 !== Xk ? Xk : kk.getAttribute("title")) && void 0 !== Ck ? Ck : kk.textContent) && void 0 !== ek ? ek : "").replace(/\s+/g, " ").trim();
        return Tk ? `${kk.tagName}:${Tk.slice(0,100)}` : null
      };
    class kX {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(kk) {
        const ek = this.history.indexOf(kk);
        if (ek >= 0) {
          for (const kk of this.history.splice(ek + 1)) this.remembered.delete(kk);
          return !0
        }
        return this.remembered.delete(kk), this.history.push(kk), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(kk) {
        this.remembered.delete(kk);
        const ek = this.history.indexOf(kk);
        ek >= 0 && this.history.splice(ek, 1)
      }
      remember(kk, ek, Ck, Xk) {
        const Sk = FC(ek),
          Tk = (0, Lk.D)(ek),
          wk = null !== Tk && ((kk, ek) => {
            let Ck = 0;
            for (const Xk of kk.querySelectorAll("[data-pad-key], [href]"))
              if ((Xk.getAttribute("data-pad-key") === ek || Xk.getAttribute("href") === ek) && (Ck++, Ck > 1)) return !0;
            return !1
          })(Ck, Tk) ? Math.max(0, this.twins(Xk(), Tk).indexOf(ek)) : 0;
        this.remembered.set(kk, {
          element: new WeakRef(ek),
          identity: Sk,
          ordinal: wk
        })
      }
      has(kk) {
        return this.remembered.has(kk)
      }
      recall(kk, ek) {
        var Ck, Xk;
        const Sk = this.remembered.get(kk);
        if (!Sk) return null;
        const Tk = Sk.element.deref();
        if (Tk && ek.includes(Tk)) return Tk;
        if (null === Sk.identity) return null;
        const wk = this.twins(ek, Sk.identity);
        return null !== (Ck = null !== (Xk = wk[Sk.ordinal]) && void 0 !== Xk ? Xk : wk[0]) && void 0 !== Ck ? Ck : null
      }
      twins(kk, ek) {
        return kk.filter((kk => FC(kk) === ek))
      }
    }
    var eX = Ck(13623);
    const CX = () => {
        var kk, ek;
        return null !== (kk = null === (ek = (0, eX.f)()) || void 0 === ek ? void 0 : ek.root) && void 0 !== kk ? kk : null
      },
      XX = kk => kk ? {
        ...kk,
        root: CX()
      } : null;
    let SX = null,
      oX = null,
      TX = (0, uk.j)().menuNavigation,
      wX = null;
    const iX = new Uk;
    let GX = null;
    Vk.k.subscribe(uk.f, (() => {
      const kk = (0, uk.j)().menuNavigation;
      kk !== TX && (TX = kk, SX = null, oX = null)
    }));
    const VX = () => {
        var kk;
        return null !== (kk = SX) && void 0 !== kk ? kk : (0, uk.j)().menuNavigation
      },
      YX = kk => {
        if (QX()) {
          if (wX = XX(kk), "hybrid" === VX()) return iX.lock(), void(oX = oX ? null : CX());
          SX = "focus" === VX() ? "cursor" : "focus"
        }
      },
      dX = () => {
        const kk = wX;
        return wX = null, kk
      };
    let uX = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const KX = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Ck = uX.root === kk,
          Xk = Ck ? uX.firstSeenMs : ek,
          Sk = uX.has || ek - Xk > 1e3;
        return (!Ck || !Sk || ek - uX.atMs > 250) && (uX = {
          root: kk,
          firstSeenMs: Xk,
          atMs: ek,
          has: (0, tk.k)(kk)
        }), uX.has
      },
      QX = () => {
        const kk = CX();
        return null !== kk && KX(kk)
      },
      JX = () => {
        const kk = (0, eX.f)();
        return oX && (null === kk || void 0 === kk ? void 0 : kk.root) !== oX && (oX = null), (kk => {
          let {
            mode: ek,
            hasLayer: Ck,
            hasCandidates: Xk,
            hybridCursorEngaged: Sk
          } = kk;
          return Ck ? "cursor" !== ek && Xk() ? "hybrid" === ek && Sk ? "cursor" : "focus" : "cursor" : null
        })({
          mode: VX(),
          hasLayer: null !== kk,
          hasCandidates: () => null !== kk && KX(kk.root),
          hybridCursorEngaged: null !== oX
        })
      },
      PX = () => "hybrid" === VX() && QX(),
      xX = "pad-focused";
    var cX = Ck(7718),
      AX = Ck(11233);
    const yX = "[data-pad-destructive]",
      UX = `${yX}, [data-pad-back]`,
      RX = kk => ({
        rect: kk.getBoundingClientRect(),
        destructive: kk.matches(yX),
        closes: null !== kk.closest("[data-pad-close-button]"),
        unavailable: kk.matches("[data-pad-unavailable]")
      }),
      lX = kk => {
        let {
          destructive: ek,
          closes: Ck,
          unavailable: Xk
        } = kk;
        return ek ? Ck ? 2 : 3 : Xk ? 1 : 0
      },
      pX = kk => {
        let ek = -1;
        for (let Ck = 0; Ck < kk.length; Ck++) {
          if (ek < 0) {
            ek = Ck;
            continue
          }
          const Xk = kk[Ck],
            Sk = kk[ek];
          lX(Xk) === lX(Sk) ? RC(Xk.rect, Sk.rect) < 0 && (ek = Ck) : lX(Xk) < lX(Sk) && (ek = Ck)
        }
        return ek
      },
      nX = "[data-pad-tabs]",
      fX = "[data-pad-tab]",
      ZX = (kk, ek) => {
        const Ck = kk.querySelector(`${fX}[data-pad-selected='true']`);
        return Ck && ek.includes(Ck) ? Ck : null
      },
      aX = (kk, ek) => {
        for (let Ck = kk.parentElement; Ck && ek.contains(Ck); Ck = Ck.parentElement)
          for (const ek of Ck.querySelectorAll("[data-pad-tab-panel]"))
            if (!ek.contains(kk)) return ek;
        return null
      };
    class qX {
      constructor() {
        this.contentReturn = null
      }
      redirect(kk, ek, Ck, Xk) {
        var Sk, Tk;
        const wk = kk.closest(nX),
          ik = ek.closest(nX);
        var Gk;
        if (ik && ik !== wk) return wk || (this.contentReturn = new WeakRef(kk)), null !== (Gk = ZX(ik, Ck)) && void 0 !== Gk ? Gk : ek;
        const Vk = wk && !ik ? aX(wk, Xk) : null;
        if (null === Vk || void 0 === Vk || !Vk.contains(ek)) return ek;
        const Yk = null === (Sk = this.contentReturn) || void 0 === Sk ? void 0 : Sk.deref();
        return Yk && Vk.contains(Yk) && Ck.includes(Yk) ? Yk : null !== (Tk = this.pickRegionStart(Vk, (0, nk.i)(ek, "y", Xk), Ck)) && void 0 !== Tk ? Tk : ek
      }
      findTabContent(kk, ek, Ck) {
        const Xk = kk.closest(nX);
        if (!Xk || !kk.matches(fX) || Xk.contains(ek)) return null;
        const Sk = aX(Xk, Ck);
        return null !== Sk && void 0 !== Sk && Sk.contains(ek) ? Sk : null
      }
      pickContentStart(kk, ek, Ck) {
        return this.contentReturn = null, this.pickRegionStart(kk, (0, nk.i)(kk, "y", Ck), ek)
      }
      backToStrip(kk, ek, Ck) {
        if (kk.closest(nX)) return null;
        const Xk = MC(Ck);
        for (const Tk of Ck.querySelectorAll(nX)) {
          var Sk;
          if (Number(Tk.dataset.padTabs) <= 1 || Tk === Xk) continue;
          const wk = ZX(Tk, ek);
          if (wk && null !== (Sk = aX(Tk, Ck)) && void 0 !== Sk && Sk.contains(kk)) return this.contentReturn = new WeakRef(kk), wk
        }
        return null
      }
      pickRegionStart(kk, ek, Ck) {
        const Xk = (0, nk.m)(ek),
          Sk = kk => {
            const ek = Ck.filter((ek => kk.contains(ek) && !ek.closest(nX) && (0, nk.q)(ek.getBoundingClientRect(), Xk))),
              Sk = pX(ek.map(RX));
            return Sk >= 0 ? ek[Sk] : null
          };
        for (const Tk of (0, tk.g)(kk)) {
          const kk = Sk(Tk);
          if (kk) return kk
        }
        for (const Tk of kk.querySelectorAll(nX)) {
          const kk = ZX(Tk, Ck);
          if (kk) return kk
        }
        return Sk(kk)
      }
    }
    const bX = "[data-pad-default-focus], .Dropdown-option.is-selected",
      rX = ".Dropdown-root.is-open > .Dropdown-menu",
      MX = "[data-pad-no-step-in]",
      jX = "[data-pad-tabs]",
      LX = "[data-pad-press-area]",
      zX = kk => {
        let ek = kk;
        for (let Ck = 0; ek && Ck <= 4; Ck++, ek = ek.parentElement) {
          const Ck = ek.querySelector(".CircleInfo");
          if (Ck) return ek === kk || ek.querySelectorAll(tk.c).length <= 1 ? Ck : null;
          if (ek !== kk && ek.querySelectorAll(tk.c).length > 1) return null
        }
        return null
      },
      hX = (kk, ek, Ck) => {
        (0, Lk.o)(kk, ek, Ck);
        const Xk = null !== kk && void 0 !== kk && kk.isConnected ? zX(kk) : null,
          Sk = zX(ek);
        Xk !== Sk && (0, Lk.o)(Xk, Sk, Sk ? (0, Lk.z)(Sk) : Ck, {
          leaveBelow: kk,
          enterBelow: ek
        })
      },
      DX = kk => kk.getBoundingClientRect(),
      EX = (kk, ek, Ck) => {
        const Xk = new Set(Ck);
        for (let Sk = kk; Sk; Sk = Sk === ek ? null : Sk.parentElement)
          if (Xk.has(Sk)) return Sk;
        return null
      },
      sX = (kk, ek) => !kk.root || kk.root === ek || ek.matches(rX) && kk.root.contains(ek);
    const IX = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new kX, this.tabStripNav = new qX, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Jk.d)(Qk.u), this.dpadRepeats = new Map(Qk.B.map((kk => [kk, (0, Jk.d)(Qk.C)]))), this.stickRepeat = new Qk.b((0, Jk.d)(Qk.db)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const kk = dk.d.register({
            name: "focus",
            isActive: () => (0, Kk.k)() && "focus" === JX(),
            onFrame: kk => {
              this.onFrame(kk)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: kk => (0, dk.g)(kk) || kk === (0, Yk.g)("menuConfirm") && (0, Lk.L)((0, Kk.e)())
          }),
          ek = (0, eX.g)((kk => {
            const ek = (0, eX.j)(kk);
            null === kk.memoryKey && this.memory.forget(ek), ek === this.layerKey && (this.layerKey = null)
          }));
        let Ck = -1 / 0;
        const Xk = wk.h.onFrame((kk => {
            (0, Kk.k)() || kk.timestampMs - Ck < 100 || (Ck = kk.timestampMs, (0, eX.f)())
          })),
          Sk = kk => {
            kk.isTrusted && kk.target instanceof Element && wk.h.getActivePad() && this.noteChosenStop(kk.target)
          };
        return document.addEventListener("click", Sk, !0), () => {
          kk(), ek(), Xk(), document.removeEventListener("click", Sk, !0), this.deactivate()
        }
      }
      noteChosenStop(kk) {
        var ek, Ck;
        const Xk = (0, eX.f)();
        if (!Xk || !Xk.root.contains(kk)) return;
        const Sk = null !== (ek = null === (Ck = kk.closest(".Dropdown-root")) || void 0 === Ck ? void 0 : Ck.querySelector(".Dropdown-control")) && void 0 !== ek ? ek : kk,
          Tk = EX(Sk, Xk.root, this.getEnabledCandidates(Xk.root));
        if (!Tk) return;
        const wk = (0, eX.j)(Xk.layer);
        wk === this.layerKey && Xk.root === this.layerRoot || this.beginLayer(Xk, wk), this.wasActive ? this.setFocus(Tk, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Tk, this.lastFocusedCentre = (0, Lk.z)(Tk), this.rememberFocus(Tk), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
      deactivate() {
        var kk;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const kk of this.dpadRepeats.values()) kk.reset();
          this.stickRepeat.reset(), null !== (kk = this.focused) && void 0 !== kk && kk.isConnected && hX(this.focused, null, (0, Lk.z)(this.focused)), this.notify()
        }
      }
      setFocus(kk) {
        var ek;
        let {
          scroll: Ck = !0,
          byUser: Xk = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Xk && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), kk === this.focused) return;
        const Sk = null !== (ek = this.focused) && void 0 !== ek && ek.isConnected ? this.focused : null;
        if (this.focused = kk, kk) {
          Ck && (kk.classList.add(xX), kk.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Xk && ((kk, ek) => {
            const Ck = ek.closest("[data-pad-friends-column]");
            Ck && kk && !Ck.contains(kk) && (EC = new WeakRef(kk))
          })(Sk, kk);
          const ek = (0, Lk.z)(kk);
          this.lastFocusedCentre = ek, this.movedInLayer && this.rememberFocus(kk), hX(Sk, kk, ek), "false" === kk.getAttribute("aria-pressed") && kk.closest("[data-pad-select-on-focus]") && (0, Lk.d)(kk)
        } else Sk && hX(Sk, null, (0, Lk.z)(Sk));
        this.notify()
      }
      rememberFocus(kk) {
        const ek = this.layerRoot;
        this.layerKey && ek && this.memory.remember(this.layerKey, kk, ek, (() => this.getEnabledCandidates(ek)))
      }
      noteCursorActivation(kk) {
        const ek = (0, eX.f)();
        if (!ek || !ek.root.contains(kk)) return;
        const Ck = this.getEnabledCandidates(ek.root),
          Xk = new Set(Ck);
        let Sk = kk;
        for (; Sk && !Xk.has(Sk);) Sk = Sk === ek.root ? null : Sk.parentElement;
        if (!(Sk instanceof HTMLElement)) return;
        const Tk = (0, eX.j)(ek.layer);
        this.memory.enter(Tk), this.memory.remember(Tk, Sk, ek.root, (() => Ck))
      }
      notePageEnteredByCursor(kk) {
        return this.memory.enter(kk)
      }
      recallStop(kk, ek) {
        return this.findRemembered(kk, ek)
      }
      focusWhenFound(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: kk,
          untilMs: performance.now() + ek,
          holdWhile: Ck
        }
      }
      getEnabledCandidates(kk) {
        return (0, tk.f)(kk).filter((kk => !(0, tk.t)(kk)))
      }
      onFrame(kk) {
        var ek;
        const Ck = (0, eX.f)();
        if (!Ck) return;
        const Xk = null !== (ek = this.findOpenDropdown(Ck)) && void 0 !== ek ? ek : Ck,
          Sk = performance.now(),
          Tk = (0, eX.j)(Xk.layer);
        if (Tk !== this.layerKey || Xk.root !== this.layerRoot) {
          const ek = this.focused;
          if (null !== this.layerKey && Xk.root === this.layerRoot && ek && (0, tk.s)(ek, Xk.root)) this.continueLayer(Tk, ek), this.wasActive || this.resume(Xk.root, Sk);
          else {
            const ek = !this.wasActive && !kk.wokeDevice,
              wk = "death" === this.layerKind || ek,
              ik = this.enterLayer(Xk, Tk);
            "popup" !== Xk.layer.kind || Xk !== Ck || ik ? "menu" === Xk.layer.kind && wk && "inGame" === Gk.b.get("gameState") && !(0, Be.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Sk + cX.b) : (this.pressGuardExtends = ek, this.pressGuardUntilMs = Sk + (ek ? cX.b : wk ? 500 : 250))
          }
        } else this.wasActive || this.resume(Xk.root, Sk);
        if (this.layerKind = Xk.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), kk.wokeDevice && this.focusPointedStop(Xk.root), this.validateFocus(Xk, Sk), Sk < this.pressGuardUntilMs && this.pressGuardExtends && (kk.wasPressed((0, Yk.g)("menuConfirm")) || kk.wasPressed((0, Yk.g)("menuBack"))) && (this.pressGuardUntilMs = Sk + cX.b), Sk >= this.pressGuardUntilMs && this.handleButtons(kk, Xk)) return;
        const wk = "hybrid" === VX();
        if (wk && (kk => {
            const ek = CX();
            return ek !== GX && (GX = ek, iX.lock()), iX.update(kk, (0, uk.j)().moveDeadzone)
          })(kk.leftStick)) return ik = this.getHandoff(), wX = XX(ik), oX = CX(), void dk.d.handOffHeldInput();
        var ik;
        this.handleDirections(kk, Xk, Sk, !wk), this.handleScroll(kk, Xk)
      }
      findOpenDropdown(kk) {
        const ek = kk.root.querySelector(rX);
        if (!ek || !(0, tk.r)(ek)) return null;
        let Ck = this.dropdownLayers.get(ek);
        return Ck || (this.dropdownLayerCounter++, Ck = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: kk.layer.kind,
          getRoot: () => ek,
          close: () => {
            (0, Lk.k)(ek)
          },
          memoryKey: null
        }, this.dropdownLayers.set(ek, Ck)), {
          layer: Ck,
          root: ek,
          order: kk.order
        }
      }
      focusPointedStop(kk) {
        const ek = (0, Kk.e)(),
          Ck = ek ? document.elementFromPoint(ek.x, ek.y) : null;
        if (!Ck || !kk.contains(Ck)) return;
        const Xk = EX(Ck, kk, this.getEnabledCandidates(kk));
        Xk && this.setFocus(Xk, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(kk, ek) {
        const Ck = this.beginLayer(kk, ek),
          Xk = dX();
        return Xk && sX(Xk, kk.root) ? (this.takeOver(kk.root, Xk, this.enteredLayerAtMs), Ck) : (this.restoreLayerFocus(kk.root, Ck), Ck)
      }
      beginLayer(kk, ek) {
        return this.layerKey = ek, this.layerRoot = kk.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(ek)
      }
      restoreLayerFocus(kk, ek) {
        const Ck = ek && this.layerKey ? this.findRemembered(kk, this.layerKey) : null;
        this.restoredFromMemory = null !== Ck, this.setFocus(null !== Ck && void 0 !== Ck ? Ck : this.pickInitial(kk, {
          waitForContent: !0
        }))
      }
      continueLayer(kk, ek) {
        this.layerKey = kk;
        const Ck = this.memory.enter(kk);
        this.restoreOnFocusLoss = Ck, this.movedInLayer && !Ck && this.rememberFocus(ek)
      }
      resume(kk, ek) {
        var Ck;
        const Xk = dX();
        Xk && sX(Xk, kk) ? this.takeOver(kk, Xk, ek) : null !== (Ck = this.focused) && void 0 !== Ck && Ck.isConnected && hX(null, this.focused, (0, Lk.z)(this.focused))
      }
      pickPreferred(kk) {
        var ek;
        return null !== (ek = this.layerKey ? this.findRemembered(kk, this.layerKey) : null) && void 0 !== ek ? ek : this.pickInitial(kk, {
          waitForContent: !0
        })
      }
      findRemembered(kk, ek) {
        return this.memory.has(ek) ? this.memory.recall(ek, this.getEnabledCandidates(kk)) : null
      }
      getHandoff() {
        var kk, ek, Ck;
        const Xk = null !== (kk = this.focused) && void 0 !== kk && kk.isConnected ? this.focused : null,
          Sk = null !== (ek = this.layerRoot) && void 0 !== ek && ek.isConnected ? this.layerRoot : null;
        return {
          point: Xk ? (0, Lk.z)(Xk) : null !== (Ck = this.lastFocusedCentre) && void 0 !== Ck ? Ck : this.getLayerStartPoint(Sk),
          element: Xk,
          direction: null
        }
      }
      getLayerStartPoint(kk) {
        if (!kk) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const ek = this.pickInitial(kk, {
          includeDisabled: !0
        });
        return (0, Lk.z)(null !== ek && void 0 !== ek ? ek : kk)
      }
      takeOver(kk, ek, Ck) {
        const {
          element: Xk,
          direction: Sk,
          point: Tk
        } = ek, wk = Xk instanceof HTMLElement && (0, tk.s)(Xk, kk) ? Xk : null;
        if (!Sk) {
          const ek = this.focused;
          return wk ? this.setFocus(wk, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(kk, Tk), void(this.focused && this.focused === ek && this.focused.isConnected && hX(null, this.focused, (0, Lk.z)(this.focused)))
        }
        if (this.dpadRepeats.get(Sk).update(!0, Ck), wk) return this.setFocus(wk, {
          scroll: !1,
          byUser: !0
        }), void this.move(kk, Sk, Ck, !0);
        const ik = this.getEnabledCandidates(kk),
          Gk = ik.map(DX),
          Vk = PC(new DOMRect(Tk.x, Tk.y, 0, 0), Gk, Sk),
          Yk = Vk >= 0 ? Vk : UC(Tk, Gk);
        this.setFocus(Yk >= 0 ? ik[Yk] : this.pickInitial(kk), {
          byUser: !0
        })
      }
      focusNearest(kk, ek) {
        const Ck = this.getEnabledCandidates(kk),
          Xk = UC(ek, Ck.map(DX));
        this.setFocus(Xk >= 0 ? Ck[Xk] : this.pickInitial(kk), {
          byUser: !0
        })
      }
      pickDefault(kk) {
        let {
          includeDisabled: ek = !1,
          exclude: Ck = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Xk = [...kk.querySelectorAll(bX)].filter((Xk => (null === Ck || void 0 === Ck || !Ck.has(Xk)) && (ek ? (0, tk.v)(Xk, kk) : (0, tk.s)(Xk, kk)))),
          Sk = pX(Xk.map(RX));
        return Sk >= 0 ? Xk[Sk] : null
      }
      pickNewAreaStart(kk, ek) {
        const Ck = [...kk.querySelectorAll(LX)].filter(tk.r);
        for (const Xk of [...(0, tk.g)(kk), ...Ck]) {
          if (ek.has(Xk)) continue;
          const kk = this.getEnabledCandidates(Xk),
            Ck = pX(kk.map(RX));
          if (Ck >= 0) return kk[Ck]
        }
        return null
      }
      pickInitial(kk) {
        let {
          includeDisabled: ek = !1,
          waitForContent: Ck = !1,
          enteredAtMs: Xk = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Sk = this.pickDefault(kk, {
          includeDisabled: ek
        });
        if (Sk) return Sk;
        const Tk = kk => ek ? (0, tk.f)(kk) : this.getEnabledCandidates(kk);
        let wk = [];
        for (const uk of (0, tk.g)(kk))
          if (wk = Tk(uk), wk.length > 0) break;
        if (0 === wk.length) {
          if (Ck && performance.now() - Xk < 1e4 && (0, tk.o)(kk)) return null;
          wk = Tk(kk)
        }
        const ik = wk.map(DX),
          Gk = (0, nk.m)(null),
          Vk = wk.filter(((kk, ek) => (0, nk.q)(ik[ek], Gk))),
          Yk = Vk.length > 0 ? Vk : wk,
          dk = pX(Yk.map(RX));
        return dk >= 0 ? Yk[dk] : null
      }
      validateFocus(kk, ek) {
        if (this.pendingFocus) {
          var Ck, Xk;
          const Sk = this.pendingFocus.find();
          if (Sk && (0, tk.s)(Sk, kk.root)) return this.pendingFocus = null, void this.setFocus(Sk, {
            byUser: !0
          });
          ek > this.pendingFocus.untilMs && (null === (Ck = (Xk = this.pendingFocus).holdWhile) || void 0 === Ck || !Ck.call(Xk)) && (this.pendingFocus = null)
        }
        const Sk = this.focused,
          Tk = !!Sk && (0, tk.s)(Sk, kk.root);
        if (!(!Tk && Sk && Sk === this.lastActivated && ek - this.lastActivatedAtMs < 5e3 && kk.root.contains(Sk) && (0, tk.r)(Sk) && (0, tk.t)(Sk))) {
          if (!Tk && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = ek, void this.restoreLayerFocus(kk.root, !0);
          if ((!Tk || !this.movedInLayer && !this.scrolledInLayer) && !(ek - this.lastRefocusCheckMs < (Tk ? 200 : 50)))
            if (this.lastRefocusCheckMs = ek, Tk) {
              const Ck = ek - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(kk.root) : null,
                Xk = null !== Ck && void 0 !== Ck ? Ck : this.restoredFromMemory ? null : this.pickDefault(kk.root);
              Xk && Xk !== Sk && this.setFocus(Xk)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const ek = this.pendingFocus;
                return this.focusNearest(kk.root, this.lastFocusedCentre), void(this.pendingFocus = ek)
              }
              this.setFocus(this.pickPreferred(kk.root))
            }
        }
      }
      handleButtons(kk, ek) {
        if (kk.wasPressed((0, Yk.g)("menuToggleCursor"))) return YX(this.getHandoff()), !0;
        if (kk.wasPressed((0, Yk.g)("menuBack"))) {
          const kk = (0, Lk.k)(ek.root);
          return kk ? this.setFocus(kk, {
            byUser: !0
          }) : sC(this, ek.root) || ((0, Lk.f)(ek.root) ? this.returnToOpener(ek.root) : this.backToStrip(ek.root) || (0, eX.e)()), !0
        }
        const Ck = (0, Yk.g)("menuConfirm");
        var Xk, Sk, Tk;
        kk.wasPressed(Ck) && (this.confirmPressedOn = null !== (Xk = this.focused) && void 0 !== Xk && Xk.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Sk = null === (Tk = this.focused) || void 0 === Tk ? void 0 : Tk.getAttribute("data-pad-repeat")) && void 0 !== Sk ? Sk : null, this.confirmRepeated = kk.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (kk.wasReleased(Ck)) {
          const kk = this.confirmPressedOn;
          if (this.confirmPressedOn = null, kk && !this.confirmRepeated && kk === this.focused && kk.isConnected && !(0, tk.t)(kk)) {
            const Ck = kk.matches("[data-pad-tab]") ? kk.closest(jX) : null;
            Ck ? this.enterTab(kk, Ck, ek.root, performance.now()) : this.activate(kk)
          }
          return !0
        }
        return this.repeatConfirm(kk, Ck), BC(this, kk, ek)
      }
      repeatConfirm(kk, ek) {
        const Ck = this.confirmPressedOn;
        Ck && null !== this.confirmRepeatKey && kk.isHeld(ek) && (Ck === this.focused && Ck.isConnected && !(0, tk.t)(Ck) && Ck.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Ck.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, (0, Fe.g)((() => {
          this.activate(Ck)
        }))) : this.confirmRepeatKey = null)
      }
      backToStrip(kk) {
        const ek = this.focused;
        if (!(0, uk.j)().menuBackToCategories) return !1;
        const Ck = null !== ek && void 0 !== ek && ek.isConnected ? this.tabStripNav.backToStrip(ek, this.getEnabledCandidates(kk), kk) : null;
        return Ck && this.setFocus(Ck, {
          byUser: !0
        }), null !== Ck
      }
      returnToOpener(kk) {
        const ek = this.lastActivatedKey;
        ek && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Ck;
          return null !== (Ck = this.getEnabledCandidates(kk).find((kk => (0, Lk.D)(kk) === ek))) && void 0 !== Ck ? Ck : null
        })))
      }
      activate(kk) {
        var ek;
        if ((0, AX.c)(kk) || (0, Lk.H)(kk)) return;
        this.lastActivatedKey = null !== (ek = (0, Lk.D)(kk)) && void 0 !== ek ? ek : this.lastActivatedKey, this.lastActivated = kk, this.lastActivatedAtMs = performance.now(), this.rememberFocus(kk);
        const Ck = this.layerRoot;
        if (Ck) {
          const ek = new Set(Ck.querySelectorAll(bX)),
            Xk = new Set(Ck.querySelectorAll(`[data-pad-initial-area], ${LX}`)),
            Sk = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Sk;
            return (0, tk.s)(kk, Ck) ? null : null !== (Sk = this.pickDefault(Ck, {
              exclude: ek
            })) && void 0 !== Sk ? Sk : this.pickNewAreaStart(Ck, Xk)
          }), 5e3, (() => kk.isConnected && (0, tk.t)(kk) && performance.now() - Sk < 6e4))
        }(0, Lk.d)(kk), (0, Lk.g)(kk)
      }
      handleDirections(kk, ek, Ck, Xk) {
        const Sk = ZC(ek.layer.kind) ? (0, Yk.g)("chat") : null;
        for (const ik of Qk.B) {
          this.dpadRepeats.get(ik).update(kk.isHeld(ik), Ck) && (ik !== Sk || kk.wasPressed(ik)) && this.move(ek.root, ik, Ck, !0)
        }
        const Tk = Xk ? (0, Qk.h)(kk.leftStick, (0, uk.j)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          wk = this.stickRepeat.update((0, Qk.hb)(Tk), Ck);
        if (wk && this.move(ek.root, wk, Ck, !0), this.retryMove && Ck >= this.retryMove.atMs) {
          const {
            direction: kk
          } = this.retryMove;
          this.retryMove = null, this.move(ek.root, kk, Ck, !1)
        }
      }
      move(kk, ek, Ck, Xk) {
        var Sk;
        let Tk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Sk = this.tabOpenWait) || void 0 === Sk ? void 0 : Sk.wait) && ek === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const wk = this.focused;
        if (!wk || !wk.isConnected) {
          const ek = this.pickInitial(kk);
          return void(ek && this.setFocus(ek, {
            byUser: !0
          }))
        }
        const ik = "Left" === ek || "Right" === ek,
          Gk = ik ? (0, AX.c)(wk) : null;
        if (Gk) return void Gk.adjust("Left" === ek ? -1 : 1);
        const Vk = kk => null !== kk.closest("[data-pad-friends-column]"),
          Yk = Vk(wk),
          dk = DX(wk),
          uk = ik || wk.closest(jX) ? null : (kk => {
            const ek = new Map;
            return Ck => {
              const Xk = Ck.closest(jX);
              if (!Xk) return !1;
              let Sk = ek.get(Xk);
              if (void 0 === Sk) {
                const Ck = DX(Xk);
                Sk = JC(kk, Ck) && (Ck.right <= kk.left || Ck.left >= kk.right), ek.set(Xk, Sk)
              }
              return Sk
            }
          })(dk),
          Kk = null !== wk.closest(MX),
          Qk = this.getEnabledCandidates(kk).filter((kk => kk !== wk && (ik || Vk(kk) === Yk) && !(null !== uk && void 0 !== uk && uk(kk)) && (Kk || !kk.closest(MX)))),
          Jk = Qk.map(DX),
          Pk = (0, nk.i)(wk, "y", kk),
          xk = (0, nk.m)(Pk);
        if (!Tk && !(0, nk.q)(dk, xk)) {
          const kk = Qk.filter(((kk, ek) => (0, nk.q)(Jk[ek], xk)));
          if (kk.length > 0) {
            const ek = {
              x: xk.left + xk.width / 2,
              y: xk.top + xk.height / 2
            };
            return void this.setFocus(kk[UC(ek, kk.map(DX))], {
              byUser: !0
            })
          }
        }
        const ck = ik ? ((kk, ek, Ck) => {
            const Xk = DX(kk),
              Sk = kk.closest(jX),
              Tk = Sk ? DX(Sk) : null;
            return ek.map(((ek, wk) => {
              const ik = Ck[wk];
              if (ik.bottom > Xk.top && ik.top < Xk.bottom) return !0;
              const Gk = ek.closest(jX);
              if (Sk && Tk) return Gk !== Sk && (null !== Gk || ik.bottom <= Tk.top || ik.top >= Tk.bottom);
              if (Gk) return !JC(Xk, DX(Gk));
              let Vk = kk;
              for (let Ck = kk.parentElement; Ck && !Ck.contains(ek); Ck = Ck.parentElement) Vk = Ck;
              const Yk = DX(Vk);
              return ik.right > Yk.left && ik.left < Yk.right
            }))
          })(wk, Qk, Jk) : void 0,
          Ak = ik && !wk.closest(jX) ? (kk => kk.map((kk => !kk.closest(UX))))(Qk) : void 0,
          yk = ((kk, ek) => {
            const Ck = [];
            for (let Sk = kk; Sk; Sk = Sk.parentElement) Ck.push(Sk);
            const Xk = new Map;
            return Ck.forEach(((kk, ek) => {
              Xk.set(kk, Ck.length - 1 - ek)
            })), ek.map((kk => {
              for (let ek = kk; ek; ek = ek.parentElement) {
                const kk = Xk.get(ek);
                if (void 0 !== kk) return kk
              }
              return -1
            }))
          })(wk, Qk),
          Uk = ik ? "x" : "y",
          Rk = (0, nk.i)(wk, Uk, kk);
        let lk = PC(dk, Jk, ek, yk, ck, Ak);
        if (lk >= 0 && Rk && !Rk.contains(Qk[lk])) {
          const kk = Qk.flatMap(((kk, ek) => Rk.contains(kk) ? [ek] : [])),
            Ck = ek => ek && kk.map((kk => ek[kk])),
            Xk = PC(dk, kk.map((kk => Jk[kk])), ek, kk.map((kk => yk[kk])), Ck(ck), Ck(Ak));
          lk = Xk >= 0 ? kk[Xk] : lk
        }
        if (lk >= 0) return void this.moveTo(wk, Qk[lk], Qk, kk, ek, Tk);
        if (!Xk) return;
        const pk = "Right" === ek || "Down" === ek ? 1 : -1;
        if (Rk && (0, nk.c)(Rk, Uk, pk)) {
          const kk = "y" === Uk ? Rk.clientHeight : Rk.clientWidth;
          (0, nk.r)(Rk, Uk, pk * kk * .5), this.retryMove = {
            direction: ek,
            atMs: Ck + 80
          }
        }
      }
      moveTo(kk, ek, Ck, Xk, Sk, Tk) {
        const wk = this.tabStripNav.findTabContent(kk, ek, Xk);
        wk && "true" !== kk.dataset.padSelected ? this.openTab(kk, wk, Xk, Sk) : Tk && !wk || this.setFocus(this.tabStripNav.redirect(kk, ek, Ck, Xk), {
          byUser: !0
        })
      }
      openTab(kk, ek, Ck, Xk) {
        (0, Lk.d)(kk), this.focusWhenFound((() => "true" !== kk.dataset.padSelected ? null : this.tabStripNav.pickContentStart(ek, this.getEnabledCandidates(Ck), Ck)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Xk
        }
      }
      enterTab(kk, ek, Ck, Xk) {
        this.move(Ck, (kk => {
          const ek = [...kk.querySelectorAll(fX)].filter((ek => ek.closest(nX) === kk));
          if (ek.length >= 2) {
            const kk = ek[0].getBoundingClientRect(),
              Ck = ek[1].getBoundingClientRect();
            return Math.abs(Ck.top - kk.top) > Math.abs(Ck.left - kk.left) ? "Right" : "Down"
          }
          const Ck = kk.getBoundingClientRect();
          return Ck.height > Ck.width ? "Right" : "Down"
        })(ek), Xk, !1, !0), this.focused !== kk || this.pendingFocus || this.activate(kk)
      }
      handleScroll(kk, ek) {
        const Ck = (0, Qk.h)(kk.rightStick, .2);
        if (0 === Ck.x && 0 === Ck.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Xk = kk.dtMs / 1e3;
        for (const Tk of ["x", "y"]) {
          var Sk;
          const kk = Ck[Tk];
          if (0 === kk) continue;
          const wk = null !== (Sk = (0, nk.i)(this.focused, Tk, ek.root)) && void 0 !== Sk ? Sk : (0, nk.f)(ek.root, Tk);
          if (!wk) continue;
          const ik = Math.sign(kk) * kk * kk * 1500 * Xk + this.scrollRemainder[Tk],
            Gk = Math.trunc(ik);
          this.scrollRemainder[Tk] = ik - Gk, 0 !== Gk && ((0, nk.r)(wk, Tk, Gk), this.scrolledInLayer = !0)
        }
      }
    };
    var tX = Ck(13077);
    var WX = Ck(13626),
      HX = Ck(13630);
    const vX = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      mX = {
        damage: {
          duration: 120,
          strongMagnitude: .45,
          weakMagnitude: .3,
          minIntervalMs: 250,
          needsPadInUse: !0
        },
        blockBreak: {
          duration: 40,
          strongMagnitude: 0,
          weakMagnitude: .25,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        hit: {
          duration: 50,
          strongMagnitude: .15,
          weakMagnitude: .35,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        connect: {
          ...vX,
          minIntervalMs: 1e3
        },
        preview: {
          ...vX,
          minIntervalMs: 0
        }
      };
    const OX = new class {
        constructor(kk) {
          this.deps = kk, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = kk => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", kk))
          }
        }
        play(kk, ek) {
          const Ck = mX[kk];
          if (!this.deps.isVibrationOn() || Ck.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Xk = this.lastPlayedMs[kk];
          if (void 0 !== Xk && ek - Xk < Ck.minIntervalMs) return !1;
          const Sk = this.deps.getActuator();
          if (!Sk) return !1;
          this.lastPlayedMs[kk] = ek;
          const {
            duration: Tk,
            strongMagnitude: wk,
            weakMagnitude: ik
          } = Ck;
          try {
            Sk.playEffect("dual-rumble", {
              duration: Tk,
              strongMagnitude: wk,
              weakMagnitude: ik
            }).catch(this.logFailure)
          } catch (Gk) {
            this.logFailure(Gk)
          }
          return !0
        }
      }({
        getActuator: () => (kk => {
          const ek = null === kk || void 0 === kk ? void 0 : kk.vibrationActuator;
          return "function" === typeof(null === ek || void 0 === ek ? void 0 : ek.playEffect) ? ek : null
        })(wk.h.getActiveGamepad()),
        isVibrationOn: () => (0, uk.j)().vibration,
        isPadInUse: Kk.k
      }),
      gX = kk => {
        OX.play(kk, performance.now())
      };
    var NX = Ck(13085),
      BX = Ck(6394),
      FX = Ck(769),
      kS = Ck(34),
      eS = Ck(1227);
    class CS {
      constructor(kk) {
        this.deps = kk
      }
      check() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const ek = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!ek) return "skipped";
        const Ck = kk ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Ck || this.deps.readReportedVisitId() === Ck ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Ck), this.deps.report(ek, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const XS = "controllerUsageReportedVisit";
    var SS = Ck(1874),
      oS = Ck(2501),
      TS = Ck(1994),
      wS = Ck(1554);
    const iS = kk => ({
        translationKey: `controller:${kk}`
      }),
      GS = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: iS("padButtonView"),
        Menu: iS("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: iS("padButtonDpadUp"),
        Down: iS("padButtonDpadDown"),
        Left: iS("padButtonDpadLeft"),
        Right: iS("padButtonDpadRight"),
        Home: iS("padButtonHome"),
        LeftStick: iS("padButtonLeftStick"),
        RightStick: iS("padButtonRightStick")
      },
      VS = {
        xbox: {
          LS: "LS",
          RS: "RS"
        },
        generic: {},
        steamdeck: {
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2"
        },
        playstation: {
          A: "\u2715",
          B: "\u25cb",
          X: "\u25a1",
          Y: "\u25b3",
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2",
          View: iS("padButtonCreate"),
          Menu: iS("padButtonOptions")
        },
        nintendo: {
          A: "B",
          B: "A",
          X: "Y",
          Y: "X",
          LB: "L",
          RB: "R",
          LT: "ZL",
          RT: "ZR",
          View: "\u2212",
          Menu: "+"
        }
      },
      YS = (kk, ek) => {
        var Ck;
        const Xk = null !== (Ck = VS[kk][ek]) && void 0 !== Ck ? Ck : GS[ek];
        return "string" === typeof Xk ? Xk : (0, Sk.x)(wS.e.get().getCurrentLanguageCode(), Xk.translationKey)
      },
      dS = kk => {
        let {
          glyph: ek,
          family: Ck,
          className: Xk
        } = kk;
        const Sk = (0, Kk.C)(),
          Tk = null !== Ck && void 0 !== Ck ? Ck : Sk,
          wk = (0, NX.g)(Tk, ek);
        return (0, qk.jsx)("span", {
          className: ak()("ControllerGlyph", Xk),
          role: "img",
          "aria-label": YS(Tk, ek),
          style: {
            "--pad-glyph-mask": `url(${wk})`,
            "--pad-glyph-aspect": (0, NX.d)(Tk, ek)
          }
        })
      };
    var uS = Ck(2721);
    const KS = kk => {
      let {
        action: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)();
      switch (ek.kind) {
        case "reload":
          return (0, qk.jsx)("span", {
            children: Ck("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, qk.jsx)(uS.c, {
            text: ek.description ? [{
              icon: ek.icon
            }, ` ${ek.description}`] : [{
              icon: ek.icon
            }]
          });
        case "touchButton":
          return (0, qk.jsx)(uS.c, {
            text: ek.label
          })
      }
    };
    var QS = Ck(13633);
    const JS = kk => {
      let {
        hold: ek
      } = kk;
      return (0, qk.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${ek.holdMs}ms`
        },
        children: (0, qk.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, ek.id)
    };
    var PS = Ck(13656),
      xS = Ck(13662),
      cS = Ck(13670),
      AS = Ck(13651);
    const yS = () => {
        const {
          gameState: kk
        } = (0, Gk.r)(["gameState"]), ek = (0, Kk.z)(), [Xk, Sk] = (0, fk.useState)(!1), [Tk, wk] = (0, fk.useState)(!1);
        return (0, fk.useEffect)((() => {
          "inGame" === kk && Sk(!0)
        }), [kk]), (0, fk.useEffect)((() => {
          if (!Xk) return;
          let kk = null,
            ek = !1;
          return Promise.all([Ck.e(102), Ck.e(122), Ck.e(347), Ck.e(348), Ck.e(111), Ck.e(124), Ck.e(331)]).then((() => Ck(44623))).then((kk => kk.startWasmPadGameplay)).then((Ck => {
            ek || (kk = Ck())
          })).catch((kk => {
            console.error("Pad gameplay failed to load", kk), ek || wk(!0)
          })), () => {
            var Ck;
            ek = !0, null === (Ck = kk) || void 0 === Ck || Ck()
          }
        }), [Xk]), (0, fk.useEffect)((() => {
          Tk && ek && (wk(!1), SS.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((kk => {
            !0 === kk && (0, oS.reloadBloxd)()
          })))
        }), [Tk, ek]), (0, qk.jsxs)(qk.Fragment, {
          children: [(0, qk.jsx)(US, {}), (0, qk.jsx)(RS, {}), (0, qk.jsx)(lS, {})]
        })
      },
      US = () => {
        const {
          t: kk
        } = (0, Sk.D)(), ek = (0, Kk.z)(), {
          gameState: Ck,
          isUiHidden: Xk
        } = (0, Gk.r)(["gameState", "isUiHidden"]), {
          hideButtonHints: Tk
        } = (0, uk.p)(), wk = (0, QS.h)(), ik = (0, QS.l)(), [Vk, dk] = (0, fk.useState)(cS.e);
        return (0, TS.h)(AS.r, dk), !ek || Tk || Xk || "inGame" !== Ck || !wk && !Vk ? null : (0, qk.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [wk && (0, qk.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, qk.jsx)(dS, {
              glyph: (0, Yk.g)("actionButton")
            }), (0, qk.jsx)(KS, {
              action: wk
            }), ik && (0, qk.jsx)("span", {
              className: "PadActionHintMore",
              children: kk("controller:gameplayActionWheelHint")
            })]
          }), Vk && (0, qk.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, qk.jsx)(dS, {
              glyph: (0, Yk.g)("pickBlock")
            }), (0, qk.jsx)("span", {
              children: kk("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      RS = () => {
        const {
          t: kk
        } = (0, Sk.D)(), ek = (0, Kk.z)(), {
          gameState: Ck,
          isUiHidden: Xk
        } = (0, Gk.r)(["gameState", "isUiHidden"]), [Tk, wk] = (0, fk.useState)(PS.c);
        return (0, TS.h)(AS.o, wk), ek && !Xk && "inGame" === Ck && Tk ? (0, qk.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, qk.jsx)("span", {
            children: kk("controller:gameplayDropStack")
          }), (0, qk.jsx)(JS, {
            hold: Tk
          })]
        }) : null
      },
      lS = () => {
        const {
          t: kk
        } = (0, Sk.D)(), ek = (0, Kk.z)(), {
          gameState: Ck,
          isUiHidden: Xk
        } = (0, Gk.r)(["gameState", "isUiHidden"]), {
          hideButtonHints: Tk
        } = (0, uk.p)(), [wk, ik] = (0, fk.useState)(xS.d);
        return (0, TS.h)(AS.n, ik), ek && !Xk && "inGame" === Ck && wk ? (0, qk.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Tk && (0, qk.jsx)(dS, {
            glyph: (0, Yk.g)("attack")
          }), (0, qk.jsx)("span", {
            children: kk("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var pS = Ck(13676),
      nS = Ck(4762),
      fS = Ck(13062);
    const ZS = kk => kk && !(0, pS.b)(SC.c.get("shopInfo")),
      aS = () => {
        const kk = "inGame" === (0, Gk.r)(["gameState"]).gameState;
        return (0, nS.g)("shopInfo", (() => {
          (0, fS.j)(ZS(kk))
        })), (0, fk.useEffect)((() => {
          (0, fS.j)(ZS(kk))
        }), [kk]), null
      },
      qS = () => {
        const {
          t: kk
        } = (0, Sk.D)(), {
          hideButtonHints: ek
        } = (0, uk.p)();
        (0, Kk.C)();
        const Ck = (0, ae.j)();
        return (0, fk.useEffect)((() => (() => {
          const kk = dk.d.register({
              name: "inventory",
              isActive: ge.isActive,
              onFrame: ge.onFrame,
              onDeactivate: ge.onDeactivate,
              wakePressActs: ge.wakePressActs
            }),
            ek = kk => {
              ge.noteRealPointer(kk), ge.shouldBlockRealPointer(kk) && kk.stopPropagation()
            };
          for (const wk of Ne) window.addEventListener(wk, ek, !0);
          const Ck = (0, Ik.m)((() => {
              "inventory" !== dk.d.getActiveConsumerName() && ge.forgetSurface()
            })),
            Xk = kk => {
              const ek = kk.target;
              (0, Kk.k)() && (0, Dk.g)(ek) && ek.closest(ue) && (0, Ik.k)() && (0, Ik.p)(ek)
            };
          document.addEventListener("focusout", Xk, !0);
          const {
            invalidate: Sk,
            onScroll: Tk
          } = ge.targets;
          return document.addEventListener("scroll", Tk, !0), window.addEventListener("resize", Sk), () => {
            kk(), Ck();
            for (const kk of Ne) window.removeEventListener(kk, ek, !0);
            document.removeEventListener("scroll", Tk, !0), document.removeEventListener("focusout", Xk, !0), window.removeEventListener("resize", Sk), ge.targets.disconnect()
          }
        })()), []), (0, qk.jsxs)(qk.Fragment, {
          children: [(0, qk.jsx)(jk, {
            placer: ge.ring,
            className: "InventorySlotCursorRing"
          }), Ck.showing && !ek && (0, qk.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: sk(Ck).map((ek => {
              let {
                actions: Xk,
                labelKey: Sk
              } = ek;
              return (0, qk.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Xk.map((kk => (0, qk.jsx)(dS, {
                  glyph: (0, Yk.g)(kk)
                }, kk))), (0, qk.jsx)("span", {
                  children: kk(`controller:${Sk}`)
                }), "inventoryDrop" === Sk && Ck.dropStackHold && (0, qk.jsx)(JS, {
                  hold: Ck.dropStackHold
                })]
              }, Sk)
            }))
          })]
        })
      },
      bS = [{
        command: "close",
        action: "keyboardClose",
        repeats: !1
      }, {
        command: "submit",
        action: "keyboardSubmit",
        repeats: !1
      }, {
        command: "backspace",
        action: "keyboardBackspace",
        repeats: !0
      }, {
        command: "space",
        action: "keyboardSpace",
        repeats: !1
      }, {
        command: "caretLeft",
        action: "keyboardCaretLeft",
        repeats: !0
      }, {
        command: "caretRight",
        action: "keyboardCaretRight",
        repeats: !0
      }, {
        command: "shift",
        action: "keyboardShift",
        repeats: !1
      }, {
        command: "page",
        action: "keyboardSymbols",
        repeats: !1
      }, {
        command: "channel",
        action: "keyboardChannel",
        repeats: !1
      }],
      rS = kk => Array.from(kk).map((kk => ({
        type: "char",
        char: kk,
        width: 1
      }))),
      MS = function(kk) {
        return {
          type: "command",
          command: kk,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      jS = [MS("page", 2), MS("otherPage"), MS("caretLeft"), MS("space", 3), MS("caretRight"), MS("close", 1.5), MS("submit", 1.5)],
      LS = [MS("page", 2), MS("otherPage"), MS("caretLeft"), MS("space", 2), MS("caretRight"), MS("newline"), MS("close", 1.5), MS("submit", 1.5)],
      zS = [
        [...rS("1234567890"), MS("backspace")], rS("qwertyuiop/"), rS("asdfghjkl'?"), [MS("shift", 2), ...rS("zxcvbnm,.")]
      ],
      hS = [
        [...rS("1234567890"), MS("backspace")], rS("!@#$%^&*()/"), rS('-_=+[]{};:"'), rS("~`|\\<>'\u20ac\xa3,.")
      ],
      DS = {
        letters: zS,
        accents: [
          [...rS("1234567890"), MS("backspace")], rS("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), rS("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [MS("shift", 2), ...rS("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: hS
      },
      ES = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      sS = (kk, ek) => "letters" === kk ? ek ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === kk ? "symbols" : "accents"
      },
      IS = function(kk, ek) {
        const Ck = ((kk, ek) => [...DS[kk], ek ? LS : jS])(kk, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === ek) return Ck;
        const Xk = Math.min(2, tS(Ck[0]) / ek);
        return [Array.from({
          length: ek
        }, ((kk, ek) => ({
          type: "phrase",
          phraseIndex: ek,
          width: Xk
        }))), ...Ck]
      },
      tS = kk => kk.reduce(((kk, ek) => kk + ek.width), 0),
      WS = kk => Math.max(...kk.map(tS)),
      HS = (kk, ek) => {
        const Ck = kk[ek.row];
        let Xk = (WS(kk) - tS(Ck)) / 2;
        for (let Sk = 0; Sk < ek.col; Sk++) Xk += Ck[Sk].width;
        return Xk + Ck[ek.col].width / 2
      },
      vS = (kk, ek, Ck) => {
        let Xk = 0,
          Sk = 1 / 0;
        for (let Tk = 0; Tk < kk[ek].length; Tk++) {
          const wk = Math.abs(HS(kk, {
            row: ek,
            col: Tk
          }) - Ck);
          wk < Sk - 1e-9 && (Xk = Tk, Sk = wk)
        }
        return Xk
      },
      mS = (kk, ek) => {
        const Ck = Math.max(0, Math.min(kk.length - 1, ek.row));
        return {
          row: Ck,
          col: Math.max(0, Math.min(kk[Ck].length - 1, ek.col))
        }
      },
      OS = (kk, ek, Ck) => "once" === kk && ek - Ck <= 400 ? "caps" : "off" === kk ? "once" : "off",
      gS = (kk, ek) => "once" === kk && (kk => kk.toLowerCase() !== kk.toUpperCase())(ek) ? "off" : kk,
      NS = (kk, ek, Ck) => {
        if ("symbols" === ek || "off" === Ck) return kk;
        const Xk = kk.toUpperCase();
        return 1 === Xk.length ? Xk : kk
      };
    var BS = Ck(13539),
      FS = Ck(13692);
    const ko = {
        visible: !1,
        target: null,
        kind: null,
        page: "letters",
        accentsFirst: !1,
        shift: "off",
        focus: {
          row: 0,
          col: 0
        },
        preferredX: 0,
        placement: "bottom",
        maxHeightPx: 0
      },
      eo = ["Aw", "nameTag"],
      Co = kk => {
        const ek = kk.target instanceof HTMLTextAreaElement && !eo.includes(kk.kind);
        return IS(kk.page, "chat" === kk.kind ? FS.f.length : 0, ek)
      },
      Xo = kk => {
        const ek = kk.getBoundingClientRect(),
          Ck = window.innerHeight,
          Xk = ek.top + ek.height / 2 < Ck / 2 ? "bottom" : "top",
          Sk = "bottom" === Xk ? Ck - ek.bottom - 6 : ek.top - 6;
        return {
          placement: Xk,
          maxHeightPx: Math.min(.46 * Ck, Math.max(.3 * Ck, Sk))
        }
      },
      So = kk => {
        (0, pC.k)(kk) ? (0, pC.e)().close(): (IX.noteChosenStop(kk), kk.blur())
      };
    class oo {
      constructor(kk) {
        this.host = kk, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(kk, ek) {
        this.phraseTexts = kk, this.phrasesFill = ek
      }
      pressKey(kk) {
        const ek = this.host.getState(),
          Ck = Co(ek),
          Xk = Ck[kk.row][kk.col];
        this.host.setState({
          ...ek,
          focus: kk,
          preferredX: HS(Ck, kk)
        }), "char" === Xk.type ? this.typeChar(Xk.char) : "command" === Xk.type ? this.runCommand(Xk.command) : this.sendPhrase(Xk.phraseIndex)
      }
      runCommand(kk) {
        const ek = this.host.getState();
        switch (kk) {
          case "backspace":
            (0, Dk.b)(ek.target);
            break;
          case "space":
            (0, Dk.d)(ek.target, " ");
            break;
          case "newline":
            (0, Dk.d)(ek.target, "\n");
            break;
          case "caretLeft":
            (0, Dk.i)(ek.target, -1);
            break;
          case "caretRight":
            (0, Dk.i)(ek.target, 1);
            break;
          case "shift": {
            const kk = performance.now();
            this.host.setState({
              ...ek,
              shift: OS(ek.shift, kk, this.lastShiftPressMs)
            }), this.lastShiftPressMs = kk;
            break
          }
          case "page":
          case "otherPage": {
            const Ck = sS(ek.page, ek.accentsFirst)[kk];
            this.host.setState({
              ...ek,
              page: Ck,
              focus: mS(Co({
                ...ek,
                page: Ck
              }), ek.focus)
            });
            break
          }
          case "submit":
            this.submit();
            break;
          case "close":
            this.close();
            break;
          case "channel":
            (0, pC.k)(ek.target) && (0, pC.e)().selectNextChannel()
        }
      }
      submit() {
        var kk, ek;
        const {
          target: Ck
        } = this.host.getState();
        this.host.hide(), (0, pC.k)(Ck) ? (0, pC.e)().submit() : (IX.noteChosenStop(Ck), null === (kk = (ek = (0, pC.g)(Ck)).submit) || void 0 === kk || kk.call(ek), document.activeElement === Ck && Ck.blur())
      }
      close() {
        const {
          target: kk
        } = this.host.getState();
        this.host.hide(), So(kk)
      }
      typeChar(kk) {
        const {
          target: ek,
          page: Ck,
          shift: Xk
        } = this.host.getState();
        (0, Dk.d)(ek, NS(kk, Ck, Xk)), this.host.setState({
          ...this.host.getState(),
          shift: gS(Xk, kk)
        })
      }
      sendPhrase(kk) {
        if (this.phrasesFill) {
          const {
            target: ek
          } = this.host.getState(), Ck = this.phraseTexts[kk];
          Ck && (ek.setSelectionRange(0, ek.value.length), (0, Dk.d)(ek, Ck))
        } else FS.g.claim(performance.now()) && (this.host.hide(), (0, pC.e)().sendLine(this.phraseTexts[kk]))
      }
    }
    var To = Ck(13559);
    const wo = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      io = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Go {
      constructor(kk, ek) {
        this.host = kk, this.editor = ek, this.lastDirection = null, this.navRepeat = new Qk.b((0, Jk.d)(wo)), this.commandRepeats = new Map(bS.filter((kk => {
          let {
            repeats: ek
          } = kk;
          return ek
        })).map((kk => {
          let {
            command: ek
          } = kk;
          return [ek, (0, Jk.d)(io)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const kk of this.commandRepeats.values()) kk.reset()
      }
      onVisibleFrame(kk) {
        const ek = performance.now();
        for (const {
            command: Sk,
            action: Tk
          }
          of bS) {
          const Ck = (0, Yk.g)(Tk),
            Xk = this.commandRepeats.get(Sk);
          if ((Xk ? Xk.update(kk.isHeld(Ck), ek) : kk.wasPressed(Ck)) && (this.editor.runCommand(Sk), !this.host.getState().visible)) return
        }
        if (kk.wasPressed((0, Yk.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Ck = this.readNavDirection(kk);
        this.lastDirection = Ck;
        const Xk = this.navRepeat.update(Ck, ek);
        Xk && this.navigate(Xk)
      }
      onHiddenFrame(kk, ek) {
        var Ck;
        if (kk.wasPressed((0, Yk.g)("keyboardClose"))) return void So(ek);
        const Xk = (0, Yk.g)("keyboardType");
        if (kk.wasPressed(Xk)) return dk.d.consumeButton(Xk), void this.host.open(ek);
        const Sk = this.readNavDirection(kk),
          Tk = null !== Sk && Sk !== this.lastDirection;
        if (this.lastDirection = Sk, !Tk || (0, pC.k)(ek)) return;
        const wk = (null === (Ck = (0, eX.f)()) || void 0 === Ck ? void 0 : Ck.root.contains(ek)) || null !== ek.closest(".EntireInventoryWrapper");
        So(ek), wk && dk.d.handOffHeldInput()
      }
      navigate(kk) {
        const ek = this.host.getState();
        if ("Up" === kk && 0 === ek.focus.row && "chat" === ek.kind) return (0, pC.e)().stepHistory(), void this.host.setState({
          ...ek
        });
        const Ck = ((kk, ek, Ck, Xk) => {
          if ("Left" === Ck || "Right" === Ck) {
            const Xk = kk[ek.row].length,
              Sk = (ek.col + ("Right" === Ck ? 1 : -1) + Xk) % Xk,
              Tk = {
                row: ek.row,
                col: Sk
              };
            return {
              pos: Tk,
              preferredX: HS(kk, Tk)
            }
          }
          const Sk = (ek.row + ("Down" === Ck ? 1 : -1) + kk.length) % kk.length;
          return {
            pos: {
              row: Sk,
              col: vS(kk, Sk, Xk)
            },
            preferredX: Xk
          }
        })(Co(ek), ek.focus, kk, ek.preferredX);
        this.host.setState({
          ...ek,
          focus: Ck.pos,
          preferredX: Ck.preferredX
        })
      }
      readNavDirection(kk) {
        for (const ek of Qk.B)
          if (kk.isHeld(ek)) return ek;
        return (0, Qk.hb)((0, Qk.h)(kk.leftStick, (0, uk.j)().moveDeadzone))
      }
    }
    const Vo = ["Up", "Down", "Left", "Right"],
      Yo = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const uo = new class {
      constructor() {
        this.state = ko, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new oo(this), this.padInput = new Go(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(kk) {
        const ek = kk.visible !== this.state.visible;
        this.state = kk;
        for (const Ck of this.listeners) Ck();
        ek && Vk.k.Xd(To.b, kk.visible)
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      install() {
        const kk = dk.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Dk.g)(document.activeElement),
            onFrame: kk => {
              this.onFrame(kk)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: kk => Vo.includes(kk) || !this.state.visible && kk === (0, Yk.g)("keyboardType")
          }),
          ek = kk => {
            const ek = kk.target;
            (0, Dk.g)(ek) && (ek === this.pendingChatInput || (0, Kk.k)() ? this.open(ek) : this.state.visible && ek !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Ck = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Xk = kk => {
            kk.isTrusted && this.state.visible && (kk => !kk.repeat && !Yo.has(kk.key) && !(0, BS.d)(kk.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(kk.key))(kk) && this.hide()
          },
          Sk = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Xo(this.state.target)
            })
          };
        document.addEventListener("focusin", ek, !0), document.addEventListener("focusout", Ck, !0), window.addEventListener("keydown", Xk, !0), window.addEventListener("resize", Sk);
        const Tk = Vk.k.subscribe(AS.e, (() => {
            this.openChat()
          })),
          wk = Vk.k.subscribe(To.c, (kk => {
            this.openForField(kk)
          }));
        return () => {
          kk(), document.removeEventListener("focusin", ek, !0), document.removeEventListener("focusout", Ck, !0), window.removeEventListener("keydown", Xk, !0), window.removeEventListener("resize", Sk), Vk.k.unsubscribe(Tk), Vk.k.unsubscribe(wk), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const kk = (0, pC.e)();
        kk ? document.activeElement !== kk.input ? (this.clearPendingChat(), this.pendingChatInput = kk.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), kk.open()) : this.open(kk.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(kk) {
        (0, Dk.g)(kk) ? (document.activeElement !== kk && kk.focus(), document.activeElement === kk && this.open(kk)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", kk)
      }
      open(kk) {
        var ek;
        if (this.clearPendingChat(), this.ownedField = kk, this.state.visible && this.state.target === kk) return;
        this.restoreInputMode(), (0, Dk.j)(kk), this.savedInputMode = kk.getAttribute("inputmode"), kk.setAttribute("inputmode", "none");
        const Ck = {
          ...ko,
          visible: !0,
          target: kk,
          kind: (0, pC.k)(kk) ? "chat" : null !== (ek = (0, pC.g)(kk).kind) && void 0 !== ek ? ek : null,
          accentsFirst: (Xk = wS.e.get().getCurrentLanguageCode(), ES.has(Xk)),
          ...Xo(kk)
        };
        var Xk;
        const Sk = Co(Ck),
          Tk = ((kk, ek) => {
            for (let Ck = 0; Ck < kk.length; Ck++) {
              const Xk = kk[Ck].findIndex((kk => "char" === kk.type && kk.char === ek));
              if (-1 !== Xk) return {
                row: Ck,
                col: Xk
              }
            }
            return null
          })(Sk, "q");
        this.padInput.reset(), this.setState({
          ...Ck,
          focus: Tk,
          preferredX: HS(Sk, Tk)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(ko))
      }
      onFrame(kk) {
        if (this.releaseLostField()) return;
        const ek = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(kk) : (0, Dk.g)(ek) && this.padInput.onHiddenFrame(kk, ek)
      }
      releaseLostField() {
        const kk = this.ownedField;
        return !(null === kk || kk.isConnected && document.activeElement === kk) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: kk
        } = this.state;
        kk && (null === this.savedInputMode ? kk.removeAttribute("inputmode") : kk.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Ko = Ck(13700),
      Qo = Ck(6254),
      Jo = Ck(1579);
    const Po = new Map(bS.map((kk => {
        let {
          command: ek,
          action: Ck
        } = kk;
        return [ek, Ck]
      }))),
      xo = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      co = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Aw: "controller:keyboardTargetBookTitle"
      },
      Ao = kk => {
        const ek = (() => {
          const [, kk] = (0, fk.useReducer)((kk => kk + 1), 0);
          return kk
        })();
        (0, fk.useEffect)((() => {
          if (!kk) return;
          const Ck = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Sk of Ck) kk.addEventListener(Sk, ek);
          document.addEventListener("selectionchange", ek);
          const Xk = new MutationObserver(ek);
          return Xk.observe(kk, {
            attributeFilter: ["placeholder"]
          }), () => {
            Xk.disconnect();
            for (const Xk of Ck) kk.removeEventListener(Xk, ek);
            document.removeEventListener("selectionchange", ek)
          }
        }), [kk, ek])
      },
      yo = kk => {
        kk.preventDefault()
      },
      Uo = kk => {
        "mouse" !== kk.pointerType && kk.preventDefault()
      },
      Ro = () => {
        var kk;
        const {
          t: ek
        } = (0, Sk.D)(), Ck = (() => {
          const [kk, ek] = (0, fk.useState)(uo.getState());
          return (0, fk.useEffect)((() => uo.subscribe((() => {
            ek(uo.getState())
          }))), []), kk
        })(), Xk = (0, Kk.z)(), Tk = (0, fk.useRef)(null);
        (0, uk.p)(), (0, Kk.C)(), (0, fk.useEffect)((() => {
          const kk = uo.install(),
            ek = null;
          return () => {
            kk(), null === ek || void 0 === ek || ek()
          }
        }), []);
        const wk = (0, Ko.s)(),
          ik = Ck.visible && "chat" === Ck.kind ? Ck.target : null;
        Ao(ik);
        const Gk = null !== (kk = null === ik || void 0 === ik ? void 0 : ik.value) && void 0 !== kk ? kk : "",
          Vk = (0, FS.d)(Gk, Gk.startsWith("/") ? (0, Qo.f)() : [], FS.f.length),
          dk = Gk.startsWith("/"),
          Qk = dk ? FS.f.map(((kk, ek) => {
            var Ck;
            return null !== (Ck = Vk[ek]) && void 0 !== Ck ? Ck : ""
          })) : wk;
        if ((0, fk.useEffect)((() => {
            uo.editor.setPhraseRow(Qk, dk)
          })), (0, fk.useEffect)((() => {
            const kk = Tk.current;
            if (kk) return kk.addEventListener("touchstart", yo, {
              passive: !1
            }), () => {
              kk.removeEventListener("touchstart", yo)
            }
          }), [Ck.visible]), !Ck.visible) return null;
        const Jk = Co(Ck),
          Pk = WS(Jk),
          xk = kk => "char" === kk.type ? NS(kk.char, Ck.page, Ck.shift) : "phrase" === kk.type ? Qk[kk.phraseIndex] : (kk => {
            switch (kk) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Ck.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return xo[sS(Ck.page, Ck.accentsFirst)[kk]];
              case "space":
                return ek("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return ek("chat" === Ck.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(kk.command),
          ck = kk => {
            uo.editor.pressKey(kk)
          };
        return (0, qk.jsxs)(Jo.e, {
          level: 3,
          ref: Tk,
          className: ak()(pC.n, "top" === Ck.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Ck.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Jk.length,
            "--pad-keyboard-height": `${Ck.maxHeightPx}px`
          },
          onPointerDown: Uo,
          onMouseDown: yo,
          children: [(0, qk.jsx)(po, {
            target: Ck.target,
            label: Ck.kind ? ek(co[Ck.kind]) : Ck.target.placeholder || ek("controller:keyboardTargetText")
          }), (0, qk.jsx)("div", {
            className: "PadKeyboardRows",
            children: Jk.map(((kk, ek) => (0, qk.jsx)("div", {
              className: ak()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === kk[0].type
              }),
              children: kk.map(((kk, Sk) => {
                const Tk = Xk && Ck.focus.row === ek && Ck.focus.col === Sk,
                  wk = "command" === kk.type ? Po.get(kk.command) : void 0;
                return (0, qk.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: kk.width / Pk * 100 + "%"
                  },
                  children: (0, qk.jsxs)(Jo.e, {
                    level: 2,
                    className: ak()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Tk,
                      PadKeyboardKeyCommand: "command" === kk.type,
                      PadKeyboardKeyPhrase: "phrase" === kk.type,
                      PadKeyboardKeyActive: "command" === kk.type && "shift" === kk.command && "off" !== Ck.shift,
                      PadKeyboardKeySubmit: "command" === kk.type && "submit" === kk.command
                    }),
                    role: "button",
                    "data-click-sound": "off",
                    onClick: () => {
                      ck({
                        row: ek,
                        col: Sk
                      })
                    },
                    onTouchEnd: kk => {
                      var Ck, Xk;
                      kk.preventDefault(), Ck = kk.changedTouches[0], Xk = kk.currentTarget.getBoundingClientRect(), Ck && Ck.clientX >= Xk.left && Ck.clientX <= Xk.right && Ck.clientY >= Xk.top && Ck.clientY <= Xk.bottom && ck({
                        row: ek,
                        col: Sk
                      })
                    },
                    children: [(0, qk.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: xk(kk)
                    }), Xk && wk && (0, qk.jsx)(dS, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Yk.g)(wk)
                    })]
                  })
                }, Sk)
              }))
            }, ek)))
          })]
        })
      },
      po = kk => {
        let {
          target: ek,
          label: Ck
        } = kk;
        Ao(ek);
        const Xk = (0, fk.useRef)(null),
          Sk = (0, fk.useRef)(null),
          Tk = ek instanceof HTMLTextAreaElement;
        (0, fk.useLayoutEffect)((() => {
          const kk = Xk.current,
            ek = Sk.current;
          Tk ? kk.scrollTop = ek.offsetTop - kk.clientHeight / 2 : kk.scrollLeft = ek.offsetLeft - kk.clientWidth / 2
        }));
        const {
          value: wk,
          start: ik,
          end: Gk
        } = (0, Dk.l)(ek), Vk = "password" === ek.type ? "\u2022".repeat(wk.length) : wk;
        return (0, qk.jsxs)(Jo.e, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, qk.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Ck
          }), (0, qk.jsxs)("div", {
            ref: Xk,
            className: ak()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Tk
            }),
            children: [(0, qk.jsx)("span", {
              children: Vk.slice(0, ik)
            }), (0, qk.jsx)("span", {
              ref: Sk,
              className: "PadKeyboardCaret"
            }), ik !== Gk && (0, qk.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Vk.slice(ik, Gk)
            }), (0, qk.jsx)("span", {
              children: Vk.slice(Gk)
            }), 0 === Vk.length && ek.placeholder && ek.placeholder !== Ck && (0, qk.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: ek.placeholder
            })]
          })]
        })
      };
    var no = Ck(1935),
      fo = Ck(7076);
    const Zo = function() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        return ek.map(Yk.g)
      },
      ao = (kk, ek) => {
        const Ck = IC(kk);
        return Ck ? [{
          glyphs: [Ck],
          labelKey: ek
        }] : []
      },
      qo = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      bo = "--pad-hint-bar-clearance",
      ro = "[data-pad-hint-bar-avoid]",
      Mo = kk => {
        const ek = [];
        for (const Ck of kk)(0, tk.r)(Ck) && ek.push(Ck.getBoundingClientRect());
        return ek
      },
      jo = kk => {
        if (!kk) return null;
        const ek = (0, eX.f)(),
          Ck = ek ? Mo(((kk, ek) => {
            const Ck = kk.closest(ro);
            return Ck ? [Ck] : ("popup" === ek ? document : kk).querySelectorAll(ro)
          })(ek.root, ek.layer.kind)) : [],
          Xk = !ek || ek.root.hasAttribute("data-pad-shows-hud");
        if (((0, fo.e)(null === ek || void 0 === ek ? void 0 : ek.layer.kind, (0, fo.i)()) || Xk) && Ck.push(...Mo(document.querySelectorAll(qo.join(",")))), 0 === Ck.length) return null;
        const {
          width: Sk,
          height: Tk
        } = kk.getBoundingClientRect(), wk = window.innerHeight - 8, ik = (0, fo.l)(wk, {
          width: Sk,
          height: Tk
        }, window.innerWidth / 2, Ck, 8);
        return ik === wk ? null : Math.round(window.innerHeight - ik)
      },
      Lo = kk => {
        const ek = document.documentElement.style,
          Ck = kk ? `${Math.round(window.innerHeight-kk.getBoundingClientRect().top)}px` : "";
        ek.getPropertyValue(bo) !== Ck && (Ck ? ek.setProperty(bo, Ck) : ek.removeProperty(bo))
      },
      zo = () => {
        const {
          t: kk
        } = (0, Sk.D)(), {
          hideButtonHints: ek
        } = (0, uk.p)(), Ck = (0, Kk.z)(), [Xk, Tk] = (0, fk.useState)(!1), [wk, Vk] = (0, fk.useState)([]), [Jk, Pk] = (0, fk.useState)(null), xk = (0, fk.useRef)(null), ck = (0, fk.useRef)(null);
        (0, TS.h)(To.b, (kk => {
          Tk(kk)
        })), (0, TS.h)(fo.j, (() => {
          var kk;
          null === (kk = ck.current) || void 0 === kk || kk.call(ck)
        }));
        const Ak = Ck && !ek && !Xk;
        return (0, fk.useEffect)((() => {
          if (!Ak) return;
          let kk = null;
          const ek = () => {
            const ek = (() => {
                var kk;
                const ek = dk.d.getActiveConsumerName(),
                  Ck = (0, fo.d)();
                if (Ck) {
                  const kk = (0, Yk.g)(Ck),
                    ek = "emoteWheel" === Ck && "wheel" === (0, uk.j)().emoteButton || !(0, Qk.H)(dk.d.getLastFrame().values, kk) ? {
                      glyphs: Zo("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [kk],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Yk.x)(kk)],
                    labelKey: "controller:wheelChoose"
                  }, ek, {
                    glyphs: Zo("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Xk = (0, eX.f)();
                if (!Xk || "focus" !== ek && "cursor" !== ek) return (0, fo.c)(Yk.g);
                const Sk = [],
                  Tk = {
                    glyphs: Zo("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  wk = (0, Lk.w)(Xk.root),
                  ik = wk ? !(0, tk.t)(wk) : Boolean(Xk.layer.close),
                  Vk = !wk && Xk.layer.closeLabelKey ? Xk.layer.closeLabelKey : Tk.labelKey,
                  Kk = ik ? [{
                    ...Tk,
                    labelKey: Vk
                  }] : [],
                  Jk = ZC(Xk.layer.kind) ? [{
                    glyphs: Zo("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === ek) return Sk.push({
                  glyphs: Zo("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Sk.push({
                  glyphs: Zo("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Sk.push(...Kk), Sk.push(...Jk), Sk.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), QX() && Sk.push({
                  glyphs: Zo("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Sk;
                const Pk = IX.getFocused();
                Pk && (0, AX.c)(Pk) ? Sk.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Pk && (0, Lk.H)(Pk) ? Sk.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : null !== Pk && void 0 !== Pk && Pk.matches("[data-pad-no-action]") || Sk.push({
                  glyphs: Zo("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const xk = Pk ? null === (kk = VC(Pk)) || void 0 === kk ? void 0 : kk.dataset.padSecondary : void 0;
                xk && Sk.push({
                  glyphs: Zo("menuSecondary"),
                  labelKey: xk
                }), Sk.push(...null !== Pk && void 0 !== Pk && Pk.closest("[data-pad-friends-column]") ? [Tk] : Kk), Sk.push(...Jk);
                const ck = "home" === Xk.layer.kind;
                if (vC(Xk.root) || !MC(Xk.root) && !mC(Xk) ? ck && Sk.push({
                    glyphs: Zo("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : Sk.push({
                    glyphs: Zo("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), ck && (Sk.push(...ao("inventory", "controller:menusFriends")), xk || Sk.push({
                    glyphs: Zo("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), Sk.push(...ao("pause", "general:menu")), Sk.push(...ao("leaderboard", "controller:menusNotifications"))), "inGame" === Gk.b.get("gameState") && "popup" !== Xk.layer.kind && (0, eC.u)()) {
                  const kk = (0, XC.o)(CC.g.stack()) && HC();
                  Sk.push(...ao("leaderboard", kk ? "controller:menusLobby" : "controller:menusClose"))
                }
                return Sk.push({
                  glyphs: Zo("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Sk
              })(),
              Ck = jo(xk.current),
              Xk = ((kk, ek) => `${kk.map((kk=>`${kk.glyphs.join("+")}:${kk.labelKey}`)).join("|")}@${ek}`)(ek, Ck);
            Xk !== kk && (kk = Xk, (0, ik.unstable_batchedUpdates)((() => {
              Vk(ek), Pk(Ck)
            }))), Lo(xk.current)
          };
          ek(), ck.current = ek;
          const Ck = requestAnimationFrame(ek),
            Xk = setInterval(ek, 150);
          return () => {
            ck.current = null, cancelAnimationFrame(Ck), clearInterval(Xk), Lo(null)
          }
        }), [Ak]), (0, fk.useLayoutEffect)((() => {
          if (!Ak) return;
          if (0 === wk.length) return void Lo(null);
          const kk = jo(xk.current);
          kk === Jk ? Lo(xk.current) : Pk(kk)
        }), [Ak, wk, Jk]), Ak && 0 !== wk.length ? (0, qk.jsx)("div", {
          ref: xk,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Jk ? void 0 : {
            bottom: Jk
          },
          "aria-hidden": !0,
          children: wk.map((ek => (0, qk.jsxs)("div", {
            className: "PadButtonHint",
            children: [ek.glyphs.map((kk => (0, qk.jsx)(dS, {
              glyph: kk,
              className: "PadButtonHintGlyph"
            }, kk))), (0, qk.jsx)("span", {
              children: kk(ek.labelKey)
            })]
          }, ek.labelKey)))
        }) : null
      };
    var ho = Ck(7623);
    const Do = [tk.c, "label", "[data-pad-slider]"].join(","),
      Eo = "data-pad-cursor-probe",
      so = kk => {
        var ek;
        const Ck = (kk => {
          const ek = [];
          for (let Xk = kk; Xk && Xk !== document.body && Xk !== document.documentElement && (ek.push(Xk), !(ek.length > 8)); Xk = Xk.parentElement);
          const Ck = document.documentElement.classList.contains(Kk.t) ? ek[ek.length - 1] : void 0;
          null === Ck || void 0 === Ck || Ck.setAttribute(Eo, "");
          try {
            return ek.map((kk => ({
              element: kk,
              cursor: getComputedStyle(kk).cursor
            })))
          } finally {
            null === Ck || void 0 === Ck || Ck.removeAttribute(Eo)
          }
        })(kk);
        if ("pointer" !== (null === (ek = Ck[0]) || void 0 === ek ? void 0 : ek.cursor)) return null;
        let Xk = 0;
        for (; Xk + 1 < Ck.length && "pointer" === Ck[Xk + 1].cursor;) Xk++;
        return Ck[Xk].element
      },
      Io = (kk, ek, Ck, Xk) => {
        const Sk = Xk.root.contains(kk) ? Xk.root : null;
        for (let Tk = kk; Tk && Tk !== document.body && Tk !== document.documentElement; Tk = Tk.parentElement) {
          if (Tk instanceof HTMLElement && (0, nk.o)(Tk, ek) && (0, nk.c)(Tk, ek, Ck)) return Tk;
          if (Tk === Sk) break
        }
        return "home" === Xk.layer.kind || "gamePage" === Xk.layer.kind ? ((kk, ek) => {
          const Ck = document.scrollingElement;
          return Ck instanceof HTMLElement && ![document.documentElement, document.body].some((ek => {
            const Ck = getComputedStyle(ek),
              Xk = "y" === kk ? Ck.overflowY : Ck.overflowX;
            return "hidden" === Xk || "clip" === Xk
          })) && (0, nk.c)(Ck, kk, ek) ? Ck : null
        })(ek, Ck) : null
      };
    const to = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Jk.d)(Qk.u), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const kk = dk.d.register({
              name: "cursor",
              isActive: () => "cursor" === JX(),
              onFrame: kk => {
                this.onFrame(kk)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: kk => (0, dk.g)(kk) || kk === (0, Yk.g)("menuConfirm") && (0, Lk.L)((0, Kk.e)())
            }),
            ek = (0, eX.g)((kk => {
              const ek = kk.getRoot();
              ek && this.layerPoints.delete(ek), ek === this.layerRoot && (this.layerRoot = null)
            })),
            Ck = Vk.k.subscribe("appManagerUpdated|activeInputDevice", (kk => {
              "gamepad" !== kk && this.active && !this.hidden && this.hide()
            }));
          return () => {
            kk(), ek(), Vk.k.unsubscribe(Ck), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Kk.k)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Xd()
        }
        activate(kk) {
          this.active = !0, this.hidden = !1;
          const ek = dX();
          !ek || ek.root && ek.root !== kk.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(kk), this.jumpTo(ek.point))
        }
        jumpTo(kk) {
          this.state = {
            x: kk.x,
            y: kk.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Xd())
        }
        onFrame(kk) {
          const ek = (0, eX.f)();
          if (!ek) return;
          if (this.active || this.activate(ek), this.followPage(ek)) return;
          this.followLayer(ek);
          const Ck = kk.wokeDevice ? (0, Kk.e)() : null;
          if (Ck && this.jumpTo(Ck), !(0, Kk.k)()) return void this.hide();
          const Xk = (0, Yk.g)("menuToggleCursor");
          if (kk.wasPressed(Xk)) return dk.d.consumeButton(Xk), void YX(this.getHandoff(null));
          if (this.handBackToFocus(kk)) return;
          const Sk = (0, Yk.g)("menuConfirm"),
            Tk = (0, Yk.g)("menuSecondary");
          if (kk.wasPressed((0, Yk.g)("menuBack"))) return (0, Lk.k)(ek.root) || (0, Lk.f)(ek.root) || (0, eX.e)(), void this.Xd();
          if (NC(null, kk, ek)) return kk.wasReleased(Sk) && this.press && (this.updateHit(!1), this.updateConfirm(kk, Sk)), void this.Xd();
          if (document.pointerLockElement) return void this.hide();
          const wk = PX() ? {
              x: 0,
              y: 0
            } : (kk => {
              const ek = (kk, ek) => (kk ? 1 : 0) - (ek ? 1 : 0);
              return {
                x: ek(kk.isHeld("Right"), kk.isHeld("Left")),
                y: ek(kk.isHeld("Down"), kk.isHeld("Up"))
              }
            })(kk),
            ik = (0, uk.j)().moveDeadzone,
            Gk = ((kk, ek) => {
              const Ck = (0, Qk.h)(kk, yk(ek));
              return Math.hypot(Ck.x, Ck.y)
            })(kk.leftStick, ik) > 0 || 0 !== wk.x || 0 !== wk.y;
          if (this.hidden) {
            const ek = kk.wasPressed(Sk),
              Ck = kk.wasPressed(Tk);
            if (!Gk && !lk(kk.rightStick) && !ek && !Ck && !kk.wokeDevice) return void this.Xd();
            if (this.hidden = !1, this.updateHit(!1), ek || Ck) return ek && (this.press = {
              kind: "ignored"
            }, kk.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Xd()
          }
          this.movePendingPageStart(Gk);
          const Vk = this.getPoint();
          this.state = Rk(this.state, {
            stick: kk.leftStick,
            moveDeadzone: ik,
            dpad: wk,
            dtMs: kk.dtMs,
            cursorSpeedPercent: (0, uk.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Jk = this.state.x !== Vk.x || this.state.y !== Vk.y,
            Pk = [Sk, Tk].some((ek => kk.wasPressed(ek) || kk.wasReleased(ek)));
          (Jk || Pk || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Jk), this.updateConfirm(kk, Sk), this.updateSecondary(kk, Tk), this.updateScroll(kk, ek), this.Xd()
        }
        followPage(kk) {
          const ek = "home" === kk.layer.kind || "gamePage" === kk.layer.kind,
            Ck = this.page;
          if (this.page = ek ? {
              key: (0, eX.j)(kk.layer),
              root: kk.root
            } : null, !this.page || !Ck || Ck.root !== kk.root || Ck.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(kk), "hybrid" === VX()) return wX = null, oX = null, iX.lock(), !0;
          const {
            key: Xk
          } = this.page;
          return this.pendingPageStart = {
            root: kk.root,
            key: Xk,
            returning: IX.notePageEnteredByCursor(Xk),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(kk) {
          const ek = this.pendingPageStart;
          if (!ek) return;
          if (kk || ek.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Ck = ek.returning ? IX.recallStop(ek.root, ek.key) : null;
          if (!Ck && ek.returning && performance.now() - ek.enteredAtMs < 1e3) return;
          const Xk = null !== Ck && void 0 !== Ck ? Ck : IX.pickInitial(ek.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: ek.enteredAtMs
          });
          Xk && (this.pendingPageStart = null, this.jumpTo((0, Lk.z)(Xk)))
        }
        setLayer(kk) {
          this.layerRoot = kk.root, this.layerOrder = kk.order
        }
        followLayer(kk) {
          var ek;
          if (kk.root === this.layerRoot) return;
          null !== (ek = this.layerRoot) && void 0 !== ek && ek.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Ck = this.layerPoints.get(kk.root),
            Xk = Ck && kk.order <= this.layerOrder ? Ck : IX.getLayerStartPoint(kk.root);
          this.setLayer(kk), this.jumpTo(Xk)
        }
        getHandoff(kk) {
          var ek;
          return {
            point: this.getPoint(),
            element: null !== (ek = this.interactive) && void 0 !== ek ? ek : this.findDraggedSliderNearby(),
            direction: kk
          }
        }
        findDraggedSliderNearby() {
          const kk = this.draggedSlider;
          if (null === kk || void 0 === kk || !kk.isConnected) return null;
          const ek = kk.getBoundingClientRect(),
            {
              y: Ck
            } = this.getPoint();
          return Ck >= ek.top - 40 && Ck <= ek.bottom + 40 ? kk : null
        }
        handBackToFocus(kk) {
          if (!PX()) return !1;
          const ek = Qk.B.find((ek => kk.wasPressed(ek)));
          return !!ek && (Ck = this.getHandoff(ek), wX = XX(Ck), oX = null, iX.lock(), dk.d.handOffHeldInput(), !0);
          var Ck
        }
        getAssistContext() {
          const kk = this.interactive;
          if (null === kk || void 0 === kk || !kk.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const ek = kk.getBoundingClientRect();
          if (ek.width > .4 * window.innerWidth || ek.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Ck = (0, uk.j)().cursorMagnetism && !(0, ho.f)(kk) && !kk.closest("[data-pad-slider]"),
            Xk = this.magnet && this.magnet !== kk && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : ek;
          return {
            overInteractive: !0,
            magnetTarget: Ck ? {
              x: Xk.left + Xk.width / 2,
              y: Xk.top + Xk.height / 2
            } : null
          }
        }
        updateHit(kk) {
          this.lastHitTestMs = performance.now();
          const ek = this.getPoint(),
            Ck = document.elementFromPoint(ek.x, ek.y),
            Xk = Ck && !(0, xk.p)(Ck) && (kk => {
              var ek;
              const Ck = (0, eX.f)();
              return !(Ck && !Ck.root.contains(kk) && !kk.closest(".tooltip-container")) || !(null !== (ek = document.getElementById("root")) && void 0 !== ek && ek.contains(kk))
            })(Ck) ? Ck : null;
          if (Xk !== this.hit) return (0, Lk.o)(this.hit, Xk, ek), this.hit = Xk, void this.setInteractive(Xk ? (kk => {
            const ek = kk.closest(Do);
            if (ek) {
              var Ck, Xk;
              const kk = null !== (Ck = null === (Xk = ek.parentElement) || void 0 === Xk ? void 0 : Xk.closest("[data-pad-focusable]")) && void 0 !== Ck ? Ck : ek;
              return (0, tk.t)(kk) ? {
                element: null,
                magnet: null
              } : {
                element: kk,
                magnet: ek
              }
            }
            const Sk = so(kk);
            return {
              element: Sk,
              magnet: Sk
            }
          })(Xk) : {
            element: null,
            magnet: null
          });
          kk && Xk && (0, Lk.o)(Xk, Xk, ek)
        }
        setInteractive(kk) {
          let {
            element: ek,
            magnet: Ck
          } = kk;
          this.interactive = ek, this.magnet = Ck
        }
        clearHover() {
          this.hit && (0, Lk.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const kk = this.hit;
          if (!kk || (0, Lk.H)(kk)) return {
            kind: "ignored"
          };
          const ek = (0, AX.c)(kk),
            Ck = kk.closest("[data-pad-slider]");
          return ek && Ck ? {
            kind: "slider",
            slider: Ck,
            adjuster: ek
          } : ((0, Lk.r)(kk, this.getPoint()), {
            kind: "pointer",
            target: kk
          })
        }
        applySliderFraction(kk) {
          var ek;
          const Ck = kk.slider.getBoundingClientRect(),
            Xk = Ck.height > Ck.width,
            Sk = null === (ek = kk.slider.querySelector("[data-pad-slider-handle]")) || void 0 === ek ? void 0 : ek.getBoundingClientRect(),
            Tk = Sk ? Xk ? Sk.height : Sk.width : 0,
            wk = (Xk ? Ck.height : Ck.width) - Tk;
          if (wk <= 0) return;
          const ik = Xk ? Ck.bottom - Tk / 2 - this.state.y : this.state.x - Ck.left - Tk / 2;
          kk.adjuster.setFraction(Math.max(0, Math.min(1, ik / wk)))
        }
        updateConfirm(kk, ek) {
          kk.wasPressed(ek) && (this.press = kk.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Ck = this.press;
          if (!Ck) return;
          if (kk.isHeld(ek)) return "slider" === Ck.kind && this.applySliderFraction(Ck), void this.updateRepeat();
          this.press = null;
          const Xk = this.repeated;
          if (this.endRepeat(), !kk.wasReleased(ek)) return void this.endPressWithoutClick(Ck);
          const Sk = this.getPoint(),
            Tk = this.hit;
          if ("slider" === Ck.kind && Ck.adjuster.endDrag(), "pointer" === Ck.kind) {
            const kk = null !== Tk && void 0 !== Tk ? Tk : Ck.target.isConnected ? Ck.target : null;
            kk && (0, Lk.u)(kk, Sk);
            const ek = Tk && Ck.target.isConnected && !Xk ? ((kk, ek) => {
              for (let Ck = kk; Ck; Ck = Ck.parentElement)
                if (Ck.contains(ek)) return Ck;
              return null
            })(Ck.target, Tk) : null;
            ek && (IX.noteCursorActivation(ek), (0, xk.e)(ek, new MouseEvent("click", (0, Lk.X)(Sk, 0, 0))), (0, Lk.g)(ek), (0, Lk.T)(ek) && (0, Lk.P)(ek))
          }
        }
        beginRepeat() {
          var kk, ek, Ck;
          const Xk = null !== (kk = null === (ek = this.hit) || void 0 === ek ? void 0 : ek.closest("[data-pad-repeat]")) && void 0 !== kk ? kk : null;
          this.repeatStop = Xk, this.repeatKey = null !== (Ck = null === Xk || void 0 === Xk ? void 0 : Xk.getAttribute("data-pad-repeat")) && void 0 !== Ck ? Ck : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const kk = this.repeatStop;
          if (!kk) return;
          const ek = this.hit;
          kk.isConnected && !(0, tk.t)(kk) && kk.getAttribute("data-pad-repeat") === this.repeatKey && ek && kk.contains(ek) ? kk.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, IX.noteCursorActivation(kk), (0, Fe.g)((() => {
            (0, xk.e)(kk, new MouseEvent("click", (0, Lk.X)(this.getPoint(), 0, 0)))
          }))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(kk) {
          "slider" === kk.kind && kk.adjuster.endDrag(), "pointer" === kk.kind && kk.target.isConnected && (0, Lk.u)(kk.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(kk, ek) {
          kk.wasPressed(ek) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !kk.isHeld(ek) && (this.secondaryArmed = !1, kk.wasReleased(ek) && this.hit && (0, Lk.l)(this.hit, this.getPoint(), 2))
        }
        updateScroll(kk, ek) {
          const Ck = pk(kk.rightStick, kk.dtMs);
          if (0 === Ck.x && 0 === Ck.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Ck.x,
            y: this.scrollRemainder.y + Ck.y
          };
          const Xk = Math.trunc(this.scrollRemainder.x),
            Sk = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Xk,
            y: this.scrollRemainder.y - Sk
          };
          const Tk = this.hit;
          if (!Tk) return;
          let wk = !1;
          if (0 !== Sk) {
            const kk = Io(Tk, "y", Sk > 0 ? 1 : -1, ek);
            kk && (kk.scrollBy({
              top: Sk,
              behavior: "instant"
            }), wk = !0)
          }
          if (0 !== Xk) {
            const kk = Io(Tk, "x", Xk > 0 ? 1 : -1, ek);
            kk && (kk.scrollBy({
              left: Xk,
              behavior: "instant"
            }), wk = !0)
          }
          wk && (this.lastHitTestMs = -1 / 0)
        }
        Xd() {
          hk.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Wo = () => {
        const kk = (0, fk.useMemo)((() => new Mk), []),
          ek = (0, Kk.z)();
        return (0, fk.useEffect)((() => {
          if (!ek) return;
          let Ck = 0,
            Xk = {
              of: null,
              atMs: 0,
              list: []
            };
          const Sk = document.getElementsByClassName(xX),
            Tk = kk => {
              for (const ek of [...Sk]) ek !== kk && ek.classList.remove(xX)
            },
            wk = () => {
              var ek;
              Ck = requestAnimationFrame(wk);
              const Sk = (() => {
                const kk = IX.getFocused();
                if (IX.isActive() && null !== kk && void 0 !== kk && kk.isConnected) return kk;
                const ek = to.getHighlighted();
                return null !== ek && void 0 !== ek && ek.isConnected ? ek : null
              })();
              Tk(Sk), Sk && !Sk.classList.contains(xX) && Sk.classList.add(xX);
              const ik = null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.closest("[data-pad-reticle-box]")) && void 0 !== ek ? ek : Sk;
              kk.show(ik ? ((kk, ek) => {
                let Ck = kk.left,
                  Xk = kk.top,
                  Sk = kk.right,
                  Tk = kk.bottom;
                for (const wk of ek) {
                  if (!wk) continue;
                  const kk = (0, nk.m)(wk);
                  Ck = Math.max(Ck, kk.left), Xk = Math.max(Xk, kk.top), Sk = Math.min(Sk, kk.right), Tk = Math.min(Tk, kk.bottom)
                }
                return Sk <= Ck || Tk <= Xk ? null : {
                  left: Ck,
                  top: Xk,
                  width: Sk - Ck,
                  height: Tk - Xk
                }
              })(ik.getBoundingClientRect(), (kk => {
                const ek = performance.now();
                return (Xk.of !== kk || ek - Xk.atMs > 500) && (Xk = {
                  of: kk,
                  atMs: ek,
                  list: [(0, nk.i)(kk, "y"), (0, nk.i)(kk, "x")]
                }), Xk.list
              })(ik)) : null)
            };
          return Ck = requestAnimationFrame(wk), () => {
            cancelAnimationFrame(Ck), Tk(null), kk.hide()
          }
        }), [ek, kk]), (0, qk.jsx)(jk, {
          placer: kk,
          className: "PadFocusRing"
        })
      },
      Ho = (kk, ek) => {
        kk.style.transform = `translate3d(${ek.x}px, ${ek.y}px, 0)`, kk.classList.toggle("Visible", ek.visible), kk.classList.toggle("Pressed", ek.pressed)
      },
      vo = () => {
        const kk = (0, fk.useRef)(null);
        return (0, fk.useEffect)((() => {
          const ek = hk.subscribe((ek => {
            kk.current && Ho(kk.current, ek)
          }));
          return kk.current && Ho(kk.current, hk.get()), ek
        }), []), (0, qk.jsx)("div", {
          ref: kk,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, qk.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      mo = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Oo = "PadOverThirdParty",
      go = new Set(mo.map((kk => kk.id))),
      No = () => {
        const kk = mo.map((kk => {
            let {
              id: ek,
              find: Ck,
              startSelectors: Xk
            } = kk;
            return (0, eX.i)({
              id: ek,
              kind: "popup",
              getRoot: () => {
                const kk = Ck(),
                  ek = kk ? ((kk, ek) => {
                    var Ck;
                    for (const Xk of ek) {
                      const ek = kk.querySelector(Xk);
                      if (ek) return ek
                    }
                    return null !== (Ck = [...kk.querySelectorAll("button")].find((kk => !kk.matches(".fc-cta-consent")))) && void 0 !== Ck ? Ck : null
                  })(kk, Xk) : null;
                if (kk && ek && !ek.hasAttribute("data-pad-default-focus")) {
                  for (const ek of kk.querySelectorAll("[data-pad-default-focus]")) ek.removeAttribute("data-pad-default-focus");
                  for (const ek of kk.querySelectorAll("[data-pad-hint-bar-avoid]")) ek.removeAttribute("data-pad-hint-bar-avoid");
                  ek.setAttribute("data-pad-default-focus", ""), ((kk, ek) => {
                    let Ck = kk;
                    for (let Xk = kk.parentElement; Xk && ek.contains(Xk) && !(Xk.getBoundingClientRect().height >= window.innerHeight / 2); Xk = Xk.parentElement) Ck = Xk;
                    return Ck
                  })(ek, kk).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return kk
              },
              close: null,
              memoryKey: null
            })
          })),
          ek = document.documentElement,
          Ck = wk.h.onFrame((() => {
            const kk = (0, Kk.k)() ? (0, eX.f)() : null,
              Ck = !!kk && (Xk = kk.layer, go.has(Xk.id));
            var Xk;
            ek.classList.contains(Oo) !== Ck && ek.classList.toggle(Oo, Ck)
          }));
        return () => {
          for (const ek of kk) ek();
          Ck(), ek.classList.remove(Oo)
        }
      };
    var Bo = Ck(2002);
    const Fo = "PadLargePointer",
      kT = () => {
        (0, fk.useEffect)((() => {
          const kk = (0, xk.l)(document.body),
            ek = IX.install(),
            Ck = to.install(),
            Xk = No();
          return () => {
            kk(), ek(), Ck(), Xk()
          }
        }), []);
        const {
          largePointer: kk
        } = (0, uk.p)(), ek = (0, no.y)() && kk;
        return (0, fk.useEffect)((() => {
          if (ek) return document.documentElement.classList.add(Fo), () => {
            document.documentElement.classList.remove(Fo)
          }
        }), [ek]), (0, ik.createPortal)((0, qk.jsxs)(qk.Fragment, {
          children: [(0, qk.jsx)(zo, {}), (0, qk.jsx)(Wo, {}), (0, qk.jsx)(vo, {})]
        }), (0, Bo.d)())
      };
    var eT = Ck(13707),
      CT = Ck(13739),
      XT = Ck(13722);
    Ck(13776);
    const ST = (kk, ek) => {
        const [Ck, Xk] = (0, fk.useState)(!1), [Sk, Tk] = (0, fk.useState)(null), wk = (0, fk.useRef)(null), ik = (0, fk.useCallback)((kk => {
          wk.current = kk, Tk(kk)
        }), []), Gk = (0, fk.useCallback)((() => {
          Xk(!1), ik(null)
        }), [ik]), Yk = (0, fk.useCallback)((() => {
          Xk(!0)
        }), []), dk = (0, fk.useCallback)(((kk, ek) => {
          ik((0, XT.N)(kk, ek, wk.current))
        }), [ik]);
        return (0, fk.useLayoutEffect)((() => (ek(Ck), (0, fo.o)(kk, Ck), Vk.k.Xd(fo.j), () => {
          ek(!1), (0, fo.o)(kk, !1), Vk.k.Xd(fo.j)
        })), [Ck, kk, ek]), (0, TS.h)("appManagerUpdated|activeInputDevice", (kk => {
          "gamepad" !== kk && Gk()
        })), (0, TS.h)("appManagerUpdated|gameState", (kk => {
          "inGame" !== kk && Gk()
        })), (0, TS.h)("appManagerUpdated|menuStack", (() => {
          (0, eC.t)() && Gk()
        })), {
          open: Ck,
          picked: Sk,
          pickedRef: wk,
          show: Yk,
          aim: dk,
          close: Gk
        }
      },
      oT = kk => {
        let {
          className: ek,
          slotCount: Ck,
          picked: Xk,
          slotLabel: Sk,
          renderSlot: Tk,
          centre: wk,
          maskedSlot: ik
        } = kk;
        const Gk = Array.from({
          length: Ck
        }, ((kk, ek) => ek));
        return (0, qk.jsx)("div", {
          className: ak()("EmoteWheelOverlay PadRadialWheel", ek),
          children: (0, qk.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * XT.x + "rem",
              height: 2 * XT.x + "rem"
            },
            children: [(0, qk.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${XT.s} ${XT.s}`,
              children: [Gk.map((kk => (0, qk.jsx)("path", {
                d: (0, XT.B)(kk, Ck, XT.h, XT.k, XT.o),
                className: ak()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: kk === Xk
                }),
                "aria-label": Sk(kk),
                "data-replay-mask-text": (null === ik || void 0 === ik ? void 0 : ik(kk)) || void 0
              }, kk))), (0, qk.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: XT.h,
                cy: XT.h,
                r: XT.o
              }), (0, qk.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: XT.h,
                cy: XT.h,
                r: XT.k
              }), null !== Xk && (0, qk.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, XT.B)(Xk, Ck, XT.h, XT.k, XT.o)
              })]
            }), Gk.map((kk => {
              const ek = (0, XT.I)(kk, Ck);
              return (0, qk.jsx)("div", {
                className: ak()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: kk === Xk
                }),
                style: {
                  left: `calc(50% + ${XT.e*Math.cos(ek)}rem)`,
                  top: `calc(50% + ${XT.e*Math.sin(ek)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === ik || void 0 === ik ? void 0 : ik(kk)) || void 0,
                children: Tk(kk)
              }, kk)
            })), (0, qk.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: wk
            })]
          })
        })
      },
      TT = FS.f.length,
      wT = () => {
        const {
          t: kk
        } = (0, Sk.D)(), ek = ST("chat", fC.o), Ck = (0, Ko.s)(), Xk = (0, Ko.o)(), Tk = kk => void 0 !== Xk[FS.f[kk]];
        return (0, TS.h)(fC.m, (() => {
          ek.open || (0, eT.h)() || (0, CT.q)() || "inGame" !== Gk.b.get("gameState") || (0, eC.t)() || !(0, pC.e)() || ek.show()
        })), (0, TS.h)(fC.f, (kk => {
          ek.open && ek.aim(kk, TT)
        })), (0, TS.h)(fC.k, (() => {
          var kk;
          if (!ek.open) return;
          const Xk = ek.pickedRef.current;
          null !== Xk ? FS.g.claim(performance.now()) && (ek.close(), null === (kk = (0, pC.e)()) || void 0 === kk || kk.sendLine(Ck[Xk])) : ek.close()
        })), (0, TS.h)(fC.j, ek.close), ek.open ? (0, qk.jsx)(oT, {
          className: "QuickChatWheel",
          slotCount: TT,
          picked: ek.picked,
          slotLabel: kk => Ck[kk],
          renderSlot: kk => Ck[kk],
          maskedSlot: Tk,
          centre: null === ek.picked ? kk("controller:quickChatPick") : (0, qk.jsx)("span", {
            "data-replay-mask-text": Tk(ek.picked) || void 0,
            children: Ck[ek.picked]
          })
        }) : null
      },
      iT = () => {
        const {
          t: kk
        } = (0, Sk.D)(), ek = ST("actionButton", CT.t), [Ck, Xk] = (0, fk.useState)([]);
        if ((0, TS.h)(CT.k, (kk => {
            ek.open || (0, eT.h)() || (0, fC.b)() || "inGame" !== Gk.b.get("gameState") || (0, eC.t)() || (Xk(kk), ek.show())
          })), (0, TS.h)(CT.b, (kk => {
            ek.open && ek.aim(kk, Ck.length)
          })), (0, TS.h)(CT.i, (() => {
            if (!ek.open) return;
            const kk = ek.pickedRef.current;
            ek.close(), null !== kk && Vk.k.Xd(CT.m, Ck[kk])
          })), (0, TS.h)(CT.f, ek.close), !ek.open) return null;
        const Tk = null !== ek.picked ? Ck[ek.picked] : null;
        return (0, qk.jsx)(oT, {
          className: "ActionWheel",
          slotCount: Ck.length,
          picked: ek.picked,
          slotLabel: ek => {
            const Xk = Ck[ek];
            return "reload" === Xk.kind ? kk("controller:gameplayReload") : "customButton" === Xk.kind ? Xk.description || Xk.icon : "touchButton" === Xk.kind && "string" === typeof Xk.label ? Xk.label : ""
          },
          renderSlot: kk => (0, qk.jsx)(KS, {
            action: Ck[kk]
          }),
          centre: Tk ? (0, qk.jsx)(KS, {
            action: Tk
          }) : kk("controller:actionWheelPick")
        })
      };
    var GT = Ck(116);
    const VT = () => ((0, fk.useEffect)((() => {
        var kk, ek;
        const Ck = (0, xk.l)(document.getElementById("root")),
          Xk = (0, Kk.f)(),
          Sk = (() => {
            const kk = [Vk.k.subscribe(HX.e, (() => {
                gX("blockBreak")
              })), Vk.k.subscribe("damagedByOtherPlayer", (0, WX.k)((() => {
                gX("damage")
              }))), Vk.k.subscribe("yourAttackHit", (0, WX.k)((kk => {
                let {
                  hitSelf: ek
                } = kk;
                ek || gX("hit")
              })))],
              ek = wk.h.onActivePadChanged((kk => {
                kk && gX("connect")
              }));
            return () => {
              for (const ek of kk) Vk.k.unsubscribe(ek);
              ek()
            }
          })(),
          Tk = (() => {
            const kk = new CS({
              getVisitId: eS.g,
              peekVisitId: eS.u,
              readReportedVisitId: () => {
                const kk = kS.g.getItem(XS);
                return "string" === typeof kk ? kk : null
              },
              writeReportedVisitId: kk => {
                kS.g.setItem(XS, kk)
              },
              isPadActive: Kk.k,
              getPadFamily: () => {
                var kk, ek;
                return null !== (kk = null === (ek = wk.h.getActivePad()) || void 0 === ek ? void 0 : ek.family) && void 0 !== kk ? kk : null
              },
              canReport: BX.isBloxdGa4Ready,
              getInputType: FX.c,
              report: BX.logControllerUsedToGtag
            });
            let ek = 0,
              Ck = null;
            const Xk = Sk => {
                null === Ck && ("notReady" !== kk.check(Sk) || null !== Ck || ek >= 20 || (ek++, Ck = setTimeout((() => {
                  Ck = null, Xk(!1)
                }), 3e3)))
              },
              Sk = Vk.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Xk(!0)
              })),
              Tk = (0, eS.q)((() => {
                ek = 0, Xk(!0)
              }));
            return () => {
              Vk.k.unsubscribe(Sk), Tk(), null !== Ck && clearTimeout(Ck)
            }
          })(),
          ik = wk.h.onFrame(((kk, ek, Ck) => {
            const Xk = (0, Kk.p)(kk, Ck);
            dk.d.dispatch(kk, ek, Xk)
          }));
        let Yk = null !== (kk = null === (ek = wk.h.getActivePad()) || void 0 === ek ? void 0 : ek.family) && void 0 !== kk ? kk : null;
        const Qk = wk.h.onActivePadChanged((kk => {
            var ek, Ck;
            (dk.d.reset(), (0, Kk.u)(), Vk.k.Xd(wk.e, kk), (null !== (ek = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== ek ? ek : null) !== Yk) && (Yk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== Ck ? Ck : null, Vk.k.Xd(uk.b, (0, uk.j)()));
            !kk && (0, Kk.k)() && (0, Kk.v)(Gk.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Jk = () => {
            "visible" !== document.visibilityState && dk.d.clear()
          },
          Pk = () => {
            dk.d.clear()
          };
        document.addEventListener("visibilitychange", Jk), window.addEventListener("blur", Pk), wk.h.start(), (0, NX.j)();
        const ck = null;
        return () => {
          Ck(), Xk(), Sk(), Tk(), ik(), Qk(), document.removeEventListener("visibilitychange", Jk), window.removeEventListener("blur", Pk), wk.h.stop(), null === ck || void 0 === ck || ck()
        }
      }), []), (0, qk.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, qk.jsx)(yS, {}), (0, qk.jsx)(aS, {}), (0, qk.jsx)(qS, {}), (0, qk.jsx)(Ro, {}), (0, qk.jsx)(kT, {}), (0, qk.jsx)(wT, {}), (0, qk.jsx)(iT, {})]
      })),
      YT = () => GT.featureFlags.useControllerSupport ? (0, qk.jsx)(VT, {}) : null;
    var dT = Ck(13053),
      uT = Ck(13780);
    const KT = new Set(NX.h),
      QT = kk => `${uT.h}${(0,uk.m)()}/${kk}`,
      JT = kk => {
        if (!(0, uT.f)(kk)) return null;
        const [ek, Ck] = kk.slice(uT.h.length).split("/");
        return (0, dT.g)(ek) && KT.has(Ck) ? (0, NX.g)(ek, Ck) : null
      };
    var PT = Ck(13786);
    const xT = () => {
        const {
          t: kk
        } = (0, Sk.D)(), ek = (0, Kk.z)(), {
          gameState: Ck,
          isUiHidden: Xk
        } = (0, Gk.r)(["gameState", "isUiHidden"]), {
          hideButtonHints: Tk,
          sneakMode: wk
        } = (0, uk.p)(), [ik, Vk] = (0, fk.useState)(PT.e);
        return (0, TS.h)(AS.s, Vk), ek && !Xk && "inGame" === Ck && ik ? (0, qk.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Tk && (0, qk.jsx)(dS, {
            glyph: (0, Yk.g)("toggle" === wk ? "sneak" : "sneakToggle")
          }), (0, qk.jsx)("span", {
            children: kk("controller:gameplaySneaking")
          })]
        }) : null
      },
      cT = 12,
      AT = kk => {
        let {
          trigger: ek,
          className: Ck,
          children: Xk
        } = kk;
        const Sk = (0, fk.useRef)(null);
        return (0, fk.useEffect)((() => {
          let kk = 0;
          const Ck = (0, nk.i)(ek, "y"),
            Xk = () => {
              kk = requestAnimationFrame(Xk);
              const Tk = Sk.current;
              if (!Tk || null === ek || void 0 === ek || !ek.isConnected) return;
              const {
                left: wk,
                top: ik
              } = function(kk, ek, Ck) {
                let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Tk = kk.left + kk.width / 2,
                  wk = Math.max(cT, Ck.width - cT - ek.width),
                  ik = Math.min(Math.max(Tk - ek.width / 2, cT), wk),
                  Gk = Ck.height - Xk;
                let Vk = 0,
                  Yk = Gk;
                if (Sk) {
                  const kk = Math.max(0, Sk.top),
                    Xk = Math.min(Gk, Sk.bottom);
                  Xk - kk >= Math.max(Ck.height / 2, ek.height + 24) && (Vk = kk, Yk = Xk)
                }
                const dk = kk.top + kk.height / 2 < (Vk + Yk) / 2 ? Yk - cT - ek.height : Vk + cT;
                return {
                  left: ik,
                  top: Math.max(cT, dk)
                }
              }(ek.getBoundingClientRect(), {
                width: Tk.offsetWidth,
                height: Tk.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(bo)) || 0, null !== Ck && void 0 !== Ck && Ck.isConnected ? Ck.getBoundingClientRect() : null);
              Tk.style.transform = `translate3d(${Math.round(wk)}px, ${Math.round(ik)}px, 0)`, Tk.style.visibility = "visible"
            };
          return Xk(), () => {
            cancelAnimationFrame(kk)
          }
        }), [ek]), (0, qk.jsx)("div", {
          ref: Sk,
          className: Ck,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Xk
        })
      };
    var yT = Ck(1917),
      UT = Ck(13795),
      RT = Ck(2007),
      lT = Ck(4801),
      pT = Ck(13799),
      nT = Ck(13805);
    const fT = {
        shop: {
          icon: "cart-shopping",
          labelKey: "controller:menusShop"
        },
        tasks: {
          icon: "bars",
          labelKey: "controller:menusTasks"
        },
        invite: {
          icon: "user-plus",
          labelKey: "controller:menusInvite"
        },
        leave: {
          icon: "arrow-left",
          labelKey: "settingsMenu:exitGame"
        }
      },
      ZT = () => {
        const {
          t: kk
        } = (0, Sk.D)(), ek = (0, Kk.z)(), Ck = (0, UT.c)(), Xk = (0, nS.i)("_tasks"), Tk = (0, nS.i)("_availableLeaderboards");
        if (!ek) return null;
        const wk = (kk => {
          let {
            hasShop: ek,
            hasTasksOrLeaderboards: Ck,
            canInvite: Xk
          } = kk;
          const Sk = [];
          return ek && Sk.push("shop"), Ck && Sk.push("tasks"), Xk && Sk.push("invite"), Sk.push("leave"), Sk
        })({
          hasShop: Ck,
          hasTasksOrLeaderboards: !(!Xk && !Tk),
          canInvite: (0, lT.e)()
        });
        return (0, qk.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: wk.map((ek => {
            const {
              icon: Ck,
              labelKey: Xk
            } = fT[ek], Sk = "leave" === ek ? RT.S : RT.d;
            return (0, qk.jsx)(Sk, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (kk => {
                  switch (kk) {
                    case "shop":
                      return Vk.k.Xd(nT.i), void CC.g.openPage(kC.q.SHOP);
                    case "tasks":
                      return void CC.g.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, lT.k)();
                    case "leave":
                      (0, pT.e)()
                  }
                })(ek)
              },
              children: (0, qk.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, qk.jsx)(yT.c, {
                  name: Ck
                }), (0, qk.jsx)("span", {
                  children: kk(Xk)
                })]
              })
            }, ek)
          }))
        })
      };
    var aT = Ck(2728);
    const qT = Qk.z,
      bT = ["forward", "backward", "left", "right", "sprint"],
      rT = kk => kk.ctrlKey || kk.altKey || "Alt" === kk.key || "ArrowUp" === kk.key || "ArrowDown" === kk.key || "Tab" === kk.code || "/" === kk.key || "Slash" === kk.code;
    class MT {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Qk.T).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(kk) {
        this.armed = kk
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || ek ? !kk.repeat && this.swallowedKeys.delete(kk.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(kk.code),
          continues: !1
        } : "Escape" === kk.key || kk.repeat && !this.swallowedKeys.has(kk.code) ? {
          swallow: !1,
          continues: !1
        } : Ck ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(kk.code), {
          swallow: !0,
          continues: (0, Kk.h)(kk)
        })
      }
      onKeyUp(kk) {
        return this.swallowedKeys.delete(kk.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Sk = (0, Qk.q)(kk.values, this.previousHeld),
          Tk = null === Ck ? -1 : (0, Qk.l)(Ck),
          wk = Tk >= 0 && Sk[Tk] && !this.previousHeld[Tk],
          ik = Sk.some(((kk, ek) => kk && !this.previousHeld[ek] && ek !== Tk)),
          Gk = Math.hypot(kk.leftStick.x, kk.leftStick.y) >= qT,
          Vk = Math.hypot(kk.rightStick.x, kk.rightStick.y) >= qT,
          Yk = Gk && !this.leftStickWasPressed || Vk && !this.rightStickWasPressed;
        this.previousHeld = Sk, this.leftStickWasPressed = Gk, this.rightStickWasPressed = Vk;
        let dk = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, dk = !0);
        const uk = !ek && wk && !Xk,
          Kk = !uk && this.armed && !ek && (ik || Yk);
        return (uk || Kk) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Kk, dk = !0), {
          continues: Kk,
          back: uk,
          consumeHeld: dk
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const jT = new Set([...aT.j, ...aT.z]),
      LT = kk => ((kk, ek, Ck) => {
        const Xk = Object.keys(ek).filter((Xk => !Ck.has(Xk) && ek[Xk].includes(kk)));
        return Xk.length > 0 && Xk.every((kk => bT.includes(kk)))
      })(kk, aT.t, jT),
      zT = (kk, ek, Ck) => {
        const Xk = new MT,
          Sk = kk => {
            if (!kk.isTrusted) return;
            const {
              swallow: Ck,
              continues: Sk
            } = Xk.onKeyDown(kk, !(0, Kk.F)(kk) || (0, tX.g)() || (0, eC.t)(), LT(kk.code));
            Ck && (kk.stopImmediatePropagation(), rT(kk) && kk.preventDefault()), Sk && ((0, Kk.v)("keyboardMouse"), ek())
          },
          Tk = kk => {
            kk.isTrusted && Xk.onKeyUp(kk) && (kk.stopImmediatePropagation(), rT(kk) && kk.preventDefault())
          },
          ik = () => {
            Xk.forgetKeys()
          };
        window.addEventListener("keydown", Sk, !0), window.addEventListener("keyup", Tk, !0), window.addEventListener("blur", ik);
        const Gk = wk.h.onFrame((kk => {
            const Sk = dk.d.getActiveConsumerName(),
              Tk = Ck(),
              wk = Tk ? (0, Yk.g)("menuBack") : null,
              ik = null !== Sk && "gameplay" !== Sk,
              {
                continues: Gk,
                back: Vk,
                consumeHeld: Qk
              } = Xk.onPadFrame(kk, ik, wk, (0, Kk.n)(kk));
            if (Qk) {
              const kk = (0, uk.j)().swapSticks ? "right" : "left";
              dk.d.consumeAllHeld(Xk.consumeLeavesMoveStick() ? kk : null)
            }
            Vk ? null === Tk || void 0 === Tk || Tk() : Gk && ek()
          })),
          Vk = (0, tX.h)(`pressToContinue:${kk}`, (() => Xk.blocksGameplay()));
        return {
          setArmed: kk => {
            Xk.setArmed(kk)
          },
          dispose: () => {
            window.removeEventListener("keydown", Sk, !0), window.removeEventListener("keyup", Tk, !0), window.removeEventListener("blur", ik), Gk(), Vk()
          }
        }
      };
    var hT = Ck(11241),
      DT = Ck(7078),
      ET = Ck(5887),
      sT = Ck(13055);
    const IT = kk => {
        let {
          text: ek
        } = kk;
        return (0, qk.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: ek
        })
      },
      tT = kk => {
        let {
          label: ek,
          hint: Ck,
          options: Xk,
          value: Tk,
          onChange: wk
        } = kk;
        const {
          t: ik
        } = (0, Sk.D)();
        return (0, qk.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, qk.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, qk.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, qk.jsx)("div", {
                className: "SliderText",
                children: ek
              }), Ck && (0, qk.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Ck
              })]
            }), (0, qk.jsx)(ET.c, {
              options: Xk.map((kk => ({
                label: "label" in kk ? kk.label : ik(kk.labelKey),
                value: kk.value
              }))),
              value: Tk,
              onChange: kk => {
                wk(kk.value)
              }
            })]
          })
        })
      },
      WT = kk => {
        let {
          settingKey: ek,
          label: Ck,
          range: Xk,
          format: Sk
        } = kk;
        const Tk = (0, uk.p)();
        return (0, qk.jsx)(hT.j, {
          name: Ck,
          min: Xk.min,
          max: Xk.max,
          step: Xk.step,
          padStep: Xk.step,
          initValue: Tk[ek],
          format: Sk,
          onChange: kk => {
            (0, uk.o)({
              [ek]: (0, sT.u)(kk, Xk)
            })
          }
        })
      };
    var HT = Ck(13812),
      vT = Ck(13818);
    const mT = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      OT = kk => kk instanceof DOMException && ("SecurityError" === kk.name || "NotAllowedError" === kk.name),
      gT = kk => {
        const [ek] = [...kk.controllers].sort(((kk, ek) => vT.o[kk] - vT.o[ek]));
        return vT.k[ek]
      },
      NT = kk => {
        (0, HT.e)().allowPhoneMotion().catch((ek => {
          kk && OT(ek) ? kk() : console.warn("Could not enable the motion sensor", ek)
        }))
      },
      BT = kk => {
        let {
          status: ek
        } = kk;
        const {
          t: Ck
        } = (0, Sk.D)(), [Xk, Tk] = (0, fk.useState)(null), wk = `${ek.controllers.join(",")}|${ek.phoneMotion}`;
        (0, fk.useEffect)((() => {
          Tk(null)
        }), [wk]);
        const ik = () => {
          (0, HT.e)().connectController().then((kk => {
            Tk(kk > 0 ? "openFailed" : null)
          })).catch((kk => {
            OT(kk) ? Tk("needsClick") : console.warn("Could not connect motion controller", kk)
          }))
        };
        if (ek.hidSupported) {
          let kk = Ck("controller:settingsGyroConnectHint");
          return "needsClick" === Xk ? kk = Ck("controller:settingsGyroConnectNeedsClick") : "openFailed" === Xk ? kk = Ck("controller:settingsGyroOpenFailed") : ek.controllers.length > 0 && (kk = Ck("controller:settingsGyroConnected", {
            name: gT(ek)
          })), (0, qk.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, qk.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, qk.jsx)("div", {
                className: "ControllerSettingsHint",
                children: kk
              }), (0, qk.jsx)(RT.d, {
                onClick: ik,
                children: Ck("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === ek.phoneMotion) return (0, qk.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, qk.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Xk && (0, qk.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Ck("controller:settingsGyroAllowNeedsTap")
            }), (0, qk.jsx)(RT.d, {
              onClick: () => {
                NT((() => {
                  Tk("needsTap")
                }))
              },
              children: Ck("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Gk = "denied" === (Vk = ek.phoneMotion) && (0, GT.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : mT[Vk];
        var Vk;
        return Gk ? (0, qk.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Ck(Gk)
        }) : null
      },
      FT = () => {
        const {
          t: kk
        } = (0, Sk.D)(), ek = (0, uk.p)(), Ck = (0, HT.h)(), Xk = (0, Kk.C)(), Tk = !Ck.hidSupported && Ck.phoneSupported && !Ck.padConnected, wk = (Ck.hidSupported || Ck.phoneSupported) && !Tk, ik = (0, Yk.g)("pause");
        return (0, qk.jsxs)(qk.Fragment, {
          children: [(0, qk.jsx)(IT, {
            text: kk("controller:settingsGyro")
          }), Tk && (0, qk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsGyroPhoneNeedsController")
          }), !wk && !Tk && (0, qk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk(Ck.hidBlocked || Ck.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), wk && (0, qk.jsx)(hT.d, {
            label: kk(Ck.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: ek.gyroAiming,
            onClick: kk => {
              var ek, Ck;
              (0, uk.o)({
                gyroAiming: kk
              });
              const Xk = null === (ek = null === (Ck = navigator.userActivation) || void 0 === Ck ? void 0 : Ck.isActive) || void 0 === ek || ek;
              if (!kk || !Xk) return;
              const Sk = (0, HT.e)(),
                Tk = Sk.getStatus();
              Tk.hidSupported ? Sk.connectControllerIfNoneGranted().catch((kk => {
                console.warn("Motion controller picker unavailable", kk)
              })) : "needsPermission" === Tk.phoneMotion && NT()
            },
            circleInfoText: kk(Ck.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), wk && Ck.hidSupported && (0, qk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsGyroSteamHint")
          }), wk && ek.gyroAiming && (0, qk.jsxs)(qk.Fragment, {
            children: [(0, qk.jsx)(BT, {
              status: Ck
            }), (0, qk.jsx)(WT, {
              settingKey: "gyroSensitivity",
              label: kk("controller:settingsGyroSensitivity"),
              range: sT.L,
              format: sT.G
            }), (0, qk.jsx)(tT, {
              label: kk("controller:settingsGyroActivation"),
              hint: "aiming" === ek.gyroActivation && (0, qk.jsx)(DT.e, {
                text: kk("controller:settingsGyroAimingHint", {
                  button: DT.i
                }),
                glyph: (0, Yk.g)("use")
              }),
              options: sT.K,
              value: ek.gyroActivation,
              onChange: kk => {
                (0, uk.o)({
                  gyroActivation: kk
                })
              }
            }), "button" === ek.gyroActivation && (0, qk.jsx)(tT, {
              label: kk("controller:settingsGyroButton"),
              hint: kk("controller:settingsGyroButtonHint"),
              options: sT.p.filter((kk => kk !== ik || kk === ek.gyroButton)).map((kk => ({
                label: YS(Xk, kk),
                value: kk
              }))),
              value: ek.gyroButton,
              onChange: kk => {
                (0, uk.o)({
                  gyroButton: kk
                })
              }
            })]
          })]
        })
      };
    var kw = Ck(2278);
    const ew = () => {
      const {
        t: kk
      } = (0, Sk.D)(), ek = (0, uk.p)(), Ck = (0, Kk.C)();
      return (0, qk.jsxs)(qk.Fragment, {
        children: [(0, qk.jsx)(IT, {
          text: kk("controller:settingsAccessibility")
        }), (0, qk.jsx)(hT.d, {
          label: kk("controller:settingsSwapConfirmBack"),
          checked: (0, Yk.F)(ek.swapConfirmBack, Ck),
          onClick: kk => {
            (0, uk.o)({
              swapConfirmBack: kk === (0, Yk.F)(null, Ck) ? null : kk
            }), kw.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: kk("controller:settingsSwapConfirmBackInfo")
        }), (0, qk.jsx)(tT, {
          label: kk("controller:settingsButtonRepeat"),
          hint: kk("controller:settingsButtonRepeatHint"),
          options: sT.m,
          value: ek.buttonRepeat,
          onChange: kk => {
            (0, uk.o)({
              buttonRepeat: kk
            })
          }
        }), (0, qk.jsx)(tT, {
          label: kk("controller:settingsTapHoldTime"),
          hint: kk("controller:settingsTapHoldTimeHint"),
          options: sT.hb,
          value: ek.tapHoldTime,
          onChange: kk => {
            (0, uk.o)({
              tapHoldTime: kk
            })
          }
        }), (0, qk.jsx)(tT, {
          label: kk("controller:settingsEmoteButton"),
          hint: kk("wheel" === ek.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: sT.B,
          value: ek.emoteButton,
          onChange: kk => {
            (0, uk.o)({
              emoteButton: kk
            })
          }
        }), (0, qk.jsx)(tT, {
          label: kk("controller:settingsAttackMode"),
          hint: kk("toggle" === ek.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: sT.k,
          value: ek.attackMode,
          onChange: kk => {
            (0, uk.o)({
              attackMode: kk
            })
          }
        }), (0, qk.jsx)(hT.d, {
          label: kk("controller:settingsLargePointer"),
          checked: ek.largePointer,
          onClick: kk => {
            (0, uk.o)({
              largePointer: kk
            })
          },
          circleInfoText: kk("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Cw = Ck(13825);
    const Xw = new class {
        constructor(kk) {
          this.router = kk, this.current = null
        }
        claim(kk, ek) {
          const Ck = this.current;
          Ck && (this.current = null, Ck.release(), Ck.onTakenOver());
          const Xk = this.router.register({
              ...kk,
              name: "capture"
            }),
            Sk = {
              release: Xk,
              onTakenOver: ek
            };
          return this.current = Sk, () => {
            this.current === Sk && (this.current = null), Xk()
          }
        }
      }(dk.d),
      Sw = kk => {
        (0, fk.useEffect)((() => {
          if (!kk) return;
          const ek = kk();
          let Ck = !1;
          const Xk = () => {
              Ck || (Ck = !0, ek.onEnd())
            },
            Sk = Xw.claim({
              isActive: () => !Ck,
              onFrame: kk => {
                ek.onFrame(kk, Xk)
              }
            }, Xk),
            Tk = void 0 === ek.timeoutMs ? void 0 : window.setTimeout(Xk, ek.timeoutMs),
            wk = kk => {
              "Escape" === kk.key && (kk.preventDefault(), kk.stopPropagation(), Xk())
            };
          return window.addEventListener("keydown", wk, !0), () => {
            Ck = !0, Sk(), window.clearTimeout(Tk), window.removeEventListener("keydown", wk, !0)
          }
        }), [kk])
      },
      ow = kk => {
        let {
          row: ek,
          capturing: Ck,
          onCapture: Xk,
          holdFillRef: Tk,
          onRebind: wk,
          swapped: ik
        } = kk;
        const {
          t: Gk
        } = (0, Sk.D)();
        if ("fixed" === ek.kind) return (0, qk.jsx)(Jo.e, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, qk.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, qk.jsx)("div", {
              className: "ControlName",
              children: Gk(ek.labelKey)
            }), (0, qk.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, qk.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, qk.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, qk.jsx)(dS, {
                    glyph: "move" === ek.stick ? (0, Yk.r)() : (0, Yk.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Vk
        } = ek, dk = (0, Yk.g)(Vk), uk = (0, Yk.k)(Vk), Kk = dk !== uk && (0, Yk.b)(Vk, uk);
        return (0, qk.jsxs)(Jo.e, {
          level: 2,
          surface: "panel",
          className: ak()("ControlRow PadControlRow", {
            Capturing: Ck
          }),
          children: [(0, qk.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, qk.jsx)("div", {
              className: "ControlName",
              children: Gk(sT.f[Vk])
            }), (0, qk.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Ck && (0, qk.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, qk.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Xk(Vk)
                  },
                  children: (0, qk.jsx)(dS, {
                    glyph: dk
                  })
                }), Kk && (0, qk.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Gk("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    wk(Vk, uk)
                  },
                  children: (0, qk.jsx)(yT.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), Ck && (0, qk.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, qk.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, qk.jsx)("span", {
                    children: Gk("controller:settingsCapturePrompt")
                  }), (0, qk.jsx)("div", {
                    ref: Tk,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, qk.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Xk(null)
                  },
                  children: "\xd7"
                })]
              }), Ck && (0, qk.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, qk.jsx)(DT.e, {
                  text: Gk((0, Yk.b)(Vk, (0, Yk.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: DT.i
                  }),
                  glyph: (0, Yk.g)("menuBack")
                })
              })]
            })]
          }), ik.map((kk => (0, qk.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, qk.jsx)(DT.e, {
              text: Gk("controller:settingsSwapNotice", {
                action: Gk(sT.f[kk]),
                button: DT.i
              }),
              glyph: (0, Yk.g)(kk)
            })
          }, kk))), Ck && (0, qk.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${sT.s}ms`
            }
          })]
        })
      },
      Tw = [],
      ww = kk => {
        let {
          layoutSetting: ek
        } = kk;
        const {
          t: Ck
        } = (0, Sk.D)(), Xk = (0, uk.p)();
        (0, Kk.C)();
        const Tk = (0, fk.useRef)(null),
          [wk, ik] = (0, fk.useState)(null),
          Gk = (0, fk.useCallback)(((kk, ek) => {
            const Ck = (0, uk.j)().bindings;
            (0, Yk.A)(kk, ek);
            const Xk = (0, Yk.v)(Ck, kk);
            ik(Xk.length > 0 ? {
              action: kk,
              swapped: Xk
            } : null)
          }), []),
          [Vk, Jk] = ((kk, ek) => {
            const [Ck, Xk] = (0, fk.useState)(null), Sk = (0, fk.useMemo)((() => Ck ? () => {
              const Sk = (0, Yk.g)("menuBack"),
                Tk = new sT.d(Sk, (0, Yk.g)("menuConfirm"), (kk => (0, Yk.b)(Ck, kk)));
              return {
                onFrame: (Xk, wk) => {
                  var ik;
                  const Gk = Xk.frame.timestampMs,
                    Vk = Tk.update({
                      ...Xk,
                      isDown: kk => (0, Qk.H)(Xk.frame.values, kk)
                    }, Gk);
                  null === (ik = kk.current) || void 0 === ik || ik.style.setProperty("width", 100 * Tk.getBindHoldProgress(Gk) + "%"), Vk && ("bind" === Vk.kind ? (dk.d.consumeButton(Vk.button), ek(Ck, Vk.button)) : dk.d.consumeButton(Sk), wk())
                },
                onEnd: () => {
                  Xk(null)
                },
                timeoutMs: sT.s
              }
            } : null), [Ck, kk, ek]);
            return Sw(Sk), [Ck, Xk]
          })(Tk, Gk),
          Pk = kk => {
            kk && ik(null), Jk(kk)
          };
        (0, fk.useEffect)((() => {
          if (!wk) return;
          const kk = window.setTimeout((() => {
            ik(null)
          }), sT.gb);
          return () => {
            window.clearTimeout(kk)
          }
        }), [wk]);
        const xk = !Xk.swapSticks && 0 === Object.keys(Xk.bindings).length;
        return (0, qk.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, qk.jsx)("div", {
            className: "SliderText",
            children: Ck("controller:settingsRemap")
          }), (0, qk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Ck("controller:settingsRemapHint")
          }), (0, qk.jsx)(RT.S, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: xk,
            onClick: () => {
              Pk(null), ik(null), (0, Yk.B)()
            },
            children: Ck("controller:settingsResetAll")
          }), ek, sT.cb.map(((kk, ek) => (0, qk.jsx)(Cw.b, {
            title: Ck(kk.titleKey),
            defaultOpen: 0 === ek,
            children: kk.rows.map((kk => (0, qk.jsx)(ow, {
              row: kk,
              capturing: "action" === kk.kind && kk.action === Vk,
              onCapture: Pk,
              holdFillRef: Tk,
              onRebind: Gk,
              swapped: "action" === kk.kind && (null === wk || void 0 === wk ? void 0 : wk.action) === kk.action ? wk.swapped : Tw
            }, "action" === kk.kind ? kk.action : kk.labelKey)))
          }, kk.titleKey)))]
        })
      },
      iw = kk => {
        let {
          deadzone: ek,
          dotRef: Ck,
          labelKey: Xk
        } = kk;
        const {
          t: Tk
        } = (0, Sk.D)();
        return (0, qk.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, qk.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, qk.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * ek + "%",
                height: 100 * ek + "%"
              }
            }), (0, qk.jsx)("div", {
              ref: Ck,
              className: "ControllerTesterDot"
            })]
          }), (0, qk.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Tk(Xk)
          })]
        })
      },
      Gw = (kk, ek, Ck, Xk) => {
        var Sk;
        kk && (kk.style.left = 50 + 50 * Math.max(-1, Math.min(1, ek.x)) + "%", kk.style.top = 50 + 50 * Math.max(-1, Math.min(1, ek.y)) + "%", null === (Sk = kk.parentElement) || void 0 === Sk || Sk.classList.toggle("Active", Xk || Math.hypot(ek.x, ek.y) > Ck))
      },
      Vw = kk => {
        const ek = {
            deadzone: kk.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Ck = {
            deadzone: kk.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return kk.swapSticks ? {
          left: Ck,
          right: ek
        } : {
          left: ek,
          right: Ck
        }
      },
      Yw = () => {
        const {
          t: kk
        } = (0, Sk.D)(), ek = (() => {
          const [kk, ek] = (0, fk.useState)((() => wk.h.getActivePad()));
          return (0, TS.h)(wk.e, (() => {
            ek(wk.h.getActivePad())
          })), kk
        })(), Ck = Vw((0, uk.p)()), Xk = (0, fk.useRef)(null), Tk = (0, fk.useRef)(null), ik = (0, fk.useRef)([]), Gk = (0, fk.useRef)(null), Vk = (0, fk.useRef)(null), [Kk, Jk] = (kk => {
          const [ek, Ck] = (0, fk.useState)(!1), Xk = (0, fk.useMemo)((() => ek ? () => {
            const ek = (0, Yk.g)("menuBack"),
              Xk = new sT.e;
            return {
              onFrame: (Ck, Sk) => {
                var Tk;
                const wk = Xk.update({
                  pressed: Ck.wasPressed(ek),
                  held: Ck.isHeld(ek)
                }, Ck.frame.timestampMs);
                null === (Tk = kk.current) || void 0 === Tk || Tk.style.setProperty("width", 100 * wk + "%"), wk >= 1 && (dk.d.consumeButton(ek), Sk())
              },
              onEnd: () => {
                Ck(!1)
              }
            }
          } : null), [ek, kk]);
          return Sw(Xk), [ek, Ck]
        })(Tk);
        (0, fk.useEffect)((() => {
          const kk = kk => {
            for (const Ck of Qk.V) {
              const ek = (0, Qk.l)(Ck),
                Xk = ik.current[ek];
              if (!Xk) continue;
              const Sk = kk.values[ek];
              Xk.classList.toggle("Pressed", Sk >= Qk.z), (0, Qk.I)(ek) && Xk.style.setProperty("--trigger-fill", `${Math.round(100*Sk)}%`)
            }
            const ek = Vw((0, uk.j)());
            Gw(Gk.current, kk.leftStick, ek.left.deadzone, kk.values[(0, Qk.l)("LS")] >= Qk.z), Gw(Vk.current, kk.rightStick, ek.right.deadzone, kk.values[(0, Qk.l)("RS")] >= Qk.z)
          };
          return ek || kk((0, Qk.y)()), wk.h.onFrame(kk)
        }), [ek]), (0, fk.useEffect)((() => {
          ek || Jk(!1)
        }), [ek, Jk]), (0, fk.useEffect)((() => {
          var kk;
          Kk && (null === (kk = Xk.current) || void 0 === kk || kk.scrollIntoView({
            block: "nearest"
          }))
        }), [Kk]);
        const Pk = sT.Y.find((kk => kk.value === (null === ek || void 0 === ek ? void 0 : ek.family)));
        return (0, qk.jsxs)("div", {
          ref: Xk,
          className: ak()("SettingBox ControllerTester", {
            Testing: Kk
          }),
          children: [(0, qk.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, qk.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [ek && (0, qk.jsx)("div", {
                children: kk("controller:settingsTesterFamily", {
                  family: Pk ? kk(Pk.labelKey) : ek.family
                })
              }), ek && (0, qk.jsx)("div", {
                className: "ControllerTesterPadId",
                children: ek.id
              }), !ek && (0, qk.jsx)("div", {
                children: kk("controller:settingsTesterNoPad")
              })]
            }), (ek || Kk) && (0, qk.jsx)(RT.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Jk(!Kk)
              },
              children: kk(Kk ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), ek && !Kk && (0, qk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsTesterHint")
          }), Kk && (0, qk.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, qk.jsx)(DT.e, {
              text: kk("controller:settingsTesterTesting", {
                button: DT.i
              }),
              glyph: (0, Yk.g)("menuBack")
            }), (0, qk.jsx)("div", {
              ref: Tk,
              className: "ControllerTesterExitFill"
            })]
          }), (0, qk.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, qk.jsx)(iw, {
              deadzone: Ck.left.deadzone,
              dotRef: Gk,
              labelKey: Ck.left.labelKey
            }), (0, qk.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Qk.V.map((kk => {
                const Ck = (0, Qk.l)(kk);
                return (0, qk.jsx)(Jo.e, {
                  level: 2,
                  ref: kk => {
                    ik.current[Ck] = kk
                  },
                  className: (0, Qk.I)(Ck) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, qk.jsx)(dS, {
                    glyph: kk,
                    family: null === ek || void 0 === ek ? void 0 : ek.family
                  })
                }, kk)
              }))
            }), (0, qk.jsx)(iw, {
              deadzone: Ck.right.deadzone,
              dotRef: Vk,
              labelKey: Ck.right.labelKey
            })]
          })]
        })
      },
      dw = (0, fk.memo)((function() {
        const {
          t: kk
        } = (0, Sk.D)(), ek = (0, uk.p)(), [Ck, Xk] = (0, fk.useState)(!1);
        return (0, fk.useEffect)((() => {
          if (!Ck) return;
          const kk = window.setTimeout((() => {
            Xk(!1)
          }), sT.gb);
          return () => {
            window.clearTimeout(kk)
          }
        }), [Ck]), (0, qk.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, qk.jsx)(IT, {
            text: kk("controller:settingsLook")
          }), (0, qk.jsx)(WT, {
            settingKey: "lookSensitivityX",
            label: kk("controller:settingsLookSensitivityX"),
            range: sT.eb,
            format: sT.H
          }), (0, qk.jsx)(WT, {
            settingKey: "lookSensitivityY",
            label: kk("controller:settingsLookSensitivityY"),
            range: sT.eb,
            format: sT.H
          }), (0, qk.jsx)(WT, {
            settingKey: "aimLookSensitivity",
            label: kk("controller:settingsAimLookSensitivity"),
            range: sT.i,
            format: sT.H
          }), (0, qk.jsx)(tT, {
            label: kk("controller:settingsLookCurve"),
            hint: kk("controller:settingsLookCurveHint"),
            options: sT.T,
            value: ek.lookCurve,
            onChange: kk => {
              (0, uk.o)({
                lookCurve: kk
              })
            }
          }), (0, qk.jsx)(hT.d, {
            label: kk("controller:settingsInvertLookX"),
            checked: ek.invertLookX,
            onClick: kk => {
              (0, uk.o)({
                invertLookX: kk
              })
            }
          }), (0, qk.jsx)(hT.d, {
            label: kk("controller:settingsInvertLookY"),
            checked: ek.invertLookY,
            onClick: kk => {
              (0, uk.o)({
                invertLookY: kk
              })
            }
          }), (0, qk.jsx)(WT, {
            settingKey: "lookDeadzone",
            label: kk("controller:settingsLookDeadzone"),
            range: sT.A,
            format: sT.F
          }), (0, qk.jsx)(FT, {}), (0, qk.jsx)(IT, {
            text: kk("controller:settingsMovement")
          }), (0, qk.jsx)(WT, {
            settingKey: "moveDeadzone",
            label: kk("controller:settingsMoveDeadzone"),
            range: sT.A,
            format: sT.F
          }), (0, qk.jsx)(hT.d, {
            label: kk("controller:settingsAutoSprint"),
            checked: ek.autoSprint,
            onClick: kk => {
              (0, uk.o)({
                autoSprint: kk
              })
            },
            circleInfoText: kk("controller:settingsAutoSprintInfo")
          }), (0, qk.jsx)(tT, {
            label: kk("controller:settingsSneak"),
            options: sT.fb,
            value: ek.sneakMode,
            onChange: kk => {
              (0, uk.o)({
                sneakMode: kk
              })
            }
          }), (0, qk.jsx)(IT, {
            text: kk("controller:settingsButtons")
          }), (0, qk.jsx)(tT, {
            label: kk("controller:settingsPromptFamily"),
            options: sT.Y,
            value: ek.promptFamily,
            onChange: kk => {
              (0, uk.o)({
                promptFamily: kk
              })
            }
          }), (0, qk.jsx)(hT.d, {
            label: kk("controller:settingsHideButtonHints"),
            checked: ek.hideButtonHints,
            onClick: kk => {
              (0, uk.o)({
                hideButtonHints: kk
              })
            }
          }), (0, qk.jsx)(hT.d, {
            label: kk("controller:settingsVibration"),
            checked: ek.vibration,
            onClick: kk => {
              (0, uk.o)({
                vibration: kk
              }), kk && gX("preview")
            }
          }), (0, qk.jsx)(WT, {
            settingKey: "cursorSpeed",
            label: kk("controller:settingsCursorSpeed"),
            range: sT.w,
            format: sT.H
          }), (0, qk.jsx)(hT.d, {
            label: kk("controller:settingsCursorMagnetism"),
            checked: ek.cursorMagnetism,
            onClick: kk => {
              (0, uk.o)({
                cursorMagnetism: kk
              })
            }
          }), (0, qk.jsx)(hT.d, {
            label: kk("controller:settingsMenuBackToCategories"),
            checked: ek.menuBackToCategories,
            onClick: kk => {
              (0, uk.o)({
                menuBackToCategories: kk
              })
            }
          }), (0, qk.jsx)(ww, {
            layoutSetting: (0, qk.jsxs)(qk.Fragment, {
              children: [Yk.e.map((Ck => (0, qk.jsx)(hT.d, {
                label: kk(sT.O[Ck]),
                checked: (0, Yk.y)(Ck, ek),
                onClick: kk => {
                  Xk(!(0, Yk.J)(Ck, kk))
                }
              }, Ck))), Ck && (0, qk.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: kk("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, qk.jsx)(ew, {}), (0, qk.jsx)(IT, {
            text: kk("controller:settingsAlternatives")
          }), (0, qk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsAlternativesHint")
          }), (0, qk.jsx)(tT, {
            label: kk("controller:settingsMenuNavigation"),
            hint: kk("controller:settingsMenuNavigationHint"),
            options: sT.U,
            value: ek.menuNavigation,
            onChange: kk => {
              (0, uk.o)({
                menuNavigation: kk
              })
            }
          }), (0, qk.jsx)(tT, {
            label: kk("controller:settingsInventoryNavigation"),
            hint: kk("controller:settingsInventoryNavigationHint"),
            options: sT.N,
            value: ek.inventoryNavigation,
            onChange: kk => {
              (0, uk.o)({
                inventoryNavigation: kk
              })
            }
          }), (0, qk.jsx)(tT, {
            label: kk("controller:settingsQuickChat"),
            hint: kk("controller:settingsQuickChatHint"),
            options: sT.$,
            value: ek.quickChat,
            onChange: kk => {
              (0, uk.o)({
                quickChat: kk
              })
            }
          }), (0, qk.jsx)(tT, {
            label: kk("controller:settingsLeaderboardButton"),
            hint: kk("controller:settingsLeaderboardButtonHint"),
            options: sT.Q,
            value: ek.leaderboardButton,
            onChange: kk => {
              (0, uk.o)({
                leaderboardButton: kk
              })
            }
          }), (0, qk.jsx)(IT, {
            text: kk("controller:settingsTester")
          }), (0, qk.jsx)(Yw, {})]
        })
      }));
    (0, Sk.c)(Xk);
    for (const Pw of (0, Tk.p)()) Pw.connected ? wk.h.handleConnectionEvent(Pw) : wk.h.handleDisconnectionEvent(Pw);
    const uw = () => null !== wk.h.getActivePad(),
      Kw = () => ge.getState(),
      Qw = () => ge.isSteppingSlots(),
      Jw = (kk, ek) => {
        const Ck = IX.getFocused();
        IX.isActive() && Ck && kk.contains(Ck) && IX.setFocus(ek, {
          scroll: !1
        })
      }
  },
  13022: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      h: () => Vk
    });
    var Xk = Ck(1974),
      Sk = Ck(1968);
    const Tk = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      wk = "28de",
      ik = new Set(["1205"]),
      Gk = (kk, ek) => {
        const Ck = (0, Xk.e)(kk);
        if ((null === Ck || void 0 === Ck ? void 0 : Ck.vendor) === wk) return ik.has(Ck.product) ? "steamdeck" : "xbox";
        if (Ck && Tk[Ck.vendor]) return Tk[Ck.vendor];
        if ((0, Sk.d)(kk)) return "nintendo";
        const Gk = `${kk} ${null!==ek&&void 0!==ek?ek:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Gk) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Gk) ? "nintendo" : /steam deck/.test(Gk) ? "steamdeck" : "xbox"
      },
      Vk = kk => {
        var ek;
        return (null === (ek = (0, Xk.e)(kk)) || void 0 === ek ? void 0 : ek.vendor) === wk
      }
  },
  13071: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      g: () => ik
    });
    var Xk = Ck(13020);
    const Sk = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Tk = new Set(["capture", "gameplay"]),
      wk = ["Up", "Down", "Left", "Right"],
      ik = kk => wk.includes(kk),
      Gk = .25;
    const Vk = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(Xk.T).fill(!1), this.previousHeld = new Array(Xk.T).fill(!1), this.consumedButtons = new Array(Xk.T).fill(!1), this.suppressedReleases = new Array(Xk.T).fill(!1), this.wakeOwned = new Array(Xk.T).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Xk.y)()
      }
      register(kk) {
        return this.consumers.has(kk.name) && console.warn(`Controller consumer "${kk.name}" registered twice; the newer one replaces it.`), this.consumers.set(kk.name, kk), () => {
          var ek;
          this.consumers.get(kk.name) === kk && (this.activeName === kk.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (ek = this.peek) || void 0 === ek ? void 0 : ek.over) === kk.name && (this.peek = null), this.consumers.delete(kk.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(kk) {
        return this.held[(0, Xk.l)(kk)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(Xk.T).fill(!1), this.previousHeld = new Array(Xk.T).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Xk.y)()
      }
      dispatch(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = kk, this.previousHeld = this.held, this.held = (0, Xk.q)(kk.values, this.previousHeld);
        for (let Tk = 0; Tk < Xk.T; Tk++) this.suppressedReleases[Tk] = !this.held[Tk] && this.consumedButtons[Tk], this.held[Tk] || (this.consumedButtons[Tk] = !1), this.wakeOwned[Tk] && (this.held[Tk] ? (this.consumedButtons[Tk] = !0, this.wakeOwned[Tk] = !1) : kk.values[Tk] < Xk.Q && (this.wakeOwned[Tk] = !1));
        Math.hypot(kk.leftStick.x, kk.leftStick.y) < Gk && (this.leftStickConsumed = !1), Math.hypot(kk.rightStick.x, kk.rightStick.y) < Gk && (this.rightStickConsumed = !1);
        const Sk = this.pickActive();
        if ((null === Sk || void 0 === Sk ? void 0 : Sk.name) !== this.activeName) {
          var wk, ik, Vk, Yk, dk, uk;
          const kk = this.activeName,
            ek = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Ck = null !== (wk = null === Sk || void 0 === Sk || null === (ik = Sk.peek) || void 0 === ik ? void 0 : ik.call(Sk)) && void 0 !== wk ? wk : null,
            Tk = null === kk && !!Ck && !(null === (Vk = this.consumers.get(Ck.over)) || void 0 === Vk || !Vk.onPeekFrame),
            Gk = Ck && (Ck.over === kk || Tk) ? Ck : null,
            Kk = null !== this.peek && this.peek.over === (null === Sk || void 0 === Sk ? void 0 : Sk.name) ? this.peek : null;
          this.deactivateCurrent(null !== Gk, null !== Kk), this.activeName = null !== (Yk = null === Sk || void 0 === Sk ? void 0 : Sk.name) && void 0 !== Yk ? Yk : null, null === kk || this.handOffPending || this.consumeAllHeld();
          const Qk = null === (dk = null !== Gk && void 0 !== Gk ? Gk : Kk) || void 0 === dk ? void 0 : dk.stick;
          "left" === Qk && ek.left ? this.leftStickConsumed = !1 : "right" === Qk && ek.right && (this.rightStickConsumed = !1), this.peek = Gk, Sk || null === kk ? Sk && (null === (uk = this.idleResume) || void 0 === uk ? void 0 : uk.name) === Sk.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: kk,
            left: ek.left && this.leftStickConsumed,
            right: ek.right && this.rightStickConsumed
          }, Sk && (this.idleResume = null);
          for (let Sk = 0; Sk < Xk.T; Sk++) this.previousHeld[Sk] && !this.held[Sk] && (this.suppressedReleases[Sk] = !0)
        }
        var Kk, Qk;
        (this.handOffPending = !1, Sk) && (Ck && !Tk.has(Sk.name) && this.consumeWakePress(Sk), Sk.onFrame(this.buildInput(kk, ek, Ck)), this.peek && (null === (Kk = this.consumers.get(this.peek.over)) || void 0 === Kk || null === (Qk = Kk.onPeekFrame) || void 0 === Qk || Qk.call(Kk, this.buildInput(kk, ek, !1, this.peek.stick))))
      }
      consumeWakePress(kk) {
        for (let Sk = 0; Sk < Xk.T; Sk++) {
          var ek, Ck;
          const Tk = Xk.V[Sk];
          (null !== (ek = null === (Ck = kk.wakePressActs) || void 0 === Ck ? void 0 : Ck.call(kk, Tk)) && void 0 !== ek ? ek : wk.includes(Tk)) || (this.held[Sk] ? this.consumedButtons[Sk] = !0 : this.lastFrame.values[Sk] >= Xk.N && (this.wakeOwned[Sk] = !0))
        }
      }
      pickActive() {
        for (const kk of Sk) {
          const ek = this.consumers.get(kk);
          if (ek && ek.isActive()) return ek
        }
        return null
      }
      deactivateCurrent() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Ck, Xk, Sk, Tk;
        this.activeName && (null === (Ck = this.consumers.get(this.activeName)) || void 0 === Ck || null === (Xk = Ck.onDeactivate) || void 0 === Xk || Xk.call(Ck, kk));
        this.peek && !ek && (null === (Sk = this.consumers.get(this.peek.over)) || void 0 === Sk || null === (Tk = Sk.onDeactivate) || void 0 === Tk || Tk.call(Sk, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Sk = 0; Sk < Xk.T; Sk++) this.held[Sk] && (this.consumedButtons[Sk] = !0);
        const {
          leftStick: ek,
          rightStick: Ck
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== kk && (this.leftStickConsumed || Math.hypot(ek.x, ek.y) >= Gk), this.rightStickConsumed = "right" !== kk && (this.rightStickConsumed || Math.hypot(Ck.x, Ck.y) >= Gk)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(kk) {
        const ek = (0, Xk.l)(kk);
        this.held[ek] && (this.consumedButtons[ek] = !0)
      }
      buildInput(kk, ek, Ck, Sk) {
        const Tk = this.held,
          wk = this.previousHeld,
          ik = Sk ? new Array(Xk.T).fill(!0) : [...this.consumedButtons],
          Gk = Sk ? ik : [...this.suppressedReleases],
          Vk = !this.leftStickConsumed && (!Sk || "left" === Sk),
          Yk = !this.rightStickConsumed && (!Sk || "right" === Sk);
        return {
          frame: kk,
          dtMs: ek,
          isHeld: kk => {
            const ek = (0, Xk.l)(kk);
            return Tk[ek] && !ik[ek]
          },
          wasPressed: kk => {
            const ek = (0, Xk.l)(kk);
            return Tk[ek] && !wk[ek] && !ik[ek]
          },
          wasReleased: kk => {
            const ek = (0, Xk.l)(kk);
            return !Tk[ek] && wk[ek] && !Gk[ek]
          },
          value: ek => {
            const Ck = (0, Xk.l)(ek);
            return ik[Ck] ? 0 : kk.values[Ck]
          },
          leftStick: Vk ? kk.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Yk ? kk.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Ck
        }
      }
    }
  },
  13047: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk.f,
      f: () => uk.j,
      j: () => Zk,
      m: () => ak,
      o: () => qk,
      p: () => bk
    });
    var Xk = Ck(62),
      Sk = Ck(1092),
      Tk = Ck(26),
      wk = Ck(1994),
      ik = Ck(34),
      Gk = Ck(13053),
      Vk = Ck(13020),
      Yk = Ck(13041),
      dk = Ck(13011),
      uk = Ck(2754),
      Kk = Ck(13055);
    const Qk = {
        lookSensitivityX: 100,
        lookSensitivityY: 100,
        aimLookSensitivity: 100,
        invertLookX: !1,
        invertLookY: !1,
        lookCurve: "exponential",
        lookDeadzone: .12,
        moveDeadzone: .15,
        swapSticks: !1,
        autoSprint: !0,
        sneakMode: "toggle",
        tapHoldTime: "short",
        attackMode: "hold",
        promptFamily: "auto",
        hideButtonHints: !1,
        vibration: !0,
        cursorSpeed: 100,
        cursorMagnetism: !1,
        buttonRepeat: "default",
        largePointer: !1,
        menuBackToCategories: !0,
        swapConfirmBack: null,
        menuNavigation: "hybrid",
        inventoryNavigation: "hybrid",
        quickChat: "wheel",
        leaderboardButton: "shop",
        gyroAiming: !1,
        gyroSensitivity: 2,
        gyroActivation: "always",
        gyroButton: "RB",
        emoteButton: "tapHold",
        bindings: {}
      },
      Jk = "controllerSettings",
      Pk = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      xk = ["auto", ...Gk.e],
      ck = kk => ek => "number" === typeof ek && Number.isFinite(ek) ? (0, Kk.u)(ek, kk) : void 0,
      Ak = kk => "boolean" === typeof kk ? kk : void 0,
      yk = kk => ek => (0, Sk.i)(kk, ek) ? ek : void 0,
      Uk = {
        lookSensitivityX: ck(Kk.eb),
        lookSensitivityY: ck(Kk.eb),
        aimLookSensitivity: ck(Kk.i),
        invertLookX: Ak,
        invertLookY: Ak,
        lookCurve: yk(Vk.K),
        lookDeadzone: ck(Kk.A),
        moveDeadzone: ck(Kk.A),
        swapSticks: Ak,
        autoSprint: Ak,
        sneakMode: yk(["toggle", "hold"]),
        tapHoldTime: yk(["short", "medium", "long"]),
        attackMode: yk(["hold", "toggle"]),
        promptFamily: yk(xk),
        hideButtonHints: Ak,
        vibration: Ak,
        cursorSpeed: ck(Kk.w),
        cursorMagnetism: Ak,
        buttonRepeat: yk(Vk.n),
        largePointer: Ak,
        menuBackToCategories: Ak,
        swapConfirmBack: Ak,
        menuNavigation: yk(["hybrid", "focus", "cursor"]),
        inventoryNavigation: yk(["hybrid", "slot", "cursor"]),
        quickChat: yk(["wheel", "off"]),
        leaderboardButton: yk(["shop", "leaderboard"]),
        gyroAiming: Ak,
        gyroSensitivity: ck(Kk.L),
        gyroActivation: yk(["always", "aiming", "button"]),
        gyroButton: yk(Vk.V),
        emoteButton: yk(["tapHold", "wheel"])
      },
      Rk = [{
        param: "padMenuNav",
        key: "menuNavigation"
      }, {
        param: "padInventoryNav",
        key: "inventoryNavigation"
      }, {
        param: "padQuickChat",
        key: "quickChat"
      }, {
        param: "padSneak",
        key: "sneakMode"
      }, {
        param: "padGyro",
        key: "gyroActivation"
      }, {
        param: "padLeaderboardButton",
        key: "leaderboardButton"
      }],
      lk = kk => {
        const ek = {};
        if ("object" !== typeof kk || null === kk) return ek;
        for (const [Ck, Xk] of Object.entries(kk)) Object.prototype.hasOwnProperty.call(Yk.j, Ck) && (0, Sk.i)(Vk.V, Xk) && (ek[Ck] = Xk);
        return ek
      },
      pk = kk => {
        const ek = {};
        for (const Ck of Object.keys(Qk))("bindings" === Ck ? Object.keys(kk.bindings).length > 0 : kk[Ck] !== Qk[Ck]) && (ek[Ck] = kk[Ck]);
        0 !== Object.keys(ek).length ? ik.f.setItem(Jk, ek) : ik.f.removeItem(Jk)
      };
    let nk = (() => {
        const kk = ik.f.getItem(Jk),
          ek = (kk => {
            const ek = "object" === typeof kk && null !== kk ? kk : {},
              Ck = {
                ...Qk,
                bindings: lk(ek.bindings)
              };
            for (const Sk of Object.keys(Uk)) {
              const kk = Uk[Sk](ek[Sk]);
              void 0 !== kk && (Ck[Sk] = kk)
            }
            const Xk = Object.keys(ek).filter((kk => !!Object.prototype.hasOwnProperty.call(Qk, kk) && ("bindings" === kk ? "object" !== typeof ek.bindings || null === ek.bindings || Object.keys(ek.bindings).length !== Object.keys(Ck.bindings).length : Ck[kk] !== ek[kk])));
            return Xk.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Xk.join(", ")}`), Ck
          })(kk);
        return null !== kk && void 0 !== kk && pk(ek), ek
      })(),
      fk = {
        ...nk,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const kk = {},
            ek = new URLSearchParams(window.location.search);
          for (const {
              param: Ck,
              key: Xk
            }
            of Rk) {
            const Sk = Uk[Xk](ek.get(Ck));
            void 0 !== Sk && (kk[Xk] = Sk)
          }
          return kk
        })()
      };
    const Zk = () => fk,
      ak = () => {
        var kk, ek;
        const Ck = Zk().promptFamily;
        return "auto" !== Ck ? Ck : null !== (kk = null === (ek = dk.h.getActivePad()) || void 0 === ek ? void 0 : ek.family) && void 0 !== kk ? kk : "xbox"
      },
      qk = kk => {
        const ek = fk;
        nk = {
          ...nk,
          ...kk
        }, pk(nk), fk = {
          ...fk,
          ...kk
        }, (kk => {
          Tk.k.Xd(uk.j, fk), Pk.some((ek => kk[ek] !== fk[ek])) && Tk.k.Xd(uk.f, fk)
        })(ek)
      },
      bk = () => {
        const [kk, ek] = (0, Xk.useState)(fk);
        return (0, wk.h)(uk.j, ek), kk
      }
  },
  13539: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk
    });
    const Xk = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Sk = kk => Xk.has(kk)
  },
  13011: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk.c,
      h: () => Jk
    });
    var Xk = Ck(13020),
      Sk = Ck(13022),
      Tk = Ck(13027),
      wk = Ck(13032),
      ik = Ck(1958),
      Gk = Ck(1982),
      Vk = Ck(1968),
      Yk = Ck(13037),
      dk = Ck(2754);
    const uk = Tk.g.max,
      Kk = kk => {
        const ek = new Array(Xk.T).fill(0);
        for (let Ck = 0; Ck < Xk.T && Ck < kk.buttons.length; Ck++) {
          const Sk = kk.buttons[Ck];
          ek[Ck] = Sk.pressed && !(0, Xk.I)(Ck) ? Math.max(Sk.value, Xk.z) : Sk.value
        }
        return ek
      },
      Qk = (kk, ek) => {
        var Ck, Xk;
        return {
          x: null !== (Ck = kk.axes[ek]) && void 0 !== Ck ? Ck : 0,
          y: null !== (Xk = kk.axes[ek + 1]) && void 0 !== Xk ? Xk : 0
        }
      };
    const Jk = new class {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wk.e;
        this.readGamepads = kk, this.requireTrustedPads = ek, this.nativeReader = Ck, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, ik.g)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = kk => {
          kk.isTrusted && this.trustedIndices.add(kk.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = kk => {
          this.trustedIndices.delete(kk.gamepad.index)
        }, this.pd = kk => {
          if (this.rafId = 0, !this.running) return;
          const ek = 0 === this.lastTimestampMs ? 16 : Math.min(100, kk - this.lastTimestampMs);
          this.lastTimestampMs = kk;
          try {
            this.poll(kk, ek)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.pd))
          }
        }
      }
      start() {
        this.running || "undefined" === typeof navigator || "function" !== typeof navigator.getGamepads || (this.running = !0, this.listenForConnections(), this.wake())
      }
      stop() {
        this.running = !1, cancelAnimationFrame(this.rafId), this.rafId = 0, this.listening = !1, window.removeEventListener("gamepadconnected", this.handleConnectionEvent), window.removeEventListener("gamepaddisconnected", this.handleDisconnectionEvent)
      }
      listenForConnections() {
        this.listening || "undefined" === typeof window || (this.listening = !0, window.addEventListener("gamepadconnected", this.handleConnectionEvent), window.addEventListener("gamepaddisconnected", this.handleDisconnectionEvent))
      }
      onFrame(kk) {
        return this.frameListeners.add(kk), () => {
          this.frameListeners.delete(kk)
        }
      }
      onActivePadChanged(kk) {
        return this.connectionListeners.add(kk), () => {
          this.connectionListeners.delete(kk)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(kk) {
        return this.connectedListeners.add(kk), () => {
          this.connectedListeners.delete(kk)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const kk = this.readPads()[this.activeInfo.index],
          ek = kk ? this.readPad(kk) : null;
        return ek && ek.id === this.activeInfo.id ? kk : null
      }
      poll(kk, ek) {
        var Ck, Sk;
        const wk = this.readPads();
        let ik = null,
          Gk = !1;
        const Vk = [],
          Yk = Math.max(wk.length, this.slots.length);
        for (let Ak = 0; Ak < Yk; Ak++) {
          var dk;
          const ek = Ak < wk.length ? wk[Ak] : null,
            Ck = ek ? this.readPad(ek) : null;
          if (!Ck || !Ck.connected || !this.isUsable(Ck)) {
            this.slots[Ak] = null;
            continue
          }
          let Sk = this.slots[Ak];
          Sk && Sk.id === Ck.id || (Sk = {
            id: Ck.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new Tk.c,
            rightRest: new Tk.c
          }, this.slots[Ak] = Sk);
          const Yk = Qk(Ck, 0),
            Jk = Qk(Ck, 2),
            Pk = "standard" === Ck.mapping ? 0 : Tk.n,
            xk = null === Sk.lastPollMs ? 0 : Math.min(Math.max(0, kk - Sk.lastPollMs), Tk.j);
          Sk.lastPollMs = kk, Sk.leftInBandMs = Math.hypot(Yk.x, Yk.y) < uk ? null === Sk.leftInBandMs ? 0 : Sk.leftInBandMs + xk : null, Sk.rightInBandMs = Math.hypot(Jk.x, Jk.y) < uk ? null === Sk.rightInBandMs ? 0 : Sk.rightInBandMs + xk : null, !Sk.leftSettled && null !== Sk.leftInBandMs && Sk.leftInBandMs >= Pk && (Sk.leftSettled = !0), !Sk.rightSettled && null !== Sk.rightInBandMs && Sk.rightInBandMs >= Pk && (Sk.rightSettled = !0), Sk.leftRest.observe(Yk, kk), Sk.rightRest.observe(Jk, kk);
          const ck = Kk(Ck),
            yk = (0, Xk.q)(ck, Sk.held),
            Uk = Sk.held,
            Rk = yk.map(((kk, ek) => kk && !Uk[ek]));
          Sk.held = yk;
          const lk = {
            pad: Ck,
            slot: Sk,
            values: ck
          };
          Ak === (null === (dk = this.activeInfo) || void 0 === dk ? void 0 : dk.index) && Ck.id === this.activeInfo.id ? (ik = lk, Gk = Rk.includes(!0)) : Rk.includes(!0) && Vk.push({
            polled: lk,
            rose: Rk
          })
        }
        const Jk = this.slots.some((kk => null !== kk));
        if (Jk !== this.anyPadConnected) {
          this.anyPadConnected = Jk;
          for (const kk of this.connectedListeners) kk()
        }
        const Pk = null !== (Ck = null === (Sk = ik) || void 0 === Sk ? void 0 : Sk.slot.held) && void 0 !== Ck ? Ck : [],
          xk = Gk ? void 0 : Vk.find((kk => {
            let {
              rose: ek
            } = kk;
            return ek.some(((kk, ek) => kk && !Pk[ek]))
          }));
        if (xk ? (ik = xk.polled, this.setActive(xk.polled.pad)) : this.activeInfo && !ik && this.setActive(null), !ik || !this.activeInfo) return;
        const ck = ((kk, ek) => {
          let {
            pad: Ck,
            slot: Sk,
            values: Tk
          } = kk;
          const wk = (0, Xk.y)(ek);
          return wk.values = Tk, Sk.leftSettled && (wk.leftStick = Sk.leftRest.apply(Qk(Ck, 0))), Sk.rightSettled && (wk.rightStick = Sk.rightRest.apply(Qk(Ck, 2))), wk
        })(ik, kk);
        for (const Xk of this.frameListeners) Xk(ck, ek, this.activeInfo)
      }
      readPad(kk) {
        const ek = this.readSnapshot(kk);
        return ek && (0, Vk.g)(ek) ? (0, Yk.b)(ek) : ek
      }
      readSnapshot(kk) {
        if (this.nativeReader) try {
          return this.nativeReader(kk)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, wk.i)(kk)
      }
      isUsable(kk) {
        if ((0, ik.j)(kk.id)) return !1;
        const ek = !this.requireTrustedPads || this.trustedIndices.has(kk.index);
        return (0, ik.c)(kk, this.androidChromium) ? ek : (this.warnedNonStandardIds.has(kk.id) || (this.warnedNonStandardIds.add(kk.id), console.warn(`Controller "${kk.id}" has no standard button mapping, so it is ignored.`)), ek && (0, Gk.c)(kk), !1)
      }
      setActive(kk) {
        this.activeInfo = kk ? {
          index: kk.index,
          id: kk.id,
          family: (0, Sk.e)(kk.id, kk.vendorName)
        } : null;
        for (const ek of this.connectionListeners) ek(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (kk) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", kk)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.pd))
      }
    }(wk.f, !0);
    Jk.listenForConnections()
  },
  13549: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
      short: {
        wheelMs: 250,
        dropStackMs: 800
      },
      medium: {
        wheelMs: 500,
        dropStackMs: 1e3
      },
      long: {
        wheelMs: 800,
        dropStackMs: 1300
      }
    }
  },
  13662: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => ik
    });
    var Xk = Ck(26),
      Sk = Ck(13651);
    let Tk = !1;
    const wk = () => Tk,
      ik = kk => {
        kk !== Tk && (Tk = kk, Xk.k.Xd(Sk.n, Tk))
      }
  },
  13656: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      e: () => Gk
    });
    var Xk = Ck(26),
      Sk = Ck(13651);
    let Tk = null,
      wk = 0;
    const ik = () => Tk,
      Gk = kk => {
        null === kk && null === Tk || (Tk = null === kk ? null : {
          id: ++wk,
          holdMs: kk
        }, Xk.k.Xd(Sk.o, Tk))
      }
  },
  13670: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      h: () => ik
    });
    var Xk = Ck(26),
      Sk = Ck(13651);
    let Tk = !1;
    const wk = () => Tk,
      ik = kk => {
        kk !== Tk && (Tk = kk, Xk.k.Xd(Sk.r, Tk))
      }
  },
  13786: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      i: () => ik
    });
    var Xk = Ck(26),
      Sk = Ck(13651);
    let Tk = !1;
    const wk = () => Tk,
      ik = kk => {
        kk !== Tk && (Tk = kk, Xk.k.Xd(Sk.s, Tk))
      }
  },
  13588: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk
    });
    class Xk {
      constructor() {
        this.downAtMs = null
      }
      update(kk, ek, Ck, Xk) {
        if (kk) return this.downAtMs = Ck, null;
        if (null === this.downAtMs) return null;
        const Sk = Ck - this.downAtMs >= Xk;
        return ek ? Sk ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Sk ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  13085: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk,
      g: () => uk,
      h: () => ik,
      j: () => Ak,
      l: () => ck
    });
    var Xk = Ck(34),
      Sk = Ck(13053),
      Tk = Ck(13020);
    const wk = (() => {
        try {
          return Ck(13088)
        } catch {
          return null
        }
      })(),
      ik = [...Tk.V, "LeftStick", "RightStick"],
      Gk = new Map,
      Vk = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Yk = (new Set(Object.values(Vk)), {
        xbox: {
          LB: 1.5,
          RB: 1.5
        },
        steamdeck: {
          Home: 2,
          Menu: 2,
          View: 2
        }
      }),
      dk = (kk, ek) => {
        var Ck, Xk;
        return null !== (Ck = null === (Xk = Yk[Vk[kk]]) || void 0 === Xk ? void 0 : Xk[ek]) && void 0 !== Ck ? Ck : 1
      },
      uk = (kk, ek) => {
        const Ck = `./${Vk[kk]}/${ek}.svg`;
        let Xk = Gk.get(Ck);
        return void 0 === Xk && (Xk = wk ? wk(Ck) : "", Gk.set(Ck, Xk)), Xk
      },
      Kk = new Set,
      Qk = [],
      Jk = kk => {
        if (!Kk.has(kk)) {
          Kk.add(kk);
          for (const ek of ik) {
            const Ck = uk(kk, ek);
            if (Ck) {
              const kk = new Image;
              kk.crossOrigin = "anonymous", kk.src = Ck, Qk.push(kk)
            }
          }
        }
      },
      Pk = "controllerGlyphFamily";
    let xk = null;
    const ck = kk => {
        kk !== xk && (xk = kk, Xk.f.setItem(Pk, kk), Jk(kk))
      },
      Ak = () => {
        const kk = Xk.f.getItem(Pk);
        (0, Sk.g)(kk) && kk !== xk && (xk = kk, Jk(kk))
      }
  },
  13812: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Dk,
      h: () => Ek
    });
    var Xk = Ck(62),
      Sk = Ck(26),
      Tk = Ck(1994),
      wk = Ck(13039),
      ik = Ck(13011),
      Gk = Ck(13071),
      Vk = Ck(13047);
    const Yk = {
        x: 0,
        y: 0,
        z: 0
      },
      dk = Math.PI / 180,
      uk = kk => Math.hypot(kk.x, kk.y, kk.z),
      Kk = (kk, ek) => ({
        x: kk.x * ek,
        y: kk.y * ek,
        z: kk.z * ek
      }),
      Qk = (kk, ek) => ({
        x: kk.x + ek.x,
        y: kk.y + ek.y,
        z: kk.z + ek.z
      }),
      Jk = (kk, ek) => ({
        x: kk.x - ek.x,
        y: kk.y - ek.y,
        z: kk.z - ek.z
      }),
      Pk = kk => {
        const ek = uk(kk);
        return 0 === ek ? Yk : Kk(kk, 1 / ek)
      },
      xk = kk => ({
        min: {
          ...kk
        },
        max: {
          ...kk
        }
      }),
      ck = (kk, ek) => ({
        min: {
          x: Math.min(kk.min.x, ek.x),
          y: Math.min(kk.min.y, ek.y),
          z: Math.min(kk.min.z, ek.z)
        },
        max: {
          x: Math.max(kk.max.x, ek.x),
          y: Math.max(kk.max.y, ek.y),
          z: Math.max(kk.max.z, ek.z)
        }
      }),
      Ak = (kk, ek) => kk.max.x - kk.min.x <= ek && kk.max.y - kk.min.y <= ek && kk.max.z - kk.min.z <= ek;
    class yk {
      constructor() {
        this.bias = Yk, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Yk, this.windowSec = 0
      }
      update(kk) {
        const ek = this.gyroRange ? ck(this.gyroRange, kk.gyro) : xk(kk.gyro),
          Ck = kk.accel ? this.accelRange ? ck(this.accelRange, kk.accel) : xk(kk.accel) : null;
        if (!Ak(ek, 1) || Ck && !Ak(Ck, .01)) return void this.restartWindow(kk);
        if (this.gyroRange = ek, this.accelRange = Ck, this.sum = Qk(this.sum, Kk(kk.gyro, kk.dtSec)), this.windowSec += kk.dtSec, this.windowSec < 1) return;
        const Xk = Kk(this.sum, 1 / this.windowSec);
        if (uk(Xk) > 5) return;
        const Sk = Jk(Xk, this.bias);
        let Tk = 0;
        !this.calibrated || this.windowSec >= 3 ? Tk = 1 : uk(Sk) <= 1 && (Tk = Math.min(1, kk.dtSec / 1)), this.bias = Qk(this.bias, Kk(Sk, Tk)), this.calibrated = this.calibrated || Tk > 0
      }
      correct(kk) {
        return Jk(kk, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Yk, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Yk, this.windowSec = 0
      }
      restartWindow(kk) {
        this.gyroRange = xk(kk.gyro), this.accelRange = kk.accel ? xk(kk.accel) : null, this.sum = Yk, this.windowSec = 0
      }
    }
    class Uk {
      constructor() {
        this.down = null
      }
      update(kk, ek, Ck) {
        const Xk = Pk(Kk(ek, -1));
        if (!this.down) return this.down = Xk, Xk;
        const Sk = Kk(kk, dk * Ck),
          Tk = this.down,
          wk = {
            x: Tk.x - (Sk.y * Tk.z - Sk.z * Tk.y),
            y: Tk.y - (Sk.z * Tk.x - Sk.x * Tk.z),
            z: Tk.z - (Sk.x * Tk.y - Sk.y * Tk.x)
          },
          ik = 0 === uk(Xk) ? 0 : Math.min(1, Ck / .25);
        var Gk, Vk;
        return this.down = Pk((Vk = ik, Qk(Gk = wk, Kk(Jk(Xk, Gk), Vk)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Rk {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(kk, ek, Ck) {
        const Xk = Math.hypot(kk, ek),
          Sk = Math.max(0, Math.min(1, (Xk - 2) / 2)),
          Tk = {
            yaw: kk * (1 - Sk),
            pitch: ek * (1 - Sk),
            dtSec: Ck
          };
        for (this.entries.push(Tk), this.windowSec += Ck; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let wk = 0,
          ik = 0;
        for (const Vk of this.entries) wk += Vk.yaw * Vk.dtSec, ik += Vk.pitch * Vk.dtSec;
        const Gk = this.windowSec > 0 ? {
          yaw: wk / this.windowSec,
          pitch: ik / this.windowSec
        } : {
          yaw: Tk.yaw,
          pitch: Tk.pitch
        };
        return {
          yaw: kk * Sk + Gk.yaw,
          pitch: ek * Sk + Gk.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class lk {
      constructor() {
        this.calibrator = new yk, this.gravity = new Uk, this.smoother = new Rk
      }
      process(kk, ek, Ck) {
        const Xk = Math.max(0, Math.min(.05, ek));
        this.calibrator.update({
          ...kk,
          dtSec: Xk
        });
        const Sk = this.calibrator.correct(kk.gyro);
        let Tk = Sk.y;
        "player" === Ck && kk.accel && (Tk = ((kk, ek) => {
          const Ck = kk.y * ek.y + kk.z * ek.z;
          return -Math.sign(Ck) * Math.min(1.41 * Math.abs(Ck), Math.hypot(kk.y, kk.z))
        })(Sk, this.gravity.update(Sk, kk.accel, Xk)));
        const wk = this.smoother.apply(Tk, Sk.x, Xk),
          ik = ((kk, ek) => {
            const Ck = Math.hypot(kk, ek);
            if (Ck >= 1) return {
              yaw: kk,
              pitch: ek
            };
            const Xk = Ck / 1;
            return {
              yaw: kk * Xk,
              pitch: ek * Xk
            }
          })(wk.yaw, wk.pitch);
        return {
          yawDeg: ik.yaw * Xk,
          pitchDeg: ik.pitch * Xk
        }
      }
      getCalibration() {
        return {
          calibrated: this.calibrator.isCalibrated(),
          bias: this.calibrator.getBias()
        }
      }
      reset() {
        this.calibrator.reset(), this.gravity.reset(), this.smoother.reset()
      }
    }
    const pk = (kk, ek) => {
      var Ck, Xk, Sk;
      const Tk = ek * dk,
        wk = null !== (Ck = kk.beta) && void 0 !== Ck ? Ck : 0,
        ik = null !== (Xk = kk.gamma) && void 0 !== Xk ? Xk : 0;
      return {
        x: wk * Math.cos(Tk) - ik * Math.sin(Tk),
        y: wk * Math.sin(Tk) + ik * Math.cos(Tk),
        z: null !== (Sk = kk.alpha) && void 0 !== Sk ? Sk : 0
      }
    };
    var nk = Ck(13818);
    class fk {
      constructor(kk, ek, Ck) {
        this.hid = kk, this.sink = ek, this.onControllersChanged = Ck, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = kk => {
          this.openController(kk.device).catch((kk => {
            console.warn("Could not open motion controller", kk)
          }))
        }, this.onDisconnect = kk => {
          this.opening.has(kk.device) && this.disconnectedWhileOpening.add(kk.device);
          const ek = this.controllers.get(kk.device);
          ek && (this.forget(ek), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const kk = await this.hid.getDevices();
        for (const ek of kk) await this.openController(ek).catch((kk => {
          console.warn("Could not open motion controller", kk)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const kk of [...this.controllers.values()]) this.forget(kk);
        this.onControllersChanged()
      }
      async request() {
        const kk = await this.hid.requestDevice({
          filters: nk.i
        });
        let ek = 0;
        for (const Ck of kk) await this.openController(Ck).catch((kk => {
          console.warn("Could not open motion controller", kk), ek++
        }));
        return ek
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((kk => null !== (0, nk.d)(kk.vendorId, kk.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((kk => kk.kind))
      }
      forget(kk) {
        kk.device.removeEventListener("inputreport", kk.onReport), this.controllers.get(kk.device) === kk && this.controllers.delete(kk.device)
      }
      async openController(kk) {
        const ek = (0, nk.d)(kk.vendorId, kk.productId);
        if (!ek || !this.running || this.controllers.has(kk) || this.opening.has(kk)) return;
        this.opening.add(kk);
        let Ck = !1;
        try {
          kk.opened || await kk.open()
        } finally {
          this.opening.delete(kk), Ck = this.disconnectedWhileOpening.delete(kk)
        }
        if (Ck) return void kk.close().catch((kk => {
          console.debug("Could not close an unplugged motion controller", kk)
        }));
        if (!this.running) return;
        const Xk = {
          device: kk,
          kind: ek,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: kk => {
            this.onReport(Xk, kk)
          }
        };
        this.controllers.set(kk, Xk), kk.addEventListener("inputreport", Xk.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Xk)
        } catch (Sk) {
          console.warn(`Could not turn on motion for ${ek}`, Sk), this.controllers.get(kk) === Xk && (this.forget(Xk), this.onControllersChanged())
        }
      }
      async enableMotion(kk) {
        let {
          device: ek,
          kind: Ck
        } = kk;
        if ((0, nk.g)(Ck))
          for (const Xk of nk.x[Ck]) await ek.receiveFeatureReport(Xk).catch((kk => {
            console.debug(`Motion controller feature report ${Xk} unavailable`, kk)
          }));
        else
          for (let Xk = 0; Xk < 2; Xk++)
            for (const {
                subcommand: kk,
                args: Ck
              }
              of nk.y) await ek.sendReport(nk.B, (0, nk.c)(this.switchPacketCounter++, kk, Ck)), await new Promise((kk => {
              setTimeout(kk, 60)
            }))
      }
      onReport(kk, ek) {
        const Ck = (0, nk.q)(kk.kind, ek.reportId, ek.data, kk.device.productId);
        if (!Ck) return;
        const Xk = null === kk.lastEventMs ? 0 : (ek.timeStamp - kk.lastEventMs) / 1e3;
        kk.lastEventMs = ek.timeStamp;
        let Sk = Ck.dtSec;
        if (null !== Sk && Xk > 0 && (Sk = Math.max(.001, Math.min(.017, Xk / Ck.readings.length))), null === Sk && null !== Ck.sensorClock && (0, nk.g)(kk.kind)) {
          const ek = (0, nk.t)(kk.kind, kk.lastClock, Ck.sensorClock);
          kk.lastClock = Ck.sensorClock, Sk = 0 === ek ? null : ek
        }
        if (kk.lastReadingMs = ek.timeStamp, this.isPreferred(kk, ek.timeStamp))
          for (const wk of Ck.readings) {
            var Tk;
            this.sink(wk, null !== (Tk = Sk) && void 0 !== Tk ? Tk : Xk, `hid${kk.openedOrder}`)
          }
      }
      isPreferred(kk, ek) {
        const Ck = kk => 1e6 * nk.o[kk.kind] + kk.openedOrder;
        for (const Xk of this.controllers.values())
          if (Xk !== kk && ek - Xk.lastReadingMs < 500 && Ck(Xk) < Ck(kk)) return !1;
        return !0
      }
    }
    var Zk = Ck(116);
    const ak = () => DeviceMotionEvent,
      qk = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Zk.isMobile)(),
      bk = () => {
        var kk;
        const ek = null === (kk = window.screen.orientation) || void 0 === kk ? void 0 : kk.angle;
        return "number" === typeof ek ? ek : "number" === typeof window.orientation ? window.orientation : 0
      };
    class rk {
      constructor(kk, ek) {
        this.sink = kk, this.onStateChanged = ek, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((kk => {
            console.warn("Could not enable the motion sensor", kk)
          }))
        }, this.onMotion = kk => {
          const ek = kk.rotationRate;
          if (!ek || null === ek.alpha && null === ek.beta && null === ek.gamma) return;
          const Ck = null === this.lastEventMs ? 0 : (kk.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = kk.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: pk(ek, bk()),
            accel: null
          }, Ck, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof ak().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const kk = ak().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof kk) return void this.listen();
        let ek;
        this.disarmGestureRequest();
        try {
          ek = await kk.call(DeviceMotionEvent)
        } catch (Ck) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Ck
        }
        this.wanted && ("granted" === ek ? (this.granted = !0, this.listen()) : this.setState("denied"))
      }
      stop() {
        this.wanted = !1, this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), this.clearNoSensorTimer(), this.lastEventMs = null, this.setState("off")
      }
      armGestureRequest() {
        window.addEventListener("touchend", this.onGesture), window.addEventListener("click", this.onGesture)
      }
      disarmGestureRequest() {
        window.removeEventListener("touchend", this.onGesture), window.removeEventListener("click", this.onGesture)
      }
      listen() {
        this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), window.addEventListener("devicemotion", this.onMotion), this.setState("waiting"), this.clearNoSensorTimer(), this.noSensorTimer = setTimeout((() => {
          this.noSensorTimer = null, "waiting" === this.state && this.setState("noSensor")
        }), 3e3)
      }
      clearNoSensorTimer() {
        null !== this.noSensorTimer && (clearTimeout(this.noSensorTimer), this.noSensorTimer = null)
      }
      setState(kk) {
        this.state !== kk && (this.state = kk, this.onStateChanged())
      }
    }
    const Mk = "controllerGyroStatusChanged",
      jk = {
        rD: 0,
        zD: 0
      },
      Lk = kk => {
        var ek, Ck;
        return "undefined" === typeof document || (null === (ek = null === (Ck = document.featurePolicy) || void 0 === Ck ? void 0 : Ck.allowsFeature(kk)) || void 0 === ek || ek)
      };
    class zk {
      constructor() {
        this.processor = new lk, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = kk => {
          const ek = kk.gyroAiming && ik.h.hasConnectedPad();
          var Ck, Xk;
          ek !== this.phoneRunning && (this.phoneRunning = ek, ek ? null === (Ck = this.phone) || void 0 === Ck || Ck.start() : null === (Xk = this.phone) || void 0 === Xk || Xk.stop());
          if (kk.gyroAiming !== this.running) {
            var Sk, Tk;
            if (this.running = kk.gyroAiming, this.running) null === (Sk = this.hid) || void 0 === Sk || Sk.start().catch((kk => {
              console.warn("Could not open motion controllers", kk)
            }));
            else null === (Tk = this.hid) || void 0 === Tk || Tk.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Sk.k.Xd(Mk, this.getStatus())
        };
        const kk = (() => {
            var kk;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (kk = navigator.hid) && void 0 !== kk ? kk : null
          })(),
          ek = Lk("hid");
        this.hidBlocked = null !== kk && !ek, this.hid = kk && ek ? new fk(kk, ((kk, ek, Ck) => {
          this.lastHidReadingMs = performance.now(), this.feed(kk, ek, "player", Ck)
        }), this.publishStatus) : null;
        const Ck = Lk("accelerometer") && Lk("gyroscope");
        this.phoneBlocked = qk() && !Ck, this.phone = qk() && Ck ? new rk(((kk, ek, Ck) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(kk, ek, "local", Ck)
        }), this.publishStatus) : null, Sk.k.subscribe(Vk.f, this.syncWithSettings), ik.h.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Vk.j)()), this.publishStatus()
        })), this.syncWithSettings((0, Vk.j)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var kk, ek, Ck, Xk;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (kk = null === (ek = this.hid) || void 0 === ek ? void 0 : ek.getConnectedKinds()) && void 0 !== kk ? kk : [],
          phoneMotion: null !== (Ck = null === (Xk = this.phone) || void 0 === Xk ? void 0 : Xk.getState()) && void 0 !== Ck ? Ck : "off",
          padConnected: ik.h.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var kk;
        await (null === (kk = this.phone) || void 0 === kk ? void 0 : kk.requestPermission())
      }
      drainLookDelta() {
        const kk = performance.now();
        kk - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = kk;
        const ek = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Ck = (0, Vk.j)();
        return Ck.gyroAiming && (kk => {
          let {
            activation: ek,
            isHeld: Ck,
            useButton: Xk,
            gyroButton: Sk
          } = kk;
          return "always" === ek || Ck("aiming" === ek ? Xk : Sk)
        })({
          activation: Ck.gyroActivation,
          isHeld: kk => Gk.d.isButtonHeld(kk),
          useButton: (0, wk.g)("use"),
          gyroButton: Ck.gyroButton
        }) ? ((kk, ek) => ({
          rD: -kk.yawDeg * ek * dk,
          zD: -kk.pitchDeg * ek * dk
        }))(ek, Ck.gyroSensitivity) : jk
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(kk, ek) {
        this.feed(kk, ek, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(kk, ek, Ck, Xk) {
        this.source !== Xk && (this.processor.reset(), this.source = Xk);
        const Sk = this.processor.process(kk, ek, Ck);
        this.pendingYawDeg += Sk.yawDeg, this.pendingPitchDeg += Sk.pitchDeg
      }
    }
    let hk = null;
    const Dk = () => (hk || (hk = new zk), hk),
      Ek = () => {
        const [kk, ek] = (0, Xk.useState)((() => Dk().getStatus()));
        return (0, Tk.h)(Mk, ek), (0, Xk.useEffect)((() => {
          ek(Dk().getStatus())
        }), []), kk
      }
  },
  13818: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => Ak,
      c: () => Uk,
      d: () => Gk,
      g: () => Xk,
      i: () => ik,
      k: () => Vk,
      o: () => Yk,
      q: () => ck,
      t: () => Pk,
      x: () => lk,
      y: () => Rk
    });
    const Xk = kk => "dualShock4" === kk || "dualSense" === kk,
      Sk = 1356,
      Tk = 1406,
      wk = [{
        vendorId: Sk,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Sk,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Sk,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Sk,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Sk,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Tk,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Tk,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Tk,
        productId: 8199,
        kind: "joyConRight"
      }],
      ik = wk.map((kk => {
        let {
          vendorId: ek,
          productId: Ck
        } = kk;
        return {
          vendorId: ek,
          productId: Ck
        }
      })),
      Gk = (kk, ek) => {
        var Ck, Xk;
        return null !== (Ck = null === (Xk = wk.find((Ck => Ck.vendorId === kk && Ck.productId === ek))) || void 0 === Xk ? void 0 : Xk.kind) && void 0 !== Ck ? Ck : null
      },
      Vk = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Yk = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      dk = 2e3 / 32767,
      uk = 1 / 8192,
      Kk = 936 / 13371,
      Qk = (kk, ek, Ck) => ({
        x: kk.getInt16(ek, !0) * Ck,
        y: kk.getInt16(ek + 2, !0) * Ck,
        z: kk.getInt16(ek + 4, !0) * Ck
      }),
      Jk = kk => 0 === kk.x && 0 === kk.y && 0 === kk.z,
      Pk = (kk, ek, Ck) => null === ek ? null : "dualShock4" === kk ? 16 * (Ck - ek & 65535) / 3 / 1e6 : (Ck - ek >>> 0) / 3 / 1e6,
      xk = (kk, ek) => "joyConRight" === ek ? {
        x: kk.y,
        y: -kk.z,
        z: -kk.x
      } : {
        x: -kk.y,
        y: kk.z,
        z: -kk.x
      },
      ck = (kk, ek, Ck, Sk) => Xk(kk) ? ((kk, ek, Ck, Xk) => {
        const Sk = ((kk, ek, Ck) => "dualShock4" === kk ? 1 === ek && Ck >= 63 ? 0 : 17 === ek && Ck >= 65 ? 2 : null : 1 === ek && Ck >= 62 ? 0 : 49 === ek && Ck >= 63 ? 1 : null)(kk, ek, Ck.byteLength);
        if (null === Sk) return null;
        if (2976 === Xk && 1 === ek && 0 !== (4 & Ck.getUint8(30))) return null;
        const Tk = Sk + ("dualShock4" === kk ? 12 : 15),
          wk = Qk(Ck, Tk, dk),
          ik = Qk(Ck, Tk + 6, uk);
        return Jk(wk) && Jk(ik) ? null : {
          readings: [{
            gyro: wk,
            accel: ik
          }],
          dtSec: null,
          sensorClock: "dualShock4" === kk ? Ck.getUint16(Sk + 9, !0) : Ck.getUint32(Sk + 27, !0)
        }
      })(kk, ek, Ck, Sk) : ((kk, ek, Ck) => {
        if (48 !== ek && 49 !== ek || Ck.byteLength < 48) return null;
        const Xk = [];
        for (let Sk = 0; Sk < 3; Sk++) {
          const ek = Qk(Ck, 12 + 12 * Sk, 244e-6),
            Tk = Qk(Ck, 18 + 12 * Sk, Kk);
          if (Jk(Tk) && Jk(ek)) return null;
          Xk.push({
            gyro: xk(Tk, kk),
            accel: xk(ek, kk)
          })
        }
        return {
          readings: Xk,
          dtSec: .005,
          sensorClock: null
        }
      })(kk, ek, Ck),
      Ak = 1,
      yk = [0, 1, 64, 64, 0, 1, 64, 64],
      Uk = (kk, ek, Ck) => new Uint8Array([15 & kk, ...yk, ek, ...Ck]),
      Rk = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      lk = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  13075: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => zk,
      f: () => Wk,
      h: () => Rk,
      k: () => Kk.m,
      n: () => Ek,
      p: () => Dk,
      t: () => lk,
      u: () => sk,
      v: () => Kk.u,
      z: () => Kk.y,
      C: () => Hk,
      F: () => Kk.C,
      I: () => rk
    });
    var Xk = Ck(62),
      Sk = Ck(21),
      Tk = Ck(26),
      wk = Ck(1994),
      ik = Ck(1627),
      Gk = Ck(13047),
      Vk = Ck(13077),
      Yk = Ck(13022),
      dk = Ck(13011),
      uk = Ck(13085),
      Kk = Ck(1935),
      Qk = Ck(13020),
      Jk = Ck(13539),
      Pk = Ck(7501),
      xk = Ck(769);
    class ck {
      constructor(kk) {
        this.deps = kk, this.pads = new Map
      }
      observe(kk, ek, Ck) {
        if (!this.deps.touchOnly) return;
        const Xk = this.pads.get(ek.id);
        "proven" !== Xk && Ck ? (this.pads.set(ek.id, "proven"), void 0 !== Xk && this.deps.onReleased(ek, kk, kk.timestampMs - Xk)) : void 0 === Xk && (this.pads.set(ek.id, kk.timestampMs), this.deps.onHeld(ek, kk)), this.deps.setMayHide("proven" === this.pads.get(ek.id))
      }
    }
    const Ak = kk => kk.values.flatMap(((kk, ek) => kk >= Qk.N ? [String(ek)] : [])).join(",") || "none",
      yk = (kk, ek, Xk, Sk, Tk) => {
        const wk = (0, Kk.e)(),
          ik = document.visibilityState,
          Gk = document.hasFocus(),
          Vk = "held" === kk ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Ck(6394))), Promise.resolve().then((() => Ck(1644))), Promise.resolve().then((() => Ck(814)))]).then((Ck => {
          let [{
            logControllerHudHoldToGtag: Yk
          }, {
            logClientLineFromEveryPage: dk
          }, {
            siteUsed: uk
          }] = Ck;
          Yk(kk, ek.family, null === Tk ? void 0 : Math.round(Tk / 1e3)), dk(Vk, Uk(ek, Xk, Sk, Tk, wk, ik, Gk, uk))
        }), (() => {}))
      },
      Uk = (kk, ek, Ck, Xk, Sk, Tk, wk, ik) => {
        var Gk;
        const Vk = {
          pad_id: kk.id.slice(0, 120),
          pad_family: kk.family,
          pad_mapping: null !== (Gk = null === Ck || void 0 === Ck ? void 0 : Ck.mapping) && void 0 !== Gk ? Gk : "unread",
          pad_axes: Ck ? String(Ck.axes.length) : "unread",
          pad_buttons: Ck ? String(Ck.buttons.length) : "unread",
          pressed: Ak(ek),
          ms_since_touch: null === Sk ? "none" : String(Math.round(ek.timestampMs - Sk)),
          visibility: Tk,
          focused: String(wk),
          site: ik
        };
        return null !== Xk && (Vk.held_ms = String(Math.round(Xk))), Vk
      };
    const Rk = kk => !kk.repeat && !(0, Jk.d)(kk.key),
      lk = "PadHidesCursor";
    let pk = !1;
    const nk = kk => {
        kk !== pk && (pk = kk, document.documentElement.classList.toggle(lk, kk))
      },
      fk = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(kk) {
          let ek = !1,
            Ck = !1;
          kk.values.forEach(((kk, Xk) => {
            const Sk = kk >= (this.buttonsDown[Xk] ? Qk.Q : Qk.N);
            Sk && !this.buttonsDown[Xk] && (ek = !0, Ck = !0), this.buttonsDown[Xk] = Sk
          }));
          return [kk.leftStick, kk.rightStick].forEach(((kk, Xk) => {
            const Sk = this.stickAnchors[Xk];
            Math.hypot(kk.x, kk.y) < (Sk ? Qk.Q : .3) ? this.stickAnchors[Xk] = null : (!Sk || Math.hypot(kk.x - Sk.x, kk.y - Sk.y) >= .3) && (this.stickAnchors[Xk] = {
              x: kk.x,
              y: kk.y
            }, ek = !0, Ck ||= !Sk)
          })), ek && (this.lastActivityMs = kk.timestampMs), this.onlyMovedOn = ek && !Ck, ek
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(kk) {
          return !(kk - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((kk => kk)) || this.stickAnchors.some((kk => null !== kk)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((kk => null !== kk))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      Zk = (ak = () => dk.h.getActiveGamepad(), new ck({
        touchOnly: "touchOnly" === (0, xk.c)(),
        setMayHide: Kk.w,
        onHeld: (kk, ek) => {
          yk("held", kk, ek, ak(), null)
        },
        onReleased: (kk, ek, Ck) => {
          yk("released", kk, ek, ak(), Ck)
        }
      }));
    var ak;
    let qk = null,
      bk = !1;
    const rk = () => bk;
    let Mk = null,
      jk = !1,
      Lk = null;
    const zk = () => Lk;
    let hk = !1;
    const Dk = (kk, ek) => {
        if (!fk.observe(kk)) return !1;
        if (Zk.observe(kk, ek, fk.isStickOffRest()), hk && fk.wasOnlyMoveOn() && !(0, Kk.m)()) return !1;
        hk = !1, bk = !1;
        const Ck = !(0, Kk.m)();
        return Ck && (qk = kk, Lk = !pk && jk && Mk ? {
          ...Mk
        } : null), jk = !1, (0, Kk.u)("gamepad"), nk(!0), (0, uk.l)((0, Gk.m)()), Ck
      },
      Ek = kk => !(0, Kk.m)() || kk === qk,
      sk = () => {
        fk.reset()
      },
      Ik = () => {
        const kk = Sk.b.get("activeInputDevice"),
          ek = "gamepad" === kk ? dk.h.getActivePad() : null;
        return {
          device: kk,
          inGame: (0, ik.q)(),
          padMovesMouse: null !== ek && (0, Yk.h)(ek.id)
        }
      },
      tk = kk => {
        document.pointerLockElement ? Mk = null : (Mk ??= {
          x: 0,
          y: 0
        }, Mk.x = kk.clientX, Mk.y = kk.clientY)
      },
      Wk = () => {
        const kk = new Pk.d,
          ek = ek => {
            kk.reset(), hk = !1, (0, Kk.u)(ek)
          },
          Ck = kk => {
            if (kk.isTrusted) {
              if (kk instanceof KeyboardEvent) {
                if ((0, Kk.q)(kk), !Rk(kk)) return;
                bk = !0
              }
              if (kk instanceof PointerEvent && "touch" === kk.pointerType) return Mk = null, void ek("touch");
              kk instanceof PointerEvent && (tk(kk), jk = !0), ("pointerdown" !== kk.type || (kk => {
                let {
                  device: ek,
                  inGame: Ck,
                  padMovesMouse: Xk
                } = kk;
                return !("gamepad" === ek && Xk && Ck)
              })(Ik())) && ek("keyboardMouse")
            }
          },
          Xk = kk => {
            kk.isTrusted && (Mk = null, ek("touch"))
          },
          wk = kk => {
            kk.isTrusted && "touch" !== kk.pointerType && !kk.relatedTarget && (Mk = null)
          },
          ik = Ck => {
            if (!Ck.isTrusted || "touch" === Ck.pointerType) return;
            tk(Ck);
            const Xk = Ck.movementX || 0,
              Tk = Ck.movementY || 0;
            if (0 === Xk && 0 === Tk) return;
            if (jk = !0, nk(!1), "keyboardMouse" === Sk.b.get("activeInputDevice")) return;
            const wk = fk.isHolding(Ck.timeStamp),
              ik = Ik(),
              Gk = (kk => {
                let {
                  device: ek,
                  inGame: Ck,
                  padMovesMouse: Xk,
                  padHolding: Sk
                } = kk;
                return ("gamepad" !== ek || !Xk) && "keyboardMouse" !== ek && (Ck || !Sk)
              })({
                ...ik,
                inGame: ik.inGame && (0, Vk.f)(),
                padHolding: wk
              });
            Gk && kk.add(Xk, Tk, Ck.timeStamp) && (ek("keyboardMouse"), hk = fk.isStickOffRest())
          },
          Gk = kk => {
            nk("gamepad" === kk)
          },
          Yk = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Ck, Yk), window.addEventListener("pointerdown", Ck, Yk), window.addEventListener("wheel", Ck, Yk), window.addEventListener("touchstart", Xk, Yk), window.addEventListener("pointermove", ik, Yk), window.addEventListener("pointerout", wk, Yk);
        const dk = Tk.k.subscribe("appManagerUpdated|activeInputDevice", Gk);
        return Gk(Sk.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Ck, Yk), window.removeEventListener("pointerdown", Ck, Yk), window.removeEventListener("wheel", Ck, Yk), window.removeEventListener("touchstart", Xk, Yk), window.removeEventListener("pointermove", ik, Yk), window.removeEventListener("pointerout", wk, Yk), Mk = null, Tk.k.unsubscribe(dk), nk(!1)
        }
      },
      Hk = () => {
        const [kk, ek] = (0, Xk.useState)(Gk.m);
        return (0, wk.h)(Gk.b, (() => {
          ek((0, Gk.m)())
        })), (0, wk.h)(dk.e, (() => {
          ek((0, Gk.m)())
        })), kk
      }
  },
  13053: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk,
      g: () => Sk
    });
    const Xk = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Sk = kk => Xk.includes(kk)
  },
  13559: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      c: () => Xk
    });
    const Xk = "controllerOpenKeyboard",
      Sk = "controllerKeyboardVisible"
  },
  13700: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => xk,
      h: () => Uk,
      i: () => yk,
      l: () => Ak,
      o: () => Rk,
      s: () => lk
    });
    var Xk = Ck(156),
      Sk = Ck(62),
      Tk = Ck(1994),
      wk = Ck(1510),
      ik = Ck(26),
      Gk = Ck(34),
      Vk = Ck(13692);
    const Yk = "quickChatPhrases",
      dk = "quickChatCustomPhrasesChanged",
      uk = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Kk = kk => {
        if ("string" !== typeof kk) return null;
        const ek = kk.trim().slice(0, Xk.Gc).trim();
        return "" === ek || ek.startsWith("/") ? null : ek
      },
      Qk = kk => {
        const ek = {};
        if (!Array.isArray(kk)) return ek;
        for (const Ck of kk) {
          if (!Array.isArray(Ck)) continue;
          const kk = Vk.f.find((kk => uk[kk] === Ck[0])),
            Xk = Kk(Ck[1]);
          void 0 !== kk && null !== Xk && (ek[kk] = Xk)
        }
        return ek
      };
    let Jk = Qk(Gk.f.getItem(Yk));
    const Pk = () => {
      Jk = Qk(Gk.f.getItem(Yk))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (kk => {
      kk.key !== Gk.f.userKeyToStorageKey(Yk) && null !== kk.key || (Pk(), ik.k.Xd(dk, Jk))
    }));
    const xk = () => Jk,
      ck = kk => {
        Jk = kk;
        const ek = (kk => Vk.f.flatMap((ek => {
          const Ck = kk[ek];
          return void 0 === Ck ? [] : [
            [uk[ek], Ck]
          ]
        })))(kk);
        0 === ek.length ? Gk.f.removeItem(Yk) : Gk.f.setItem(Yk, ek), ik.k.Xd(dk, kk)
      },
      Ak = (kk, ek, Ck) => {
        const Xk = Kk(ek),
          Sk = {
            ...Jk
          };
        null === Xk || Xk === Ck ? delete Sk[kk] : Sk[kk] = Xk, Sk[kk] !== Jk[kk] && ck(Sk)
      },
      yk = kk => {
        if (void 0 !== Jk[kk]) {
          const ek = {
            ...Jk
          };
          delete ek[kk], ck(ek)
        }
      },
      Uk = () => {
        Object.keys(Jk).length > 0 && ck({})
      },
      Rk = () => (0, Tk.i)(dk, Jk),
      lk = () => {
        const {
          t: kk
        } = (0, wk.D)(), ek = Rk();
        return (0, Sk.useMemo)((() => Vk.f.map((Ck => {
          var Xk;
          return null !== (Xk = ek[Ck]) && void 0 !== Xk ? Xk : kk(Ck)
        }))), [kk, ek])
      }
  },
  13692: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Xk,
      g: () => Sk
    });
    const Xk = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Sk = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(kk) {
          return !(kk - this.lastSendMs < 2e3) && (this.lastSendMs = kk, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Tk = (kk, ek, Ck) => {
        if (!kk.startsWith("/")) return [];
        const Xk = [];
        for (let Sk = ek.length - 1; Sk >= 0 && Xk.length < Ck; Sk--) {
          const Ck = ek[Sk].trim();
          Ck.startsWith(kk) && Ck !== kk && !Xk.includes(Ck) && Xk.push(Ck)
        }
        return Xk
      }
  },
  13077: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      f: () => Yk,
      g: () => Gk,
      h: () => ik
    });
    var Xk = Ck(21),
      Sk = Ck(2251),
      Tk = Ck(7623);
    const wk = new Map,
      ik = (kk, ek) => (wk.has(kk) && console.warn(`Gameplay blocker "${kk}" registered twice; the newer one replaces it.`), wk.set(kk, ek), () => {
        wk.get(kk) === ek && wk.delete(kk)
      }),
      Gk = () => (0, Tk.f)(document.activeElement),
      Vk = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [ek, Ck] of wk)
          if (!kk.includes(ek) && Ck()) return ek;
        return null
      },
      Yk = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Xk.b.get("gameState") && (!(0, Sk.t)() && (!Gk() && null === Vk(kk)))
      }
  },
  13799: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk
    });
    var Xk = Ck(21),
      Sk = Ck(3187),
      Tk = Ck(1874),
      wk = Ck(1935),
      ik = Ck(7372);
    const Gk = async () => {
      if ((0, wk.m)()) {
        if (!0 !== await Tk.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== Xk.b.get("gameState")) return
      }
      const kk = await (0, ik.c)();
      "stay" !== kk && "inGame" === Xk.b.get("gameState") && ("save" === kk && (0, ik.g)(), (0, Sk.f)())
    }
  },
  13020: (kk, ek, Ck) => {
    Ck.d(ek, {
      $: () => Zk,
      B: () => Ak,
      C: () => qk,
      G: () => yk,
      H: () => xk,
      I: () => Pk,
      K: () => Vk,
      N: () => uk,
      Q: () => Kk,
      T: () => Sk,
      V: () => Xk,
      Z: () => Rk,
      b: () => rk,
      c: () => ak,
      d: () => Yk,
      db: () => bk,
      h: () => Gk,
      hb: () => Uk,
      l: () => ik,
      n: () => pk,
      q: () => ck,
      u: () => lk,
      y: () => Tk,
      z: () => dk
    });
    const Xk = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Sk = Xk.length,
      Tk = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Sk).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: kk
        }
      },
      wk = Object.fromEntries(Xk.map(((kk, ek) => [kk, ek]))),
      ik = kk => wk[kk],
      Gk = function(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Xk = Math.hypot(kk.x, kk.y);
        if (Xk <= ek) return {
          x: 0,
          y: 0
        };
        const Sk = Math.min(1, (Xk - ek) / Math.max(1e-4, Ck - ek));
        return {
          x: kk.x / Xk * Sk,
          y: kk.y / Xk * Sk
        }
      },
      Vk = ["exponential", "linear", "boost"],
      Yk = (kk, ek) => {
        const Ck = Math.hypot(kk.x, kk.y);
        if (0 === Ck) return {
          x: 0,
          y: 0
        };
        const Xk = ((kk, ek) => {
          const Ck = Math.max(0, Math.min(1, kk));
          return "linear" === ek ? Ck : Ck * Ck
        })(Ck, ek);
        return {
          x: kk.x / Ck * Xk,
          y: kk.y / Ck * Xk
        }
      },
      dk = .5,
      uk = .3,
      Kk = .2,
      Qk = ik("LT"),
      Jk = ik("RT"),
      Pk = kk => kk === Qk || kk === Jk,
      xk = (kk, ek) => {
        const Ck = ik(ek);
        return Pk(Ck) ? kk[Ck] > .35 : kk[Ck] >= dk
      },
      ck = (kk, ek) => kk.map(((kk, Ck) => Pk(Ck) ? ek[Ck] ? kk > .35 : kk >= .55 : kk >= dk)),
      Ak = ["Up", "Down", "Left", "Right"],
      yk = kk => Ak.includes(kk),
      Uk = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(kk.x, kk.y) < ek ? null : Math.abs(kk.x) > Math.abs(kk.y) ? kk.x > 0 ? "Right" : "Left" : kk.y > 0 ? "Down" : "Up"
      },
      Rk = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      lk = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      pk = ["default", "slow", "off"],
      nk = 800,
      fk = 250,
      Zk = (kk, ek) => "off" === ek ? null : "slow" === ek ? {
        initialDelayMs: Math.max(kk.initialDelayMs, nk),
        intervalMs: Math.max(kk.intervalMs, fk)
      } : kk;
    class ak {
      constructor(kk) {
        this.readTiming = kk, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(kk, ek) {
        return kk ? this.held ? !!(this.timing && ek >= this.nextFireMs) && (this.nextFireMs = ek + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = ek + (null !== (Ck = null === (Xk = this.timing) || void 0 === Xk ? void 0 : Xk.initialDelayMs) && void 0 !== Ck ? Ck : 0), !0) : (this.held = !1, !1);
        var Ck, Xk
      }
      reset() {
        this.held = !1
      }
    }
    const qk = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      bk = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class rk {
      constructor(kk) {
        this.timer = kk, this.direction = null
      }
      update(kk, ek) {
        return kk !== this.direction && (this.timer.reset(), this.direction = kk), this.timer.update(null !== kk, ek) ? kk : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13586: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      g: () => Tk
    });
    let Xk = -1 / 0;
    const Sk = () => {
        Xk = performance.now()
      },
      Tk = kk => performance.now() - Xk < kk
  },
  13544: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      h: () => Tk
    });
    var Xk = Ck(13047),
      Sk = Ck(13020);
    const Tk = kk => (0, Sk.$)(kk, (0, Xk.j)().buttonRepeat),
      wk = kk => new Sk.c((() => Tk(kk)))
  },
  13062: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      g: () => Tk,
      j: () => ik
    });
    var Xk = Ck(26),
      Sk = Ck(13047);
    const Tk = (kk, ek) => "OpenShop" === kk ? "shop" === ek : "OpenLobbyLeaderboard" !== kk || "leaderboard" === ek;
    let wk = !1;
    const ik = kk => {
        kk !== wk && (wk = kk, Xk.k.Xd(Sk.b, (0, Sk.j)()))
      },
      Gk = () => ((kk, ek) => "shop" === kk && ek ? "shop" : "leaderboard")((0, Sk.j)().leaderboardButton, wk)
  },
  13055: (kk, ek, Ck) => {
    Ck.d(ek, {
      $: () => ck,
      A: () => ik,
      B: () => Uk,
      F: () => uk,
      G: () => Kk,
      H: () => dk,
      K: () => yk,
      L: () => Vk,
      N: () => xk,
      O: () => fk,
      Q: () => Ak,
      T: () => Jk,
      U: () => Pk,
      Y: () => Qk,
      cb: () => bk,
      d: () => jk,
      e: () => zk,
      eb: () => Tk,
      f: () => Zk,
      fb: () => Rk,
      gb: () => Lk,
      hb: () => pk,
      i: () => wk,
      k: () => nk,
      m: () => lk,
      p: () => rk,
      s: () => Mk,
      u: () => Yk,
      w: () => Gk
    });
    var Xk = Ck(13041),
      Sk = Ck(13020);
    const Tk = {
        min: 25,
        max: 500,
        step: 5
      },
      wk = {
        min: 25,
        max: 100,
        step: 5
      },
      ik = {
        min: 0,
        max: .4,
        step: .01
      },
      Gk = {
        min: 25,
        max: 300,
        step: 5
      },
      Vk = {
        min: .5,
        max: 6,
        step: .1
      },
      Yk = (kk, ek) => {
        if (!Number.isFinite(kk)) return ek.min;
        const Ck = ek.min + Math.round((kk - ek.min) / ek.step) * ek.step,
          Xk = Math.min(ek.max, Math.max(ek.min, Ck));
        return Math.round(1e3 * Xk) / 1e3
      },
      dk = kk => `${Math.round(kk)}%`,
      uk = kk => dk(100 * kk),
      Kk = kk => `${kk.toFixed(1)}\xd7`,
      Qk = [{
        value: "auto",
        labelKey: "controller:settingsPromptAuto"
      }, {
        value: "xbox",
        labelKey: "controller:settingsPromptXbox"
      }, {
        value: "playstation",
        labelKey: "controller:settingsPromptPlayStation"
      }, {
        value: "nintendo",
        labelKey: "controller:settingsPromptNintendo"
      }, {
        value: "steamdeck",
        labelKey: "controller:settingsPromptSteamDeck"
      }, {
        value: "generic",
        labelKey: "controller:settingsPromptGeneric"
      }],
      Jk = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Pk = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      xk = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ck = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Ak = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      yk = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Uk = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Rk = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      lk = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      pk = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      nk = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      fk = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Zk = {
        jump: "controller:settingsActionJump",
        sneak: "controller:settingsActionSneak",
        sneakToggle: "controller:settingsActionSneakToggle",
        zoom: "controller:settingsActionZoom",
        sprint: "controller:settingsActionSprint",
        attack: "controller:settingsActionAttack",
        use: "controller:settingsActionUse",
        hotbarPrevious: "controller:settingsActionHotbarPrevious",
        hotbarNext: "controller:settingsActionHotbarNext",
        inventory: "controller:settingsActionInventory",
        actionButton: "controller:settingsActionActionButton",
        perspective: "controller:settingsActionPerspective",
        pickBlock: "controller:settingsActionPickBlock",
        drop: "controller:settingsActionDrop",
        emoteWheel: "controller:settingsActionEmoteWheel",
        chat: "controller:settingsActionChat",
        pause: "controller:settingsActionPause",
        leaderboard: "controller:settingsActionLeaderboard",
        menuConfirm: "controller:settingsActionMenuConfirm",
        menuBack: "controller:settingsActionMenuBack",
        menuTabPrevious: "controller:settingsActionMenuTabPrevious",
        menuTabNext: "controller:settingsActionMenuTabNext",
        menuPageUp: "controller:settingsActionMenuPageUp",
        menuPageDown: "controller:settingsActionMenuPageDown",
        menuSecondary: "controller:settingsActionMenuSecondary",
        menuToggleCursor: "controller:settingsActionMenuToggleCursor",
        inventoryPrimary: "controller:settingsActionInventoryPrimary",
        inventorySecondary: "controller:settingsActionInventorySecondary",
        inventoryQuickMove: "controller:settingsActionInventoryQuickMove",
        inventoryClose: "controller:settingsActionInventoryClose",
        inventoryPanelPrevious: "controller:settingsActionInventoryPanelPrevious",
        inventoryPanelNext: "controller:settingsActionInventoryPanelNext",
        inventoryDrop: "controller:settingsActionInventoryDrop",
        inventoryHotbarSwap: "controller:settingsActionInventoryHotbarSwap",
        keyboardType: "controller:settingsActionKeyboardType",
        keyboardBackspace: "controller:settingsActionKeyboardBackspace",
        keyboardSpace: "controller:settingsActionKeyboardSpace",
        keyboardCaretLeft: "controller:settingsActionKeyboardCaretLeft",
        keyboardCaretRight: "controller:settingsActionKeyboardCaretRight",
        keyboardShift: "controller:settingsActionKeyboardShift",
        keyboardSymbols: "controller:settingsActionKeyboardSymbols",
        keyboardSubmit: "controller:settingsActionKeyboardSubmit",
        keyboardClose: "controller:settingsActionKeyboardClose",
        keyboardChannel: "controller:settingsActionKeyboardChannel"
      },
      ak = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      qk = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      bk = Xk.f.map((kk => {
        let {
          group: ek,
          actions: Ck
        } = kk;
        const Xk = Ck.map((kk => ({
          kind: "action",
          action: kk
        })));
        return {
          titleKey: ak[ek],
          rows: "gameplay" === ek ? [...qk, ...Xk] : Xk
        }
      })),
      rk = Sk.V.filter((kk => "Home" !== kk)),
      Mk = 1e4;
    class jk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = kk, this.openButton = ek, this.accepts = Ck, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(kk, ek) {
        var Ck;
        this.updateIgnored(kk, ek);
        const Xk = ek - (null !== (Ck = this.startMs) && void 0 !== Ck ? Ck : ek) >= 250;
        for (const Sk of rk)
          if (Sk !== this.cancelButton && Xk && !this.ignoredUntilMs.has(Sk) && kk.wasPressed(Sk) && this.accepts(Sk)) return {
            kind: "bind",
            button: Sk
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (kk.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = ek
        }
        return null === this.cancelDownAtMs ? null : kk.isHeld(this.cancelButton) && ek - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : kk.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(kk) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (kk - this.cancelDownAtMs) / 700)
      }
      updateIgnored(kk, ek) {
        if (null === this.startMs) {
          this.startMs = ek;
          for (const ek of rk) kk.isDown(ek) && this.ignoredUntilMs.set(ek, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, ek + 250)
        }
        for (const [Ck, Xk] of this.ignoredUntilMs) {
          const Sk = kk.isDown(Ck);
          Xk === 1 / 0 ? Sk || Ck !== this.openButton ? Sk || this.ignoredUntilMs.delete(Ck) : this.ignoredUntilMs.set(Ck, ek + 250) : ek >= Xk ? this.ignoredUntilMs.delete(Ck) : Sk && this.ignoredUntilMs.set(Ck, 1 / 0)
        }
      }
    }
    const Lk = 6e3;
    class zk {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(kk, ek) {
        let {
          pressed: Ck,
          held: Xk
        } = kk;
        if (Ck) {
          const kk = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== kk && ek - kk < 1500 ? [...this.pressesAtMs, ek] : [ek], this.pressesAtMs.length >= 3) return 1
        }
        return Xk ? (this.downAtMs ??= ek, Math.min(1, (ek - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13623: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Kk,
      f: () => uk,
      g: () => Sk.h,
      i: () => Sk.k,
      j: () => Sk.m,
      m: () => Sk.n
    });
    var Xk = Ck(3346),
      Sk = Ck(1596);
    const Tk = kk => {
        const ek = [];
        let Ck = kk;
        for (; Ck && Ck !== document.body;) {
          const kk = getComputedStyle(Ck).zIndex;
          "auto" !== kk && ek.push(Number(kk) || 0), Ck = Ck.parentElement
        }
        return ek.reverse()
      },
      wk = (kk, ek) => {
        const Ck = ((kk, ek) => {
          const Ck = Math.max(kk.length, ek.length);
          for (let Tk = 0; Tk < Ck; Tk++) {
            var Xk, Sk;
            const Ck = (null !== (Xk = kk[Tk]) && void 0 !== Xk ? Xk : 0) - (null !== (Sk = ek[Tk]) && void 0 !== Sk ? Sk : 0);
            if (0 !== Ck) return Ck
          }
          return 0
        })(Tk(kk), Tk(ek));
        if (0 !== Ck) return Ck > 0;
        if (kk.contains(ek)) return !1;
        if (ek.contains(kk)) return !0;
        const Xk = kk.compareDocumentPosition(ek);
        return !!(Xk & Node.DOCUMENT_POSITION_PRECEDING) || !(Xk & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      ik = (kk, ek) => {
        var Ck;
        return null !== (Ck = wk(kk.root, ek.root)) && void 0 !== Ck ? Ck : kk.order > ek.order
      },
      Gk = (kk, ek) => ek.some((ek => !ek.contains(kk) && !kk.contains(ek) && !0 === wk(ek, kk)));
    let Vk = null,
      Yk = null,
      dk = -1;
    const uk = () => {
        var kk;
        const ek = null === (kk = document.timeline) || void 0 === kk ? void 0 : kk.currentTime,
          Ck = "number" === typeof ek ? ek : null;
        if (null !== Ck && Ck === Yk && dk === (0, Sk.b)()) return Vk;
        let Tk = null;
        const wk = [],
          uk = [...document.querySelectorAll("[data-pad-covers]")].filter(Xk.r);
        for (const Vk of (0, Sk.c)()) {
          const kk = Vk.getRoot(),
            ek = !!kk && (0, Xk.r)(kk) && !Gk(kk, uk);
          if (Vk.shown && !ek && wk.push(Vk), Vk.shown = ek, !kk || !ek) continue;
          const Ck = {
            layer: Vk,
            root: kk,
            order: Vk.order
          };
          Tk && !ik(Ck, Tk) || (Tk = Ck)
        }
        Vk = Tk, Yk = Ck, dk = (0, Sk.b)();
        for (const Xk of wk)(0, Sk.e)(Xk);
        return Vk
      },
      Kk = () => {
        const kk = uk();
        return !(null === kk || void 0 === kk || !kk.layer.close) && (kk.layer.close(), Yk = null, !0)
      }
  },
  13772: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(ek * kk.length))]
    }

    function Sk(kk) {
      return kk.toFixed(1)
    }
    Ck.d(ek, {
      c: () => Sk,
      d: () => Xk
    })
  },
  13763: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => Qk,
      H: () => Mk,
      I: () => qk,
      L: () => Kk,
      e: () => Pk,
      f: () => Jk,
      i: () => yk,
      j: () => hk,
      n: () => xk,
      q: () => jk,
      u: () => zk,
      v: () => pk,
      x: () => ck,
      z: () => Ak
    });
    var Xk = Ck(26),
      Sk = Ck(13770),
      Tk = Ck(13772),
      wk = Ck(2417);
    const ik = 40;
    let Gk = !1,
      Vk = null,
      Yk = null,
      dk = 0;

    function uk() {
      let kk = 0;
      return ek => {
        kk >= ik || (kk++, (0, wk.i)("frame", `${ek} at ${(0,Tk.c)(performance.now())} ms${kk===ik?" (last of these lines)":""}`))
      }
    }

    function Kk() {
      if (dk = 0, Gk) return;
      Gk = !0, document.hidden && (Vk = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Vk = performance.now(), Yk = null) : Yk = performance.now()
      }));
      const kk = uk();
      Xk.k.subscribe("cameraZoomSet", (ek => {
        0 === dk && ek > 0 ? kk(`zoom left first person (to ${ek.toFixed(1)})`) : dk > 0 && 0 === ek && kk("zoom back to first person"), dk = ek
      }));
      const ek = uk(),
        Ck = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Sk, Tk] of Object.entries(Ck)) Xk.k.subscribe(Sk, (() => {
        ek(`emote wheel asked for (${Tk})`)
      }))
    }

    function Qk(kk, ek, Ck) {
      (0, wk.n)("frame") && (0, wk.i)("frame", `${kk} prewarm ${ek} after ${Math.round(Ck)} ms, at ${(0,Tk.c)(performance.now())} ms`)
    }

    function Jk(kk, ek) {
      (0, wk.n)("frame") && (0, wk.i)("frame", `chat effect prewarm scope ${kk}, worn in the room: [${ek.join(", ")}], at ${(0,Tk.c)(performance.now())} ms`)
    }

    function Pk(kk, ek, Ck) {
      if ((0, wk.n)("frame")) {
        const Xk = "menu" === Ck ? "for the menu's tiles" : "for a player present";
        (0, wk.i)("frame", `chat effect prewarm drew ${kk} ${Xk} after ${Math.round(ek)} ms, at ${(0,Tk.c)(performance.now())} ms`)
      }
    }

    function xk(kk, ek, Ck) {
      (0, wk.n)("frame") && (0, wk.i)("frame", `emote wheel drawn closed (opacity ${Ck}) ${kk} after ${Math.round(ek)} ms, at ${(0,Tk.c)(performance.now())} ms`)
    }

    function ck(kk, ek, Ck) {
      (0, wk.n)("frame") && (0, wk.i)("frame", `join wait prewarm ${kk} ${ek} after ${Math.round(Ck)} ms, at ${(0,Tk.c)(performance.now())} ms`)
    }

    function Ak() {
      (0, wk.n)("frame") && (0, wk.i)("frame", `join wait prewarm off (joinWarm=off), at ${(0,Tk.c)(performance.now())} ms`)
    }

    function yk() {
      (0, wk.n)("frame") && (0, wk.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Tk.c)(performance.now())} ms`)
    }
    const Uk = 1e3,
      Rk = 5e3,
      lk = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function pk(kk) {
      var ek;
      lk.watching && (lk.frames++, lk.longestMs = Math.max(lk.longestMs, kk), null !== (ek = Zk) && void 0 !== ek && ek.tailOver && Lk())
    }
    let nk = "unknown",
      fk = null,
      Zk = null,
      ak = 0;

    function qk(kk) {
      nk = kk
    }

    function bk(kk) {
      return kk.join(",")
    }
    let rk = null;

    function Mk(kk) {
      rk = kk
    }

    function jk(kk, ek) {
      fk = {
        atMs: performance.now(),
        by: kk,
        slots: bk(ek)
      }
    }

    function Lk() {
      var kk;
      const ek = Zk;
      if (null === ek) return;
      Zk = null, null !== ek.timer && clearTimeout(ek.timer);
      const {
        longestMs: Ck,
        frames: Xk
      } = lk;
      lk.watching = !1;
      const Sk = performance.now(),
        Gk = null !== (kk = ek.closedMs) && void 0 !== kk ? kk : Sk,
        Vk = `to ${Math.round(Sk-Gk)} ms after its close ${Math.round(Gk-ek.openedMs)} ms in`,
        Yk = 0 === Xk ? "no drawn frames counted" : `longest frame ${(0,Tk.c)(Ck)} ms of ${Xk}`;
      ak++, (0, wk.i)("frame", `${ek.text}; ${Yk} ${Vk}${ak===ik?" (last of these lines)":""}`)
    }

    function zk(kk, ek, Ck) {
      var Xk;
      if (null === (Xk = rk) || void 0 === Xk || Xk(null === fk ? null : performance.now() - fk.atMs), null !== Zk && null === Zk.closedMs) return;
      if (Lk(), !(0, wk.n)("frame") || ak >= ik) return;
      const Gk = performance.now(),
        dk = (0, Sk.e)(),
        uk = [`emote wheel opened (${kk}) at ${(0,Tk.c)(Gk)} ms`];
      null === fk ? uk.push("never drawn before", null === dk ? "no render loss" : "a render loss before") : uk.push(`last drawn ${Math.round(Gk-fk.atMs)} ms before (${fk.by})`, fk.slots === bk(ek) ? "slots same" : "slots changed", null !== dk && dk >= fk.atMs ? "a render loss since" : "no render loss since"), uk.push(Ck ? "face drawn afresh" : "face same", function(kk) {
        return null === Vk ? "page not hidden since the frame topic started" : null === Yk ? `page hidden ${Math.round(kk-Vk)} ms before, not shown since` : `page last hidden ${Math.round(kk-Vk)} ms before (for ${Math.round(Yk-Vk)} ms)`
      }(Gk), `backend ${nk}`), Zk = {
        openedMs: Gk,
        closedMs: null,
        tailOver: !1,
        text: uk.join(", "),
        timer: null
      }, lk.longestMs = 0, lk.frames = 0, lk.watching = !0
    }

    function hk(kk) {
      jk("open", kk);
      const ek = Zk;
      null !== ek && null === ek.closedMs && (ek.closedMs = performance.now(), ek.timer = setTimeout((() => {
        ek.tailOver = !0, ek.timer = setTimeout(Lk, Rk)
      }), Uk))
    }
  },
  13630: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      e: () => Sk
    });
    var Xk = Ck(26);
    const Sk = "localBlockBroken";

    function Tk() {
      return {
        onPlayerChangeBlock(kk, ek, Ck, Tk, wk, ik) {
          "Air" === ik && Xk.k.Xd(Sk)
        }
      }
    }
  },
  13848: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      h: () => Gk
    });
    var Xk = Ck(21),
      Sk = Ck(1808),
      Tk = Ck(116);
    const wk = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function ik() {
      return (0, Tk.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Gk = new class {
      constructor(kk) {
        this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(kk, ek) {
        var Ck;
        if (!this.deps.enabled()) return;
        const Xk = wk[kk],
          Sk = null !== ek && void 0 !== ek ? ek : Xk.pattern;
        if (null === Sk) return void console.warn("No vibration pattern for", kk);
        const Tk = this.deps.now();
        Tk - this.lastAnyAt < 40 && Xk.priority < this.playingPriority || Tk - (null !== (Ck = this.lastAt.get(kk)) && void 0 !== Ck ? Ck : -1 / 0) < Xk.minGapMs || Tk < this.playingUntil && Xk.priority < this.playingPriority || (this.lastAt.set(kk, Tk), this.lastAnyAt = Tk, this.playingUntil = Tk + Sk.reduce(((kk, ek) => kk + ek), 0), this.playingPriority = Xk.priority, this.deps.vibrate(Sk))
      }
    }({
      vibrate: kk => {
        navigator.vibrate([...kk])
      },
      now: () => performance.now(),
      enabled: () => ik() && Xk.b.get("isTouchScreen") && Xk.b.get("clientEscMenuOptions").vibration && !(0, Sk.d)()
    })
  },
  13615: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(1559);

    function Sk(kk, ek) {
      var Ck, Sk;
      try {
        const Ck = (0, Xk.b)();
        if ("function" === typeof Ck) {
          const Xk = new Ck(kk, ek);
          if (Xk.type === kk) return Xk
        }
      } catch {}
      const Tk = document.createEvent("Event");
      return Tk.initEvent(kk, null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.bubbles) && void 0 !== Ck && Ck, null !== (Sk = null === ek || void 0 === ek ? void 0 : ek.cancelable) && void 0 !== Sk && Sk), Tk
    }
  },
  13683: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return !kk.hidden && (ek || !kk.isRewardedAd)
    }

    function Sk(kk) {
      return "object" === typeof kk ? kk.option : kk
    }

    function Tk(kk, ek) {
      var Ck;
      if ("dropdown" === (null === (Ck = kk.userInput) || void 0 === Ck ? void 0 : Ck.type) && "object" === typeof kk.userInput.dropdownOptions[0]) {
        for (const Ck of kk.userInput.dropdownOptions)
          if (Sk(Ck) === ek) return "object" === typeof Ck ? Ck.cost : kk.cost;
        console.error("Didn't find matching option for dropdown item. Item:", kk, "input:", ek)
      }
      return kk.cost
    }

    function wk(kk, ek, Ck) {
      var Xk;
      const Sk = null !== (Xk = Ck.excludedPlayers) && void 0 !== Xk ? Xk : [ek];
      return kk.filter((kk => !Sk.includes(kk)))
    }
    Ck.d(ek, {
      d: () => Tk,
      h: () => Sk,
      k: () => wk,
      m: () => Xk
    })
  },
  13097: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  13099: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  13104: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13109: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13112: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  13118: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13127: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  13133: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13141: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13150: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  13153: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  13155: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13159: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  13163: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13167: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13173: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13179: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  13185: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  13194: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  13197: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  13201: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  13207: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  13213: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13218: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  13223: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  13228: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  13237: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  13246: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13248: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13257: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13261: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13270: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13275: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13278: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13286: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13289: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13294: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13301: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13308: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13317: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13321: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13324: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13332: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13341: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13348: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13351: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13356: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13359: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13364: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13369: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13375: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13383: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13385: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13390: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13398: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13402: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13411: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13418: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13427: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13431: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13434: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13441: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13449: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13454: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13456: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13464: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13473: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13481: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13487: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13490: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13499: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13507: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13515: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13519: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13525: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13530: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);