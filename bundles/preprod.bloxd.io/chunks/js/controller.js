export const id = 38;
export const ids = [38];
export const modules = {
  11764: (II, JI, iI) => {
    var pI = {
      "./nintendo/A.svg": 11769,
      "./nintendo/B.svg": 11771,
      "./nintendo/Down.svg": 11773,
      "./nintendo/Home.svg": 11777,
      "./nintendo/LB.svg": 11786,
      "./nintendo/LS.svg": 11788,
      "./nintendo/LT.svg": 11796,
      "./nintendo/Left.svg": 11805,
      "./nintendo/LeftStick.svg": 11808,
      "./nintendo/Menu.svg": 11817,
      "./nintendo/RB.svg": 11822,
      "./nintendo/RS.svg": 11824,
      "./nintendo/RT.svg": 11828,
      "./nintendo/Right.svg": 11830,
      "./nintendo/RightStick.svg": 11834,
      "./nintendo/Up.svg": 11839,
      "./nintendo/View.svg": 11847,
      "./nintendo/X.svg": 11853,
      "./nintendo/Y.svg": 11856,
      "./playstation/A.svg": 11860,
      "./playstation/B.svg": 11868,
      "./playstation/Down.svg": 11877,
      "./playstation/Home.svg": 11882,
      "./playstation/LB.svg": 11891,
      "./playstation/LS.svg": 11895,
      "./playstation/LT.svg": 11902,
      "./playstation/Left.svg": 11907,
      "./playstation/LeftStick.svg": 11911,
      "./playstation/Menu.svg": 11918,
      "./playstation/RB.svg": 11926,
      "./playstation/RS.svg": 11933,
      "./playstation/RT.svg": 11937,
      "./playstation/Right.svg": 11940,
      "./playstation/RightStick.svg": 11945,
      "./playstation/Up.svg": 11949,
      "./playstation/View.svg": 11955,
      "./playstation/X.svg": 11960,
      "./playstation/Y.svg": 11964,
      "./steamdeck/A.svg": 11967,
      "./steamdeck/B.svg": 11975,
      "./steamdeck/Down.svg": 11982,
      "./steamdeck/Home.svg": 11988,
      "./steamdeck/LB.svg": 11992,
      "./steamdeck/LS.svg": 11998,
      "./steamdeck/LT.svg": 12004,
      "./steamdeck/Left.svg": 12013,
      "./steamdeck/LeftStick.svg": 12019,
      "./steamdeck/Menu.svg": 12027,
      "./steamdeck/RB.svg": 12032,
      "./steamdeck/RS.svg": 12041,
      "./steamdeck/RT.svg": 12045,
      "./steamdeck/Right.svg": 12047,
      "./steamdeck/RightStick.svg": 12049,
      "./steamdeck/Up.svg": 12054,
      "./steamdeck/View.svg": 12057,
      "./steamdeck/X.svg": 12060,
      "./steamdeck/Y.svg": 12068,
      "./xbox/A.svg": 12075,
      "./xbox/B.svg": 12082,
      "./xbox/Down.svg": 12085,
      "./xbox/Home.svg": 12093,
      "./xbox/LB.svg": 12102,
      "./xbox/LS.svg": 12107,
      "./xbox/LT.svg": 12113,
      "./xbox/Left.svg": 12120,
      "./xbox/LeftStick.svg": 12122,
      "./xbox/Menu.svg": 12125,
      "./xbox/RB.svg": 12133,
      "./xbox/RS.svg": 12140,
      "./xbox/RT.svg": 12148,
      "./xbox/Right.svg": 12152,
      "./xbox/RightStick.svg": 12158,
      "./xbox/Up.svg": 12164,
      "./xbox/View.svg": 12170,
      "./xbox/X.svg": 12177,
      "./xbox/Y.svg": 12186
    };

    function rI(II) {
      var JI = mI(II);
      return iI(JI)
    }

    function mI(II) {
      if (!iI.o(pI, II)) {
        var JI = new Error("Cannot find module '" + II + "'");
        throw JI.code = "MODULE_NOT_FOUND", JI
      }
      return pI[II]
    }
    rI.keys = function() {
      return Object.keys(pI)
    }, rI.resolve = mI, II.exports = rI, rI.id = 11764
  },
  12250: (II, JI, iI) => {
    function pI(II) {
      return !(!II.lobbyLeaderboardInfo && !II.lobbyManage)
    }
    iI.d(JI, {
      b: () => pI
    })
  },
  12286: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      f: () => mI,
      j: () => EI,
      k: () => wI
    });
    var pI = iI(2706);

    function rI() {
      var II, JI;
      return null !== (II = null === (JI = pI.d.get("_spectatorHud")) || void 0 === JI ? void 0 : JI.watchingId) && void 0 !== II ? II : null
    }

    function mI() {
      return null !== rI()
    }

    function EI(II) {
      return function() {
        mI() || II(...arguments)
      }
    }

    function gI(II, JI) {
      if (null === II || void 0 === II) return !1;
      const iI = rI();
      return null === iI ? JI(II) : `${II}` === `${iI}`
    }

    function wI(II) {
      let JI = rI();
      return pI.d.subscribe("_spectatorHud", (() => {
        const iI = rI();
        iI !== JI && (JI = iI, II(iI))
      }))
    }
  },
  11723: (II, JI, iI) => {
    iI.d(JI, {
      D: () => PI,
      e: () => EI,
      i: () => rI,
      k: () => mI,
      o: () => kI,
      q: () => xI,
      r: () => MI,
      u: () => gI,
      v: () => pI,
      z: () => eI
    });
    const pI = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      rI = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: pI
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      mI = {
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
      EI = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      gI = II => {
        var JI;
        return null !== (JI = EI.find((JI => JI.includes(II)))) && void 0 !== JI ? JI : [II]
      },
      wI = Object.fromEntries(rI.flatMap((II => {
        let {
          group: JI,
          actions: iI
        } = II;
        return iI.map((II => [II, JI]))
      }))),
      MI = II => wI[II],
      uI = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      xI = II => {
        var JI;
        return [MI(II), ...null !== (JI = uI[II]) && void 0 !== JI ? JI : []]
      },
      kI = new Set(["menu", "inventory", "keyboard"]),
      eI = {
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
      PI = new Set(["forward", "backward", "left", "right"])
  },
  11721: (II, JI, iI) => {
    iI.d(JI, {
      C: () => cI,
      E: () => qI,
      H: () => CI,
      I: () => uI,
      J: () => nI,
      K: () => AI,
      d: () => HI,
      g: () => ZI,
      j: () => kI,
      n: () => eI,
      o: () => bI,
      p: () => NI,
      s: () => FI,
      u: () => hI,
      y: () => VI
    });
    var pI = iI(11723),
      rI = iI(11730),
      mI = iI(11696),
      EI = iI(11739);
    const gI = II => {
        var JI, iI;
        return null !== (JI = null === (iI = pI.e.find((JI => {
          let [iI] = JI;
          return iI === II
        }))) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : II
      },
      wI = (II, JI) => {
        var iI;
        const rI = gI(JI);
        return null !== (iI = II[rI]) && void 0 !== iI ? iI : pI.k[rI]
      },
      MI = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((II => {
        let [JI, iI] = II;
        return [
          [JI, iI],
          [iI, JI]
        ]
      }))),
      uI = (II, JI) => null !== II && void 0 !== II ? II : "nintendo" === JI,
      xI = II => uI((0, rI.i)().swapConfirmBack, (0, rI.k)()) && MI.get(II) || II,
      kI = II => wI((0, rI.i)().bindings, xI(II)),
      eI = II => pI.k[gI(xI(II))],
      PI = Object.keys(pI.k),
      DI = II => "gameplay" === (0, pI.r)(II) ? ["gameplay"] : (0, pI.q)(II),
      LI = (II, JI) => {
        const iI = DI(JI);
        return DI(II).some((II => iI.includes(II)))
      },
      XI = (II, JI, iI) => {
        const rI = wI(II, JI),
          EI = new Set((0, pI.u)(JI)),
          MI = [...EI];
        for (let pI = MI.pop(); pI; pI = MI.pop())
          for (const JI of PI) {
            const mI = wI(II, JI);
            EI.has(JI) || mI !== iI && mI !== rI || !LI(pI, JI) || (EI.add(JI), MI.push(JI))
          }
        const uI = {
          ...II
        };
        for (const xI of EI) {
          const JI = wI(II, xI) === rI ? iI : rI,
            EI = (0, pI.q)(xI).some((II => pI.o.has(II)));
          if ((0, mI.A)(JI) && EI) return null;
          uI[gI(xI)] = JI
        }
        for (const mI of Object.keys(uI)) uI[mI] === pI.k[mI] && delete uI[mI];
        return uI
      },
      HI = (II, JI) => null !== XI((0, rI.i)().bindings, xI(II), JI),
      qI = (II, JI) => {
        if (kI(II) === JI) return !0;
        const iI = XI((0, rI.i)().bindings, xI(II), JI);
        return !!iI && ((0, rI.l)({
          bindings: iI
        }), !0)
      },
      hI = (II, JI) => {
        const iI = (0, pI.u)(JI);
        return PI.filter((JI => gI(JI) === JI && !iI.includes(JI) && wI(II, xI(JI)) !== kI(JI)))
      },
      ZI = ["southpaw", "triggersSwapped"],
      KI = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      yI = II => Object.keys(KI[II]),
      cI = (II, JI) => "southpaw" === II ? JI.swapSticks : yI(II).every((iI => wI(JI.bindings, iI) === KI[II][iI])),
      nI = (II, JI) => {
        const iI = (0, rI.i)();
        let mI = iI.bindings;
        for (const rI of yI(II)) {
          const iI = JI ? KI[II][rI] : pI.k[rI];
          if (mI = XI(mI, rI, iI), !mI) return !1
        }
        return (0, rI.l)({
          swapSticks: "southpaw" === II ? JI : iI.swapSticks,
          bindings: mI
        }), !0
      },
      CI = () => {
        (0, rI.l)({
          swapSticks: !1,
          bindings: {}
        })
      },
      FI = () => (0, rI.i)().swapSticks ? "RightStick" : "LeftStick",
      NI = () => (0, rI.i)().swapSticks ? "LeftStick" : "RightStick",
      AI = II => (0, rI.i)().swapSticks && (0, mI.A)(II),
      VI = II => AI(II) ? FI() : NI(),
      bI = II => {
        if (pI.D.has(II)) return FI();
        const JI = pI.z[II];
        return JI && ("leaderboard" !== JI || (0, EI.f)(II, (0, EI.d)())) ? kI(JI) : null
      }
  },
  11686: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      ControllerCategory: () => yg,
      ControllerGlyph: () => cr,
      ControllerRoot: () => KE,
      PadLobbyShortcuts: () => SE,
      PadSneakChip: () => AE,
      PadTooltip: () => bE,
      attachPressToContinue: () => UE,
      getBoundButton: () => uI.j,
      getControllerSettings: () => kI.i,
      getGlyphForNoaAction: () => uI.o,
      getInventoryCursorState: () => ng,
      getMenuShortcutButton: () => Ip,
      getPadGlyphIconName: () => CE,
      getPadGlyphIconUrl: () => FE,
      getPadRepeatTiming: () => DI.h,
      handOverPadFocus: () => Fg,
      hasActivePad: () => cg,
      isPadSteppingSlots: () => Cg
    });
    const pI = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var rI = iI(1566),
      mI = iI(1946),
      EI = iI(11694),
      gI = iI(88),
      wI = iI(12),
      MI = iI(19),
      uI = iI(11721),
      xI = iI(11746),
      kI = iI(11730),
      eI = iI(11750),
      PI = iI(11696),
      DI = iI(12199),
      LI = iI(12208),
      XI = iI(2327);
    const HI = (II, JI, iI) => Math.max(JI, Math.min(iI, II)),
      qI = II => Math.min(II.width, II.height) / 720,
      hI = II => Math.max(.15, II);
    class ZI {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(II, JI) {
        const iI = Math.hypot(II.x, II.y) >= (II => Math.max(.3, II))(JI);
        return this.locked ? (this.locked = iI, !1) : iI
      }
    }
    const KI = (II, JI) => {
        const iI = HI(JI.dtMs, 0, 100),
          pI = iI / 1e3,
          rI = qI(JI.viewport) * (JI.cursorSpeedPercent / 100),
          mI = (0, PI.h)(JI.stick, hI(JI.moveDeadzone)),
          EI = Math.hypot(mI.x, mI.y),
          gI = ((II, JI, iI) => {
            if (JI < .3) return 0;
            const pI = iI / 350;
            return JI >= .85 ? Math.min(1, II + pI) : Math.max(0, II - pI)
          })(II.speedRamp, EI, iI);
        let wI = II.x,
          MI = II.y;
        if (EI > 0) {
          const II = .45 + .55 * gI,
            iI = JI.context.overInteractive ? .45 : 1,
            uI = 1400 * (II => {
              const JI = HI(II, 0, 1);
              return .3 * JI + .7 * JI * JI
            })(EI) * rI * II * iI;
          wI += mI.x / EI * uI * pI, MI += mI.y / EI * uI * pI
        }
        const uI = Math.hypot(JI.dpad.x, JI.dpad.y);
        if (uI > 0) {
          const II = 500 * rI;
          wI += JI.dpad.x / uI * II * pI, MI += JI.dpad.y / uI * II * pI
        }
        const xI = JI.context.magnetTarget;
        if (xI && EI < .3 && 0 === uI) {
          const II = ((II, JI, iI, pI, rI) => {
            const mI = JI.x - II.x,
              EI = JI.y - II.y,
              gI = Math.hypot(mI, EI);
            if (0 === gI) return {
              x: 0,
              y: 0
            };
            const wI = Math.min(gI, rI * (1 - pI / .3));
            let MI = mI / gI * wI,
              uI = EI / gI * wI;
            if (pI > 0) {
              const II = iI.x / pI,
                JI = iI.y / pI,
                rI = MI * II + uI * JI;
              rI < 0 && (MI -= rI * II, uI -= rI * JI)
            }
            return {
              x: MI,
              y: uI
            }
          })({
            x: wI,
            y: MI
          }, xI, mI, EI, 120 * qI(JI.viewport) * pI);
          wI += II.x, MI += II.y
        }
        return {
          x: HI(wI, 0, Math.max(0, JI.viewport.width - 1)),
          y: HI(MI, 0, Math.max(0, JI.viewport.height - 1)),
          speedRamp: gI
        }
      },
      yI = II => {
        const JI = (0, PI.h)(II, .2);
        return 0 !== JI.x || 0 !== JI.y
      },
      cI = (II, JI) => {
        const iI = (0, PI.h)(II, .2),
          pI = Math.hypot(iI.x, iI.y);
        if (0 === pI) return {
          x: 0,
          y: 0
        };
        const rI = pI * pI * 1600,
          mI = HI(JI, 0, 100) / 1e3;
        return {
          x: iI.x / pI * rI * mI,
          y: iI.y / pI * rI * mI
        }
      },
      nI = (II, JI) => "y" === JI ? II.scrollHeight > II.clientHeight + 1 : II.scrollWidth > II.clientWidth + 1,
      CI = (II, JI) => {
        if (!nI(II, JI)) return !1;
        const iI = getComputedStyle(II),
          pI = "y" === JI ? iI.overflowY : iI.overflowX;
        return "auto" === pI || "scroll" === pI
      },
      FI = (II, JI, iI) => {
        for (let mI = II instanceof HTMLElement ? II : null !== (pI = null === II || void 0 === II ? void 0 : II.parentElement) && void 0 !== pI ? pI : null; mI; mI = mI.parentElement) {
          var pI;
          if (CI(mI, JI)) return mI;
          if (mI === iI) return null
        }
        if (iI) return null;
        const rI = document.scrollingElement;
        return rI instanceof HTMLElement && nI(rI, JI) ? rI : null
      },
      NI = new WeakMap,
      AI = (II, JI) => {
        const iI = performance.now(),
          pI = NI.get(II);
        if (pI && pI.axis === JI && iI - pI.atMs < 500 && (!pI.container || pI.container.isConnected)) return pI.container;
        const rI = VI(II, JI);
        return NI.set(II, {
          axis: JI,
          atMs: iI,
          container: rI
        }), rI
      },
      VI = (II, JI) => {
        let iI = CI(II, JI) ? II : null,
          pI = iI ? iI.clientWidth * iI.clientHeight : 0;
        for (const rI of II.querySelectorAll("*")) {
          const II = rI.clientWidth * rI.clientHeight;
          II > pI && CI(rI, JI) && (iI = rI, pI = II)
        }
        return iI
      },
      bI = (II, JI, iI) => "y" === JI ? iI < 0 ? II.scrollTop > 0 : II.scrollTop + II.clientHeight < II.scrollHeight - 1 : iI < 0 ? II.scrollLeft > 0 : II.scrollLeft + II.clientWidth < II.scrollWidth - 1,
      WI = (II, JI, iI) => {
        "y" === JI ? II.scrollBy({
          top: iI,
          behavior: "instant"
        }) : II.scrollBy({
          left: iI,
          behavior: "instant"
        })
      },
      GI = II => {
        if (!II || II === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const JI = II.getBoundingClientRect(),
          iI = Math.max(0, JI.left),
          pI = Math.max(0, JI.top);
        return new DOMRect(iI, pI, Math.min(window.innerWidth, JI.right) - iI, Math.min(window.innerHeight, JI.bottom) - pI)
      },
      jI = (II, JI) => II.left < JI.right && JI.left < II.right && II.top < JI.bottom && JI.top < II.bottom;
    var oI = iI(66),
      fI = iI(1427),
      sI = iI.n(fI),
      tI = iI(1453);
    let SI = 0,
      TI = !1;
    class dI {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(II) {
        this.element = II, this.shownKey = "", this.gap = null
      }
      show(II) {
        const JI = this.element;
        if (!JI) return;
        const iI = II ? this.keepOnScreen(JI, II) : null,
          pI = iI ? `${iI.left},${iI.top},${iI.width},${iI.height}` : "";
        if (pI === this.shownKey) return;
        const rI = "" === this.shownKey;
        this.shownKey = pI, JI.classList.toggle("Visible", null !== iI), iI && (JI.classList.toggle("Snap", rI), JI.style.width = `${iI.width}px`, JI.style.height = `${iI.height}px`, JI.style.transform = `translate(${iI.left}px, ${iI.top}px)`, rI && (JI.offsetWidth, JI.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(II, JI) {
        var iI;
        const pI = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!TI){TI=!0;const II=document.createElement("div");II.setAttribute("aria-hidden","true"),II.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(II),new ResizeObserver((()=>{SI++})).observe(II)}return String(SI)})()}`;
        (null === (iI = this.gap) || void 0 === iI ? void 0 : iI.key) !== pI && (this.gap = {
          px: parseFloat(getComputedStyle(II).paddingLeft) || 0,
          key: pI
        });
        const rI = this.gap.px + 2,
          mI = Math.max(JI.left, rI),
          EI = Math.max(JI.top, rI),
          gI = Math.min(JI.left + JI.width, window.innerWidth - rI),
          wI = Math.min(JI.top + JI.height, window.innerHeight - rI);
        return gI <= mI || wI <= EI ? JI : {
          left: mI,
          top: EI,
          width: gI - mI,
          height: wI - EI
        }
      }
    }
    const aI = II => {
      let {
        placer: JI,
        className: iI
      } = II;
      const pI = (0, oI.useCallback)((II => {
        JI.setElement(II)
      }), [JI]);
      return (0, tI.jsx)("div", {
        ref: pI,
        className: sI()("PadReticle", iI),
        "aria-hidden": !0
      })
    };
    var OI = iI(12216);
    const YI = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const RI = new class {
      constructor() {
        this.state = YI, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(II) {
        if (JI = this.state, iI = II, (JI.visible || iI.visible) && (JI.visible !== iI.visible || JI.x !== iI.x || JI.y !== iI.y || JI.pressed !== iI.pressed)) {
          var JI, iI;
          this.state = II;
          for (const JI of this.listeners) JI(II)
        }
      }
      hide() {
        this.set(YI)
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    };
    var QI = iI(12229);
    const UI = (II, JI) => {
        let {
          kind: iI,
          holding: pI,
          hasPress: rI,
          hasBack: mI,
          slotHasItem: EI
        } = JI;
        switch (II) {
          case "primary":
            return "slot" === iI ? "slotPrimary" : "recipe" === iI || "button" === iI ? rI ? "pressPrimary" : "click" : "textField" === iI ? "openKeyboard" : null;
          case "secondary":
            return "slot" === iI ? "slotSecondary" : "button" !== iI && "recipe" !== iI || !rI ? null : "pressSecondary";
          case "quickMove":
            return "slot" === iI && EI ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === iI && EI && !pI ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return pI ? "cancel" : mI ? "pressBack" : "close"
        }
      },
      lI = II => {
        const JI = [];
        if (II.hotbarPicking) return JI.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), JI.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), JI;
        if (II.holding) "slot" === II.kind ? (JI.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), JI.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === II.kind && JI.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), JI.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), JI.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), II.openButtonCloses && JI.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var iI;
          "slot" === II.kind && II.slotHasItem ? (JI.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), JI.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), JI.push({
            actions: ["inventoryQuickMove"],
            labelKey: II.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), JI.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), JI.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== II.kind && "recipe" !== II.kind || !II.pressHints ? "button" === II.kind || "recipe" === II.kind ? JI.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === II.kind && JI.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (II.pressHints.primary && JI.push({
            actions: ["inventoryPrimary"],
            labelKey: II.pressHints.primary
          }), II.pressHints.secondary && JI.push({
            actions: ["inventorySecondary"],
            labelKey: II.pressHints.secondary
          }));
          const pI = null === (iI = II.pressHints) || void 0 === iI ? void 0 : iI.back;
          pI && JI.push({
            actions: ["inventoryClose"],
            labelKey: pI
          });
          const rI = [];
          II.openButtonCloses && rI.push("inventory"), pI || rI.push("inventoryClose"), rI.length > 0 && JI.push({
            actions: rI,
            labelKey: "inventoryClose"
          })
        }
        return JI.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), II.hasCategories ? JI.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : II.hasList && JI.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), JI
      };
    var vI = iI(12237),
      zI = iI(3227);
    class BI {
      constructor(II) {
        this.probes = II, this.byContainer = new Map, this.byParent = new Map
      }
      find(II, JI) {
        const iI = FI(II, "y", JI);
        if (!iI) return null;
        let pI = this.byContainer.get(iI);
        return pI || (this.probes.push({
          element: iI,
          rect: pJ(iI.getBoundingClientRect())
        }), pI = {
          container: iI,
          box: GI(iI),
          group: iJ(iI)
        }, this.byContainer.set(iI, pI)), pI
      }
      findForParent(II, JI) {
        let iI = this.byParent.get(II);
        return void 0 === iI && (iI = this.find(II, JI), this.byParent.set(II, iI)), iI
      }
    }
    const IJ = new WeakMap;
    let JJ = 0;
    const iJ = II => {
        let JI = IJ.get(II);
        return JI || (JI = "el:" + JJ++, IJ.set(II, JI)), JI
      },
      pJ = II => ({
        left: II.left,
        top: II.top,
        width: II.width,
        height: II.height
      }),
      rJ = II => II.width > 0 && II.height > 0,
      mJ = (II, JI) => rJ(II) && II.left + II.width > 0 && II.top + II.height > 0 && II.left < JI.width && II.top < JI.height,
      EJ = (II, JI, iI) => {
        const pI = II.top + II.height / 2;
        return mJ(II, JI) && (!iI || pI >= iI.top && pI <= iI.bottom)
      },
      gJ = II => ({
        x: II.left + II.width / 2,
        y: II.top + II.height / 2
      }),
      wJ = (II, JI, iI) => II < 0 ? iI >= 0 ? 0 : JI - 1 : ((II + iI) % JI + JI) % JI,
      MJ = II => "Left" === II || "Right" === II,
      uJ = (II, JI, iI) => {
        const pI = MJ(iI),
          rI = pI ? II.top : II.left,
          mI = pI ? II.height : II.width,
          EI = pI ? JI.top : JI.left,
          gI = pI ? JI.height : JI.width,
          wI = Math.max(0, Math.max(EI - (rI + mI), rI - (EI + gI)));
        return mI > 1.5 * gI ? {
          gap: wI,
          offset: Math.max(0, EI - rI) + .1 * Math.max(0, rI - EI)
        } : {
          gap: wI,
          offset: Math.abs(EI + gI / 2 - (rI + mI / 2))
        }
      },
      xJ = (II, JI, iI) => {
        const pI = ((II, JI, iI) => {
          const pI = gJ(II),
            rI = gJ(JI),
            mI = MJ(iI) ? Math.min(II.width, JI.width) / 4 : Math.min(II.height, JI.height) / 4;
          switch (iI) {
            case "Right":
              return rI.x - pI.x >= mI ? Math.max(0, JI.left - (II.left + II.width)) : null;
            case "Left":
              return pI.x - rI.x >= mI ? Math.max(0, II.left - (JI.left + JI.width)) : null;
            case "Down":
              return rI.y - pI.y >= mI ? Math.max(0, JI.top - (II.top + II.height)) : null;
            case "Up":
              return pI.y - rI.y >= mI ? Math.max(0, II.top - (JI.top + JI.height)) : null
          }
        })(II, JI, iI);
        if (null === pI) return null;
        const rI = uJ(II, JI, iI);
        return pI + 3 * rI.gap + .5 * rI.offset
      },
      kJ = (II, JI) => JI.visible || null !== JI.scrollGroup && JI.scrollGroup === II.scrollGroup,
      eJ = (II, JI, iI, pI) => {
        let rI = null,
          mI = 1 / 0;
        for (const EI of JI) {
          if (EI.key === II.key || !kJ(II, EI) || !pI(EI)) continue;
          const JI = xJ(II.rect, EI.rect, iI);
          null !== JI && JI < mI && (rI = EI, mI = JI)
        }
        return rI
      },
      PJ = (II, JI, iI) => {
        const pI = eJ(II, JI, iI, (() => !0));
        if (!pI || MJ(iI) || null === II.scrollGroup || pI.scrollGroup === II.scrollGroup) return pI;
        const rI = eJ(II, JI, iI, (JI => 0 === uJ(II.rect, JI.rect, iI).gap));
        return null !== rI && void 0 !== rI ? rI : pI
      },
      DJ = (II, JI, iI) => {
        let pI = null,
          rI = 1 / 0;
        for (const mI of JI) {
          if (!mI.visible || iI && !iI(mI)) continue;
          const JI = gJ(mI.rect),
            EI = Math.hypot(JI.x - II.x, JI.y - II.y);
          EI < rI && (pI = mI, rI = EI)
        }
        return pI
      },
      LJ = II => {
        const {
          rect: JI,
          clip: iI
        } = II;
        if (!iI) return JI;
        const pI = Math.max(JI.left, iI.left),
          rI = Math.max(JI.top, iI.top);
        return {
          left: pI,
          top: rI,
          width: Math.min(JI.left + JI.width, iI.left + iI.width) - pI,
          height: Math.min(JI.top + JI.height, iI.top + iI.height) - rI
        }
      },
      XJ = (II, JI) => JI.x >= II.left && JI.x < II.left + II.width && JI.y >= II.top && JI.y < II.top + II.height,
      HJ = (II, JI) => {
        let iI = null,
          pI = 1 / 0;
        for (const rI of JI) {
          const JI = LJ(rI);
          (rI.visible || rI.clip) && XJ(JI, II) && (JI.width * JI.height < pI && (iI = rI, pI = JI.width * JI.height))
        }
        return iI
      },
      qJ = II => {
        let JI = null;
        for (const iI of II) {
          if (!iI.visible) continue;
          if (!JI) {
            JI = iI;
            continue
          }
          const II = Math.min(JI.rect.height, iI.rect.height) / 2,
            pI = iI.rect.top - JI.rect.top;
          (pI < -II || Math.abs(pI) <= II && iI.rect.left < JI.rect.left) && (JI = iI)
        }
        return JI
      },
      hJ = (II, JI, iI, pI, rI) => {
        const mI = rI % JI,
          EI = Math.floor(rI / JI);
        return {
          left: II.left + mI * iI,
          top: II.top + EI * pI,
          width: II.width,
          height: II.height
        }
      },
      ZJ = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      KJ = ".LazyLoadedItemWrapper",
      yJ = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      cJ = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      nJ = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      CJ = II => II.hasAttribute("data-inven-idx") ? "slot" : II.hasAttribute("data-recipe-key") ? "recipe" : II.hasAttribute("data-craft-ingredient") || (0, zI.t)(II) ? "info" : (0, OI.M)(II) ? "textField" : "button",
      FJ = (II, JI) => "slot" === JI ? Number(II.getAttribute("data-inven-idx")) : null,
      NJ = II => II.matches(KJ) ? II.querySelector(yJ) : II,
      AJ = II => {
        var JI, iI;
        return {
          element: II,
          recipe: null !== (JI = II && (null === (iI = NJ(II)) || void 0 === iI ? void 0 : iI.getAttribute("data-recipe-key"))) && void 0 !== JI ? JI : null
        }
      },
      VJ = II => {
        const JI = NJ(II);
        if (!JI) return {
          kind: "pending",
          idx: null
        };
        const iI = CJ(JI);
        return {
          kind: iI,
          idx: FJ(JI, iI)
        }
      },
      bJ = II => {
        const JI = [];
        for (const [iI, pI] of cJ) {
          II.matches(pI) && JI.push([iI, II]);
          for (const rI of II.querySelectorAll(pI)) JI.push([iI, rI])
        }
        return JI
      },
      WJ = (II, JI) => {
        for (const [iI, pI] of II)
          if (pI.contains(JI)) return iI;
        return "other"
      },
      GJ = (II, JI, iI, pI, rI, mI, EI, gI) => {
        var wI;
        const MI = II.children,
          uI = pJ(MI[0].getBoundingClientRect()),
          xI = [{
            element: MI[0],
            rect: uI
          }];
        if (mI.push(xI[0]), 0 === uI.width || 0 === uI.height) return;
        let kI = 1;
        for (; kI < MI.length && Math.abs(MI[kI].getBoundingClientRect().top - uI.top) < 1;) kI++;
        const eI = II => {
            const JI = {
              element: MI[II],
              rect: pJ(MI[II].getBoundingClientRect())
            };
            return mI.push(JI), xI.push(JI), JI.rect
          },
          PI = kI > 1 ? eI(1).left - uI.left : uI.width,
          DI = MI.length > kI ? eI(kI).top - uI.top : uI.height,
          LI = EI.find(II, JI);
        let XI = null;
        if (LI) {
          var HI;
          const {
            container: II,
            box: JI
          } = LI;
          XI = null !== (HI = gI.get(II)) && void 0 !== HI ? HI : null, XI || (XI = {
            top: II.scrollTop,
            left: II.scrollLeft,
            box: JI,
            viewport: pI,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, gI.set(II, XI)), XI.probes.push(...xI)
        }
        const qI = rI.length;
        for (let yI = 0; yI < MI.length; yI++) {
          var hI, ZI, KI;
          const II = MI[yI],
            JI = hJ(uI, kI, PI, DI, yI),
            mI = II.firstElementChild ? II.querySelector(yJ) : null,
            EI = mI ? CJ(mI) : "pending";
          rI.push({
            key: iJ(II),
            rect: JI,
            panel: iI,
            scrollGroup: null !== (hI = null === LI || void 0 === LI ? void 0 : LI.group) && void 0 !== hI ? hI : null,
            visible: EJ(JI, pI, null === LI || void 0 === LI ? void 0 : LI.box),
            clip: null !== (ZI = null === LI || void 0 === LI ? void 0 : LI.box) && void 0 !== ZI ? ZI : null,
            element: II,
            kind: EI,
            idx: mI ? FJ(mI, EI) : null,
            scrollContainer: null !== (KI = null === LI || void 0 === LI ? void 0 : LI.container) && void 0 !== KI ? KI : null
          })
        }
        null === (wI = XI) || void 0 === wI || wI.targets.push(...rI.slice(qI))
      },
      jJ = II => II instanceof Element && null !== II.closest(KJ),
      oJ = II => null !== II.scrollContainer && jJ(II.element);
    class fJ {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(II, JI, iI, pI) {
        this.latched = {
          source: II,
          focusKey: JI,
          sinceMs: iI,
          hold: {
            id: ++this.presses,
            holdMs: pI
          }
        }
      }
      update(II, JI, iI) {
        const pI = this.latched;
        return pI ? II && JI === pI.focusKey ? iI - pI.sinceMs < pI.hold.holdMs ? null : (this.latched = null, pI.source) : (this.latched = null, null) : null
      }
      getHold() {
        var II, JI;
        return null !== (II = null === (JI = this.latched) || void 0 === JI ? void 0 : JI.hold) && void 0 !== II ? II : null
      }
      reset() {
        this.latched = null
      }
    }
    var sJ = iI(12239);
    const tJ = {
        kind: "none"
      },
      SJ = II => ({
        x: II.clientX,
        y: II.clientY
      }),
      TJ = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class dJ {
      constructor() {
        this.hovered = tJ, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(II, JI, iI, pI, rI) {
        const mI = null !== JI ? {
            kind: "slot",
            idx: JI
          } : iI ? {
            kind: "element",
            element: iI
          } : tJ,
          EI = `${rI}|${Math.round(pI.clientX)},${Math.round(pI.clientY)}`,
          gI = (wI = this.hovered, MI = mI, "slot" === wI.kind && "slot" === MI.kind ? wI.idx === MI.idx : "element" === wI.kind && "element" === MI.kind ? wI.element === MI.element : wI.kind === MI.kind);
        var wI, MI;
        if (gI && EI === this.signature) return;
        const uI = !gI || rI !== this.holding || "" === this.signature;
        this.signature = EI, this.holding = rI, this.lastPoint = pI;
        const xI = this.hovered;
        if (this.hovered = mI, "slot" === mI.kind) return this.leaveElement(xI, null, pI), void(uI ? II.hover(mI.idx, pI) : II.moveTo(pI));
        if (gI) return void("element" === mI.kind ? (0, OI.t)(mI.element, mI.element, SJ(pI)) : II.hover(null, pI));
        II.hover(null, pI);
        const kI = "element" === mI.kind ? mI.element : null;
        "element" === xI.kind ? (0, OI.t)(xI.element, kI, SJ(pI)) : kI && (0, OI.t)(null, kI, SJ(pI))
      }
      invalidate() {
        this.signature = ""
      }
      clear(II) {
        const JI = this.hovered;
        this.hovered = tJ, this.signature = "", "none" !== JI.kind && (this.leaveElement(JI, null, this.lastPoint), II && "slot" === JI.kind && II.hover(null, this.lastPoint))
      }
      leaveElement(II, JI, iI) {
        "element" === II.kind && (0, OI.t)(II.element, JI, SJ(iI))
      }
    }
    class aJ {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(II, JI) {
        yI(II) && (this.lastTiltedMs = JI)
      }
      allowsClick(II) {
        return II - this.lastTiltedMs > 150
      }
    }
    class OJ {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(II) {
        return 0 !== (0, PI.h)(II, .2).y
      }
      step(II, JI, iI) {
        II !== this.container && (this.container = II, this.remainder = 0);
        const pI = cI(JI, iI).y;
        if (0 === pI) return this.remainder = 0, !1;
        const rI = this.remainder + pI,
          mI = Math.trunc(rI);
        if (this.remainder = rI - mI, 0 === mI) return !1;
        const EI = II.scrollTop;
        return II.scrollTop = EI + mI, II.scrollTop !== EI
      }
      current() {
        var II;
        return null !== (II = this.container) && void 0 !== II && II.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var YJ = iI(12243);
    const RJ = "[data-pad-inventory-default]",
      QJ = ".HotBarGameItemsContainer .InvenItem.Selected",
      UJ = {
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
      lJ = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      vJ = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      zJ = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      BJ = [...vJ, ...zJ],
      Ii = () => {
        return II = (0, uI.j)("inventory"), !BJ.map(uI.j).includes(II) && !(0, PI.A)(II);
        var II
      },
      Ji = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      ii = (II, JI) => {
        const iI = !(null === JI || void 0 === JI || !JI.isHolding());
        return function(II, JI) {
          const iI = II.find((II => II.visible && JI(II)));
          if (iI) return iI;
          for (var pI = arguments.length, rI = new Array(pI > 2 ? pI - 2 : 0), mI = 2; mI < pI; mI++) rI[mI - 2] = arguments[mI];
          for (const EI of rI) {
            const JI = qJ(II.filter(EI));
            if (JI) return JI
          }
          return qJ(II)
        }(II, (II => {
          const {
            element: JI
          } = II;
          return JI.matches(RJ) || null !== JI.querySelector(RJ) || JI.matches(QJ)
        }), (II => "slot" === II.kind ? iI || null !== II.idx && !(null === JI || void 0 === JI || !JI.hasItemAt(II.idx)) : "recipe" === II.kind || "pending" === II.kind), (II => "slot" === II.kind || "button" === II.kind))
      };
    class ri {
      constructor() {
        this.set = null, this.observer = new MutationObserver((II => {
          II.some((II => !jJ(II.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = II => {
          this.scrolled(II.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const II = [],
              JI = [];
            let iI = !1;
            const pI = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              rI = new Map,
              mI = new BI(JI);
            for (const xI of document.querySelectorAll(ZJ)) {
              const uI = bJ(xI);
              iI ||= null !== xI.querySelector(".CreativeCategoryTab");
              for (const iI of xI.querySelectorAll(`${KJ}:first-child`)) {
                const EI = iI.parentElement;
                GJ(EI, xI, WJ(uI, EI), pI, II, JI, mI, rI)
              }
              for (const iI of xI.querySelectorAll(yJ)) {
                var EI, gI, wI, MI;
                if (iI.closest(KJ) || iI.closest("[data-pad-ignore]")) continue;
                const kI = null === (EI = iI.parentElement) || void 0 === EI ? void 0 : EI.closest(yJ);
                if (kI && xI.contains(kI)) continue;
                const eI = CJ(iI),
                  PI = FJ(iI, eI);
                if (-1 === PI) continue;
                const DI = pJ(iI.getBoundingClientRect());
                JI.push({
                  element: iI,
                  rect: DI
                });
                const LI = mI.findForParent(iI.parentElement, xI),
                  XI = LI && !rI.has(LI.container) ? LI : null;
                (XI ? rJ(DI) : mJ(DI, pI)) && II.push({
                  key: iJ(iI),
                  rect: DI,
                  panel: WJ(uI, iI),
                  scrollGroup: null !== (gI = null === XI || void 0 === XI ? void 0 : XI.group) && void 0 !== gI ? gI : null,
                  visible: EJ(DI, pI, null === XI || void 0 === XI ? void 0 : XI.box),
                  clip: null !== (wI = null === XI || void 0 === XI ? void 0 : XI.box) && void 0 !== wI ? wI : null,
                  element: iI,
                  kind: eI,
                  idx: PI,
                  scrollContainer: null !== (MI = null === XI || void 0 === XI ? void 0 : XI.container) && void 0 !== MI ? MI : null
                })
              }
            }
            for (const [xI, kI] of rI) kI.holdsOthers = JI.some((II => II.element !== xI && xI.contains(II.element) && !II.element.closest(KJ)));
            const uI = new Map;
            for (const xI of II) uI.set(xI.element, xI);
            return {
              targets: II,
              byElement: uI,
              hasCategories: iI,
              probes: JI,
              scrollers: rI
            }
          })(), this.observer.disconnect();
          for (const II of document.querySelectorAll(ZJ)) this.observer.observe(II, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(II) {
        !this.set || II instanceof Element && ((II, JI) => {
          const iI = II.scrollers.get(JI);
          if (!iI || iI.holdsOthers || JI.scrollLeft !== iI.left) return !1;
          const pI = JI.scrollTop - iI.top;
          if (0 === pI) return !0;
          iI.top = JI.scrollTop;
          for (const rI of iI.probes) rI.rect.top -= pI;
          for (const rI of iI.targets) rI.rect.top -= pI, rI.visible = EJ(rI.rect, iI.viewport, iI.box);
          return !0
        })(this.set, II) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((II => {
          return JI = II.rect, iI = II.element.getBoundingClientRect(), !(JI.left === iI.left && JI.top === iI.top && JI.width === iI.width && JI.height === iI.height);
          var JI, iI
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const mi = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(PI.x.map((II => [II, (0, DI.d)(PI.y)]))), this.stickRepeat = new PI.c((0, DI.d)(PI.Z)), this.pageUpTimer = (0, DI.d)(PI.T), this.pageDownTimer = (0, DI.d)(PI.T), this.stickGate = new ZI, this.pointer = null, this.activePress = null, this.dropLatch = new fJ, this.scroller = new OJ, this.scrollStickClick = new aJ, this.hover = new dJ, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new dI, this.targets = new ri, this.hasCategories = !1, this.wasShowing = !1, this.state = sJ.c, this.isActive = () => (0, vI.l)(), this.isShowing = () => "inventory" === xI.b.getActiveConsumerName() && (0, eI.n)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, vI.h)()), (0, vI.l)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var II;
            this.reopenSlotIdx = null !== (II = this.focused ? VJ(this.focused).idx : null) && void 0 !== II ? II : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, vI.v)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = II => {
            (0, gI.unstable_batchedUpdates)((() => {
              this.frame(II)
            }))
          }, this.shouldBlockRealPointer = II => II.isTrusted && !(0, XI.q)(II) && this.isShowing(), this.noteRealPointer = II => {
            II instanceof MouseEvent && II.isTrusted && !(0, XI.q)(II) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = II.clientX, this.lastRealPointer.y = II.clientY)
          }, this.wakePressActs = II => {
            var JI;
            return II === (0, uI.j)("inventoryClose") ? !(null !== (JI = (0, vI.h)()) && void 0 !== JI && JI.isHolding()) : !(II !== (0, uI.j)("inventory") || !Ii()) || ((0, PI.A)(II) ? this.isNavButton(II) : zJ.some((JI => (0, uI.j)(JI) === II)))
          }
        }
        frame(II) {
          var JI, iI, pI, rI, mI;
          const EI = (0, vI.h)();
          if (!(0, eI.n)()) return void(this.wasShowing && (this.endInteraction(EI), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), II.wokeDevice && this.focusWakePointer(!(null === EI || void 0 === EI || !EI.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, kI.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const gI = performance.now();
          this.handleNavigation(II, gI), this.handlePanels(II), this.handlePaging(II, gI), this.handleScroll(II), this.handleButtons(II, gI, EI), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const wI = this.ensureFocus(),
            MI = this.focusContext(EI);
          this.ring.show(wI);
          const xI = "slot" === MI.kind ? MI.idx : null,
            PI = null !== (JI = null === (iI = MI.actionElement) || void 0 === iI ? void 0 : iI.querySelector(".DoCraftItem")) && void 0 !== JI ? JI : MI.actionElement;
          this.pointer ? (this.hover.sync(EI, xI, PI, ((II, JI) => {
            const iI = JI ? TJ() : 0;
            return {
              clientX: II.x - iI,
              clientY: II.y - iI
            }
          })(this.pointer, MI.holding), MI.holding), RI.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: II.isHeld((0, uI.j)("inventoryPrimary"))
          })) : wI && this.focused && this.hover.sync(EI, xI, PI, ((II, JI) => {
            if (!JI) return {
              clientX: II.left + II.width - 10,
              clientY: II.top + II.height / 2 - 10
            };
            const iI = TJ();
            return {
              clientX: II.left + II.width / 2 - iI,
              clientY: II.top + II.height / 2 - iI
            }
          })(wI, MI.holding), MI.holding), this.publishState({
            showing: !0,
            kind: MI.kind,
            holding: MI.holding,
            slotHasItem: MI.slotHasItem,
            pressHints: null !== (pI = null === (rI = MI.press) || void 0 === rI ? void 0 : rI.hints) && void 0 !== pI ? pI : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && oJ(this.focusTarget),
            openButtonCloses: Ii(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === MI.kind && !(null === (mI = MI.actionElement) || void 0 === mI || !mI.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(II) {
          var JI;
          const iI = (0, eI.e)();
          if (!iI) return;
          this.targets.revalidate();
          const pI = this.getTargets().targets;
          this.setFocus(null !== (JI = HJ(iI, pI)) && void 0 !== JI ? JI : II ? DJ(iI, pI, (II => {
            let {
              rect: JI
            } = II;
            const pI = Math.max(JI.left - iI.x, 0, iI.x - (JI.left + JI.width)),
              rI = Math.max(JI.top - iI.y, 0, iI.y - (JI.top + JI.height));
            return Math.hypot(pI, rI) <= Math.min(JI.width, JI.height) / 2
          })) : null, !1), "cursor" === (0, kI.i)().inventoryNavigation && (this.pointer = {
            x: iI.x,
            y: iI.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const II = this.lastRealPointer;
          if (!II || "keyboardMouse" !== wI.d.get("activeInputDevice")) return;
          const JI = document.elementFromPoint(II.x, II.y);
          JI && (0, OI.t)(null, JI, II)
        }
        endInteraction(II) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const JI of this.dpadTimers.values()) JI.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(II), this.ring.hide(), this.releasePointer(), this.publishState(sJ.c)
        }
        getTargets() {
          const II = this.targets.get();
          return this.hasCategories = II.hasCategories, II
        }
        currentTarget() {
          var II;
          return this.focused && null !== (II = this.getTargets().byElement.get(this.focused)) && void 0 !== II ? II : null
        }
        readFocusRect() {
          const II = this.focused;
          if (null === II || void 0 === II || !II.isConnected || !II.closest(ZJ)) return null;
          const JI = II.getBoundingClientRect();
          return JI.width > 0 && JI.height > 0 ? {
            left: JI.left,
            top: JI.top,
            width: JI.width,
            height: JI.height
          } : null
        }
        ensureFocus() {
          const II = this.readFocusRect();
          if (II || this.pointer) return II;
          const {
            targets: JI,
            byElement: iI
          } = this.getTargets();
          let pI = null,
            rI = !1;
          if (this.lastRect) pI = DJ(gJ(this.lastRect), JI);
          else {
            var mI, EI;
            const II = ((II, JI) => {
                const iI = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return iI ? ii(II.filter((II => iI.contains(II.element))), JI) : null
              })(JI, (0, vI.h)()),
              gI = JI.find((II => null !== II.idx && II.idx === this.reopenSlotIdx)),
              wI = document.querySelector(QJ);
            rI = null !== II || void 0 !== gI, pI = null !== (mI = null !== (EI = null !== II && void 0 !== II ? II : gI) && void 0 !== EI ? EI : wI && iI.get(wI)) && void 0 !== mI ? mI : qJ(JI)
          }
          return this.setFocus(pI, rI), this.lastRect
        }
        setFocus(II) {
          let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          II && (this.focused = II.element, this.focusTarget = II, this.panelMemory.set(II.panel, II.element), JI && II.scrollContainer && ((II, JI) => {
            const iI = II.getBoundingClientRect(),
              pI = GI(JI),
              rI = JI.scrollTop;
            return iI.top < pI.top ? JI.scrollTop -= pI.top - iI.top : iI.bottom > pI.bottom && (JI.scrollTop += iI.bottom - pI.bottom), JI.scrollTop !== rI
          })(II.element, II.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, kI.i)().inventoryNavigation) {
              if (this.lastRect) {
                const II = gJ(this.lastRect);
                this.pointer = {
                  x: II.x,
                  y: II.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const II = this.lastRect ? gJ(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: II.x,
            y: II.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, RI.hide()
        }
        hoverAtPointer() {
          var II;
          const JI = HJ(this.pointer, this.getTargets().targets);
          this.focusTarget = JI, (null === JI || void 0 === JI ? void 0 : JI.element) !== this.focused && (this.focused = null !== (II = null === JI || void 0 === JI ? void 0 : JI.element) && void 0 !== II ? II : null, JI && (this.panelMemory.set(JI.panel, JI.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(II, JI) {
          const iI = this.focusTarget,
            pI = iI && (0, kI.i)().cursorMagnetism ? gJ(LJ(iI)) : null;
          this.pointer = KI(this.pointer, {
            stick: II.leftStick,
            moveDeadzone: (0, kI.i)().moveDeadzone,
            dpad: JI,
            dtMs: II.dtMs,
            cursorSpeedPercent: (0, kI.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: pI
            }
          })
        }
        move(II) {
          this.targets.revalidate();
          const JI = this.currentTarget();
          JI && this.setFocus(PJ(JI, this.getTargets().targets, II))
        }
        step(II) {
          const JI = this.pointer;
          if (JI && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((II, JI, iI) => {
            var pI;
            const rI = {
              key: "",
              rect: {
                left: II.x,
                top: II.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (pI = PJ(rI, JI, iI)) && void 0 !== pI ? pI : DJ(II, JI)
          })(JI, this.getTargets().targets, II));
          this.move(II)
        }
        isNavButton(II) {
          return !vJ.some((JI => (0, uI.j)(JI) === II)) && !(II === (0, uI.j)("inventory") && Ii())
        }
        handleNavigation(II, JI) {
          const iI = (0, kI.i)().inventoryNavigation,
            pI = {
              x: 0,
              y: 0
            };
          let rI = null;
          for (const wI of PI.x) {
            const mI = this.isNavButton(wI) && II.isHeld(wI);
            mI && (pI.x += UJ[wI].x, pI.y += UJ[wI].y), this.dpadTimers.get(wI).update(mI, JI) && "cursor" !== iI && (rI ??= wI)
          }
          const mI = this.stickGate.update(II.leftStick, (0, kI.i)().moveDeadzone);
          if (rI && (this.step(rI), this.stickGate.lock()), "slot" !== iI) {
            const JI = ((II, JI, iI, pI) => "hybrid" !== II ? "cursor" === II : !pI && (JI || iI))(iI, null !== this.pointer, mI, null !== rI);
            return JI && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(II, "cursor" === iI ? pI : {
              x: 0,
              y: 0
            }))
          }
          const EI = (0, PI.h)(II.leftStick, (0, kI.i)().moveDeadzone),
            gI = this.stickRepeat.update(mI ? (0, PI.bb)(EI) : null, JI);
          gI && this.move(gI)
        }
        applyCategoryPlace() {
          const II = this.placeAfterCategory;
          if (!II) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const JI = DJ(gJ(II.rect), this.getTargets().targets, (JI => JI.scrollGroup === II.scrollGroup));
          this.setFocus(JI, !1)
        }
        applyFocusRequest() {
          const II = (0, vI.v)();
          II && (this.targets.invalidate(), this.setFocus((0, vI.d)(this.getTargets().targets, II)))
        }
        handlePanels(II) {
          var JI, iI, pI;
          const rI = II.wasPressed((0, uI.j)("inventoryPanelPrevious")),
            mI = II.wasPressed((0, uI.j)("inventoryPanelNext"));
          if (!rI && !mI) return;
          const {
            targets: EI
          } = this.getTargets(), gI = (wI = ((II, JI) => {
            const iI = [];
            for (const rI of II) rI.visible && !iI.includes(rI.panel) && iI.push(rI.panel);
            const pI = II => {
              const pI = JI.indexOf(II);
              return -1 === pI ? JI.length + iI.indexOf(II) : pI
            };
            return iI.sort(((II, JI) => pI(II) - pI(JI)))
          })(EI, nJ), MI = null !== (JI = null === (iI = this.focusTarget) || void 0 === iI ? void 0 : iI.panel) && void 0 !== JI ? JI : null, xI = mI ? 1 : -1, 0 === wI.length ? null : wI[wJ(null === MI ? -1 : wI.indexOf(MI), wI.length, xI)]);
          var wI, MI, xI;
          if (null === gI) return;
          const kI = this.panelMemory.get(gI),
            eI = EI.filter((II => II.panel === gI)),
            PI = null !== (pI = eI.find((II => II.element === kI && II.visible))) && void 0 !== pI ? pI : ii(eI, (0, vI.h)());
          this.setFocus(PI)
        }
        handlePaging(II, JI) {
          const iI = (0, uI.j)("menuPageUp"),
            pI = (0, uI.j)("menuPageDown"),
            rI = this.pageUpTimer.update(II.isHeld(iI), JI),
            mI = this.pageDownTimer.update(II.isHeld(pI), JI);
          if (!rI && !mI) return;
          const EI = mI ? 1 : -1;
          if (!II.wasPressed(mI ? pI : iI) && this.hasCategories) return;
          if ((II => {
              const JI = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === JI.length) return !1;
              const iI = JI.findIndex((II => II.classList.contains("Selected"))),
                pI = JI[wJ(iI, JI.length, II)];
              return (0, OI.p)(pI, (0, OI.B)(pI)), !0
            })(EI)) {
            var gI, wI;
            this.targets.invalidate();
            const II = null !== (gI = null === (wI = this.focusTarget) || void 0 === wI ? void 0 : wI.scrollGroup) && void 0 !== gI ? gI : null,
              JI = this.readFocusRect();
            return void(this.placeAfterCategory = null !== II && JI && !this.pointer ? {
              rect: JI,
              scrollGroup: II
            } : null)
          }
          const {
            targets: MI
          } = this.getTargets(), xI = this.currentTarget(), kI = xI && oJ(xI) ? xI : MI.find((II => oJ(II) && II.visible));
          if (!kI) return;
          const eI = ((II, JI, iI, pI) => {
            if (null === II.scrollGroup) return null;
            const rI = gJ(II.rect),
              mI = rI.x,
              EI = rI.y + ("Down" === iI ? pI : -pI);
            let gI = null,
              wI = 1 / 0;
            for (const MI of JI) {
              if (MI.scrollGroup !== II.scrollGroup || MI.key === II.key) continue;
              const JI = gJ(MI.rect);
              if ("Down" === iI ? JI.y <= rI.y : JI.y >= rI.y) continue;
              const pI = Math.hypot(JI.x - mI, JI.y - EI);
              pI < wI && (gI = MI, wI = pI)
            }
            return gI
          })(kI, MI, EI > 0 ? "Down" : "Up", kI.scrollContainer.clientHeight);
          this.setFocus(null !== eI && void 0 !== eI ? eI : kI)
        }
        handleScroll(II) {
          var JI, iI, pI, rI, mI, EI;
          if (!this.scroller.isScrolling(II.rightStick)) return void this.scroller.reset();
          const {
            targets: gI
          } = this.getTargets(), wI = this.pointer, MI = !wI && this.focusTarget && oJ(this.focusTarget) ? this.focusTarget.scrollContainer : null, uI = wI && (null === (JI = gI.find((II => II.clip && XJ(II.clip, wI)))) || void 0 === JI ? void 0 : JI.scrollContainer), xI = null !== (iI = null !== (pI = null !== (rI = this.scroller.current()) && void 0 !== rI ? rI : uI) && void 0 !== pI ? pI : MI) && void 0 !== iI ? iI : null === (mI = gI.find(oJ)) || void 0 === mI ? void 0 : mI.scrollContainer;
          if (!xI || !this.scroller.step(xI, II.rightStick, II.dtMs)) return;
          this.targets.scrolled(xI);
          const kI = wI || (null === (EI = this.focusTarget) || void 0 === EI ? void 0 : EI.scrollContainer) !== xI ? null : this.readFocusRect();
          if (!kI) return;
          const eI = GI(xI),
            PI = gJ(kI);
          if (PI.y < eI.top || PI.y > eI.bottom) {
            const II = this.focusTarget.scrollGroup,
              JI = DJ(PI, this.getTargets().targets, (JI => JI.scrollGroup === II));
            this.setFocus(JI, !1)
          }
        }
        focusContext(II) {
          const {
            kind: JI,
            idx: iI
          } = this.focused ? VJ(this.focused) : {
            kind: null,
            idx: null
          }, pI = this.focused ? NJ(this.focused) : null, rI = pI ? (0, YJ.d)(pI) : null;
          return {
            kind: JI,
            idx: iI,
            actionElement: pI,
            press: rI,
            hasPress: null !== rI,
            hasBack: !(null === rI || void 0 === rI || !rI.back),
            holding: II.isHolding(),
            slotHasItem: null !== iI && II.hasItemAt(iI)
          }
        }
        handleButtons(II, JI, iI) {
          var pI, rI;
          if (!this.activePress || II.isHeld(this.activePress.button) && (pI = this.activePress.target, rI = this.focused, null !== pI.recipe ? AJ(rI).recipe === pI.recipe : rI === pI.element) || this.releasePress(), this.scrollStickClick.update(II.rightStick, JI), !this.handleHotbarPick(II, iI)) {
            for (const [pI, rI] of lJ) {
              const mI = (0, uI.j)(rI);
              if (!II.wasPressed(mI) || "openButton" === pI && !Ii()) continue;
              if ("RS" === mI && !this.scrollStickClick.allowsClick(JI)) continue;
              const EI = this.focusContext(iI),
                gI = UI(pI, EI);
              gI && this.runIntent(gI, EI, mI, iI)
            }
            this.handleDrop(II, JI, iI)
          }
        }
        handleHotbarPick(II, JI) {
          const iI = this.hotbarPick;
          if (!iI) return !1;
          const pI = II.wasPressed((0, uI.j)("inventoryPrimary")) || II.wasPressed((0, uI.j)("inventoryHotbarSwap"));
          if (!pI && !II.wasPressed((0, uI.j)("inventoryClose")) && !JI.isHolding()) return !(II.wasPressed((0, uI.j)("inventory")) && Ii());
          const rI = this.focusTarget;
          pI && "hotbar" === (null === rI || void 0 === rI ? void 0 : rI.panel) && null !== rI.idx && rI.idx !== iI.idx && (JI.swapWithHotbar(rI.idx, iI.idx), this.afterAction()), this.hotbarPick = null;
          const mI = iI.element.isConnected ? this.getTargets().byElement.get(iI.element) : void 0;
          return mI && this.setFocus(mI), !0
        }
        startHotbarPick(II) {
          var JI;
          const {
            targets: iI,
            byElement: pI
          } = this.getTargets(), rI = document.querySelector(QJ), mI = null !== (JI = rI && pI.get(rI)) && void 0 !== JI ? JI : iI.find((II => "hotbar" === II.panel));
          mI && this.focused && (this.hotbarPick = {
            idx: II,
            element: this.focused
          }, this.setFocus(mI))
        }
        focusKey() {
          return this.focused ? iJ(this.focused) : null
        }
        handleDrop(II, JI, iI) {
          const pI = (0, uI.j)("inventoryDrop");
          if (II.wasPressed(pI)) {
            const II = (rI = this.focusContext(iI)).holding ? {
              kind: "held"
            } : "slot" === rI.kind && rI.slotHasItem && null !== rI.idx ? {
              kind: "slot",
              idx: rI.idx
            } : null;
            return void(II && (this.dropFrom(II, !1, iI), this.dropLatch.press(II, this.focusKey(), JI, LI.d[(0, kI.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var rI;
          const mI = this.dropLatch.update(II.isHeld(pI), this.focusKey(), JI);
          mI && ((II, JI, iI) => "held" === II.kind ? JI : !JI && iI(II.idx))(mI, iI.isHolding(), iI.hasItemAt) && (this.dropFrom(mI, !0, iI), this.afterAction())
        }
        dropFrom(II, JI, iI) {
          "held" === II.kind ? iI.dropHeld(JI, this.slotPoint()) : iI.dropSlot(II.idx, JI)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (II => {
            const JI = gJ(II);
            return {
              clientX: JI.x,
              clientY: JI.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(II, JI, iI, pI) {
          const rI = JI.idx,
            mI = JI.actionElement;
          switch (mI && Ji.has(II) && (0, XI.v)(mI), II) {
            case "slotPrimary":
              pI.primary(rI, this.slotPoint());
              break;
            case "slotSecondary":
              pI.secondary(rI, this.slotPoint());
              break;
            case "slotQuickMove":
              pI.quickMove(rI, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(rI);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(JI.press, "pressPrimary" === II ? "primary" : "secondary", iI);
              break;
            case "click":
              (0, OI.p)(mI, (0, OI.B)(mI));
              break;
            case "openKeyboard":
              (0, OI.M)(mI) && (0, OI.K)(mI);
              break;
            case "pressBack":
              JI.press.back();
              break;
            case "cancel":
              pI.cancel();
              break;
            case "close":
              return this.releasePress(), void pI.close()
          }
          this.afterAction()
        }
        startPress(II, JI, iI) {
          this.releasePress(), II.press(JI) && (this.activePress = {
            handlers: II,
            button: iI,
            target: AJ(this.focused)
          })
        }
        releasePress() {
          var II, JI, iI;
          null === (II = this.activePress) || void 0 === II || null === (JI = (iI = II.handlers).release) || void 0 === JI || JI.call(iI), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(II) {
          ((II, JI) => {
            var iI, pI, rI, mI, EI, gI;
            return II.showing === JI.showing && II.kind === JI.kind && II.holding === JI.holding && II.slotHasItem === JI.slotHasItem && (null === (iI = II.pressHints) || void 0 === iI ? void 0 : iI.primary) === (null === (pI = JI.pressHints) || void 0 === pI ? void 0 : pI.primary) && (null === (rI = II.pressHints) || void 0 === rI ? void 0 : rI.secondary) === (null === (mI = JI.pressHints) || void 0 === mI ? void 0 : mI.secondary) && (null === (EI = II.pressHints) || void 0 === EI ? void 0 : EI.back) === (null === (gI = JI.pressHints) || void 0 === gI ? void 0 : gI.back) && II.hasCategories === JI.hasCategories && II.hasList === JI.hasList && II.openButtonCloses === JI.openButtonCloses && II.steppingSlots === JI.steppingSlots && II.hotbarPicking === JI.hotbarPicking && II.quickMoveToHotbar === JI.quickMoveToHotbar && II.dropStackHold === JI.dropStackHold
          })(II, this.state) || (this.state = II, MI.p.Mx(sJ.g, II))
        }
      },
      Ei = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var gi = iI(12247),
      wi = iI(453),
      Mi = iI(2228),
      ui = iI(1429),
      xi = iI(1441),
      ki = iI(1432),
      ei = iI(2706),
      Pi = iI(12250),
      Di = iI(4411),
      Li = iI(11723);
    const Xi = "[data-pad-secondary]",
      Hi = II => II instanceof HTMLElement && (0, zI.q)(II) && !(0, zI.t)(II),
      qi = II => {
        const JI = II.querySelector(Xi);
        if (JI && Hi(JI)) return JI;
        for (const rI of null !== (iI = null === (pI = II.parentElement) || void 0 === pI ? void 0 : pI.children) && void 0 !== iI ? iI : []) {
          var iI, pI;
          if (rI !== II && rI.matches(Xi) && Hi(rI)) return rI
        }
        return null
      },
      Zi = (II, JI, iI, pI) => Math.max(0, Math.max(II, iI) - Math.min(JI, pI)),
      Ki = (II, JI, iI, pI) => Math.max(0, Math.min(JI, pI) - Math.max(II, iI)),
      yi = (II, JI, iI) => {
        const pI = (II.left + II.right) / 2,
          rI = (II.top + II.bottom) / 2,
          mI = (JI.left + JI.right) / 2,
          EI = (JI.top + JI.bottom) / 2;
        if ("Left" === iI || "Right" === iI) {
          const gI = "Right" === iI ? 1 : -1;
          return {
            forwardGap: "Right" === iI ? JI.left - II.right : II.left - JI.right,
            centreForward: (mI - pI) * gI,
            sidewaysGap: Zi(II.top, II.bottom, JI.top, JI.bottom),
            sidewaysOverlap: Ki(II.top, II.bottom, JI.top, JI.bottom),
            centreSideways: Math.abs(EI - rI),
            startSideways: Math.abs(JI.top - II.top),
            fromSidewaysSize: II.bottom - II.top,
            toSidewaysSize: JI.bottom - JI.top,
            toLength: JI.right - JI.left
          }
        }
        const gI = "Down" === iI ? 1 : -1;
        return {
          forwardGap: "Down" === iI ? JI.top - II.bottom : II.top - JI.bottom,
          centreForward: (EI - rI) * gI,
          sidewaysGap: Zi(II.left, II.right, JI.left, JI.right),
          sidewaysOverlap: Ki(II.left, II.right, JI.left, JI.right),
          centreSideways: Math.abs(mI - pI),
          startSideways: Math.abs(JI.left - II.left),
          fromSidewaysSize: II.right - II.left,
          toSidewaysSize: JI.right - JI.left,
          toLength: JI.bottom - JI.top
        }
      },
      ci = II => II.centreForward > .5 && II.forwardGap >= -II.toLength / 2,
      ni = II => {
        const JI = II.sidewaysOverlap > 0 ? 0 : 2 * II.fromSidewaysSize,
          iI = II.fromSidewaysSize > 1.5 * II.toSidewaysSize ? II.startSideways : II.centreSideways;
        return Math.max(0, II.forwardGap) + 3 * II.sidewaysGap + JI + .1 * iI
      },
      Ci = (II, JI) => Ki(II.top, II.bottom, JI.top, JI.bottom) > 0 || JI.bottom - JI.top > JI.right - JI.left,
      Fi = (II, JI, iI, pI, rI, mI) => {
        const EI = rI ? Ai(II, JI, iI, rI) : new Set,
          gI = bi(II, JI, iI, EI);
        return gI < 0 && EI.size > 0 && mI ? Ni(II, JI, iI, mI) : pI && gI >= 0 ? Vi(II, JI, iI, pI, gI, EI) : gI
      },
      Ni = (II, JI, iI, pI) => {
        const rI = new Set,
          mI = bi(II, JI, "Up", rI) >= 0,
          EI = bi(II, JI, "Down", rI) >= 0,
          gI = new Set;
        return JI.forEach(((JI, iI) => {
          const rI = JI.top + JI.bottom < II.top + II.bottom;
          pI[iI] && !(rI ? mI : EI) || gI.add(iI)
        })), bi(II, JI, iI, gI)
      },
      Ai = (II, JI, iI, pI) => {
        const rI = new Set;
        return "Left" !== iI && "Right" !== iI || JI.forEach(((JI, iI) => {
          pI[iI] && Ki(II.top, II.bottom, JI.top, JI.bottom) <= 0 && rI.add(iI)
        })), rI
      },
      Vi = (II, JI, iI, pI, rI, mI) => {
        const EI = yi(II, JI[rI], iI).forwardGap;
        let gI = rI,
          wI = pI[rI],
          MI = 1 / 0;
        return JI.forEach(((JI, uI) => {
          const xI = pI[uI];
          if (mI.has(uI) || xI < wI || xI === wI && gI === rI) return;
          const kI = yi(II, JI, iI);
          if (!ci(kI) || kI.forwardGap < 0 || kI.forwardGap >= EI) return;
          const eI = ni(kI);
          (xI > wI || eI < MI) && (gI = uI, wI = xI, MI = eI)
        })), gI
      },
      bi = (II, JI, iI, pI) => {
        let rI = -1,
          mI = 1 / 0;
        if (JI.forEach(((JI, EI) => {
            const gI = ((II, JI, iI) => {
              const pI = yi(II, JI, iI);
              if (!ci(pI)) return null;
              const rI = Math.max(0, pI.forwardGap);
              return pI.sidewaysOverlap <= 0 && pI.sidewaysGap > 2 * (rI + 1) ? null : ni(pI)
            })(II, JI, iI);
            null !== gI && gI < mI && !pI.has(EI) && (mI = gI, rI = EI)
          })), rI < 0) return -1;
        const EI = JI[rI],
          gI = yi(II, EI, iI).forwardGap;
        let wI = gI,
          MI = rI;
        return JI.forEach(((JI, mI) => {
          if (mI === rI || pI.has(mI) || !((II, JI, iI) => {
              const pI = "Left" === iI || "Right" === iI,
                rI = pI ? Ki(II.top, II.bottom, JI.top, JI.bottom) : Ki(II.left, II.right, JI.left, JI.right),
                mI = pI ? Math.min(II.bottom - II.top, JI.bottom - JI.top) : Math.min(II.right - II.left, JI.right - JI.left);
              return rI > 0 && rI >= mI / 2
            })(JI, EI, iI)) return;
          const uI = yi(II, JI, iI);
          ci(uI) && uI.forwardGap + uI.toLength <= gI + 1 && uI.forwardGap < wI && (wI = uI.forwardGap, MI = mI)
        })), MI
      },
      Wi = (II, JI) => {
        let iI = -1,
          pI = 1 / 0;
        return JI.forEach(((JI, rI) => {
          const mI = Math.max(JI.left - II.x, 0, II.x - JI.right),
            EI = Math.max(JI.top - II.y, 0, II.y - JI.bottom),
            gI = Math.hypot(mI, EI);
          gI < pI && (pI = gI, iI = rI)
        })), iI
      },
      Gi = (II, JI) => {
        const iI = Math.min(II.bottom - II.top, JI.bottom - JI.top) / 2;
        return Math.abs(II.top - JI.top) > iI ? II.top - JI.top : II.left - JI.left
      },
      ji = II => {
        let JI = -1;
        for (let iI = 0; iI < II.length; iI++)(JI < 0 || Gi(II[iI], II[JI]) < 0) && (JI = iI);
        return JI
      };
    var oi = iI(2350),
      fi = iI(12255),
      si = iI(12262);
    const ti = II => {
        if ("death" !== II || "inGame" !== wI.d.get("gameState") || "off" === (0, kI.i)().quickChat || null === (0, oi.d)()) return !1;
        const JI = (0, uI.j)("chat");
        return JI !== (0, uI.j)("menuConfirm") && JI !== (0, uI.j)("menuBack")
      },
      Si = new fi.b;
    var Ti = iI(6703);
    const di = (II, JI, iI, pI, rI) => {
      var mI, EI;
      const gI = null !== (mI = null === (EI = Yi(JI)) || void 0 === EI ? void 0 : EI.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== mI ? mI : null,
        wI = II && gI ? new Set(II.getEnabledCandidates(JI)) : null;
      pI === wi.r.SETTINGS && (0, xi.f)((0, xi.r)(ui.b.stack())) ? ui.b.openPage(pI) : (0, Mi.S)(iI, pI, rI), II && wI && gI && Ri(II, JI, wI, gI.closest("[data-pad-tabs]"))
    };
    var ai = iI(12267),
      Oi = iI(12275);
    const Yi = II => {
        let JI = null;
        for (const iI of II.querySelectorAll("[data-pad-tabs]"))(0, zI.q)(iI) && (!JI || Number(iI.dataset.padTabs) < Number(JI.dataset.padTabs)) && (JI = iI);
        return JI
      },
      Ri = (II, JI, iI, pI) => {
        II.focusWhenFound((() => {
          const rI = II.pickInitial(JI);
          if (rI && !iI.has(rI) && (null === pI || void 0 === pI || !pI.contains(rI))) return rI;
          const mI = ((II, JI) => {
              const iI = JI => II.getEnabledCandidates(JI).filter((II => !II.closest("[data-pad-tabs]")));
              for (const pI of (0, zI.j)(JI)) {
                const II = iI(pI);
                if (II.length > 0) return II
              }
              return iI(JI)
            })(II, JI).filter((II => !iI.has(II))),
            EI = ji(mI.map((II => II.getBoundingClientRect())));
          return EI >= 0 ? mI[EI] : null
        }), 3e3)
      },
      Qi = (II, JI, iI, pI) => {
        var rI;
        const mI = ((II, JI) => {
          if (0 === II.length) return null;
          const iI = II.findIndex((II => "true" === II.dataset.padSelected));
          return iI < 0 ? JI > 0 ? II[0] : II[II.length - 1] : II[(iI + JI + II.length) % II.length]
        })([...iI.querySelectorAll("[data-pad-tab]")].filter((II => (0, zI.q)(II) && !(0, zI.t)(II))), pI);
        if (!mI) return;
        const EI = null !== (rI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== rI ? rI : null,
          gI = !(null === EI || void 0 === EI || !EI.isConnected) && iI.contains(EI),
          wI = II && !gI ? new Set(II.getEnabledCandidates(JI)) : null;
        (0, OI.d)(mI), II && (wI ? Ri(II, JI, wI, iI) : II.setFocus(mI, {
          byUser: !0
        }))
      },
      Ui = II => {
        var JI;
        const iI = GI(null !== (JI = FI(II, "x")) && void 0 !== JI ? JI : II),
          pI = (0, zI.f)(II).filter((II => !(0, zI.t)(II))),
          rI = pI.filter((II => jI(II.getBoundingClientRect(), iI)));
        return (rI.length > 0 ? rI : pI).sort(((II, JI) => Gi(II.getBoundingClientRect(), JI.getBoundingClientRect())))
      },
      li = (II, JI, iI) => {
        const pI = [...JI.querySelectorAll("[data-pad-row]")].filter(zI.q),
          rI = II.getFocused(),
          mI = rI ? pI.findIndex((II => II.contains(rI))) : -1;
        let EI = 0,
          gI = iI > 0 ? 0 : pI.length - 1;
        if (mI >= 0 && rI) EI = Math.max(0, Ui(pI[mI]).indexOf(rI)), gI = mI + iI;
        else if (rI) {
          const II = rI.getBoundingClientRect(),
            JI = pI.map((JI => {
              const pI = JI.getBoundingClientRect();
              return iI > 0 ? pI.top >= II.top : pI.bottom <= II.bottom
            }));
          gI = iI > 0 ? JI.indexOf(!0) : JI.lastIndexOf(!0)
        }
        for (let wI = gI; wI >= 0 && wI < pI.length; wI += iI) {
          const JI = Ui(pI[wI]);
          if (JI.length > 0) return void II.setFocus(JI[Math.min(EI, JI.length - 1)], {
            byUser: !0
          })
        }
      },
      vi = (II, JI, iI) => {
        var pI, rI;
        const mI = null !== (pI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== pI ? pI : null,
          EI = null !== mI && void 0 !== mI && mI.closest("[data-pad-row]") ? "x" : "y",
          gI = null !== (rI = mI ? FI(mI, EI, JI) : null) && void 0 !== rI ? rI : AI(JI, EI);
        if (!gI) return;
        const wI = mI ? (0, OI.B)(mI) : null;
        if (WI(gI, EI, iI * ("y" === EI ? gI.clientHeight : gI.clientWidth) * .85), !II || !wI) return;
        const MI = GI(gI),
          uI = II.getEnabledCandidates(JI).filter((II => gI.contains(II) && jI(II.getBoundingClientRect(), MI))),
          xI = Wi(wI, uI.map((II => II.getBoundingClientRect())));
        xI >= 0 && II.setFocus(uI[xI], {
          scroll: !1,
          byUser: !0
        })
      };
    let zi = null;
    const Bi = (II, JI) => {
        var iI, pI;
        const rI = JI.querySelector("[data-pad-friends-column]"),
          mI = II.getFocused();
        if (!rI || !mI || !rI.contains(mI)) return !1;
        const EI = II.getEnabledCandidates(JI).filter((II => !rI.contains(II))),
          gI = Wi((0, OI.B)(mI), EI.map((II => II.getBoundingClientRect()))),
          wI = null === (iI = zi) || void 0 === iI ? void 0 : iI.deref();
        return II.setFocus(null !== wI && void 0 !== wI && wI.isConnected ? wI : null !== (pI = EI[gI]) && void 0 !== pI ? pI : null, {
          byUser: !0
        }), !0
      },
      Ip = II => {
        const JI = (0, uI.j)(II);
        return (0, PI.A)(JI) || Li.v.some((II => (0, uI.j)(II) === JI)) ? null : JI
      },
      Jp = (II, JI) => {
        const iI = Ip(JI);
        return null !== iI && II.wasPressed(iI)
      },
      ip = () => ((0, gi.d)(), (0, Oi.c)("padMenuShortcut")),
      pp = () => "inGame" === wI.d.get("gameState") && (0, Pi.b)({
        lobbyLeaderboardInfo: ei.d.get("lobbyLeaderboardInfo"),
        lobbyManage: ei.d.get("lobbyManage")
      }),
      rp = II => null !== II.closest(".Dropdown-root") || null !== II.querySelector(".Dropdown-root.is-open"),
      mp = II => null !== (0, ai.e)() && "popup" !== II.layer.kind && !Yi(II.root) && !rp(II.root),
      Ep = (0, DI.d)(PI.T),
      gp = (0, DI.d)(PI.T),
      wp = (II, JI, iI) => {
        if (((II, JI) => {
            const iI = (0, uI.j)("chat");
            return ti(JI) && II.isHeld(iI) ? "hold" === Si.update(II.wasPressed(iI), II.isHeld(iI), performance.now(), LI.d[(0, kI.i)().tapHoldTime].wheelMs) && (xI.b.consumeButton(iI), MI.p.Mx(si.o), !0) : (Si.release(), !1)
          })(JI, iI.layer.kind)) return !0;
        const pI = iI.root;
        for (const [EI, gI] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (JI.wasPressed((0, uI.j)(EI))) {
            const JI = rp(pI) ? null : Yi(pI);
            if (JI) Qi(II, pI, JI, gI);
            else if (mp(iI)) {
              var rI;
              const JI = II ? new Set(II.getEnabledCandidates(pI)) : null;
              null !== (rI = (0, ai.e)()) && void 0 !== rI && rI(gI) && II && JI && Ri(II, pI, JI, null)
            } else II && li(II, pI, gI);
            return !0
          } for (const [EI, gI, wI] of [
            ["menuPageUp", -1, Ep],
            ["menuPageDown", 1, gp]
          ]) {
          const iI = (0, uI.j)(EI);
          if (JI.wasPressed(iI) && wI.reset(), wI.update(JI.isHeld(iI), performance.now())) return vi(II, pI, gI), !0
        }
        const mI = "popup" === iI.layer.kind;
        if (Jp(JI, "pause")) return mI || (0, Mi.w)() && "menu" !== iI.layer.kind || (ki.b ? (0, Ti.g)(ip()) : ((II, JI, iI) => {
          di(II, JI, iI, (0, Mi.w)() ? wi.r.SETTINGS : (0, Ti.b)(), !0)
        })(II, pI, ip())), !0;
        if (Jp(JI, "leaderboard")) {
          if ("home" === iI.layer.kind)(II => {
            const JI = [...II.querySelectorAll("[data-pad-notifications]")].find(zI.q);
            JI && (0, OI.d)(JI)
          })(pI);
          else if (mI || ki.b) {
            if (!mI) {
              const JI = pp(),
                iI = JI ? (0, Di.t)() : null,
                rI = II && JI && null === iI && (0, xi.l)(ui.b.stack()) ? new Set(II.getEnabledCandidates(pI)) : null;
              (0, Mi.T)(ip(), JI, iI), II && rI && Ri(II, pI, rI, null)
            }
          } else((II, JI, iI) => {
            di(II, JI, iI, wi.r.LOBBY_LEADERBOARD, "inGame" === wI.d.get("gameState"))
          })(II, pI, ip());
          return !0
        }
        return !1
      },
      Mp = (II, JI, iI) => {
        if (wp(II, JI, iI)) return !0;
        const pI = "home" === iI.layer.kind;
        if (JI.wasPressed((0, uI.j)("menuSecondary"))) {
          const JI = II.getFocused(),
            rI = JI ? qi(JI) : null;
          if (rI) return (0, OI.d)(rI), !0;
          if (pI) {
            const JI = iI.root.querySelector("[data-pad-search] input");
            return JI && (0, zI.r)(JI, iI.root) ? (II.setFocus(JI, {
              byUser: !0
            }), (0, OI.d)(JI)) : wI.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!pI || !Jp(JI, "inventory")) && (((II, JI) => {
          var iI, pI;
          const rI = JI.querySelector("[data-pad-friends-column]");
          if (!rI || !(0, zI.q)(rI)) return void(0, Mi.S)((0, Oi.c)("padMenuShortcut"), wi.r.SOCIAL);
          if (Bi(II, JI)) return;
          const mI = null !== (iI = null === (pI = rI.querySelector("[data-pad-friends-start]")) || void 0 === pI ? void 0 : pI.getBoundingClientRect().top) && void 0 !== iI ? iI : -1 / 0,
            EI = II.getEnabledCandidates(rI),
            gI = EI.filter((II => II.getBoundingClientRect().top >= mI)),
            wI = gI.length > 0 ? gI : EI,
            MI = ji(wI.map((II => II.getBoundingClientRect())));
          II.setFocus(MI >= 0 ? wI[MI] : null, {
            byUser: !0
          })
        })(II, iI.root), !0)
      },
      xp = II => {
        var JI, iI, pI;
        const rI = (0, OI.C)(II);
        if (null !== rI) return rI;
        const mI = (null !== (JI = null !== (iI = null !== (pI = II.getAttribute("aria-label")) && void 0 !== pI ? pI : II.getAttribute("title")) && void 0 !== iI ? iI : II.textContent) && void 0 !== JI ? JI : "").replace(/\s+/g, " ").trim();
        return mI ? `${II.tagName}:${mI.slice(0,100)}` : null
      };
    class kp {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(II) {
        const JI = this.history.indexOf(II);
        if (JI >= 0) {
          for (const II of this.history.splice(JI + 1)) this.remembered.delete(II);
          return !0
        }
        return this.remembered.delete(II), this.history.push(II), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(II) {
        this.remembered.delete(II);
        const JI = this.history.indexOf(II);
        JI >= 0 && this.history.splice(JI, 1)
      }
      remember(II, JI, iI, pI) {
        const rI = xp(JI),
          mI = (0, OI.C)(JI),
          EI = null !== mI && ((II, JI) => {
            let iI = 0;
            for (const pI of II.querySelectorAll("[data-pad-key], [href]"))
              if ((pI.getAttribute("data-pad-key") === JI || pI.getAttribute("href") === JI) && (iI++, iI > 1)) return !0;
            return !1
          })(iI, mI) ? Math.max(0, this.twins(pI(), mI).indexOf(JI)) : 0;
        this.remembered.set(II, {
          element: new WeakRef(JI),
          identity: rI,
          ordinal: EI
        })
      }
      has(II) {
        return this.remembered.has(II)
      }
      recall(II, JI) {
        var iI, pI;
        const rI = this.remembered.get(II);
        if (!rI) return null;
        const mI = rI.element.deref();
        if (mI && JI.includes(mI)) return mI;
        if (null === rI.identity) return null;
        const EI = this.twins(JI, rI.identity);
        return null !== (iI = null !== (pI = EI[rI.ordinal]) && void 0 !== pI ? pI : EI[0]) && void 0 !== iI ? iI : null
      }
      twins(II, JI) {
        return II.filter((II => xp(II) === JI))
      }
    }
    var ep = iI(12277);
    const Pp = () => {
        var II, JI;
        return null !== (II = null === (JI = (0, ep.f)()) || void 0 === JI ? void 0 : JI.root) && void 0 !== II ? II : null
      },
      Dp = II => II ? {
        ...II,
        root: Pp()
      } : null;
    let Lp = null,
      Xp = null,
      Hp = (0, kI.i)().menuNavigation,
      qp = null;
    const hp = new ZI;
    let Zp = null;
    MI.p.subscribe(kI.g, (() => {
      const II = (0, kI.i)().menuNavigation;
      II !== Hp && (Hp = II, Lp = null, Xp = null)
    }));
    const Kp = () => {
        var II;
        return null !== (II = Lp) && void 0 !== II ? II : (0, kI.i)().menuNavigation
      },
      yp = II => {
        if (Fp()) {
          if (qp = Dp(II), "hybrid" === Kp()) return hp.lock(), void(Xp = Xp ? null : Pp());
          Lp = "focus" === Kp() ? "cursor" : "focus"
        }
      },
      cp = () => {
        const II = qp;
        return qp = null, II
      };
    let np = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Cp = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const iI = np.root === II,
          pI = iI ? np.firstSeenMs : JI,
          rI = np.has || JI - pI > 1e3;
        return (!iI || !rI || JI - np.atMs > 250) && (np = {
          root: II,
          firstSeenMs: pI,
          atMs: JI,
          has: (0, zI.k)(II)
        }), np.has
      },
      Fp = () => {
        const II = Pp();
        return null !== II && Cp(II)
      },
      Np = () => {
        const II = (0, ep.f)();
        return Xp && (null === II || void 0 === II ? void 0 : II.root) !== Xp && (Xp = null), (II => {
          let {
            mode: JI,
            hasLayer: iI,
            hasCandidates: pI,
            hybridCursorEngaged: rI
          } = II;
          return iI ? "cursor" !== JI && pI() ? "hybrid" === JI && rI ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Kp(),
          hasLayer: null !== II,
          hasCandidates: () => null !== II && Cp(II.root),
          hybridCursorEngaged: null !== Xp
        })
      },
      Ap = () => "hybrid" === Kp() && Fp(),
      Vp = "pad-focused";
    var bp = iI(7088),
      Wp = iI(9924);
    const Gp = "[data-pad-destructive]",
      jp = `${Gp}, [data-pad-back]`,
      op = II => ({
        rect: II.getBoundingClientRect(),
        destructive: II.matches(Gp),
        closes: null !== II.closest("[data-pad-close-button]"),
        unavailable: II.matches("[data-pad-unavailable]")
      }),
      fp = II => {
        let {
          destructive: JI,
          closes: iI,
          unavailable: pI
        } = II;
        return JI ? iI ? 2 : 3 : pI ? 1 : 0
      },
      sp = II => {
        let JI = -1;
        for (let iI = 0; iI < II.length; iI++) {
          if (JI < 0) {
            JI = iI;
            continue
          }
          const pI = II[iI],
            rI = II[JI];
          fp(pI) === fp(rI) ? Gi(pI.rect, rI.rect) < 0 && (JI = iI) : fp(pI) < fp(rI) && (JI = iI)
        }
        return JI
      },
      tp = "[data-pad-tabs]",
      Sp = "[data-pad-tab]",
      Tp = (II, JI) => {
        const iI = II.querySelector(`${Sp}[data-pad-selected='true']`);
        return iI && JI.includes(iI) ? iI : null
      },
      dp = (II, JI) => {
        let iI = JI;
        for (let pI = JI.parentElement; pI && !pI.contains(II); pI = pI.parentElement) iI = pI;
        return iI
      };
    class ap {
      constructor() {
        this.contentReturn = null
      }
      redirect(II, JI, iI, pI) {
        var rI, mI;
        const EI = II.closest(tp),
          gI = JI.closest(tp);
        var wI;
        if (gI && gI !== EI) return EI || (this.contentReturn = new WeakRef(II)), null !== (wI = Tp(gI, iI)) && void 0 !== wI ? wI : JI;
        if (!EI || gI) return JI;
        const MI = dp(II, JI),
          uI = null === (rI = this.contentReturn) || void 0 === rI ? void 0 : rI.deref();
        return uI && MI.contains(uI) && iI.includes(uI) ? uI : null !== (mI = this.pickRegionStart(MI, FI(JI, "y", pI), iI)) && void 0 !== mI ? mI : JI
      }
      findTabContent(II, JI, iI) {
        const pI = II.closest(tp);
        if (!pI || !II.matches(Sp) || pI.contains(JI)) return null;
        const rI = JI.closest(tp);
        if (rI && Number(rI.dataset.padTabs) <= Number(pI.dataset.padTabs)) return null;
        const mI = dp(II, JI);
        return iI.some((II => mI.contains(II) && !II.closest(jp))) || !JI.closest(jp) ? mI : null
      }
      pickContentStart(II, JI, iI) {
        return this.contentReturn = null, this.pickRegionStart(II, FI(II, "y", iI), JI)
      }
      pickReplacedContentStart(II, JI, iI, pI) {
        if (!JI.contains(II)) return null;
        const rI = dp(JI, II),
          mI = iI.filter((II => JI.contains(II) && !rI.contains(II) && !II.closest(jp)));
        return 0 === mI.length ? null : (this.contentReturn = null, this.pickRegionStart(JI, FI(mI[0], "y", pI), mI))
      }
      backToStrip(II, JI, iI) {
        if (II.closest(tp)) return null;
        const pI = Yi(iI);
        for (const rI of iI.querySelectorAll(tp)) {
          if (Number(rI.dataset.padTabs) <= 1 || rI === pI) continue;
          const mI = Tp(rI, JI),
            EI = mI ? dp(II, rI).parentElement : null;
          if (mI && EI && EI !== iI && iI.contains(EI)) return this.contentReturn = new WeakRef(II), mI
        }
        return null
      }
      pickRegionStart(II, JI, iI) {
        const pI = GI(JI),
          rI = II => {
            const JI = iI.filter((JI => II.contains(JI) && !JI.closest(tp) && jI(JI.getBoundingClientRect(), pI))),
              rI = sp(JI.map(op));
            return rI >= 0 ? JI[rI] : null
          };
        for (const mI of (0, zI.j)(II)) {
          const II = rI(mI);
          if (II) return II
        }
        for (const mI of II.querySelectorAll(tp)) {
          const II = Tp(mI, iI);
          if (II) return II
        }
        return rI(II)
      }
    }
    const Op = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Yp = ".Dropdown-root.is-open > .Dropdown-menu",
      Rp = "[data-pad-no-step-in]",
      Qp = "[data-pad-tabs]",
      Up = "[data-pad-press-area]",
      lp = II => {
        let JI = II;
        for (let iI = 0; JI && iI <= 4; iI++, JI = JI.parentElement) {
          const iI = JI.querySelector(".CircleInfo");
          if (iI) return JI === II || JI.querySelectorAll(zI.e).length <= 1 ? iI : null;
          if (JI !== II && JI.querySelectorAll(zI.e).length > 1) return null
        }
        return null
      },
      vp = (II, JI, iI) => {
        (0, OI.t)(II, JI, iI);
        const pI = null !== II && void 0 !== II && II.isConnected ? lp(II) : null,
          rI = lp(JI);
        pI !== rI && (0, OI.t)(pI, rI, rI ? (0, OI.B)(rI) : iI, {
          leaveBelow: II,
          enterBelow: JI
        })
      },
      zp = II => II.getBoundingClientRect(),
      Bp = (II, JI, iI) => {
        const pI = new Set(iI);
        for (let rI = II; rI; rI = rI === JI ? null : rI.parentElement)
          if (pI.has(rI)) return rI;
        return null
      },
      Ir = (II, JI) => !II.root || II.root === JI || JI.matches(Yp) && II.root.contains(JI);
    const Jr = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new kp, this.tabStripNav = new ap, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, DI.d)(PI.q), this.dpadRepeats = new Map(PI.x.map((II => [II, (0, DI.d)(PI.y)]))), this.stickRepeat = new PI.c((0, DI.d)(PI.Z)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const II = xI.b.register({
            name: "focus",
            isActive: () => (0, eI.n)() && "focus" === Np(),
            onFrame: II => {
              this.onFrame(II)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: II => (0, xI.e)(II) || II === (0, uI.j)("menuConfirm") && (0, OI.G)((0, eI.e)())
          }),
          JI = (0, ep.g)((II => {
            const JI = (0, ep.k)(II);
            null === II.memoryKey && this.memory.forget(JI), JI === this.layerKey && (this.layerKey = null)
          }));
        let iI = -1 / 0;
        const pI = EI.e.onFrame((II => {
            (0, eI.n)() || II.timestampMs - iI < 100 || (iI = II.timestampMs, (0, ep.f)())
          })),
          rI = II => {
            II.isTrusted && II.target instanceof Element && EI.e.getActivePad() && this.noteChosenStop(II.target)
          };
        return document.addEventListener("click", rI, !0), () => {
          II(), JI(), pI(), document.removeEventListener("click", rI, !0), this.deactivate()
        }
      }
      noteChosenStop(II) {
        var JI, iI;
        const pI = (0, ep.f)();
        if (!pI || !pI.root.contains(II)) return;
        const rI = null !== (JI = null === (iI = II.closest(".Dropdown-root")) || void 0 === iI ? void 0 : iI.querySelector(".Dropdown-control")) && void 0 !== JI ? JI : II,
          mI = Bp(rI, pI.root, this.getEnabledCandidates(pI.root));
        if (!mI) return;
        const EI = (0, ep.k)(pI.layer);
        EI === this.layerKey && pI.root === this.layerRoot || this.beginLayer(pI, EI), this.wasActive ? this.setFocus(mI, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = mI, this.lastFocusedCentre = (0, OI.B)(mI), this.rememberFocus(mI), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
      deactivate() {
        var II;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const II of this.dpadRepeats.values()) II.reset();
          this.stickRepeat.reset(), null !== (II = this.focused) && void 0 !== II && II.isConnected && vp(this.focused, null, (0, OI.B)(this.focused)), this.notify()
        }
      }
      setFocus(II) {
        var JI;
        let {
          scroll: iI = !0,
          byUser: pI = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (pI && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), II === this.focused) return;
        const rI = null !== (JI = this.focused) && void 0 !== JI && JI.isConnected ? this.focused : null;
        if (this.focused = II, II) {
          iI && (II.classList.add(Vp), II.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), pI && ((II, JI) => {
            const iI = JI.closest("[data-pad-friends-column]");
            iI && II && !iI.contains(II) && (zi = new WeakRef(II))
          })(rI, II);
          const JI = (0, OI.B)(II);
          this.lastFocusedCentre = JI, this.movedInLayer && this.rememberFocus(II), vp(rI, II, JI), "false" === II.getAttribute("aria-pressed") && II.closest("[data-pad-select-on-focus]") && (0, OI.d)(II)
        } else rI && vp(rI, null, (0, OI.B)(rI));
        this.notify()
      }
      rememberFocus(II) {
        const JI = this.layerRoot;
        this.layerKey && JI && this.memory.remember(this.layerKey, II, JI, (() => this.getEnabledCandidates(JI)))
      }
      noteCursorActivation(II) {
        const JI = (0, ep.f)();
        if (!JI || !JI.root.contains(II)) return;
        const iI = this.getEnabledCandidates(JI.root),
          pI = new Set(iI);
        let rI = II;
        for (; rI && !pI.has(rI);) rI = rI === JI.root ? null : rI.parentElement;
        if (!(rI instanceof HTMLElement)) return;
        const mI = (0, ep.k)(JI.layer);
        this.memory.enter(mI), this.memory.remember(mI, rI, JI.root, (() => iI))
      }
      notePageEnteredByCursor(II) {
        return this.memory.enter(II)
      }
      recallStop(II, JI) {
        return this.findRemembered(II, JI)
      }
      focusWhenFound(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: II,
          untilMs: performance.now() + JI,
          holdWhile: iI
        }
      }
      getEnabledCandidates(II) {
        return (0, zI.f)(II).filter((II => !(0, zI.t)(II)))
      }
      onFrame(II) {
        var JI;
        const iI = (0, ep.f)();
        if (!iI) return;
        const pI = null !== (JI = this.findOpenDropdown(iI)) && void 0 !== JI ? JI : iI,
          rI = performance.now(),
          mI = (0, ep.k)(pI.layer);
        if (mI !== this.layerKey || pI.root !== this.layerRoot) {
          const JI = this.focused;
          if (null !== this.layerKey && pI.root === this.layerRoot && JI && (0, zI.r)(JI, pI.root)) this.continueLayer(mI, JI), this.wasActive || this.resume(pI.root, rI);
          else {
            const JI = !this.wasActive && !II.wokeDevice,
              EI = "death" === this.layerKind || JI,
              gI = this.enterLayer(pI, mI);
            "popup" !== pI.layer.kind || pI !== iI || gI ? "menu" === pI.layer.kind && EI && "inGame" === wI.d.get("gameState") && !(0, gi.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = rI + bp.d) : (this.pressGuardExtends = JI, this.pressGuardUntilMs = rI + (JI ? bp.d : EI ? 500 : 250))
          }
        } else this.wasActive || this.resume(pI.root, rI);
        if (this.layerKind = pI.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), II.wokeDevice && this.focusPointedStop(pI.root), this.validateFocus(pI, rI), rI < this.pressGuardUntilMs && this.pressGuardExtends && (II.wasPressed((0, uI.j)("menuConfirm")) || II.wasPressed((0, uI.j)("menuBack"))) && (this.pressGuardUntilMs = rI + bp.d), rI >= this.pressGuardUntilMs && this.handleButtons(II, pI)) return;
        const EI = "hybrid" === Kp();
        if (EI && (II => {
            const JI = Pp();
            return JI !== Zp && (Zp = JI, hp.lock()), hp.update(II, (0, kI.i)().moveDeadzone)
          })(II.leftStick)) return gI = this.getHandoff(), qp = Dp(gI), Xp = Pp(), void xI.b.handOffHeldInput();
        var gI;
        this.handleDirections(II, pI, rI, !EI), this.handleScroll(II, pI)
      }
      findOpenDropdown(II) {
        const JI = II.root.querySelector(Yp);
        if (!JI || !(0, zI.q)(JI)) return null;
        let iI = this.dropdownLayers.get(JI);
        return iI || (this.dropdownLayerCounter++, iI = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: II.layer.kind,
          getRoot: () => JI,
          close: () => {
            (0, OI.l)(JI)
          },
          memoryKey: null
        }, this.dropdownLayers.set(JI, iI)), {
          layer: iI,
          root: JI,
          order: II.order
        }
      }
      focusPointedStop(II) {
        const JI = (0, eI.e)(),
          iI = JI ? document.elementFromPoint(JI.x, JI.y) : null;
        if (!iI || !II.contains(iI)) return;
        const pI = Bp(iI, II, this.getEnabledCandidates(II));
        pI && this.setFocus(pI, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(II, JI) {
        const iI = this.beginLayer(II, JI),
          pI = cp();
        return pI && Ir(pI, II.root) ? (this.takeOver(II.root, pI, this.enteredLayerAtMs), iI) : (this.restoreLayerFocus(II.root, iI), iI)
      }
      beginLayer(II, JI) {
        return this.layerKey = JI, this.layerRoot = II.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(JI)
      }
      restoreLayerFocus(II, JI) {
        const iI = JI && this.layerKey ? this.findRemembered(II, this.layerKey) : null;
        this.restoredFromMemory = null !== iI, this.setFocus(null !== iI && void 0 !== iI ? iI : this.pickInitial(II, {
          waitForContent: !0
        }))
      }
      continueLayer(II, JI) {
        this.layerKey = II;
        const iI = this.memory.enter(II);
        this.restoreOnFocusLoss = iI, this.movedInLayer && !iI && this.rememberFocus(JI)
      }
      resume(II, JI) {
        var iI;
        const pI = cp();
        pI && Ir(pI, II) ? this.takeOver(II, pI, JI) : null !== (iI = this.focused) && void 0 !== iI && iI.isConnected && vp(null, this.focused, (0, OI.B)(this.focused))
      }
      pickPreferred(II) {
        var JI;
        return null !== (JI = this.layerKey ? this.findRemembered(II, this.layerKey) : null) && void 0 !== JI ? JI : this.pickInitial(II, {
          waitForContent: !0
        })
      }
      findRemembered(II, JI) {
        return this.memory.has(JI) ? this.memory.recall(JI, this.getEnabledCandidates(II)) : null
      }
      getHandoff() {
        var II, JI, iI;
        const pI = null !== (II = this.focused) && void 0 !== II && II.isConnected ? this.focused : null,
          rI = null !== (JI = this.layerRoot) && void 0 !== JI && JI.isConnected ? this.layerRoot : null;
        return {
          point: pI ? (0, OI.B)(pI) : null !== (iI = this.lastFocusedCentre) && void 0 !== iI ? iI : this.getLayerStartPoint(rI),
          element: pI,
          direction: null
        }
      }
      getLayerStartPoint(II) {
        if (!II) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const JI = this.pickInitial(II, {
          includeDisabled: !0
        });
        return (0, OI.B)(null !== JI && void 0 !== JI ? JI : II)
      }
      takeOver(II, JI, iI) {
        const {
          element: pI,
          direction: rI,
          point: mI
        } = JI, EI = pI instanceof HTMLElement && (0, zI.r)(pI, II) ? pI : null;
        if (!rI) {
          const JI = this.focused;
          return EI ? this.setFocus(EI, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(II, mI), void(this.focused && this.focused === JI && this.focused.isConnected && vp(null, this.focused, (0, OI.B)(this.focused)))
        }
        if (this.dpadRepeats.get(rI).update(!0, iI), EI) return this.setFocus(EI, {
          scroll: !1,
          byUser: !0
        }), void this.move(II, rI, iI, !0);
        const gI = this.getEnabledCandidates(II),
          wI = gI.map(zp),
          MI = Fi(new DOMRect(mI.x, mI.y, 0, 0), wI, rI),
          uI = MI >= 0 ? MI : Wi(mI, wI);
        this.setFocus(uI >= 0 ? gI[uI] : this.pickInitial(II), {
          byUser: !0
        })
      }
      focusNearest(II, JI) {
        const iI = this.getEnabledCandidates(II),
          pI = Wi(JI, iI.map(zp));
        this.setFocus(pI >= 0 ? iI[pI] : this.pickInitial(II), {
          byUser: !0
        })
      }
      pickDefault(II) {
        let {
          includeDisabled: JI = !1,
          exclude: iI = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pI = [...II.querySelectorAll(Op)].filter((pI => (null === iI || void 0 === iI || !iI.has(pI)) && (JI ? (0, zI.x)(pI, II) : (0, zI.r)(pI, II)))),
          rI = sp(pI.map(op));
        return rI >= 0 ? pI[rI] : null
      }
      pickNewAreaStart(II, JI) {
        const iI = [...II.querySelectorAll(Up)].filter(zI.q);
        for (const pI of [...(0, zI.j)(II), ...iI]) {
          if (JI.has(pI)) continue;
          const II = this.getEnabledCandidates(pI),
            iI = sp(II.map(op));
          if (iI >= 0) return II[iI]
        }
        return null
      }
      pickInitial(II) {
        let {
          includeDisabled: JI = !1,
          waitForContent: iI = !1,
          enteredAtMs: pI = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const rI = this.pickDefault(II, {
          includeDisabled: JI
        });
        if (rI) return rI;
        const mI = II => JI ? (0, zI.f)(II) : this.getEnabledCandidates(II);
        let EI = [];
        for (const kI of (0, zI.j)(II))
          if (EI = mI(kI), EI.length > 0) break;
        if (0 === EI.length) {
          if (iI && performance.now() - pI < 1e4 && (0, zI.o)(II)) return null;
          EI = mI(II)
        }
        const gI = EI.map(zp),
          wI = GI(null),
          MI = EI.filter(((II, JI) => jI(gI[JI], wI))),
          uI = MI.length > 0 ? MI : EI,
          xI = sp(uI.map(op));
        return xI >= 0 ? uI[xI] : null
      }
      validateFocus(II, JI) {
        if (this.pendingFocus) {
          var iI, pI;
          const rI = this.pendingFocus.find();
          if (rI && (0, zI.r)(rI, II.root)) return this.pendingFocus = null, void this.setFocus(rI, {
            byUser: !0
          });
          JI > this.pendingFocus.untilMs && (null === (iI = (pI = this.pendingFocus).holdWhile) || void 0 === iI || !iI.call(pI)) && (this.pendingFocus = null)
        }
        const rI = this.focused,
          mI = !!rI && (0, zI.r)(rI, II.root);
        if (!(!mI && rI && rI === this.lastActivated && JI - this.lastActivatedAtMs < 5e3 && II.root.contains(rI) && (0, zI.q)(rI) && (0, zI.t)(rI))) {
          if (!mI && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = JI, void this.restoreLayerFocus(II.root, !0);
          if ((!mI || !this.movedInLayer && !this.scrolledInLayer) && !(JI - this.lastRefocusCheckMs < (mI ? 200 : 50)))
            if (this.lastRefocusCheckMs = JI, mI) {
              const iI = JI - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(II.root) : null,
                pI = null !== iI && void 0 !== iI ? iI : this.restoredFromMemory ? null : this.pickDefault(II.root);
              pI && pI !== rI && this.setFocus(pI)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const JI = this.pendingFocus;
                return this.focusNearest(II.root, this.lastFocusedCentre), void(this.pendingFocus = JI)
              }
              this.setFocus(this.pickPreferred(II.root))
            }
        }
      }
      handleButtons(II, JI) {
        if (II.wasPressed((0, uI.j)("menuToggleCursor"))) return yp(this.getHandoff()), !0;
        if (II.wasPressed((0, uI.j)("menuBack"))) {
          const II = (0, OI.l)(JI.root);
          return II ? this.setFocus(II, {
            byUser: !0
          }) : Bi(this, JI.root) || ((0, OI.f)(JI.root) ? this.returnToOpener(JI.root) : this.backToStrip(JI.root) || (0, ep.d)()), !0
        }
        const iI = (0, uI.j)("menuConfirm");
        var pI, rI;
        II.wasPressed(iI) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (pI = null === (rI = this.focused) || void 0 === rI ? void 0 : rI.getAttribute("data-pad-repeat")) && void 0 !== pI ? pI : null, this.confirmRepeated = II.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (II.wasReleased(iI)) {
          const II = this.confirmPressedOn;
          if (this.confirmPressedOn = null, II && !this.confirmRepeated && II === this.focused && II.isConnected && !(0, zI.t)(II)) {
            const iI = II.matches("[data-pad-tab]") ? II.closest(Qp) : null;
            iI ? this.enterTab(II, iI, JI.root, performance.now()) : this.activate(II)
          }
          return !0
        }
        return this.repeatConfirm(II, iI), Mp(this, II, JI)
      }
      repeatConfirm(II, JI) {
        const iI = this.confirmPressedOn;
        iI && null !== this.confirmRepeatKey && II.isHeld(JI) && (iI === this.focused && iI.isConnected && !(0, zI.t)(iI) && iI.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? iI.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(iI)) : this.confirmRepeatKey = null)
      }
      backToStrip(II) {
        const JI = this.focused;
        if (!(0, kI.i)().menuBackToCategories) return !1;
        const iI = null !== JI && void 0 !== JI && JI.isConnected ? this.tabStripNav.backToStrip(JI, this.getEnabledCandidates(II), II) : null;
        return iI && this.setFocus(iI, {
          byUser: !0
        }), null !== iI
      }
      returnToOpener(II) {
        const JI = this.lastActivatedKey;
        JI && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var iI;
          return null !== (iI = this.getEnabledCandidates(II).find((II => (0, OI.C)(II) === JI))) && void 0 !== iI ? iI : null
        })))
      }
      activate(II) {
        var JI;
        if ((0, Wp.b)(II) || (0, OI.D)(II)) return;
        this.lastActivatedKey = null !== (JI = (0, OI.C)(II)) && void 0 !== JI ? JI : this.lastActivatedKey, this.lastActivated = II, this.lastActivatedAtMs = performance.now(), this.rememberFocus(II);
        const iI = this.layerRoot;
        if (iI) {
          const JI = new Set(iI.querySelectorAll(Op)),
            pI = new Set(iI.querySelectorAll(`[data-pad-initial-area], ${Up}`)),
            rI = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var rI;
            return (0, zI.r)(II, iI) ? null : null !== (rI = this.pickDefault(iI, {
              exclude: JI
            })) && void 0 !== rI ? rI : this.pickNewAreaStart(iI, pI)
          }), 5e3, (() => II.isConnected && (0, zI.t)(II) && performance.now() - rI < 6e4))
        }(0, OI.d)(II), (0, OI.j)(II)
      }
      handleDirections(II, JI, iI, pI) {
        const rI = ti(JI.layer.kind) ? (0, uI.j)("chat") : null;
        for (const gI of PI.x) {
          this.dpadRepeats.get(gI).update(II.isHeld(gI), iI) && (gI !== rI || II.wasPressed(gI)) && this.move(JI.root, gI, iI, !0)
        }
        const mI = pI ? (0, PI.h)(II.leftStick, (0, kI.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          EI = this.stickRepeat.update((0, PI.bb)(mI), iI);
        if (EI && this.move(JI.root, EI, iI, !0), this.retryMove && iI >= this.retryMove.atMs) {
          const {
            direction: II
          } = this.retryMove;
          this.retryMove = null, this.move(JI.root, II, iI, !1)
        }
      }
      move(II, JI, iI, pI) {
        var rI;
        let mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (rI = this.tabOpenWait) || void 0 === rI ? void 0 : rI.wait) && JI === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const EI = this.focused;
        if (!EI || !EI.isConnected) {
          const JI = this.pickInitial(II);
          return void(JI && this.setFocus(JI, {
            byUser: !0
          }))
        }
        const gI = "Left" === JI || "Right" === JI,
          wI = gI ? (0, Wp.b)(EI) : null;
        if (wI) return void wI.adjust("Left" === JI ? -1 : 1);
        const MI = II => null !== II.closest("[data-pad-friends-column]"),
          uI = MI(EI),
          xI = zp(EI),
          kI = gI || EI.closest(Qp) ? null : (II => {
            const JI = new Map;
            return iI => {
              const pI = iI.closest(Qp);
              if (!pI) return !1;
              let rI = JI.get(pI);
              if (void 0 === rI) {
                const iI = zp(pI);
                rI = Ci(II, iI) && (iI.right <= II.left || iI.left >= II.right), JI.set(pI, rI)
              }
              return rI
            }
          })(xI),
          eI = null !== EI.closest(Rp),
          PI = this.getEnabledCandidates(II).filter((II => II !== EI && (gI || MI(II) === uI) && !(null !== kI && void 0 !== kI && kI(II)) && (eI || !II.closest(Rp)))),
          DI = PI.map(zp),
          LI = FI(EI, "y", II),
          XI = GI(LI);
        if (!mI && !jI(xI, XI)) {
          const II = PI.filter(((II, JI) => jI(DI[JI], XI)));
          if (II.length > 0) {
            const JI = {
              x: XI.left + XI.width / 2,
              y: XI.top + XI.height / 2
            };
            return void this.setFocus(II[Wi(JI, II.map(zp))], {
              byUser: !0
            })
          }
        }
        const HI = gI ? ((II, JI, iI) => {
            const pI = zp(II),
              rI = II.closest(Qp),
              mI = rI ? zp(rI) : null;
            return JI.map(((JI, EI) => {
              const gI = iI[EI];
              if (gI.bottom > pI.top && gI.top < pI.bottom) return !0;
              const wI = JI.closest(Qp);
              if (rI && mI) return wI !== rI && (null !== wI || gI.bottom <= mI.top || gI.top >= mI.bottom);
              if (wI) return !Ci(pI, zp(wI));
              let MI = II;
              for (let iI = II.parentElement; iI && !iI.contains(JI); iI = iI.parentElement) MI = iI;
              const uI = zp(MI);
              return gI.right > uI.left && gI.left < uI.right
            }))
          })(EI, PI, DI) : void 0,
          qI = gI && !EI.closest(Qp) ? (II => II.map((II => !II.closest(jp))))(PI) : void 0,
          hI = ((II, JI) => {
            const iI = [];
            for (let rI = II; rI; rI = rI.parentElement) iI.push(rI);
            const pI = new Map;
            return iI.forEach(((II, JI) => {
              pI.set(II, iI.length - 1 - JI)
            })), JI.map((II => {
              for (let JI = II; JI; JI = JI.parentElement) {
                const II = pI.get(JI);
                if (void 0 !== II) return II
              }
              return -1
            }))
          })(EI, PI),
          ZI = gI ? "x" : "y",
          KI = FI(EI, ZI, II);
        let yI = Fi(xI, DI, JI, hI, HI, qI);
        if (yI >= 0 && KI && !KI.contains(PI[yI])) {
          const II = PI.flatMap(((II, JI) => KI.contains(II) ? [JI] : [])),
            iI = JI => JI && II.map((II => JI[II])),
            pI = Fi(xI, II.map((II => DI[II])), JI, II.map((II => hI[II])), iI(HI), iI(qI));
          yI = pI >= 0 ? II[pI] : yI
        }
        if (yI >= 0) return void this.moveTo(EI, PI[yI], PI, II, JI, mI);
        if (!pI) return;
        const cI = "Right" === JI || "Down" === JI ? 1 : -1;
        if (KI && bI(KI, ZI, cI)) {
          const II = "y" === ZI ? KI.clientHeight : KI.clientWidth;
          WI(KI, ZI, cI * II * .5), this.retryMove = {
            direction: JI,
            atMs: iI + 80
          }
        }
      }
      moveTo(II, JI, iI, pI, rI, mI) {
        const EI = this.tabStripNav.findTabContent(II, JI, iI);
        EI && "true" !== II.dataset.padSelected ? this.openTab(II, EI, pI, rI) : mI && !EI || this.setFocus(this.tabStripNav.redirect(II, JI, iI, pI), {
          byUser: !0
        })
      }
      openTab(II, JI, iI, pI) {
        const rI = JI.parentElement;
        (0, OI.d)(II), this.focusWhenFound((() => "true" !== II.dataset.padSelected ? null : JI.isConnected ? this.tabStripNav.pickContentStart(JI, this.getEnabledCandidates(iI), iI) : rI ? this.tabStripNav.pickReplacedContentStart(II, rI, this.getEnabledCandidates(iI), iI) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: pI
        }
      }
      enterTab(II, JI, iI, pI) {
        this.move(iI, (II => {
          const JI = [...II.querySelectorAll(Sp)].filter((JI => JI.closest(tp) === II));
          if (JI.length >= 2) {
            const II = JI[0].getBoundingClientRect(),
              iI = JI[1].getBoundingClientRect();
            return Math.abs(iI.top - II.top) > Math.abs(iI.left - II.left) ? "Right" : "Down"
          }
          const iI = II.getBoundingClientRect();
          return iI.height > iI.width ? "Right" : "Down"
        })(JI), pI, !1, !0), this.focused !== II || this.pendingFocus || this.activate(II)
      }
      handleScroll(II, JI) {
        const iI = (0, PI.h)(II.rightStick, .2);
        if (0 === iI.x && 0 === iI.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const pI = II.dtMs / 1e3;
        for (const mI of ["x", "y"]) {
          var rI;
          const II = iI[mI];
          if (0 === II) continue;
          const EI = null !== (rI = FI(this.focused, mI, JI.root)) && void 0 !== rI ? rI : AI(JI.root, mI);
          if (!EI) continue;
          const gI = Math.sign(II) * II * II * 1500 * pI + this.scrollRemainder[mI],
            wI = Math.trunc(gI);
          this.scrollRemainder[mI] = gI - wI, 0 !== wI && (WI(EI, mI, wI), this.scrolledInLayer = !0)
        }
      }
    };
    var ir = iI(11755);
    var pr = iI(12286),
      rr = iI(12294);
    const mr = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Er = {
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
          ...mr,
          minIntervalMs: 1e3
        },
        preview: {
          ...mr,
          minIntervalMs: 0
        }
      };
    const gr = new class {
        constructor(II) {
          this.deps = II, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = II => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", II))
          }
        }
        play(II, JI) {
          const iI = Er[II];
          if (!this.deps.isVibrationOn() || iI.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const pI = this.lastPlayedMs[II];
          if (void 0 !== pI && JI - pI < iI.minIntervalMs) return !1;
          const rI = this.deps.getActuator();
          if (!rI) return !1;
          this.lastPlayedMs[II] = JI;
          const {
            duration: mI,
            strongMagnitude: EI,
            weakMagnitude: gI
          } = iI;
          try {
            rI.playEffect("dual-rumble", {
              duration: mI,
              strongMagnitude: EI,
              weakMagnitude: gI
            }).catch(this.logFailure)
          } catch (wI) {
            this.logFailure(wI)
          }
          return !0
        }
      }({
        getActuator: () => (II => {
          const JI = null === II || void 0 === II ? void 0 : II.vibrationActuator;
          return "function" === typeof(null === JI || void 0 === JI ? void 0 : JI.playEffect) ? JI : null
        })(EI.e.getActiveGamepad()),
        isVibrationOn: () => (0, kI.i)().vibration,
        isPadInUse: eI.n
      }),
      wr = II => {
        gr.play(II, performance.now())
      };
    var Mr = iI(11760),
      ur = iI(5944),
      xr = iI(822),
      kr = iI(32),
      er = iI(1259);
    class Pr {
      constructor(II) {
        this.deps = II
      }
      check() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const JI = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!JI) return "skipped";
        const iI = II ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === iI || this.deps.readReportedVisitId() === iI ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(iI), this.deps.qx(JI, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Dr = "controllerUsageReportedVisit";
    var Lr = iI(1857),
      Xr = iI(2421),
      Hr = iI(2002),
      qr = iI(1612);
    const hr = II => ({
        translationKey: `controller:${II}`
      }),
      Zr = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: hr("padButtonView"),
        Menu: hr("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: hr("padButtonDpadUp"),
        Down: hr("padButtonDpadDown"),
        Left: hr("padButtonDpadLeft"),
        Right: hr("padButtonDpadRight"),
        Home: hr("padButtonHome"),
        LeftStick: hr("padButtonLeftStick"),
        RightStick: hr("padButtonRightStick")
      },
      Kr = {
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
          View: hr("padButtonCreate"),
          Menu: hr("padButtonOptions")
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
      yr = (II, JI) => {
        var iI;
        const pI = null !== (iI = Kr[II][JI]) && void 0 !== iI ? iI : Zr[JI];
        return "string" === typeof pI ? pI : (0, rI.x)(qr.i.get().getCurrentLanguageCode(), pI.translationKey)
      },
      cr = II => {
        let {
          glyph: JI,
          family: iI,
          className: pI
        } = II;
        const rI = (0, eI.E)(),
          mI = null !== iI && void 0 !== iI ? iI : rI,
          EI = (0, Mr.f)(mI, JI);
        return (0, tI.jsx)("span", {
          className: sI()("ControllerGlyph", pI),
          role: "img",
          "aria-label": yr(mI, JI),
          style: {
            "--pad-glyph-mask": `url(${EI})`,
            "--pad-glyph-aspect": (0, Mr.c)(mI, JI)
          }
        })
      };
    var nr = iI(2640);
    const Cr = II => {
      let {
        action: JI
      } = II;
      const {
        t: iI
      } = (0, rI.D)();
      switch (JI.kind) {
        case "reload":
          return (0, tI.jsx)("span", {
            children: iI("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, tI.jsx)(nr.c, {
            text: JI.description ? [{
              icon: JI.icon
            }, ` ${JI.description}`] : [{
              icon: JI.icon
            }]
          });
        case "touchButton":
          return (0, tI.jsx)(nr.c, {
            text: JI.label
          })
      }
    };
    var Fr = iI(12296);
    const Nr = II => {
      let {
        hold: JI
      } = II;
      return (0, tI.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${JI.holdMs}ms`
        },
        children: (0, tI.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, JI.id)
    };
    var Ar = iI(12325),
      Vr = iI(12331),
      br = iI(12335),
      Wr = iI(12316);
    const Gr = () => {
        const {
          gameState: II
        } = (0, wI.o)(["gameState"]), JI = (0, eI.C)(), [pI, rI] = (0, oI.useState)(!1), [mI, EI] = (0, oI.useState)(!1);
        return (0, oI.useEffect)((() => {
          "inGame" === II && rI(!0)
        }), [II]), (0, oI.useEffect)((() => {
          if (!pI) return;
          let II = null,
            JI = !1;
          return Promise.all([iI.e(103), iI.e(125), iI.e(349), iI.e(350), iI.e(114), iI.e(319), iI.e(168)]).then((() => iI(44178))).then((II => II.startWasmPadGameplay)).then((iI => {
            JI || (II = iI())
          })).catch((II => {
            console.error("Pad gameplay failed to load", II), JI || EI(!0)
          })), () => {
            var iI;
            JI = !0, null === (iI = II) || void 0 === iI || iI()
          }
        }), [pI]), (0, oI.useEffect)((() => {
          mI && JI && (EI(!1), Lr.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((II => {
            !0 === II && (0, Xr.reloadBloxd)()
          })))
        }), [mI, JI]), (0, tI.jsxs)(tI.Fragment, {
          children: [(0, tI.jsx)(jr, {}), (0, tI.jsx)(or, {}), (0, tI.jsx)(fr, {})]
        })
      },
      jr = () => {
        const {
          t: II
        } = (0, rI.D)(), JI = (0, eI.C)(), {
          gameState: iI,
          isUiHidden: pI
        } = (0, wI.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: mI
        } = (0, kI.o)(), EI = (0, Fr.h)(), gI = (0, Fr.l)(), [MI, xI] = (0, oI.useState)(br.b);
        return (0, Hr.d)(Wr.m, xI), !JI || mI || pI || "inGame" !== iI || !EI && !MI ? null : (0, tI.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [EI && (0, tI.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, tI.jsx)(cr, {
              glyph: (0, uI.j)("actionButton")
            }), (0, tI.jsx)(Cr, {
              action: EI
            }), gI && (0, tI.jsx)("span", {
              className: "PadActionHintMore",
              children: II("controller:gameplayActionWheelHint")
            })]
          }), MI && (0, tI.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, tI.jsx)(cr, {
              glyph: (0, uI.j)("pickBlock")
            }), (0, tI.jsx)("span", {
              children: II("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      or = () => {
        const {
          t: II
        } = (0, rI.D)(), JI = (0, eI.C)(), {
          gameState: iI,
          isUiHidden: pI
        } = (0, wI.o)(["gameState", "isUiHidden"]), [mI, EI] = (0, oI.useState)(Ar.e);
        return (0, Hr.d)(Wr.l, EI), JI && !pI && "inGame" === iI && mI ? (0, tI.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, tI.jsx)("span", {
            children: II("controller:gameplayDropStack")
          }), (0, tI.jsx)(Nr, {
            hold: mI
          })]
        }) : null
      },
      fr = () => {
        const {
          t: II
        } = (0, rI.D)(), JI = (0, eI.C)(), {
          gameState: iI,
          isUiHidden: pI
        } = (0, wI.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: mI
        } = (0, kI.o)(), [EI, gI] = (0, oI.useState)(Vr.d);
        return (0, Hr.d)(Wr.k, gI), JI && !pI && "inGame" === iI && EI ? (0, tI.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!mI && (0, tI.jsx)(cr, {
            glyph: (0, uI.j)("attack")
          }), (0, tI.jsx)("span", {
            children: II("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var sr = iI(12340),
      tr = iI(4376),
      Sr = iI(11739);
    const Tr = II => II && !(0, sr.c)(ei.d.get("shopInfo")),
      dr = () => {
        const II = "inGame" === (0, wI.o)(["gameState"]).gameState;
        return (0, tr.i)("shopInfo", (() => {
          (0, Sr.g)(Tr(II))
        })), (0, oI.useEffect)((() => {
          (0, Sr.g)(Tr(II))
        }), [II]), null
      },
      ar = () => {
        const {
          t: II
        } = (0, rI.D)(), {
          hideButtonHints: JI
        } = (0, kI.o)();
        (0, eI.E)();
        const iI = (0, sJ.m)();
        return (0, oI.useEffect)((() => (() => {
          const II = xI.b.register({
              name: "inventory",
              isActive: mi.isActive,
              onFrame: mi.onFrame,
              onDeactivate: mi.onDeactivate,
              wakePressActs: mi.wakePressActs
            }),
            JI = II => {
              mi.noteRealPointer(II), mi.shouldBlockRealPointer(II) && II.stopPropagation()
            };
          for (const EI of Ei) window.addEventListener(EI, JI, !0);
          const iI = (0, vI.n)((() => {
              "inventory" !== xI.b.getActiveConsumerName() && mi.forgetSurface()
            })),
            pI = II => {
              const JI = II.target;
              (0, eI.n)() && (0, QI.g)(JI) && JI.closest(ZJ) && (0, vI.l)() && (0, vI.s)(JI)
            };
          document.addEventListener("focusout", pI, !0);
          const {
            invalidate: rI,
            onScroll: mI
          } = mi.targets;
          return document.addEventListener("scroll", mI, !0), window.addEventListener("resize", rI), () => {
            II(), iI();
            for (const II of Ei) window.removeEventListener(II, JI, !0);
            document.removeEventListener("scroll", mI, !0), document.removeEventListener("focusout", pI, !0), window.removeEventListener("resize", rI), mi.targets.disconnect()
          }
        })()), []), (0, tI.jsxs)(tI.Fragment, {
          children: [(0, tI.jsx)(aI, {
            placer: mi.ring,
            className: "InventorySlotCursorRing"
          }), iI.showing && !JI && (0, tI.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: lI(iI).map((JI => {
              let {
                actions: pI,
                labelKey: rI
              } = JI;
              return (0, tI.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [pI.map((II => (0, tI.jsx)(cr, {
                  glyph: (0, uI.j)(II)
                }, II))), (0, tI.jsx)("span", {
                  children: II(`controller:${rI}`)
                }), "inventoryDrop" === rI && iI.dropStackHold && (0, tI.jsx)(Nr, {
                  hold: iI.dropStackHold
                })]
              }, rI)
            }))
          })]
        })
      },
      Or = [{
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
      Yr = II => Array.from(II).map((II => ({
        type: "char",
        char: II,
        width: 1
      }))),
      Rr = function(II) {
        return {
          type: "command",
          command: II,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Qr = [Rr("page", 2), Rr("otherPage"), Rr("caretLeft"), Rr("space", 3), Rr("caretRight"), Rr("close", 1.5), Rr("submit", 1.5)],
      Ur = [Rr("page", 2), Rr("otherPage"), Rr("caretLeft"), Rr("space", 2), Rr("caretRight"), Rr("newline"), Rr("close", 1.5), Rr("submit", 1.5)],
      lr = [
        [...Yr("1234567890"), Rr("backspace")], Yr("qwertyuiop/"), Yr("asdfghjkl'?"), [Rr("shift", 2), ...Yr("zxcvbnm,.")]
      ],
      vr = [
        [...Yr("1234567890"), Rr("backspace")], Yr("!@#$%^&*()/"), Yr('-_=+[]{};:"'), Yr("~`|\\<>'\u20ac\xa3,.")
      ],
      zr = {
        letters: lr,
        accents: [
          [...Yr("1234567890"), Rr("backspace")], Yr("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Yr("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Rr("shift", 2), ...Yr("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: vr
      },
      Br = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Im = (II, JI) => "letters" === II ? JI ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === II ? "symbols" : "accents"
      },
      Jm = function(II, JI) {
        const iI = ((II, JI) => [...zr[II], JI ? Ur : Qr])(II, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === JI) return iI;
        const pI = Math.min(2, im(iI[0]) / JI);
        return [Array.from({
          length: JI
        }, ((II, JI) => ({
          type: "phrase",
          phraseIndex: JI,
          width: pI
        }))), ...iI]
      },
      im = II => II.reduce(((II, JI) => II + JI.width), 0),
      pm = II => Math.max(...II.map(im)),
      rm = (II, JI) => {
        const iI = II[JI.row];
        let pI = (pm(II) - im(iI)) / 2;
        for (let rI = 0; rI < JI.col; rI++) pI += iI[rI].width;
        return pI + iI[JI.col].width / 2
      },
      mm = (II, JI, iI) => {
        let pI = 0,
          rI = 1 / 0;
        for (let mI = 0; mI < II[JI].length; mI++) {
          const EI = Math.abs(rm(II, {
            row: JI,
            col: mI
          }) - iI);
          EI < rI - 1e-9 && (pI = mI, rI = EI)
        }
        return pI
      },
      Em = (II, JI) => {
        const iI = Math.max(0, Math.min(II.length - 1, JI.row));
        return {
          row: iI,
          col: Math.max(0, Math.min(II[iI].length - 1, JI.col))
        }
      },
      gm = (II, JI, iI) => "once" === II && JI - iI <= 400 ? "caps" : "off" === II ? "once" : "off",
      wm = (II, JI) => "once" === II && (II => II.toLowerCase() !== II.toUpperCase())(JI) ? "off" : II,
      Mm = (II, JI, iI) => {
        if ("symbols" === JI || "off" === iI) return II;
        const pI = II.toUpperCase();
        return 1 === pI.length ? pI : II
      };
    var um = iI(12192),
      xm = iI(12351);
    const km = {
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
      em = ["gE", "nameTag"],
      Pm = II => {
        const JI = II.target instanceof HTMLTextAreaElement && !em.includes(II.kind);
        return Jm(II.page, "chat" === II.kind ? xm.h.length : 0, JI)
      },
      Dm = II => {
        const JI = II.getBoundingClientRect(),
          iI = window.innerHeight,
          pI = JI.top + JI.height / 2 < iI / 2 ? "bottom" : "top",
          rI = "bottom" === pI ? iI - JI.bottom - 6 : JI.top - 6;
        return {
          placement: pI,
          maxHeightPx: Math.min(.46 * iI, Math.max(.3 * iI, rI))
        }
      },
      Lm = II => {
        (0, oi.j)(II) ? (0, oi.d)().close(): (Jr.noteChosenStop(II), II.blur())
      };
    class Xm {
      constructor(II) {
        this.host = II, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(II, JI) {
        this.phraseTexts = II, this.phrasesFill = JI
      }
      pressKey(II) {
        const JI = this.host.getState(),
          iI = Pm(JI),
          pI = iI[II.row][II.col];
        this.host.setState({
          ...JI,
          focus: II,
          preferredX: rm(iI, II)
        }), "char" === pI.type ? this.typeChar(pI.char) : "command" === pI.type ? this.runCommand(pI.command) : this.sendPhrase(pI.phraseIndex)
      }
      runCommand(II) {
        const JI = this.host.getState();
        switch (II) {
          case "backspace":
            (0, QI.b)(JI.target);
            break;
          case "space":
            (0, QI.c)(JI.target, " ");
            break;
          case "newline":
            (0, QI.c)(JI.target, "\n");
            break;
          case "caretLeft":
            (0, QI.j)(JI.target, -1);
            break;
          case "caretRight":
            (0, QI.j)(JI.target, 1);
            break;
          case "shift": {
            const II = performance.now();
            this.host.setState({
              ...JI,
              shift: gm(JI.shift, II, this.lastShiftPressMs)
            }), this.lastShiftPressMs = II;
            break
          }
          case "page":
          case "otherPage": {
            const iI = Im(JI.page, JI.accentsFirst)[II];
            this.host.setState({
              ...JI,
              page: iI,
              focus: Em(Pm({
                ...JI,
                page: iI
              }), JI.focus)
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
            (0, oi.j)(JI.target) && (0, oi.d)().selectNextChannel()
        }
      }
      submit() {
        var II, JI;
        const {
          target: iI
        } = this.host.getState();
        this.host.hide(), (0, oi.j)(iI) ? (0, oi.d)().submit() : (Jr.noteChosenStop(iI), null === (II = (JI = (0, oi.g)(iI)).submit) || void 0 === II || II.call(JI), document.activeElement === iI && iI.blur())
      }
      close() {
        const {
          target: II
        } = this.host.getState();
        this.host.hide(), Lm(II)
      }
      typeChar(II) {
        const {
          target: JI,
          page: iI,
          shift: pI
        } = this.host.getState();
        (0, QI.c)(JI, Mm(II, iI, pI)), this.host.setState({
          ...this.host.getState(),
          shift: wm(pI, II)
        })
      }
      sendPhrase(II) {
        if (this.phrasesFill) {
          const {
            target: JI
          } = this.host.getState(), iI = this.phraseTexts[II];
          iI && (JI.setSelectionRange(0, JI.value.length), (0, QI.c)(JI, iI))
        } else xm.j.claim(performance.now()) && (this.host.hide(), (0, oi.d)().sendLine(this.phraseTexts[II]))
      }
    }
    var Hm = iI(12222);
    const qm = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      hm = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Zm {
      constructor(II, JI) {
        this.host = II, this.editor = JI, this.lastDirection = null, this.navRepeat = new PI.c((0, DI.d)(qm)), this.commandRepeats = new Map(Or.filter((II => {
          let {
            repeats: JI
          } = II;
          return JI
        })).map((II => {
          let {
            command: JI
          } = II;
          return [JI, (0, DI.d)(hm)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const II of this.commandRepeats.values()) II.reset()
      }
      onVisibleFrame(II) {
        const JI = performance.now();
        for (const {
            command: rI,
            action: mI
          }
          of Or) {
          const iI = (0, uI.j)(mI),
            pI = this.commandRepeats.get(rI);
          if ((pI ? pI.update(II.isHeld(iI), JI) : II.wasPressed(iI)) && (this.editor.runCommand(rI), !this.host.getState().visible)) return
        }
        if (II.wasPressed((0, uI.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const iI = this.readNavDirection(II);
        this.lastDirection = iI;
        const pI = this.navRepeat.update(iI, JI);
        pI && this.navigate(pI)
      }
      onHiddenFrame(II, JI) {
        var iI;
        if (II.wasPressed((0, uI.j)("keyboardClose"))) return void Lm(JI);
        const pI = (0, uI.j)("keyboardType");
        if (II.wasPressed(pI)) return xI.b.consumeButton(pI), void this.host.open(JI);
        const rI = this.readNavDirection(II),
          mI = null !== rI && rI !== this.lastDirection;
        if (this.lastDirection = rI, !mI || (0, oi.j)(JI)) return;
        const EI = (null === (iI = (0, ep.f)()) || void 0 === iI ? void 0 : iI.root.contains(JI)) || null !== JI.closest(".EntireInventoryWrapper");
        Lm(JI), EI && xI.b.handOffHeldInput()
      }
      navigate(II) {
        const JI = this.host.getState();
        if ("Up" === II && 0 === JI.focus.row && "chat" === JI.kind) return (0, oi.d)().stepHistory(), void this.host.setState({
          ...JI
        });
        const iI = ((II, JI, iI, pI) => {
          if ("Left" === iI || "Right" === iI) {
            const pI = II[JI.row].length,
              rI = (JI.col + ("Right" === iI ? 1 : -1) + pI) % pI,
              mI = {
                row: JI.row,
                col: rI
              };
            return {
              pos: mI,
              preferredX: rm(II, mI)
            }
          }
          const rI = (JI.row + ("Down" === iI ? 1 : -1) + II.length) % II.length;
          return {
            pos: {
              row: rI,
              col: mm(II, rI, pI)
            },
            preferredX: pI
          }
        })(Pm(JI), JI.focus, II, JI.preferredX);
        this.host.setState({
          ...JI,
          focus: iI.pos,
          preferredX: iI.preferredX
        })
      }
      readNavDirection(II) {
        for (const JI of PI.x)
          if (II.isHeld(JI)) return JI;
        return (0, PI.bb)((0, PI.h)(II.leftStick, (0, kI.i)().moveDeadzone))
      }
    }
    const Km = ["Up", "Down", "Left", "Right"],
      ym = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const cm = new class {
      constructor() {
        this.state = km, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Xm(this), this.padInput = new Zm(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(II) {
        const JI = II.visible !== this.state.visible;
        this.state = II;
        for (const iI of this.listeners) iI();
        JI && MI.p.Mx(Hm.d, II.visible)
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      install() {
        const II = xI.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, QI.g)(document.activeElement),
            onFrame: II => {
              this.onFrame(II)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: II => Km.includes(II) || !this.state.visible && II === (0, uI.j)("keyboardType")
          }),
          JI = II => {
            const JI = II.target;
            (0, QI.g)(JI) && (JI === this.pendingChatInput || (0, eI.n)() ? this.open(JI) : this.state.visible && JI !== this.state.target && (this.ownedField = null, this.hide()))
          },
          iI = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          pI = II => {
            II.isTrusted && this.state.visible && (II => !II.repeat && !ym.has(II.key) && !(0, um.b)(II.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(II.key))(II) && this.hide()
          },
          rI = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Dm(this.state.target)
            })
          };
        document.addEventListener("focusin", JI, !0), document.addEventListener("focusout", iI, !0), window.addEventListener("keydown", pI, !0), window.addEventListener("resize", rI);
        const mI = MI.p.subscribe(Wr.c, (() => {
            this.openChat()
          })),
          EI = MI.p.subscribe(Hm.h, (II => {
            this.openForField(II)
          }));
        return () => {
          II(), document.removeEventListener("focusin", JI, !0), document.removeEventListener("focusout", iI, !0), window.removeEventListener("keydown", pI, !0), window.removeEventListener("resize", rI), MI.p.unsubscribe(mI), MI.p.unsubscribe(EI), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const II = (0, oi.d)();
        II ? document.activeElement !== II.input ? (this.clearPendingChat(), this.pendingChatInput = II.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), II.open()) : this.open(II.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(II) {
        (0, QI.g)(II) ? (document.activeElement !== II && II.focus(), document.activeElement === II && this.open(II)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", II)
      }
      open(II) {
        var JI;
        if (this.clearPendingChat(), this.ownedField = II, this.state.visible && this.state.target === II) return;
        this.restoreInputMode(), (0, QI.n)(II), this.savedInputMode = II.getAttribute("inputmode"), II.setAttribute("inputmode", "none");
        const iI = {
          ...km,
          visible: !0,
          target: II,
          kind: (0, oi.j)(II) ? "chat" : null !== (JI = (0, oi.g)(II).kind) && void 0 !== JI ? JI : null,
          accentsFirst: (pI = qr.i.get().getCurrentLanguageCode(), Br.has(pI)),
          ...Dm(II)
        };
        var pI;
        const rI = Pm(iI),
          mI = ((II, JI) => {
            for (let iI = 0; iI < II.length; iI++) {
              const pI = II[iI].findIndex((II => "char" === II.type && II.char === JI));
              if (-1 !== pI) return {
                row: iI,
                col: pI
              }
            }
            return null
          })(rI, "q");
        this.padInput.reset(), this.setState({
          ...iI,
          focus: mI,
          preferredX: rm(rI, mI)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(km))
      }
      onFrame(II) {
        if (this.releaseLostField()) return;
        const JI = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(II) : (0, QI.g)(JI) && this.padInput.onHiddenFrame(II, JI)
      }
      releaseLostField() {
        const II = this.ownedField;
        return !(null === II || II.isConnected && document.activeElement === II) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: II
        } = this.state;
        II && (null === this.savedInputMode ? II.removeAttribute("inputmode") : II.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var nm = iI(12353),
      Cm = iI(5678),
      Fm = iI(1639);
    const Nm = new Map(Or.map((II => {
        let {
          command: JI,
          action: iI
        } = II;
        return [JI, iI]
      }))),
      Am = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Vm = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        gE: "controller:keyboardTargetBookTitle"
      },
      bm = II => {
        const JI = (() => {
          const [, II] = (0, oI.useReducer)((II => II + 1), 0);
          return II
        })();
        (0, oI.useEffect)((() => {
          if (!II) return;
          const iI = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const rI of iI) II.addEventListener(rI, JI);
          document.addEventListener("selectionchange", JI);
          const pI = new MutationObserver(JI);
          return pI.observe(II, {
            attributeFilter: ["placeholder"]
          }), () => {
            pI.disconnect();
            for (const pI of iI) II.removeEventListener(pI, JI);
            document.removeEventListener("selectionchange", JI)
          }
        }), [II, JI])
      },
      Wm = II => {
        II.preventDefault()
      },
      Gm = II => {
        "mouse" !== II.pointerType && II.preventDefault()
      },
      jm = () => {
        var II;
        const {
          t: JI
        } = (0, rI.D)(), iI = (() => {
          const [II, JI] = (0, oI.useState)(cm.getState());
          return (0, oI.useEffect)((() => cm.subscribe((() => {
            JI(cm.getState())
          }))), []), II
        })(), pI = (0, eI.C)(), mI = (0, oI.useRef)(null);
        (0, kI.o)(), (0, eI.E)(), (0, oI.useEffect)((() => {
          const II = cm.install(),
            JI = null;
          return () => {
            II(), null === JI || void 0 === JI || JI()
          }
        }), []);
        const EI = (0, nm.t)(),
          gI = iI.visible && "chat" === iI.kind ? iI.target : null;
        bm(gI);
        const wI = null !== (II = null === gI || void 0 === gI ? void 0 : gI.value) && void 0 !== II ? II : "",
          MI = (0, xm.d)(wI, wI.startsWith("/") ? (0, Cm.e)() : [], xm.h.length),
          xI = wI.startsWith("/"),
          PI = xI ? xm.h.map(((II, JI) => {
            var iI;
            return null !== (iI = MI[JI]) && void 0 !== iI ? iI : ""
          })) : EI;
        if ((0, oI.useEffect)((() => {
            cm.editor.setPhraseRow(PI, xI)
          })), (0, oI.useEffect)((() => {
            const II = mI.current;
            if (II) return II.addEventListener("touchstart", Wm, {
              passive: !1
            }), () => {
              II.removeEventListener("touchstart", Wm)
            }
          }), [iI.visible]), !iI.visible) return null;
        const DI = Pm(iI),
          LI = pm(DI),
          XI = II => "char" === II.type ? Mm(II.char, iI.page, iI.shift) : "phrase" === II.type ? PI[II.phraseIndex] : (II => {
            switch (II) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === iI.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Am[Im(iI.page, iI.accentsFirst)[II]];
              case "space":
                return JI("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return JI("chat" === iI.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(II.command),
          HI = II => {
            cm.editor.pressKey(II)
          };
        return (0, tI.jsxs)(Fm.d, {
          level: 3,
          ref: mI,
          className: sI()(oi.p, "top" === iI.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: iI.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": DI.length,
            "--pad-keyboard-height": `${iI.maxHeightPx}px`
          },
          onPointerDown: Gm,
          onMouseDown: Wm,
          children: [(0, tI.jsx)(om, {
            target: iI.target,
            label: iI.kind ? JI(Vm[iI.kind]) : iI.target.placeholder || JI("controller:keyboardTargetText")
          }), (0, tI.jsx)("div", {
            className: "PadKeyboardRows",
            children: DI.map(((II, JI) => (0, tI.jsx)("div", {
              className: sI()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === II[0].type
              }),
              children: II.map(((II, rI) => {
                const mI = pI && iI.focus.row === JI && iI.focus.col === rI,
                  EI = "command" === II.type ? Nm.get(II.command) : void 0;
                return (0, tI.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: II.width / LI * 100 + "%"
                  },
                  children: (0, tI.jsxs)(Fm.d, {
                    level: 2,
                    className: sI()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: mI,
                      PadKeyboardKeyCommand: "command" === II.type,
                      PadKeyboardKeyPhrase: "phrase" === II.type,
                      PadKeyboardKeyActive: "command" === II.type && "shift" === II.command && "off" !== iI.shift,
                      PadKeyboardKeySubmit: "command" === II.type && "submit" === II.command
                    }),
                    role: "button",
                    onClick: () => {
                      HI({
                        row: JI,
                        col: rI
                      })
                    },
                    onTouchEnd: II => {
                      var iI, pI;
                      II.preventDefault(), iI = II.changedTouches[0], pI = II.currentTarget.getBoundingClientRect(), iI && iI.clientX >= pI.left && iI.clientX <= pI.right && iI.clientY >= pI.top && iI.clientY <= pI.bottom && HI({
                        row: JI,
                        col: rI
                      })
                    },
                    children: [(0, tI.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: XI(II)
                    }), pI && EI && (0, tI.jsx)(cr, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, uI.j)(EI)
                    })]
                  })
                }, rI)
              }))
            }, JI)))
          })]
        })
      },
      om = II => {
        let {
          target: JI,
          label: iI
        } = II;
        bm(JI);
        const pI = (0, oI.useRef)(null),
          rI = (0, oI.useRef)(null),
          mI = JI instanceof HTMLTextAreaElement;
        (0, oI.useLayoutEffect)((() => {
          const II = pI.current,
            JI = rI.current;
          mI ? II.scrollTop = JI.offsetTop - II.clientHeight / 2 : II.scrollLeft = JI.offsetLeft - II.clientWidth / 2
        }));
        const {
          value: EI,
          start: gI,
          end: wI
        } = (0, QI.r)(JI), MI = "password" === JI.type ? "\u2022".repeat(EI.length) : EI;
        return (0, tI.jsxs)(Fm.d, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, tI.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: iI
          }), (0, tI.jsxs)("div", {
            ref: pI,
            className: sI()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: mI
            }),
            children: [(0, tI.jsx)("span", {
              children: MI.slice(0, gI)
            }), (0, tI.jsx)("span", {
              ref: rI,
              className: "PadKeyboardCaret"
            }), gI !== wI && (0, tI.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: MI.slice(gI, wI)
            }), (0, tI.jsx)("span", {
              children: MI.slice(wI)
            }), 0 === MI.length && JI.placeholder && JI.placeholder !== iI && (0, tI.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: JI.placeholder
            })]
          })]
        })
      };
    var fm = iI(1928),
      sm = iI(6454);
    const tm = function() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        return JI.map(uI.j)
      },
      Sm = (II, JI) => {
        const iI = Ip(II);
        return iI ? [{
          glyphs: [iI],
          labelKey: JI
        }] : []
      },
      Tm = () => {
        const II = ui.b.stack();
        if (ki.b) return Sm("leaderboard", (0, xi.l)(II) && pp() ? "controller:menusLobby" : "controller:menusClose");
        const JI = (0, xi.r)(II);
        return (0, xi.f)(JI) ? Sm("leaderboard", "controller:menusClose") : JI === wi.r.LOBBY_LEADERBOARD ? [] : Sm("leaderboard", "controller:menusLobby")
      },
      dm = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      am = "--pad-hint-bar-clearance",
      Om = "[data-pad-hint-bar-avoid]",
      Ym = II => {
        const JI = [];
        for (const iI of II)(0, zI.q)(iI) && JI.push(iI.getBoundingClientRect());
        return JI
      },
      Rm = II => {
        if (!II) return null;
        const JI = (0, ep.f)(),
          iI = JI ? Ym(((II, JI) => {
            const iI = II.closest(Om);
            return iI ? [iI] : ("popup" === JI ? document : II).querySelectorAll(Om)
          })(JI.root, JI.layer.kind)) : [],
          pI = !JI || JI.root.hasAttribute("data-pad-shows-hud");
        if (((0, sm.h)(null === JI || void 0 === JI ? void 0 : JI.layer.kind, (0, sm.k)()) || pI) && iI.push(...Ym(document.querySelectorAll(dm.join(",")))), 0 === iI.length) return null;
        const {
          width: rI,
          height: mI
        } = II.getBoundingClientRect(), EI = window.innerHeight - 8, gI = (0, sm.r)(EI, {
          width: rI,
          height: mI
        }, window.innerWidth / 2, iI, 8);
        return gI === EI ? null : Math.round(window.innerHeight - gI)
      },
      Qm = II => {
        const JI = document.documentElement.style,
          iI = II ? `${Math.round(window.innerHeight-II.getBoundingClientRect().top)}px` : "";
        JI.getPropertyValue(am) !== iI && (iI ? JI.setProperty(am, iI) : JI.removeProperty(am))
      },
      Um = () => {
        const {
          t: II
        } = (0, rI.D)(), {
          hideButtonHints: JI
        } = (0, kI.o)(), iI = (0, eI.C)(), [pI, mI] = (0, oI.useState)(!1), [EI, MI] = (0, oI.useState)([]), [DI, LI] = (0, oI.useState)(null), XI = (0, oI.useRef)(null), HI = (0, oI.useRef)(null);
        (0, Hr.d)(Hm.d, (II => {
          mI(II)
        })), (0, Hr.d)(sm.n, (() => {
          var II;
          null === (II = HI.current) || void 0 === II || II.call(HI)
        }));
        const qI = iI && !JI && !pI;
        return (0, oI.useEffect)((() => {
          if (!qI) return;
          let II = null;
          const JI = () => {
            const JI = (() => {
                var II;
                const JI = xI.b.getActiveConsumerName(),
                  iI = (0, sm.e)();
                if (iI) {
                  const II = (0, uI.j)(iI),
                    JI = "emoteWheel" === iI && "wheel" === (0, kI.i)().emoteButton || !(0, PI.C)(xI.b.getLastFrame().values, II) ? {
                      glyphs: tm("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [II],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, uI.y)(II)],
                    labelKey: "controller:wheelChoose"
                  }, JI, {
                    glyphs: tm("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const pI = (0, ep.f)();
                if (!pI || "focus" !== JI && "cursor" !== JI) return (0, sm.b)(uI.j);
                const rI = [],
                  mI = {
                    glyphs: tm("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  EI = (0, OI.x)(pI.root),
                  gI = EI ? !(0, zI.t)(EI) : Boolean(pI.layer.close),
                  MI = !EI && pI.layer.closeLabelKey ? pI.layer.closeLabelKey : mI.labelKey,
                  eI = gI ? [{
                    ...mI,
                    labelKey: MI
                  }] : [],
                  DI = ti(pI.layer.kind) ? [{
                    glyphs: tm("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === JI) return rI.push({
                  glyphs: tm("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), rI.push({
                  glyphs: tm("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), rI.push(...eI), rI.push(...DI), rI.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Fp() && rI.push({
                  glyphs: tm("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), rI;
                const LI = Jr.getFocused();
                LI && (0, Wp.b)(LI) ? rI.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : LI && (0, OI.D)(LI) ? rI.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : rI.push({
                  glyphs: tm("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const XI = LI ? null === (II = qi(LI)) || void 0 === II ? void 0 : II.dataset.padSecondary : void 0;
                XI && rI.push({
                  glyphs: tm("menuSecondary"),
                  labelKey: XI
                }), rI.push(...null !== LI && void 0 !== LI && LI.closest("[data-pad-friends-column]") ? [mI] : eI), rI.push(...DI);
                const HI = "home" === pI.layer.kind;
                return rp(pI.root) || !Yi(pI.root) && !mp(pI) ? HI && rI.push({
                  glyphs: tm("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : rI.push({
                  glyphs: tm("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), HI && (rI.push(...Sm("inventory", "controller:menusFriends")), XI || rI.push({
                  glyphs: tm("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), rI.push(...Sm("pause", ki.b ? "general:menu" : "controller:menusSettings")), rI.push(...Sm("leaderboard", "controller:menusNotifications"))), "inGame" === wI.d.get("gameState") && "popup" !== pI.layer.kind && (0, Mi.w)() && rI.push(...Tm()), rI.push({
                  glyphs: tm("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), rI
              })(),
              iI = Rm(XI.current),
              pI = ((II, JI) => `${II.map((II=>`${II.glyphs.join("+")}:${II.labelKey}`)).join("|")}@${JI}`)(JI, iI);
            pI !== II && (II = pI, (0, gI.unstable_batchedUpdates)((() => {
              MI(JI), LI(iI)
            }))), Qm(XI.current)
          };
          JI(), HI.current = JI;
          const iI = requestAnimationFrame(JI),
            pI = setInterval(JI, 150);
          return () => {
            HI.current = null, cancelAnimationFrame(iI), clearInterval(pI), Qm(null)
          }
        }), [qI]), (0, oI.useLayoutEffect)((() => {
          if (!qI) return;
          if (0 === EI.length) return void Qm(null);
          const II = Rm(XI.current);
          II === DI ? Qm(XI.current) : LI(II)
        }), [qI, EI, DI]), qI && 0 !== EI.length ? (0, tI.jsx)("div", {
          ref: XI,
          className: "PadButtonHintBar SmallTextBold",
          style: null === DI ? void 0 : {
            bottom: DI
          },
          "aria-hidden": !0,
          children: EI.map((JI => (0, tI.jsxs)("div", {
            className: "PadButtonHint",
            children: [JI.glyphs.map((II => (0, tI.jsx)(cr, {
              glyph: II,
              className: "PadButtonHintGlyph"
            }, II))), (0, tI.jsx)("span", {
              children: II(JI.labelKey)
            })]
          }, JI.labelKey)))
        }) : null
      };
    var lm = iI(2424);
    const zm = [zI.e, "label", "[data-pad-slider]"].join(","),
      Bm = "data-pad-cursor-probe",
      IE = II => {
        var JI;
        const iI = (II => {
          const JI = [];
          for (let pI = II; pI && pI !== document.body && pI !== document.documentElement && (JI.push(pI), !(JI.length > 8)); pI = pI.parentElement);
          const iI = document.documentElement.classList.contains(eI.u) ? JI[JI.length - 1] : void 0;
          null === iI || void 0 === iI || iI.setAttribute(Bm, "");
          try {
            return JI.map((II => ({
              element: II,
              cursor: getComputedStyle(II).cursor
            })))
          } finally {
            null === iI || void 0 === iI || iI.removeAttribute(Bm)
          }
        })(II);
        if ("pointer" !== (null === (JI = iI[0]) || void 0 === JI ? void 0 : JI.cursor)) return null;
        let pI = 0;
        for (; pI + 1 < iI.length && "pointer" === iI[pI + 1].cursor;) pI++;
        return iI[pI].element
      },
      JE = (II, JI, iI, pI) => {
        const rI = pI.root.contains(II) ? pI.root : null;
        for (let mI = II; mI && mI !== document.body && mI !== document.documentElement; mI = mI.parentElement) {
          if (mI instanceof HTMLElement && CI(mI, JI) && bI(mI, JI, iI)) return mI;
          if (mI === rI) break
        }
        return "home" === pI.layer.kind || "gamePage" === pI.layer.kind ? ((II, JI) => {
          const iI = document.scrollingElement;
          return iI instanceof HTMLElement && ![document.documentElement, document.body].some((JI => {
            const iI = getComputedStyle(JI),
              pI = "y" === II ? iI.overflowY : iI.overflowX;
            return "hidden" === pI || "clip" === pI
          })) && bI(iI, II, JI) ? iI : null
        })(JI, iI) : null
      };
    const iE = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, DI.d)(PI.q), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const II = xI.b.register({
              name: "cursor",
              isActive: () => "cursor" === Np(),
              onFrame: II => {
                this.onFrame(II)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: II => (0, xI.e)(II) || II === (0, uI.j)("menuConfirm") && (0, OI.G)((0, eI.e)())
            }),
            JI = (0, ep.g)((II => {
              const JI = II.getRoot();
              JI && this.layerPoints.delete(JI), JI === this.layerRoot && (this.layerRoot = null)
            })),
            iI = MI.p.subscribe("appManagerUpdated|activeInputDevice", (II => {
              "gamepad" !== II && this.active && !this.hidden && this.hide()
            }));
          return () => {
            II(), JI(), MI.p.unsubscribe(iI), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, eI.n)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Mx()
        }
        activate(II) {
          this.active = !0, this.hidden = !1;
          const JI = cp();
          !JI || JI.root && JI.root !== II.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(II), this.jumpTo(JI.point))
        }
        jumpTo(II) {
          this.state = {
            x: II.x,
            y: II.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Mx())
        }
        onFrame(II) {
          const JI = (0, ep.f)();
          if (!JI) return;
          if (this.active || this.activate(JI), this.followPage(JI)) return;
          this.followLayer(JI);
          const iI = II.wokeDevice ? (0, eI.e)() : null;
          if (iI && this.jumpTo(iI), !(0, eI.n)()) return void this.hide();
          const pI = (0, uI.j)("menuToggleCursor");
          if (II.wasPressed(pI)) return xI.b.consumeButton(pI), void yp(this.getHandoff(null));
          if (this.handBackToFocus(II)) return;
          const rI = (0, uI.j)("menuConfirm"),
            mI = (0, uI.j)("menuSecondary");
          if (II.wasPressed((0, uI.j)("menuBack"))) return (0, OI.l)(JI.root) || (0, OI.f)(JI.root) || (0, ep.d)(), void this.Mx();
          if (wp(null, II, JI)) return II.wasReleased(rI) && this.press && (this.updateHit(!1), this.updateConfirm(II, rI)), void this.Mx();
          if (document.pointerLockElement) return void this.hide();
          const EI = Ap() ? {
              x: 0,
              y: 0
            } : (II => {
              const JI = (II, JI) => (II ? 1 : 0) - (JI ? 1 : 0);
              return {
                x: JI(II.isHeld("Right"), II.isHeld("Left")),
                y: JI(II.isHeld("Down"), II.isHeld("Up"))
              }
            })(II),
            gI = (0, kI.i)().moveDeadzone,
            wI = ((II, JI) => {
              const iI = (0, PI.h)(II, hI(JI));
              return Math.hypot(iI.x, iI.y)
            })(II.leftStick, gI) > 0 || 0 !== EI.x || 0 !== EI.y;
          if (this.hidden) {
            const JI = II.wasPressed(rI),
              iI = II.wasPressed(mI);
            if (!wI && !yI(II.rightStick) && !JI && !iI && !II.wokeDevice) return void this.Mx();
            if (this.hidden = !1, this.updateHit(!1), JI || iI) return JI && (this.press = {
              kind: "ignored"
            }, II.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Mx()
          }
          this.movePendingPageStart(wI);
          const MI = this.getPoint();
          this.state = KI(this.state, {
            stick: II.leftStick,
            moveDeadzone: gI,
            dpad: EI,
            dtMs: II.dtMs,
            cursorSpeedPercent: (0, kI.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const DI = this.state.x !== MI.x || this.state.y !== MI.y,
            LI = [rI, mI].some((JI => II.wasPressed(JI) || II.wasReleased(JI)));
          (DI || LI || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(DI), this.updateConfirm(II, rI), this.updateSecondary(II, mI), this.updateScroll(II, JI), this.Mx()
        }
        followPage(II) {
          const JI = "home" === II.layer.kind || "gamePage" === II.layer.kind,
            iI = this.page;
          if (this.page = JI ? {
              key: (0, ep.k)(II.layer),
              root: II.root
            } : null, !this.page || !iI || iI.root !== II.root || iI.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(II), "hybrid" === Kp()) return qp = null, Xp = null, hp.lock(), !0;
          const {
            key: pI
          } = this.page;
          return this.pendingPageStart = {
            root: II.root,
            key: pI,
            returning: Jr.notePageEnteredByCursor(pI),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(II) {
          const JI = this.pendingPageStart;
          if (!JI) return;
          if (II || JI.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const iI = JI.returning ? Jr.recallStop(JI.root, JI.key) : null;
          if (!iI && JI.returning && performance.now() - JI.enteredAtMs < 1e3) return;
          const pI = null !== iI && void 0 !== iI ? iI : Jr.pickInitial(JI.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: JI.enteredAtMs
          });
          pI && (this.pendingPageStart = null, this.jumpTo((0, OI.B)(pI)))
        }
        setLayer(II) {
          this.layerRoot = II.root, this.layerOrder = II.order
        }
        followLayer(II) {
          var JI;
          if (II.root === this.layerRoot) return;
          null !== (JI = this.layerRoot) && void 0 !== JI && JI.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const iI = this.layerPoints.get(II.root),
            pI = iI && II.order <= this.layerOrder ? iI : Jr.getLayerStartPoint(II.root);
          this.setLayer(II), this.jumpTo(pI)
        }
        getHandoff(II) {
          var JI;
          return {
            point: this.getPoint(),
            element: null !== (JI = this.interactive) && void 0 !== JI ? JI : this.findDraggedSliderNearby(),
            direction: II
          }
        }
        findDraggedSliderNearby() {
          const II = this.draggedSlider;
          if (null === II || void 0 === II || !II.isConnected) return null;
          const JI = II.getBoundingClientRect(),
            {
              y: iI
            } = this.getPoint();
          return iI >= JI.top - 40 && iI <= JI.bottom + 40 ? II : null
        }
        handBackToFocus(II) {
          if (!Ap()) return !1;
          const JI = PI.x.find((JI => II.wasPressed(JI)));
          return !!JI && (iI = this.getHandoff(JI), qp = Dp(iI), Xp = null, hp.lock(), xI.b.handOffHeldInput(), !0);
          var iI
        }
        getAssistContext() {
          const II = this.interactive;
          if (null === II || void 0 === II || !II.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const JI = II.getBoundingClientRect();
          if (JI.width > .4 * window.innerWidth || JI.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const iI = (0, kI.i)().cursorMagnetism && !(0, lm.g)(II) && !II.closest("[data-pad-slider]"),
            pI = this.magnet && this.magnet !== II && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : JI;
          return {
            overInteractive: !0,
            magnetTarget: iI ? {
              x: pI.left + pI.width / 2,
              y: pI.top + pI.height / 2
            } : null
          }
        }
        updateHit(II) {
          this.lastHitTestMs = performance.now();
          const JI = this.getPoint(),
            iI = document.elementFromPoint(JI.x, JI.y),
            pI = iI && !(0, XI.p)(iI) && (II => {
              var JI;
              const iI = (0, ep.f)();
              return !(iI && !iI.root.contains(II) && !II.closest(".tooltip-container")) || !(null !== (JI = document.getElementById("root")) && void 0 !== JI && JI.contains(II))
            })(iI) ? iI : null;
          if (pI !== this.hit) return (0, OI.t)(this.hit, pI, JI), this.hit = pI, void this.setInteractive(pI ? (II => {
            const JI = II.closest(zm);
            if (JI) {
              var iI, pI;
              const II = null !== (iI = null === (pI = JI.parentElement) || void 0 === pI ? void 0 : pI.closest("[data-pad-focusable]")) && void 0 !== iI ? iI : JI;
              return (0, zI.t)(II) ? {
                element: null,
                magnet: null
              } : {
                element: II,
                magnet: JI
              }
            }
            const rI = IE(II);
            return {
              element: rI,
              magnet: rI
            }
          })(pI) : {
            element: null,
            magnet: null
          });
          II && pI && (0, OI.t)(pI, pI, JI)
        }
        setInteractive(II) {
          let {
            element: JI,
            magnet: iI
          } = II;
          this.interactive = JI, this.magnet = iI
        }
        clearHover() {
          this.hit && (0, OI.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const II = this.hit;
          if (!II || (0, OI.D)(II)) return {
            kind: "ignored"
          };
          const JI = (0, Wp.b)(II),
            iI = II.closest("[data-pad-slider]");
          return JI && iI ? {
            kind: "slider",
            slider: iI,
            adjuster: JI
          } : ((0, OI.v)(II, this.getPoint()), {
            kind: "pointer",
            target: II
          })
        }
        applySliderFraction(II) {
          var JI;
          const iI = II.slider.getBoundingClientRect(),
            pI = iI.height > iI.width,
            rI = null === (JI = II.slider.querySelector("[data-pad-slider-handle]")) || void 0 === JI ? void 0 : JI.getBoundingClientRect(),
            mI = rI ? pI ? rI.height : rI.width : 0,
            EI = (pI ? iI.height : iI.width) - mI;
          if (EI <= 0) return;
          const gI = pI ? iI.bottom - mI / 2 - this.state.y : this.state.x - iI.left - mI / 2;
          II.adjuster.setFraction(Math.max(0, Math.min(1, gI / EI)))
        }
        updateConfirm(II, JI) {
          II.wasPressed(JI) && (this.press = II.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const iI = this.press;
          if (!iI) return;
          if (II.isHeld(JI)) return "slider" === iI.kind && this.applySliderFraction(iI), void this.updateRepeat();
          this.press = null;
          const pI = this.repeated;
          if (this.endRepeat(), !II.wasReleased(JI)) return void this.endPressWithoutClick(iI);
          const rI = this.getPoint(),
            mI = this.hit;
          if ("slider" === iI.kind && iI.adjuster.endDrag(), "pointer" === iI.kind) {
            const II = null !== mI && void 0 !== mI ? mI : iI.target.isConnected ? iI.target : null;
            II && (0, OI.w)(II, rI);
            const JI = mI && iI.target.isConnected && !pI ? ((II, JI) => {
              for (let iI = II; iI; iI = iI.parentElement)
                if (iI.contains(JI)) return iI;
              return null
            })(iI.target, mI) : null;
            JI && (Jr.noteCursorActivation(JI), (0, XI.d)(JI, new MouseEvent("click", (0, OI.Q)(rI, 0, 0))), (0, OI.j)(JI), (0, OI.M)(JI) && (0, OI.K)(JI))
          }
        }
        beginRepeat() {
          var II, JI, iI;
          const pI = null !== (II = null === (JI = this.hit) || void 0 === JI ? void 0 : JI.closest("[data-pad-repeat]")) && void 0 !== II ? II : null;
          this.repeatStop = pI, this.repeatKey = null !== (iI = null === pI || void 0 === pI ? void 0 : pI.getAttribute("data-pad-repeat")) && void 0 !== iI ? iI : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const II = this.repeatStop;
          if (!II) return;
          const JI = this.hit;
          II.isConnected && !(0, zI.t)(II) && II.getAttribute("data-pad-repeat") === this.repeatKey && JI && II.contains(JI) ? II.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Jr.noteCursorActivation(II), (0, XI.d)(II, new MouseEvent("click", (0, OI.Q)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(II) {
          "slider" === II.kind && II.adjuster.endDrag(), "pointer" === II.kind && II.target.isConnected && (0, OI.w)(II.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(II, JI) {
          II.wasPressed(JI) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !II.isHeld(JI) && (this.secondaryArmed = !1, II.wasReleased(JI) && this.hit && (0, OI.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(II, JI) {
          const iI = cI(II.rightStick, II.dtMs);
          if (0 === iI.x && 0 === iI.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + iI.x,
            y: this.scrollRemainder.y + iI.y
          };
          const pI = Math.trunc(this.scrollRemainder.x),
            rI = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - pI,
            y: this.scrollRemainder.y - rI
          };
          const mI = this.hit;
          if (!mI) return;
          let EI = !1;
          if (0 !== rI) {
            const II = JE(mI, "y", rI > 0 ? 1 : -1, JI);
            II && (II.scrollBy({
              top: rI,
              behavior: "instant"
            }), EI = !0)
          }
          if (0 !== pI) {
            const II = JE(mI, "x", pI > 0 ? 1 : -1, JI);
            II && (II.scrollBy({
              left: pI,
              behavior: "instant"
            }), EI = !0)
          }
          EI && (this.lastHitTestMs = -1 / 0)
        }
        Mx() {
          RI.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      pE = () => {
        const II = (0, oI.useMemo)((() => new dI), []),
          JI = (0, eI.C)();
        return (0, oI.useEffect)((() => {
          if (!JI) return;
          let iI = 0,
            pI = {
              of: null,
              atMs: 0,
              list: []
            };
          const rI = document.getElementsByClassName(Vp),
            mI = II => {
              for (const JI of [...rI]) JI !== II && JI.classList.remove(Vp)
            },
            EI = () => {
              var JI;
              iI = requestAnimationFrame(EI);
              const rI = (() => {
                const II = Jr.getFocused();
                if (Jr.isActive() && null !== II && void 0 !== II && II.isConnected) return II;
                const JI = iE.getHighlighted();
                return null !== JI && void 0 !== JI && JI.isConnected ? JI : null
              })();
              mI(rI), rI && !rI.classList.contains(Vp) && rI.classList.add(Vp);
              const gI = null !== (JI = null === rI || void 0 === rI ? void 0 : rI.closest("[data-pad-reticle-box]")) && void 0 !== JI ? JI : rI;
              II.show(gI ? ((II, JI) => {
                let iI = II.left,
                  pI = II.top,
                  rI = II.right,
                  mI = II.bottom;
                for (const EI of JI) {
                  if (!EI) continue;
                  const II = GI(EI);
                  iI = Math.max(iI, II.left), pI = Math.max(pI, II.top), rI = Math.min(rI, II.right), mI = Math.min(mI, II.bottom)
                }
                return rI <= iI || mI <= pI ? null : {
                  left: iI,
                  top: pI,
                  width: rI - iI,
                  height: mI - pI
                }
              })(gI.getBoundingClientRect(), (II => {
                const JI = performance.now();
                return (pI.of !== II || JI - pI.atMs > 500) && (pI = {
                  of: II,
                  atMs: JI,
                  list: [FI(II, "y"), FI(II, "x")]
                }), pI.list
              })(gI)) : null)
            };
          return iI = requestAnimationFrame(EI), () => {
            cancelAnimationFrame(iI), mI(null), II.hide()
          }
        }), [JI, II]), (0, tI.jsx)(aI, {
          placer: II,
          className: "PadFocusRing"
        })
      },
      rE = (II, JI) => {
        II.style.transform = `translate3d(${JI.x}px, ${JI.y}px, 0)`, II.classList.toggle("Visible", JI.visible), II.classList.toggle("Pressed", JI.pressed)
      },
      mE = () => {
        const II = (0, oI.useRef)(null);
        return (0, oI.useEffect)((() => {
          const JI = RI.subscribe((JI => {
            II.current && rE(II.current, JI)
          }));
          return II.current && rE(II.current, RI.get()), JI
        }), []), (0, tI.jsx)("div", {
          ref: II,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, tI.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      EE = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      gE = "PadOverThirdParty",
      wE = new Set(EE.map((II => II.id))),
      ME = () => {
        const II = EE.map((II => {
            let {
              id: JI,
              find: iI,
              startSelectors: pI
            } = II;
            return (0, ep.h)({
              id: JI,
              kind: "popup",
              getRoot: () => {
                const II = iI(),
                  JI = II ? ((II, JI) => {
                    var iI;
                    for (const pI of JI) {
                      const JI = II.querySelector(pI);
                      if (JI) return JI
                    }
                    return null !== (iI = [...II.querySelectorAll("button")].find((II => !II.matches(".fc-cta-consent")))) && void 0 !== iI ? iI : null
                  })(II, pI) : null;
                if (II && JI && !JI.hasAttribute("data-pad-default-focus")) {
                  for (const JI of II.querySelectorAll("[data-pad-default-focus]")) JI.removeAttribute("data-pad-default-focus");
                  for (const JI of II.querySelectorAll("[data-pad-hint-bar-avoid]")) JI.removeAttribute("data-pad-hint-bar-avoid");
                  JI.setAttribute("data-pad-default-focus", ""), ((II, JI) => {
                    let iI = II;
                    for (let pI = II.parentElement; pI && JI.contains(pI) && !(pI.getBoundingClientRect().height >= window.innerHeight / 2); pI = pI.parentElement) iI = pI;
                    return iI
                  })(JI, II).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return II
              },
              close: null,
              memoryKey: null
            })
          })),
          JI = document.documentElement,
          iI = EI.e.onFrame((() => {
            const II = (0, eI.n)() ? (0, ep.f)() : null,
              iI = !!II && (pI = II.layer, wE.has(pI.id));
            var pI;
            JI.classList.contains(gE) !== iI && JI.classList.toggle(gE, iI)
          }));
        return () => {
          for (const JI of II) JI();
          iI(), JI.classList.remove(gE)
        }
      },
      uE = "PadLargePointer",
      xE = () => {
        (0, oI.useEffect)((() => {
          const II = (0, XI.l)(document.body),
            JI = Jr.install(),
            iI = iE.install(),
            pI = ME();
          return () => {
            II(), JI(), iI(), pI()
          }
        }), []);
        const {
          largePointer: II
        } = (0, kI.o)(), JI = (0, fm.D)() && II;
        return (0, oI.useEffect)((() => {
          if (JI) return document.documentElement.classList.add(uE), () => {
            document.documentElement.classList.remove(uE)
          }
        }), [JI]), (0, gI.createPortal)((0, tI.jsxs)(tI.Fragment, {
          children: [(0, tI.jsx)(Um, {}), (0, tI.jsx)(pE, {}), (0, tI.jsx)(mE, {})]
        }), document.body)
      };
    var kE = iI(12358),
      eE = iI(12385),
      PE = iI(12363);
    iI(12420);
    const DE = (II, JI) => {
        const [iI, pI] = (0, oI.useState)(!1), [rI, mI] = (0, oI.useState)(null), EI = (0, oI.useRef)(null), gI = (0, oI.useCallback)((II => {
          EI.current = II, mI(II)
        }), []), wI = (0, oI.useCallback)((() => {
          pI(!1), gI(null)
        }), [gI]), uI = (0, oI.useCallback)((() => {
          pI(!0)
        }), []), xI = (0, oI.useCallback)(((II, JI) => {
          gI((0, PE.D)(II, JI, EI.current))
        }), [gI]);
        return (0, oI.useLayoutEffect)((() => (JI(iI), (0, sm.t)(II, iI), MI.p.Mx(sm.n), () => {
          JI(!1), (0, sm.t)(II, !1), MI.p.Mx(sm.n)
        })), [iI, II, JI]), (0, Hr.d)("appManagerUpdated|activeInputDevice", (II => {
          "gamepad" !== II && wI()
        })), (0, Hr.d)("appManagerUpdated|gameState", (II => {
          "inGame" !== II && wI()
        })), (0, Hr.d)("appManagerUpdated|menuStack", (() => {
          (0, Mi.v)() && wI()
        })), {
          open: iI,
          picked: rI,
          pickedRef: EI,
          show: uI,
          aim: xI,
          close: wI
        }
      },
      LE = II => {
        let {
          className: JI,
          slotCount: iI,
          picked: pI,
          slotLabel: rI,
          renderSlot: mI,
          centre: EI,
          maskedSlot: gI
        } = II;
        const wI = Array.from({
          length: iI
        }, ((II, JI) => JI));
        return (0, tI.jsx)("div", {
          className: sI()("EmoteWheelOverlay PadRadialWheel", JI),
          children: (0, tI.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * PE.s + "rem",
              height: 2 * PE.s + "rem"
            },
            children: [(0, tI.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${PE.m} ${PE.m}`,
              children: [wI.map((II => (0, tI.jsx)("path", {
                d: (0, PE.u)(II, iI, PE.d, PE.h, PE.i),
                className: sI()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: II === pI
                }),
                "aria-label": rI(II),
                "data-replay-mask-text": (null === gI || void 0 === gI ? void 0 : gI(II)) || void 0
              }, II))), (0, tI.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: PE.d,
                cy: PE.d,
                r: PE.i
              }), (0, tI.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: PE.d,
                cy: PE.d,
                r: PE.h
              }), null !== pI && (0, tI.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, PE.u)(pI, iI, PE.d, PE.h, PE.i)
              })]
            }), wI.map((II => {
              const JI = (0, PE.y)(II, iI);
              return (0, tI.jsx)("div", {
                className: sI()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: II === pI
                }),
                style: {
                  left: `calc(50% + ${PE.b*Math.cos(JI)}rem)`,
                  top: `calc(50% + ${PE.b*Math.sin(JI)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === gI || void 0 === gI ? void 0 : gI(II)) || void 0,
                children: mI(II)
              }, II)
            })), (0, tI.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: EI
            })]
          })
        })
      },
      XE = xm.h.length,
      HE = () => {
        const {
          t: II
        } = (0, rI.D)(), JI = DE("chat", si.r), iI = (0, nm.t)(), pI = (0, nm.s)(), mI = II => void 0 !== pI[xm.h[II]];
        return (0, Hr.d)(si.o, (() => {
          JI.open || (0, kE.g)() || (0, eE.r)() || "inGame" !== wI.d.get("gameState") || (0, Mi.v)() || !(0, oi.d)() || JI.show()
        })), (0, Hr.d)(si.h, (II => {
          JI.open && JI.aim(II, XE)
        })), (0, Hr.d)(si.n, (() => {
          var II;
          if (!JI.open) return;
          const pI = JI.pickedRef.current;
          null !== pI ? xm.j.claim(performance.now()) && (JI.close(), null === (II = (0, oi.d)()) || void 0 === II || II.sendLine(iI[pI])) : JI.close()
        })), (0, Hr.d)(si.k, JI.close), JI.open ? (0, tI.jsx)(LE, {
          className: "QuickChatWheel",
          slotCount: XE,
          picked: JI.picked,
          slotLabel: II => iI[II],
          renderSlot: II => iI[II],
          maskedSlot: mI,
          centre: null === JI.picked ? II("controller:quickChatPick") : (0, tI.jsx)("span", {
            "data-replay-mask-text": mI(JI.picked) || void 0,
            children: iI[JI.picked]
          })
        }) : null
      },
      qE = () => {
        const {
          t: II
        } = (0, rI.D)(), JI = DE("actionButton", eE.t), [iI, pI] = (0, oI.useState)([]);
        if ((0, Hr.d)(eE.l, (II => {
            JI.open || (0, kE.g)() || (0, si.e)() || "inGame" !== wI.d.get("gameState") || (0, Mi.v)() || (pI(II), JI.show())
          })), (0, Hr.d)(eE.c, (II => {
            JI.open && JI.aim(II, iI.length)
          })), (0, Hr.d)(eE.h, (() => {
            if (!JI.open) return;
            const II = JI.pickedRef.current;
            JI.close(), null !== II && MI.p.Mx(eE.n, iI[II])
          })), (0, Hr.d)(eE.g, JI.close), !JI.open) return null;
        const mI = null !== JI.picked ? iI[JI.picked] : null;
        return (0, tI.jsx)(LE, {
          className: "ActionWheel",
          slotCount: iI.length,
          picked: JI.picked,
          slotLabel: JI => {
            const pI = iI[JI];
            return "reload" === pI.kind ? II("controller:gameplayReload") : "customButton" === pI.kind ? pI.description || pI.icon : "touchButton" === pI.kind && "string" === typeof pI.label ? pI.label : ""
          },
          renderSlot: II => (0, tI.jsx)(Cr, {
            action: iI[II]
          }),
          centre: mI ? (0, tI.jsx)(Cr, {
            action: mI
          }) : II("controller:actionWheelPick")
        })
      };
    var hE = iI(114);
    const ZE = () => ((0, oI.useEffect)((() => {
        var II, JI;
        const iI = (0, XI.l)(document.getElementById("root")),
          pI = (0, eI.i)(),
          rI = (() => {
            const II = [MI.p.subscribe(rr.f, (() => {
                wr("blockBreak")
              })), MI.p.subscribe("damagedByOtherPlayer", (0, pr.j)((() => {
                wr("damage")
              }))), MI.p.subscribe("yourAttackHit", (0, pr.j)((II => {
                let {
                  hitSelf: JI
                } = II;
                JI || wr("hit")
              })))],
              JI = EI.e.onActivePadChanged((II => {
                II && wr("connect")
              }));
            return () => {
              for (const JI of II) MI.p.unsubscribe(JI);
              JI()
            }
          })(),
          mI = (() => {
            const II = new Pr({
              getVisitId: er.getVisitSessionId,
              peekVisitId: er.peekVisitSessionId,
              readReportedVisitId: () => {
                const II = kr.k.getItem(Dr);
                return "string" === typeof II ? II : null
              },
              writeReportedVisitId: II => {
                kr.k.setItem(Dr, II)
              },
              isPadActive: eI.n,
              getPadFamily: () => {
                var II, JI;
                return null !== (II = null === (JI = EI.e.getActivePad()) || void 0 === JI ? void 0 : JI.family) && void 0 !== II ? II : null
              },
              canReport: ur.isBloxdGa4Ready,
              getInputType: xr.b,
              qx: ur.logControllerUsedToGtag
            });
            let JI = 0,
              iI = null;
            const pI = rI => {
                null === iI && ("notReady" !== II.check(rI) || null !== iI || JI >= 20 || (JI++, iI = setTimeout((() => {
                  iI = null, pI(!1)
                }), 3e3)))
              },
              rI = MI.p.subscribe("appManagerUpdated|activeInputDevice", (() => {
                pI(!0)
              })),
              mI = (0, er.onVisitStarted)((() => {
                JI = 0, pI(!0)
              }));
            return () => {
              MI.p.unsubscribe(rI), mI(), null !== iI && clearTimeout(iI)
            }
          })(),
          gI = EI.e.onFrame(((II, JI, iI) => {
            const pI = (0, eI.r)(II, iI);
            xI.b.dispatch(II, JI, pI)
          }));
        let uI = null !== (II = null === (JI = EI.e.getActivePad()) || void 0 === JI ? void 0 : JI.family) && void 0 !== II ? II : null;
        const PI = EI.e.onActivePadChanged((II => {
            var JI, iI;
            (xI.b.reset(), (0, eI.y)(), MI.p.Mx(EI.d, II), (null !== (JI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== JI ? JI : null) !== uI) && (uI = null !== (iI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== iI ? iI : null, MI.p.Mx(kI.d, (0, kI.i)()));
            !II && (0, eI.n)() && (0, eI.B)(wI.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          DI = () => {
            "visible" !== document.visibilityState && xI.b.clear()
          },
          LI = () => {
            xI.b.clear()
          };
        document.addEventListener("visibilitychange", DI), window.addEventListener("blur", LI), EI.e.start(), (0, Mr.n)();
        const HI = null;
        return () => {
          iI(), pI(), rI(), mI(), gI(), PI(), document.removeEventListener("visibilitychange", DI), window.removeEventListener("blur", LI), EI.e.stop(), null === HI || void 0 === HI || HI()
        }
      }), []), (0, tI.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, tI.jsx)(Gr, {}), (0, tI.jsx)(dr, {}), (0, tI.jsx)(ar, {}), (0, tI.jsx)(jm, {}), (0, tI.jsx)(xE, {}), (0, tI.jsx)(HE, {}), (0, tI.jsx)(qE, {})]
      })),
      KE = () => hE.featureFlags.useControllerSupport ? (0, tI.jsx)(ZE, {}) : null;
    var yE = iI(11732),
      cE = iI(12428);
    const nE = new Set(Mr.j),
      CE = II => `${cE.i}${(0,kI.k)()}/${II}`,
      FE = II => {
        if (!(0, cE.g)(II)) return null;
        const [JI, iI] = II.slice(cE.i.length).split("/");
        return (0, yE.c)(JI) && nE.has(iI) ? (0, Mr.f)(JI, iI) : null
      };
    var NE = iI(12436);
    const AE = () => {
        const {
          t: II
        } = (0, rI.D)(), JI = (0, eI.C)(), {
          gameState: iI,
          isUiHidden: pI
        } = (0, wI.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: mI,
          sneakMode: EI
        } = (0, kI.o)(), [gI, MI] = (0, oI.useState)(NE.e);
        return (0, Hr.d)(Wr.q, MI), JI && !pI && "inGame" === iI && gI ? (0, tI.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!mI && (0, tI.jsx)(cr, {
            glyph: (0, uI.j)("toggle" === EI ? "sneak" : "sneakToggle")
          }), (0, tI.jsx)("span", {
            children: II("controller:gameplaySneaking")
          })]
        }) : null
      },
      VE = 12,
      bE = II => {
        let {
          trigger: JI,
          className: iI,
          children: pI
        } = II;
        const rI = (0, oI.useRef)(null);
        return (0, oI.useEffect)((() => {
          let II = 0;
          const iI = FI(JI, "y"),
            pI = () => {
              II = requestAnimationFrame(pI);
              const mI = rI.current;
              if (!mI || null === JI || void 0 === JI || !JI.isConnected) return;
              const {
                left: EI,
                top: gI
              } = function(II, JI, iI) {
                let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const mI = II.left + II.width / 2,
                  EI = Math.max(VE, iI.width - VE - JI.width),
                  gI = Math.min(Math.max(mI - JI.width / 2, VE), EI),
                  wI = iI.height - pI;
                let MI = 0,
                  uI = wI;
                if (rI) {
                  const II = Math.max(0, rI.top),
                    pI = Math.min(wI, rI.bottom);
                  pI - II >= Math.max(iI.height / 2, JI.height + 24) && (MI = II, uI = pI)
                }
                const xI = II.top + II.height / 2 < (MI + uI) / 2 ? uI - VE - JI.height : MI + VE;
                return {
                  left: gI,
                  top: Math.max(VE, xI)
                }
              }(JI.getBoundingClientRect(), {
                width: mI.offsetWidth,
                height: mI.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(am)) || 0, null !== iI && void 0 !== iI && iI.isConnected ? iI.getBoundingClientRect() : null);
              mI.style.transform = `translate3d(${Math.round(EI)}px, ${Math.round(gI)}px, 0)`, mI.style.visibility = "visible"
            };
          return pI(), () => {
            cancelAnimationFrame(II)
          }
        }), [JI]), (0, tI.jsx)("div", {
          ref: rI,
          className: iI,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: pI
        })
      };
    var WE = iI(1908),
      GE = iI(12442),
      jE = iI(2008),
      oE = iI(4429),
      fE = iI(12451),
      sE = iI(12454);
    const tE = {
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
      SE = () => {
        const {
          t: II
        } = (0, rI.D)(), JI = (0, eI.C)(), iI = (0, GE.c)(), pI = (0, tr.m)("_tasks"), mI = (0, tr.m)("_availableLeaderboards");
        if (!JI) return null;
        const EI = (II => {
          let {
            hasShop: JI,
            hasTasksOrLeaderboards: iI,
            canInvite: pI
          } = II;
          const rI = [];
          return JI && rI.push("shop"), iI && rI.push("tasks"), pI && rI.push("invite"), rI.push("leave"), rI
        })({
          hasShop: iI,
          hasTasksOrLeaderboards: !(!pI && !mI),
          canInvite: (0, oE.d)()
        });
        return (0, tI.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: EI.map((JI => {
            const {
              icon: iI,
              labelKey: pI
            } = tE[JI], rI = "leave" === JI ? jE.Q : jE.g;
            return (0, tI.jsx)(rI, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (II => {
                  switch (II) {
                    case "shop":
                      return MI.p.Mx(sE.l), void ui.b.openPage(wi.r.SHOP);
                    case "tasks":
                      return void ui.b.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, oE.i)();
                    case "leave":
                      (0, fE.b)()
                  }
                })(JI)
              },
              children: (0, tI.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, tI.jsx)(WE.d, {
                  name: iI
                }), (0, tI.jsx)("span", {
                  children: II(pI)
                })]
              })
            }, JI)
          }))
        })
      };
    var TE = iI(2651);
    const dE = PI.t,
      aE = ["forward", "backward", "left", "right", "sprint"],
      OE = II => II.ctrlKey || II.altKey || "Alt" === II.key || "ArrowUp" === II.key || "ArrowDown" === II.key || "Tab" === II.code || "/" === II.key || "Slash" === II.code;
    class YE {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(PI.M).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(II) {
        this.armed = II
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || JI ? !II.repeat && this.swallowedKeys.delete(II.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(II.code),
          continues: !1
        } : "Escape" === II.key || II.repeat && !this.swallowedKeys.has(II.code) ? {
          swallow: !1,
          continues: !1
        } : iI ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(II.code), {
          swallow: !0,
          continues: (0, eI.m)(II)
        })
      }
      onKeyUp(II) {
        return this.swallowedKeys.delete(II.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const rI = (0, PI.p)(II.values, this.previousHeld),
          mI = null === iI ? -1 : (0, PI.k)(iI),
          EI = mI >= 0 && rI[mI] && !this.previousHeld[mI],
          gI = rI.some(((II, JI) => II && !this.previousHeld[JI] && JI !== mI)),
          wI = Math.hypot(II.leftStick.x, II.leftStick.y) >= dE,
          MI = Math.hypot(II.rightStick.x, II.rightStick.y) >= dE,
          uI = wI && !this.leftStickWasPressed || MI && !this.rightStickWasPressed;
        this.previousHeld = rI, this.leftStickWasPressed = wI, this.rightStickWasPressed = MI;
        let xI = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, xI = !0);
        const kI = !JI && EI && !pI,
          eI = !kI && this.armed && !JI && (gI || uI);
        return (kI || eI) && (this.consumeNextFrame = !0, this.consumeAfterContinue = eI, xI = !0), {
          continues: eI,
          back: kI,
          consumeHeld: xI
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const RE = new Set([...TE.j, ...TE.F]),
      QE = II => ((II, JI, iI) => {
        const pI = Object.keys(JI).filter((pI => !iI.has(pI) && JI[pI].includes(II)));
        return pI.length > 0 && pI.every((II => aE.includes(II)))
      })(II, TE.B, RE),
      UE = (II, JI, iI) => {
        const pI = new YE,
          rI = II => {
            if (!II.isTrusted) return;
            const {
              swallow: iI,
              continues: rI
            } = pI.onKeyDown(II, !(0, eI.G)(II) || (0, ir.k)() || (0, Mi.v)(), QE(II.code));
            iI && (II.stopImmediatePropagation(), OE(II) && II.preventDefault()), rI && ((0, eI.B)("keyboardMouse"), JI())
          },
          mI = II => {
            II.isTrusted && pI.onKeyUp(II) && (II.stopImmediatePropagation(), OE(II) && II.preventDefault())
          },
          gI = () => {
            pI.forgetKeys()
          };
        window.addEventListener("keydown", rI, !0), window.addEventListener("keyup", mI, !0), window.addEventListener("blur", gI);
        const wI = EI.e.onFrame((II => {
            const rI = xI.b.getActiveConsumerName(),
              mI = iI(),
              EI = mI ? (0, uI.j)("menuBack") : null,
              gI = null !== rI && "gameplay" !== rI,
              {
                continues: wI,
                back: MI,
                consumeHeld: PI
              } = pI.onPadFrame(II, gI, EI, (0, eI.q)(II));
            if (PI) {
              const II = (0, kI.i)().swapSticks ? "right" : "left";
              xI.b.consumeAllHeld(pI.consumeLeavesMoveStick() ? II : null)
            }
            MI ? null === mI || void 0 === mI || mI() : wI && JI()
          })),
          MI = (0, ir.o)(`pressToContinue:${II}`, (() => pI.blocksGameplay()));
        return {
          setArmed: II => {
            pI.setArmed(II)
          },
          dispose: () => {
            window.removeEventListener("keydown", rI, !0), window.removeEventListener("keyup", mI, !0), window.removeEventListener("blur", gI), wI(), MI()
          }
        }
      };
    var lE = iI(9932),
      vE = iI(6457),
      zE = iI(5349),
      BE = iI(11734);
    const Ig = II => {
        let {
          text: JI
        } = II;
        return (0, tI.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: JI
        })
      },
      Jg = II => {
        let {
          label: JI,
          hint: iI,
          options: pI,
          value: mI,
          onChange: EI
        } = II;
        const {
          t: gI
        } = (0, rI.D)();
        return (0, tI.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, tI.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, tI.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, tI.jsx)("div", {
                className: "SliderText",
                children: JI
              }), iI && (0, tI.jsx)("div", {
                className: "ControllerSettingsHint",
                children: iI
              })]
            }), (0, tI.jsx)(zE.e, {
              options: pI.map((II => ({
                label: "label" in II ? II.label : gI(II.labelKey),
                value: II.value
              }))),
              value: mI,
              onChange: II => {
                EI(II.value)
              }
            })]
          })
        })
      },
      ig = II => {
        let {
          settingKey: JI,
          label: iI,
          range: pI,
          format: rI
        } = II;
        const mI = (0, kI.o)();
        return (0, tI.jsx)(lE.j, {
          name: iI,
          min: pI.min,
          max: pI.max,
          step: pI.step,
          padStep: pI.step,
          initValue: mI[JI],
          format: rI,
          onChange: II => {
            (0, kI.l)({
              [JI]: (0, BE.v)(II, pI)
            })
          }
        })
      };
    var pg = iI(12463),
      rg = iI(12468);
    const mg = II => II instanceof DOMException && ("SecurityError" === II.name || "NotAllowedError" === II.name),
      Eg = II => {
        const [JI] = [...II.controllers].sort(((II, JI) => rg.p[II] - rg.p[JI]));
        return rg.l[JI]
      },
      gg = II => {
        (0, pg.e)().allowPhoneMotion().catch((JI => {
          II && mg(JI) ? II() : console.warn("Could not enable the motion sensor", JI)
        }))
      },
      wg = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      Mg = II => {
        let {
          status: JI
        } = II;
        const {
          t: iI
        } = (0, rI.D)(), [pI, mI] = (0, oI.useState)(null), EI = `${JI.controllers.join(",")}|${JI.phoneMotion}`;
        (0, oI.useEffect)((() => {
          mI(null)
        }), [EI]);
        const gI = () => {
          (0, pg.e)().connectController().then((II => {
            mI(II > 0 ? "openFailed" : null)
          })).catch((II => {
            mg(II) ? mI("needsClick") : console.warn("Could not connect motion controller", II)
          }))
        };
        if (JI.hidSupported) {
          let II = iI("controller:settingsGyroConnectHint");
          return "needsClick" === pI ? II = iI("controller:settingsGyroConnectNeedsClick") : "openFailed" === pI ? II = iI("controller:settingsGyroOpenFailed") : JI.controllers.length > 0 && (II = iI("controller:settingsGyroConnected", {
            name: Eg(JI)
          })), (0, tI.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, tI.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, tI.jsx)("div", {
                className: "ControllerSettingsHint",
                children: II
              }), (0, tI.jsx)(jE.g, {
                onClick: gI,
                children: iI("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === JI.phoneMotion) return (0, tI.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, tI.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === pI && (0, tI.jsx)("div", {
              className: "ControllerSettingsHint",
              children: iI("controller:settingsGyroAllowNeedsTap")
            }), (0, tI.jsx)(jE.g, {
              onClick: () => {
                gg((() => {
                  mI("needsTap")
                }))
              },
              children: iI("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const wI = wg[JI.phoneMotion];
        return wI ? (0, tI.jsx)("div", {
          className: "ControllerSettingsHint",
          children: iI(wI)
        }) : null
      },
      ug = () => {
        const {
          t: II
        } = (0, rI.D)(), JI = (0, kI.o)(), iI = (0, pg.g)(), pI = (0, eI.E)(), mI = !iI.hidSupported && iI.phoneSupported && !iI.padConnected, EI = (iI.hidSupported || iI.phoneSupported) && !mI, gI = (0, uI.j)("pause");
        return (0, tI.jsxs)(tI.Fragment, {
          children: [(0, tI.jsx)(Ig, {
            text: II("controller:settingsGyro")
          }), mI && (0, tI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsGyroPhoneNeedsController")
          }), !EI && !mI && (0, tI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II(iI.hidBlocked || iI.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), EI && (0, tI.jsx)(lE.e, {
            label: II(iI.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: JI.gyroAiming,
            onClick: II => {
              var JI, iI;
              (0, kI.l)({
                gyroAiming: II
              });
              const pI = null === (JI = null === (iI = navigator.userActivation) || void 0 === iI ? void 0 : iI.isActive) || void 0 === JI || JI;
              if (!II || !pI) return;
              const rI = (0, pg.e)(),
                mI = rI.getStatus();
              mI.hidSupported ? rI.connectControllerIfNoneGranted().catch((II => {
                console.warn("Motion controller picker unavailable", II)
              })) : "needsPermission" === mI.phoneMotion && gg()
            },
            circleInfoText: II(iI.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), EI && iI.hidSupported && (0, tI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsGyroSteamHint")
          }), EI && JI.gyroAiming && (0, tI.jsxs)(tI.Fragment, {
            children: [(0, tI.jsx)(Mg, {
              status: iI
            }), (0, tI.jsx)(ig, {
              settingKey: "gyroSensitivity",
              label: II("controller:settingsGyroSensitivity"),
              range: BE.N,
              format: BE.F
            }), (0, tI.jsx)(Jg, {
              label: II("controller:settingsGyroActivation"),
              hint: "aiming" === JI.gyroActivation && (0, tI.jsx)(vE.d, {
                text: II("controller:settingsGyroAimingHint", {
                  button: vE.g
                }),
                glyph: (0, uI.j)("use")
              }),
              options: BE.L,
              value: JI.gyroActivation,
              onChange: II => {
                (0, kI.l)({
                  gyroActivation: II
                })
              }
            }), "button" === JI.gyroActivation && (0, tI.jsx)(Jg, {
              label: II("controller:settingsGyroButton"),
              hint: II("controller:settingsGyroButtonHint"),
              options: BE.t.filter((II => II !== gI || II === JI.gyroButton)).map((II => ({
                label: yr(pI, II),
                value: II
              }))),
              value: JI.gyroButton,
              onChange: II => {
                (0, kI.l)({
                  gyroButton: II
                })
              }
            })]
          })]
        })
      };
    var xg = iI(2253);
    const kg = () => {
      const {
        t: II
      } = (0, rI.D)(), JI = (0, kI.o)(), iI = (0, eI.E)();
      return (0, tI.jsxs)(tI.Fragment, {
        children: [(0, tI.jsx)(Ig, {
          text: II("controller:settingsAccessibility")
        }), (0, tI.jsx)(lE.e, {
          label: II("controller:settingsSwapConfirmBack"),
          checked: (0, uI.I)(JI.swapConfirmBack, iI),
          onClick: II => {
            (0, kI.l)({
              swapConfirmBack: II === (0, uI.I)(null, iI) ? null : II
            }), xg.k.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: II("controller:settingsSwapConfirmBackInfo")
        }), (0, tI.jsx)(Jg, {
          label: II("controller:settingsButtonRepeat"),
          hint: II("controller:settingsButtonRepeatHint"),
          options: BE.q,
          value: JI.buttonRepeat,
          onChange: II => {
            (0, kI.l)({
              buttonRepeat: II
            })
          }
        }), (0, tI.jsx)(Jg, {
          label: II("controller:settingsTapHoldTime"),
          hint: II("controller:settingsTapHoldTimeHint"),
          options: BE.kb,
          value: JI.tapHoldTime,
          onChange: II => {
            (0, kI.l)({
              tapHoldTime: II
            })
          }
        }), (0, tI.jsx)(Jg, {
          label: II("controller:settingsEmoteButton"),
          hint: II("wheel" === JI.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: BE.C,
          value: JI.emoteButton,
          onChange: II => {
            (0, kI.l)({
              emoteButton: II
            })
          }
        }), (0, tI.jsx)(Jg, {
          label: II("controller:settingsAttackMode"),
          hint: II("toggle" === JI.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: BE.m,
          value: JI.attackMode,
          onChange: II => {
            (0, kI.l)({
              attackMode: II
            })
          }
        }), (0, tI.jsx)(lE.e, {
          label: II("controller:settingsLargePointer"),
          checked: JI.largePointer,
          onClick: II => {
            (0, kI.l)({
              largePointer: II
            })
          },
          circleInfoText: II("controller:settingsLargePointerInfo")
        })]
      })
    };
    var eg = iI(12477);
    const Pg = new class {
        constructor(II) {
          this.router = II, this.current = null
        }
        claim(II, JI) {
          const iI = this.current;
          iI && (this.current = null, iI.release(), iI.onTakenOver());
          const pI = this.router.register({
              ...II,
              name: "capture"
            }),
            rI = {
              release: pI,
              onTakenOver: JI
            };
          return this.current = rI, () => {
            this.current === rI && (this.current = null), pI()
          }
        }
      }(xI.b),
      Dg = II => {
        (0, oI.useEffect)((() => {
          if (!II) return;
          const JI = II();
          let iI = !1;
          const pI = () => {
              iI || (iI = !0, JI.onEnd())
            },
            rI = Pg.claim({
              isActive: () => !iI,
              onFrame: II => {
                JI.onFrame(II, pI)
              }
            }, pI),
            mI = void 0 === JI.timeoutMs ? void 0 : window.setTimeout(pI, JI.timeoutMs),
            EI = II => {
              "Escape" === II.key && (II.preventDefault(), II.stopPropagation(), pI())
            };
          return window.addEventListener("keydown", EI, !0), () => {
            iI = !0, rI(), window.clearTimeout(mI), window.removeEventListener("keydown", EI, !0)
          }
        }), [II])
      },
      Lg = II => {
        let {
          row: JI,
          capturing: iI,
          onCapture: pI,
          holdFillRef: mI,
          onRebind: EI,
          swapped: gI
        } = II;
        const {
          t: wI
        } = (0, rI.D)();
        if ("fixed" === JI.kind) return (0, tI.jsx)(Fm.d, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, tI.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, tI.jsx)("div", {
              className: "ControlName",
              children: wI(JI.labelKey)
            }), (0, tI.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, tI.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, tI.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, tI.jsx)(cr, {
                    glyph: "move" === JI.stick ? (0, uI.s)() : (0, uI.p)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: MI
        } = JI, xI = (0, uI.j)(MI), kI = (0, uI.n)(MI), eI = xI !== kI && (0, uI.d)(MI, kI);
        return (0, tI.jsxs)(Fm.d, {
          level: 2,
          surface: "panel",
          className: sI()("ControlRow PadControlRow", {
            Capturing: iI
          }),
          children: [(0, tI.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, tI.jsx)("div", {
              className: "ControlName",
              children: wI(BE.g[MI])
            }), (0, tI.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!iI && (0, tI.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, tI.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    pI(MI)
                  },
                  children: (0, tI.jsx)(cr, {
                    glyph: xI
                  })
                }), eI && (0, tI.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: wI("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    EI(MI, kI)
                  },
                  children: (0, tI.jsx)(WE.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), iI && (0, tI.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, tI.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, tI.jsx)("span", {
                    children: wI("controller:settingsCapturePrompt")
                  }), (0, tI.jsx)("div", {
                    ref: mI,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, tI.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    pI(null)
                  },
                  children: "\xd7"
                })]
              }), iI && (0, tI.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, tI.jsx)(vE.d, {
                  text: wI((0, uI.d)(MI, (0, uI.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: vE.g
                  }),
                  glyph: (0, uI.j)("menuBack")
                })
              })]
            })]
          }), gI.map((II => (0, tI.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, tI.jsx)(vE.d, {
              text: wI("controller:settingsSwapNotice", {
                action: wI(BE.g[II]),
                button: vE.g
              }),
              glyph: (0, uI.j)(II)
            })
          }, II))), iI && (0, tI.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${BE.u}ms`
            }
          })]
        })
      },
      Xg = [],
      Hg = II => {
        let {
          layoutSetting: JI
        } = II;
        const {
          t: iI
        } = (0, rI.D)(), pI = (0, kI.o)();
        (0, eI.E)();
        const mI = (0, oI.useRef)(null),
          [EI, gI] = (0, oI.useState)(null),
          wI = (0, oI.useCallback)(((II, JI) => {
            const iI = (0, kI.i)().bindings;
            (0, uI.E)(II, JI);
            const pI = (0, uI.u)(iI, II);
            gI(pI.length > 0 ? {
              action: II,
              swapped: pI
            } : null)
          }), []),
          [MI, DI] = ((II, JI) => {
            const [iI, pI] = (0, oI.useState)(null), rI = (0, oI.useMemo)((() => iI ? () => {
              const rI = (0, uI.j)("menuBack"),
                mI = new BE.b(rI, (0, uI.j)("menuConfirm"), (II => (0, uI.d)(iI, II)));
              return {
                onFrame: (pI, EI) => {
                  var gI;
                  const wI = pI.frame.timestampMs,
                    MI = mI.update({
                      ...pI,
                      isDown: II => (0, PI.C)(pI.frame.values, II)
                    }, wI);
                  null === (gI = II.current) || void 0 === gI || gI.style.setProperty("width", 100 * mI.getBindHoldProgress(wI) + "%"), MI && ("bind" === MI.kind ? (xI.b.consumeButton(MI.button), JI(iI, MI.button)) : xI.b.consumeButton(rI), EI())
                },
                onEnd: () => {
                  pI(null)
                },
                timeoutMs: BE.u
              }
            } : null), [iI, II, JI]);
            return Dg(rI), [iI, pI]
          })(mI, wI),
          LI = II => {
            II && gI(null), DI(II)
          };
        (0, oI.useEffect)((() => {
          if (!EI) return;
          const II = window.setTimeout((() => {
            gI(null)
          }), BE.ib);
          return () => {
            window.clearTimeout(II)
          }
        }), [EI]);
        const XI = !pI.swapSticks && 0 === Object.keys(pI.bindings).length;
        return (0, tI.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, tI.jsx)("div", {
            className: "SliderText",
            children: iI("controller:settingsRemap")
          }), (0, tI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: iI("controller:settingsRemapHint")
          }), (0, tI.jsx)(jE.Q, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: XI,
            onClick: () => {
              LI(null), gI(null), (0, uI.H)()
            },
            children: iI("controller:settingsResetAll")
          }), JI, BE.cb.map(((II, JI) => (0, tI.jsx)(eg.d, {
            title: iI(II.titleKey),
            defaultOpen: 0 === JI,
            children: II.rows.map((II => (0, tI.jsx)(Lg, {
              row: II,
              capturing: "action" === II.kind && II.action === MI,
              onCapture: LI,
              holdFillRef: mI,
              onRebind: wI,
              swapped: "action" === II.kind && (null === EI || void 0 === EI ? void 0 : EI.action) === II.action ? EI.swapped : Xg
            }, "action" === II.kind ? II.action : II.labelKey)))
          }, II.titleKey)))]
        })
      },
      qg = II => {
        let {
          deadzone: JI,
          dotRef: iI,
          labelKey: pI
        } = II;
        const {
          t: mI
        } = (0, rI.D)();
        return (0, tI.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, tI.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, tI.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * JI + "%",
                height: 100 * JI + "%"
              }
            }), (0, tI.jsx)("div", {
              ref: iI,
              className: "ControllerTesterDot"
            })]
          }), (0, tI.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: mI(pI)
          })]
        })
      },
      hg = (II, JI, iI, pI) => {
        var rI;
        II && (II.style.left = 50 + 50 * Math.max(-1, Math.min(1, JI.x)) + "%", II.style.top = 50 + 50 * Math.max(-1, Math.min(1, JI.y)) + "%", null === (rI = II.parentElement) || void 0 === rI || rI.classList.toggle("Active", pI || Math.hypot(JI.x, JI.y) > iI))
      },
      Zg = II => {
        const JI = {
            deadzone: II.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          iI = {
            deadzone: II.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return II.swapSticks ? {
          left: iI,
          right: JI
        } : {
          left: JI,
          right: iI
        }
      },
      Kg = () => {
        const {
          t: II
        } = (0, rI.D)(), JI = (() => {
          const [II, JI] = (0, oI.useState)((() => EI.e.getActivePad()));
          return (0, Hr.d)(EI.d, (() => {
            JI(EI.e.getActivePad())
          })), II
        })(), iI = Zg((0, kI.o)()), pI = (0, oI.useRef)(null), mI = (0, oI.useRef)(null), gI = (0, oI.useRef)([]), wI = (0, oI.useRef)(null), MI = (0, oI.useRef)(null), [eI, DI] = (II => {
          const [JI, iI] = (0, oI.useState)(!1), pI = (0, oI.useMemo)((() => JI ? () => {
            const JI = (0, uI.j)("menuBack"),
              pI = new BE.d;
            return {
              onFrame: (iI, rI) => {
                var mI;
                const EI = pI.update({
                  pressed: iI.wasPressed(JI),
                  held: iI.isHeld(JI)
                }, iI.frame.timestampMs);
                null === (mI = II.current) || void 0 === mI || mI.style.setProperty("width", 100 * EI + "%"), EI >= 1 && (xI.b.consumeButton(JI), rI())
              },
              onEnd: () => {
                iI(!1)
              }
            }
          } : null), [JI, II]);
          return Dg(pI), [JI, iI]
        })(mI);
        (0, oI.useEffect)((() => {
          const II = II => {
            for (const iI of PI.Q) {
              const JI = (0, PI.k)(iI),
                pI = gI.current[JI];
              if (!pI) continue;
              const rI = II.values[JI];
              pI.classList.toggle("Pressed", rI >= PI.t), (0, PI.D)(JI) && pI.style.setProperty("--trigger-fill", `${Math.round(100*rI)}%`)
            }
            const JI = Zg((0, kI.i)());
            hg(wI.current, II.leftStick, JI.left.deadzone, II.values[(0, PI.k)("LS")] >= PI.t), hg(MI.current, II.rightStick, JI.right.deadzone, II.values[(0, PI.k)("RS")] >= PI.t)
          };
          return JI || II((0, PI.r)()), EI.e.onFrame(II)
        }), [JI]), (0, oI.useEffect)((() => {
          JI || DI(!1)
        }), [JI, DI]), (0, oI.useEffect)((() => {
          var II;
          eI && (null === (II = pI.current) || void 0 === II || II.scrollIntoView({
            block: "nearest"
          }))
        }), [eI]);
        const LI = BE.Y.find((II => II.value === (null === JI || void 0 === JI ? void 0 : JI.family)));
        return (0, tI.jsxs)("div", {
          ref: pI,
          className: sI()("SettingBox ControllerTester", {
            Testing: eI
          }),
          children: [(0, tI.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, tI.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [JI && (0, tI.jsx)("div", {
                children: II("controller:settingsTesterFamily", {
                  family: LI ? II(LI.labelKey) : JI.family
                })
              }), JI && (0, tI.jsx)("div", {
                className: "ControllerTesterPadId",
                children: JI.id
              }), !JI && (0, tI.jsx)("div", {
                children: II("controller:settingsTesterNoPad")
              })]
            }), (JI || eI) && (0, tI.jsx)(jE.g, {
              className: "ControllerTesterToggle",
              onClick: () => {
                DI(!eI)
              },
              children: II(eI ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), JI && !eI && (0, tI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsTesterHint")
          }), eI && (0, tI.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, tI.jsx)(vE.d, {
              text: II("controller:settingsTesterTesting", {
                button: vE.g
              }),
              glyph: (0, uI.j)("menuBack")
            }), (0, tI.jsx)("div", {
              ref: mI,
              className: "ControllerTesterExitFill"
            })]
          }), (0, tI.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, tI.jsx)(qg, {
              deadzone: iI.left.deadzone,
              dotRef: wI,
              labelKey: iI.left.labelKey
            }), (0, tI.jsx)("div", {
              className: "ControllerTesterButtons",
              children: PI.Q.map((II => {
                const iI = (0, PI.k)(II);
                return (0, tI.jsx)(Fm.d, {
                  level: 2,
                  ref: II => {
                    gI.current[iI] = II
                  },
                  className: (0, PI.D)(iI) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, tI.jsx)(cr, {
                    glyph: II,
                    family: null === JI || void 0 === JI ? void 0 : JI.family
                  })
                }, II)
              }))
            }), (0, tI.jsx)(qg, {
              deadzone: iI.right.deadzone,
              dotRef: MI,
              labelKey: iI.right.labelKey
            })]
          })]
        })
      },
      yg = (0, oI.memo)((function() {
        const {
          t: II
        } = (0, rI.D)(), JI = (0, kI.o)(), [iI, pI] = (0, oI.useState)(!1);
        return (0, oI.useEffect)((() => {
          if (!iI) return;
          const II = window.setTimeout((() => {
            pI(!1)
          }), BE.ib);
          return () => {
            window.clearTimeout(II)
          }
        }), [iI]), (0, tI.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, tI.jsx)(Ig, {
            text: II("controller:settingsLook")
          }), (0, tI.jsx)(ig, {
            settingKey: "lookSensitivityX",
            label: II("controller:settingsLookSensitivityX"),
            range: BE.gb,
            format: BE.I
          }), (0, tI.jsx)(ig, {
            settingKey: "lookSensitivityY",
            label: II("controller:settingsLookSensitivityY"),
            range: BE.gb,
            format: BE.I
          }), (0, tI.jsx)(ig, {
            settingKey: "aimLookSensitivity",
            label: II("controller:settingsAimLookSensitivity"),
            range: BE.k,
            format: BE.I
          }), (0, tI.jsx)(Jg, {
            label: II("controller:settingsLookCurve"),
            hint: II("controller:settingsLookCurveHint"),
            options: BE.W,
            value: JI.lookCurve,
            onChange: II => {
              (0, kI.l)({
                lookCurve: II
              })
            }
          }), (0, tI.jsx)(lE.e, {
            label: II("controller:settingsInvertLookX"),
            checked: JI.invertLookX,
            onClick: II => {
              (0, kI.l)({
                invertLookX: II
              })
            }
          }), (0, tI.jsx)(lE.e, {
            label: II("controller:settingsInvertLookY"),
            checked: JI.invertLookY,
            onClick: II => {
              (0, kI.l)({
                invertLookY: II
              })
            }
          }), (0, tI.jsx)(ig, {
            settingKey: "lookDeadzone",
            label: II("controller:settingsLookDeadzone"),
            range: BE.z,
            format: BE.D
          }), (0, tI.jsx)(ug, {}), (0, tI.jsx)(Ig, {
            text: II("controller:settingsMovement")
          }), (0, tI.jsx)(ig, {
            settingKey: "moveDeadzone",
            label: II("controller:settingsMoveDeadzone"),
            range: BE.z,
            format: BE.D
          }), (0, tI.jsx)(lE.e, {
            label: II("controller:settingsAutoSprint"),
            checked: JI.autoSprint,
            onClick: II => {
              (0, kI.l)({
                autoSprint: II
              })
            },
            circleInfoText: II("controller:settingsAutoSprintInfo")
          }), (0, tI.jsx)(Jg, {
            label: II("controller:settingsSneak"),
            options: BE.hb,
            value: JI.sneakMode,
            onChange: II => {
              (0, kI.l)({
                sneakMode: II
              })
            }
          }), (0, tI.jsx)(Ig, {
            text: II("controller:settingsButtons")
          }), (0, tI.jsx)(Jg, {
            label: II("controller:settingsPromptFamily"),
            options: BE.Y,
            value: JI.promptFamily,
            onChange: II => {
              (0, kI.l)({
                promptFamily: II
              })
            }
          }), (0, tI.jsx)(lE.e, {
            label: II("controller:settingsHideButtonHints"),
            checked: JI.hideButtonHints,
            onClick: II => {
              (0, kI.l)({
                hideButtonHints: II
              })
            }
          }), (0, tI.jsx)(lE.e, {
            label: II("controller:settingsVibration"),
            checked: JI.vibration,
            onClick: II => {
              (0, kI.l)({
                vibration: II
              }), II && wr("preview")
            }
          }), (0, tI.jsx)(ig, {
            settingKey: "cursorSpeed",
            label: II("controller:settingsCursorSpeed"),
            range: BE.w,
            format: BE.I
          }), (0, tI.jsx)(lE.e, {
            label: II("controller:settingsCursorMagnetism"),
            checked: JI.cursorMagnetism,
            onClick: II => {
              (0, kI.l)({
                cursorMagnetism: II
              })
            }
          }), (0, tI.jsx)(lE.e, {
            label: II("controller:settingsMenuBackToCategories"),
            checked: JI.menuBackToCategories,
            onClick: II => {
              (0, kI.l)({
                menuBackToCategories: II
              })
            }
          }), (0, tI.jsx)(Hg, {
            layoutSetting: (0, tI.jsxs)(tI.Fragment, {
              children: [uI.g.map((iI => (0, tI.jsx)(lE.e, {
                label: II(BE.P[iI]),
                checked: (0, uI.C)(iI, JI),
                onClick: II => {
                  pI(!(0, uI.J)(iI, II))
                }
              }, iI))), iI && (0, tI.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: II("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, tI.jsx)(kg, {}), (0, tI.jsx)(Ig, {
            text: II("controller:settingsAlternatives")
          }), (0, tI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsAlternativesHint")
          }), (0, tI.jsx)(Jg, {
            label: II("controller:settingsMenuNavigation"),
            hint: II("controller:settingsMenuNavigationHint"),
            options: BE.X,
            value: JI.menuNavigation,
            onChange: II => {
              (0, kI.l)({
                menuNavigation: II
              })
            }
          }), (0, tI.jsx)(Jg, {
            label: II("controller:settingsInventoryNavigation"),
            hint: II("controller:settingsInventoryNavigationHint"),
            options: BE.O,
            value: JI.inventoryNavigation,
            onChange: II => {
              (0, kI.l)({
                inventoryNavigation: II
              })
            }
          }), (0, tI.jsx)(Jg, {
            label: II("controller:settingsQuickChat"),
            hint: II("controller:settingsQuickChatHint"),
            options: BE._,
            value: JI.quickChat,
            onChange: II => {
              (0, kI.l)({
                quickChat: II
              })
            }
          }), (0, tI.jsx)(Jg, {
            label: II("controller:settingsLeaderboardButton"),
            hint: II("controller:settingsLeaderboardButtonHint"),
            options: BE.T,
            value: JI.leaderboardButton,
            onChange: II => {
              (0, kI.l)({
                leaderboardButton: II
              })
            }
          }), (0, tI.jsx)(Ig, {
            text: II("controller:settingsTester")
          }), (0, tI.jsx)(Kg, {})]
        })
      }));
    (0, rI.c)(pI);
    for (const Ng of (0, mI.q)()) Ng.connected ? EI.e.handleConnectionEvent(Ng) : EI.e.handleDisconnectionEvent(Ng);
    const cg = () => null !== EI.e.getActivePad(),
      ng = () => mi.getState(),
      Cg = () => mi.isSteppingSlots(),
      Fg = (II, JI) => {
        const iI = Jr.getFocused();
        Jr.isActive() && iI && II.contains(iI) && Jr.setFocus(JI, {
          scroll: !1
        })
      }
  },
  11699: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      h: () => MI
    });
    var pI = iI(1966),
      rI = iI(1959);
    const mI = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      EI = "28de",
      gI = new Set(["1205"]),
      wI = (II, JI) => {
        const iI = (0, pI.b)(II);
        if ((null === iI || void 0 === iI ? void 0 : iI.vendor) === EI) return gI.has(iI.product) ? "steamdeck" : "xbox";
        if (iI && mI[iI.vendor]) return mI[iI.vendor];
        if ((0, rI.e)(II)) return "nintendo";
        const wI = `${II} ${null!==JI&&void 0!==JI?JI:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(wI) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(wI) ? "nintendo" : /steam deck/.test(wI) ? "steamdeck" : "xbox"
      },
      MI = II => {
        var JI;
        return (null === (JI = (0, pI.b)(II)) || void 0 === JI ? void 0 : JI.vendor) === EI
      }
  },
  11746: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      e: () => gI
    });
    var pI = iI(11696);
    const rI = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      mI = new Set(["capture", "gameplay"]),
      EI = ["Up", "Down", "Left", "Right"],
      gI = II => EI.includes(II),
      wI = .25;
    const MI = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(pI.M).fill(!1), this.previousHeld = new Array(pI.M).fill(!1), this.consumedButtons = new Array(pI.M).fill(!1), this.suppressedReleases = new Array(pI.M).fill(!1), this.wakeOwned = new Array(pI.M).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, pI.r)()
      }
      register(II) {
        return this.consumers.has(II.name) && console.warn(`Controller consumer "${II.name}" registered twice; the newer one replaces it.`), this.consumers.set(II.name, II), () => {
          var JI;
          this.consumers.get(II.name) === II && (this.activeName === II.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (JI = this.peek) || void 0 === JI ? void 0 : JI.over) === II.name && (this.peek = null), this.consumers.delete(II.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(II) {
        return this.held[(0, pI.k)(II)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(pI.M).fill(!1), this.previousHeld = new Array(pI.M).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, pI.r)()
      }
      dispatch(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = II, this.previousHeld = this.held, this.held = (0, pI.p)(II.values, this.previousHeld);
        for (let mI = 0; mI < pI.M; mI++) this.suppressedReleases[mI] = !this.held[mI] && this.consumedButtons[mI], this.held[mI] || (this.consumedButtons[mI] = !1), this.wakeOwned[mI] && (this.held[mI] ? (this.consumedButtons[mI] = !0, this.wakeOwned[mI] = !1) : II.values[mI] < pI.L && (this.wakeOwned[mI] = !1));
        Math.hypot(II.leftStick.x, II.leftStick.y) < wI && (this.leftStickConsumed = !1), Math.hypot(II.rightStick.x, II.rightStick.y) < wI && (this.rightStickConsumed = !1);
        const rI = this.pickActive();
        if ((null === rI || void 0 === rI ? void 0 : rI.name) !== this.activeName) {
          var EI, gI, MI, uI, xI, kI;
          const II = this.activeName,
            JI = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            iI = null !== (EI = null === rI || void 0 === rI || null === (gI = rI.peek) || void 0 === gI ? void 0 : gI.call(rI)) && void 0 !== EI ? EI : null,
            mI = null === II && !!iI && !(null === (MI = this.consumers.get(iI.over)) || void 0 === MI || !MI.onPeekFrame),
            wI = iI && (iI.over === II || mI) ? iI : null,
            eI = null !== this.peek && this.peek.over === (null === rI || void 0 === rI ? void 0 : rI.name) ? this.peek : null;
          this.deactivateCurrent(null !== wI, null !== eI), this.activeName = null !== (uI = null === rI || void 0 === rI ? void 0 : rI.name) && void 0 !== uI ? uI : null, null === II || this.handOffPending || this.consumeAllHeld();
          const PI = null === (xI = null !== wI && void 0 !== wI ? wI : eI) || void 0 === xI ? void 0 : xI.stick;
          "left" === PI && JI.left ? this.leftStickConsumed = !1 : "right" === PI && JI.right && (this.rightStickConsumed = !1), this.peek = wI, rI || null === II ? rI && (null === (kI = this.idleResume) || void 0 === kI ? void 0 : kI.name) === rI.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: II,
            left: JI.left && this.leftStickConsumed,
            right: JI.right && this.rightStickConsumed
          }, rI && (this.idleResume = null);
          for (let rI = 0; rI < pI.M; rI++) this.previousHeld[rI] && !this.held[rI] && (this.suppressedReleases[rI] = !0)
        }
        var eI, PI;
        (this.handOffPending = !1, rI) && (iI && !mI.has(rI.name) && this.consumeWakePress(rI), rI.onFrame(this.buildInput(II, JI, iI)), this.peek && (null === (eI = this.consumers.get(this.peek.over)) || void 0 === eI || null === (PI = eI.onPeekFrame) || void 0 === PI || PI.call(eI, this.buildInput(II, JI, !1, this.peek.stick))))
      }
      consumeWakePress(II) {
        for (let rI = 0; rI < pI.M; rI++) {
          var JI, iI;
          const mI = pI.Q[rI];
          (null !== (JI = null === (iI = II.wakePressActs) || void 0 === iI ? void 0 : iI.call(II, mI)) && void 0 !== JI ? JI : EI.includes(mI)) || (this.held[rI] ? this.consumedButtons[rI] = !0 : this.lastFrame.values[rI] >= pI.H && (this.wakeOwned[rI] = !0))
        }
      }
      pickActive() {
        for (const II of rI) {
          const JI = this.consumers.get(II);
          if (JI && JI.isActive()) return JI
        }
        return null
      }
      deactivateCurrent() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var iI, pI, rI, mI;
        this.activeName && (null === (iI = this.consumers.get(this.activeName)) || void 0 === iI || null === (pI = iI.onDeactivate) || void 0 === pI || pI.call(iI, II));
        this.peek && !JI && (null === (rI = this.consumers.get(this.peek.over)) || void 0 === rI || null === (mI = rI.onDeactivate) || void 0 === mI || mI.call(rI, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let rI = 0; rI < pI.M; rI++) this.held[rI] && (this.consumedButtons[rI] = !0);
        const {
          leftStick: JI,
          rightStick: iI
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== II && (this.leftStickConsumed || Math.hypot(JI.x, JI.y) >= wI), this.rightStickConsumed = "right" !== II && (this.rightStickConsumed || Math.hypot(iI.x, iI.y) >= wI)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(II) {
        const JI = (0, pI.k)(II);
        this.held[JI] && (this.consumedButtons[JI] = !0)
      }
      buildInput(II, JI, iI, rI) {
        const mI = this.held,
          EI = this.previousHeld,
          gI = rI ? new Array(pI.M).fill(!0) : [...this.consumedButtons],
          wI = rI ? gI : [...this.suppressedReleases],
          MI = !this.leftStickConsumed && (!rI || "left" === rI),
          uI = !this.rightStickConsumed && (!rI || "right" === rI);
        return {
          frame: II,
          dtMs: JI,
          isHeld: II => {
            const JI = (0, pI.k)(II);
            return mI[JI] && !gI[JI]
          },
          wasPressed: II => {
            const JI = (0, pI.k)(II);
            return mI[JI] && !EI[JI] && !gI[JI]
          },
          wasReleased: II => {
            const JI = (0, pI.k)(II);
            return !mI[JI] && EI[JI] && !wI[JI]
          },
          value: JI => {
            const iI = (0, pI.k)(JI);
            return gI[iI] ? 0 : II.values[iI]
          },
          leftStick: MI ? II.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: uI ? II.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: iI
        }
      }
    }
  },
  11730: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI.h,
      g: () => kI.j,
      i: () => FI,
      k: () => NI,
      l: () => AI,
      o: () => VI
    });
    var pI = iI(66),
      rI = iI(1108),
      mI = iI(19),
      EI = iI(2002),
      gI = iI(32),
      wI = iI(11732),
      MI = iI(11696),
      uI = iI(11723),
      xI = iI(11694),
      kI = iI(2670),
      eI = iI(11734);
    const PI = {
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
      DI = "controllerSettings",
      LI = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      XI = ["auto", ...wI.b],
      HI = II => JI => "number" === typeof JI && Number.isFinite(JI) ? (0, eI.v)(JI, II) : void 0,
      qI = II => "boolean" === typeof II ? II : void 0,
      hI = II => JI => (0, rI.h)(II, JI) ? JI : void 0,
      ZI = {
        lookSensitivityX: HI(eI.gb),
        lookSensitivityY: HI(eI.gb),
        aimLookSensitivity: HI(eI.k),
        invertLookX: qI,
        invertLookY: qI,
        lookCurve: hI(MI.G),
        lookDeadzone: HI(eI.z),
        moveDeadzone: HI(eI.z),
        swapSticks: qI,
        autoSprint: qI,
        sneakMode: hI(["toggle", "hold"]),
        tapHoldTime: hI(["short", "medium", "long"]),
        attackMode: hI(["hold", "toggle"]),
        promptFamily: hI(XI),
        hideButtonHints: qI,
        vibration: qI,
        cursorSpeed: HI(eI.w),
        cursorMagnetism: qI,
        buttonRepeat: hI(MI.o),
        largePointer: qI,
        menuBackToCategories: qI,
        swapConfirmBack: qI,
        menuNavigation: hI(["hybrid", "focus", "cursor"]),
        inventoryNavigation: hI(["hybrid", "slot", "cursor"]),
        quickChat: hI(["wheel", "off"]),
        leaderboardButton: hI(["shop", "leaderboard"]),
        gyroAiming: qI,
        gyroSensitivity: HI(eI.N),
        gyroActivation: hI(["always", "aiming", "button"]),
        gyroButton: hI(MI.Q),
        emoteButton: hI(["tapHold", "wheel"])
      },
      KI = [{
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
      yI = II => {
        const JI = {};
        if ("object" !== typeof II || null === II) return JI;
        for (const [iI, pI] of Object.entries(II)) Object.prototype.hasOwnProperty.call(uI.k, iI) && (0, rI.h)(MI.Q, pI) && (JI[iI] = pI);
        return JI
      },
      cI = II => {
        const JI = {};
        for (const iI of Object.keys(PI))("bindings" === iI ? Object.keys(II.bindings).length > 0 : II[iI] !== PI[iI]) && (JI[iI] = II[iI]);
        0 !== Object.keys(JI).length ? gI.g.setItem(DI, JI) : gI.g.removeItem(DI)
      };
    let nI = (() => {
        const II = gI.g.getItem(DI),
          JI = (II => {
            const JI = "object" === typeof II && null !== II ? II : {},
              iI = {
                ...PI,
                bindings: yI(JI.bindings)
              };
            for (const rI of Object.keys(ZI)) {
              const II = ZI[rI](JI[rI]);
              void 0 !== II && (iI[rI] = II)
            }
            const pI = Object.keys(JI).filter((II => !!Object.prototype.hasOwnProperty.call(PI, II) && ("bindings" === II ? "object" !== typeof JI.bindings || null === JI.bindings || Object.keys(JI.bindings).length !== Object.keys(iI.bindings).length : iI[II] !== JI[II])));
            return pI.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${pI.join(", ")}`), iI
          })(II);
        return null !== II && void 0 !== II && cI(JI), JI
      })(),
      CI = {
        ...nI,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const II = {},
            JI = new URLSearchParams(window.location.search);
          for (const {
              param: iI,
              key: pI
            }
            of KI) {
            const rI = ZI[pI](JI.get(iI));
            void 0 !== rI && (II[pI] = rI)
          }
          return II
        })()
      };
    const FI = () => CI,
      NI = () => {
        var II, JI;
        const iI = FI().promptFamily;
        return "auto" !== iI ? iI : null !== (II = null === (JI = xI.e.getActivePad()) || void 0 === JI ? void 0 : JI.family) && void 0 !== II ? II : "xbox"
      },
      AI = II => {
        const JI = CI;
        nI = {
          ...nI,
          ...II
        }, cI(nI), CI = {
          ...CI,
          ...II
        }, (II => {
          mI.p.Mx(kI.j, CI), LI.some((JI => II[JI] !== CI[JI])) && mI.p.Mx(kI.h, CI)
        })(JI)
      },
      VI = () => {
        const [II, JI] = (0, pI.useState)(CI);
        return (0, EI.d)(kI.j, JI), II
      }
  },
  12192: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    const pI = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      rI = II => pI.has(II)
  },
  11694: (II, JI, iI) => {
    iI.d(JI, {
      d: () => xI.e,
      e: () => DI
    });
    var pI = iI(11696),
      rI = iI(11699),
      mI = iI(11705),
      EI = iI(11709),
      gI = iI(1950),
      wI = iI(1982),
      MI = iI(1959),
      uI = iI(11712),
      xI = iI(2670);
    const kI = mI.e.max,
      eI = II => {
        const JI = new Array(pI.M).fill(0);
        for (let iI = 0; iI < pI.M && iI < II.buttons.length; iI++) {
          const rI = II.buttons[iI];
          JI[iI] = rI.pressed && !(0, pI.D)(iI) ? Math.max(rI.value, pI.t) : rI.value
        }
        return JI
      },
      PI = (II, JI) => {
        var iI, pI;
        return {
          x: null !== (iI = II.axes[JI]) && void 0 !== iI ? iI : 0,
          y: null !== (pI = II.axes[JI + 1]) && void 0 !== pI ? pI : 0
        }
      };
    const DI = new class {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EI.d;
        this.readGamepads = II, this.requireTrustedPads = JI, this.nativeReader = iI, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, gI.g)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = II => {
          II.isTrusted && this.trustedIndices.add(II.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = II => {
          this.trustedIndices.delete(II.gamepad.index)
        }, this.Tx = II => {
          if (this.rafId = 0, !this.running) return;
          const JI = 0 === this.lastTimestampMs ? 16 : Math.min(100, II - this.lastTimestampMs);
          this.lastTimestampMs = II;
          try {
            this.poll(II, JI)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Tx))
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
      onFrame(II) {
        return this.frameListeners.add(II), () => {
          this.frameListeners.delete(II)
        }
      }
      onActivePadChanged(II) {
        return this.connectionListeners.add(II), () => {
          this.connectionListeners.delete(II)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(II) {
        return this.connectedListeners.add(II), () => {
          this.connectedListeners.delete(II)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const II = this.readPads()[this.activeInfo.index],
          JI = II ? this.readPad(II) : null;
        return JI && JI.id === this.activeInfo.id ? II : null
      }
      poll(II, JI) {
        var iI, rI;
        const EI = this.readPads();
        let gI = null,
          wI = !1;
        const MI = [],
          uI = Math.max(EI.length, this.slots.length);
        for (let qI = 0; qI < uI; qI++) {
          var xI;
          const JI = qI < EI.length ? EI[qI] : null,
            iI = JI ? this.readPad(JI) : null;
          if (!iI || !iI.connected || !this.isUsable(iI)) {
            this.slots[qI] = null;
            continue
          }
          let rI = this.slots[qI];
          rI && rI.id === iI.id || (rI = {
            id: iI.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new mI.c,
            rightRest: new mI.c
          }, this.slots[qI] = rI);
          const uI = PI(iI, 0),
            DI = PI(iI, 2),
            LI = "standard" === iI.mapping ? 0 : mI.g,
            XI = null === rI.lastPollMs ? 0 : Math.min(Math.max(0, II - rI.lastPollMs), mI.f);
          rI.lastPollMs = II, rI.leftInBandMs = Math.hypot(uI.x, uI.y) < kI ? null === rI.leftInBandMs ? 0 : rI.leftInBandMs + XI : null, rI.rightInBandMs = Math.hypot(DI.x, DI.y) < kI ? null === rI.rightInBandMs ? 0 : rI.rightInBandMs + XI : null, !rI.leftSettled && null !== rI.leftInBandMs && rI.leftInBandMs >= LI && (rI.leftSettled = !0), !rI.rightSettled && null !== rI.rightInBandMs && rI.rightInBandMs >= LI && (rI.rightSettled = !0), rI.leftRest.observe(uI, II), rI.rightRest.observe(DI, II);
          const HI = eI(iI),
            hI = (0, pI.p)(HI, rI.held),
            ZI = rI.held,
            KI = hI.map(((II, JI) => II && !ZI[JI]));
          rI.held = hI;
          const yI = {
            pad: iI,
            slot: rI,
            values: HI
          };
          qI === (null === (xI = this.activeInfo) || void 0 === xI ? void 0 : xI.index) && iI.id === this.activeInfo.id ? (gI = yI, wI = KI.includes(!0)) : KI.includes(!0) && MI.push({
            polled: yI,
            rose: KI
          })
        }
        const DI = this.slots.some((II => null !== II));
        if (DI !== this.anyPadConnected) {
          this.anyPadConnected = DI;
          for (const II of this.connectedListeners) II()
        }
        const LI = null !== (iI = null === (rI = gI) || void 0 === rI ? void 0 : rI.slot.held) && void 0 !== iI ? iI : [],
          XI = wI ? void 0 : MI.find((II => {
            let {
              rose: JI
            } = II;
            return JI.some(((II, JI) => II && !LI[JI]))
          }));
        if (XI ? (gI = XI.polled, this.setActive(XI.polled.pad)) : this.activeInfo && !gI && this.setActive(null), !gI || !this.activeInfo) return;
        const HI = ((II, JI) => {
          let {
            pad: iI,
            slot: rI,
            values: mI
          } = II;
          const EI = (0, pI.r)(JI);
          return EI.values = mI, rI.leftSettled && (EI.leftStick = rI.leftRest.apply(PI(iI, 0))), rI.rightSettled && (EI.rightStick = rI.rightRest.apply(PI(iI, 2))), EI
        })(gI, II);
        for (const pI of this.frameListeners) pI(HI, JI, this.activeInfo)
      }
      readPad(II) {
        const JI = this.readSnapshot(II);
        return JI && (0, MI.h)(JI) ? (0, uI.c)(JI) : JI
      }
      readSnapshot(II) {
        if (this.nativeReader) try {
          return this.nativeReader(II)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, EI.g)(II)
      }
      isUsable(II) {
        if ((0, gI.o)(II.id)) return !1;
        const JI = !this.requireTrustedPads || this.trustedIndices.has(II.index);
        return (0, gI.e)(II, this.androidChromium) ? JI : (this.warnedNonStandardIds.has(II.id) || (this.warnedNonStandardIds.add(II.id), console.warn(`Controller "${II.id}" has no standard button mapping, so it is ignored.`)), JI && (0, wI.d)(II), !1)
      }
      setActive(II) {
        this.activeInfo = II ? {
          index: II.index,
          id: II.id,
          family: (0, rI.e)(II.id, II.vendorName)
        } : null;
        for (const JI of this.connectionListeners) JI(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (II) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", II)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Tx))
      }
    }(EI.e, !0);
    DI.listenForConnections()
  },
  12208: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = {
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
  12331: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      f: () => gI
    });
    var pI = iI(19),
      rI = iI(12316);
    let mI = !1;
    const EI = () => mI,
      gI = II => {
        II !== mI && (mI = II, pI.p.Mx(rI.k, mI))
      }
  },
  12325: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      h: () => wI
    });
    var pI = iI(19),
      rI = iI(12316);
    let mI = null,
      EI = 0;
    const gI = () => mI,
      wI = II => {
        null === II && null === mI || (mI = null === II ? null : {
          id: ++EI,
          holdMs: II
        }, pI.p.Mx(rI.l, mI))
      }
  },
  12335: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      f: () => gI
    });
    var pI = iI(19),
      rI = iI(12316);
    let mI = !1;
    const EI = () => mI,
      gI = II => {
        II !== mI && (mI = II, pI.p.Mx(rI.m, mI))
      }
  },
  12436: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      g: () => gI
    });
    var pI = iI(19),
      rI = iI(12316);
    let mI = !1;
    const EI = () => mI,
      gI = II => {
        II !== mI && (mI = II, pI.p.Mx(rI.q, mI))
      }
  },
  12255: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI
    });
    class pI {
      constructor() {
        this.downAtMs = null
      }
      update(II, JI, iI, pI) {
        if (II) return this.downAtMs = iI, null;
        if (null === this.downAtMs) return null;
        const rI = iI - this.downAtMs >= pI;
        return JI ? rI ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, rI ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  11760: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      f: () => kI,
      j: () => gI,
      n: () => qI,
      r: () => HI
    });
    var pI = iI(32),
      rI = iI(11732),
      mI = iI(11696);
    const EI = (() => {
        try {
          return iI(11764)
        } catch {
          return null
        }
      })(),
      gI = [...mI.Q, "LeftStick", "RightStick"],
      wI = new Map,
      MI = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      uI = (new Set(Object.values(MI)), {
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
      xI = (II, JI) => {
        var iI, pI;
        return null !== (iI = null === (pI = uI[MI[II]]) || void 0 === pI ? void 0 : pI[JI]) && void 0 !== iI ? iI : 1
      },
      kI = (II, JI) => {
        const iI = `./${MI[II]}/${JI}.svg`;
        let pI = wI.get(iI);
        return void 0 === pI && (pI = EI ? EI(iI) : "", wI.set(iI, pI)), pI
      },
      eI = new Set,
      PI = [],
      DI = II => {
        if (!eI.has(II)) {
          eI.add(II);
          for (const JI of gI) {
            const iI = kI(II, JI);
            if (iI) {
              const II = new Image;
              II.crossOrigin = "anonymous", II.src = iI, PI.push(II)
            }
          }
        }
      },
      LI = "controllerGlyphFamily";
    let XI = null;
    const HI = II => {
        II !== XI && (XI = II, pI.g.setItem(LI, II), DI(II))
      },
      qI = () => {
        const II = pI.g.getItem(LI);
        (0, rI.c)(II) && II !== XI && (XI = II, DI(II))
      }
  },
  12463: (II, JI, iI) => {
    iI.d(JI, {
      e: () => sI,
      g: () => tI
    });
    var pI = iI(66),
      rI = iI(19),
      mI = iI(2002),
      EI = iI(11721),
      gI = iI(11694),
      wI = iI(11746),
      MI = iI(11730);
    const uI = {
        x: 0,
        y: 0,
        z: 0
      },
      xI = Math.PI / 180,
      kI = II => Math.hypot(II.x, II.y, II.z),
      eI = (II, JI) => ({
        x: II.x * JI,
        y: II.y * JI,
        z: II.z * JI
      }),
      PI = (II, JI) => ({
        x: II.x + JI.x,
        y: II.y + JI.y,
        z: II.z + JI.z
      }),
      DI = (II, JI) => ({
        x: II.x - JI.x,
        y: II.y - JI.y,
        z: II.z - JI.z
      }),
      LI = II => {
        const JI = kI(II);
        return 0 === JI ? uI : eI(II, 1 / JI)
      },
      XI = II => ({
        min: {
          ...II
        },
        max: {
          ...II
        }
      }),
      HI = (II, JI) => ({
        min: {
          x: Math.min(II.min.x, JI.x),
          y: Math.min(II.min.y, JI.y),
          z: Math.min(II.min.z, JI.z)
        },
        max: {
          x: Math.max(II.max.x, JI.x),
          y: Math.max(II.max.y, JI.y),
          z: Math.max(II.max.z, JI.z)
        }
      }),
      qI = (II, JI) => II.max.x - II.min.x <= JI && II.max.y - II.min.y <= JI && II.max.z - II.min.z <= JI;
    class hI {
      constructor() {
        this.bias = uI, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = uI, this.windowSec = 0
      }
      update(II) {
        const JI = this.gyroRange ? HI(this.gyroRange, II.gyro) : XI(II.gyro),
          iI = II.accel ? this.accelRange ? HI(this.accelRange, II.accel) : XI(II.accel) : null;
        if (!qI(JI, 1) || iI && !qI(iI, .01)) return void this.restartWindow(II);
        if (this.gyroRange = JI, this.accelRange = iI, this.sum = PI(this.sum, eI(II.gyro, II.dtSec)), this.windowSec += II.dtSec, this.windowSec < 1) return;
        const pI = eI(this.sum, 1 / this.windowSec);
        if (kI(pI) > 5) return;
        const rI = DI(pI, this.bias);
        let mI = 0;
        !this.calibrated || this.windowSec >= 3 ? mI = 1 : kI(rI) <= 1 && (mI = Math.min(1, II.dtSec / 1)), this.bias = PI(this.bias, eI(rI, mI)), this.calibrated = this.calibrated || mI > 0
      }
      correct(II) {
        return DI(II, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = uI, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = uI, this.windowSec = 0
      }
      restartWindow(II) {
        this.gyroRange = XI(II.gyro), this.accelRange = II.accel ? XI(II.accel) : null, this.sum = uI, this.windowSec = 0
      }
    }
    class ZI {
      constructor() {
        this.down = null
      }
      update(II, JI, iI) {
        const pI = LI(eI(JI, -1));
        if (!this.down) return this.down = pI, pI;
        const rI = eI(II, xI * iI),
          mI = this.down,
          EI = {
            x: mI.x - (rI.y * mI.z - rI.z * mI.y),
            y: mI.y - (rI.z * mI.x - rI.x * mI.z),
            z: mI.z - (rI.x * mI.y - rI.y * mI.x)
          },
          gI = 0 === kI(pI) ? 0 : Math.min(1, iI / .25);
        var wI, MI;
        return this.down = LI((MI = gI, PI(wI = EI, eI(DI(pI, wI), MI)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class KI {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(II, JI, iI) {
        const pI = Math.hypot(II, JI),
          rI = Math.max(0, Math.min(1, (pI - 2) / 2)),
          mI = {
            yaw: II * (1 - rI),
            pitch: JI * (1 - rI),
            dtSec: iI
          };
        for (this.entries.push(mI), this.windowSec += iI; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let EI = 0,
          gI = 0;
        for (const MI of this.entries) EI += MI.yaw * MI.dtSec, gI += MI.pitch * MI.dtSec;
        const wI = this.windowSec > 0 ? {
          yaw: EI / this.windowSec,
          pitch: gI / this.windowSec
        } : {
          yaw: mI.yaw,
          pitch: mI.pitch
        };
        return {
          yaw: II * rI + wI.yaw,
          pitch: JI * rI + wI.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class yI {
      constructor() {
        this.calibrator = new hI, this.gravity = new ZI, this.smoother = new KI
      }
      process(II, JI, iI) {
        const pI = Math.max(0, Math.min(.05, JI));
        this.calibrator.update({
          ...II,
          dtSec: pI
        });
        const rI = this.calibrator.correct(II.gyro);
        let mI = rI.y;
        "player" === iI && II.accel && (mI = ((II, JI) => {
          const iI = II.y * JI.y + II.z * JI.z;
          return -Math.sign(iI) * Math.min(1.41 * Math.abs(iI), Math.hypot(II.y, II.z))
        })(rI, this.gravity.update(rI, II.accel, pI)));
        const EI = this.smoother.apply(mI, rI.x, pI),
          gI = ((II, JI) => {
            const iI = Math.hypot(II, JI);
            if (iI >= 1) return {
              yaw: II,
              pitch: JI
            };
            const pI = iI / 1;
            return {
              yaw: II * pI,
              pitch: JI * pI
            }
          })(EI.yaw, EI.pitch);
        return {
          yawDeg: gI.yaw * pI,
          pitchDeg: gI.pitch * pI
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
    const cI = (II, JI) => {
      var iI, pI, rI;
      const mI = JI * xI,
        EI = null !== (iI = II.beta) && void 0 !== iI ? iI : 0,
        gI = null !== (pI = II.gamma) && void 0 !== pI ? pI : 0;
      return {
        x: EI * Math.cos(mI) - gI * Math.sin(mI),
        y: EI * Math.sin(mI) + gI * Math.cos(mI),
        z: null !== (rI = II.alpha) && void 0 !== rI ? rI : 0
      }
    };
    var nI = iI(12468);
    class CI {
      constructor(II, JI, iI) {
        this.hid = II, this.sink = JI, this.onControllersChanged = iI, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = II => {
          this.openController(II.device).catch((II => {
            console.warn("Could not open motion controller", II)
          }))
        }, this.onDisconnect = II => {
          this.opening.has(II.device) && this.disconnectedWhileOpening.add(II.device);
          const JI = this.controllers.get(II.device);
          JI && (this.forget(JI), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const II = await this.hid.getDevices();
        for (const JI of II) await this.openController(JI).catch((II => {
          console.warn("Could not open motion controller", II)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const II of [...this.controllers.values()]) this.forget(II);
        this.onControllersChanged()
      }
      async request() {
        const II = await this.hid.requestDevice({
          filters: nI.k
        });
        let JI = 0;
        for (const iI of II) await this.openController(iI).catch((II => {
          console.warn("Could not open motion controller", II), JI++
        }));
        return JI
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((II => null !== (0, nI.f)(II.vendorId, II.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((II => II.kind))
      }
      forget(II) {
        II.device.removeEventListener("inputreport", II.onReport), this.controllers.get(II.device) === II && this.controllers.delete(II.device)
      }
      async openController(II) {
        const JI = (0, nI.f)(II.vendorId, II.productId);
        if (!JI || !this.running || this.controllers.has(II) || this.opening.has(II)) return;
        this.opening.add(II);
        let iI = !1;
        try {
          II.opened || await II.open()
        } finally {
          this.opening.delete(II), iI = this.disconnectedWhileOpening.delete(II)
        }
        if (iI) return void II.close().catch((II => {
          console.debug("Could not close an unplugged motion controller", II)
        }));
        if (!this.running) return;
        const pI = {
          device: II,
          kind: JI,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: II => {
            this.onReport(pI, II)
          }
        };
        this.controllers.set(II, pI), II.addEventListener("inputreport", pI.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(pI)
        } catch (rI) {
          console.warn(`Could not turn on motion for ${JI}`, rI), this.controllers.get(II) === pI && (this.forget(pI), this.onControllersChanged())
        }
      }
      async enableMotion(II) {
        let {
          device: JI,
          kind: iI
        } = II;
        if ((0, nI.h)(iI))
          for (const pI of nI.x[iI]) await JI.receiveFeatureReport(pI).catch((II => {
            console.debug(`Motion controller feature report ${pI} unavailable`, II)
          }));
        else
          for (let pI = 0; pI < 2; pI++)
            for (const {
                subcommand: II,
                args: iI
              }
              of nI.y) await JI.sendReport(nI.A, (0, nI.c)(this.switchPacketCounter++, II, iI)), await new Promise((II => {
              setTimeout(II, 60)
            }))
      }
      onReport(II, JI) {
        const iI = (0, nI.r)(II.kind, JI.reportId, JI.data, II.device.productId);
        if (!iI) return;
        const pI = null === II.lastEventMs ? 0 : (JI.timeStamp - II.lastEventMs) / 1e3;
        II.lastEventMs = JI.timeStamp;
        let rI = iI.dtSec;
        if (null !== rI && pI > 0 && (rI = Math.max(.001, Math.min(.017, pI / iI.readings.length))), null === rI && null !== iI.sensorClock && (0, nI.h)(II.kind)) {
          const JI = (0, nI.u)(II.kind, II.lastClock, iI.sensorClock);
          II.lastClock = iI.sensorClock, rI = 0 === JI ? null : JI
        }
        if (II.lastReadingMs = JI.timeStamp, this.isPreferred(II, JI.timeStamp))
          for (const EI of iI.readings) {
            var mI;
            this.sink(EI, null !== (mI = rI) && void 0 !== mI ? mI : pI, `hid${II.openedOrder}`)
          }
      }
      isPreferred(II, JI) {
        const iI = II => 1e6 * nI.p[II.kind] + II.openedOrder;
        for (const pI of this.controllers.values())
          if (pI !== II && JI - pI.lastReadingMs < 500 && iI(pI) < iI(II)) return !1;
        return !0
      }
    }
    var FI = iI(114);
    const NI = () => DeviceMotionEvent,
      AI = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, FI.isMobile)(),
      VI = () => {
        var II;
        const JI = null === (II = window.screen.orientation) || void 0 === II ? void 0 : II.angle;
        return "number" === typeof JI ? JI : "number" === typeof window.orientation ? window.orientation : 0
      };
    class bI {
      constructor(II, JI) {
        this.sink = II, this.onStateChanged = JI, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((II => {
            console.warn("Could not enable the motion sensor", II)
          }))
        }, this.onMotion = II => {
          const JI = II.rotationRate;
          if (!JI || null === JI.alpha && null === JI.beta && null === JI.gamma) return;
          const iI = null === this.lastEventMs ? 0 : (II.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = II.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: cI(JI, VI()),
            accel: null
          }, iI, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof NI().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const II = NI().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof II) return void this.listen();
        let JI;
        this.disarmGestureRequest();
        try {
          JI = await II.call(DeviceMotionEvent)
        } catch (iI) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), iI
        }
        this.wanted && ("granted" === JI ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(II) {
        this.state !== II && (this.state = II, this.onStateChanged())
      }
    }
    const WI = "controllerGyroStatusChanged",
      GI = {
        DW: 0,
        FW: 0
      },
      jI = II => {
        var JI, iI;
        return "undefined" === typeof document || (null === (JI = null === (iI = document.featurePolicy) || void 0 === iI ? void 0 : iI.allowsFeature(II)) || void 0 === JI || JI)
      };
    class oI {
      constructor() {
        this.processor = new yI, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = II => {
          const JI = II.gyroAiming && gI.e.hasConnectedPad();
          var iI, pI;
          JI !== this.phoneRunning && (this.phoneRunning = JI, JI ? null === (iI = this.phone) || void 0 === iI || iI.start() : null === (pI = this.phone) || void 0 === pI || pI.stop());
          if (II.gyroAiming !== this.running) {
            var rI, mI;
            if (this.running = II.gyroAiming, this.running) null === (rI = this.hid) || void 0 === rI || rI.start().catch((II => {
              console.warn("Could not open motion controllers", II)
            }));
            else null === (mI = this.hid) || void 0 === mI || mI.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          rI.p.Mx(WI, this.getStatus())
        };
        const II = (() => {
            var II;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (II = navigator.hid) && void 0 !== II ? II : null
          })(),
          JI = jI("hid");
        this.hidBlocked = null !== II && !JI, this.hid = II && JI ? new CI(II, ((II, JI, iI) => {
          this.lastHidReadingMs = performance.now(), this.feed(II, JI, "player", iI)
        }), this.publishStatus) : null;
        const iI = jI("accelerometer") && jI("gyroscope");
        this.phoneBlocked = AI() && !iI, this.phone = AI() && iI ? new bI(((II, JI, iI) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(II, JI, "local", iI)
        }), this.publishStatus) : null, rI.p.subscribe(MI.g, this.syncWithSettings), gI.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, MI.i)()), this.publishStatus()
        })), this.syncWithSettings((0, MI.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var II, JI, iI, pI;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (II = null === (JI = this.hid) || void 0 === JI ? void 0 : JI.getConnectedKinds()) && void 0 !== II ? II : [],
          phoneMotion: null !== (iI = null === (pI = this.phone) || void 0 === pI ? void 0 : pI.getState()) && void 0 !== iI ? iI : "off",
          padConnected: gI.e.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var II;
        await (null === (II = this.phone) || void 0 === II ? void 0 : II.requestPermission())
      }
      drainLookDelta() {
        const II = performance.now();
        II - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = II;
        const JI = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const iI = (0, MI.i)();
        return iI.gyroAiming && (II => {
          let {
            activation: JI,
            isHeld: iI,
            useButton: pI,
            gyroButton: rI
          } = II;
          return "always" === JI || iI("aiming" === JI ? pI : rI)
        })({
          activation: iI.gyroActivation,
          isHeld: II => wI.b.isButtonHeld(II),
          useButton: (0, EI.j)("use"),
          gyroButton: iI.gyroButton
        }) ? ((II, JI) => ({
          DW: -II.yawDeg * JI * xI,
          FW: -II.pitchDeg * JI * xI
        }))(JI, iI.gyroSensitivity) : GI
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(II, JI) {
        this.feed(II, JI, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(II, JI, iI, pI) {
        this.source !== pI && (this.processor.reset(), this.source = pI);
        const rI = this.processor.process(II, JI, iI);
        this.pendingYawDeg += rI.yawDeg, this.pendingPitchDeg += rI.pitchDeg
      }
    }
    let fI = null;
    const sI = () => (fI || (fI = new oI), fI),
      tI = () => {
        const [II, JI] = (0, pI.useState)((() => sI().getStatus()));
        return (0, mI.d)(WI, JI), (0, pI.useEffect)((() => {
          JI(sI().getStatus())
        }), []), II
      }
  },
  12468: (II, JI, iI) => {
    iI.d(JI, {
      A: () => qI,
      c: () => ZI,
      f: () => wI,
      h: () => pI,
      k: () => gI,
      l: () => MI,
      p: () => uI,
      r: () => HI,
      u: () => LI,
      x: () => yI,
      y: () => KI
    });
    const pI = II => "dualShock4" === II || "dualSense" === II,
      rI = 1356,
      mI = 1406,
      EI = [{
        vendorId: rI,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: rI,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: rI,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: rI,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: rI,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: mI,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: mI,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: mI,
        productId: 8199,
        kind: "joyConRight"
      }],
      gI = EI.map((II => {
        let {
          vendorId: JI,
          productId: iI
        } = II;
        return {
          vendorId: JI,
          productId: iI
        }
      })),
      wI = (II, JI) => {
        var iI, pI;
        return null !== (iI = null === (pI = EI.find((iI => iI.vendorId === II && iI.productId === JI))) || void 0 === pI ? void 0 : pI.kind) && void 0 !== iI ? iI : null
      },
      MI = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      uI = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      xI = 2e3 / 32767,
      kI = 1 / 8192,
      eI = 936 / 13371,
      PI = (II, JI, iI) => ({
        x: II.getInt16(JI, !0) * iI,
        y: II.getInt16(JI + 2, !0) * iI,
        z: II.getInt16(JI + 4, !0) * iI
      }),
      DI = II => 0 === II.x && 0 === II.y && 0 === II.z,
      LI = (II, JI, iI) => null === JI ? null : "dualShock4" === II ? 16 * (iI - JI & 65535) / 3 / 1e6 : (iI - JI >>> 0) / 3 / 1e6,
      XI = (II, JI) => "joyConRight" === JI ? {
        x: II.y,
        y: -II.z,
        z: -II.x
      } : {
        x: -II.y,
        y: II.z,
        z: -II.x
      },
      HI = (II, JI, iI, rI) => pI(II) ? ((II, JI, iI, pI) => {
        const rI = ((II, JI, iI) => "dualShock4" === II ? 1 === JI && iI >= 63 ? 0 : 17 === JI && iI >= 65 ? 2 : null : 1 === JI && iI >= 62 ? 0 : 49 === JI && iI >= 63 ? 1 : null)(II, JI, iI.byteLength);
        if (null === rI) return null;
        if (2976 === pI && 1 === JI && 0 !== (4 & iI.getUint8(30))) return null;
        const mI = rI + ("dualShock4" === II ? 12 : 15),
          EI = PI(iI, mI, xI),
          gI = PI(iI, mI + 6, kI);
        return DI(EI) && DI(gI) ? null : {
          readings: [{
            gyro: EI,
            accel: gI
          }],
          dtSec: null,
          sensorClock: "dualShock4" === II ? iI.getUint16(rI + 9, !0) : iI.getUint32(rI + 27, !0)
        }
      })(II, JI, iI, rI) : ((II, JI, iI) => {
        if (48 !== JI && 49 !== JI || iI.byteLength < 48) return null;
        const pI = [];
        for (let rI = 0; rI < 3; rI++) {
          const JI = PI(iI, 12 + 12 * rI, 244e-6),
            mI = PI(iI, 18 + 12 * rI, eI);
          if (DI(mI) && DI(JI)) return null;
          pI.push({
            gyro: XI(mI, II),
            accel: XI(JI, II)
          })
        }
        return {
          readings: pI,
          dtSec: .005,
          sensorClock: null
        }
      })(II, JI, iI),
      qI = 1,
      hI = [0, 1, 64, 64, 0, 1, 64, 64],
      ZI = (II, JI, iI) => new Uint8Array([15 & II, ...hI, JI, ...iI]),
      KI = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      yI = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  11750: (II, JI, iI) => {
    iI.d(JI, {
      e: () => oI,
      i: () => aI,
      m: () => KI,
      n: () => eI.l,
      q: () => tI,
      r: () => sI,
      u: () => yI,
      y: () => SI,
      B: () => eI.w,
      C: () => eI.D,
      E: () => OI,
      G: () => eI.I,
      K: () => bI
    });
    var pI = iI(66),
      rI = iI(12),
      mI = iI(19),
      EI = iI(2002),
      gI = iI(1680),
      wI = iI(11730),
      MI = iI(11755),
      uI = iI(11699),
      xI = iI(11694),
      kI = iI(11760),
      eI = iI(1928),
      PI = iI(11696),
      DI = iI(12192),
      LI = iI(6868),
      XI = iI(822);
    class HI {
      constructor(II) {
        this.deps = II, this.pads = new Map
      }
      observe(II, JI, iI) {
        if (!this.deps.touchOnly) return;
        const pI = this.pads.get(JI.id);
        "proven" !== pI && iI ? (this.pads.set(JI.id, "proven"), void 0 !== pI && this.deps.onReleased(JI, II, II.timestampMs - pI)) : void 0 === pI && (this.pads.set(JI.id, II.timestampMs), this.deps.onHeld(JI, II)), this.deps.setMayHide("proven" === this.pads.get(JI.id))
      }
    }
    const qI = II => II.values.flatMap(((II, JI) => II >= PI.H ? [String(JI)] : [])).join(",") || "none",
      hI = (II, JI, pI, rI, mI) => {
        const EI = (0, eI.e)(),
          gI = document.visibilityState,
          wI = document.hasFocus(),
          MI = "held" === II ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => iI(5944))), Promise.resolve().then((() => iI(1696))), Promise.resolve().then((() => iI(870)))]).then((iI => {
          let [{
            logControllerHudHoldToGtag: uI
          }, {
            logClientLineFromEveryPage: xI
          }, {
            siteUsed: kI
          }] = iI;
          uI(II, JI.family, null === mI ? void 0 : Math.round(mI / 1e3)), xI(MI, ZI(JI, pI, rI, mI, EI, gI, wI, kI))
        }), (() => {}))
      },
      ZI = (II, JI, iI, pI, rI, mI, EI, gI) => {
        var wI;
        const MI = {
          pad_id: II.id.slice(0, 120),
          pad_family: II.family,
          pad_mapping: null !== (wI = null === iI || void 0 === iI ? void 0 : iI.mapping) && void 0 !== wI ? wI : "unread",
          pad_axes: iI ? String(iI.axes.length) : "unread",
          pad_buttons: iI ? String(iI.buttons.length) : "unread",
          pressed: qI(JI),
          ms_since_touch: null === rI ? "none" : String(Math.round(JI.timestampMs - rI)),
          visibility: mI,
          focused: String(EI),
          site: gI
        };
        return null !== pI && (MI.held_ms = String(Math.round(pI))), MI
      };
    const KI = II => !II.repeat && !(0, DI.b)(II.key),
      yI = "PadHidesCursor";
    let cI = !1;
    const nI = II => {
        II !== cI && (cI = II, document.documentElement.classList.toggle(yI, II))
      },
      CI = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(II) {
          let JI = !1,
            iI = !1;
          II.values.forEach(((II, pI) => {
            const rI = II >= (this.buttonsDown[pI] ? PI.L : PI.H);
            rI && !this.buttonsDown[pI] && (JI = !0, iI = !0), this.buttonsDown[pI] = rI
          }));
          return [II.leftStick, II.rightStick].forEach(((II, pI) => {
            const rI = this.stickAnchors[pI];
            Math.hypot(II.x, II.y) < (rI ? PI.L : .3) ? this.stickAnchors[pI] = null : (!rI || Math.hypot(II.x - rI.x, II.y - rI.y) >= .3) && (this.stickAnchors[pI] = {
              x: II.x,
              y: II.y
            }, JI = !0, iI ||= !rI)
          })), JI && (this.lastActivityMs = II.timestampMs), this.onlyMovedOn = JI && !iI, JI
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(II) {
          return !(II - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((II => II)) || this.stickAnchors.some((II => null !== II)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((II => null !== II))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      FI = (NI = () => xI.e.getActiveGamepad(), new HI({
        touchOnly: "touchOnly" === (0, XI.b)(),
        setMayHide: eI.z,
        onHeld: (II, JI) => {
          hI("held", II, JI, NI(), null)
        },
        onReleased: (II, JI, iI) => {
          hI("released", II, JI, NI(), iI)
        }
      }));
    var NI;
    let AI = null,
      VI = !1;
    const bI = () => VI;
    let WI = null,
      GI = !1,
      jI = null;
    const oI = () => jI;
    let fI = !1;
    const sI = (II, JI) => {
        if (!CI.observe(II)) return !1;
        if (FI.observe(II, JI, CI.isStickOffRest()), fI && CI.wasOnlyMoveOn() && !(0, eI.l)()) return !1;
        fI = !1, VI = !1;
        const iI = !(0, eI.l)();
        return iI && (AI = II, jI = !cI && GI && WI ? {
          ...WI
        } : null), GI = !1, (0, eI.w)("gamepad"), nI(!0), (0, kI.r)((0, wI.k)()), iI
      },
      tI = II => !(0, eI.l)() || II === AI,
      SI = () => {
        CI.reset()
      },
      TI = () => {
        const II = rI.d.get("activeInputDevice"),
          JI = "gamepad" === II ? xI.e.getActivePad() : null;
        return {
          device: II,
          inGame: (0, gI.y)(),
          padMovesMouse: null !== JI && (0, uI.h)(JI.id)
        }
      },
      dI = II => {
        document.pointerLockElement ? WI = null : (WI ??= {
          x: 0,
          y: 0
        }, WI.x = II.clientX, WI.y = II.clientY)
      },
      aI = () => {
        const II = new LI.b,
          JI = JI => {
            II.reset(), fI = !1, (0, eI.w)(JI)
          },
          iI = II => {
            if (II.isTrusted) {
              if (II instanceof KeyboardEvent) {
                if ((0, eI.s)(II), !KI(II)) return;
                VI = !0
              }
              if (II instanceof PointerEvent && "touch" === II.pointerType) return WI = null, void JI("touch");
              II instanceof PointerEvent && (dI(II), GI = !0), ("pointerdown" !== II.type || (II => {
                let {
                  device: JI,
                  inGame: iI,
                  padMovesMouse: pI
                } = II;
                return !("gamepad" === JI && pI && iI)
              })(TI())) && JI("keyboardMouse")
            }
          },
          pI = II => {
            II.isTrusted && (WI = null, JI("touch"))
          },
          EI = II => {
            II.isTrusted && "touch" !== II.pointerType && !II.relatedTarget && (WI = null)
          },
          gI = iI => {
            if (!iI.isTrusted || "touch" === iI.pointerType) return;
            dI(iI);
            const pI = iI.movementX || 0,
              mI = iI.movementY || 0;
            if (0 === pI && 0 === mI) return;
            if (GI = !0, nI(!1), "keyboardMouse" === rI.d.get("activeInputDevice")) return;
            const EI = CI.isHolding(iI.timeStamp),
              gI = TI(),
              wI = (II => {
                let {
                  device: JI,
                  inGame: iI,
                  padMovesMouse: pI,
                  padHolding: rI
                } = II;
                return ("gamepad" !== JI || !pI) && "keyboardMouse" !== JI && (iI || !rI)
              })({
                ...gI,
                inGame: gI.inGame && (0, MI.h)(),
                padHolding: EI
              });
            wI && II.add(pI, mI, iI.timeStamp) && (JI("keyboardMouse"), fI = CI.isStickOffRest())
          },
          wI = II => {
            nI("gamepad" === II)
          },
          uI = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", iI, uI), window.addEventListener("pointerdown", iI, uI), window.addEventListener("wheel", iI, uI), window.addEventListener("touchstart", pI, uI), window.addEventListener("pointermove", gI, uI), window.addEventListener("pointerout", EI, uI);
        const xI = mI.p.subscribe("appManagerUpdated|activeInputDevice", wI);
        return wI(rI.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", iI, uI), window.removeEventListener("pointerdown", iI, uI), window.removeEventListener("wheel", iI, uI), window.removeEventListener("touchstart", pI, uI), window.removeEventListener("pointermove", gI, uI), window.removeEventListener("pointerout", EI, uI), WI = null, mI.p.unsubscribe(xI), nI(!1)
        }
      },
      OI = () => {
        const [II, JI] = (0, pI.useState)(wI.k);
        return (0, EI.d)(wI.d, (() => {
          JI((0, wI.k)())
        })), (0, EI.d)(xI.d, (() => {
          JI((0, wI.k)())
        })), II
      }
  },
  11732: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      c: () => rI
    });
    const pI = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      rI = II => pI.includes(II)
  },
  11755: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI,
      h: () => uI,
      k: () => wI,
      o: () => gI
    });
    var pI = iI(12),
      rI = iI(2228),
      mI = iI(2424);
    const EI = new Map,
      gI = (II, JI) => (EI.has(II) && console.warn(`Gameplay blocker "${II}" registered twice; the newer one replaces it.`), EI.set(II, JI), () => {
        EI.get(II) === JI && EI.delete(II)
      }),
      wI = () => (0, mI.g)(document.activeElement),
      MI = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [JI, iI] of EI)
          if (!II.includes(JI) && iI()) return JI;
        return null
      },
      uI = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === pI.d.get("gameState") && (!(0, rI.v)() && (!wI() && null === MI(II)))
      }
  },
  12451: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI
    });
    var pI = iI(12),
      rI = iI(3044),
      mI = iI(1857),
      EI = iI(1928),
      gI = iI(6744);
    const wI = async () => {
      if ((0, EI.l)()) {
        if (!0 !== await mI.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== pI.d.get("gameState")) return
      }
      const II = await (0, gI.c)();
      "stay" !== II && "inGame" === pI.d.get("gameState") && ("save" === II && (0, gI.i)(), (0, rI.e)())
    }
  },
  11696: (II, JI, iI) => {
    iI.d(JI, {
      A: () => hI,
      C: () => XI,
      D: () => LI,
      G: () => MI,
      H: () => kI,
      L: () => eI,
      M: () => rI,
      Q: () => pI,
      T: () => KI,
      W: () => FI,
      Z: () => VI,
      bb: () => ZI,
      c: () => bI,
      e: () => NI,
      f: () => uI,
      h: () => wI,
      k: () => gI,
      o: () => cI,
      p: () => HI,
      q: () => yI,
      r: () => mI,
      t: () => xI,
      x: () => qI,
      y: () => AI
    });
    const pI = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      rI = pI.length,
      mI = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(rI).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: II
        }
      },
      EI = Object.fromEntries(pI.map(((II, JI) => [II, JI]))),
      gI = II => EI[II],
      wI = function(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const pI = Math.hypot(II.x, II.y);
        if (pI <= JI) return {
          x: 0,
          y: 0
        };
        const rI = Math.min(1, (pI - JI) / Math.max(1e-4, iI - JI));
        return {
          x: II.x / pI * rI,
          y: II.y / pI * rI
        }
      },
      MI = ["exponential", "linear", "boost"],
      uI = (II, JI) => {
        const iI = Math.hypot(II.x, II.y);
        if (0 === iI) return {
          x: 0,
          y: 0
        };
        const pI = ((II, JI) => {
          const iI = Math.max(0, Math.min(1, II));
          return "linear" === JI ? iI : iI * iI
        })(iI, JI);
        return {
          x: II.x / iI * pI,
          y: II.y / iI * pI
        }
      },
      xI = .5,
      kI = .3,
      eI = .2,
      PI = gI("LT"),
      DI = gI("RT"),
      LI = II => II === PI || II === DI,
      XI = (II, JI) => {
        const iI = gI(JI);
        return LI(iI) ? II[iI] > .35 : II[iI] >= xI
      },
      HI = (II, JI) => II.map(((II, iI) => LI(iI) ? JI[iI] ? II > .35 : II >= .55 : II >= xI)),
      qI = ["Up", "Down", "Left", "Right"],
      hI = II => qI.includes(II),
      ZI = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(II.x, II.y) < JI ? null : Math.abs(II.x) > Math.abs(II.y) ? II.x > 0 ? "Right" : "Left" : II.y > 0 ? "Down" : "Up"
      },
      KI = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      yI = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      cI = ["default", "slow", "off"],
      nI = 800,
      CI = 250,
      FI = (II, JI) => "off" === JI ? null : "slow" === JI ? {
        initialDelayMs: Math.max(II.initialDelayMs, nI),
        intervalMs: Math.max(II.intervalMs, CI)
      } : II;
    class NI {
      constructor(II) {
        this.readTiming = II, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(II, JI) {
        return II ? this.held ? !!(this.timing && JI >= this.nextFireMs) && (this.nextFireMs = JI + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = JI + (null !== (iI = null === (pI = this.timing) || void 0 === pI ? void 0 : pI.initialDelayMs) && void 0 !== iI ? iI : 0), !0) : (this.held = !1, !1);
        var iI, pI
      }
      reset() {
        this.held = !1
      }
    }
    const AI = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      VI = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class bI {
      constructor(II) {
        this.timer = II, this.direction = null
      }
      update(II, JI) {
        return II !== this.direction && (this.timer.reset(), this.direction = II), this.timer.update(null !== II, JI) ? II : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12247: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      g: () => mI
    });
    let pI = -1 / 0;
    const rI = () => {
        pI = performance.now()
      },
      mI = II => performance.now() - pI < II
  },
  12199: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      h: () => mI
    });
    var pI = iI(11730),
      rI = iI(11696);
    const mI = II => (0, rI.W)(II, (0, pI.i)().buttonRepeat),
      EI = II => new rI.e((() => mI(II)))
  },
  11739: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      f: () => mI,
      g: () => gI
    });
    var pI = iI(19),
      rI = iI(11730);
    const mI = (II, JI) => "OpenShop" === II ? "shop" === JI : "OpenLobbyLeaderboard" !== II || "leaderboard" === JI;
    let EI = !1;
    const gI = II => {
        II !== EI && (EI = II, pI.p.Mx(rI.d, (0, rI.i)()))
      },
      wI = () => ((II, JI) => "shop" === II && JI ? "shop" : "leaderboard")((0, rI.i)().leaderboardButton, EI)
  },
  11734: (II, JI, iI) => {
    iI.d(JI, {
      C: () => ZI,
      D: () => kI,
      F: () => eI,
      I: () => xI,
      L: () => hI,
      N: () => MI,
      O: () => XI,
      P: () => CI,
      T: () => qI,
      W: () => DI,
      X: () => LI,
      Y: () => PI,
      _: () => HI,
      b: () => GI,
      cb: () => VI,
      d: () => oI,
      g: () => FI,
      gb: () => mI,
      hb: () => KI,
      ib: () => jI,
      k: () => EI,
      kb: () => cI,
      m: () => nI,
      q: () => yI,
      t: () => bI,
      u: () => WI,
      v: () => uI,
      w: () => wI,
      z: () => gI
    });
    var pI = iI(11723),
      rI = iI(11696);
    const mI = {
        min: 25,
        max: 500,
        step: 5
      },
      EI = {
        min: 25,
        max: 100,
        step: 5
      },
      gI = {
        min: 0,
        max: .4,
        step: .01
      },
      wI = {
        min: 25,
        max: 300,
        step: 5
      },
      MI = {
        min: .5,
        max: 6,
        step: .1
      },
      uI = (II, JI) => {
        if (!Number.isFinite(II)) return JI.min;
        const iI = JI.min + Math.round((II - JI.min) / JI.step) * JI.step,
          pI = Math.min(JI.max, Math.max(JI.min, iI));
        return Math.round(1e3 * pI) / 1e3
      },
      xI = II => `${Math.round(II)}%`,
      kI = II => xI(100 * II),
      eI = II => `${II.toFixed(1)}\xd7`,
      PI = [{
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
      DI = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      LI = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      XI = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      HI = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      qI = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      hI = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      ZI = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      KI = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      yI = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      cI = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      nI = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      CI = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      FI = {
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
      NI = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      AI = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      VI = pI.i.map((II => {
        let {
          group: JI,
          actions: iI
        } = II;
        const pI = iI.map((II => ({
          kind: "action",
          action: II
        })));
        return {
          titleKey: NI[JI],
          rows: "gameplay" === JI ? [...AI, ...pI] : pI
        }
      })),
      bI = rI.Q.filter((II => "Home" !== II)),
      WI = 1e4;
    class GI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = II, this.openButton = JI, this.accepts = iI, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(II, JI) {
        var iI;
        this.updateIgnored(II, JI);
        const pI = JI - (null !== (iI = this.startMs) && void 0 !== iI ? iI : JI) >= 250;
        for (const rI of bI)
          if (rI !== this.cancelButton && pI && !this.ignoredUntilMs.has(rI) && II.wasPressed(rI) && this.accepts(rI)) return {
            kind: "bind",
            button: rI
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (II.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = JI
        }
        return null === this.cancelDownAtMs ? null : II.isHeld(this.cancelButton) && JI - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : II.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(II) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (II - this.cancelDownAtMs) / 700)
      }
      updateIgnored(II, JI) {
        if (null === this.startMs) {
          this.startMs = JI;
          for (const JI of bI) II.isDown(JI) && this.ignoredUntilMs.set(JI, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, JI + 250)
        }
        for (const [iI, pI] of this.ignoredUntilMs) {
          const rI = II.isDown(iI);
          pI === 1 / 0 ? rI || iI !== this.openButton ? rI || this.ignoredUntilMs.delete(iI) : this.ignoredUntilMs.set(iI, JI + 250) : JI >= pI ? this.ignoredUntilMs.delete(iI) : rI && this.ignoredUntilMs.set(iI, 1 / 0)
        }
      }
    }
    const jI = 6e3;
    class oI {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(II, JI) {
        let {
          pressed: iI,
          held: pI
        } = II;
        if (iI) {
          const II = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== II && JI - II < 1500 ? [...this.pressesAtMs, JI] : [JI], this.pressesAtMs.length >= 3) return 1
        }
        return pI ? (this.downAtMs ??= JI, Math.min(1, (JI - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12277: (II, JI, iI) => {
    iI.d(JI, {
      d: () => eI,
      f: () => kI,
      g: () => rI.g,
      h: () => rI.h,
      k: () => rI.j,
      n: () => rI.m
    });
    var pI = iI(3227),
      rI = iI(1653);
    const mI = II => {
        const JI = [];
        let iI = II;
        for (; iI && iI !== document.body;) {
          const II = getComputedStyle(iI).zIndex;
          "auto" !== II && JI.push(Number(II) || 0), iI = iI.parentElement
        }
        return JI.reverse()
      },
      EI = (II, JI) => {
        const iI = ((II, JI) => {
          const iI = Math.max(II.length, JI.length);
          for (let mI = 0; mI < iI; mI++) {
            var pI, rI;
            const iI = (null !== (pI = II[mI]) && void 0 !== pI ? pI : 0) - (null !== (rI = JI[mI]) && void 0 !== rI ? rI : 0);
            if (0 !== iI) return iI
          }
          return 0
        })(mI(II), mI(JI));
        if (0 !== iI) return iI > 0;
        if (II.contains(JI)) return !1;
        if (JI.contains(II)) return !0;
        const pI = II.compareDocumentPosition(JI);
        return !!(pI & Node.DOCUMENT_POSITION_PRECEDING) || !(pI & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      gI = (II, JI) => {
        var iI;
        return null !== (iI = EI(II.root, JI.root)) && void 0 !== iI ? iI : II.order > JI.order
      },
      wI = (II, JI) => JI.some((JI => !JI.contains(II) && !II.contains(JI) && !0 === EI(JI, II)));
    let MI = null,
      uI = null,
      xI = -1;
    const kI = () => {
        var II;
        const JI = null === (II = document.timeline) || void 0 === II ? void 0 : II.currentTime,
          iI = "number" === typeof JI ? JI : null;
        if (null !== iI && iI === uI && xI === (0, rI.d)()) return MI;
        let mI = null;
        const EI = [],
          kI = [...document.querySelectorAll("[data-pad-covers]")].filter(pI.q);
        for (const MI of (0, rI.e)()) {
          const II = MI.getRoot(),
            JI = !!II && (0, pI.q)(II) && !wI(II, kI);
          if (MI.shown && !JI && EI.push(MI), MI.shown = JI, !II || !JI) continue;
          const iI = {
            layer: MI,
            root: II,
            order: MI.order
          };
          mI && !gI(iI, mI) || (mI = iI)
        }
        MI = mI, uI = iI, xI = (0, rI.d)();
        for (const pI of EI)(0, rI.f)(pI);
        return MI
      },
      eI = () => {
        const II = kI();
        return !(null === II || void 0 === II || !II.layer.close) && (II.layer.close(), uI = null, !0)
      }
  },
  12418: (II, JI, iI) => {
    function pI(II, JI) {
      return 0 === II.length ? 0 : II[Math.min(II.length - 1, Math.floor(JI * II.length))]
    }

    function rI(II) {
      return II.toFixed(1)
    }
    iI.d(JI, {
      c: () => rI,
      f: () => pI
    })
  },
  12294: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      f: () => rI
    });
    var pI = iI(19);
    const rI = "localBlockBroken";

    function mI() {
      return {
        onPlayerChangeBlock(II, JI, iI, mI, EI, gI) {
          "Air" === gI && pI.p.Mx(rI)
        }
      }
    }
  },
  12275: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(1614);

    function rI(II, JI) {
      var iI, rI;
      try {
        const iI = (0, pI.c)();
        if ("function" === typeof iI) {
          const pI = new iI(II, JI);
          if (pI.type === II) return pI
        }
      } catch {}
      const mI = document.createEvent("Event");
      return mI.initEvent(II, null !== (iI = null === JI || void 0 === JI ? void 0 : JI.bubbles) && void 0 !== iI && iI, null !== (rI = null === JI || void 0 === JI ? void 0 : JI.cancelable) && void 0 !== rI && rI), mI
    }
  },
  11769: (II, JI, iI) => {
    II.exports = iI.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  11771: (II, JI, iI) => {
    II.exports = iI.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  11773: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11777: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11786: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  11788: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11796: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  11805: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11808: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11817: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  11822: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  11824: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11828: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  11830: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11834: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11839: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11847: (II, JI, iI) => {
    II.exports = iI.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  11853: (II, JI, iI) => {
    II.exports = iI.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  11856: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  11860: (II, JI, iI) => {
    II.exports = iI.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  11868: (II, JI, iI) => {
    II.exports = iI.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  11877: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  11882: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11891: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  11895: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  11902: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  11907: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  11911: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11918: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11926: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11933: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11937: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11940: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11945: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11949: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11955: (II, JI, iI) => {
    II.exports = iI.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11960: (II, JI, iI) => {
    II.exports = iI.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11964: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11967: (II, JI, iI) => {
    II.exports = iI.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11975: (II, JI, iI) => {
    II.exports = iI.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11982: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11988: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11992: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11998: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12004: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12013: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12019: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12027: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12032: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12041: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12045: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12047: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12049: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12054: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12057: (II, JI, iI) => {
    II.exports = iI.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12060: (II, JI, iI) => {
    II.exports = iI.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12068: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12075: (II, JI, iI) => {
    II.exports = iI.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12082: (II, JI, iI) => {
    II.exports = iI.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12085: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12093: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12102: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12107: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12113: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12120: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12122: (II, JI, iI) => {
    II.exports = iI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12125: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12133: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12140: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12148: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12152: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12158: (II, JI, iI) => {
    II.exports = iI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12164: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12170: (II, JI, iI) => {
    II.exports = iI.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12177: (II, JI, iI) => {
    II.exports = iI.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12186: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);