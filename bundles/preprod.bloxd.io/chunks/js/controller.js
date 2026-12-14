export const id = 38;
export const ids = [38];
export const modules = {
  10937: (TT, wT, NT) => {
    var dT = {
      "./nintendo/A.svg": 10939,
      "./nintendo/B.svg": 10943,
      "./nintendo/Down.svg": 10947,
      "./nintendo/Home.svg": 10952,
      "./nintendo/LB.svg": 10955,
      "./nintendo/LS.svg": 10959,
      "./nintendo/LT.svg": 10961,
      "./nintendo/Left.svg": 10965,
      "./nintendo/LeftStick.svg": 10967,
      "./nintendo/Menu.svg": 10975,
      "./nintendo/RB.svg": 10981,
      "./nintendo/RS.svg": 10990,
      "./nintendo/RT.svg": 10994,
      "./nintendo/Right.svg": 10998,
      "./nintendo/RightStick.svg": 11001,
      "./nintendo/Up.svg": 11007,
      "./nintendo/View.svg": 11010,
      "./nintendo/X.svg": 11014,
      "./nintendo/Y.svg": 11020,
      "./playstation/A.svg": 11024,
      "./playstation/B.svg": 11030,
      "./playstation/Down.svg": 11034,
      "./playstation/Home.svg": 11037,
      "./playstation/LB.svg": 11040,
      "./playstation/LS.svg": 11047,
      "./playstation/LT.svg": 11051,
      "./playstation/Left.svg": 11056,
      "./playstation/LeftStick.svg": 11064,
      "./playstation/Menu.svg": 11067,
      "./playstation/RB.svg": 11073,
      "./playstation/RS.svg": 11078,
      "./playstation/RT.svg": 11080,
      "./playstation/Right.svg": 11088,
      "./playstation/RightStick.svg": 11097,
      "./playstation/Up.svg": 11100,
      "./playstation/View.svg": 11108,
      "./playstation/X.svg": 11110,
      "./playstation/Y.svg": 11118,
      "./steamdeck/A.svg": 11126,
      "./steamdeck/B.svg": 11133,
      "./steamdeck/Down.svg": 11137,
      "./steamdeck/Home.svg": 11144,
      "./steamdeck/LB.svg": 11153,
      "./steamdeck/LS.svg": 11160,
      "./steamdeck/LT.svg": 11167,
      "./steamdeck/Left.svg": 11176,
      "./steamdeck/LeftStick.svg": 11180,
      "./steamdeck/Menu.svg": 11184,
      "./steamdeck/RB.svg": 11191,
      "./steamdeck/RS.svg": 11198,
      "./steamdeck/RT.svg": 11203,
      "./steamdeck/Right.svg": 11205,
      "./steamdeck/RightStick.svg": 11209,
      "./steamdeck/Up.svg": 11215,
      "./steamdeck/View.svg": 11222,
      "./steamdeck/X.svg": 11225,
      "./steamdeck/Y.svg": 11229,
      "./xbox/A.svg": 11232,
      "./xbox/B.svg": 11238,
      "./xbox/Down.svg": 11241,
      "./xbox/Home.svg": 11244,
      "./xbox/LB.svg": 11246,
      "./xbox/LS.svg": 11255,
      "./xbox/LT.svg": 11264,
      "./xbox/Left.svg": 11270,
      "./xbox/LeftStick.svg": 11276,
      "./xbox/Menu.svg": 11278,
      "./xbox/RB.svg": 11280,
      "./xbox/RS.svg": 11283,
      "./xbox/RT.svg": 11291,
      "./xbox/Right.svg": 11299,
      "./xbox/RightStick.svg": 11303,
      "./xbox/Up.svg": 11305,
      "./xbox/View.svg": 11308,
      "./xbox/X.svg": 11311,
      "./xbox/Y.svg": 11313
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 10937
  },
  11405: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      f: () => rT,
      j: () => xT,
      l: () => GT
    });
    var dT = NT(2517);

    function yT() {
      var TT, wT;
      return null !== (TT = null === (wT = dT.b.get("_spectatorHud")) || void 0 === wT ? void 0 : wT.watchingId) && void 0 !== TT ? TT : null
    }

    function rT() {
      return null !== yT()
    }

    function xT(TT) {
      return function() {
        rT() || TT(...arguments)
      }
    }

    function YT(TT, wT) {
      if (null === TT || void 0 === TT) return !1;
      const NT = yT();
      return null === NT ? wT(TT) : `${TT}` === `${NT}`
    }

    function GT(TT) {
      let wT = yT();
      return dT.b.subscribe("_spectatorHud", (() => {
        const NT = yT();
        NT !== wT && (wT = NT, TT(NT))
      }))
    }
  },
  10875: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => yT,
      h: () => rT,
      l: () => mT,
      p: () => hT,
      t: () => oT,
      u: () => YT,
      w: () => dT,
      x: () => WT,
      z: () => BT
    });
    const dT = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      yT = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: dT
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      rT = {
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
      xT = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      YT = TT => {
        var wT;
        return null !== (wT = xT.find((wT => wT.includes(TT)))) && void 0 !== wT ? wT : [TT]
      },
      GT = Object.fromEntries(yT.flatMap((TT => {
        let {
          group: wT,
          actions: NT
        } = TT;
        return NT.map((TT => [TT, wT]))
      }))),
      oT = TT => GT[TT],
      VT = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      hT = TT => {
        var wT;
        return [oT(TT), ...null !== (wT = VT[TT]) && void 0 !== wT ? wT : []]
      },
      mT = new Set(["menu", "inventory", "keyboard"]),
      WT = {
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
      BT = new Set(["forward", "backward", "left", "right"])
  },
  10866: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => bT,
      D: () => MT,
      H: () => LT,
      J: () => XT,
      K: () => DT,
      M: () => lT,
      Q: () => VT,
      U: () => UT,
      Y: () => eT,
      e: () => AT,
      i: () => uT,
      m: () => mT,
      q: () => WT,
      u: () => ET,
      x: () => gT
    });
    var dT = NT(10875),
      yT = NT(10882),
      rT = NT(10837),
      xT = NT(10902);
    const YT = TT => {
        var wT, NT;
        return null !== (wT = null === (NT = dT.b.find((wT => {
          let [NT] = wT;
          return NT === TT
        }))) || void 0 === NT ? void 0 : NT[1]) && void 0 !== wT ? wT : TT
      },
      GT = (TT, wT) => {
        var NT;
        const yT = YT(wT);
        return null !== (NT = TT[yT]) && void 0 !== NT ? NT : dT.h[yT]
      },
      oT = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((TT => {
        let [wT, NT] = TT;
        return [
          [wT, NT],
          [NT, wT]
        ]
      }))),
      VT = (TT, wT) => null !== TT && void 0 !== TT ? TT : "nintendo" === wT,
      hT = TT => VT((0, yT.g)().swapConfirmBack, (0, yT.k)()) && oT.get(TT) || TT,
      mT = TT => GT((0, yT.g)().bindings, hT(TT)),
      WT = TT => dT.h[YT(hT(TT))],
      BT = Object.keys(dT.h),
      FT = TT => "gameplay" === (0, dT.t)(TT) ? ["gameplay"] : (0, dT.p)(TT),
      RT = (TT, wT) => {
        const NT = FT(wT);
        return FT(TT).some((TT => NT.includes(TT)))
      },
      ST = (TT, wT, NT) => {
        const yT = GT(TT, wT),
          xT = new Set((0, dT.u)(wT)),
          oT = [...xT];
        for (let dT = oT.pop(); dT; dT = oT.pop())
          for (const wT of BT) {
            const rT = GT(TT, wT);
            xT.has(wT) || rT !== NT && rT !== yT || !RT(dT, wT) || (xT.add(wT), oT.push(wT))
          }
        const VT = {
          ...TT
        };
        for (const hT of xT) {
          const wT = GT(TT, hT) === yT ? NT : yT,
            xT = (0, dT.p)(hT).some((TT => dT.l.has(TT)));
          if ((0, rT.L)(wT) && xT) return null;
          VT[YT(hT)] = wT
        }
        for (const rT of Object.keys(VT)) VT[rT] === dT.h[rT] && delete VT[rT];
        return VT
      },
      AT = (TT, wT) => null !== ST((0, yT.g)().bindings, hT(TT), wT),
      DT = (TT, wT) => {
        if (mT(TT) === wT) return !0;
        const NT = ST((0, yT.g)().bindings, hT(TT), wT);
        return !!NT && ((0, yT.o)({
          bindings: NT
        }), !0)
      },
      MT = (TT, wT) => {
        const NT = (0, dT.u)(wT);
        return BT.filter((wT => YT(wT) === wT && !NT.includes(wT) && GT(TT, hT(wT)) !== mT(wT)))
      },
      uT = ["southpaw", "triggersSwapped"],
      fT = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      kT = TT => Object.keys(fT[TT]),
      XT = (TT, wT) => "southpaw" === TT ? wT.swapSticks : kT(TT).every((NT => GT(wT.bindings, NT) === fT[TT][NT])),
      UT = (TT, wT) => {
        const NT = (0, yT.g)();
        let rT = NT.bindings;
        for (const yT of kT(TT)) {
          const NT = wT ? fT[TT][yT] : dT.h[yT];
          if (rT = ST(rT, yT, NT), !rT) return !1
        }
        return (0, yT.o)({
          swapSticks: "southpaw" === TT ? wT : NT.swapSticks,
          bindings: rT
        }), !0
      },
      lT = () => {
        (0, yT.o)({
          swapSticks: !1,
          bindings: {}
        })
      },
      bT = () => (0, yT.g)().swapSticks ? "RightStick" : "LeftStick",
      gT = () => (0, yT.g)().swapSticks ? "LeftStick" : "RightStick",
      eT = TT => (0, yT.g)().swapSticks && (0, rT.L)(TT),
      LT = TT => eT(TT) ? bT() : gT(),
      ET = TT => {
        if (dT.z.has(TT)) return bT();
        const wT = dT.x[TT];
        return wT && ("leaderboard" !== wT || (0, xT.d)(TT, (0, xT.c)())) ? mT(wT) : null
      }
  },
  10826: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      ControllerCategory: () => BY,
      ControllerGlyph: () => Ry,
      ControllerRoot: () => Wx,
      PadLobbyShortcuts: () => Lx,
      PadSneakChip: () => Mx,
      PadTooltip: () => fx,
      attachPressToContinue: () => zx,
      getBoundButton: () => VT.m,
      getControllerSettings: () => mT.g,
      getGlyphForNoaAction: () => VT.u,
      getInventoryCursorState: () => RY,
      getMenuShortcutButton: () => JN,
      getPadGlyphIconName: () => Sx,
      getPadGlyphIconUrl: () => Ax,
      getPadRepeatTiming: () => FT.e,
      handOverPadFocus: () => AY,
      hasActivePad: () => FY,
      isPadSteppingSlots: () => SY
    });
    const dT = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var yT = NT(1414),
      rT = NT(1793),
      xT = NT(10830),
      YT = NT(93),
      GT = NT(26),
      oT = NT(32),
      VT = NT(10866),
      hT = NT(10906),
      mT = NT(10882),
      WT = NT(10913),
      BT = NT(10837),
      FT = NT(11326),
      RT = NT(11328),
      ST = NT(2117);
    const AT = (TT, wT, NT) => Math.max(wT, Math.min(NT, TT)),
      DT = TT => Math.min(TT.width, TT.height) / 720,
      MT = TT => Math.max(.15, TT);
    class uT {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(TT, wT) {
        const NT = Math.hypot(TT.x, TT.y) >= (TT => Math.max(.3, TT))(wT);
        return this.locked ? (this.locked = NT, !1) : NT
      }
    }
    const fT = (TT, wT) => {
        const NT = AT(wT.dtMs, 0, 100),
          dT = NT / 1e3,
          yT = DT(wT.viewport) * (wT.cursorSpeedPercent / 100),
          rT = (0, BT.h)(wT.stick, MT(wT.moveDeadzone)),
          xT = Math.hypot(rT.x, rT.y),
          YT = ((TT, wT, NT) => {
            if (wT < .3) return 0;
            const dT = NT / 350;
            return wT >= .85 ? Math.min(1, TT + dT) : Math.max(0, TT - dT)
          })(TT.speedRamp, xT, NT);
        let GT = TT.x,
          oT = TT.y;
        if (xT > 0) {
          const TT = .45 + .55 * YT,
            NT = wT.context.overInteractive ? .45 : 1,
            VT = 1400 * (TT => {
              const wT = AT(TT, 0, 1);
              return .3 * wT + .7 * wT * wT
            })(xT) * yT * TT * NT;
          GT += rT.x / xT * VT * dT, oT += rT.y / xT * VT * dT
        }
        const VT = Math.hypot(wT.dpad.x, wT.dpad.y);
        if (VT > 0) {
          const TT = 500 * yT;
          GT += wT.dpad.x / VT * TT * dT, oT += wT.dpad.y / VT * TT * dT
        }
        const hT = wT.context.magnetTarget;
        if (hT && xT < .3 && 0 === VT) {
          const TT = ((TT, wT, NT, dT, yT) => {
            const rT = wT.x - TT.x,
              xT = wT.y - TT.y,
              YT = Math.hypot(rT, xT);
            if (0 === YT) return {
              x: 0,
              y: 0
            };
            const GT = Math.min(YT, yT * (1 - dT / .3));
            let oT = rT / YT * GT,
              VT = xT / YT * GT;
            if (dT > 0) {
              const TT = NT.x / dT,
                wT = NT.y / dT,
                yT = oT * TT + VT * wT;
              yT < 0 && (oT -= yT * TT, VT -= yT * wT)
            }
            return {
              x: oT,
              y: VT
            }
          })({
            x: GT,
            y: oT
          }, hT, rT, xT, 120 * DT(wT.viewport) * dT);
          GT += TT.x, oT += TT.y
        }
        return {
          x: AT(GT, 0, Math.max(0, wT.viewport.width - 1)),
          y: AT(oT, 0, Math.max(0, wT.viewport.height - 1)),
          speedRamp: YT
        }
      },
      kT = TT => {
        const wT = (0, BT.h)(TT, .2);
        return 0 !== wT.x || 0 !== wT.y
      },
      XT = (TT, wT) => {
        const NT = (0, BT.h)(TT, .2),
          dT = Math.hypot(NT.x, NT.y);
        if (0 === dT) return {
          x: 0,
          y: 0
        };
        const yT = dT * dT * 1600,
          rT = AT(wT, 0, 100) / 1e3;
        return {
          x: NT.x / dT * yT * rT,
          y: NT.y / dT * yT * rT
        }
      },
      UT = (TT, wT) => "y" === wT ? TT.scrollHeight > TT.clientHeight + 1 : TT.scrollWidth > TT.clientWidth + 1,
      lT = (TT, wT) => {
        if (!UT(TT, wT)) return !1;
        const NT = getComputedStyle(TT),
          dT = "y" === wT ? NT.overflowY : NT.overflowX;
        return "auto" === dT || "scroll" === dT
      },
      bT = (TT, wT, NT) => {
        for (let rT = TT instanceof HTMLElement ? TT : null !== (dT = null === TT || void 0 === TT ? void 0 : TT.parentElement) && void 0 !== dT ? dT : null; rT; rT = rT.parentElement) {
          var dT;
          if (lT(rT, wT)) return rT;
          if (rT === NT) return null
        }
        if (NT) return null;
        const yT = document.scrollingElement;
        return yT instanceof HTMLElement && UT(yT, wT) ? yT : null
      },
      gT = new WeakMap,
      eT = (TT, wT) => {
        const NT = performance.now(),
          dT = gT.get(TT);
        if (dT && dT.axis === wT && NT - dT.atMs < 500 && (!dT.container || dT.container.isConnected)) return dT.container;
        const yT = LT(TT, wT);
        return gT.set(TT, {
          axis: wT,
          atMs: NT,
          container: yT
        }), yT
      },
      LT = (TT, wT) => {
        let NT = lT(TT, wT) ? TT : null,
          dT = NT ? NT.clientWidth * NT.clientHeight : 0;
        for (const yT of TT.querySelectorAll("*")) {
          const TT = yT.clientWidth * yT.clientHeight;
          TT > dT && lT(yT, wT) && (NT = yT, dT = TT)
        }
        return NT
      },
      ET = (TT, wT, NT) => "y" === wT ? NT < 0 ? TT.scrollTop > 0 : TT.scrollTop + TT.clientHeight < TT.scrollHeight - 1 : NT < 0 ? TT.scrollLeft > 0 : TT.scrollLeft + TT.clientWidth < TT.scrollWidth - 1,
      iT = (TT, wT, NT) => {
        "y" === wT ? TT.scrollBy({
          top: NT,
          behavior: "instant"
        }) : TT.scrollBy({
          left: NT,
          behavior: "instant"
        })
      },
      cT = TT => {
        if (!TT || TT === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const wT = TT.getBoundingClientRect(),
          NT = Math.max(0, wT.left),
          dT = Math.max(0, wT.top);
        return new DOMRect(NT, dT, Math.min(window.innerWidth, wT.right) - NT, Math.min(window.innerHeight, wT.bottom) - dT)
      },
      KT = (TT, wT) => TT.left < wT.right && wT.left < TT.right && TT.top < wT.bottom && wT.top < TT.bottom;
    var jT = NT(78),
      PT = NT(1318),
      qT = NT.n(PT),
      zT = NT(1513);
    let sT = 0,
      aT = !1;
    class pT {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(TT) {
        this.element = TT, this.shownKey = "", this.gap = null
      }
      show(TT) {
        const wT = this.element;
        if (!wT) return;
        const NT = TT ? this.keepOnScreen(wT, TT) : null,
          dT = NT ? `${NT.left},${NT.top},${NT.width},${NT.height}` : "";
        if (dT === this.shownKey) return;
        const yT = "" === this.shownKey;
        this.shownKey = dT, wT.classList.toggle("Visible", null !== NT), NT && (wT.classList.toggle("Snap", yT), wT.style.width = `${NT.width}px`, wT.style.height = `${NT.height}px`, wT.style.transform = `translate(${NT.left}px, ${NT.top}px)`, yT && (wT.offsetWidth, wT.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(TT, wT) {
        var NT;
        const dT = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!aT){aT=!0;const TT=document.createElement("div");TT.setAttribute("aria-hidden","true"),TT.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(TT),new ResizeObserver((()=>{sT++})).observe(TT)}return String(sT)})()}`;
        (null === (NT = this.gap) || void 0 === NT ? void 0 : NT.key) !== dT && (this.gap = {
          px: parseFloat(getComputedStyle(TT).paddingLeft) || 0,
          key: dT
        });
        const yT = this.gap.px + 2,
          rT = Math.max(wT.left, yT),
          xT = Math.max(wT.top, yT),
          YT = Math.min(wT.left + wT.width, window.innerWidth - yT),
          GT = Math.min(wT.top + wT.height, window.innerHeight - yT);
        return YT <= rT || GT <= xT ? wT : {
          left: rT,
          top: xT,
          width: YT - rT,
          height: GT - xT
        }
      }
    }
    const nT = TT => {
      let {
        placer: wT,
        className: NT
      } = TT;
      const dT = (0, jT.useCallback)((TT => {
        wT.setElement(TT)
      }), [wT]);
      return (0, zT.jsx)("div", {
        ref: dT,
        className: qT()("PadReticle", NT),
        "aria-hidden": !0
      })
    };
    var vT = NT(11335);
    const JT = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const OT = new class {
      constructor() {
        this.state = JT, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(TT) {
        if (wT = this.state, NT = TT, (wT.visible || NT.visible) && (wT.visible !== NT.visible || wT.x !== NT.x || wT.y !== NT.y || wT.pressed !== NT.pressed)) {
          var wT, NT;
          this.state = TT;
          for (const wT of this.listeners) wT(TT)
        }
      }
      hide() {
        this.set(JT)
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    };
    var CT = NT(11340);
    const ZT = (TT, wT) => {
        let {
          kind: NT,
          holding: dT,
          hasPress: yT,
          hasBack: rT,
          slotHasItem: xT
        } = wT;
        switch (TT) {
          case "primary":
            return "slot" === NT ? "slotPrimary" : "recipe" === NT || "button" === NT ? yT ? "pressPrimary" : "click" : "textField" === NT ? "openKeyboard" : null;
          case "secondary":
            return "slot" === NT ? "slotSecondary" : "button" !== NT && "recipe" !== NT || !yT ? null : "pressSecondary";
          case "quickMove":
            return "slot" === NT && xT ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === NT && xT && !dT ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return dT ? "cancel" : rT ? "pressBack" : "close"
        }
      },
      IT = TT => {
        const wT = [];
        if (TT.hotbarPicking) return wT.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), wT.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), wT;
        if (TT.holding) "slot" === TT.kind ? (wT.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), wT.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === TT.kind && wT.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), wT.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), wT.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), TT.openButtonCloses && wT.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var NT;
          "slot" === TT.kind && TT.slotHasItem ? (wT.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), wT.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), wT.push({
            actions: ["inventoryQuickMove"],
            labelKey: TT.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), wT.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), wT.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== TT.kind && "recipe" !== TT.kind || !TT.pressHints ? "button" === TT.kind || "recipe" === TT.kind ? wT.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === TT.kind && wT.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (TT.pressHints.primary && wT.push({
            actions: ["inventoryPrimary"],
            labelKey: TT.pressHints.primary
          }), TT.pressHints.secondary && wT.push({
            actions: ["inventorySecondary"],
            labelKey: TT.pressHints.secondary
          }));
          const dT = null === (NT = TT.pressHints) || void 0 === NT ? void 0 : NT.back;
          dT && wT.push({
            actions: ["inventoryClose"],
            labelKey: dT
          });
          const yT = [];
          TT.openButtonCloses && yT.push("inventory"), dT || yT.push("inventoryClose"), yT.length > 0 && wT.push({
            actions: yT,
            labelKey: "inventoryClose"
          })
        }
        return wT.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), TT.hasCategories ? wT.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : TT.hasList && wT.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), wT
      };
    var tT = NT(11343),
      QT = NT(2993);
    class HT {
      constructor(TT) {
        this.probes = TT, this.byContainer = new Map, this.byParent = new Map
      }
      find(TT, wT) {
        const NT = bT(TT, "y", wT);
        if (!NT) return null;
        let dT = this.byContainer.get(NT);
        return dT || (this.probes.push({
          element: NT,
          rect: dw(NT.getBoundingClientRect())
        }), dT = {
          container: NT,
          box: cT(NT),
          group: Nw(NT)
        }, this.byContainer.set(NT, dT)), dT
      }
      findForParent(TT, wT) {
        let NT = this.byParent.get(TT);
        return void 0 === NT && (NT = this.find(TT, wT), this.byParent.set(TT, NT)), NT
      }
    }
    const Tw = new WeakMap;
    let ww = 0;
    const Nw = TT => {
        let wT = Tw.get(TT);
        return wT || (wT = "el:" + ww++, Tw.set(TT, wT)), wT
      },
      dw = TT => ({
        left: TT.left,
        top: TT.top,
        width: TT.width,
        height: TT.height
      }),
      yw = TT => TT.width > 0 && TT.height > 0,
      rw = (TT, wT) => yw(TT) && TT.left + TT.width > 0 && TT.top + TT.height > 0 && TT.left < wT.width && TT.top < wT.height,
      xw = (TT, wT, NT) => {
        const dT = TT.top + TT.height / 2;
        return rw(TT, wT) && (!NT || dT >= NT.top && dT <= NT.bottom)
      },
      Yw = TT => ({
        x: TT.left + TT.width / 2,
        y: TT.top + TT.height / 2
      }),
      Gw = (TT, wT, NT) => TT < 0 ? NT >= 0 ? 0 : wT - 1 : ((TT + NT) % wT + wT) % wT,
      ow = TT => "Left" === TT || "Right" === TT,
      Vw = (TT, wT, NT) => {
        const dT = ow(NT),
          yT = dT ? TT.top : TT.left,
          rT = dT ? TT.height : TT.width,
          xT = dT ? wT.top : wT.left,
          YT = dT ? wT.height : wT.width,
          GT = Math.max(0, Math.max(xT - (yT + rT), yT - (xT + YT)));
        return rT > 1.5 * YT ? {
          gap: GT,
          offset: Math.max(0, xT - yT) + .1 * Math.max(0, yT - xT)
        } : {
          gap: GT,
          offset: Math.abs(xT + YT / 2 - (yT + rT / 2))
        }
      },
      hw = (TT, wT, NT) => {
        const dT = ((TT, wT, NT) => {
          const dT = Yw(TT),
            yT = Yw(wT),
            rT = ow(NT) ? Math.min(TT.width, wT.width) / 4 : Math.min(TT.height, wT.height) / 4;
          switch (NT) {
            case "Right":
              return yT.x - dT.x >= rT ? Math.max(0, wT.left - (TT.left + TT.width)) : null;
            case "Left":
              return dT.x - yT.x >= rT ? Math.max(0, TT.left - (wT.left + wT.width)) : null;
            case "Down":
              return yT.y - dT.y >= rT ? Math.max(0, wT.top - (TT.top + TT.height)) : null;
            case "Up":
              return dT.y - yT.y >= rT ? Math.max(0, TT.top - (wT.top + wT.height)) : null
          }
        })(TT, wT, NT);
        if (null === dT) return null;
        const yT = Vw(TT, wT, NT);
        return dT + 3 * yT.gap + .5 * yT.offset
      },
      mw = (TT, wT) => wT.visible || null !== wT.scrollGroup && wT.scrollGroup === TT.scrollGroup,
      Ww = (TT, wT, NT, dT) => {
        let yT = null,
          rT = 1 / 0;
        for (const xT of wT) {
          if (xT.key === TT.key || !mw(TT, xT) || !dT(xT)) continue;
          const wT = hw(TT.rect, xT.rect, NT);
          null !== wT && wT < rT && (yT = xT, rT = wT)
        }
        return yT
      },
      Bw = (TT, wT, NT) => {
        const dT = Ww(TT, wT, NT, (() => !0));
        if (!dT || ow(NT) || null === TT.scrollGroup || dT.scrollGroup === TT.scrollGroup) return dT;
        const yT = Ww(TT, wT, NT, (wT => 0 === Vw(TT.rect, wT.rect, NT).gap));
        return null !== yT && void 0 !== yT ? yT : dT
      },
      Fw = (TT, wT, NT) => {
        let dT = null,
          yT = 1 / 0;
        for (const rT of wT) {
          if (!rT.visible || NT && !NT(rT)) continue;
          const wT = Yw(rT.rect),
            xT = Math.hypot(wT.x - TT.x, wT.y - TT.y);
          xT < yT && (dT = rT, yT = xT)
        }
        return dT
      },
      Rw = TT => {
        const {
          rect: wT,
          clip: NT
        } = TT;
        if (!NT) return wT;
        const dT = Math.max(wT.left, NT.left),
          yT = Math.max(wT.top, NT.top);
        return {
          left: dT,
          top: yT,
          width: Math.min(wT.left + wT.width, NT.left + NT.width) - dT,
          height: Math.min(wT.top + wT.height, NT.top + NT.height) - yT
        }
      },
      Sw = (TT, wT) => wT.x >= TT.left && wT.x < TT.left + TT.width && wT.y >= TT.top && wT.y < TT.top + TT.height,
      Aw = (TT, wT) => {
        let NT = null,
          dT = 1 / 0;
        for (const yT of wT) {
          const wT = Rw(yT);
          (yT.visible || yT.clip) && Sw(wT, TT) && (wT.width * wT.height < dT && (NT = yT, dT = wT.width * wT.height))
        }
        return NT
      },
      Dw = TT => {
        let wT = null;
        for (const NT of TT) {
          if (!NT.visible) continue;
          if (!wT) {
            wT = NT;
            continue
          }
          const TT = Math.min(wT.rect.height, NT.rect.height) / 2,
            dT = NT.rect.top - wT.rect.top;
          (dT < -TT || Math.abs(dT) <= TT && NT.rect.left < wT.rect.left) && (wT = NT)
        }
        return wT
      },
      Mw = (TT, wT, NT, dT, yT) => {
        const rT = yT % wT,
          xT = Math.floor(yT / wT);
        return {
          left: TT.left + rT * NT,
          top: TT.top + xT * dT,
          width: TT.width,
          height: TT.height
        }
      },
      uw = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      fw = ".LazyLoadedItemWrapper",
      kw = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Xw = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Uw = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      lw = TT => TT.hasAttribute("data-inven-idx") ? "slot" : TT.hasAttribute("data-recipe-key") ? "recipe" : TT.hasAttribute("data-craft-ingredient") || (0, QT.v)(TT) ? "info" : (0, vT.E)(TT) ? "textField" : "button",
      bw = (TT, wT) => "slot" === wT ? Number(TT.getAttribute("data-inven-idx")) : null,
      gw = TT => TT.matches(fw) ? TT.querySelector(kw) : TT,
      ew = TT => {
        var wT, NT;
        return {
          element: TT,
          recipe: null !== (wT = TT && (null === (NT = gw(TT)) || void 0 === NT ? void 0 : NT.getAttribute("data-recipe-key"))) && void 0 !== wT ? wT : null
        }
      },
      Lw = TT => {
        const wT = gw(TT);
        if (!wT) return {
          kind: "pending",
          idx: null
        };
        const NT = lw(wT);
        return {
          kind: NT,
          idx: bw(wT, NT)
        }
      },
      Ew = TT => {
        const wT = [];
        for (const [NT, dT] of Xw) {
          TT.matches(dT) && wT.push([NT, TT]);
          for (const yT of TT.querySelectorAll(dT)) wT.push([NT, yT])
        }
        return wT
      },
      iw = (TT, wT) => {
        for (const [NT, dT] of TT)
          if (dT.contains(wT)) return NT;
        return "other"
      },
      Kw = (TT, wT, NT, dT, yT, rT, xT, YT) => {
        var GT;
        const oT = TT.children,
          VT = dw(oT[0].getBoundingClientRect()),
          hT = [{
            element: oT[0],
            rect: VT
          }];
        if (rT.push(hT[0]), 0 === VT.width || 0 === VT.height) return;
        let mT = 1;
        for (; mT < oT.length && Math.abs(oT[mT].getBoundingClientRect().top - VT.top) < 1;) mT++;
        const WT = TT => {
            const wT = {
              element: oT[TT],
              rect: dw(oT[TT].getBoundingClientRect())
            };
            return rT.push(wT), hT.push(wT), wT.rect
          },
          BT = mT > 1 ? WT(1).left - VT.left : VT.width,
          FT = oT.length > mT ? WT(mT).top - VT.top : VT.height,
          RT = xT.find(TT, wT);
        let ST = null;
        if (RT) {
          var AT;
          const {
            container: TT,
            box: wT
          } = RT;
          ST = null !== (AT = YT.get(TT)) && void 0 !== AT ? AT : null, ST || (ST = {
            top: TT.scrollTop,
            left: TT.scrollLeft,
            box: wT,
            viewport: dT,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, YT.set(TT, ST)), ST.probes.push(...hT)
        }
        const DT = yT.length;
        for (let kT = 0; kT < oT.length; kT++) {
          var MT, uT, fT;
          const TT = oT[kT],
            wT = Mw(VT, mT, BT, FT, kT),
            rT = TT.firstElementChild ? TT.querySelector(kw) : null,
            xT = rT ? lw(rT) : "pending";
          yT.push({
            key: Nw(TT),
            rect: wT,
            panel: NT,
            scrollGroup: null !== (MT = null === RT || void 0 === RT ? void 0 : RT.group) && void 0 !== MT ? MT : null,
            visible: xw(wT, dT, null === RT || void 0 === RT ? void 0 : RT.box),
            clip: null !== (uT = null === RT || void 0 === RT ? void 0 : RT.box) && void 0 !== uT ? uT : null,
            element: TT,
            kind: xT,
            idx: rT ? bw(rT, xT) : null,
            scrollContainer: null !== (fT = null === RT || void 0 === RT ? void 0 : RT.container) && void 0 !== fT ? fT : null
          })
        }
        null === (GT = ST) || void 0 === GT || GT.targets.push(...yT.slice(DT))
      },
      jw = TT => TT instanceof Element && null !== TT.closest(fw),
      Pw = TT => null !== TT.scrollContainer && jw(TT.element);
    class qw {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(TT, wT, NT, dT) {
        this.latched = {
          source: TT,
          focusKey: wT,
          sinceMs: NT,
          hold: {
            id: ++this.presses,
            holdMs: dT
          }
        }
      }
      update(TT, wT, NT) {
        const dT = this.latched;
        return dT ? TT && wT === dT.focusKey ? NT - dT.sinceMs < dT.hold.holdMs ? null : (this.latched = null, dT.source) : (this.latched = null, null) : null
      }
      getHold() {
        var TT, wT;
        return null !== (TT = null === (wT = this.latched) || void 0 === wT ? void 0 : wT.hold) && void 0 !== TT ? TT : null
      }
      reset() {
        this.latched = null
      }
    }
    var zw = NT(11352);
    const sw = {
        kind: "none"
      },
      aw = TT => ({
        x: TT.clientX,
        y: TT.clientY
      }),
      pw = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class nw {
      constructor() {
        this.hovered = sw, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(TT, wT, NT, dT, yT) {
        const rT = null !== wT ? {
            kind: "slot",
            idx: wT
          } : NT ? {
            kind: "element",
            element: NT
          } : sw,
          xT = `${yT}|${Math.round(dT.clientX)},${Math.round(dT.clientY)}`,
          YT = (GT = this.hovered, oT = rT, "slot" === GT.kind && "slot" === oT.kind ? GT.idx === oT.idx : "element" === GT.kind && "element" === oT.kind ? GT.element === oT.element : GT.kind === oT.kind);
        var GT, oT;
        if (YT && xT === this.signature) return;
        const VT = !YT || yT !== this.holding || "" === this.signature;
        this.signature = xT, this.holding = yT, this.lastPoint = dT;
        const hT = this.hovered;
        if (this.hovered = rT, "slot" === rT.kind) return this.leaveElement(hT, null, dT), void(VT ? TT.hover(rT.idx, dT) : TT.moveTo(dT));
        if (YT) return void("element" === rT.kind ? (0, vT.l)(rT.element, rT.element, aw(dT)) : TT.hover(null, dT));
        TT.hover(null, dT);
        const mT = "element" === rT.kind ? rT.element : null;
        "element" === hT.kind ? (0, vT.l)(hT.element, mT, aw(dT)) : mT && (0, vT.l)(null, mT, aw(dT))
      }
      invalidate() {
        this.signature = ""
      }
      clear(TT) {
        const wT = this.hovered;
        this.hovered = sw, this.signature = "", "none" !== wT.kind && (this.leaveElement(wT, null, this.lastPoint), TT && "slot" === wT.kind && TT.hover(null, this.lastPoint))
      }
      leaveElement(TT, wT, NT) {
        "element" === TT.kind && (0, vT.l)(TT.element, wT, aw(NT))
      }
    }
    class vw {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(TT, wT) {
        kT(TT) && (this.lastTiltedMs = wT)
      }
      allowsClick(TT) {
        return TT - this.lastTiltedMs > 150
      }
    }
    class Jw {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(TT) {
        return 0 !== (0, BT.h)(TT, .2).y
      }
      step(TT, wT, NT) {
        TT !== this.container && (this.container = TT, this.remainder = 0);
        const dT = XT(wT, NT).y;
        if (0 === dT) return this.remainder = 0, !1;
        const yT = this.remainder + dT,
          rT = Math.trunc(yT);
        if (this.remainder = yT - rT, 0 === rT) return !1;
        const xT = TT.scrollTop;
        return TT.scrollTop = xT + rT, TT.scrollTop !== xT
      }
      current() {
        var TT;
        return null !== (TT = this.container) && void 0 !== TT && TT.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Ow = NT(11355);
    const Cw = "[data-pad-inventory-default]",
      Zw = ".HotBarGameItemsContainer .InvenItem.Selected",
      Iw = {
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
      tw = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      Qw = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Hw = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      TN = [...Qw, ...Hw],
      wN = () => {
        return TT = (0, VT.m)("inventory"), !TN.map(VT.m).includes(TT) && !(0, BT.L)(TT);
        var TT
      },
      NN = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      dN = (TT, wT) => {
        const NT = !(null === wT || void 0 === wT || !wT.isHolding());
        return function(TT, wT) {
          const NT = TT.find((TT => TT.visible && wT(TT)));
          if (NT) return NT;
          for (var dT = arguments.length, yT = new Array(dT > 2 ? dT - 2 : 0), rT = 2; rT < dT; rT++) yT[rT - 2] = arguments[rT];
          for (const xT of yT) {
            const wT = Dw(TT.filter(xT));
            if (wT) return wT
          }
          return Dw(TT)
        }(TT, (TT => {
          const {
            element: wT
          } = TT;
          return wT.matches(Cw) || null !== wT.querySelector(Cw) || wT.matches(Zw)
        }), (TT => "slot" === TT.kind ? NT || null !== TT.idx && !(null === wT || void 0 === wT || !wT.hasItemAt(TT.idx)) : "recipe" === TT.kind || "pending" === TT.kind), (TT => "slot" === TT.kind || "button" === TT.kind))
      };
    class yN {
      constructor() {
        this.set = null, this.observer = new MutationObserver((TT => {
          TT.some((TT => !jw(TT.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = TT => {
          this.scrolled(TT.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const TT = [],
              wT = [];
            let NT = !1;
            const dT = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              yT = new Map,
              rT = new HT(wT);
            for (const hT of document.querySelectorAll(uw)) {
              const VT = Ew(hT);
              NT ||= null !== hT.querySelector(".CreativeCategoryTab");
              for (const NT of hT.querySelectorAll(`${fw}:first-child`)) {
                const xT = NT.parentElement;
                Kw(xT, hT, iw(VT, xT), dT, TT, wT, rT, yT)
              }
              for (const NT of hT.querySelectorAll(kw)) {
                var xT, YT, GT, oT;
                if (NT.closest(fw) || NT.closest("[data-pad-ignore]")) continue;
                const mT = null === (xT = NT.parentElement) || void 0 === xT ? void 0 : xT.closest(kw);
                if (mT && hT.contains(mT)) continue;
                const WT = lw(NT),
                  BT = bw(NT, WT);
                if (-1 === BT) continue;
                const FT = dw(NT.getBoundingClientRect());
                wT.push({
                  element: NT,
                  rect: FT
                });
                const RT = rT.findForParent(NT.parentElement, hT),
                  ST = RT && !yT.has(RT.container) ? RT : null;
                (ST ? yw(FT) : rw(FT, dT)) && TT.push({
                  key: Nw(NT),
                  rect: FT,
                  panel: iw(VT, NT),
                  scrollGroup: null !== (YT = null === ST || void 0 === ST ? void 0 : ST.group) && void 0 !== YT ? YT : null,
                  visible: xw(FT, dT, null === ST || void 0 === ST ? void 0 : ST.box),
                  clip: null !== (GT = null === ST || void 0 === ST ? void 0 : ST.box) && void 0 !== GT ? GT : null,
                  element: NT,
                  kind: WT,
                  idx: BT,
                  scrollContainer: null !== (oT = null === ST || void 0 === ST ? void 0 : ST.container) && void 0 !== oT ? oT : null
                })
              }
            }
            for (const [hT, mT] of yT) mT.holdsOthers = wT.some((TT => TT.element !== hT && hT.contains(TT.element) && !TT.element.closest(fw)));
            const VT = new Map;
            for (const hT of TT) VT.set(hT.element, hT);
            return {
              targets: TT,
              byElement: VT,
              hasCategories: NT,
              probes: wT,
              scrollers: yT
            }
          })(), this.observer.disconnect();
          for (const TT of document.querySelectorAll(uw)) this.observer.observe(TT, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(TT) {
        !this.set || TT instanceof Element && ((TT, wT) => {
          const NT = TT.scrollers.get(wT);
          if (!NT || NT.holdsOthers || wT.scrollLeft !== NT.left) return !1;
          const dT = wT.scrollTop - NT.top;
          if (0 === dT) return !0;
          NT.top = wT.scrollTop;
          for (const yT of NT.probes) yT.rect.top -= dT;
          for (const yT of NT.targets) yT.rect.top -= dT, yT.visible = xw(yT.rect, NT.viewport, NT.box);
          return !0
        })(this.set, TT) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((TT => {
          return wT = TT.rect, NT = TT.element.getBoundingClientRect(), !(wT.left === NT.left && wT.top === NT.top && wT.width === NT.width && wT.height === NT.height);
          var wT, NT
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const rN = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(BT.F.map((TT => [TT, (0, FT.c)(BT.I)]))), this.stickRepeat = new BT.b((0, FT.c)(BT.kb)), this.pageUpTimer = (0, FT.c)(BT.db), this.pageDownTimer = (0, FT.c)(BT.db), this.stickGate = new uT, this.pointer = null, this.activePress = null, this.dropLatch = new qw, this.scroller = new Jw, this.scrollStickClick = new vw, this.hover = new nw, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new pT, this.targets = new yN, this.hasCategories = !1, this.wasShowing = !1, this.state = zw.c, this.isActive = () => (0, tT.f)(), this.isShowing = () => "inventory" === hT.d.getActiveConsumerName() && (0, WT.h)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, tT.d)()), (0, tT.f)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var TT;
            this.reopenSlotIdx = null !== (TT = this.focused ? Lw(this.focused).idx : null) && void 0 !== TT ? TT : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, tT.s)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = TT => {
            (0, YT.unstable_batchedUpdates)((() => {
              this.frame(TT)
            }))
          }, this.shouldBlockRealPointer = TT => TT.isTrusted && !(0, ST.q)(TT) && this.isShowing(), this.noteRealPointer = TT => {
            TT instanceof MouseEvent && TT.isTrusted && !(0, ST.q)(TT) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = TT.clientX, this.lastRealPointer.y = TT.clientY)
          }, this.wakePressActs = TT => {
            var wT;
            return TT === (0, VT.m)("inventoryClose") ? !(null !== (wT = (0, tT.d)()) && void 0 !== wT && wT.isHolding()) : !(TT !== (0, VT.m)("inventory") || !wN()) || ((0, BT.L)(TT) ? this.isNavButton(TT) : Hw.some((wT => (0, VT.m)(wT) === TT)))
          }
        }
        frame(TT) {
          var wT, NT, dT, yT, rT;
          const xT = (0, tT.d)();
          if (!(0, WT.h)()) return void(this.wasShowing && (this.endInteraction(xT), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), TT.wokeDevice && this.focusWakePointer(!(null === xT || void 0 === xT || !xT.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, mT.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const YT = performance.now();
          this.handleNavigation(TT, YT), this.handlePanels(TT), this.handlePaging(TT, YT), this.handleScroll(TT), this.handleButtons(TT, YT, xT), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const GT = this.ensureFocus(),
            oT = this.focusContext(xT);
          this.ring.show(GT);
          const hT = "slot" === oT.kind ? oT.idx : null,
            BT = null !== (wT = null === (NT = oT.actionElement) || void 0 === NT ? void 0 : NT.querySelector(".DoCraftItem")) && void 0 !== wT ? wT : oT.actionElement;
          this.pointer ? (this.hover.sync(xT, hT, BT, ((TT, wT) => {
            const NT = wT ? pw() : 0;
            return {
              clientX: TT.x - NT,
              clientY: TT.y - NT
            }
          })(this.pointer, oT.holding), oT.holding), OT.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: TT.isHeld((0, VT.m)("inventoryPrimary"))
          })) : GT && this.focused && this.hover.sync(xT, hT, BT, ((TT, wT) => {
            if (!wT) return {
              clientX: TT.left + TT.width - 10,
              clientY: TT.top + TT.height / 2 - 10
            };
            const NT = pw();
            return {
              clientX: TT.left + TT.width / 2 - NT,
              clientY: TT.top + TT.height / 2 - NT
            }
          })(GT, oT.holding), oT.holding), this.publishState({
            showing: !0,
            kind: oT.kind,
            holding: oT.holding,
            slotHasItem: oT.slotHasItem,
            pressHints: null !== (dT = null === (yT = oT.press) || void 0 === yT ? void 0 : yT.hints) && void 0 !== dT ? dT : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Pw(this.focusTarget),
            openButtonCloses: wN(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === oT.kind && !(null === (rT = oT.actionElement) || void 0 === rT || !rT.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(TT) {
          var wT;
          const NT = (0, WT.c)();
          if (!NT) return;
          this.targets.revalidate();
          const dT = this.getTargets().targets;
          this.setFocus(null !== (wT = Aw(NT, dT)) && void 0 !== wT ? wT : TT ? Fw(NT, dT, (TT => {
            let {
              rect: wT
            } = TT;
            const dT = Math.max(wT.left - NT.x, 0, NT.x - (wT.left + wT.width)),
              yT = Math.max(wT.top - NT.y, 0, NT.y - (wT.top + wT.height));
            return Math.hypot(dT, yT) <= Math.min(wT.width, wT.height) / 2
          })) : null, !1), "cursor" === (0, mT.g)().inventoryNavigation && (this.pointer = {
            x: NT.x,
            y: NT.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const TT = this.lastRealPointer;
          if (!TT || "keyboardMouse" !== GT.b.get("activeInputDevice")) return;
          const wT = document.elementFromPoint(TT.x, TT.y);
          wT && (0, vT.l)(null, wT, TT)
        }
        endInteraction(TT) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const wT of this.dpadTimers.values()) wT.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(TT), this.ring.hide(), this.releasePointer(), this.publishState(zw.c)
        }
        getTargets() {
          const TT = this.targets.get();
          return this.hasCategories = TT.hasCategories, TT
        }
        currentTarget() {
          var TT;
          return this.focused && null !== (TT = this.getTargets().byElement.get(this.focused)) && void 0 !== TT ? TT : null
        }
        readFocusRect() {
          const TT = this.focused;
          if (null === TT || void 0 === TT || !TT.isConnected || !TT.closest(uw)) return null;
          const wT = TT.getBoundingClientRect();
          return wT.width > 0 && wT.height > 0 ? {
            left: wT.left,
            top: wT.top,
            width: wT.width,
            height: wT.height
          } : null
        }
        ensureFocus() {
          const TT = this.readFocusRect();
          if (TT || this.pointer) return TT;
          const {
            targets: wT,
            byElement: NT
          } = this.getTargets();
          let dT = null,
            yT = !1;
          if (this.lastRect) dT = Fw(Yw(this.lastRect), wT);
          else {
            var rT, xT;
            const TT = ((TT, wT) => {
                const NT = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return NT ? dN(TT.filter((TT => NT.contains(TT.element))), wT) : null
              })(wT, (0, tT.d)()),
              YT = wT.find((TT => null !== TT.idx && TT.idx === this.reopenSlotIdx)),
              GT = document.querySelector(Zw);
            yT = null !== TT || void 0 !== YT, dT = null !== (rT = null !== (xT = null !== TT && void 0 !== TT ? TT : YT) && void 0 !== xT ? xT : GT && NT.get(GT)) && void 0 !== rT ? rT : Dw(wT)
          }
          return this.setFocus(dT, yT), this.lastRect
        }
        setFocus(TT) {
          let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          TT && (this.focused = TT.element, this.focusTarget = TT, this.panelMemory.set(TT.panel, TT.element), wT && TT.scrollContainer && ((TT, wT) => {
            const NT = TT.getBoundingClientRect(),
              dT = cT(wT),
              yT = wT.scrollTop;
            return NT.top < dT.top ? wT.scrollTop -= dT.top - NT.top : NT.bottom > dT.bottom && (wT.scrollTop += NT.bottom - dT.bottom), wT.scrollTop !== yT
          })(TT.element, TT.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, mT.g)().inventoryNavigation) {
              if (this.lastRect) {
                const TT = Yw(this.lastRect);
                this.pointer = {
                  x: TT.x,
                  y: TT.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const TT = this.lastRect ? Yw(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: TT.x,
            y: TT.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, OT.hide()
        }
        hoverAtPointer() {
          var TT;
          const wT = Aw(this.pointer, this.getTargets().targets);
          this.focusTarget = wT, (null === wT || void 0 === wT ? void 0 : wT.element) !== this.focused && (this.focused = null !== (TT = null === wT || void 0 === wT ? void 0 : wT.element) && void 0 !== TT ? TT : null, wT && (this.panelMemory.set(wT.panel, wT.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(TT, wT) {
          const NT = this.focusTarget,
            dT = NT && (0, mT.g)().cursorMagnetism ? Yw(Rw(NT)) : null;
          this.pointer = fT(this.pointer, {
            stick: TT.leftStick,
            moveDeadzone: (0, mT.g)().moveDeadzone,
            dpad: wT,
            dtMs: TT.dtMs,
            cursorSpeedPercent: (0, mT.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: dT
            }
          })
        }
        move(TT) {
          this.targets.revalidate();
          const wT = this.currentTarget();
          wT && this.setFocus(Bw(wT, this.getTargets().targets, TT))
        }
        step(TT) {
          const wT = this.pointer;
          if (wT && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((TT, wT, NT) => {
            var dT;
            const yT = {
              key: "",
              rect: {
                left: TT.x,
                top: TT.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (dT = Bw(yT, wT, NT)) && void 0 !== dT ? dT : Fw(TT, wT)
          })(wT, this.getTargets().targets, TT));
          this.move(TT)
        }
        isNavButton(TT) {
          return !Qw.some((wT => (0, VT.m)(wT) === TT)) && !(TT === (0, VT.m)("inventory") && wN())
        }
        handleNavigation(TT, wT) {
          const NT = (0, mT.g)().inventoryNavigation,
            dT = {
              x: 0,
              y: 0
            };
          let yT = null;
          for (const GT of BT.F) {
            const rT = this.isNavButton(GT) && TT.isHeld(GT);
            rT && (dT.x += Iw[GT].x, dT.y += Iw[GT].y), this.dpadTimers.get(GT).update(rT, wT) && "cursor" !== NT && (yT ??= GT)
          }
          const rT = this.stickGate.update(TT.leftStick, (0, mT.g)().moveDeadzone);
          if (yT && (this.step(yT), this.stickGate.lock()), "slot" !== NT) {
            const wT = ((TT, wT, NT, dT) => "hybrid" !== TT ? "cursor" === TT : !dT && (wT || NT))(NT, null !== this.pointer, rT, null !== yT);
            return wT && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(TT, "cursor" === NT ? dT : {
              x: 0,
              y: 0
            }))
          }
          const xT = (0, BT.h)(TT.leftStick, (0, mT.g)().moveDeadzone),
            YT = this.stickRepeat.update(rT ? (0, BT.mb)(xT) : null, wT);
          YT && this.move(YT)
        }
        applyCategoryPlace() {
          const TT = this.placeAfterCategory;
          if (!TT) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const wT = Fw(Yw(TT.rect), this.getTargets().targets, (wT => wT.scrollGroup === TT.scrollGroup));
          this.setFocus(wT, !1)
        }
        applyFocusRequest() {
          const TT = (0, tT.s)();
          TT && (this.targets.invalidate(), this.setFocus((0, tT.b)(this.getTargets().targets, TT)))
        }
        handlePanels(TT) {
          var wT, NT, dT;
          const yT = TT.wasPressed((0, VT.m)("inventoryPanelPrevious")),
            rT = TT.wasPressed((0, VT.m)("inventoryPanelNext"));
          if (!yT && !rT) return;
          const {
            targets: xT
          } = this.getTargets(), YT = (GT = ((TT, wT) => {
            const NT = [];
            for (const yT of TT) yT.visible && !NT.includes(yT.panel) && NT.push(yT.panel);
            const dT = TT => {
              const dT = wT.indexOf(TT);
              return -1 === dT ? wT.length + NT.indexOf(TT) : dT
            };
            return NT.sort(((TT, wT) => dT(TT) - dT(wT)))
          })(xT, Uw), oT = null !== (wT = null === (NT = this.focusTarget) || void 0 === NT ? void 0 : NT.panel) && void 0 !== wT ? wT : null, hT = rT ? 1 : -1, 0 === GT.length ? null : GT[Gw(null === oT ? -1 : GT.indexOf(oT), GT.length, hT)]);
          var GT, oT, hT;
          if (null === YT) return;
          const mT = this.panelMemory.get(YT),
            WT = xT.filter((TT => TT.panel === YT)),
            BT = null !== (dT = WT.find((TT => TT.element === mT && TT.visible))) && void 0 !== dT ? dT : dN(WT, (0, tT.d)());
          this.setFocus(BT)
        }
        handlePaging(TT, wT) {
          const NT = (0, VT.m)("menuPageUp"),
            dT = (0, VT.m)("menuPageDown"),
            yT = this.pageUpTimer.update(TT.isHeld(NT), wT),
            rT = this.pageDownTimer.update(TT.isHeld(dT), wT);
          if (!yT && !rT) return;
          const xT = rT ? 1 : -1;
          if (!TT.wasPressed(rT ? dT : NT) && this.hasCategories) return;
          if ((TT => {
              const wT = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === wT.length) return !1;
              const NT = wT.findIndex((TT => TT.classList.contains("Selected"))),
                dT = wT[Gw(NT, wT.length, TT)];
              return (0, vT.k)(dT, (0, vT.s)(dT)), !0
            })(xT)) {
            var YT, GT;
            this.targets.invalidate();
            const TT = null !== (YT = null === (GT = this.focusTarget) || void 0 === GT ? void 0 : GT.scrollGroup) && void 0 !== YT ? YT : null,
              wT = this.readFocusRect();
            return void(this.placeAfterCategory = null !== TT && wT && !this.pointer ? {
              rect: wT,
              scrollGroup: TT
            } : null)
          }
          const {
            targets: oT
          } = this.getTargets(), hT = this.currentTarget(), mT = hT && Pw(hT) ? hT : oT.find((TT => Pw(TT) && TT.visible));
          if (!mT) return;
          const WT = ((TT, wT, NT, dT) => {
            if (null === TT.scrollGroup) return null;
            const yT = Yw(TT.rect),
              rT = yT.x,
              xT = yT.y + ("Down" === NT ? dT : -dT);
            let YT = null,
              GT = 1 / 0;
            for (const oT of wT) {
              if (oT.scrollGroup !== TT.scrollGroup || oT.key === TT.key) continue;
              const wT = Yw(oT.rect);
              if ("Down" === NT ? wT.y <= yT.y : wT.y >= yT.y) continue;
              const dT = Math.hypot(wT.x - rT, wT.y - xT);
              dT < GT && (YT = oT, GT = dT)
            }
            return YT
          })(mT, oT, xT > 0 ? "Down" : "Up", mT.scrollContainer.clientHeight);
          this.setFocus(null !== WT && void 0 !== WT ? WT : mT)
        }
        handleScroll(TT) {
          var wT, NT, dT, yT, rT, xT;
          if (!this.scroller.isScrolling(TT.rightStick)) return void this.scroller.reset();
          const {
            targets: YT
          } = this.getTargets(), GT = this.pointer, oT = !GT && this.focusTarget && Pw(this.focusTarget) ? this.focusTarget.scrollContainer : null, VT = GT && (null === (wT = YT.find((TT => TT.clip && Sw(TT.clip, GT)))) || void 0 === wT ? void 0 : wT.scrollContainer), hT = null !== (NT = null !== (dT = null !== (yT = this.scroller.current()) && void 0 !== yT ? yT : VT) && void 0 !== dT ? dT : oT) && void 0 !== NT ? NT : null === (rT = YT.find(Pw)) || void 0 === rT ? void 0 : rT.scrollContainer;
          if (!hT || !this.scroller.step(hT, TT.rightStick, TT.dtMs)) return;
          this.targets.scrolled(hT);
          const mT = GT || (null === (xT = this.focusTarget) || void 0 === xT ? void 0 : xT.scrollContainer) !== hT ? null : this.readFocusRect();
          if (!mT) return;
          const WT = cT(hT),
            BT = Yw(mT);
          if (BT.y < WT.top || BT.y > WT.bottom) {
            const TT = this.focusTarget.scrollGroup,
              wT = Fw(BT, this.getTargets().targets, (wT => wT.scrollGroup === TT));
            this.setFocus(wT, !1)
          }
        }
        focusContext(TT) {
          const {
            kind: wT,
            idx: NT
          } = this.focused ? Lw(this.focused) : {
            kind: null,
            idx: null
          }, dT = this.focused ? gw(this.focused) : null, yT = dT ? (0, Ow.b)(dT) : null;
          return {
            kind: wT,
            idx: NT,
            actionElement: dT,
            press: yT,
            hasPress: null !== yT,
            hasBack: !(null === yT || void 0 === yT || !yT.back),
            holding: TT.isHolding(),
            slotHasItem: null !== NT && TT.hasItemAt(NT)
          }
        }
        handleButtons(TT, wT, NT) {
          var dT, yT;
          if (!this.activePress || TT.isHeld(this.activePress.button) && (dT = this.activePress.target, yT = this.focused, null !== dT.recipe ? ew(yT).recipe === dT.recipe : yT === dT.element) || this.releasePress(), this.scrollStickClick.update(TT.rightStick, wT), !this.handleHotbarPick(TT, NT)) {
            for (const [dT, yT] of tw) {
              const rT = (0, VT.m)(yT);
              if (!TT.wasPressed(rT) || "openButton" === dT && !wN()) continue;
              if ("RS" === rT && !this.scrollStickClick.allowsClick(wT)) continue;
              const xT = this.focusContext(NT),
                YT = ZT(dT, xT);
              YT && this.runIntent(YT, xT, rT, NT)
            }
            this.handleDrop(TT, wT, NT)
          }
        }
        handleHotbarPick(TT, wT) {
          const NT = this.hotbarPick;
          if (!NT) return !1;
          const dT = TT.wasPressed((0, VT.m)("inventoryPrimary")) || TT.wasPressed((0, VT.m)("inventoryHotbarSwap"));
          if (!dT && !TT.wasPressed((0, VT.m)("inventoryClose")) && !wT.isHolding()) return !(TT.wasPressed((0, VT.m)("inventory")) && wN());
          const yT = this.focusTarget;
          dT && "hotbar" === (null === yT || void 0 === yT ? void 0 : yT.panel) && null !== yT.idx && yT.idx !== NT.idx && (wT.swapWithHotbar(yT.idx, NT.idx), this.afterAction()), this.hotbarPick = null;
          const rT = NT.element.isConnected ? this.getTargets().byElement.get(NT.element) : void 0;
          return rT && this.setFocus(rT), !0
        }
        startHotbarPick(TT) {
          var wT;
          const {
            targets: NT,
            byElement: dT
          } = this.getTargets(), yT = document.querySelector(Zw), rT = null !== (wT = yT && dT.get(yT)) && void 0 !== wT ? wT : NT.find((TT => "hotbar" === TT.panel));
          rT && this.focused && (this.hotbarPick = {
            idx: TT,
            element: this.focused
          }, this.setFocus(rT))
        }
        focusKey() {
          return this.focused ? Nw(this.focused) : null
        }
        handleDrop(TT, wT, NT) {
          const dT = (0, VT.m)("inventoryDrop");
          if (TT.wasPressed(dT)) {
            const TT = (yT = this.focusContext(NT)).holding ? {
              kind: "held"
            } : "slot" === yT.kind && yT.slotHasItem && null !== yT.idx ? {
              kind: "slot",
              idx: yT.idx
            } : null;
            return void(TT && (this.dropFrom(TT, !1, NT), this.dropLatch.press(TT, this.focusKey(), wT, RT.e[(0, mT.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var yT;
          const rT = this.dropLatch.update(TT.isHeld(dT), this.focusKey(), wT);
          rT && ((TT, wT, NT) => "held" === TT.kind ? wT : !wT && NT(TT.idx))(rT, NT.isHolding(), NT.hasItemAt) && (this.dropFrom(rT, !0, NT), this.afterAction())
        }
        dropFrom(TT, wT, NT) {
          "held" === TT.kind ? NT.dropHeld(wT, this.slotPoint()) : NT.dropSlot(TT.idx, wT)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (TT => {
            const wT = Yw(TT);
            return {
              clientX: wT.x,
              clientY: wT.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(TT, wT, NT, dT) {
          const yT = wT.idx,
            rT = wT.actionElement;
          switch (rT && NN.has(TT) && (0, ST.t)(rT), TT) {
            case "slotPrimary":
              dT.primary(yT, this.slotPoint());
              break;
            case "slotSecondary":
              dT.secondary(yT, this.slotPoint());
              break;
            case "slotQuickMove":
              dT.quickMove(yT, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(yT);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(wT.press, "pressPrimary" === TT ? "primary" : "secondary", NT);
              break;
            case "click":
              (0, vT.k)(rT, (0, vT.s)(rT));
              break;
            case "openKeyboard":
              (0, vT.E)(rT) && (0, vT.C)(rT);
              break;
            case "pressBack":
              wT.press.back();
              break;
            case "cancel":
              dT.cancel();
              break;
            case "close":
              return this.releasePress(), void dT.close()
          }
          this.afterAction()
        }
        startPress(TT, wT, NT) {
          this.releasePress(), TT.press(wT) && (this.activePress = {
            handlers: TT,
            button: NT,
            target: ew(this.focused)
          })
        }
        releasePress() {
          var TT, wT, NT;
          null === (TT = this.activePress) || void 0 === TT || null === (wT = (NT = TT.handlers).release) || void 0 === wT || wT.call(NT), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(TT) {
          ((TT, wT) => {
            var NT, dT, yT, rT, xT, YT;
            return TT.showing === wT.showing && TT.kind === wT.kind && TT.holding === wT.holding && TT.slotHasItem === wT.slotHasItem && (null === (NT = TT.pressHints) || void 0 === NT ? void 0 : NT.primary) === (null === (dT = wT.pressHints) || void 0 === dT ? void 0 : dT.primary) && (null === (yT = TT.pressHints) || void 0 === yT ? void 0 : yT.secondary) === (null === (rT = wT.pressHints) || void 0 === rT ? void 0 : rT.secondary) && (null === (xT = TT.pressHints) || void 0 === xT ? void 0 : xT.back) === (null === (YT = wT.pressHints) || void 0 === YT ? void 0 : YT.back) && TT.hasCategories === wT.hasCategories && TT.hasList === wT.hasList && TT.openButtonCloses === wT.openButtonCloses && TT.steppingSlots === wT.steppingSlots && TT.hotbarPicking === wT.hotbarPicking && TT.quickMoveToHotbar === wT.quickMoveToHotbar && TT.dropStackHold === wT.dropStackHold
          })(TT, this.state) || (this.state = TT, oT.h.Xh(zw.g, TT))
        }
      },
      xN = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var YN = NT(11358),
      GN = NT(425),
      oN = NT(2026),
      VN = NT(10875);
    const hN = "[data-pad-secondary]",
      mN = TT => TT instanceof HTMLElement && (0, QT.q)(TT) && !(0, QT.v)(TT),
      WN = TT => {
        const wT = TT.querySelector(hN);
        if (wT && mN(wT)) return wT;
        for (const yT of null !== (NT = null === (dT = TT.parentElement) || void 0 === dT ? void 0 : dT.children) && void 0 !== NT ? NT : []) {
          var NT, dT;
          if (yT !== TT && yT.matches(hN) && mN(yT)) return yT
        }
        return null
      },
      BN = (TT, wT, NT, dT) => Math.max(0, Math.max(TT, NT) - Math.min(wT, dT)),
      FN = (TT, wT, NT, dT) => Math.max(0, Math.min(wT, dT) - Math.max(TT, NT)),
      RN = (TT, wT, NT) => {
        const dT = (TT.left + TT.right) / 2,
          yT = (TT.top + TT.bottom) / 2,
          rT = (wT.left + wT.right) / 2,
          xT = (wT.top + wT.bottom) / 2;
        if ("Left" === NT || "Right" === NT) {
          const YT = "Right" === NT ? 1 : -1;
          return {
            forwardGap: "Right" === NT ? wT.left - TT.right : TT.left - wT.right,
            centreForward: (rT - dT) * YT,
            sidewaysGap: BN(TT.top, TT.bottom, wT.top, wT.bottom),
            sidewaysOverlap: FN(TT.top, TT.bottom, wT.top, wT.bottom),
            centreSideways: Math.abs(xT - yT),
            startSideways: Math.abs(wT.top - TT.top),
            fromSidewaysSize: TT.bottom - TT.top,
            toSidewaysSize: wT.bottom - wT.top,
            toLength: wT.right - wT.left
          }
        }
        const YT = "Down" === NT ? 1 : -1;
        return {
          forwardGap: "Down" === NT ? wT.top - TT.bottom : TT.top - wT.bottom,
          centreForward: (xT - yT) * YT,
          sidewaysGap: BN(TT.left, TT.right, wT.left, wT.right),
          sidewaysOverlap: FN(TT.left, TT.right, wT.left, wT.right),
          centreSideways: Math.abs(rT - dT),
          startSideways: Math.abs(wT.left - TT.left),
          fromSidewaysSize: TT.right - TT.left,
          toSidewaysSize: wT.right - wT.left,
          toLength: wT.bottom - wT.top
        }
      },
      SN = TT => TT.centreForward > .5 && TT.forwardGap >= -TT.toLength / 2,
      AN = TT => {
        const wT = TT.sidewaysOverlap > 0 ? 0 : 2 * TT.fromSidewaysSize,
          NT = TT.fromSidewaysSize > 1.5 * TT.toSidewaysSize ? TT.startSideways : TT.centreSideways;
        return Math.max(0, TT.forwardGap) + 3 * TT.sidewaysGap + wT + .1 * NT
      },
      DN = (TT, wT) => FN(TT.top, TT.bottom, wT.top, wT.bottom) > 0 || wT.bottom - wT.top > wT.right - wT.left,
      MN = (TT, wT, NT, dT, yT, rT) => {
        const xT = yT ? fN(TT, wT, NT, yT) : new Set,
          YT = XN(TT, wT, NT, xT);
        return YT < 0 && xT.size > 0 && rT ? uN(TT, wT, NT, rT) : dT && YT >= 0 ? kN(TT, wT, NT, dT, YT, xT) : YT
      },
      uN = (TT, wT, NT, dT) => {
        const yT = new Set,
          rT = XN(TT, wT, "Up", yT) >= 0,
          xT = XN(TT, wT, "Down", yT) >= 0,
          YT = new Set;
        return wT.forEach(((wT, NT) => {
          const yT = wT.top + wT.bottom < TT.top + TT.bottom;
          dT[NT] && !(yT ? rT : xT) || YT.add(NT)
        })), XN(TT, wT, NT, YT)
      },
      fN = (TT, wT, NT, dT) => {
        const yT = new Set;
        return "Left" !== NT && "Right" !== NT || wT.forEach(((wT, NT) => {
          dT[NT] && FN(TT.top, TT.bottom, wT.top, wT.bottom) <= 0 && yT.add(NT)
        })), yT
      },
      kN = (TT, wT, NT, dT, yT, rT) => {
        const xT = RN(TT, wT[yT], NT).forwardGap;
        let YT = yT,
          GT = dT[yT],
          oT = 1 / 0;
        return wT.forEach(((wT, VT) => {
          const hT = dT[VT];
          if (rT.has(VT) || hT < GT || hT === GT && YT === yT) return;
          const mT = RN(TT, wT, NT);
          if (!SN(mT) || mT.forwardGap < 0 || mT.forwardGap >= xT) return;
          const WT = AN(mT);
          (hT > GT || WT < oT) && (YT = VT, GT = hT, oT = WT)
        })), YT
      },
      XN = (TT, wT, NT, dT) => {
        let yT = -1,
          rT = 1 / 0;
        if (wT.forEach(((wT, xT) => {
            const YT = ((TT, wT, NT) => {
              const dT = RN(TT, wT, NT);
              if (!SN(dT)) return null;
              const yT = Math.max(0, dT.forwardGap);
              return dT.sidewaysOverlap <= 0 && dT.sidewaysGap > 2 * (yT + 1) ? null : AN(dT)
            })(TT, wT, NT);
            null !== YT && YT < rT && !dT.has(xT) && (rT = YT, yT = xT)
          })), yT < 0) return -1;
        const xT = wT[yT],
          YT = RN(TT, xT, NT).forwardGap;
        let GT = YT,
          oT = yT;
        return wT.forEach(((wT, rT) => {
          if (rT === yT || dT.has(rT) || !((TT, wT, NT) => {
              const dT = "Left" === NT || "Right" === NT,
                yT = dT ? FN(TT.top, TT.bottom, wT.top, wT.bottom) : FN(TT.left, TT.right, wT.left, wT.right),
                rT = dT ? Math.min(TT.bottom - TT.top, wT.bottom - wT.top) : Math.min(TT.right - TT.left, wT.right - wT.left);
              return yT > 0 && yT >= rT / 2
            })(wT, xT, NT)) return;
          const VT = RN(TT, wT, NT);
          SN(VT) && VT.forwardGap + VT.toLength <= YT + 1 && VT.forwardGap < GT && (GT = VT.forwardGap, oT = rT)
        })), oT
      },
      UN = (TT, wT) => {
        let NT = -1,
          dT = 1 / 0;
        return wT.forEach(((wT, yT) => {
          const rT = Math.max(wT.left - TT.x, 0, TT.x - wT.right),
            xT = Math.max(wT.top - TT.y, 0, TT.y - wT.bottom),
            YT = Math.hypot(rT, xT);
          YT < dT && (dT = YT, NT = yT)
        })), NT
      },
      lN = (TT, wT) => {
        const NT = Math.min(TT.bottom - TT.top, wT.bottom - wT.top) / 2;
        return Math.abs(TT.top - wT.top) > NT ? TT.top - wT.top : TT.left - wT.left
      },
      bN = TT => {
        let wT = -1;
        for (let NT = 0; NT < TT.length; NT++)(wT < 0 || lN(TT[NT], TT[wT]) < 0) && (wT = NT);
        return wT
      };
    var gN = NT(2147),
      eN = NT(11366),
      LN = NT(11375);
    const EN = TT => {
        if ("death" !== TT || "inGame" !== GT.b.get("gameState") || "off" === (0, mT.g)().quickChat || null === (0, gN.e)()) return !1;
        const wT = (0, VT.m)("chat");
        return wT !== (0, VT.m)("menuConfirm") && wT !== (0, VT.m)("menuBack")
      },
      iN = new eN.b;
    var cN = NT(6165),
      KN = NT(11384),
      jN = NT(11393);
    const PN = TT => {
        let wT = null;
        for (const NT of TT.querySelectorAll("[data-pad-tabs]"))(0, QT.q)(NT) && (!wT || Number(NT.dataset.padTabs) < Number(wT.dataset.padTabs)) && (wT = NT);
        return wT
      },
      qN = (TT, wT, NT, dT) => {
        TT.focusWhenFound((() => {
          const yT = TT.pickInitial(wT);
          if (yT && !NT.has(yT) && (null === dT || void 0 === dT || !dT.contains(yT))) return yT;
          const rT = ((TT, wT) => {
              const NT = wT => TT.getEnabledCandidates(wT).filter((TT => !TT.closest("[data-pad-tabs]")));
              for (const dT of (0, QT.j)(wT)) {
                const TT = NT(dT);
                if (TT.length > 0) return TT
              }
              return NT(wT)
            })(TT, wT).filter((TT => !NT.has(TT))),
            xT = bN(rT.map((TT => TT.getBoundingClientRect())));
          return xT >= 0 ? rT[xT] : null
        }), 3e3)
      },
      zN = (TT, wT, NT, dT) => {
        var yT;
        const rT = ((TT, wT) => {
          if (0 === TT.length) return null;
          const NT = TT.findIndex((TT => "true" === TT.dataset.padSelected));
          return NT < 0 ? wT > 0 ? TT[0] : TT[TT.length - 1] : TT[(NT + wT + TT.length) % TT.length]
        })([...NT.querySelectorAll("[data-pad-tab]")].filter((TT => (0, QT.q)(TT) && !(0, QT.v)(TT))), dT);
        if (!rT) return;
        const xT = null !== (yT = null === TT || void 0 === TT ? void 0 : TT.getFocused()) && void 0 !== yT ? yT : null,
          YT = !(null === xT || void 0 === xT || !xT.isConnected) && NT.contains(xT),
          GT = TT && !YT ? new Set(TT.getEnabledCandidates(wT)) : null;
        (0, vT.d)(rT), TT && (GT ? qN(TT, wT, GT, NT) : TT.setFocus(rT, {
          byUser: !0
        }))
      },
      sN = TT => {
        var wT;
        const NT = cT(null !== (wT = bT(TT, "x")) && void 0 !== wT ? wT : TT),
          dT = (0, QT.f)(TT).filter((TT => !(0, QT.v)(TT))),
          yT = dT.filter((TT => KT(TT.getBoundingClientRect(), NT)));
        return (yT.length > 0 ? yT : dT).sort(((TT, wT) => lN(TT.getBoundingClientRect(), wT.getBoundingClientRect())))
      },
      aN = (TT, wT, NT) => {
        const dT = [...wT.querySelectorAll("[data-pad-row]")].filter(QT.q),
          yT = TT.getFocused(),
          rT = yT ? dT.findIndex((TT => TT.contains(yT))) : -1;
        let xT = 0,
          YT = NT > 0 ? 0 : dT.length - 1;
        if (rT >= 0 && yT) xT = Math.max(0, sN(dT[rT]).indexOf(yT)), YT = rT + NT;
        else if (yT) {
          const TT = yT.getBoundingClientRect(),
            wT = dT.map((wT => {
              const dT = wT.getBoundingClientRect();
              return NT > 0 ? dT.top >= TT.top : dT.bottom <= TT.bottom
            }));
          YT = NT > 0 ? wT.indexOf(!0) : wT.lastIndexOf(!0)
        }
        for (let GT = YT; GT >= 0 && GT < dT.length; GT += NT) {
          const wT = sN(dT[GT]);
          if (wT.length > 0) return void TT.setFocus(wT[Math.min(xT, wT.length - 1)], {
            byUser: !0
          })
        }
      },
      pN = (TT, wT, NT) => {
        var dT, yT;
        const rT = null !== (dT = null === TT || void 0 === TT ? void 0 : TT.getFocused()) && void 0 !== dT ? dT : null,
          xT = null !== rT && void 0 !== rT && rT.closest("[data-pad-row]") ? "x" : "y",
          YT = null !== (yT = rT ? bT(rT, xT, wT) : null) && void 0 !== yT ? yT : eT(wT, xT);
        if (!YT) return;
        const GT = rT ? (0, vT.s)(rT) : null;
        if (iT(YT, xT, NT * ("y" === xT ? YT.clientHeight : YT.clientWidth) * .85), !TT || !GT) return;
        const oT = cT(YT),
          VT = TT.getEnabledCandidates(wT).filter((TT => YT.contains(TT) && KT(TT.getBoundingClientRect(), oT))),
          hT = UN(GT, VT.map((TT => TT.getBoundingClientRect())));
        hT >= 0 && TT.setFocus(VT[hT], {
          scroll: !1,
          byUser: !0
        })
      };
    let nN = null;
    const vN = (TT, wT) => {
        var NT, dT;
        const yT = wT.querySelector("[data-pad-friends-column]"),
          rT = TT.getFocused();
        if (!yT || !rT || !yT.contains(rT)) return !1;
        const xT = TT.getEnabledCandidates(wT).filter((TT => !yT.contains(TT))),
          YT = UN((0, vT.s)(rT), xT.map((TT => TT.getBoundingClientRect()))),
          GT = null === (NT = nN) || void 0 === NT ? void 0 : NT.deref();
        return TT.setFocus(null !== GT && void 0 !== GT && GT.isConnected ? GT : null !== (dT = xT[YT]) && void 0 !== dT ? dT : null, {
          byUser: !0
        }), !0
      },
      JN = TT => {
        const wT = (0, VT.m)(TT);
        return (0, BT.L)(wT) || VN.w.some((TT => (0, VT.m)(TT) === wT)) ? null : wT
      },
      ON = (TT, wT) => {
        const NT = JN(wT);
        return null !== NT && TT.wasPressed(NT)
      },
      CN = function(TT, wT, NT) {
        let dT = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const yT = (TT => {
            var wT, NT;
            return null !== (wT = null === (NT = PN(TT)) || void 0 === NT ? void 0 : NT.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== wT ? wT : null
          })(wT),
          rT = TT && yT ? new Set(TT.getEnabledCandidates(wT)) : null;
        (0, YN.b)(), NT === GN.i.SETTINGS && (0, oN.p)(GT.b.get("openEverythingMenuName")) ? GT.b.set({
          openEverythingMenuName: NT
        }) : (0, oN.R)((0, jN.c)("padMenuShortcut"), NT, dT), TT && rT && yT && qN(TT, wT, rT, yT.closest("[data-pad-tabs]"))
      },
      ZN = TT => null !== TT.closest(".Dropdown-root") || null !== TT.querySelector(".Dropdown-root.is-open"),
      IN = TT => null !== (0, KN.e)() && "popup" !== TT.layer.kind && !PN(TT.root) && !ZN(TT.root),
      tN = (0, FT.c)(BT.db),
      QN = (0, FT.c)(BT.db),
      HN = (TT, wT, NT) => {
        if (((TT, wT) => {
            const NT = (0, VT.m)("chat");
            return EN(wT) && TT.isHeld(NT) ? "hold" === iN.update(TT.wasPressed(NT), TT.isHeld(NT), performance.now(), RT.e[(0, mT.g)().tapHoldTime].wheelMs) && (hT.d.consumeButton(NT), oT.h.Xh(LN.k), !0) : (iN.release(), !1)
          })(wT, NT.layer.kind)) return !0;
        const dT = NT.root;
        for (const [xT, YT] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (wT.wasPressed((0, VT.m)(xT))) {
            const wT = ZN(dT) ? null : PN(dT);
            if (wT) zN(TT, dT, wT, YT);
            else if (IN(NT)) {
              var yT;
              const wT = TT ? new Set(TT.getEnabledCandidates(dT)) : null;
              null !== (yT = (0, KN.e)()) && void 0 !== yT && yT(YT) && TT && wT && qN(TT, dT, wT, null)
            } else TT && aN(TT, dT, YT);
            return !0
          } for (const [xT, YT, GT] of [
            ["menuPageUp", -1, tN],
            ["menuPageDown", 1, QN]
          ]) {
          const NT = (0, VT.m)(xT);
          if (wT.wasPressed(NT) && GT.reset(), GT.update(wT.isHeld(NT), performance.now())) return pN(TT, dT, YT), !0
        }
        const rT = "popup" === NT.layer.kind;
        return ON(wT, "pause") ? (rT || (0, oN.x)() && "menu" !== NT.layer.kind || CN(TT, dT, (0, oN.x)() ? GN.i.SETTINGS : (0, cN.d)()), !0) : !!ON(wT, "leaderboard") && ("home" === NT.layer.kind ? (TT => {
          const wT = [...TT.querySelectorAll("[data-pad-notifications]")].find(QT.q);
          wT && (0, vT.d)(wT)
        })(dT) : rT || CN(TT, dT, GN.i.LOBBY_LEADERBOARD, "inGame" === GT.b.get("gameState")), !0)
      },
      Td = (TT, wT, NT) => {
        if (HN(TT, wT, NT)) return !0;
        const dT = "home" === NT.layer.kind;
        if (wT.wasPressed((0, VT.m)("menuSecondary"))) {
          const wT = TT.getFocused(),
            yT = wT ? WN(wT) : null;
          if (yT) return (0, vT.d)(yT), !0;
          if (dT) {
            const wT = NT.root.querySelector("[data-pad-search] input");
            return wT && (0, QT.s)(wT, NT.root) ? (TT.setFocus(wT, {
              byUser: !0
            }), (0, vT.d)(wT)) : GT.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!dT || !ON(wT, "inventory")) && (((TT, wT) => {
          var NT, dT;
          const yT = wT.querySelector("[data-pad-friends-column]");
          if (!yT || !(0, QT.q)(yT)) return void(0, oN.R)((0, jN.c)("padMenuShortcut"), GN.i.SOCIAL);
          if (vN(TT, wT)) return;
          const rT = null !== (NT = null === (dT = yT.querySelector("[data-pad-friends-start]")) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== NT ? NT : -1 / 0,
            xT = TT.getEnabledCandidates(yT),
            YT = xT.filter((TT => TT.getBoundingClientRect().top >= rT)),
            GT = YT.length > 0 ? YT : xT,
            oT = bN(GT.map((TT => TT.getBoundingClientRect())));
          TT.setFocus(oT >= 0 ? GT[oT] : null, {
            byUser: !0
          })
        })(TT, NT.root), !0)
      },
      wd = TT => {
        var wT, NT, dT;
        const yT = (0, vT.t)(TT);
        if (null !== yT) return yT;
        const rT = (null !== (wT = null !== (NT = null !== (dT = TT.getAttribute("aria-label")) && void 0 !== dT ? dT : TT.getAttribute("title")) && void 0 !== NT ? NT : TT.textContent) && void 0 !== wT ? wT : "").replace(/\s+/g, " ").trim();
        return rT ? `${TT.tagName}:${rT.slice(0,100)}` : null
      };
    class Nd {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(TT) {
        const wT = this.history.indexOf(TT);
        if (wT >= 0) {
          for (const TT of this.history.splice(wT + 1)) this.remembered.delete(TT);
          return !0
        }
        return this.remembered.delete(TT), this.history.push(TT), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(TT) {
        this.remembered.delete(TT);
        const wT = this.history.indexOf(TT);
        wT >= 0 && this.history.splice(wT, 1)
      }
      remember(TT, wT, NT, dT) {
        const yT = wd(wT),
          rT = (0, vT.t)(wT),
          xT = null !== rT && ((TT, wT) => {
            let NT = 0;
            for (const dT of TT.querySelectorAll("[data-pad-key], [href]"))
              if ((dT.getAttribute("data-pad-key") === wT || dT.getAttribute("href") === wT) && (NT++, NT > 1)) return !0;
            return !1
          })(NT, rT) ? Math.max(0, this.twins(dT(), rT).indexOf(wT)) : 0;
        this.remembered.set(TT, {
          element: new WeakRef(wT),
          identity: yT,
          ordinal: xT
        })
      }
      has(TT) {
        return this.remembered.has(TT)
      }
      recall(TT, wT) {
        var NT, dT;
        const yT = this.remembered.get(TT);
        if (!yT) return null;
        const rT = yT.element.deref();
        if (rT && wT.includes(rT)) return rT;
        if (null === yT.identity) return null;
        const xT = this.twins(wT, yT.identity);
        return null !== (NT = null !== (dT = xT[yT.ordinal]) && void 0 !== dT ? dT : xT[0]) && void 0 !== NT ? NT : null
      }
      twins(TT, wT) {
        return TT.filter((TT => wd(TT) === wT))
      }
    }
    var dd = NT(11402);
    const yd = () => {
        var TT, wT;
        return null !== (TT = null === (wT = (0, dd.h)()) || void 0 === wT ? void 0 : wT.root) && void 0 !== TT ? TT : null
      },
      rd = TT => TT ? {
        ...TT,
        root: yd()
      } : null;
    let xd = null,
      Yd = null,
      Gd = (0, mT.g)().menuNavigation,
      od = null;
    const Vd = new uT;
    let hd = null;
    oT.h.subscribe(mT.f, (() => {
      const TT = (0, mT.g)().menuNavigation;
      TT !== Gd && (Gd = TT, xd = null, Yd = null)
    }));
    const md = () => {
        var TT;
        return null !== (TT = xd) && void 0 !== TT ? TT : (0, mT.g)().menuNavigation
      },
      Wd = TT => {
        if (Sd()) {
          if (od = rd(TT), "hybrid" === md()) return Vd.lock(), void(Yd = Yd ? null : yd());
          xd = "focus" === md() ? "cursor" : "focus"
        }
      },
      Bd = () => {
        const TT = od;
        return od = null, TT
      };
    let Fd = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Rd = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const NT = Fd.root === TT,
          dT = NT ? Fd.firstSeenMs : wT,
          yT = Fd.has || wT - dT > 1e3;
        return (!NT || !yT || wT - Fd.atMs > 250) && (Fd = {
          root: TT,
          firstSeenMs: dT,
          atMs: wT,
          has: (0, QT.m)(TT)
        }), Fd.has
      },
      Sd = () => {
        const TT = yd();
        return null !== TT && Rd(TT)
      },
      Ad = () => {
        const TT = (0, dd.h)();
        return Yd && (null === TT || void 0 === TT ? void 0 : TT.root) !== Yd && (Yd = null), (TT => {
          let {
            mode: wT,
            hasLayer: NT,
            hasCandidates: dT,
            hybridCursorEngaged: yT
          } = TT;
          return NT ? "cursor" !== wT && dT() ? "hybrid" === wT && yT ? "cursor" : "focus" : "cursor" : null
        })({
          mode: md(),
          hasLayer: null !== TT,
          hasCandidates: () => null !== TT && Rd(TT.root),
          hybridCursorEngaged: null !== Yd
        })
      },
      Dd = () => "hybrid" === md() && Sd(),
      Md = "pad-focused";
    var ud = NT(6500),
      fd = NT(9081);
    const kd = "[data-pad-destructive]",
      Xd = `${kd}, [data-pad-back]`,
      Ud = TT => ({
        rect: TT.getBoundingClientRect(),
        destructive: TT.matches(kd),
        closes: null !== TT.closest("[data-pad-close-button]"),
        unavailable: TT.matches("[data-pad-unavailable]")
      }),
      ld = TT => {
        let {
          destructive: wT,
          closes: NT,
          unavailable: dT
        } = TT;
        return wT ? NT ? 2 : 3 : dT ? 1 : 0
      },
      bd = TT => {
        let wT = -1;
        for (let NT = 0; NT < TT.length; NT++) {
          if (wT < 0) {
            wT = NT;
            continue
          }
          const dT = TT[NT],
            yT = TT[wT];
          ld(dT) === ld(yT) ? lN(dT.rect, yT.rect) < 0 && (wT = NT) : ld(dT) < ld(yT) && (wT = NT)
        }
        return wT
      },
      gd = "[data-pad-tabs]",
      ed = "[data-pad-tab]",
      Ld = (TT, wT) => {
        const NT = TT.querySelector(`${ed}[data-pad-selected='true']`);
        return NT && wT.includes(NT) ? NT : null
      },
      Ed = (TT, wT) => {
        let NT = wT;
        for (let dT = wT.parentElement; dT && !dT.contains(TT); dT = dT.parentElement) NT = dT;
        return NT
      };
    class cd {
      constructor() {
        this.contentReturn = null
      }
      redirect(TT, wT, NT, dT) {
        var yT, rT;
        const xT = TT.closest(gd),
          YT = wT.closest(gd);
        var GT;
        if (YT && YT !== xT) return xT || (this.contentReturn = new WeakRef(TT)), null !== (GT = Ld(YT, NT)) && void 0 !== GT ? GT : wT;
        if (!xT || YT) return wT;
        const oT = Ed(TT, wT),
          VT = null === (yT = this.contentReturn) || void 0 === yT ? void 0 : yT.deref();
        return VT && oT.contains(VT) && NT.includes(VT) ? VT : null !== (rT = this.pickRegionStart(oT, bT(wT, "y", dT), NT)) && void 0 !== rT ? rT : wT
      }
      findTabContent(TT, wT, NT) {
        const dT = TT.closest(gd);
        if (!dT || !TT.matches(ed) || dT.contains(wT)) return null;
        const yT = wT.closest(gd);
        if (yT && Number(yT.dataset.padTabs) <= Number(dT.dataset.padTabs)) return null;
        const rT = Ed(TT, wT);
        return NT.some((TT => rT.contains(TT) && !TT.closest(Xd))) || !wT.closest(Xd) ? rT : null
      }
      pickContentStart(TT, wT, NT) {
        return this.contentReturn = null, this.pickRegionStart(TT, bT(TT, "y", NT), wT)
      }
      pickReplacedContentStart(TT, wT, NT, dT) {
        if (!wT.contains(TT)) return null;
        const yT = Ed(wT, TT),
          rT = NT.filter((TT => wT.contains(TT) && !yT.contains(TT) && !TT.closest(Xd)));
        return 0 === rT.length ? null : (this.contentReturn = null, this.pickRegionStart(wT, bT(rT[0], "y", dT), rT))
      }
      backToStrip(TT, wT, NT) {
        if (TT.closest(gd)) return null;
        const dT = PN(NT);
        for (const yT of NT.querySelectorAll(gd)) {
          if (Number(yT.dataset.padTabs) <= 1 || yT === dT) continue;
          const rT = Ld(yT, wT),
            xT = rT ? Ed(TT, yT).parentElement : null;
          if (rT && xT && xT !== NT && NT.contains(xT)) return this.contentReturn = new WeakRef(TT), rT
        }
        return null
      }
      pickRegionStart(TT, wT, NT) {
        const dT = cT(wT),
          yT = TT => {
            const wT = NT.filter((wT => TT.contains(wT) && !wT.closest(gd) && KT(wT.getBoundingClientRect(), dT))),
              yT = bd(wT.map(Ud));
            return yT >= 0 ? wT[yT] : null
          };
        for (const rT of (0, QT.j)(TT)) {
          const TT = yT(rT);
          if (TT) return TT
        }
        for (const rT of TT.querySelectorAll(gd)) {
          const TT = Ld(rT, NT);
          if (TT) return TT
        }
        return yT(TT)
      }
    }
    const Kd = "[data-pad-default-focus], .Dropdown-option.is-selected",
      jd = ".Dropdown-root.is-open > .Dropdown-menu",
      Pd = "[data-pad-no-step-in]",
      qd = "[data-pad-tabs]",
      zd = "[data-pad-press-area]",
      sd = TT => {
        let wT = TT;
        for (let NT = 0; wT && NT <= 4; NT++, wT = wT.parentElement) {
          const NT = wT.querySelector(".CircleInfo");
          if (NT) return wT === TT || wT.querySelectorAll(QT.b).length <= 1 ? NT : null;
          if (wT !== TT && wT.querySelectorAll(QT.b).length > 1) return null
        }
        return null
      },
      pd = (TT, wT, NT) => {
        (0, vT.l)(TT, wT, NT);
        const dT = null !== TT && void 0 !== TT && TT.isConnected ? sd(TT) : null,
          yT = sd(wT);
        dT !== yT && (0, vT.l)(dT, yT, yT ? (0, vT.s)(yT) : NT, {
          leaveBelow: TT,
          enterBelow: wT
        })
      },
      nd = TT => TT.getBoundingClientRect(),
      vd = (TT, wT, NT) => {
        const dT = new Set(NT);
        for (let yT = TT; yT; yT = yT === wT ? null : yT.parentElement)
          if (dT.has(yT)) return yT;
        return null
      },
      Jd = (TT, wT) => !TT.root || TT.root === wT || wT.matches(jd) && TT.root.contains(wT);
    const Od = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Nd, this.tabStripNav = new cd, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, FT.c)(BT.t), this.dpadRepeats = new Map(BT.F.map((TT => [TT, (0, FT.c)(BT.I)]))), this.stickRepeat = new BT.b((0, FT.c)(BT.kb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const TT = hT.d.register({
            name: "focus",
            isActive: () => (0, WT.h)() && "focus" === Ad(),
            onFrame: TT => {
              this.onFrame(TT)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: TT => (0, hT.h)(TT) || TT === (0, VT.m)("menuConfirm") && (0, vT.z)((0, WT.c)())
          }),
          wT = (0, dd.j)((TT => {
            const wT = (0, dd.m)(TT);
            null === TT.memoryKey && this.memory.forget(wT), wT === this.layerKey && (this.layerKey = null)
          }));
        let NT = -1 / 0;
        const dT = xT.e.onFrame((TT => {
            (0, WT.h)() || TT.timestampMs - NT < 100 || (NT = TT.timestampMs, (0, dd.h)())
          })),
          yT = TT => {
            TT.isTrusted && TT.target instanceof Element && xT.e.getActivePad() && this.noteChosenStop(TT.target)
          };
        return document.addEventListener("click", yT, !0), () => {
          TT(), wT(), dT(), document.removeEventListener("click", yT, !0), this.deactivate()
        }
      }
      noteChosenStop(TT) {
        var wT, NT;
        const dT = (0, dd.h)();
        if (!dT || !dT.root.contains(TT)) return;
        const yT = null !== (wT = null === (NT = TT.closest(".Dropdown-root")) || void 0 === NT ? void 0 : NT.querySelector(".Dropdown-control")) && void 0 !== wT ? wT : TT,
          rT = vd(yT, dT.root, this.getEnabledCandidates(dT.root));
        if (!rT) return;
        const xT = (0, dd.m)(dT.layer);
        xT === this.layerKey && dT.root === this.layerRoot || this.beginLayer(dT, xT), this.wasActive ? this.setFocus(rT, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = rT, this.lastFocusedCentre = (0, vT.s)(rT), this.rememberFocus(rT), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      notify() {
        for (const TT of this.listeners) TT()
      }
      deactivate() {
        var TT;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const TT of this.dpadRepeats.values()) TT.reset();
          this.stickRepeat.reset(), null !== (TT = this.focused) && void 0 !== TT && TT.isConnected && pd(this.focused, null, (0, vT.s)(this.focused)), this.notify()
        }
      }
      setFocus(TT) {
        var wT;
        let {
          scroll: NT = !0,
          byUser: dT = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (dT && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), TT === this.focused) return;
        const yT = null !== (wT = this.focused) && void 0 !== wT && wT.isConnected ? this.focused : null;
        if (this.focused = TT, TT) {
          NT && (TT.classList.add(Md), TT.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), dT && ((TT, wT) => {
            const NT = wT.closest("[data-pad-friends-column]");
            NT && TT && !NT.contains(TT) && (nN = new WeakRef(TT))
          })(yT, TT);
          const wT = (0, vT.s)(TT);
          this.lastFocusedCentre = wT, this.movedInLayer && this.rememberFocus(TT), pd(yT, TT, wT), "false" === TT.getAttribute("aria-pressed") && TT.closest("[data-pad-select-on-focus]") && (0, vT.d)(TT)
        } else yT && pd(yT, null, (0, vT.s)(yT));
        this.notify()
      }
      rememberFocus(TT) {
        const wT = this.layerRoot;
        this.layerKey && wT && this.memory.remember(this.layerKey, TT, wT, (() => this.getEnabledCandidates(wT)))
      }
      noteCursorActivation(TT) {
        const wT = (0, dd.h)();
        if (!wT || !wT.root.contains(TT)) return;
        const NT = this.getEnabledCandidates(wT.root),
          dT = new Set(NT);
        let yT = TT;
        for (; yT && !dT.has(yT);) yT = yT === wT.root ? null : yT.parentElement;
        if (!(yT instanceof HTMLElement)) return;
        const rT = (0, dd.m)(wT.layer);
        this.memory.enter(rT), this.memory.remember(rT, yT, wT.root, (() => NT))
      }
      notePageEnteredByCursor(TT) {
        return this.memory.enter(TT)
      }
      recallStop(TT, wT) {
        return this.findRemembered(TT, wT)
      }
      focusWhenFound(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: TT,
          untilMs: performance.now() + wT,
          holdWhile: NT
        }
      }
      getEnabledCandidates(TT) {
        return (0, QT.f)(TT).filter((TT => !(0, QT.v)(TT)))
      }
      onFrame(TT) {
        var wT;
        const NT = (0, dd.h)();
        if (!NT) return;
        const dT = null !== (wT = this.findOpenDropdown(NT)) && void 0 !== wT ? wT : NT,
          yT = performance.now(),
          rT = (0, dd.m)(dT.layer);
        if (rT !== this.layerKey || dT.root !== this.layerRoot) {
          const wT = this.focused;
          if (null !== this.layerKey && dT.root === this.layerRoot && wT && (0, QT.s)(wT, dT.root)) this.continueLayer(rT, wT), this.wasActive || this.resume(dT.root, yT);
          else {
            const wT = !this.wasActive && !TT.wokeDevice,
              xT = "death" === this.layerKind || wT,
              YT = this.enterLayer(dT, rT);
            "popup" !== dT.layer.kind || dT !== NT || YT ? "menu" === dT.layer.kind && xT && "inGame" === GT.b.get("gameState") && !(0, YN.d)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = yT + ud.c) : (this.pressGuardExtends = wT, this.pressGuardUntilMs = yT + (wT ? ud.c : xT ? 500 : 250))
          }
        } else this.wasActive || this.resume(dT.root, yT);
        if (this.layerKind = dT.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), TT.wokeDevice && this.focusPointedStop(dT.root), this.validateFocus(dT, yT), yT < this.pressGuardUntilMs && this.pressGuardExtends && (TT.wasPressed((0, VT.m)("menuConfirm")) || TT.wasPressed((0, VT.m)("menuBack"))) && (this.pressGuardUntilMs = yT + ud.c), yT >= this.pressGuardUntilMs && this.handleButtons(TT, dT)) return;
        const xT = "hybrid" === md();
        if (xT && (TT => {
            const wT = yd();
            return wT !== hd && (hd = wT, Vd.lock()), Vd.update(TT, (0, mT.g)().moveDeadzone)
          })(TT.leftStick)) return YT = this.getHandoff(), od = rd(YT), Yd = yd(), void hT.d.handOffHeldInput();
        var YT;
        this.handleDirections(TT, dT, yT, !xT), this.handleScroll(TT, dT)
      }
      findOpenDropdown(TT) {
        const wT = TT.root.querySelector(jd);
        if (!wT || !(0, QT.q)(wT)) return null;
        let NT = this.dropdownLayers.get(wT);
        return NT || (this.dropdownLayerCounter++, NT = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: TT.layer.kind,
          getRoot: () => wT,
          close: () => {
            (0, vT.j)(wT)
          },
          memoryKey: null
        }, this.dropdownLayers.set(wT, NT)), {
          layer: NT,
          root: wT,
          order: TT.order
        }
      }
      focusPointedStop(TT) {
        const wT = (0, WT.c)(),
          NT = wT ? document.elementFromPoint(wT.x, wT.y) : null;
        if (!NT || !TT.contains(NT)) return;
        const dT = vd(NT, TT, this.getEnabledCandidates(TT));
        dT && this.setFocus(dT, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(TT, wT) {
        const NT = this.beginLayer(TT, wT),
          dT = Bd();
        return dT && Jd(dT, TT.root) ? (this.takeOver(TT.root, dT, this.enteredLayerAtMs), NT) : (this.restoreLayerFocus(TT.root, NT), NT)
      }
      beginLayer(TT, wT) {
        return this.layerKey = wT, this.layerRoot = TT.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(wT)
      }
      restoreLayerFocus(TT, wT) {
        const NT = wT && this.layerKey ? this.findRemembered(TT, this.layerKey) : null;
        this.restoredFromMemory = null !== NT, this.setFocus(null !== NT && void 0 !== NT ? NT : this.pickInitial(TT, {
          waitForContent: !0
        }))
      }
      continueLayer(TT, wT) {
        this.layerKey = TT;
        const NT = this.memory.enter(TT);
        this.restoreOnFocusLoss = NT, this.movedInLayer && !NT && this.rememberFocus(wT)
      }
      resume(TT, wT) {
        var NT;
        const dT = Bd();
        dT && Jd(dT, TT) ? this.takeOver(TT, dT, wT) : null !== (NT = this.focused) && void 0 !== NT && NT.isConnected && pd(null, this.focused, (0, vT.s)(this.focused))
      }
      pickPreferred(TT) {
        var wT;
        return null !== (wT = this.layerKey ? this.findRemembered(TT, this.layerKey) : null) && void 0 !== wT ? wT : this.pickInitial(TT, {
          waitForContent: !0
        })
      }
      findRemembered(TT, wT) {
        return this.memory.has(wT) ? this.memory.recall(wT, this.getEnabledCandidates(TT)) : null
      }
      getHandoff() {
        var TT, wT, NT;
        const dT = null !== (TT = this.focused) && void 0 !== TT && TT.isConnected ? this.focused : null,
          yT = null !== (wT = this.layerRoot) && void 0 !== wT && wT.isConnected ? this.layerRoot : null;
        return {
          point: dT ? (0, vT.s)(dT) : null !== (NT = this.lastFocusedCentre) && void 0 !== NT ? NT : this.getLayerStartPoint(yT),
          element: dT,
          direction: null
        }
      }
      getLayerStartPoint(TT) {
        if (!TT) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const wT = this.pickInitial(TT, {
          includeDisabled: !0
        });
        return (0, vT.s)(null !== wT && void 0 !== wT ? wT : TT)
      }
      takeOver(TT, wT, NT) {
        const {
          element: dT,
          direction: yT,
          point: rT
        } = wT, xT = dT instanceof HTMLElement && (0, QT.s)(dT, TT) ? dT : null;
        if (!yT) {
          const wT = this.focused;
          return xT ? this.setFocus(xT, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(TT, rT), void(this.focused && this.focused === wT && this.focused.isConnected && pd(null, this.focused, (0, vT.s)(this.focused)))
        }
        if (this.dpadRepeats.get(yT).update(!0, NT), xT) return this.setFocus(xT, {
          scroll: !1,
          byUser: !0
        }), void this.move(TT, yT, NT, !0);
        const YT = this.getEnabledCandidates(TT),
          GT = YT.map(nd),
          oT = MN(new DOMRect(rT.x, rT.y, 0, 0), GT, yT),
          VT = oT >= 0 ? oT : UN(rT, GT);
        this.setFocus(VT >= 0 ? YT[VT] : this.pickInitial(TT), {
          byUser: !0
        })
      }
      focusNearest(TT, wT) {
        const NT = this.getEnabledCandidates(TT),
          dT = UN(wT, NT.map(nd));
        this.setFocus(dT >= 0 ? NT[dT] : this.pickInitial(TT), {
          byUser: !0
        })
      }
      pickDefault(TT) {
        let {
          includeDisabled: wT = !1,
          exclude: NT = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const dT = [...TT.querySelectorAll(Kd)].filter((dT => (null === NT || void 0 === NT || !NT.has(dT)) && (wT ? (0, QT.y)(dT, TT) : (0, QT.s)(dT, TT)))),
          yT = bd(dT.map(Ud));
        return yT >= 0 ? dT[yT] : null
      }
      pickNewAreaStart(TT, wT) {
        const NT = [...TT.querySelectorAll(zd)].filter(QT.q);
        for (const dT of [...(0, QT.j)(TT), ...NT]) {
          if (wT.has(dT)) continue;
          const TT = this.getEnabledCandidates(dT),
            NT = bd(TT.map(Ud));
          if (NT >= 0) return TT[NT]
        }
        return null
      }
      pickInitial(TT) {
        let {
          includeDisabled: wT = !1,
          waitForContent: NT = !1,
          enteredAtMs: dT = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const yT = this.pickDefault(TT, {
          includeDisabled: wT
        });
        if (yT) return yT;
        const rT = TT => wT ? (0, QT.f)(TT) : this.getEnabledCandidates(TT);
        let xT = [];
        for (const mT of (0, QT.j)(TT))
          if (xT = rT(mT), xT.length > 0) break;
        if (0 === xT.length) {
          if (NT && performance.now() - dT < 1e4 && (0, QT.o)(TT)) return null;
          xT = rT(TT)
        }
        const YT = xT.map(nd),
          GT = cT(null),
          oT = xT.filter(((TT, wT) => KT(YT[wT], GT))),
          VT = oT.length > 0 ? oT : xT,
          hT = bd(VT.map(Ud));
        return hT >= 0 ? VT[hT] : null
      }
      validateFocus(TT, wT) {
        if (this.pendingFocus) {
          var NT, dT;
          const yT = this.pendingFocus.find();
          if (yT && (0, QT.s)(yT, TT.root)) return this.pendingFocus = null, void this.setFocus(yT, {
            byUser: !0
          });
          wT > this.pendingFocus.untilMs && (null === (NT = (dT = this.pendingFocus).holdWhile) || void 0 === NT || !NT.call(dT)) && (this.pendingFocus = null)
        }
        const yT = this.focused,
          rT = !!yT && (0, QT.s)(yT, TT.root);
        if (!(!rT && yT && yT === this.lastActivated && wT - this.lastActivatedAtMs < 5e3 && TT.root.contains(yT) && (0, QT.q)(yT) && (0, QT.v)(yT))) {
          if (!rT && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = wT, void this.restoreLayerFocus(TT.root, !0);
          if ((!rT || !this.movedInLayer && !this.scrolledInLayer) && !(wT - this.lastRefocusCheckMs < (rT ? 200 : 50)))
            if (this.lastRefocusCheckMs = wT, rT) {
              const NT = wT - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(TT.root) : null,
                dT = null !== NT && void 0 !== NT ? NT : this.restoredFromMemory ? null : this.pickDefault(TT.root);
              dT && dT !== yT && this.setFocus(dT)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const wT = this.pendingFocus;
                return this.focusNearest(TT.root, this.lastFocusedCentre), void(this.pendingFocus = wT)
              }
              this.setFocus(this.pickPreferred(TT.root))
            }
        }
      }
      handleButtons(TT, wT) {
        if (TT.wasPressed((0, VT.m)("menuToggleCursor"))) return Wd(this.getHandoff()), !0;
        if (TT.wasPressed((0, VT.m)("menuBack"))) {
          const TT = (0, vT.j)(wT.root);
          return TT ? this.setFocus(TT, {
            byUser: !0
          }) : vN(this, wT.root) || ((0, vT.e)(wT.root) ? this.returnToOpener(wT.root) : this.backToStrip(wT.root) || (0, dd.e)()), !0
        }
        const NT = (0, VT.m)("menuConfirm");
        var dT, yT;
        TT.wasPressed(NT) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (dT = null === (yT = this.focused) || void 0 === yT ? void 0 : yT.getAttribute("data-pad-repeat")) && void 0 !== dT ? dT : null, this.confirmRepeated = TT.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (TT.wasReleased(NT)) {
          const TT = this.confirmPressedOn;
          if (this.confirmPressedOn = null, TT && !this.confirmRepeated && TT === this.focused && TT.isConnected && !(0, QT.v)(TT)) {
            const NT = TT.matches("[data-pad-tab]") ? TT.closest(qd) : null;
            NT ? this.enterTab(TT, NT, wT.root, performance.now()) : this.activate(TT)
          }
          return !0
        }
        return this.repeatConfirm(TT, NT), Td(this, TT, wT)
      }
      repeatConfirm(TT, wT) {
        const NT = this.confirmPressedOn;
        NT && null !== this.confirmRepeatKey && TT.isHeld(wT) && (NT === this.focused && NT.isConnected && !(0, QT.v)(NT) && NT.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? NT.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(NT)) : this.confirmRepeatKey = null)
      }
      backToStrip(TT) {
        const wT = this.focused;
        if (!(0, mT.g)().menuBackToCategories) return !1;
        const NT = null !== wT && void 0 !== wT && wT.isConnected ? this.tabStripNav.backToStrip(wT, this.getEnabledCandidates(TT), TT) : null;
        return NT && this.setFocus(NT, {
          byUser: !0
        }), null !== NT
      }
      returnToOpener(TT) {
        const wT = this.lastActivatedKey;
        wT && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var NT;
          return null !== (NT = this.getEnabledCandidates(TT).find((TT => (0, vT.t)(TT) === wT))) && void 0 !== NT ? NT : null
        })))
      }
      activate(TT) {
        var wT;
        if ((0, fd.d)(TT) || (0, vT.w)(TT)) return;
        this.lastActivatedKey = null !== (wT = (0, vT.t)(TT)) && void 0 !== wT ? wT : this.lastActivatedKey, this.lastActivated = TT, this.lastActivatedAtMs = performance.now(), this.rememberFocus(TT);
        const NT = this.layerRoot;
        if (NT) {
          const wT = new Set(NT.querySelectorAll(Kd)),
            dT = new Set(NT.querySelectorAll(`[data-pad-initial-area], ${zd}`)),
            yT = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var yT;
            return (0, QT.s)(TT, NT) ? null : null !== (yT = this.pickDefault(NT, {
              exclude: wT
            })) && void 0 !== yT ? yT : this.pickNewAreaStart(NT, dT)
          }), 5e3, (() => TT.isConnected && (0, QT.v)(TT) && performance.now() - yT < 6e4))
        }(0, vT.d)(TT), (0, vT.g)(TT)
      }
      handleDirections(TT, wT, NT, dT) {
        const yT = EN(wT.layer.kind) ? (0, VT.m)("chat") : null;
        for (const YT of BT.F) {
          this.dpadRepeats.get(YT).update(TT.isHeld(YT), NT) && (YT !== yT || TT.wasPressed(YT)) && this.move(wT.root, YT, NT, !0)
        }
        const rT = dT ? (0, BT.h)(TT.leftStick, (0, mT.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          xT = this.stickRepeat.update((0, BT.mb)(rT), NT);
        if (xT && this.move(wT.root, xT, NT, !0), this.retryMove && NT >= this.retryMove.atMs) {
          const {
            direction: TT
          } = this.retryMove;
          this.retryMove = null, this.move(wT.root, TT, NT, !1)
        }
      }
      move(TT, wT, NT, dT) {
        var yT;
        let rT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (yT = this.tabOpenWait) || void 0 === yT ? void 0 : yT.wait) && wT === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const xT = this.focused;
        if (!xT || !xT.isConnected) {
          const wT = this.pickInitial(TT);
          return void(wT && this.setFocus(wT, {
            byUser: !0
          }))
        }
        const YT = "Left" === wT || "Right" === wT,
          GT = YT ? (0, fd.d)(xT) : null;
        if (GT) return void GT.adjust("Left" === wT ? -1 : 1);
        const oT = TT => null !== TT.closest("[data-pad-friends-column]"),
          VT = oT(xT),
          hT = nd(xT),
          mT = YT || xT.closest(qd) ? null : (TT => {
            const wT = new Map;
            return NT => {
              const dT = NT.closest(qd);
              if (!dT) return !1;
              let yT = wT.get(dT);
              if (void 0 === yT) {
                const NT = nd(dT);
                yT = DN(TT, NT) && (NT.right <= TT.left || NT.left >= TT.right), wT.set(dT, yT)
              }
              return yT
            }
          })(hT),
          WT = null !== xT.closest(Pd),
          BT = this.getEnabledCandidates(TT).filter((TT => TT !== xT && (YT || oT(TT) === VT) && !(null !== mT && void 0 !== mT && mT(TT)) && (WT || !TT.closest(Pd)))),
          FT = BT.map(nd),
          RT = bT(xT, "y", TT),
          ST = cT(RT);
        if (!rT && !KT(hT, ST)) {
          const TT = BT.filter(((TT, wT) => KT(FT[wT], ST)));
          if (TT.length > 0) {
            const wT = {
              x: ST.left + ST.width / 2,
              y: ST.top + ST.height / 2
            };
            return void this.setFocus(TT[UN(wT, TT.map(nd))], {
              byUser: !0
            })
          }
        }
        const AT = YT ? ((TT, wT, NT) => {
            const dT = nd(TT),
              yT = TT.closest(qd),
              rT = yT ? nd(yT) : null;
            return wT.map(((wT, xT) => {
              const YT = NT[xT];
              if (YT.bottom > dT.top && YT.top < dT.bottom) return !0;
              const GT = wT.closest(qd);
              if (yT && rT) return GT !== yT && (null !== GT || YT.bottom <= rT.top || YT.top >= rT.bottom);
              if (GT) return !DN(dT, nd(GT));
              let oT = TT;
              for (let NT = TT.parentElement; NT && !NT.contains(wT); NT = NT.parentElement) oT = NT;
              const VT = nd(oT);
              return YT.right > VT.left && YT.left < VT.right
            }))
          })(xT, BT, FT) : void 0,
          DT = YT && !xT.closest(qd) ? (TT => TT.map((TT => !TT.closest(Xd))))(BT) : void 0,
          MT = ((TT, wT) => {
            const NT = [];
            for (let yT = TT; yT; yT = yT.parentElement) NT.push(yT);
            const dT = new Map;
            return NT.forEach(((TT, wT) => {
              dT.set(TT, NT.length - 1 - wT)
            })), wT.map((TT => {
              for (let wT = TT; wT; wT = wT.parentElement) {
                const TT = dT.get(wT);
                if (void 0 !== TT) return TT
              }
              return -1
            }))
          })(xT, BT),
          uT = YT ? "x" : "y",
          fT = bT(xT, uT, TT);
        let kT = MN(hT, FT, wT, MT, AT, DT);
        if (kT >= 0 && fT && !fT.contains(BT[kT])) {
          const TT = BT.flatMap(((TT, wT) => fT.contains(TT) ? [wT] : [])),
            NT = wT => wT && TT.map((TT => wT[TT])),
            dT = MN(hT, TT.map((TT => FT[TT])), wT, TT.map((TT => MT[TT])), NT(AT), NT(DT));
          kT = dT >= 0 ? TT[dT] : kT
        }
        if (kT >= 0) return void this.moveTo(xT, BT[kT], BT, TT, wT, rT);
        if (!dT) return;
        const XT = "Right" === wT || "Down" === wT ? 1 : -1;
        if (fT && ET(fT, uT, XT)) {
          const TT = "y" === uT ? fT.clientHeight : fT.clientWidth;
          iT(fT, uT, XT * TT * .5), this.retryMove = {
            direction: wT,
            atMs: NT + 80
          }
        }
      }
      moveTo(TT, wT, NT, dT, yT, rT) {
        const xT = this.tabStripNav.findTabContent(TT, wT, NT);
        xT && "true" !== TT.dataset.padSelected ? this.openTab(TT, xT, dT, yT) : rT && !xT || this.setFocus(this.tabStripNav.redirect(TT, wT, NT, dT), {
          byUser: !0
        })
      }
      openTab(TT, wT, NT, dT) {
        const yT = wT.parentElement;
        (0, vT.d)(TT), this.focusWhenFound((() => "true" !== TT.dataset.padSelected ? null : wT.isConnected ? this.tabStripNav.pickContentStart(wT, this.getEnabledCandidates(NT), NT) : yT ? this.tabStripNav.pickReplacedContentStart(TT, yT, this.getEnabledCandidates(NT), NT) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: dT
        }
      }
      enterTab(TT, wT, NT, dT) {
        this.move(NT, (TT => {
          const wT = [...TT.querySelectorAll(ed)].filter((wT => wT.closest(gd) === TT));
          if (wT.length >= 2) {
            const TT = wT[0].getBoundingClientRect(),
              NT = wT[1].getBoundingClientRect();
            return Math.abs(NT.top - TT.top) > Math.abs(NT.left - TT.left) ? "Right" : "Down"
          }
          const NT = TT.getBoundingClientRect();
          return NT.height > NT.width ? "Right" : "Down"
        })(wT), dT, !1, !0), this.focused !== TT || this.pendingFocus || this.activate(TT)
      }
      handleScroll(TT, wT) {
        const NT = (0, BT.h)(TT.rightStick, .2);
        if (0 === NT.x && 0 === NT.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const dT = TT.dtMs / 1e3;
        for (const rT of ["x", "y"]) {
          var yT;
          const TT = NT[rT];
          if (0 === TT) continue;
          const xT = null !== (yT = bT(this.focused, rT, wT.root)) && void 0 !== yT ? yT : eT(wT.root, rT);
          if (!xT) continue;
          const YT = Math.sign(TT) * TT * TT * 1500 * dT + this.scrollRemainder[rT],
            GT = Math.trunc(YT);
          this.scrollRemainder[rT] = YT - GT, 0 !== GT && (iT(xT, rT, GT), this.scrolledInLayer = !0)
        }
      }
    };
    var Cd = NT(10922);
    var Zd = NT(11405),
      Id = NT(11413);
    const td = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Qd = {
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
          ...td,
          minIntervalMs: 1e3
        },
        preview: {
          ...td,
          minIntervalMs: 0
        }
      };
    const Hd = new class {
        constructor(TT) {
          this.deps = TT, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = TT => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", TT))
          }
        }
        play(TT, wT) {
          const NT = Qd[TT];
          if (!this.deps.isVibrationOn() || NT.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const dT = this.lastPlayedMs[TT];
          if (void 0 !== dT && wT - dT < NT.minIntervalMs) return !1;
          const yT = this.deps.getActuator();
          if (!yT) return !1;
          this.lastPlayedMs[TT] = wT;
          const {
            duration: rT,
            strongMagnitude: xT,
            weakMagnitude: YT
          } = NT;
          try {
            yT.playEffect("dual-rumble", {
              duration: rT,
              strongMagnitude: xT,
              weakMagnitude: YT
            }).catch(this.logFailure)
          } catch (GT) {
            this.logFailure(GT)
          }
          return !0
        }
      }({
        getActuator: () => (TT => {
          const wT = null === TT || void 0 === TT ? void 0 : TT.vibrationActuator;
          return "function" === typeof(null === wT || void 0 === wT ? void 0 : wT.playEffect) ? wT : null
        })(xT.e.getActiveGamepad()),
        isVibrationOn: () => (0, mT.g)().vibration,
        isPadInUse: WT.h
      }),
      Ty = TT => {
        Hd.play(TT, performance.now())
      };
    var wy = NT(10930),
      Ny = NT(5512),
      dy = NT(768),
      yy = NT(46),
      ry = NT(1205);
    class xy {
      constructor(TT) {
        this.deps = TT
      }
      check() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const wT = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!wT) return "skipped";
        const NT = TT ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === NT || this.deps.readReportedVisitId() === NT ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(NT), this.deps.Kh(wT, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Yy = "controllerUsageReportedVisit";
    var Gy = NT(1720),
      oy = NT(2230),
      Vy = NT(1826),
      hy = NT(1475);
    const my = TT => ({
        translationKey: `controller:${TT}`
      }),
      Wy = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: my("padButtonView"),
        Menu: my("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: my("padButtonDpadUp"),
        Down: my("padButtonDpadDown"),
        Left: my("padButtonDpadLeft"),
        Right: my("padButtonDpadRight"),
        Home: my("padButtonHome"),
        LeftStick: my("padButtonLeftStick"),
        RightStick: my("padButtonRightStick")
      },
      By = {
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
          View: my("padButtonCreate"),
          Menu: my("padButtonOptions")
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
      Fy = (TT, wT) => {
        var NT;
        const dT = null !== (NT = By[TT][wT]) && void 0 !== NT ? NT : Wy[wT];
        return "string" === typeof dT ? dT : (0, yT.A)(hy.f.get().getCurrentLanguageCode(), dT.translationKey)
      },
      Ry = TT => {
        let {
          glyph: wT,
          family: NT,
          className: dT
        } = TT;
        const yT = (0, WT.A)(),
          rT = null !== NT && void 0 !== NT ? NT : yT,
          xT = (0, wy.g)(rT, wT);
        return (0, zT.jsx)("span", {
          className: qT()("ControllerGlyph", dT),
          role: "img",
          "aria-label": Fy(rT, wT),
          style: {
            "--pad-glyph-mask": `url(${xT})`,
            "--pad-glyph-aspect": (0, wy.d)(rT, wT)
          }
        })
      };
    var Sy = NT(2445);
    const Ay = TT => {
      let {
        action: wT
      } = TT;
      const {
        t: NT
      } = (0, yT.G)();
      switch (wT.kind) {
        case "reload":
          return (0, zT.jsx)("span", {
            children: NT("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, zT.jsx)(Sy.d, {
            text: wT.description ? [{
              icon: wT.icon
            }, ` ${wT.description}`] : [{
              icon: wT.icon
            }]
          });
        case "touchButton":
          return (0, zT.jsx)(Sy.d, {
            text: wT.label
          })
      }
    };
    var Dy = NT(11416);
    const My = TT => {
      let {
        hold: wT
      } = TT;
      return (0, zT.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${wT.holdMs}ms`
        },
        children: (0, zT.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, wT.id)
    };
    var uy = NT(11435),
      fy = NT(11444),
      ky = NT(11452),
      Xy = NT(11426);
    const Uy = () => {
        const {
          gameState: TT
        } = (0, GT.i)(["gameState"]), wT = (0, WT.y)(), [dT, yT] = (0, jT.useState)(!1), [rT, xT] = (0, jT.useState)(!1);
        return (0, jT.useEffect)((() => {
          "inGame" === TT && yT(!0)
        }), [TT]), (0, jT.useEffect)((() => {
          if (!dT) return;
          let TT = null,
            wT = !1;
          return Promise.all([NT.e(97), NT.e(119), NT.e(322), NT.e(323), NT.e(118), NT.e(293), NT.e(155)]).then((() => NT(41828))).then((TT => TT.startWasmPadGameplay)).then((NT => {
            wT || (TT = NT())
          })).catch((TT => {
            console.error("Pad gameplay failed to load", TT), wT || xT(!0)
          })), () => {
            var NT;
            wT = !0, null === (NT = TT) || void 0 === NT || NT()
          }
        }), [dT]), (0, jT.useEffect)((() => {
          rT && wT && (xT(!1), Gy.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((TT => {
            !0 === TT && (0, oy.reloadBloxd)()
          })))
        }), [rT, wT]), (0, zT.jsxs)(zT.Fragment, {
          children: [(0, zT.jsx)(ly, {}), (0, zT.jsx)(by, {}), (0, zT.jsx)(gy, {})]
        })
      },
      ly = () => {
        const {
          t: TT
        } = (0, yT.G)(), wT = (0, WT.y)(), {
          gameState: NT,
          isUiHidden: dT
        } = (0, GT.i)(["gameState", "isUiHidden"]), {
          hideButtonHints: rT
        } = (0, mT.q)(), xT = (0, Dy.k)(), YT = (0, Dy.o)(), [oT, hT] = (0, jT.useState)(ky.e);
        return (0, Vy.i)(Xy.q, hT), !wT || rT || dT || "inGame" !== NT || !xT && !oT ? null : (0, zT.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [xT && (0, zT.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, zT.jsx)(Ry, {
              glyph: (0, VT.m)("actionButton")
            }), (0, zT.jsx)(Ay, {
              action: xT
            }), YT && (0, zT.jsx)("span", {
              className: "PadActionHintMore",
              children: TT("controller:gameplayActionWheelHint")
            })]
          }), oT && (0, zT.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, zT.jsx)(Ry, {
              glyph: (0, VT.m)("pickBlock")
            }), (0, zT.jsx)("span", {
              children: TT("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      by = () => {
        const {
          t: TT
        } = (0, yT.G)(), wT = (0, WT.y)(), {
          gameState: NT,
          isUiHidden: dT
        } = (0, GT.i)(["gameState", "isUiHidden"]), [rT, xT] = (0, jT.useState)(uy.e);
        return (0, Vy.i)(Xy.n, xT), wT && !dT && "inGame" === NT && rT ? (0, zT.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, zT.jsx)("span", {
            children: TT("controller:gameplayDropStack")
          }), (0, zT.jsx)(My, {
            hold: rT
          })]
        }) : null
      },
      gy = () => {
        const {
          t: TT
        } = (0, yT.G)(), wT = (0, WT.y)(), {
          gameState: NT,
          isUiHidden: dT
        } = (0, GT.i)(["gameState", "isUiHidden"]), {
          hideButtonHints: rT
        } = (0, mT.q)(), [xT, YT] = (0, jT.useState)(fy.b);
        return (0, Vy.i)(Xy.m, YT), wT && !dT && "inGame" === NT && xT ? (0, zT.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!rT && (0, zT.jsx)(Ry, {
            glyph: (0, VT.m)("attack")
          }), (0, zT.jsx)("span", {
            children: TT("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var ey = NT(11458),
      Ly = NT(2517),
      Ey = NT(4081),
      iy = NT(10902);
    const cy = TT => TT && !(0, ey.c)(Ly.b.get("shopInfo")),
      Ky = () => {
        const TT = "inGame" === (0, GT.i)(["gameState"]).gameState;
        return (0, Ey.h)("shopInfo", (() => {
          (0, iy.h)(cy(TT))
        })), (0, jT.useEffect)((() => {
          (0, iy.h)(cy(TT))
        }), [TT]), null
      },
      jy = () => {
        const {
          t: TT
        } = (0, yT.G)(), {
          hideButtonHints: wT
        } = (0, mT.q)();
        (0, WT.A)();
        const NT = (0, zw.l)();
        return (0, jT.useEffect)((() => (() => {
          const TT = hT.d.register({
              name: "inventory",
              isActive: rN.isActive,
              onFrame: rN.onFrame,
              onDeactivate: rN.onDeactivate,
              wakePressActs: rN.wakePressActs
            }),
            wT = TT => {
              rN.noteRealPointer(TT), rN.shouldBlockRealPointer(TT) && TT.stopPropagation()
            };
          for (const xT of xN) window.addEventListener(xT, wT, !0);
          const NT = (0, tT.h)((() => {
              "inventory" !== hT.d.getActiveConsumerName() && rN.forgetSurface()
            })),
            dT = TT => {
              const wT = TT.target;
              (0, WT.h)() && (0, CT.e)(wT) && wT.closest(uw) && (0, tT.f)() && (0, tT.o)(wT)
            };
          document.addEventListener("focusout", dT, !0);
          const {
            invalidate: yT,
            onScroll: rT
          } = rN.targets;
          return document.addEventListener("scroll", rT, !0), window.addEventListener("resize", yT), () => {
            TT(), NT();
            for (const TT of xN) window.removeEventListener(TT, wT, !0);
            document.removeEventListener("scroll", rT, !0), document.removeEventListener("focusout", dT, !0), window.removeEventListener("resize", yT), rN.targets.disconnect()
          }
        })()), []), (0, zT.jsxs)(zT.Fragment, {
          children: [(0, zT.jsx)(nT, {
            placer: rN.ring,
            className: "InventorySlotCursorRing"
          }), NT.showing && !wT && (0, zT.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: IT(NT).map((wT => {
              let {
                actions: dT,
                labelKey: yT
              } = wT;
              return (0, zT.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [dT.map((TT => (0, zT.jsx)(Ry, {
                  glyph: (0, VT.m)(TT)
                }, TT))), (0, zT.jsx)("span", {
                  children: TT(`controller:${yT}`)
                }), "inventoryDrop" === yT && NT.dropStackHold && (0, zT.jsx)(My, {
                  hold: NT.dropStackHold
                })]
              }, yT)
            }))
          })]
        })
      },
      Py = [{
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
      qy = TT => Array.from(TT).map((TT => ({
        type: "char",
        char: TT,
        width: 1
      }))),
      zy = function(TT) {
        return {
          type: "command",
          command: TT,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      sy = [zy("page", 2), zy("otherPage"), zy("caretLeft"), zy("space", 3), zy("caretRight"), zy("close", 1.5), zy("submit", 1.5)],
      ay = [zy("page", 2), zy("otherPage"), zy("caretLeft"), zy("space", 2), zy("caretRight"), zy("newline"), zy("close", 1.5), zy("submit", 1.5)],
      py = [
        [...qy("1234567890"), zy("backspace")], qy("qwertyuiop/"), qy("asdfghjkl'?"), [zy("shift", 2), ...qy("zxcvbnm,.")]
      ],
      ny = [
        [...qy("1234567890"), zy("backspace")], qy("!@#$%^&*()/"), qy('-_=+[]{};:"'), qy("~`|\\<>'\u20ac\xa3,.")
      ],
      vy = {
        letters: py,
        accents: [
          [...qy("1234567890"), zy("backspace")], qy("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), qy("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [zy("shift", 2), ...qy("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: ny
      },
      Jy = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Oy = (TT, wT) => "letters" === TT ? wT ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === TT ? "symbols" : "accents"
      },
      Cy = function(TT, wT) {
        const NT = ((TT, wT) => [...vy[TT], wT ? ay : sy])(TT, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === wT) return NT;
        const dT = Math.min(2, Zy(NT[0]) / wT);
        return [Array.from({
          length: wT
        }, ((TT, wT) => ({
          type: "phrase",
          phraseIndex: wT,
          width: dT
        }))), ...NT]
      },
      Zy = TT => TT.reduce(((TT, wT) => TT + wT.width), 0),
      Iy = TT => Math.max(...TT.map(Zy)),
      ty = (TT, wT) => {
        const NT = TT[wT.row];
        let dT = (Iy(TT) - Zy(NT)) / 2;
        for (let yT = 0; yT < wT.col; yT++) dT += NT[yT].width;
        return dT + NT[wT.col].width / 2
      },
      Qy = (TT, wT, NT) => {
        let dT = 0,
          yT = 1 / 0;
        for (let rT = 0; rT < TT[wT].length; rT++) {
          const xT = Math.abs(ty(TT, {
            row: wT,
            col: rT
          }) - NT);
          xT < yT - 1e-9 && (dT = rT, yT = xT)
        }
        return dT
      },
      Hy = (TT, wT) => {
        const NT = Math.max(0, Math.min(TT.length - 1, wT.row));
        return {
          row: NT,
          col: Math.max(0, Math.min(TT[NT].length - 1, wT.col))
        }
      },
      Tr = (TT, wT, NT) => "once" === TT && wT - NT <= 400 ? "caps" : "off" === TT ? "once" : "off",
      wr = (TT, wT) => "once" === TT && (TT => TT.toLowerCase() !== TT.toUpperCase())(wT) ? "off" : TT,
      Nr = (TT, wT, NT) => {
        if ("symbols" === wT || "off" === NT) return TT;
        const dT = TT.toUpperCase();
        return 1 === dT.length ? dT : TT
      };
    var dr = NT(11318),
      yr = NT(11470);
    const rr = {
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
      xr = ["YY", "nameTag"],
      Yr = TT => {
        const wT = TT.target instanceof HTMLTextAreaElement && !xr.includes(TT.kind);
        return Cy(TT.page, "chat" === TT.kind ? yr.e.length : 0, wT)
      },
      Gr = TT => {
        const wT = TT.getBoundingClientRect(),
          NT = window.innerHeight,
          dT = wT.top + wT.height / 2 < NT / 2 ? "bottom" : "top",
          yT = "bottom" === dT ? NT - wT.bottom - 6 : wT.top - 6;
        return {
          placement: dT,
          maxHeightPx: Math.min(.46 * NT, Math.max(.3 * NT, yT))
        }
      },
      or = TT => {
        (0, gN.i)(TT) ? (0, gN.e)().close(): (Od.noteChosenStop(TT), TT.blur())
      };
    class Vr {
      constructor(TT) {
        this.host = TT, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(TT, wT) {
        this.phraseTexts = TT, this.phrasesFill = wT
      }
      pressKey(TT) {
        const wT = this.host.getState(),
          NT = Yr(wT),
          dT = NT[TT.row][TT.col];
        this.host.setState({
          ...wT,
          focus: TT,
          preferredX: ty(NT, TT)
        }), "char" === dT.type ? this.typeChar(dT.char) : "command" === dT.type ? this.runCommand(dT.command) : this.sendPhrase(dT.phraseIndex)
      }
      runCommand(TT) {
        const wT = this.host.getState();
        switch (TT) {
          case "backspace":
            (0, CT.b)(wT.target);
            break;
          case "space":
            (0, CT.c)(wT.target, " ");
            break;
          case "newline":
            (0, CT.c)(wT.target, "\n");
            break;
          case "caretLeft":
            (0, CT.h)(wT.target, -1);
            break;
          case "caretRight":
            (0, CT.h)(wT.target, 1);
            break;
          case "shift": {
            const TT = performance.now();
            this.host.setState({
              ...wT,
              shift: Tr(wT.shift, TT, this.lastShiftPressMs)
            }), this.lastShiftPressMs = TT;
            break
          }
          case "page":
          case "otherPage": {
            const NT = Oy(wT.page, wT.accentsFirst)[TT];
            this.host.setState({
              ...wT,
              page: NT,
              focus: Hy(Yr({
                ...wT,
                page: NT
              }), wT.focus)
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
            (0, gN.i)(wT.target) && (0, gN.e)().selectNextChannel()
        }
      }
      submit() {
        var TT, wT;
        const {
          target: NT
        } = this.host.getState();
        this.host.hide(), (0, gN.i)(NT) ? (0, gN.e)().submit() : (Od.noteChosenStop(NT), null === (TT = (wT = (0, gN.g)(NT)).submit) || void 0 === TT || TT.call(wT), document.activeElement === NT && NT.blur())
      }
      close() {
        const {
          target: TT
        } = this.host.getState();
        this.host.hide(), or(TT)
      }
      typeChar(TT) {
        const {
          target: wT,
          page: NT,
          shift: dT
        } = this.host.getState();
        (0, CT.c)(wT, Nr(TT, NT, dT)), this.host.setState({
          ...this.host.getState(),
          shift: wr(dT, TT)
        })
      }
      sendPhrase(TT) {
        if (this.phrasesFill) {
          const {
            target: wT
          } = this.host.getState(), NT = this.phraseTexts[TT];
          NT && (wT.setSelectionRange(0, wT.value.length), (0, CT.c)(wT, NT))
        } else yr.h.claim(performance.now()) && (this.host.hide(), (0, gN.e)().sendLine(this.phraseTexts[TT]))
      }
    }
    var hr = NT(11337);
    const mr = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Wr = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Br {
      constructor(TT, wT) {
        this.host = TT, this.editor = wT, this.lastDirection = null, this.navRepeat = new BT.b((0, FT.c)(mr)), this.commandRepeats = new Map(Py.filter((TT => {
          let {
            repeats: wT
          } = TT;
          return wT
        })).map((TT => {
          let {
            command: wT
          } = TT;
          return [wT, (0, FT.c)(Wr)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const TT of this.commandRepeats.values()) TT.reset()
      }
      onVisibleFrame(TT) {
        const wT = performance.now();
        for (const {
            command: yT,
            action: rT
          }
          of Py) {
          const NT = (0, VT.m)(rT),
            dT = this.commandRepeats.get(yT);
          if ((dT ? dT.update(TT.isHeld(NT), wT) : TT.wasPressed(NT)) && (this.editor.runCommand(yT), !this.host.getState().visible)) return
        }
        if (TT.wasPressed((0, VT.m)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const NT = this.readNavDirection(TT);
        this.lastDirection = NT;
        const dT = this.navRepeat.update(NT, wT);
        dT && this.navigate(dT)
      }
      onHiddenFrame(TT, wT) {
        var NT;
        if (TT.wasPressed((0, VT.m)("keyboardClose"))) return void or(wT);
        const dT = (0, VT.m)("keyboardType");
        if (TT.wasPressed(dT)) return hT.d.consumeButton(dT), void this.host.open(wT);
        const yT = this.readNavDirection(TT),
          rT = null !== yT && yT !== this.lastDirection;
        if (this.lastDirection = yT, !rT || (0, gN.i)(wT)) return;
        const xT = (null === (NT = (0, dd.h)()) || void 0 === NT ? void 0 : NT.root.contains(wT)) || null !== wT.closest(".EntireInventoryWrapper");
        or(wT), xT && hT.d.handOffHeldInput()
      }
      navigate(TT) {
        const wT = this.host.getState();
        if ("Up" === TT && 0 === wT.focus.row && "chat" === wT.kind) return (0, gN.e)().stepHistory(), void this.host.setState({
          ...wT
        });
        const NT = ((TT, wT, NT, dT) => {
          if ("Left" === NT || "Right" === NT) {
            const dT = TT[wT.row].length,
              yT = (wT.col + ("Right" === NT ? 1 : -1) + dT) % dT,
              rT = {
                row: wT.row,
                col: yT
              };
            return {
              pos: rT,
              preferredX: ty(TT, rT)
            }
          }
          const yT = (wT.row + ("Down" === NT ? 1 : -1) + TT.length) % TT.length;
          return {
            pos: {
              row: yT,
              col: Qy(TT, yT, dT)
            },
            preferredX: dT
          }
        })(Yr(wT), wT.focus, TT, wT.preferredX);
        this.host.setState({
          ...wT,
          focus: NT.pos,
          preferredX: NT.preferredX
        })
      }
      readNavDirection(TT) {
        for (const wT of BT.F)
          if (TT.isHeld(wT)) return wT;
        return (0, BT.mb)((0, BT.h)(TT.leftStick, (0, mT.g)().moveDeadzone))
      }
    }
    const Fr = ["Up", "Down", "Left", "Right"],
      Rr = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Sr = new class {
      constructor() {
        this.state = rr, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Vr(this), this.padInput = new Br(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(TT) {
        const wT = TT.visible !== this.state.visible;
        this.state = TT;
        for (const NT of this.listeners) NT();
        wT && oT.h.Xh(hr.c, TT.visible)
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      install() {
        const TT = hT.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, CT.e)(document.activeElement),
            onFrame: TT => {
              this.onFrame(TT)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: TT => Fr.includes(TT) || !this.state.visible && TT === (0, VT.m)("keyboardType")
          }),
          wT = TT => {
            const wT = TT.target;
            (0, CT.e)(wT) && (wT === this.pendingChatInput || (0, WT.h)() ? this.open(wT) : this.state.visible && wT !== this.state.target && (this.ownedField = null, this.hide()))
          },
          NT = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          dT = TT => {
            TT.isTrusted && this.state.visible && (TT => !TT.repeat && !Rr.has(TT.key) && !(0, dr.d)(TT.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(TT.key))(TT) && this.hide()
          },
          yT = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Gr(this.state.target)
            })
          };
        document.addEventListener("focusin", wT, !0), document.addEventListener("focusout", NT, !0), window.addEventListener("keydown", dT, !0), window.addEventListener("resize", yT);
        const rT = oT.h.subscribe(Xy.d, (() => {
            this.openChat()
          })),
          xT = oT.h.subscribe(hr.f, (TT => {
            this.openForField(TT)
          }));
        return () => {
          TT(), document.removeEventListener("focusin", wT, !0), document.removeEventListener("focusout", NT, !0), window.removeEventListener("keydown", dT, !0), window.removeEventListener("resize", yT), oT.h.unsubscribe(rT), oT.h.unsubscribe(xT), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const TT = (0, gN.e)();
        TT ? document.activeElement !== TT.input ? (this.clearPendingChat(), this.pendingChatInput = TT.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), TT.open()) : this.open(TT.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(TT) {
        (0, CT.e)(TT) ? (document.activeElement !== TT && TT.focus(), document.activeElement === TT && this.open(TT)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", TT)
      }
      open(TT) {
        var wT;
        if (this.clearPendingChat(), this.ownedField = TT, this.state.visible && this.state.target === TT) return;
        this.restoreInputMode(), (0, CT.i)(TT), this.savedInputMode = TT.getAttribute("inputmode"), TT.setAttribute("inputmode", "none");
        const NT = {
          ...rr,
          visible: !0,
          target: TT,
          kind: (0, gN.i)(TT) ? "chat" : null !== (wT = (0, gN.g)(TT).kind) && void 0 !== wT ? wT : null,
          accentsFirst: (dT = hy.f.get().getCurrentLanguageCode(), Jy.has(dT)),
          ...Gr(TT)
        };
        var dT;
        const yT = Yr(NT),
          rT = ((TT, wT) => {
            for (let NT = 0; NT < TT.length; NT++) {
              const dT = TT[NT].findIndex((TT => "char" === TT.type && TT.char === wT));
              if (-1 !== dT) return {
                row: NT,
                col: dT
              }
            }
            return null
          })(yT, "q");
        this.padInput.reset(), this.setState({
          ...NT,
          focus: rT,
          preferredX: ty(yT, rT)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(rr))
      }
      onFrame(TT) {
        if (this.releaseLostField()) return;
        const wT = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(TT) : (0, CT.e)(wT) && this.padInput.onHiddenFrame(TT, wT)
      }
      releaseLostField() {
        const TT = this.ownedField;
        return !(null === TT || TT.isConnected && document.activeElement === TT) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: TT
        } = this.state;
        TT && (null === this.savedInputMode ? TT.removeAttribute("inputmode") : TT.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Ar = NT(11475),
      Dr = NT(5243),
      Mr = NT(1501);
    const ur = new Map(Py.map((TT => {
        let {
          command: wT,
          action: NT
        } = TT;
        return [wT, NT]
      }))),
      fr = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      kr = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        YY: "controller:keyboardTargetBookTitle"
      },
      Xr = TT => {
        const wT = (() => {
          const [, TT] = (0, jT.useReducer)((TT => TT + 1), 0);
          return TT
        })();
        (0, jT.useEffect)((() => {
          if (!TT) return;
          const NT = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const yT of NT) TT.addEventListener(yT, wT);
          document.addEventListener("selectionchange", wT);
          const dT = new MutationObserver(wT);
          return dT.observe(TT, {
            attributeFilter: ["placeholder"]
          }), () => {
            dT.disconnect();
            for (const dT of NT) TT.removeEventListener(dT, wT);
            document.removeEventListener("selectionchange", wT)
          }
        }), [TT, wT])
      },
      Ur = TT => {
        TT.preventDefault()
      },
      lr = TT => {
        "mouse" !== TT.pointerType && TT.preventDefault()
      },
      br = () => {
        var TT;
        const {
          t: wT
        } = (0, yT.G)(), NT = (() => {
          const [TT, wT] = (0, jT.useState)(Sr.getState());
          return (0, jT.useEffect)((() => Sr.subscribe((() => {
            wT(Sr.getState())
          }))), []), TT
        })(), dT = (0, WT.y)(), rT = (0, jT.useRef)(null);
        (0, mT.q)(), (0, WT.A)(), (0, jT.useEffect)((() => {
          const TT = Sr.install(),
            wT = null;
          return () => {
            TT(), null === wT || void 0 === wT || wT()
          }
        }), []);
        const xT = (0, Ar.l)(),
          YT = NT.visible && "chat" === NT.kind ? NT.target : null;
        Xr(YT);
        const GT = null !== (TT = null === YT || void 0 === YT ? void 0 : YT.value) && void 0 !== TT ? TT : "",
          oT = (0, yr.c)(GT, GT.startsWith("/") ? (0, Dr.f)() : [], yr.e.length),
          hT = GT.startsWith("/"),
          BT = hT ? yr.e.map(((TT, wT) => {
            var NT;
            return null !== (NT = oT[wT]) && void 0 !== NT ? NT : ""
          })) : xT;
        if ((0, jT.useEffect)((() => {
            Sr.editor.setPhraseRow(BT, hT)
          })), (0, jT.useEffect)((() => {
            const TT = rT.current;
            if (TT) return TT.addEventListener("touchstart", Ur, {
              passive: !1
            }), () => {
              TT.removeEventListener("touchstart", Ur)
            }
          }), [NT.visible]), !NT.visible) return null;
        const FT = Yr(NT),
          RT = Iy(FT),
          ST = TT => "char" === TT.type ? Nr(TT.char, NT.page, NT.shift) : "phrase" === TT.type ? BT[TT.phraseIndex] : (TT => {
            switch (TT) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === NT.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return fr[Oy(NT.page, NT.accentsFirst)[TT]];
              case "space":
                return wT("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return wT("chat" === NT.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(TT.command),
          AT = TT => {
            Sr.editor.pressKey(TT)
          };
        return (0, zT.jsxs)(Mr.d, {
          level: 3,
          ref: rT,
          className: qT()(gN.k, "top" === NT.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: NT.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": FT.length,
            "--pad-keyboard-height": `${NT.maxHeightPx}px`
          },
          onPointerDown: lr,
          onMouseDown: Ur,
          children: [(0, zT.jsx)(gr, {
            target: NT.target,
            label: NT.kind ? wT(kr[NT.kind]) : NT.target.placeholder || wT("controller:keyboardTargetText")
          }), (0, zT.jsx)("div", {
            className: "PadKeyboardRows",
            children: FT.map(((TT, wT) => (0, zT.jsx)("div", {
              className: qT()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === TT[0].type
              }),
              children: TT.map(((TT, yT) => {
                const rT = dT && NT.focus.row === wT && NT.focus.col === yT,
                  xT = "command" === TT.type ? ur.get(TT.command) : void 0;
                return (0, zT.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: TT.width / RT * 100 + "%"
                  },
                  children: (0, zT.jsxs)(Mr.d, {
                    level: 2,
                    className: qT()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: rT,
                      PadKeyboardKeyCommand: "command" === TT.type,
                      PadKeyboardKeyPhrase: "phrase" === TT.type,
                      PadKeyboardKeyActive: "command" === TT.type && "shift" === TT.command && "off" !== NT.shift,
                      PadKeyboardKeySubmit: "command" === TT.type && "submit" === TT.command
                    }),
                    role: "button",
                    onClick: () => {
                      AT({
                        row: wT,
                        col: yT
                      })
                    },
                    onTouchEnd: TT => {
                      var NT, dT;
                      TT.preventDefault(), NT = TT.changedTouches[0], dT = TT.currentTarget.getBoundingClientRect(), NT && NT.clientX >= dT.left && NT.clientX <= dT.right && NT.clientY >= dT.top && NT.clientY <= dT.bottom && AT({
                        row: wT,
                        col: yT
                      })
                    },
                    children: [(0, zT.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: ST(TT)
                    }), dT && xT && (0, zT.jsx)(Ry, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, VT.m)(xT)
                    })]
                  })
                }, yT)
              }))
            }, wT)))
          })]
        })
      },
      gr = TT => {
        let {
          target: wT,
          label: NT
        } = TT;
        Xr(wT);
        const dT = (0, jT.useRef)(null),
          yT = (0, jT.useRef)(null),
          rT = wT instanceof HTMLTextAreaElement;
        (0, jT.useLayoutEffect)((() => {
          const TT = dT.current,
            wT = yT.current;
          rT ? TT.scrollTop = wT.offsetTop - TT.clientHeight / 2 : TT.scrollLeft = wT.offsetLeft - TT.clientWidth / 2
        }));
        const {
          value: xT,
          start: YT,
          end: GT
        } = (0, CT.m)(wT), oT = "password" === wT.type ? "\u2022".repeat(xT.length) : xT;
        return (0, zT.jsxs)(Mr.d, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, zT.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: NT
          }), (0, zT.jsxs)("div", {
            ref: dT,
            className: qT()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: rT
            }),
            children: [(0, zT.jsx)("span", {
              children: oT.slice(0, YT)
            }), (0, zT.jsx)("span", {
              ref: yT,
              className: "PadKeyboardCaret"
            }), YT !== GT && (0, zT.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: oT.slice(YT, GT)
            }), (0, zT.jsx)("span", {
              children: oT.slice(GT)
            }), 0 === oT.length && wT.placeholder && wT.placeholder !== NT && (0, zT.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: wT.placeholder
            })]
          })]
        })
      };
    var er = NT(1777),
      Lr = NT(5946);
    const Er = function() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        return wT.map(VT.m)
      },
      ir = (TT, wT) => {
        const NT = JN(TT);
        return NT ? [{
          glyphs: [NT],
          labelKey: wT
        }] : []
      },
      cr = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Kr = "--pad-hint-bar-clearance",
      jr = "[data-pad-hint-bar-avoid]",
      Pr = TT => {
        const wT = [];
        for (const NT of TT)(0, QT.q)(NT) && wT.push(NT.getBoundingClientRect());
        return wT
      },
      qr = TT => {
        if (!TT) return null;
        const wT = (0, dd.h)(),
          NT = wT ? Pr(((TT, wT) => {
            const NT = TT.closest(jr);
            return NT ? [NT] : ("popup" === wT ? document : TT).querySelectorAll(jr)
          })(wT.root, wT.layer.kind)) : [],
          dT = !wT || wT.root.hasAttribute("data-pad-shows-hud");
        if (((0, Lr.j)(null === wT || void 0 === wT ? void 0 : wT.layer.kind, (0, Lr.l)()) || dT) && NT.push(...Pr(document.querySelectorAll(cr.join(",")))), 0 === NT.length) return null;
        const {
          width: yT,
          height: rT
        } = TT.getBoundingClientRect(), xT = window.innerHeight - 8, YT = (0, Lr.q)(xT, {
          width: yT,
          height: rT
        }, window.innerWidth / 2, NT, 8);
        return YT === xT ? null : Math.round(window.innerHeight - YT)
      },
      zr = TT => {
        const wT = document.documentElement.style,
          NT = TT ? `${Math.round(window.innerHeight-TT.getBoundingClientRect().top)}px` : "";
        wT.getPropertyValue(Kr) !== NT && (NT ? wT.setProperty(Kr, NT) : wT.removeProperty(Kr))
      },
      sr = () => {
        const {
          t: TT
        } = (0, yT.G)(), {
          hideButtonHints: wT
        } = (0, mT.q)(), NT = (0, WT.y)(), [dT, rT] = (0, jT.useState)(!1), [xT, oT] = (0, jT.useState)([]), [FT, RT] = (0, jT.useState)(null), ST = (0, jT.useRef)(null), AT = (0, jT.useRef)(null);
        (0, Vy.i)(hr.c, (TT => {
          rT(TT)
        })), (0, Vy.i)(Lr.o, (() => {
          var TT;
          null === (TT = AT.current) || void 0 === TT || TT.call(AT)
        }));
        const DT = NT && !wT && !dT;
        return (0, jT.useEffect)((() => {
          if (!DT) return;
          let TT = null;
          const wT = () => {
            const wT = (() => {
                var TT;
                const wT = hT.d.getActiveConsumerName(),
                  NT = (0, Lr.g)();
                if (NT) {
                  const TT = (0, VT.m)(NT),
                    wT = "emoteWheel" === NT && "wheel" === (0, mT.g)().emoteButton || !(0, BT.N)(hT.d.getLastFrame().values, TT) ? {
                      glyphs: Er("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [TT],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, VT.H)(TT)],
                    labelKey: "controller:wheelChoose"
                  }, wT, {
                    glyphs: Er("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const dT = (0, dd.h)();
                if (!dT || "focus" !== wT && "cursor" !== wT) return (0, Lr.c)(VT.m);
                const yT = [],
                  rT = {
                    glyphs: Er("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  xT = (0, vT.p)(dT.root),
                  YT = xT ? !(0, QT.v)(xT) : Boolean(dT.layer.close),
                  oT = !xT && dT.layer.closeLabelKey ? dT.layer.closeLabelKey : rT.labelKey,
                  WT = YT ? [{
                    ...rT,
                    labelKey: oT
                  }] : [],
                  FT = EN(dT.layer.kind) ? [{
                    glyphs: Er("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === wT) return yT.push({
                  glyphs: Er("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), yT.push({
                  glyphs: Er("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), yT.push(...WT), yT.push(...FT), yT.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Sd() && yT.push({
                  glyphs: Er("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), yT;
                const RT = Od.getFocused();
                RT && (0, fd.d)(RT) ? yT.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : RT && (0, vT.w)(RT) ? yT.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : yT.push({
                  glyphs: Er("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const ST = RT ? null === (TT = WN(RT)) || void 0 === TT ? void 0 : TT.dataset.padSecondary : void 0;
                ST && yT.push({
                  glyphs: Er("menuSecondary"),
                  labelKey: ST
                }), yT.push(...null !== RT && void 0 !== RT && RT.closest("[data-pad-friends-column]") ? [rT] : WT), yT.push(...FT);
                const AT = "home" === dT.layer.kind;
                ZN(dT.root) || !PN(dT.root) && !IN(dT) ? AT && yT.push({
                  glyphs: Er("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : yT.push({
                  glyphs: Er("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), AT && (yT.push(...ir("inventory", "controller:menusFriends")), ST || yT.push({
                  glyphs: Er("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), yT.push(...ir("pause", "controller:menusSettings")), yT.push(...ir("leaderboard", "controller:menusNotifications")));
                const DT = GT.b.get("openEverythingMenuName");
                return "inGame" === GT.b.get("gameState") && "popup" !== dT.layer.kind && null !== DT && ((0, oN.p)(DT) ? yT.push(...ir("leaderboard", "controller:menusClose")) : DT !== GN.i.LOBBY_LEADERBOARD && yT.push(...ir("leaderboard", "controller:menusLobby"))), yT.push({
                  glyphs: Er("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), yT
              })(),
              NT = qr(ST.current),
              dT = ((TT, wT) => `${TT.map((TT=>`${TT.glyphs.join("+")}:${TT.labelKey}`)).join("|")}@${wT}`)(wT, NT);
            dT !== TT && (TT = dT, (0, YT.unstable_batchedUpdates)((() => {
              oT(wT), RT(NT)
            }))), zr(ST.current)
          };
          wT(), AT.current = wT;
          const NT = requestAnimationFrame(wT),
            dT = setInterval(wT, 150);
          return () => {
            AT.current = null, cancelAnimationFrame(NT), clearInterval(dT), zr(null)
          }
        }), [DT]), (0, jT.useLayoutEffect)((() => {
          if (!DT) return;
          if (0 === xT.length) return void zr(null);
          const TT = qr(ST.current);
          TT === FT ? zr(ST.current) : RT(TT)
        }), [DT, xT, FT]), DT && 0 !== xT.length ? (0, zT.jsx)("div", {
          ref: ST,
          className: "PadButtonHintBar SmallTextBold",
          style: null === FT ? void 0 : {
            bottom: FT
          },
          "aria-hidden": !0,
          children: xT.map((wT => (0, zT.jsxs)("div", {
            className: "PadButtonHint",
            children: [wT.glyphs.map((TT => (0, zT.jsx)(Ry, {
              glyph: TT,
              className: "PadButtonHintGlyph"
            }, TT))), (0, zT.jsx)("span", {
              children: TT(wT.labelKey)
            })]
          }, wT.labelKey)))
        }) : null
      };
    var ar = NT(2237);
    const pr = [QT.b, "label", "[data-pad-slider]"].join(","),
      nr = "data-pad-cursor-probe",
      vr = TT => {
        var wT;
        const NT = (TT => {
          const wT = [];
          for (let dT = TT; dT && dT !== document.body && dT !== document.documentElement && (wT.push(dT), !(wT.length > 8)); dT = dT.parentElement);
          const NT = document.documentElement.classList.contains(WT.q) ? wT[wT.length - 1] : void 0;
          null === NT || void 0 === NT || NT.setAttribute(nr, "");
          try {
            return wT.map((TT => ({
              element: TT,
              cursor: getComputedStyle(TT).cursor
            })))
          } finally {
            null === NT || void 0 === NT || NT.removeAttribute(nr)
          }
        })(TT);
        if ("pointer" !== (null === (wT = NT[0]) || void 0 === wT ? void 0 : wT.cursor)) return null;
        let dT = 0;
        for (; dT + 1 < NT.length && "pointer" === NT[dT + 1].cursor;) dT++;
        return NT[dT].element
      },
      Jr = (TT, wT, NT, dT) => {
        const yT = dT.root.contains(TT) ? dT.root : null;
        for (let rT = TT; rT && rT !== document.body && rT !== document.documentElement; rT = rT.parentElement) {
          if (rT instanceof HTMLElement && lT(rT, wT) && ET(rT, wT, NT)) return rT;
          if (rT === yT) break
        }
        return "home" === dT.layer.kind || "gamePage" === dT.layer.kind ? ((TT, wT) => {
          const NT = document.scrollingElement;
          return NT instanceof HTMLElement && ![document.documentElement, document.body].some((wT => {
            const NT = getComputedStyle(wT),
              dT = "y" === TT ? NT.overflowY : NT.overflowX;
            return "hidden" === dT || "clip" === dT
          })) && ET(NT, TT, wT) ? NT : null
        })(wT, NT) : null
      };
    const Or = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, FT.c)(BT.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const TT = hT.d.register({
              name: "cursor",
              isActive: () => "cursor" === Ad(),
              onFrame: TT => {
                this.onFrame(TT)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: TT => (0, hT.h)(TT) || TT === (0, VT.m)("menuConfirm") && (0, vT.z)((0, WT.c)())
            }),
            wT = (0, dd.j)((TT => {
              const wT = TT.getRoot();
              wT && this.layerPoints.delete(wT), wT === this.layerRoot && (this.layerRoot = null)
            })),
            NT = oT.h.subscribe("appManagerUpdated|activeInputDevice", (TT => {
              "gamepad" !== TT && this.active && !this.hidden && this.hide()
            }));
          return () => {
            TT(), wT(), oT.h.unsubscribe(NT), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, WT.h)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Xh()
        }
        activate(TT) {
          this.active = !0, this.hidden = !1;
          const wT = Bd();
          !wT || wT.root && wT.root !== TT.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(TT), this.jumpTo(wT.point))
        }
        jumpTo(TT) {
          this.state = {
            x: TT.x,
            y: TT.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Xh())
        }
        onFrame(TT) {
          const wT = (0, dd.h)();
          if (!wT) return;
          if (this.active || this.activate(wT), this.followPage(wT)) return;
          this.followLayer(wT);
          const NT = TT.wokeDevice ? (0, WT.c)() : null;
          if (NT && this.jumpTo(NT), !(0, WT.h)()) return void this.hide();
          const dT = (0, VT.m)("menuToggleCursor");
          if (TT.wasPressed(dT)) return hT.d.consumeButton(dT), void Wd(this.getHandoff(null));
          if (this.handBackToFocus(TT)) return;
          const yT = (0, VT.m)("menuConfirm"),
            rT = (0, VT.m)("menuSecondary");
          if (TT.wasPressed((0, VT.m)("menuBack"))) return (0, vT.j)(wT.root) || (0, vT.e)(wT.root) || (0, dd.e)(), void this.Xh();
          if (HN(null, TT, wT)) return TT.wasReleased(yT) && this.press && (this.updateHit(!1), this.updateConfirm(TT, yT)), void this.Xh();
          if (document.pointerLockElement) return void this.hide();
          const xT = Dd() ? {
              x: 0,
              y: 0
            } : (TT => {
              const wT = (TT, wT) => (TT ? 1 : 0) - (wT ? 1 : 0);
              return {
                x: wT(TT.isHeld("Right"), TT.isHeld("Left")),
                y: wT(TT.isHeld("Down"), TT.isHeld("Up"))
              }
            })(TT),
            YT = (0, mT.g)().moveDeadzone,
            GT = ((TT, wT) => {
              const NT = (0, BT.h)(TT, MT(wT));
              return Math.hypot(NT.x, NT.y)
            })(TT.leftStick, YT) > 0 || 0 !== xT.x || 0 !== xT.y;
          if (this.hidden) {
            const wT = TT.wasPressed(yT),
              NT = TT.wasPressed(rT);
            if (!GT && !kT(TT.rightStick) && !wT && !NT && !TT.wokeDevice) return void this.Xh();
            if (this.hidden = !1, this.updateHit(!1), wT || NT) return wT && (this.press = {
              kind: "ignored"
            }, TT.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Xh()
          }
          this.movePendingPageStart(GT);
          const oT = this.getPoint();
          this.state = fT(this.state, {
            stick: TT.leftStick,
            moveDeadzone: YT,
            dpad: xT,
            dtMs: TT.dtMs,
            cursorSpeedPercent: (0, mT.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const FT = this.state.x !== oT.x || this.state.y !== oT.y,
            RT = [yT, rT].some((wT => TT.wasPressed(wT) || TT.wasReleased(wT)));
          (FT || RT || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(FT), this.updateConfirm(TT, yT), this.updateSecondary(TT, rT), this.updateScroll(TT, wT), this.Xh()
        }
        followPage(TT) {
          const wT = "home" === TT.layer.kind || "gamePage" === TT.layer.kind,
            NT = this.page;
          if (this.page = wT ? {
              key: (0, dd.m)(TT.layer),
              root: TT.root
            } : null, !this.page || !NT || NT.root !== TT.root || NT.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(TT), "hybrid" === md()) return od = null, Yd = null, Vd.lock(), !0;
          const {
            key: dT
          } = this.page;
          return this.pendingPageStart = {
            root: TT.root,
            key: dT,
            returning: Od.notePageEnteredByCursor(dT),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(TT) {
          const wT = this.pendingPageStart;
          if (!wT) return;
          if (TT || wT.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const NT = wT.returning ? Od.recallStop(wT.root, wT.key) : null;
          if (!NT && wT.returning && performance.now() - wT.enteredAtMs < 1e3) return;
          const dT = null !== NT && void 0 !== NT ? NT : Od.pickInitial(wT.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: wT.enteredAtMs
          });
          dT && (this.pendingPageStart = null, this.jumpTo((0, vT.s)(dT)))
        }
        setLayer(TT) {
          this.layerRoot = TT.root, this.layerOrder = TT.order
        }
        followLayer(TT) {
          var wT;
          if (TT.root === this.layerRoot) return;
          null !== (wT = this.layerRoot) && void 0 !== wT && wT.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const NT = this.layerPoints.get(TT.root),
            dT = NT && TT.order <= this.layerOrder ? NT : Od.getLayerStartPoint(TT.root);
          this.setLayer(TT), this.jumpTo(dT)
        }
        getHandoff(TT) {
          var wT;
          return {
            point: this.getPoint(),
            element: null !== (wT = this.interactive) && void 0 !== wT ? wT : this.findDraggedSliderNearby(),
            direction: TT
          }
        }
        findDraggedSliderNearby() {
          const TT = this.draggedSlider;
          if (null === TT || void 0 === TT || !TT.isConnected) return null;
          const wT = TT.getBoundingClientRect(),
            {
              y: NT
            } = this.getPoint();
          return NT >= wT.top - 40 && NT <= wT.bottom + 40 ? TT : null
        }
        handBackToFocus(TT) {
          if (!Dd()) return !1;
          const wT = BT.F.find((wT => TT.wasPressed(wT)));
          return !!wT && (NT = this.getHandoff(wT), od = rd(NT), Yd = null, Vd.lock(), hT.d.handOffHeldInput(), !0);
          var NT
        }
        getAssistContext() {
          const TT = this.interactive;
          if (null === TT || void 0 === TT || !TT.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const wT = TT.getBoundingClientRect();
          if (wT.width > .4 * window.innerWidth || wT.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const NT = (0, mT.g)().cursorMagnetism && !(0, ar.d)(TT) && !TT.closest("[data-pad-slider]"),
            dT = this.magnet && this.magnet !== TT && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : wT;
          return {
            overInteractive: !0,
            magnetTarget: NT ? {
              x: dT.left + dT.width / 2,
              y: dT.top + dT.height / 2
            } : null
          }
        }
        updateHit(TT) {
          this.lastHitTestMs = performance.now();
          const wT = this.getPoint(),
            NT = document.elementFromPoint(wT.x, wT.y),
            dT = NT && !(0, ST.n)(NT) && (TT => {
              var wT;
              const NT = (0, dd.h)();
              return !(NT && !NT.root.contains(TT) && !TT.closest(".tooltip-container")) || !(null !== (wT = document.getElementById("root")) && void 0 !== wT && wT.contains(TT))
            })(NT) ? NT : null;
          if (dT !== this.hit) return (0, vT.l)(this.hit, dT, wT), this.hit = dT, void this.setInteractive(dT ? (TT => {
            const wT = TT.closest(pr);
            if (wT) {
              var NT, dT;
              const TT = null !== (NT = null === (dT = wT.parentElement) || void 0 === dT ? void 0 : dT.closest("[data-pad-focusable]")) && void 0 !== NT ? NT : wT;
              return (0, QT.v)(TT) ? {
                element: null,
                magnet: null
              } : {
                element: TT,
                magnet: wT
              }
            }
            const yT = vr(TT);
            return {
              element: yT,
              magnet: yT
            }
          })(dT) : {
            element: null,
            magnet: null
          });
          TT && dT && (0, vT.l)(dT, dT, wT)
        }
        setInteractive(TT) {
          let {
            element: wT,
            magnet: NT
          } = TT;
          this.interactive = wT, this.magnet = NT
        }
        clearHover() {
          this.hit && (0, vT.l)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const TT = this.hit;
          if (!TT || (0, vT.w)(TT)) return {
            kind: "ignored"
          };
          const wT = (0, fd.d)(TT),
            NT = TT.closest("[data-pad-slider]");
          return wT && NT ? {
            kind: "slider",
            slider: NT,
            adjuster: wT
          } : ((0, vT.m)(TT, this.getPoint()), {
            kind: "pointer",
            target: TT
          })
        }
        applySliderFraction(TT) {
          var wT;
          const NT = TT.slider.getBoundingClientRect(),
            dT = NT.height > NT.width,
            yT = null === (wT = TT.slider.querySelector("[data-pad-slider-handle]")) || void 0 === wT ? void 0 : wT.getBoundingClientRect(),
            rT = yT ? dT ? yT.height : yT.width : 0,
            xT = (dT ? NT.height : NT.width) - rT;
          if (xT <= 0) return;
          const YT = dT ? NT.bottom - rT / 2 - this.state.y : this.state.x - NT.left - rT / 2;
          TT.adjuster.setFraction(Math.max(0, Math.min(1, YT / xT)))
        }
        updateConfirm(TT, wT) {
          TT.wasPressed(wT) && (this.press = TT.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const NT = this.press;
          if (!NT) return;
          if (TT.isHeld(wT)) return "slider" === NT.kind && this.applySliderFraction(NT), void this.updateRepeat();
          this.press = null;
          const dT = this.repeated;
          if (this.endRepeat(), !TT.wasReleased(wT)) return void this.endPressWithoutClick(NT);
          const yT = this.getPoint(),
            rT = this.hit;
          if ("slider" === NT.kind && NT.adjuster.endDrag(), "pointer" === NT.kind) {
            const TT = null !== rT && void 0 !== rT ? rT : NT.target.isConnected ? NT.target : null;
            TT && (0, vT.o)(TT, yT);
            const wT = rT && NT.target.isConnected && !dT ? ((TT, wT) => {
              for (let NT = TT; NT; NT = NT.parentElement)
                if (NT.contains(wT)) return NT;
              return null
            })(NT.target, rT) : null;
            wT && (Od.noteCursorActivation(wT), (0, ST.g)(wT, new MouseEvent("click", (0, vT.G)(yT, 0, 0))), (0, vT.g)(wT), (0, vT.E)(wT) && (0, vT.C)(wT))
          }
        }
        beginRepeat() {
          var TT, wT, NT;
          const dT = null !== (TT = null === (wT = this.hit) || void 0 === wT ? void 0 : wT.closest("[data-pad-repeat]")) && void 0 !== TT ? TT : null;
          this.repeatStop = dT, this.repeatKey = null !== (NT = null === dT || void 0 === dT ? void 0 : dT.getAttribute("data-pad-repeat")) && void 0 !== NT ? NT : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const TT = this.repeatStop;
          if (!TT) return;
          const wT = this.hit;
          TT.isConnected && !(0, QT.v)(TT) && TT.getAttribute("data-pad-repeat") === this.repeatKey && wT && TT.contains(wT) ? TT.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Od.noteCursorActivation(TT), (0, ST.g)(TT, new MouseEvent("click", (0, vT.G)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(TT) {
          "slider" === TT.kind && TT.adjuster.endDrag(), "pointer" === TT.kind && TT.target.isConnected && (0, vT.o)(TT.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(TT, wT) {
          TT.wasPressed(wT) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !TT.isHeld(wT) && (this.secondaryArmed = !1, TT.wasReleased(wT) && this.hit && (0, vT.k)(this.hit, this.getPoint(), 2))
        }
        updateScroll(TT, wT) {
          const NT = XT(TT.rightStick, TT.dtMs);
          if (0 === NT.x && 0 === NT.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + NT.x,
            y: this.scrollRemainder.y + NT.y
          };
          const dT = Math.trunc(this.scrollRemainder.x),
            yT = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - dT,
            y: this.scrollRemainder.y - yT
          };
          const rT = this.hit;
          if (!rT) return;
          let xT = !1;
          if (0 !== yT) {
            const TT = Jr(rT, "y", yT > 0 ? 1 : -1, wT);
            TT && (TT.scrollBy({
              top: yT,
              behavior: "instant"
            }), xT = !0)
          }
          if (0 !== dT) {
            const TT = Jr(rT, "x", dT > 0 ? 1 : -1, wT);
            TT && (TT.scrollBy({
              left: dT,
              behavior: "instant"
            }), xT = !0)
          }
          xT && (this.lastHitTestMs = -1 / 0)
        }
        Xh() {
          OT.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Cr = () => {
        const TT = (0, jT.useMemo)((() => new pT), []),
          wT = (0, WT.y)();
        return (0, jT.useEffect)((() => {
          if (!wT) return;
          let NT = 0,
            dT = {
              of: null,
              atMs: 0,
              list: []
            };
          const yT = document.getElementsByClassName(Md),
            rT = TT => {
              for (const wT of [...yT]) wT !== TT && wT.classList.remove(Md)
            },
            xT = () => {
              var wT;
              NT = requestAnimationFrame(xT);
              const yT = (() => {
                const TT = Od.getFocused();
                if (Od.isActive() && null !== TT && void 0 !== TT && TT.isConnected) return TT;
                const wT = Or.getHighlighted();
                return null !== wT && void 0 !== wT && wT.isConnected ? wT : null
              })();
              rT(yT), yT && !yT.classList.contains(Md) && yT.classList.add(Md);
              const YT = null !== (wT = null === yT || void 0 === yT ? void 0 : yT.closest("[data-pad-reticle-box]")) && void 0 !== wT ? wT : yT;
              TT.show(YT ? ((TT, wT) => {
                let NT = TT.left,
                  dT = TT.top,
                  yT = TT.right,
                  rT = TT.bottom;
                for (const xT of wT) {
                  if (!xT) continue;
                  const TT = cT(xT);
                  NT = Math.max(NT, TT.left), dT = Math.max(dT, TT.top), yT = Math.min(yT, TT.right), rT = Math.min(rT, TT.bottom)
                }
                return yT <= NT || rT <= dT ? null : {
                  left: NT,
                  top: dT,
                  width: yT - NT,
                  height: rT - dT
                }
              })(YT.getBoundingClientRect(), (TT => {
                const wT = performance.now();
                return (dT.of !== TT || wT - dT.atMs > 500) && (dT = {
                  of: TT,
                  atMs: wT,
                  list: [bT(TT, "y"), bT(TT, "x")]
                }), dT.list
              })(YT)) : null)
            };
          return NT = requestAnimationFrame(xT), () => {
            cancelAnimationFrame(NT), rT(null), TT.hide()
          }
        }), [wT, TT]), (0, zT.jsx)(nT, {
          placer: TT,
          className: "PadFocusRing"
        })
      },
      Zr = (TT, wT) => {
        TT.style.transform = `translate3d(${wT.x}px, ${wT.y}px, 0)`, TT.classList.toggle("Visible", wT.visible), TT.classList.toggle("Pressed", wT.pressed)
      },
      Ir = () => {
        const TT = (0, jT.useRef)(null);
        return (0, jT.useEffect)((() => {
          const wT = OT.subscribe((wT => {
            TT.current && Zr(TT.current, wT)
          }));
          return TT.current && Zr(TT.current, OT.get()), wT
        }), []), (0, zT.jsx)("div", {
          ref: TT,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, zT.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      tr = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Qr = "PadOverThirdParty",
      Hr = new Set(tr.map((TT => TT.id))),
      Tx = () => {
        const TT = tr.map((TT => {
            let {
              id: wT,
              find: NT,
              startSelectors: dT
            } = TT;
            return (0, dd.l)({
              id: wT,
              kind: "popup",
              getRoot: () => {
                const TT = NT(),
                  wT = TT ? ((TT, wT) => {
                    var NT;
                    for (const dT of wT) {
                      const wT = TT.querySelector(dT);
                      if (wT) return wT
                    }
                    return null !== (NT = [...TT.querySelectorAll("button")].find((TT => !TT.matches(".fc-cta-consent")))) && void 0 !== NT ? NT : null
                  })(TT, dT) : null;
                if (TT && wT && !wT.hasAttribute("data-pad-default-focus")) {
                  for (const wT of TT.querySelectorAll("[data-pad-default-focus]")) wT.removeAttribute("data-pad-default-focus");
                  for (const wT of TT.querySelectorAll("[data-pad-hint-bar-avoid]")) wT.removeAttribute("data-pad-hint-bar-avoid");
                  wT.setAttribute("data-pad-default-focus", ""), ((TT, wT) => {
                    let NT = TT;
                    for (let dT = TT.parentElement; dT && wT.contains(dT) && !(dT.getBoundingClientRect().height >= window.innerHeight / 2); dT = dT.parentElement) NT = dT;
                    return NT
                  })(wT, TT).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return TT
              },
              close: null,
              memoryKey: null
            })
          })),
          wT = document.documentElement,
          NT = xT.e.onFrame((() => {
            const TT = (0, WT.h)() ? (0, dd.h)() : null,
              NT = !!TT && (dT = TT.layer, Hr.has(dT.id));
            var dT;
            wT.classList.contains(Qr) !== NT && wT.classList.toggle(Qr, NT)
          }));
        return () => {
          for (const wT of TT) wT();
          NT(), wT.classList.remove(Qr)
        }
      },
      wx = "PadLargePointer",
      Nx = () => {
        (0, jT.useEffect)((() => {
          const TT = (0, ST.l)(document.body),
            wT = Od.install(),
            NT = Or.install(),
            dT = Tx();
          return () => {
            TT(), wT(), NT(), dT()
          }
        }), []);
        const {
          largePointer: TT
        } = (0, mT.q)(), wT = (0, er.y)() && TT;
        return (0, jT.useEffect)((() => {
          if (wT) return document.documentElement.classList.add(wx), () => {
            document.documentElement.classList.remove(wx)
          }
        }), [wT]), (0, YT.createPortal)((0, zT.jsxs)(zT.Fragment, {
          children: [(0, zT.jsx)(sr, {}), (0, zT.jsx)(Cr, {}), (0, zT.jsx)(Ir, {})]
        }), document.body)
      };
    var dx = NT(11477),
      yx = NT(11502),
      rx = NT(11486);
    NT(11544);
    const xx = (TT, wT) => {
        const [NT, dT] = (0, jT.useState)(!1), [yT, rT] = (0, jT.useState)(null), xT = (0, jT.useRef)(null), YT = (0, jT.useCallback)((TT => {
          xT.current = TT, rT(TT)
        }), []), GT = (0, jT.useCallback)((() => {
          dT(!1), YT(null)
        }), [YT]), VT = (0, jT.useCallback)((() => {
          dT(!0)
        }), []), hT = (0, jT.useCallback)(((TT, wT) => {
          YT((0, rx.G)(TT, wT, xT.current))
        }), [YT]);
        (0, jT.useLayoutEffect)((() => (wT(NT), (0, Lr.s)(TT, NT), oT.h.Xh(Lr.o), () => {
          wT(!1), (0, Lr.s)(TT, !1), oT.h.Xh(Lr.o)
        })), [NT, TT, wT]), (0, Vy.i)("appManagerUpdated|activeInputDevice", (TT => {
          "gamepad" !== TT && GT()
        })), (0, Vy.i)("appManagerUpdated|gameState", (TT => {
          "inGame" !== TT && GT()
        }));
        const mT = () => {
          (0, oN.u)() && GT()
        };
        return (0, Vy.i)("appManagerUpdated|openEverythingMenuName", mT), (0, Vy.i)("appManagerUpdated|openInGameMenuName", mT), {
          open: NT,
          picked: yT,
          pickedRef: xT,
          show: VT,
          aim: hT,
          close: GT
        }
      },
      Yx = TT => {
        let {
          className: wT,
          slotCount: NT,
          picked: dT,
          slotLabel: yT,
          renderSlot: rT,
          centre: xT
        } = TT;
        const YT = Array.from({
          length: NT
        }, ((TT, wT) => wT));
        return (0, zT.jsx)("div", {
          className: qT()("EmoteWheelOverlay PadRadialWheel", wT),
          children: (0, zT.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * rx.t + "rem",
              height: 2 * rx.t + "rem"
            },
            children: [(0, zT.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${rx.p} ${rx.p}`,
              children: [YT.map((TT => (0, zT.jsx)("path", {
                d: (0, rx.x)(TT, NT, rx.h, rx.k, rx.o),
                className: qT()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: TT === dT
                }),
                "aria-label": yT(TT)
              }, TT))), (0, zT.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: rx.h,
                cy: rx.h,
                r: rx.o
              }), (0, zT.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: rx.h,
                cy: rx.h,
                r: rx.k
              }), null !== dT && (0, zT.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, rx.x)(dT, NT, rx.h, rx.k, rx.o)
              })]
            }), YT.map((TT => {
              const wT = (0, rx.B)(TT, NT);
              return (0, zT.jsx)("div", {
                className: qT()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: TT === dT
                }),
                style: {
                  left: `calc(50% + ${rx.e*Math.cos(wT)}rem)`,
                  top: `calc(50% + ${rx.e*Math.sin(wT)}rem)`
                },
                "aria-hidden": !0,
                children: rT(TT)
              }, TT)
            })), (0, zT.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: xT
            })]
          })
        })
      },
      Gx = yr.e.length,
      ox = () => {
        const {
          t: TT
        } = (0, yT.G)(), wT = xx("chat", LN.m), NT = (0, Ar.l)();
        return (0, Vy.i)(LN.k, (() => {
          wT.open || (0, dx.e)() || (0, yx.m)() || "inGame" !== GT.b.get("gameState") || (0, oN.u)() || !(0, gN.e)() || wT.show()
        })), (0, Vy.i)(LN.d, (TT => {
          wT.open && wT.aim(TT, Gx)
        })), (0, Vy.i)(LN.i, (() => {
          var TT;
          if (!wT.open) return;
          const dT = wT.pickedRef.current;
          null !== dT ? yr.h.claim(performance.now()) && (wT.close(), null === (TT = (0, gN.e)()) || void 0 === TT || TT.sendLine(NT[dT])) : wT.close()
        })), (0, Vy.i)(LN.h, wT.close), wT.open ? (0, zT.jsx)(Yx, {
          className: "QuickChatWheel",
          slotCount: Gx,
          picked: wT.picked,
          slotLabel: TT => NT[TT],
          renderSlot: TT => NT[TT],
          centre: null !== wT.picked ? NT[wT.picked] : TT("controller:quickChatPick")
        }) : null
      },
      Vx = () => {
        const {
          t: TT
        } = (0, yT.G)(), wT = xx("actionButton", yx.p), [NT, dT] = (0, jT.useState)([]);
        if ((0, Vy.i)(yx.j, (TT => {
            wT.open || (0, dx.e)() || (0, LN.b)() || "inGame" !== GT.b.get("gameState") || (0, oN.u)() || (dT(TT), wT.show())
          })), (0, Vy.i)(yx.e, (TT => {
            wT.open && wT.aim(TT, NT.length)
          })), (0, Vy.i)(yx.i, (() => {
            if (!wT.open) return;
            const TT = wT.pickedRef.current;
            wT.close(), null !== TT && oT.h.Xh(yx.l, NT[TT])
          })), (0, Vy.i)(yx.f, wT.close), !wT.open) return null;
        const rT = null !== wT.picked ? NT[wT.picked] : null;
        return (0, zT.jsx)(Yx, {
          className: "ActionWheel",
          slotCount: NT.length,
          picked: wT.picked,
          slotLabel: wT => {
            const dT = NT[wT];
            return "reload" === dT.kind ? TT("controller:gameplayReload") : "customButton" === dT.kind ? dT.description || dT.icon : "touchButton" === dT.kind && "string" === typeof dT.label ? dT.label : ""
          },
          renderSlot: TT => (0, zT.jsx)(Ay, {
            action: NT[TT]
          }),
          centre: rT ? (0, zT.jsx)(Ay, {
            action: rT
          }) : TT("controller:actionWheelPick")
        })
      };
    var hx = NT(120);
    const mx = () => ((0, jT.useEffect)((() => {
        var TT, wT;
        const NT = (0, ST.l)(document.getElementById("root")),
          dT = (0, WT.d)(),
          yT = (() => {
            const TT = [oT.h.subscribe(Id.f, (() => {
                Ty("blockBreak")
              })), oT.h.subscribe("damagedByOtherPlayer", (0, Zd.j)((() => {
                Ty("damage")
              }))), oT.h.subscribe("yourAttackHit", (0, Zd.j)((TT => {
                let {
                  hitSelf: wT
                } = TT;
                wT || Ty("hit")
              })))],
              wT = xT.e.onActivePadChanged((TT => {
                TT && Ty("connect")
              }));
            return () => {
              for (const wT of TT) oT.h.unsubscribe(wT);
              wT()
            }
          })(),
          rT = (() => {
            const TT = new xy({
              getVisitId: ry.getVisitSessionId,
              peekVisitId: ry.peekVisitSessionId,
              readReportedVisitId: () => {
                const TT = yy.k.getItem(Yy);
                return "string" === typeof TT ? TT : null
              },
              writeReportedVisitId: TT => {
                yy.k.setItem(Yy, TT)
              },
              isPadActive: WT.h,
              getPadFamily: () => {
                var TT, wT;
                return null !== (TT = null === (wT = xT.e.getActivePad()) || void 0 === wT ? void 0 : wT.family) && void 0 !== TT ? TT : null
              },
              canReport: Ny.isBloxdGa4Ready,
              getInputType: dy.d,
              Kh: Ny.logControllerUsedToGtag
            });
            let wT = 0,
              NT = null;
            const dT = yT => {
                null === NT && ("notReady" !== TT.check(yT) || null !== NT || wT >= 20 || (wT++, NT = setTimeout((() => {
                  NT = null, dT(!1)
                }), 3e3)))
              },
              yT = oT.h.subscribe("appManagerUpdated|activeInputDevice", (() => {
                dT(!0)
              })),
              rT = (0, ry.onVisitStarted)((() => {
                wT = 0, dT(!0)
              }));
            return () => {
              oT.h.unsubscribe(yT), rT(), null !== NT && clearTimeout(NT)
            }
          })(),
          YT = xT.e.onFrame(((TT, wT, NT) => {
            const dT = (0, WT.o)(TT, NT);
            hT.d.dispatch(TT, wT, dT)
          }));
        let VT = null !== (TT = null === (wT = xT.e.getActivePad()) || void 0 === wT ? void 0 : wT.family) && void 0 !== TT ? TT : null;
        const BT = xT.e.onActivePadChanged((TT => {
            var wT, NT;
            (hT.d.reset(), (0, WT.s)(), oT.h.Xh(xT.b, TT), (null !== (wT = null === TT || void 0 === TT ? void 0 : TT.family) && void 0 !== wT ? wT : null) !== VT) && (VT = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.family) && void 0 !== NT ? NT : null, oT.h.Xh(mT.c, (0, mT.g)()));
            !TT && (0, WT.h)() && (0, WT.v)(GT.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          FT = () => {
            "visible" !== document.visibilityState && hT.d.clear()
          },
          RT = () => {
            hT.d.clear()
          };
        document.addEventListener("visibilitychange", FT), window.addEventListener("blur", RT), xT.e.start(), (0, wy.l)();
        const AT = null;
        return () => {
          NT(), dT(), yT(), rT(), YT(), BT(), document.removeEventListener("visibilitychange", FT), window.removeEventListener("blur", RT), xT.e.stop(), null === AT || void 0 === AT || AT()
        }
      }), []), (0, zT.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, zT.jsx)(Uy, {}), (0, zT.jsx)(Ky, {}), (0, zT.jsx)(jy, {}), (0, zT.jsx)(br, {}), (0, zT.jsx)(Nx, {}), (0, zT.jsx)(ox, {}), (0, zT.jsx)(Vx, {})]
      })),
      Wx = () => hx.featureFlags.useControllerSupport ? (0, zT.jsx)(mx, {}) : null;
    var Bx = NT(10891),
      Fx = NT(11546);
    const Rx = new Set(wy.h),
      Sx = TT => `${Fx.e}${(0,mT.k)()}/${TT}`,
      Ax = TT => {
        if (!(0, Fx.d)(TT)) return null;
        const [wT, NT] = TT.slice(Fx.e.length).split("/");
        return (0, Bx.f)(wT) && Rx.has(NT) ? (0, wy.g)(wT, NT) : null
      };
    var Dx = NT(11548);
    const Mx = () => {
        const {
          t: TT
        } = (0, yT.G)(), wT = (0, WT.y)(), {
          gameState: NT,
          isUiHidden: dT
        } = (0, GT.i)(["gameState", "isUiHidden"]), {
          hideButtonHints: rT,
          sneakMode: xT
        } = (0, mT.q)(), [YT, oT] = (0, jT.useState)(Dx.c);
        return (0, Vy.i)(Xy.r, oT), wT && !dT && "inGame" === NT && YT ? (0, zT.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!rT && (0, zT.jsx)(Ry, {
            glyph: (0, VT.m)("toggle" === xT ? "sneak" : "sneakToggle")
          }), (0, zT.jsx)("span", {
            children: TT("controller:gameplaySneaking")
          })]
        }) : null
      },
      ux = 12,
      fx = TT => {
        let {
          trigger: wT,
          className: NT,
          children: dT
        } = TT;
        const yT = (0, jT.useRef)(null);
        return (0, jT.useEffect)((() => {
          let TT = 0;
          const NT = bT(wT, "y"),
            dT = () => {
              TT = requestAnimationFrame(dT);
              const rT = yT.current;
              if (!rT || null === wT || void 0 === wT || !wT.isConnected) return;
              const {
                left: xT,
                top: YT
              } = function(TT, wT, NT) {
                let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const rT = TT.left + TT.width / 2,
                  xT = Math.max(ux, NT.width - ux - wT.width),
                  YT = Math.min(Math.max(rT - wT.width / 2, ux), xT),
                  GT = NT.height - dT;
                let oT = 0,
                  VT = GT;
                if (yT) {
                  const TT = Math.max(0, yT.top),
                    dT = Math.min(GT, yT.bottom);
                  dT - TT >= Math.max(NT.height / 2, wT.height + 24) && (oT = TT, VT = dT)
                }
                const hT = TT.top + TT.height / 2 < (oT + VT) / 2 ? VT - ux - wT.height : oT + ux;
                return {
                  left: YT,
                  top: Math.max(ux, hT)
                }
              }(wT.getBoundingClientRect(), {
                width: rT.offsetWidth,
                height: rT.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Kr)) || 0, null !== NT && void 0 !== NT && NT.isConnected ? NT.getBoundingClientRect() : null);
              rT.style.transform = `translate3d(${Math.round(xT)}px, ${Math.round(YT)}px, 0)`, rT.style.visibility = "visible"
            };
          return dT(), () => {
            cancelAnimationFrame(TT)
          }
        }), [wT]), (0, zT.jsx)("div", {
          ref: yT,
          className: NT,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: dT
        })
      };
    var kx = NT(1763),
      Xx = NT(11557),
      Ux = NT(1828),
      lx = NT(4114),
      bx = NT(11561),
      gx = NT(11570);
    const ex = {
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
      Lx = () => {
        const {
          t: TT
        } = (0, yT.G)(), wT = (0, WT.y)(), NT = (0, Xx.b)(), dT = (0, Ey.l)("_tasks"), rT = (0, Ey.l)("_availableLeaderboards");
        if (!wT) return null;
        const xT = (TT => {
          let {
            hasShop: wT,
            hasTasksOrLeaderboards: NT,
            canInvite: dT
          } = TT;
          const yT = [];
          return wT && yT.push("shop"), NT && yT.push("tasks"), dT && yT.push("invite"), yT.push("leave"), yT
        })({
          hasShop: NT,
          hasTasksOrLeaderboards: !(!dT && !rT),
          canInvite: (0, lx.e)()
        });
        return (0, zT.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: xT.map((wT => {
            const {
              icon: NT,
              labelKey: dT
            } = ex[wT], yT = "leave" === wT ? Ux.Q : Ux.f;
            return (0, zT.jsx)(yT, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (TT => {
                  switch (TT) {
                    case "shop":
                      return oT.h.Xh(gx.k), void GT.b.set({
                        openEverythingMenuName: GN.i.SHOP
                      });
                    case "tasks":
                      return void oT.h.Xh("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, lx.g)();
                    case "leave":
                      (0, bx.e)()
                  }
                })(wT)
              },
              children: (0, zT.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, zT.jsx)(kx.d, {
                  name: NT
                }), (0, zT.jsx)("span", {
                  children: TT(dT)
                })]
              })
            }, wT)
          }))
        })
      };
    var Ex = NT(2466);
    const ix = BT.B,
      cx = ["forward", "backward", "left", "right", "sprint"],
      Kx = TT => TT.ctrlKey || TT.altKey || "Alt" === TT.key || "ArrowUp" === TT.key || "ArrowDown" === TT.key || "Tab" === TT.code || "/" === TT.key || "Slash" === TT.code;
    class jx {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(BT.$).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(TT) {
        this.armed = TT
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || wT ? !TT.repeat && this.swallowedKeys.delete(TT.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(TT.code),
          continues: !1
        } : "Escape" === TT.key || TT.repeat && !this.swallowedKeys.has(TT.code) ? {
          swallow: !1,
          continues: !1
        } : NT ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(TT.code), {
          swallow: !0,
          continues: (0, WT.f)(TT)
        })
      }
      onKeyUp(TT) {
        return this.swallowedKeys.delete(TT.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const yT = (0, BT.q)(TT.values, this.previousHeld),
          rT = null === NT ? -1 : (0, BT.l)(NT),
          xT = rT >= 0 && yT[rT] && !this.previousHeld[rT],
          YT = yT.some(((TT, wT) => TT && !this.previousHeld[wT] && wT !== rT)),
          GT = Math.hypot(TT.leftStick.x, TT.leftStick.y) >= ix,
          oT = Math.hypot(TT.rightStick.x, TT.rightStick.y) >= ix,
          VT = GT && !this.leftStickWasPressed || oT && !this.rightStickWasPressed;
        this.previousHeld = yT, this.leftStickWasPressed = GT, this.rightStickWasPressed = oT;
        let hT = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, hT = !0);
        const mT = !wT && xT && !dT,
          WT = !mT && this.armed && !wT && (YT || VT);
        return (mT || WT) && (this.consumeNextFrame = !0, this.consumeAfterContinue = WT, hT = !0), {
          continues: WT,
          back: mT,
          consumeHeld: hT
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Px = new Set([...Ex.j, ...Ex.F]),
      qx = TT => ((TT, wT, NT) => {
        const dT = Object.keys(wT).filter((dT => !NT.has(dT) && wT[dT].includes(TT)));
        return dT.length > 0 && dT.every((TT => cx.includes(TT)))
      })(TT, Ex.z, Px),
      zx = (TT, wT, NT) => {
        const dT = new jx,
          yT = TT => {
            if (!TT.isTrusted) return;
            const {
              swallow: NT,
              continues: yT
            } = dT.onKeyDown(TT, !(0, WT.C)(TT) || (0, Cd.g)() || (0, oN.u)(), qx(TT.code));
            NT && (TT.stopImmediatePropagation(), Kx(TT) && TT.preventDefault()), yT && ((0, WT.v)("keyboardMouse"), wT())
          },
          rT = TT => {
            TT.isTrusted && dT.onKeyUp(TT) && (TT.stopImmediatePropagation(), Kx(TT) && TT.preventDefault())
          },
          YT = () => {
            dT.forgetKeys()
          };
        window.addEventListener("keydown", yT, !0), window.addEventListener("keyup", rT, !0), window.addEventListener("blur", YT);
        const GT = xT.e.onFrame((TT => {
            const yT = hT.d.getActiveConsumerName(),
              rT = NT(),
              xT = rT ? (0, VT.m)("menuBack") : null,
              YT = null !== yT && "gameplay" !== yT,
              {
                continues: GT,
                back: oT,
                consumeHeld: BT
              } = dT.onPadFrame(TT, YT, xT, (0, WT.k)(TT));
            if (BT) {
              const TT = (0, mT.g)().swapSticks ? "right" : "left";
              hT.d.consumeAllHeld(dT.consumeLeavesMoveStick() ? TT : null)
            }
            oT ? null === rT || void 0 === rT || rT() : GT && wT()
          })),
          oT = (0, Cd.i)(`pressToContinue:${TT}`, (() => dT.blocksGameplay()));
        return {
          setArmed: TT => {
            dT.setArmed(TT)
          },
          dispose: () => {
            window.removeEventListener("keydown", yT, !0), window.removeEventListener("keyup", rT, !0), window.removeEventListener("blur", YT), GT(), oT()
          }
        }
      };
    var sx = NT(9088),
      ax = NT(5951),
      px = NT(5122),
      nx = NT(10893);
    const vx = TT => {
        let {
          text: wT
        } = TT;
        return (0, zT.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: wT
        })
      },
      Jx = TT => {
        let {
          label: wT,
          hint: NT,
          options: dT,
          value: rT,
          onChange: xT
        } = TT;
        const {
          t: YT
        } = (0, yT.G)();
        return (0, zT.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, zT.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, zT.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, zT.jsx)("div", {
                className: "SliderText",
                children: wT
              }), NT && (0, zT.jsx)("div", {
                className: "ControllerSettingsHint",
                children: NT
              })]
            }), (0, zT.jsx)(px.c, {
              options: dT.map((TT => ({
                label: "label" in TT ? TT.label : YT(TT.labelKey),
                value: TT.value
              }))),
              value: rT,
              onChange: TT => {
                xT(TT.value)
              }
            })]
          })
        })
      },
      Ox = TT => {
        let {
          settingKey: wT,
          label: NT,
          range: dT,
          format: yT
        } = TT;
        const rT = (0, mT.q)();
        return (0, zT.jsx)(sx.g, {
          name: NT,
          min: dT.min,
          max: dT.max,
          step: dT.step,
          padStep: dT.step,
          initValue: rT[wT],
          format: yT,
          onChange: TT => {
            (0, mT.o)({
              [wT]: (0, nx.v)(TT, dT)
            })
          }
        })
      };
    var Cx = NT(11575),
      Zx = NT(11580);
    const Ix = TT => TT instanceof DOMException && ("SecurityError" === TT.name || "NotAllowedError" === TT.name),
      tx = TT => {
        const [wT] = [...TT.controllers].sort(((TT, wT) => Zx.p[TT] - Zx.p[wT]));
        return Zx.o[wT]
      },
      Qx = TT => {
        (0, Cx.b)().allowPhoneMotion().catch((wT => {
          TT && Ix(wT) ? TT() : console.warn("Could not enable the motion sensor", wT)
        }))
      },
      Hx = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      TY = TT => {
        let {
          status: wT
        } = TT;
        const {
          t: NT
        } = (0, yT.G)(), [dT, rT] = (0, jT.useState)(null), xT = `${wT.controllers.join(",")}|${wT.phoneMotion}`;
        (0, jT.useEffect)((() => {
          rT(null)
        }), [xT]);
        const YT = () => {
          (0, Cx.b)().connectController().then((TT => {
            rT(TT > 0 ? "openFailed" : null)
          })).catch((TT => {
            Ix(TT) ? rT("needsClick") : console.warn("Could not connect motion controller", TT)
          }))
        };
        if (wT.hidSupported) {
          let TT = NT("controller:settingsGyroConnectHint");
          return "needsClick" === dT ? TT = NT("controller:settingsGyroConnectNeedsClick") : "openFailed" === dT ? TT = NT("controller:settingsGyroOpenFailed") : wT.controllers.length > 0 && (TT = NT("controller:settingsGyroConnected", {
            name: tx(wT)
          })), (0, zT.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, zT.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, zT.jsx)("div", {
                className: "ControllerSettingsHint",
                children: TT
              }), (0, zT.jsx)(Ux.f, {
                onClick: YT,
                children: NT("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === wT.phoneMotion) return (0, zT.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, zT.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === dT && (0, zT.jsx)("div", {
              className: "ControllerSettingsHint",
              children: NT("controller:settingsGyroAllowNeedsTap")
            }), (0, zT.jsx)(Ux.f, {
              onClick: () => {
                Qx((() => {
                  rT("needsTap")
                }))
              },
              children: NT("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const GT = Hx[wT.phoneMotion];
        return GT ? (0, zT.jsx)("div", {
          className: "ControllerSettingsHint",
          children: NT(GT)
        }) : null
      },
      wY = () => {
        const {
          t: TT
        } = (0, yT.G)(), wT = (0, mT.q)(), NT = (0, Cx.c)(), dT = (0, WT.A)(), rT = !NT.hidSupported && NT.phoneSupported && !NT.padConnected, xT = (NT.hidSupported || NT.phoneSupported) && !rT, YT = (0, VT.m)("pause");
        return (0, zT.jsxs)(zT.Fragment, {
          children: [(0, zT.jsx)(vx, {
            text: TT("controller:settingsGyro")
          }), rT && (0, zT.jsx)("div", {
            className: "ControllerSettingsHint",
            children: TT("controller:settingsGyroPhoneNeedsController")
          }), !xT && !rT && (0, zT.jsx)("div", {
            className: "ControllerSettingsHint",
            children: TT(NT.hidBlocked || NT.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), xT && (0, zT.jsx)(sx.c, {
            label: TT(NT.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: wT.gyroAiming,
            onClick: TT => {
              var wT, NT;
              (0, mT.o)({
                gyroAiming: TT
              });
              const dT = null === (wT = null === (NT = navigator.userActivation) || void 0 === NT ? void 0 : NT.isActive) || void 0 === wT || wT;
              if (!TT || !dT) return;
              const yT = (0, Cx.b)(),
                rT = yT.getStatus();
              rT.hidSupported ? yT.connectControllerIfNoneGranted().catch((TT => {
                console.warn("Motion controller picker unavailable", TT)
              })) : "needsPermission" === rT.phoneMotion && Qx()
            },
            circleInfoText: TT(NT.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), xT && NT.hidSupported && (0, zT.jsx)("div", {
            className: "ControllerSettingsHint",
            children: TT("controller:settingsGyroSteamHint")
          }), xT && wT.gyroAiming && (0, zT.jsxs)(zT.Fragment, {
            children: [(0, zT.jsx)(TY, {
              status: NT
            }), (0, zT.jsx)(Ox, {
              settingKey: "gyroSensitivity",
              label: TT("controller:settingsGyroSensitivity"),
              range: nx.Q,
              format: nx.L
            }), (0, zT.jsx)(Jx, {
              label: TT("controller:settingsGyroActivation"),
              hint: "aiming" === wT.gyroActivation && (0, zT.jsx)(ax.c, {
                text: TT("controller:settingsGyroAimingHint", {
                  button: ax.f
                }),
                glyph: (0, VT.m)("use")
              }),
              options: nx.O,
              value: wT.gyroActivation,
              onChange: TT => {
                (0, mT.o)({
                  gyroActivation: TT
                })
              }
            }), "button" === wT.gyroActivation && (0, zT.jsx)(Jx, {
              label: TT("controller:settingsGyroButton"),
              hint: TT("controller:settingsGyroButtonHint"),
              options: nx.r.filter((TT => TT !== YT || TT === wT.gyroButton)).map((TT => ({
                label: Fy(dT, TT),
                value: TT
              }))),
              value: wT.gyroButton,
              onChange: TT => {
                (0, mT.o)({
                  gyroButton: TT
                })
              }
            })]
          })]
        })
      };
    var NY = NT(2051);
    const dY = () => {
      const {
        t: TT
      } = (0, yT.G)(), wT = (0, mT.q)(), NT = (0, WT.A)();
      return (0, zT.jsxs)(zT.Fragment, {
        children: [(0, zT.jsx)(vx, {
          text: TT("controller:settingsAccessibility")
        }), (0, zT.jsx)(sx.c, {
          label: TT("controller:settingsSwapConfirmBack"),
          checked: (0, VT.Q)(wT.swapConfirmBack, NT),
          onClick: TT => {
            (0, mT.o)({
              swapConfirmBack: TT === (0, VT.Q)(null, NT) ? null : TT
            }), NY.f.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: TT("controller:settingsSwapConfirmBackInfo")
        }), (0, zT.jsx)(Jx, {
          label: TT("controller:settingsButtonRepeat"),
          hint: TT("controller:settingsButtonRepeatHint"),
          options: nx.o,
          value: wT.buttonRepeat,
          onChange: TT => {
            (0, mT.o)({
              buttonRepeat: TT
            })
          }
        }), (0, zT.jsx)(Jx, {
          label: TT("controller:settingsTapHoldTime"),
          hint: TT("controller:settingsTapHoldTimeHint"),
          options: nx.tb,
          value: wT.tapHoldTime,
          onChange: TT => {
            (0, mT.o)({
              tapHoldTime: TT
            })
          }
        }), (0, zT.jsx)(Jx, {
          label: TT("controller:settingsEmoteButton"),
          hint: TT("wheel" === wT.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: nx.D,
          value: wT.emoteButton,
          onChange: TT => {
            (0, mT.o)({
              emoteButton: TT
            })
          }
        }), (0, zT.jsx)(Jx, {
          label: TT("controller:settingsAttackMode"),
          hint: TT("toggle" === wT.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: nx.l,
          value: wT.attackMode,
          onChange: TT => {
            (0, mT.o)({
              attackMode: TT
            })
          }
        }), (0, zT.jsx)(sx.c, {
          label: TT("controller:settingsLargePointer"),
          checked: wT.largePointer,
          onClick: TT => {
            (0, mT.o)({
              largePointer: TT
            })
          },
          circleInfoText: TT("controller:settingsLargePointerInfo")
        })]
      })
    };
    var yY = NT(11584);
    const rY = new class {
        constructor(TT) {
          this.router = TT, this.current = null
        }
        claim(TT, wT) {
          const NT = this.current;
          NT && (this.current = null, NT.release(), NT.onTakenOver());
          const dT = this.router.register({
              ...TT,
              name: "capture"
            }),
            yT = {
              release: dT,
              onTakenOver: wT
            };
          return this.current = yT, () => {
            this.current === yT && (this.current = null), dT()
          }
        }
      }(hT.d),
      xY = TT => {
        (0, jT.useEffect)((() => {
          if (!TT) return;
          const wT = TT();
          let NT = !1;
          const dT = () => {
              NT || (NT = !0, wT.onEnd())
            },
            yT = rY.claim({
              isActive: () => !NT,
              onFrame: TT => {
                wT.onFrame(TT, dT)
              }
            }, dT),
            rT = void 0 === wT.timeoutMs ? void 0 : window.setTimeout(dT, wT.timeoutMs),
            xT = TT => {
              "Escape" === TT.key && (TT.preventDefault(), TT.stopPropagation(), dT())
            };
          return window.addEventListener("keydown", xT, !0), () => {
            NT = !0, yT(), window.clearTimeout(rT), window.removeEventListener("keydown", xT, !0)
          }
        }), [TT])
      },
      YY = TT => {
        let {
          row: wT,
          capturing: NT,
          onCapture: dT,
          holdFillRef: rT,
          onRebind: xT,
          swapped: YT
        } = TT;
        const {
          t: GT
        } = (0, yT.G)();
        if ("fixed" === wT.kind) return (0, zT.jsx)(Mr.d, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, zT.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, zT.jsx)("div", {
              className: "ControlName",
              children: GT(wT.labelKey)
            }), (0, zT.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, zT.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, zT.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, zT.jsx)(Ry, {
                    glyph: "move" === wT.stick ? (0, VT.A)() : (0, VT.x)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: oT
        } = wT, hT = (0, VT.m)(oT), mT = (0, VT.q)(oT), WT = hT !== mT && (0, VT.e)(oT, mT);
        return (0, zT.jsxs)(Mr.d, {
          level: 2,
          surface: "panel",
          className: qT()("ControlRow PadControlRow", {
            Capturing: NT
          }),
          children: [(0, zT.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, zT.jsx)("div", {
              className: "ControlName",
              children: GT(nx.j[oT])
            }), (0, zT.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!NT && (0, zT.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, zT.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    dT(oT)
                  },
                  children: (0, zT.jsx)(Ry, {
                    glyph: hT
                  })
                }), WT && (0, zT.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: GT("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    xT(oT, mT)
                  },
                  children: (0, zT.jsx)(kx.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), NT && (0, zT.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, zT.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, zT.jsx)("span", {
                    children: GT("controller:settingsCapturePrompt")
                  }), (0, zT.jsx)("div", {
                    ref: rT,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, zT.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    dT(null)
                  },
                  children: "\xd7"
                })]
              }), NT && (0, zT.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, zT.jsx)(ax.c, {
                  text: GT((0, VT.e)(oT, (0, VT.m)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: ax.f
                  }),
                  glyph: (0, VT.m)("menuBack")
                })
              })]
            })]
          }), YT.map((TT => (0, zT.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, zT.jsx)(ax.c, {
              text: GT("controller:settingsSwapNotice", {
                action: GT(nx.j[TT]),
                button: ax.f
              }),
              glyph: (0, VT.m)(TT)
            })
          }, TT))), NT && (0, zT.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${nx.t}ms`
            }
          })]
        })
      },
      GY = [],
      oY = TT => {
        let {
          layoutSetting: wT
        } = TT;
        const {
          t: NT
        } = (0, yT.G)(), dT = (0, mT.q)();
        (0, WT.A)();
        const rT = (0, jT.useRef)(null),
          [xT, YT] = (0, jT.useState)(null),
          GT = (0, jT.useCallback)(((TT, wT) => {
            const NT = (0, mT.g)().bindings;
            (0, VT.K)(TT, wT);
            const dT = (0, VT.D)(NT, TT);
            YT(dT.length > 0 ? {
              action: TT,
              swapped: dT
            } : null)
          }), []),
          [oT, FT] = ((TT, wT) => {
            const [NT, dT] = (0, jT.useState)(null), yT = (0, jT.useMemo)((() => NT ? () => {
              const yT = (0, VT.m)("menuBack"),
                rT = new nx.d(yT, (0, VT.m)("menuConfirm"), (TT => (0, VT.e)(NT, TT)));
              return {
                onFrame: (dT, xT) => {
                  var YT;
                  const GT = dT.frame.timestampMs,
                    oT = rT.update({
                      ...dT,
                      isDown: TT => (0, BT.N)(dT.frame.values, TT)
                    }, GT);
                  null === (YT = TT.current) || void 0 === YT || YT.style.setProperty("width", 100 * rT.getBindHoldProgress(GT) + "%"), oT && ("bind" === oT.kind ? (hT.d.consumeButton(oT.button), wT(NT, oT.button)) : hT.d.consumeButton(yT), xT())
                },
                onEnd: () => {
                  dT(null)
                },
                timeoutMs: nx.t
              }
            } : null), [NT, TT, wT]);
            return xY(yT), [NT, dT]
          })(rT, GT),
          RT = TT => {
            TT && YT(null), FT(TT)
          };
        (0, jT.useEffect)((() => {
          if (!xT) return;
          const TT = window.setTimeout((() => {
            YT(null)
          }), nx.pb);
          return () => {
            window.clearTimeout(TT)
          }
        }), [xT]);
        const ST = !dT.swapSticks && 0 === Object.keys(dT.bindings).length;
        return (0, zT.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, zT.jsx)("div", {
            className: "SliderText",
            children: NT("controller:settingsRemap")
          }), (0, zT.jsx)("div", {
            className: "ControllerSettingsHint",
            children: NT("controller:settingsRemapHint")
          }), (0, zT.jsx)(Ux.Q, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: ST,
            onClick: () => {
              RT(null), YT(null), (0, VT.M)()
            },
            children: NT("controller:settingsResetAll")
          }), wT, nx.gb.map(((TT, wT) => (0, zT.jsx)(yY.d, {
            title: NT(TT.titleKey),
            defaultOpen: 0 === wT,
            children: TT.rows.map((TT => (0, zT.jsx)(YY, {
              row: TT,
              capturing: "action" === TT.kind && TT.action === oT,
              onCapture: RT,
              holdFillRef: rT,
              onRebind: GT,
              swapped: "action" === TT.kind && (null === xT || void 0 === xT ? void 0 : xT.action) === TT.action ? xT.swapped : GY
            }, "action" === TT.kind ? TT.action : TT.labelKey)))
          }, TT.titleKey)))]
        })
      },
      VY = TT => {
        let {
          deadzone: wT,
          dotRef: NT,
          labelKey: dT
        } = TT;
        const {
          t: rT
        } = (0, yT.G)();
        return (0, zT.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, zT.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, zT.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * wT + "%",
                height: 100 * wT + "%"
              }
            }), (0, zT.jsx)("div", {
              ref: NT,
              className: "ControllerTesterDot"
            })]
          }), (0, zT.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: rT(dT)
          })]
        })
      },
      hY = (TT, wT, NT, dT) => {
        var yT;
        TT && (TT.style.left = 50 + 50 * Math.max(-1, Math.min(1, wT.x)) + "%", TT.style.top = 50 + 50 * Math.max(-1, Math.min(1, wT.y)) + "%", null === (yT = TT.parentElement) || void 0 === yT || yT.classList.toggle("Active", dT || Math.hypot(wT.x, wT.y) > NT))
      },
      mY = TT => {
        const wT = {
            deadzone: TT.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          NT = {
            deadzone: TT.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return TT.swapSticks ? {
          left: NT,
          right: wT
        } : {
          left: wT,
          right: NT
        }
      },
      WY = () => {
        const {
          t: TT
        } = (0, yT.G)(), wT = (() => {
          const [TT, wT] = (0, jT.useState)((() => xT.e.getActivePad()));
          return (0, Vy.i)(xT.b, (() => {
            wT(xT.e.getActivePad())
          })), TT
        })(), NT = mY((0, mT.q)()), dT = (0, jT.useRef)(null), rT = (0, jT.useRef)(null), YT = (0, jT.useRef)([]), GT = (0, jT.useRef)(null), oT = (0, jT.useRef)(null), [WT, FT] = (TT => {
          const [wT, NT] = (0, jT.useState)(!1), dT = (0, jT.useMemo)((() => wT ? () => {
            const wT = (0, VT.m)("menuBack"),
              dT = new nx.g;
            return {
              onFrame: (NT, yT) => {
                var rT;
                const xT = dT.update({
                  pressed: NT.wasPressed(wT),
                  held: NT.isHeld(wT)
                }, NT.frame.timestampMs);
                null === (rT = TT.current) || void 0 === rT || rT.style.setProperty("width", 100 * xT + "%"), xT >= 1 && (hT.d.consumeButton(wT), yT())
              },
              onEnd: () => {
                NT(!1)
              }
            }
          } : null), [wT, TT]);
          return xY(dT), [wT, NT]
        })(rT);
        (0, jT.useEffect)((() => {
          const TT = TT => {
            for (const NT of BT.cb) {
              const wT = (0, BT.l)(NT),
                dT = YT.current[wT];
              if (!dT) continue;
              const yT = TT.values[wT];
              dT.classList.toggle("Pressed", yT >= BT.B), (0, BT.O)(wT) && dT.style.setProperty("--trigger-fill", `${Math.round(100*yT)}%`)
            }
            const wT = mY((0, mT.g)());
            hY(GT.current, TT.leftStick, wT.left.deadzone, TT.values[(0, BT.l)("LS")] >= BT.B), hY(oT.current, TT.rightStick, wT.right.deadzone, TT.values[(0, BT.l)("RS")] >= BT.B)
          };
          return wT || TT((0, BT.x)()), xT.e.onFrame(TT)
        }), [wT]), (0, jT.useEffect)((() => {
          wT || FT(!1)
        }), [wT, FT]), (0, jT.useEffect)((() => {
          var TT;
          WT && (null === (TT = dT.current) || void 0 === TT || TT.scrollIntoView({
            block: "nearest"
          }))
        }), [WT]);
        const RT = nx.cb.find((TT => TT.value === (null === wT || void 0 === wT ? void 0 : wT.family)));
        return (0, zT.jsxs)("div", {
          ref: dT,
          className: qT()("SettingBox ControllerTester", {
            Testing: WT
          }),
          children: [(0, zT.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, zT.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [wT && (0, zT.jsx)("div", {
                children: TT("controller:settingsTesterFamily", {
                  family: RT ? TT(RT.labelKey) : wT.family
                })
              }), wT && (0, zT.jsx)("div", {
                className: "ControllerTesterPadId",
                children: wT.id
              }), !wT && (0, zT.jsx)("div", {
                children: TT("controller:settingsTesterNoPad")
              })]
            }), (wT || WT) && (0, zT.jsx)(Ux.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                FT(!WT)
              },
              children: TT(WT ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), wT && !WT && (0, zT.jsx)("div", {
            className: "ControllerSettingsHint",
            children: TT("controller:settingsTesterHint")
          }), WT && (0, zT.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, zT.jsx)(ax.c, {
              text: TT("controller:settingsTesterTesting", {
                button: ax.f
              }),
              glyph: (0, VT.m)("menuBack")
            }), (0, zT.jsx)("div", {
              ref: rT,
              className: "ControllerTesterExitFill"
            })]
          }), (0, zT.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, zT.jsx)(VY, {
              deadzone: NT.left.deadzone,
              dotRef: GT,
              labelKey: NT.left.labelKey
            }), (0, zT.jsx)("div", {
              className: "ControllerTesterButtons",
              children: BT.cb.map((TT => {
                const NT = (0, BT.l)(TT);
                return (0, zT.jsx)(Mr.d, {
                  level: 2,
                  ref: TT => {
                    YT.current[NT] = TT
                  },
                  className: (0, BT.O)(NT) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, zT.jsx)(Ry, {
                    glyph: TT,
                    family: null === wT || void 0 === wT ? void 0 : wT.family
                  })
                }, TT)
              }))
            }), (0, zT.jsx)(VY, {
              deadzone: NT.right.deadzone,
              dotRef: oT,
              labelKey: NT.right.labelKey
            })]
          })]
        })
      },
      BY = (0, jT.memo)((function() {
        const {
          t: TT
        } = (0, yT.G)(), wT = (0, mT.q)(), [NT, dT] = (0, jT.useState)(!1);
        return (0, jT.useEffect)((() => {
          if (!NT) return;
          const TT = window.setTimeout((() => {
            dT(!1)
          }), nx.pb);
          return () => {
            window.clearTimeout(TT)
          }
        }), [NT]), (0, zT.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, zT.jsx)(vx, {
            text: TT("controller:settingsLook")
          }), (0, zT.jsx)(Ox, {
            settingKey: "lookSensitivityX",
            label: TT("controller:settingsLookSensitivityX"),
            range: nx.ib,
            format: nx.M
          }), (0, zT.jsx)(Ox, {
            settingKey: "lookSensitivityY",
            label: TT("controller:settingsLookSensitivityY"),
            range: nx.ib,
            format: nx.M
          }), (0, zT.jsx)(Ox, {
            settingKey: "aimLookSensitivity",
            label: TT("controller:settingsAimLookSensitivity"),
            range: nx.k,
            format: nx.M
          }), (0, zT.jsx)(Jx, {
            label: TT("controller:settingsLookCurve"),
            hint: TT("controller:settingsLookCurveHint"),
            options: nx.Z,
            value: wT.lookCurve,
            onChange: TT => {
              (0, mT.o)({
                lookCurve: TT
              })
            }
          }), (0, zT.jsx)(sx.c, {
            label: TT("controller:settingsInvertLookX"),
            checked: wT.invertLookX,
            onClick: TT => {
              (0, mT.o)({
                invertLookX: TT
              })
            }
          }), (0, zT.jsx)(sx.c, {
            label: TT("controller:settingsInvertLookY"),
            checked: wT.invertLookY,
            onClick: TT => {
              (0, mT.o)({
                invertLookY: TT
              })
            }
          }), (0, zT.jsx)(Ox, {
            settingKey: "lookDeadzone",
            label: TT("controller:settingsLookDeadzone"),
            range: nx.z,
            format: nx.H
          }), (0, zT.jsx)(wY, {}), (0, zT.jsx)(vx, {
            text: TT("controller:settingsMovement")
          }), (0, zT.jsx)(Ox, {
            settingKey: "moveDeadzone",
            label: TT("controller:settingsMoveDeadzone"),
            range: nx.z,
            format: nx.H
          }), (0, zT.jsx)(sx.c, {
            label: TT("controller:settingsAutoSprint"),
            checked: wT.autoSprint,
            onClick: TT => {
              (0, mT.o)({
                autoSprint: TT
              })
            },
            circleInfoText: TT("controller:settingsAutoSprintInfo")
          }), (0, zT.jsx)(Jx, {
            label: TT("controller:settingsSneak"),
            options: nx.mb,
            value: wT.sneakMode,
            onChange: TT => {
              (0, mT.o)({
                sneakMode: TT
              })
            }
          }), (0, zT.jsx)(vx, {
            text: TT("controller:settingsButtons")
          }), (0, zT.jsx)(Jx, {
            label: TT("controller:settingsPromptFamily"),
            options: nx.cb,
            value: wT.promptFamily,
            onChange: TT => {
              (0, mT.o)({
                promptFamily: TT
              })
            }
          }), (0, zT.jsx)(sx.c, {
            label: TT("controller:settingsHideButtonHints"),
            checked: wT.hideButtonHints,
            onClick: TT => {
              (0, mT.o)({
                hideButtonHints: TT
              })
            }
          }), (0, zT.jsx)(sx.c, {
            label: TT("controller:settingsVibration"),
            checked: wT.vibration,
            onClick: TT => {
              (0, mT.o)({
                vibration: TT
              }), TT && Ty("preview")
            }
          }), (0, zT.jsx)(Ox, {
            settingKey: "cursorSpeed",
            label: TT("controller:settingsCursorSpeed"),
            range: nx.y,
            format: nx.M
          }), (0, zT.jsx)(sx.c, {
            label: TT("controller:settingsCursorMagnetism"),
            checked: wT.cursorMagnetism,
            onClick: TT => {
              (0, mT.o)({
                cursorMagnetism: TT
              })
            }
          }), (0, zT.jsx)(sx.c, {
            label: TT("controller:settingsMenuBackToCategories"),
            checked: wT.menuBackToCategories,
            onClick: TT => {
              (0, mT.o)({
                menuBackToCategories: TT
              })
            }
          }), (0, zT.jsx)(oY, {
            layoutSetting: (0, zT.jsxs)(zT.Fragment, {
              children: [VT.i.map((NT => (0, zT.jsx)(sx.c, {
                label: TT(nx.V[NT]),
                checked: (0, VT.J)(NT, wT),
                onClick: TT => {
                  dT(!(0, VT.U)(NT, TT))
                }
              }, NT))), NT && (0, zT.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: TT("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, zT.jsx)(dY, {}), (0, zT.jsx)(vx, {
            text: TT("controller:settingsAlternatives")
          }), (0, zT.jsx)("div", {
            className: "ControllerSettingsHint",
            children: TT("controller:settingsAlternativesHint")
          }), (0, zT.jsx)(Jx, {
            label: TT("controller:settingsMenuNavigation"),
            hint: TT("controller:settingsMenuNavigationHint"),
            options: nx._,
            value: wT.menuNavigation,
            onChange: TT => {
              (0, mT.o)({
                menuNavigation: TT
              })
            }
          }), (0, zT.jsx)(Jx, {
            label: TT("controller:settingsInventoryNavigation"),
            hint: TT("controller:settingsInventoryNavigationHint"),
            options: nx.T,
            value: wT.inventoryNavigation,
            onChange: TT => {
              (0, mT.o)({
                inventoryNavigation: TT
              })
            }
          }), (0, zT.jsx)(Jx, {
            label: TT("controller:settingsQuickChat"),
            hint: TT("controller:settingsQuickChatHint"),
            options: nx.eb,
            value: wT.quickChat,
            onChange: TT => {
              (0, mT.o)({
                quickChat: TT
              })
            }
          }), (0, zT.jsx)(Jx, {
            label: TT("controller:settingsLeaderboardButton"),
            hint: TT("controller:settingsLeaderboardButtonHint"),
            options: nx.W,
            value: wT.leaderboardButton,
            onChange: TT => {
              (0, mT.o)({
                leaderboardButton: TT
              })
            }
          }), (0, zT.jsx)(vx, {
            text: TT("controller:settingsTester")
          }), (0, zT.jsx)(WY, {})]
        })
      }));
    (0, yT.d)(dT);
    for (const DY of (0, rT.l)()) DY.connected ? xT.e.handleConnectionEvent(DY) : xT.e.handleDisconnectionEvent(DY);
    const FY = () => null !== xT.e.getActivePad(),
      RY = () => rN.getState(),
      SY = () => rN.isSteppingSlots(),
      AY = (TT, wT) => {
        const NT = Od.getFocused();
        Od.isActive() && NT && TT.contains(NT) && Od.setFocus(wT, {
          scroll: !1
        })
      }
  },
  10841: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      f: () => oT
    });
    var dT = NT(1810),
      yT = NT(1804);
    const rT = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      xT = "28de",
      YT = new Set(["1205"]),
      GT = (TT, wT) => {
        const NT = (0, dT.b)(TT);
        if ((null === NT || void 0 === NT ? void 0 : NT.vendor) === xT) return YT.has(NT.product) ? "steamdeck" : "xbox";
        if (NT && rT[NT.vendor]) return rT[NT.vendor];
        if ((0, yT.d)(TT)) return "nintendo";
        const GT = `${TT} ${null!==wT&&void 0!==wT?wT:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(GT) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(GT) ? "nintendo" : /steam deck/.test(GT) ? "steamdeck" : "xbox"
      },
      oT = TT => {
        var wT;
        return (null === (wT = (0, dT.b)(TT)) || void 0 === wT ? void 0 : wT.vendor) === xT
      }
  },
  10906: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => oT,
      h: () => YT
    });
    var dT = NT(10837);
    const yT = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      rT = new Set(["capture", "gameplay"]),
      xT = ["Up", "Down", "Left", "Right"],
      YT = TT => xT.includes(TT),
      GT = .25;
    const oT = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(dT.$).fill(!1), this.previousHeld = new Array(dT.$).fill(!1), this.consumedButtons = new Array(dT.$).fill(!1), this.suppressedReleases = new Array(dT.$).fill(!1), this.wakeOwned = new Array(dT.$).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, dT.x)()
      }
      register(TT) {
        return this.consumers.has(TT.name) && console.warn(`Controller consumer "${TT.name}" registered twice; the newer one replaces it.`), this.consumers.set(TT.name, TT), () => {
          var wT;
          this.consumers.get(TT.name) === TT && (this.activeName === TT.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (wT = this.peek) || void 0 === wT ? void 0 : wT.over) === TT.name && (this.peek = null), this.consumers.delete(TT.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(TT) {
        return this.held[(0, dT.l)(TT)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(dT.$).fill(!1), this.previousHeld = new Array(dT.$).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, dT.x)()
      }
      dispatch(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = TT, this.previousHeld = this.held, this.held = (0, dT.q)(TT.values, this.previousHeld);
        for (let rT = 0; rT < dT.$; rT++) this.suppressedReleases[rT] = !this.held[rT] && this.consumedButtons[rT], this.held[rT] || (this.consumedButtons[rT] = !1), this.wakeOwned[rT] && (this.held[rT] ? (this.consumedButtons[rT] = !0, this.wakeOwned[rT] = !1) : TT.values[rT] < dT.Y && (this.wakeOwned[rT] = !1));
        Math.hypot(TT.leftStick.x, TT.leftStick.y) < GT && (this.leftStickConsumed = !1), Math.hypot(TT.rightStick.x, TT.rightStick.y) < GT && (this.rightStickConsumed = !1);
        const yT = this.pickActive();
        if ((null === yT || void 0 === yT ? void 0 : yT.name) !== this.activeName) {
          var xT, YT, oT, VT, hT, mT;
          const TT = this.activeName,
            wT = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            NT = null !== (xT = null === yT || void 0 === yT || null === (YT = yT.peek) || void 0 === YT ? void 0 : YT.call(yT)) && void 0 !== xT ? xT : null,
            rT = null === TT && !!NT && !(null === (oT = this.consumers.get(NT.over)) || void 0 === oT || !oT.onPeekFrame),
            GT = NT && (NT.over === TT || rT) ? NT : null,
            WT = null !== this.peek && this.peek.over === (null === yT || void 0 === yT ? void 0 : yT.name) ? this.peek : null;
          this.deactivateCurrent(null !== GT, null !== WT), this.activeName = null !== (VT = null === yT || void 0 === yT ? void 0 : yT.name) && void 0 !== VT ? VT : null, null === TT || this.handOffPending || this.consumeAllHeld();
          const BT = null === (hT = null !== GT && void 0 !== GT ? GT : WT) || void 0 === hT ? void 0 : hT.stick;
          "left" === BT && wT.left ? this.leftStickConsumed = !1 : "right" === BT && wT.right && (this.rightStickConsumed = !1), this.peek = GT, yT || null === TT ? yT && (null === (mT = this.idleResume) || void 0 === mT ? void 0 : mT.name) === yT.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: TT,
            left: wT.left && this.leftStickConsumed,
            right: wT.right && this.rightStickConsumed
          }, yT && (this.idleResume = null);
          for (let yT = 0; yT < dT.$; yT++) this.previousHeld[yT] && !this.held[yT] && (this.suppressedReleases[yT] = !0)
        }
        var WT, BT;
        (this.handOffPending = !1, yT) && (NT && !rT.has(yT.name) && this.consumeWakePress(yT), yT.onFrame(this.buildInput(TT, wT, NT)), this.peek && (null === (WT = this.consumers.get(this.peek.over)) || void 0 === WT || null === (BT = WT.onPeekFrame) || void 0 === BT || BT.call(WT, this.buildInput(TT, wT, !1, this.peek.stick))))
      }
      consumeWakePress(TT) {
        for (let yT = 0; yT < dT.$; yT++) {
          var wT, NT;
          const rT = dT.cb[yT];
          (null !== (wT = null === (NT = TT.wakePressActs) || void 0 === NT ? void 0 : NT.call(TT, rT)) && void 0 !== wT ? wT : xT.includes(rT)) || (this.held[yT] ? this.consumedButtons[yT] = !0 : this.lastFrame.values[yT] >= dT.W && (this.wakeOwned[yT] = !0))
        }
      }
      pickActive() {
        for (const TT of yT) {
          const wT = this.consumers.get(TT);
          if (wT && wT.isActive()) return wT
        }
        return null
      }
      deactivateCurrent() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var NT, dT, yT, rT;
        this.activeName && (null === (NT = this.consumers.get(this.activeName)) || void 0 === NT || null === (dT = NT.onDeactivate) || void 0 === dT || dT.call(NT, TT));
        this.peek && !wT && (null === (yT = this.consumers.get(this.peek.over)) || void 0 === yT || null === (rT = yT.onDeactivate) || void 0 === rT || rT.call(yT, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let yT = 0; yT < dT.$; yT++) this.held[yT] && (this.consumedButtons[yT] = !0);
        const {
          leftStick: wT,
          rightStick: NT
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== TT && (this.leftStickConsumed || Math.hypot(wT.x, wT.y) >= GT), this.rightStickConsumed = "right" !== TT && (this.rightStickConsumed || Math.hypot(NT.x, NT.y) >= GT)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(TT) {
        const wT = (0, dT.l)(TT);
        this.held[wT] && (this.consumedButtons[wT] = !0)
      }
      buildInput(TT, wT, NT, yT) {
        const rT = this.held,
          xT = this.previousHeld,
          YT = yT ? new Array(dT.$).fill(!0) : [...this.consumedButtons],
          GT = yT ? YT : [...this.suppressedReleases],
          oT = !this.leftStickConsumed && (!yT || "left" === yT),
          VT = !this.rightStickConsumed && (!yT || "right" === yT);
        return {
          frame: TT,
          dtMs: wT,
          isHeld: TT => {
            const wT = (0, dT.l)(TT);
            return rT[wT] && !YT[wT]
          },
          wasPressed: TT => {
            const wT = (0, dT.l)(TT);
            return rT[wT] && !xT[wT] && !YT[wT]
          },
          wasReleased: TT => {
            const wT = (0, dT.l)(TT);
            return !rT[wT] && xT[wT] && !GT[wT]
          },
          value: wT => {
            const NT = (0, dT.l)(wT);
            return YT[NT] ? 0 : TT.values[NT]
          },
          leftStick: oT ? TT.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: VT ? TT.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: NT
        }
      }
    }
  },
  10882: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT.g,
      f: () => mT.i,
      g: () => bT,
      k: () => gT,
      o: () => eT,
      q: () => LT
    });
    var dT = NT(78),
      yT = NT(1056),
      rT = NT(32),
      xT = NT(1826),
      YT = NT(46),
      GT = NT(10891),
      oT = NT(10837),
      VT = NT(10875),
      hT = NT(10830),
      mT = NT(2490),
      WT = NT(10893);
    const BT = {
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
      FT = "controllerSettings",
      RT = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      ST = ["auto", ...GT.c],
      AT = TT => wT => "number" === typeof wT && Number.isFinite(wT) ? (0, WT.v)(wT, TT) : void 0,
      DT = TT => "boolean" === typeof TT ? TT : void 0,
      MT = TT => wT => (0, yT.j)(TT, wT) ? wT : void 0,
      uT = {
        lookSensitivityX: AT(WT.ib),
        lookSensitivityY: AT(WT.ib),
        aimLookSensitivity: AT(WT.k),
        invertLookX: DT,
        invertLookY: DT,
        lookCurve: MT(oT.S),
        lookDeadzone: AT(WT.z),
        moveDeadzone: AT(WT.z),
        swapSticks: DT,
        autoSprint: DT,
        sneakMode: MT(["toggle", "hold"]),
        tapHoldTime: MT(["short", "medium", "long"]),
        attackMode: MT(["hold", "toggle"]),
        promptFamily: MT(ST),
        hideButtonHints: DT,
        vibration: DT,
        cursorSpeed: AT(WT.y),
        cursorMagnetism: DT,
        buttonRepeat: MT(oT.m),
        largePointer: DT,
        menuBackToCategories: DT,
        swapConfirmBack: DT,
        menuNavigation: MT(["hybrid", "focus", "cursor"]),
        inventoryNavigation: MT(["hybrid", "slot", "cursor"]),
        quickChat: MT(["wheel", "off"]),
        leaderboardButton: MT(["shop", "leaderboard"]),
        gyroAiming: DT,
        gyroSensitivity: AT(WT.Q),
        gyroActivation: MT(["always", "aiming", "button"]),
        gyroButton: MT(oT.cb),
        emoteButton: MT(["tapHold", "wheel"])
      },
      fT = [{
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
      kT = TT => {
        const wT = {};
        if ("object" !== typeof TT || null === TT) return wT;
        for (const [NT, dT] of Object.entries(TT)) Object.prototype.hasOwnProperty.call(VT.h, NT) && (0, yT.j)(oT.cb, dT) && (wT[NT] = dT);
        return wT
      },
      XT = TT => {
        const wT = {};
        for (const NT of Object.keys(BT))("bindings" === NT ? Object.keys(TT.bindings).length > 0 : TT[NT] !== BT[NT]) && (wT[NT] = TT[NT]);
        0 !== Object.keys(wT).length ? YT.i.setItem(FT, wT) : YT.i.removeItem(FT)
      };
    let UT = (() => {
        const TT = YT.i.getItem(FT),
          wT = (TT => {
            const wT = "object" === typeof TT && null !== TT ? TT : {},
              NT = {
                ...BT,
                bindings: kT(wT.bindings)
              };
            for (const yT of Object.keys(uT)) {
              const TT = uT[yT](wT[yT]);
              void 0 !== TT && (NT[yT] = TT)
            }
            const dT = Object.keys(wT).filter((TT => !!Object.prototype.hasOwnProperty.call(BT, TT) && ("bindings" === TT ? "object" !== typeof wT.bindings || null === wT.bindings || Object.keys(wT.bindings).length !== Object.keys(NT.bindings).length : NT[TT] !== wT[TT])));
            return dT.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${dT.join(", ")}`), NT
          })(TT);
        return null !== TT && void 0 !== TT && XT(wT), wT
      })(),
      lT = {
        ...UT,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const TT = {},
            wT = new URLSearchParams(window.location.search);
          for (const {
              param: NT,
              key: dT
            }
            of fT) {
            const yT = uT[dT](wT.get(NT));
            void 0 !== yT && (TT[dT] = yT)
          }
          return TT
        })()
      };
    const bT = () => lT,
      gT = () => {
        var TT, wT;
        const NT = bT().promptFamily;
        return "auto" !== NT ? NT : null !== (TT = null === (wT = hT.e.getActivePad()) || void 0 === wT ? void 0 : wT.family) && void 0 !== TT ? TT : "xbox"
      },
      eT = TT => {
        const wT = lT;
        UT = {
          ...UT,
          ...TT
        }, XT(UT), lT = {
          ...lT,
          ...TT
        }, (TT => {
          rT.h.Xh(mT.i, lT), RT.some((wT => TT[wT] !== lT[wT])) && rT.h.Xh(mT.g, lT)
        })(wT)
      },
      LT = () => {
        const [TT, wT] = (0, dT.useState)(lT);
        return (0, xT.i)(mT.i, wT), TT
      }
  },
  11318: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    const dT = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      yT = TT => dT.has(TT)
  },
  10830: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT.c,
      e: () => RT
    });
    var dT = NT(10837),
      yT = NT(10841);
    const rT = .1,
      xT = .3;
    class YT {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(TT, wT) {
        const NT = null === this.lastMs ? 0 : Math.min(Math.max(0, wT - this.lastMs), 100);
        this.lastMs = wT;
        const dT = Math.hypot(TT.x, TT.y);
        if (dT >= xT) return this.anchor = null, void(this.returning = !0);
        dT >= rT || (this.returning = !1);
        const yT = this.anchor;
        if (!yT || Math.hypot(TT.x - yT.x, TT.y - yT.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: TT.x,
          y: TT.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += NT, this.steadyMs < 1e3) return;
        const YT = Math.max(dT, Math.hypot(yT.x, yT.y));
        YT < rT ? this.deadzone = 0 : this.returning && (this.deadzone = YT + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(TT) {
        return Math.hypot(TT.x, TT.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : TT
      }
    }
    var GT = NT(10850),
      oT = NT(1797),
      VT = NT(1804),
      hT = NT(10858),
      mT = NT(2490);
    const WT = xT,
      BT = TT => {
        const wT = new Array(dT.$).fill(0);
        for (let NT = 0; NT < dT.$ && NT < TT.buttons.length; NT++) {
          const yT = TT.buttons[NT];
          wT[NT] = yT.pressed && !(0, dT.O)(NT) ? Math.max(yT.value, dT.B) : yT.value
        }
        return wT
      },
      FT = (TT, wT) => {
        var NT, dT;
        return {
          x: null !== (NT = TT.axes[wT]) && void 0 !== NT ? NT : 0,
          y: null !== (dT = TT.axes[wT + 1]) && void 0 !== dT ? dT : 0
        }
      };
    const RT = new class {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GT.d;
        this.readGamepads = TT, this.requireTrustedPads = wT, this.nativeReader = NT, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = TT => {
          TT.isTrusted && this.trustedIndices.add(TT.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = TT => {
          this.trustedIndices.delete(TT.gamepad.index)
        }, this.wm = TT => {
          if (this.rafId = 0, !this.running) return;
          const wT = 0 === this.lastTimestampMs ? 16 : Math.min(100, TT - this.lastTimestampMs);
          this.lastTimestampMs = TT;
          try {
            this.poll(TT, wT)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.wm))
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
      onFrame(TT) {
        return this.frameListeners.add(TT), () => {
          this.frameListeners.delete(TT)
        }
      }
      onActivePadChanged(TT) {
        return this.connectionListeners.add(TT), () => {
          this.connectionListeners.delete(TT)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(TT) {
        return this.connectedListeners.add(TT), () => {
          this.connectedListeners.delete(TT)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const TT = this.readPads()[this.activeInfo.index],
          wT = TT ? this.readPad(TT) : null;
        return wT && wT.id === this.activeInfo.id ? TT : null
      }
      poll(TT, wT) {
        var NT, yT;
        const rT = this.readPads();
        let xT = null,
          GT = !1;
        const oT = [],
          VT = Math.max(rT.length, this.slots.length);
        for (let DT = 0; DT < VT; DT++) {
          var hT;
          const wT = DT < rT.length ? rT[DT] : null,
            NT = wT ? this.readPad(wT) : null;
          if (!NT || !NT.connected || !this.isUsable(NT)) {
            this.slots[DT] = null;
            continue
          }
          let yT = this.slots[DT];
          yT && yT.id === NT.id || (yT = {
            id: NT.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new YT,
            rightRest: new YT
          }, this.slots[DT] = yT);
          const VT = FT(NT, 0),
            mT = FT(NT, 2);
          !yT.leftSettled && Math.hypot(VT.x, VT.y) < WT && (yT.leftSettled = !0), !yT.rightSettled && Math.hypot(mT.x, mT.y) < WT && (yT.rightSettled = !0), yT.leftRest.observe(VT, TT), yT.rightRest.observe(mT, TT);
          const RT = BT(NT),
            ST = (0, dT.q)(RT, yT.held),
            AT = yT.held,
            MT = ST.map(((TT, wT) => TT && !AT[wT]));
          yT.held = ST;
          const uT = {
            pad: NT,
            slot: yT,
            values: RT
          };
          DT === (null === (hT = this.activeInfo) || void 0 === hT ? void 0 : hT.index) && NT.id === this.activeInfo.id ? (xT = uT, GT = MT.includes(!0)) : MT.includes(!0) && oT.push({
            polled: uT,
            rose: MT
          })
        }
        const mT = this.slots.some((TT => null !== TT));
        if (mT !== this.anyPadConnected) {
          this.anyPadConnected = mT;
          for (const TT of this.connectedListeners) TT()
        }
        const RT = null !== (NT = null === (yT = xT) || void 0 === yT ? void 0 : yT.slot.held) && void 0 !== NT ? NT : [],
          ST = GT ? void 0 : oT.find((TT => {
            let {
              rose: wT
            } = TT;
            return wT.some(((TT, wT) => TT && !RT[wT]))
          }));
        if (ST ? (xT = ST.polled, this.setActive(ST.polled.pad)) : this.activeInfo && !xT && this.setActive(null), !xT || !this.activeInfo) return;
        const AT = ((TT, wT) => {
          let {
            pad: NT,
            slot: yT,
            values: rT
          } = TT;
          const xT = (0, dT.x)(wT);
          return xT.values = rT, yT.leftSettled && (xT.leftStick = yT.leftRest.apply(FT(NT, 0))), yT.rightSettled && (xT.rightStick = yT.rightRest.apply(FT(NT, 2))), xT
        })(xT, TT);
        for (const dT of this.frameListeners) dT(AT, wT, this.activeInfo)
      }
      readPad(TT) {
        const wT = this.readSnapshot(TT);
        return wT && (0, VT.e)(wT) ? (0, hT.e)(wT) : wT
      }
      readSnapshot(TT) {
        if (this.nativeReader) try {
          return this.nativeReader(TT)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, GT.i)(TT)
      }
      isUsable(TT) {
        return !(0, oT.d)(TT.id) && ("standard" !== TT.mapping ? (this.warnedNonStandardIds.has(TT.id) || (this.warnedNonStandardIds.add(TT.id), console.warn(`Controller "${TT.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(TT.index))
      }
      setActive(TT) {
        this.activeInfo = TT ? {
          index: TT.index,
          id: TT.id,
          family: (0, yT.d)(TT.id, TT.vendorName)
        } : null;
        for (const wT of this.connectionListeners) wT(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (TT) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", TT)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.wm))
      }
    }(GT.g, !0);
    RT.listenForConnections()
  },
  11328: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT
    });
    const dT = {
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
  11444: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      f: () => YT
    });
    var dT = NT(32),
      yT = NT(11426);
    let rT = !1;
    const xT = () => rT,
      YT = TT => {
        TT !== rT && (rT = TT, dT.h.Xh(yT.m, rT))
      }
  },
  11435: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      f: () => GT
    });
    var dT = NT(32),
      yT = NT(11426);
    let rT = null,
      xT = 0;
    const YT = () => rT,
      GT = TT => {
        null === TT && null === rT || (rT = null === TT ? null : {
          id: ++xT,
          holdMs: TT
        }, dT.h.Xh(yT.n, rT))
      }
  },
  11452: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      f: () => YT
    });
    var dT = NT(32),
      yT = NT(11426);
    let rT = !1;
    const xT = () => rT,
      YT = TT => {
        TT !== rT && (rT = TT, dT.h.Xh(yT.q, rT))
      }
  },
  11548: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      d: () => YT
    });
    var dT = NT(32),
      yT = NT(11426);
    let rT = !1;
    const xT = () => rT,
      YT = TT => {
        TT !== rT && (rT = TT, dT.h.Xh(yT.r, rT))
      }
  },
  11366: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    class dT {
      constructor() {
        this.downAtMs = null
      }
      update(TT, wT, NT, dT) {
        if (TT) return this.downAtMs = NT, null;
        if (null === this.downAtMs) return null;
        const yT = NT - this.downAtMs >= dT;
        return wT ? yT ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, yT ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10930: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => hT,
      g: () => mT,
      h: () => YT,
      l: () => DT,
      o: () => AT
    });
    var dT = NT(46),
      yT = NT(10891),
      rT = NT(10837);
    const xT = (() => {
        try {
          return NT(10937)
        } catch {
          return null
        }
      })(),
      YT = [...rT.cb, "LeftStick", "RightStick"],
      GT = new Map,
      oT = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      VT = (new Set(Object.values(oT)), {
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
      hT = (TT, wT) => {
        var NT, dT;
        return null !== (NT = null === (dT = VT[oT[TT]]) || void 0 === dT ? void 0 : dT[wT]) && void 0 !== NT ? NT : 1
      },
      mT = (TT, wT) => {
        const NT = `./${oT[TT]}/${wT}.svg`;
        let dT = GT.get(NT);
        return void 0 === dT && (dT = xT ? xT(NT) : "", GT.set(NT, dT)), dT
      },
      WT = new Set,
      BT = [],
      FT = TT => {
        if (!WT.has(TT)) {
          WT.add(TT);
          for (const wT of YT) {
            const NT = mT(TT, wT);
            if (NT) {
              const TT = new Image;
              TT.crossOrigin = "anonymous", TT.src = NT, BT.push(TT)
            }
          }
        }
      },
      RT = "controllerGlyphFamily";
    let ST = null;
    const AT = TT => {
        TT !== ST && (ST = TT, dT.i.setItem(RT, TT), FT(TT))
      },
      DT = () => {
        const TT = dT.i.getItem(RT);
        (0, yT.f)(TT) && TT !== ST && (ST = TT, FT(TT))
      }
  },
  11575: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => qT,
      c: () => zT
    });
    var dT = NT(78),
      yT = NT(32),
      rT = NT(1826),
      xT = NT(10866),
      YT = NT(10830),
      GT = NT(10906),
      oT = NT(10882);
    const VT = {
        x: 0,
        y: 0,
        z: 0
      },
      hT = Math.PI / 180,
      mT = TT => Math.hypot(TT.x, TT.y, TT.z),
      WT = (TT, wT) => ({
        x: TT.x * wT,
        y: TT.y * wT,
        z: TT.z * wT
      }),
      BT = (TT, wT) => ({
        x: TT.x + wT.x,
        y: TT.y + wT.y,
        z: TT.z + wT.z
      }),
      FT = (TT, wT) => ({
        x: TT.x - wT.x,
        y: TT.y - wT.y,
        z: TT.z - wT.z
      }),
      RT = TT => {
        const wT = mT(TT);
        return 0 === wT ? VT : WT(TT, 1 / wT)
      },
      ST = TT => ({
        min: {
          ...TT
        },
        max: {
          ...TT
        }
      }),
      AT = (TT, wT) => ({
        min: {
          x: Math.min(TT.min.x, wT.x),
          y: Math.min(TT.min.y, wT.y),
          z: Math.min(TT.min.z, wT.z)
        },
        max: {
          x: Math.max(TT.max.x, wT.x),
          y: Math.max(TT.max.y, wT.y),
          z: Math.max(TT.max.z, wT.z)
        }
      }),
      DT = (TT, wT) => TT.max.x - TT.min.x <= wT && TT.max.y - TT.min.y <= wT && TT.max.z - TT.min.z <= wT;
    class MT {
      constructor() {
        this.bias = VT, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = VT, this.windowSec = 0
      }
      update(TT) {
        const wT = this.gyroRange ? AT(this.gyroRange, TT.gyro) : ST(TT.gyro),
          NT = TT.accel ? this.accelRange ? AT(this.accelRange, TT.accel) : ST(TT.accel) : null;
        if (!DT(wT, 1) || NT && !DT(NT, .01)) return void this.restartWindow(TT);
        if (this.gyroRange = wT, this.accelRange = NT, this.sum = BT(this.sum, WT(TT.gyro, TT.dtSec)), this.windowSec += TT.dtSec, this.windowSec < 1) return;
        const dT = WT(this.sum, 1 / this.windowSec);
        if (mT(dT) > 5) return;
        const yT = FT(dT, this.bias);
        let rT = 0;
        !this.calibrated || this.windowSec >= 3 ? rT = 1 : mT(yT) <= 1 && (rT = Math.min(1, TT.dtSec / 1)), this.bias = BT(this.bias, WT(yT, rT)), this.calibrated = this.calibrated || rT > 0
      }
      correct(TT) {
        return FT(TT, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = VT, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = VT, this.windowSec = 0
      }
      restartWindow(TT) {
        this.gyroRange = ST(TT.gyro), this.accelRange = TT.accel ? ST(TT.accel) : null, this.sum = VT, this.windowSec = 0
      }
    }
    class uT {
      constructor() {
        this.down = null
      }
      update(TT, wT, NT) {
        const dT = RT(WT(wT, -1));
        if (!this.down) return this.down = dT, dT;
        const yT = WT(TT, hT * NT),
          rT = this.down,
          xT = {
            x: rT.x - (yT.y * rT.z - yT.z * rT.y),
            y: rT.y - (yT.z * rT.x - yT.x * rT.z),
            z: rT.z - (yT.x * rT.y - yT.y * rT.x)
          },
          YT = 0 === mT(dT) ? 0 : Math.min(1, NT / .25);
        var GT, oT;
        return this.down = RT((oT = YT, BT(GT = xT, WT(FT(dT, GT), oT)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class fT {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(TT, wT, NT) {
        const dT = Math.hypot(TT, wT),
          yT = Math.max(0, Math.min(1, (dT - 2) / 2)),
          rT = {
            yaw: TT * (1 - yT),
            pitch: wT * (1 - yT),
            dtSec: NT
          };
        for (this.entries.push(rT), this.windowSec += NT; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let xT = 0,
          YT = 0;
        for (const oT of this.entries) xT += oT.yaw * oT.dtSec, YT += oT.pitch * oT.dtSec;
        const GT = this.windowSec > 0 ? {
          yaw: xT / this.windowSec,
          pitch: YT / this.windowSec
        } : {
          yaw: rT.yaw,
          pitch: rT.pitch
        };
        return {
          yaw: TT * yT + GT.yaw,
          pitch: wT * yT + GT.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class kT {
      constructor() {
        this.calibrator = new MT, this.gravity = new uT, this.smoother = new fT
      }
      process(TT, wT, NT) {
        const dT = Math.max(0, Math.min(.05, wT));
        this.calibrator.update({
          ...TT,
          dtSec: dT
        });
        const yT = this.calibrator.correct(TT.gyro);
        let rT = yT.y;
        "player" === NT && TT.accel && (rT = ((TT, wT) => {
          const NT = TT.y * wT.y + TT.z * wT.z;
          return -Math.sign(NT) * Math.min(1.41 * Math.abs(NT), Math.hypot(TT.y, TT.z))
        })(yT, this.gravity.update(yT, TT.accel, dT)));
        const xT = this.smoother.apply(rT, yT.x, dT),
          YT = ((TT, wT) => {
            const NT = Math.hypot(TT, wT);
            if (NT >= 1) return {
              yaw: TT,
              pitch: wT
            };
            const dT = NT / 1;
            return {
              yaw: TT * dT,
              pitch: wT * dT
            }
          })(xT.yaw, xT.pitch);
        return {
          yawDeg: YT.yaw * dT,
          pitchDeg: YT.pitch * dT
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
    const XT = (TT, wT) => {
      var NT, dT, yT;
      const rT = wT * hT,
        xT = null !== (NT = TT.beta) && void 0 !== NT ? NT : 0,
        YT = null !== (dT = TT.gamma) && void 0 !== dT ? dT : 0;
      return {
        x: xT * Math.cos(rT) - YT * Math.sin(rT),
        y: xT * Math.sin(rT) + YT * Math.cos(rT),
        z: null !== (yT = TT.alpha) && void 0 !== yT ? yT : 0
      }
    };
    var UT = NT(11580);
    class lT {
      constructor(TT, wT, NT) {
        this.hid = TT, this.sink = wT, this.onControllersChanged = NT, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = TT => {
          this.openController(TT.device).catch((TT => {
            console.warn("Could not open motion controller", TT)
          }))
        }, this.onDisconnect = TT => {
          this.opening.has(TT.device) && this.disconnectedWhileOpening.add(TT.device);
          const wT = this.controllers.get(TT.device);
          wT && (this.forget(wT), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const TT = await this.hid.getDevices();
        for (const wT of TT) await this.openController(wT).catch((TT => {
          console.warn("Could not open motion controller", TT)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const TT of [...this.controllers.values()]) this.forget(TT);
        this.onControllersChanged()
      }
      async request() {
        const TT = await this.hid.requestDevice({
          filters: UT.m
        });
        let wT = 0;
        for (const NT of TT) await this.openController(NT).catch((TT => {
          console.warn("Could not open motion controller", TT), wT++
        }));
        return wT
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((TT => null !== (0, UT.h)(TT.vendorId, TT.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((TT => TT.kind))
      }
      forget(TT) {
        TT.device.removeEventListener("inputreport", TT.onReport), this.controllers.get(TT.device) === TT && this.controllers.delete(TT.device)
      }
      async openController(TT) {
        const wT = (0, UT.h)(TT.vendorId, TT.productId);
        if (!wT || !this.running || this.controllers.has(TT) || this.opening.has(TT)) return;
        this.opening.add(TT);
        let NT = !1;
        try {
          TT.opened || await TT.open()
        } finally {
          this.opening.delete(TT), NT = this.disconnectedWhileOpening.delete(TT)
        }
        if (NT) return void TT.close().catch((TT => {
          console.debug("Could not close an unplugged motion controller", TT)
        }));
        if (!this.running) return;
        const dT = {
          device: TT,
          kind: wT,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: TT => {
            this.onReport(dT, TT)
          }
        };
        this.controllers.set(TT, dT), TT.addEventListener("inputreport", dT.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(dT)
        } catch (yT) {
          console.warn(`Could not turn on motion for ${wT}`, yT), this.controllers.get(TT) === dT && (this.forget(dT), this.onControllersChanged())
        }
      }
      async enableMotion(TT) {
        let {
          device: wT,
          kind: NT
        } = TT;
        if ((0, UT.l)(NT))
          for (const dT of UT.y[NT]) await wT.receiveFeatureReport(dT).catch((TT => {
            console.debug(`Motion controller feature report ${dT} unavailable`, TT)
          }));
        else
          for (let dT = 0; dT < 2; dT++)
            for (const {
                subcommand: TT,
                args: NT
              }
              of UT.B) await wT.sendReport(UT.F, (0, UT.d)(this.switchPacketCounter++, TT, NT)), await new Promise((TT => {
              setTimeout(TT, 60)
            }))
      }
      onReport(TT, wT) {
        const NT = (0, UT.s)(TT.kind, wT.reportId, wT.data, TT.device.productId);
        if (!NT) return;
        const dT = null === TT.lastEventMs ? 0 : (wT.timeStamp - TT.lastEventMs) / 1e3;
        TT.lastEventMs = wT.timeStamp;
        let yT = NT.dtSec;
        if (null !== yT && dT > 0 && (yT = Math.max(.001, Math.min(.017, dT / NT.readings.length))), null === yT && null !== NT.sensorClock && (0, UT.l)(TT.kind)) {
          const wT = (0, UT.u)(TT.kind, TT.lastClock, NT.sensorClock);
          TT.lastClock = NT.sensorClock, yT = 0 === wT ? null : wT
        }
        if (TT.lastReadingMs = wT.timeStamp, this.isPreferred(TT, wT.timeStamp))
          for (const xT of NT.readings) {
            var rT;
            this.sink(xT, null !== (rT = yT) && void 0 !== rT ? rT : dT, `hid${TT.openedOrder}`)
          }
      }
      isPreferred(TT, wT) {
        const NT = TT => 1e6 * UT.p[TT.kind] + TT.openedOrder;
        for (const dT of this.controllers.values())
          if (dT !== TT && wT - dT.lastReadingMs < 500 && NT(dT) < NT(TT)) return !1;
        return !0
      }
    }
    var bT = NT(120);
    const gT = () => DeviceMotionEvent,
      eT = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, bT.isMobile)(),
      LT = () => {
        var TT;
        const wT = null === (TT = window.screen.orientation) || void 0 === TT ? void 0 : TT.angle;
        return "number" === typeof wT ? wT : "number" === typeof window.orientation ? window.orientation : 0
      };
    class ET {
      constructor(TT, wT) {
        this.sink = TT, this.onStateChanged = wT, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((TT => {
            console.warn("Could not enable the motion sensor", TT)
          }))
        }, this.onMotion = TT => {
          const wT = TT.rotationRate;
          if (!wT || null === wT.alpha && null === wT.beta && null === wT.gamma) return;
          const NT = null === this.lastEventMs ? 0 : (TT.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = TT.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: XT(wT, LT()),
            accel: null
          }, NT, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof gT().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const TT = gT().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof TT) return void this.listen();
        let wT;
        this.disarmGestureRequest();
        try {
          wT = await TT.call(DeviceMotionEvent)
        } catch (NT) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), NT
        }
        this.wanted && ("granted" === wT ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(TT) {
        this.state !== TT && (this.state = TT, this.onStateChanged())
      }
    }
    const iT = "controllerGyroStatusChanged",
      cT = {
        uC: 0,
        gC: 0
      },
      KT = TT => {
        var wT, NT;
        return "undefined" === typeof document || (null === (wT = null === (NT = document.featurePolicy) || void 0 === NT ? void 0 : NT.allowsFeature(TT)) || void 0 === wT || wT)
      };
    class jT {
      constructor() {
        this.processor = new kT, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = TT => {
          const wT = TT.gyroAiming && YT.e.hasConnectedPad();
          var NT, dT;
          wT !== this.phoneRunning && (this.phoneRunning = wT, wT ? null === (NT = this.phone) || void 0 === NT || NT.start() : null === (dT = this.phone) || void 0 === dT || dT.stop());
          if (TT.gyroAiming !== this.running) {
            var yT, rT;
            if (this.running = TT.gyroAiming, this.running) null === (yT = this.hid) || void 0 === yT || yT.start().catch((TT => {
              console.warn("Could not open motion controllers", TT)
            }));
            else null === (rT = this.hid) || void 0 === rT || rT.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          yT.h.Xh(iT, this.getStatus())
        };
        const TT = (() => {
            var TT;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (TT = navigator.hid) && void 0 !== TT ? TT : null
          })(),
          wT = KT("hid");
        this.hidBlocked = null !== TT && !wT, this.hid = TT && wT ? new lT(TT, ((TT, wT, NT) => {
          this.lastHidReadingMs = performance.now(), this.feed(TT, wT, "player", NT)
        }), this.publishStatus) : null;
        const NT = KT("accelerometer") && KT("gyroscope");
        this.phoneBlocked = eT() && !NT, this.phone = eT() && NT ? new ET(((TT, wT, NT) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(TT, wT, "local", NT)
        }), this.publishStatus) : null, yT.h.subscribe(oT.f, this.syncWithSettings), YT.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, oT.g)()), this.publishStatus()
        })), this.syncWithSettings((0, oT.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var TT, wT, NT, dT;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (TT = null === (wT = this.hid) || void 0 === wT ? void 0 : wT.getConnectedKinds()) && void 0 !== TT ? TT : [],
          phoneMotion: null !== (NT = null === (dT = this.phone) || void 0 === dT ? void 0 : dT.getState()) && void 0 !== NT ? NT : "off",
          padConnected: YT.e.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var TT;
        await (null === (TT = this.phone) || void 0 === TT ? void 0 : TT.requestPermission())
      }
      drainLookDelta() {
        const TT = performance.now();
        TT - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = TT;
        const wT = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const NT = (0, oT.g)();
        return NT.gyroAiming && (TT => {
          let {
            activation: wT,
            isHeld: NT,
            useButton: dT,
            gyroButton: yT
          } = TT;
          return "always" === wT || NT("aiming" === wT ? dT : yT)
        })({
          activation: NT.gyroActivation,
          isHeld: TT => GT.d.isButtonHeld(TT),
          useButton: (0, xT.m)("use"),
          gyroButton: NT.gyroButton
        }) ? ((TT, wT) => ({
          uC: -TT.yawDeg * wT * hT,
          gC: -TT.pitchDeg * wT * hT
        }))(wT, NT.gyroSensitivity) : cT
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(TT, wT) {
        this.feed(TT, wT, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(TT, wT, NT, dT) {
        this.source !== dT && (this.processor.reset(), this.source = dT);
        const yT = this.processor.process(TT, wT, NT);
        this.pendingYawDeg += yT.yawDeg, this.pendingPitchDeg += yT.pitchDeg
      }
    }
    let PT = null;
    const qT = () => (PT || (PT = new jT), PT),
      zT = () => {
        const [TT, wT] = (0, dT.useState)((() => qT().getStatus()));
        return (0, rT.i)(iT, wT), (0, dT.useEffect)((() => {
          wT(qT().getStatus())
        }), []), TT
      }
  },
  11580: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => fT,
      F: () => DT,
      d: () => uT,
      h: () => GT,
      l: () => dT,
      m: () => YT,
      o: () => oT,
      p: () => VT,
      s: () => AT,
      u: () => RT,
      y: () => kT
    });
    const dT = TT => "dualShock4" === TT || "dualSense" === TT,
      yT = 1356,
      rT = 1406,
      xT = [{
        vendorId: yT,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: yT,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: yT,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: yT,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: yT,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: rT,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: rT,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: rT,
        productId: 8199,
        kind: "joyConRight"
      }],
      YT = xT.map((TT => {
        let {
          vendorId: wT,
          productId: NT
        } = TT;
        return {
          vendorId: wT,
          productId: NT
        }
      })),
      GT = (TT, wT) => {
        var NT, dT;
        return null !== (NT = null === (dT = xT.find((NT => NT.vendorId === TT && NT.productId === wT))) || void 0 === dT ? void 0 : dT.kind) && void 0 !== NT ? NT : null
      },
      oT = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      VT = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      hT = 2e3 / 32767,
      mT = 1 / 8192,
      WT = 936 / 13371,
      BT = (TT, wT, NT) => ({
        x: TT.getInt16(wT, !0) * NT,
        y: TT.getInt16(wT + 2, !0) * NT,
        z: TT.getInt16(wT + 4, !0) * NT
      }),
      FT = TT => 0 === TT.x && 0 === TT.y && 0 === TT.z,
      RT = (TT, wT, NT) => null === wT ? null : "dualShock4" === TT ? 16 * (NT - wT & 65535) / 3 / 1e6 : (NT - wT >>> 0) / 3 / 1e6,
      ST = (TT, wT) => "joyConRight" === wT ? {
        x: TT.y,
        y: -TT.z,
        z: -TT.x
      } : {
        x: -TT.y,
        y: TT.z,
        z: -TT.x
      },
      AT = (TT, wT, NT, yT) => dT(TT) ? ((TT, wT, NT, dT) => {
        const yT = ((TT, wT, NT) => "dualShock4" === TT ? 1 === wT && NT >= 63 ? 0 : 17 === wT && NT >= 65 ? 2 : null : 1 === wT && NT >= 62 ? 0 : 49 === wT && NT >= 63 ? 1 : null)(TT, wT, NT.byteLength);
        if (null === yT) return null;
        if (2976 === dT && 1 === wT && 0 !== (4 & NT.getUint8(30))) return null;
        const rT = yT + ("dualShock4" === TT ? 12 : 15),
          xT = BT(NT, rT, hT),
          YT = BT(NT, rT + 6, mT);
        return FT(xT) && FT(YT) ? null : {
          readings: [{
            gyro: xT,
            accel: YT
          }],
          dtSec: null,
          sensorClock: "dualShock4" === TT ? NT.getUint16(yT + 9, !0) : NT.getUint32(yT + 27, !0)
        }
      })(TT, wT, NT, yT) : ((TT, wT, NT) => {
        if (48 !== wT && 49 !== wT || NT.byteLength < 48) return null;
        const dT = [];
        for (let yT = 0; yT < 3; yT++) {
          const wT = BT(NT, 12 + 12 * yT, 244e-6),
            rT = BT(NT, 18 + 12 * yT, WT);
          if (FT(rT) && FT(wT)) return null;
          dT.push({
            gyro: ST(rT, TT),
            accel: ST(wT, TT)
          })
        }
        return {
          readings: dT,
          dtSec: .005,
          sensorClock: null
        }
      })(TT, wT, NT),
      DT = 1,
      MT = [0, 1, 64, 64, 0, 1, 64, 64],
      uT = (TT, wT, NT) => new Uint8Array([15 & TT, ...MT, wT, ...NT]),
      fT = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      kT = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10913: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => jT,
      d: () => nT,
      f: () => fT,
      h: () => WT.j,
      k: () => zT,
      o: () => qT,
      q: () => kT,
      s: () => sT,
      v: () => WT.q,
      y: () => WT.y,
      A: () => vT,
      C: () => WT.C,
      E: () => ET
    });
    var dT = NT(78),
      yT = NT(26),
      rT = NT(32),
      xT = NT(1826),
      YT = NT(1538),
      GT = NT(10882),
      oT = NT(10922),
      VT = NT(10841),
      hT = NT(10830),
      mT = NT(10930),
      WT = NT(1777),
      BT = NT(10837),
      FT = NT(11318),
      RT = NT(6338),
      ST = NT(768);
    class AT {
      constructor(TT) {
        this.deps = TT, this.pads = new Map
      }
      observe(TT, wT, NT) {
        if (!this.deps.touchOnly) return;
        const dT = this.pads.get(wT.id);
        "proven" !== dT && NT ? (this.pads.set(wT.id, "proven"), void 0 !== dT && this.deps.onReleased(wT, TT, TT.timestampMs - dT)) : void 0 === dT && (this.pads.set(wT.id, TT.timestampMs), this.deps.onHeld(wT, TT)), this.deps.setMayHide("proven" === this.pads.get(wT.id))
      }
    }
    const DT = TT => TT.values.flatMap(((TT, wT) => TT >= BT.W ? [String(wT)] : [])).join(",") || "none",
      MT = (TT, wT, dT, yT, rT) => {
        const xT = (0, WT.g)(),
          YT = document.visibilityState,
          GT = document.hasFocus(),
          oT = "held" === TT ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => NT(5512))), Promise.resolve().then((() => NT(1561))), Promise.resolve().then((() => NT(792)))]).then((NT => {
          let [{
            logControllerHudHoldToGtag: VT
          }, {
            logClientLineFromEveryPage: hT
          }, {
            siteUsed: mT
          }] = NT;
          VT(TT, wT.family, null === rT ? void 0 : Math.round(rT / 1e3)), hT(oT, uT(wT, dT, yT, rT, xT, YT, GT, mT))
        }), (() => {}))
      },
      uT = (TT, wT, NT, dT, yT, rT, xT, YT) => {
        var GT;
        const oT = {
          pad_id: TT.id.slice(0, 120),
          pad_family: TT.family,
          pad_mapping: null !== (GT = null === NT || void 0 === NT ? void 0 : NT.mapping) && void 0 !== GT ? GT : "unread",
          pad_axes: NT ? String(NT.axes.length) : "unread",
          pad_buttons: NT ? String(NT.buttons.length) : "unread",
          pressed: DT(wT),
          ms_since_touch: null === yT ? "none" : String(Math.round(wT.timestampMs - yT)),
          visibility: rT,
          focused: String(xT),
          site: YT
        };
        return null !== dT && (oT.held_ms = String(Math.round(dT))), oT
      };
    const fT = TT => !TT.repeat && !(0, FT.d)(TT.key),
      kT = "PadHidesCursor";
    let XT = !1;
    const UT = TT => {
        TT !== XT && (XT = TT, document.documentElement.classList.toggle(kT, TT))
      },
      lT = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(TT) {
          let wT = !1,
            NT = !1;
          TT.values.forEach(((TT, dT) => {
            const yT = TT >= (this.buttonsDown[dT] ? BT.Y : BT.W);
            yT && !this.buttonsDown[dT] && (wT = !0, NT = !0), this.buttonsDown[dT] = yT
          }));
          return [TT.leftStick, TT.rightStick].forEach(((TT, dT) => {
            const yT = this.stickAnchors[dT];
            Math.hypot(TT.x, TT.y) < (yT ? BT.Y : .3) ? this.stickAnchors[dT] = null : (!yT || Math.hypot(TT.x - yT.x, TT.y - yT.y) >= .3) && (this.stickAnchors[dT] = {
              x: TT.x,
              y: TT.y
            }, wT = !0, NT ||= !yT)
          })), wT && (this.lastActivityMs = TT.timestampMs), this.onlyMovedOn = wT && !NT, wT
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(TT) {
          return !(TT - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((TT => TT)) || this.stickAnchors.some((TT => null !== TT)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((TT => null !== TT))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      bT = (gT = () => hT.e.getActiveGamepad(), new AT({
        touchOnly: "touchOnly" === (0, ST.d)(),
        setMayHide: WT.u,
        onHeld: (TT, wT) => {
          MT("held", TT, wT, gT(), null)
        },
        onReleased: (TT, wT, NT) => {
          MT("released", TT, wT, gT(), NT)
        }
      }));
    var gT;
    let eT = null,
      LT = !1;
    const ET = () => LT;
    let iT = null,
      cT = !1,
      KT = null;
    const jT = () => KT;
    let PT = !1;
    const qT = (TT, wT) => {
        if (!lT.observe(TT)) return !1;
        if (bT.observe(TT, wT, lT.isStickOffRest()), PT && lT.wasOnlyMoveOn() && !(0, WT.j)()) return !1;
        PT = !1, LT = !1;
        const NT = !(0, WT.j)();
        return NT && (eT = TT, KT = !XT && cT && iT ? {
          ...iT
        } : null), cT = !1, (0, WT.q)("gamepad"), UT(!0), (0, mT.o)((0, GT.k)()), NT
      },
      zT = TT => !(0, WT.j)() || TT === eT,
      sT = () => {
        lT.reset()
      },
      aT = () => {
        const TT = yT.b.get("activeInputDevice"),
          wT = "gamepad" === TT ? hT.e.getActivePad() : null;
        return {
          device: TT,
          inGame: (0, YT.r)(),
          padMovesMouse: null !== wT && (0, VT.f)(wT.id)
        }
      },
      pT = TT => {
        document.pointerLockElement ? iT = null : (iT ??= {
          x: 0,
          y: 0
        }, iT.x = TT.clientX, iT.y = TT.clientY)
      },
      nT = () => {
        const TT = new RT.e,
          wT = wT => {
            TT.reset(), PT = !1, (0, WT.q)(wT)
          },
          NT = TT => {
            if (TT.isTrusted) {
              if (TT instanceof KeyboardEvent) {
                if ((0, WT.o)(TT), !fT(TT)) return;
                LT = !0
              }
              if (TT instanceof PointerEvent && "touch" === TT.pointerType) return iT = null, void wT("touch");
              TT instanceof PointerEvent && (pT(TT), cT = !0), ("pointerdown" !== TT.type || (TT => {
                let {
                  device: wT,
                  inGame: NT,
                  padMovesMouse: dT
                } = TT;
                return !("gamepad" === wT && dT && NT)
              })(aT())) && wT("keyboardMouse")
            }
          },
          dT = TT => {
            TT.isTrusted && (iT = null, wT("touch"))
          },
          xT = TT => {
            TT.isTrusted && "touch" !== TT.pointerType && !TT.relatedTarget && (iT = null)
          },
          YT = NT => {
            if (!NT.isTrusted || "touch" === NT.pointerType) return;
            pT(NT);
            const dT = NT.movementX || 0,
              rT = NT.movementY || 0;
            if (0 === dT && 0 === rT) return;
            if (cT = !0, UT(!1), "keyboardMouse" === yT.b.get("activeInputDevice")) return;
            const xT = lT.isHolding(NT.timeStamp),
              YT = aT(),
              GT = (TT => {
                let {
                  device: wT,
                  inGame: NT,
                  padMovesMouse: dT,
                  padHolding: yT
                } = TT;
                return ("gamepad" !== wT || !dT) && "keyboardMouse" !== wT && (NT || !yT)
              })({
                ...YT,
                inGame: YT.inGame && (0, oT.d)(),
                padHolding: xT
              });
            GT && TT.add(dT, rT, NT.timeStamp) && (wT("keyboardMouse"), PT = lT.isStickOffRest())
          },
          GT = TT => {
            UT("gamepad" === TT)
          },
          VT = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", NT, VT), window.addEventListener("pointerdown", NT, VT), window.addEventListener("wheel", NT, VT), window.addEventListener("touchstart", dT, VT), window.addEventListener("pointermove", YT, VT), window.addEventListener("pointerout", xT, VT);
        const hT = rT.h.subscribe("appManagerUpdated|activeInputDevice", GT);
        return GT(yT.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", NT, VT), window.removeEventListener("pointerdown", NT, VT), window.removeEventListener("wheel", NT, VT), window.removeEventListener("touchstart", dT, VT), window.removeEventListener("pointermove", YT, VT), window.removeEventListener("pointerout", xT, VT), iT = null, rT.h.unsubscribe(hT), UT(!1)
        }
      },
      vT = () => {
        const [TT, wT] = (0, dT.useState)(GT.k);
        return (0, xT.i)(GT.c, (() => {
          wT((0, GT.k)())
        })), (0, xT.i)(hT.b, (() => {
          wT((0, GT.k)())
        })), TT
      }
  },
  10891: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      f: () => yT
    });
    const dT = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      yT = TT => dT.includes(TT)
  },
  10922: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      d: () => VT,
      g: () => GT,
      i: () => YT
    });
    var dT = NT(26),
      yT = NT(2026),
      rT = NT(2237);
    const xT = new Map,
      YT = (TT, wT) => (xT.has(TT) && console.warn(`Gameplay blocker "${TT}" registered twice; the newer one replaces it.`), xT.set(TT, wT), () => {
        xT.get(TT) === wT && xT.delete(TT)
      }),
      GT = () => (0, rT.d)(document.activeElement),
      oT = function() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [wT, NT] of xT)
          if (!TT.includes(wT) && NT()) return wT;
        return null
      },
      VT = function() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === dT.b.get("gameState") && (!(0, yT.u)() && (!GT() && null === oT(TT)))
      }
  },
  10837: (TT, wT, NT) => {
    NT.d(wT, {
      $: () => yT,
      B: () => hT,
      F: () => DT,
      I: () => eT,
      L: () => MT,
      N: () => ST,
      O: () => RT,
      S: () => oT,
      W: () => mT,
      Y: () => WT,
      b: () => ET,
      cb: () => dT,
      d: () => gT,
      db: () => fT,
      e: () => VT,
      h: () => GT,
      hb: () => bT,
      kb: () => LT,
      l: () => YT,
      m: () => XT,
      mb: () => uT,
      q: () => AT,
      t: () => kT,
      x: () => rT
    });
    const dT = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      yT = dT.length,
      rT = function() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(yT).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: TT
        }
      },
      xT = Object.fromEntries(dT.map(((TT, wT) => [TT, wT]))),
      YT = TT => xT[TT],
      GT = function(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const dT = Math.hypot(TT.x, TT.y);
        if (dT <= wT) return {
          x: 0,
          y: 0
        };
        const yT = Math.min(1, (dT - wT) / Math.max(1e-4, NT - wT));
        return {
          x: TT.x / dT * yT,
          y: TT.y / dT * yT
        }
      },
      oT = ["exponential", "linear", "boost"],
      VT = (TT, wT) => {
        const NT = Math.hypot(TT.x, TT.y);
        if (0 === NT) return {
          x: 0,
          y: 0
        };
        const dT = ((TT, wT) => {
          const NT = Math.max(0, Math.min(1, TT));
          return "linear" === wT ? NT : NT * NT
        })(NT, wT);
        return {
          x: TT.x / NT * dT,
          y: TT.y / NT * dT
        }
      },
      hT = .5,
      mT = .3,
      WT = .2,
      BT = YT("LT"),
      FT = YT("RT"),
      RT = TT => TT === BT || TT === FT,
      ST = (TT, wT) => {
        const NT = YT(wT);
        return RT(NT) ? TT[NT] > .35 : TT[NT] >= hT
      },
      AT = (TT, wT) => TT.map(((TT, NT) => RT(NT) ? wT[NT] ? TT > .35 : TT >= .55 : TT >= hT)),
      DT = ["Up", "Down", "Left", "Right"],
      MT = TT => DT.includes(TT),
      uT = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(TT.x, TT.y) < wT ? null : Math.abs(TT.x) > Math.abs(TT.y) ? TT.x > 0 ? "Right" : "Left" : TT.y > 0 ? "Down" : "Up"
      },
      fT = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      kT = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      XT = ["default", "slow", "off"],
      UT = 800,
      lT = 250,
      bT = (TT, wT) => "off" === wT ? null : "slow" === wT ? {
        initialDelayMs: Math.max(TT.initialDelayMs, UT),
        intervalMs: Math.max(TT.intervalMs, lT)
      } : TT;
    class gT {
      constructor(TT) {
        this.readTiming = TT, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(TT, wT) {
        return TT ? this.held ? !!(this.timing && wT >= this.nextFireMs) && (this.nextFireMs = wT + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = wT + (null !== (NT = null === (dT = this.timing) || void 0 === dT ? void 0 : dT.initialDelayMs) && void 0 !== NT ? NT : 0), !0) : (this.held = !1, !1);
        var NT, dT
      }
      reset() {
        this.held = !1
      }
    }
    const eT = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      LT = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class ET {
      constructor(TT) {
        this.timer = TT, this.direction = null
      }
      update(TT, wT) {
        return TT !== this.direction && (this.timer.reset(), this.direction = TT), this.timer.update(null !== TT, wT) ? TT : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11358: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      d: () => rT
    });
    let dT = -1 / 0;
    const yT = () => {
        dT = performance.now()
      },
      rT = TT => performance.now() - dT < TT
  },
  11326: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      e: () => rT
    });
    var dT = NT(10882),
      yT = NT(10837);
    const rT = TT => (0, yT.hb)(TT, (0, dT.g)().buttonRepeat),
      xT = TT => new yT.d((() => rT(TT)))
  },
  10902: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      d: () => rT,
      h: () => YT
    });
    var dT = NT(32),
      yT = NT(10882);
    const rT = (TT, wT) => "OpenShop" === TT ? "shop" === wT : "OpenLobbyLeaderboard" !== TT || "leaderboard" === wT;
    let xT = !1;
    const YT = TT => {
        TT !== xT && (xT = TT, dT.h.Xh(yT.c, (0, yT.g)()))
      },
      GT = () => ((TT, wT) => "shop" === TT && wT ? "shop" : "leaderboard")((0, yT.g)().leaderboardButton, xT)
  },
  10893: (TT, wT, NT) => {
    NT.d(wT, {
      D: () => uT,
      H: () => mT,
      L: () => WT,
      M: () => hT,
      O: () => MT,
      Q: () => oT,
      T: () => ST,
      V: () => lT,
      W: () => DT,
      Z: () => FT,
      _: () => RT,
      cb: () => BT,
      d: () => cT,
      eb: () => AT,
      g: () => jT,
      gb: () => LT,
      ib: () => rT,
      j: () => bT,
      k: () => xT,
      l: () => UT,
      mb: () => fT,
      o: () => kT,
      pb: () => KT,
      r: () => ET,
      t: () => iT,
      tb: () => XT,
      v: () => VT,
      y: () => GT,
      z: () => YT
    });
    var dT = NT(10875),
      yT = NT(10837);
    const rT = {
        min: 25,
        max: 500,
        step: 5
      },
      xT = {
        min: 25,
        max: 100,
        step: 5
      },
      YT = {
        min: 0,
        max: .4,
        step: .01
      },
      GT = {
        min: 25,
        max: 300,
        step: 5
      },
      oT = {
        min: .5,
        max: 6,
        step: .1
      },
      VT = (TT, wT) => {
        if (!Number.isFinite(TT)) return wT.min;
        const NT = wT.min + Math.round((TT - wT.min) / wT.step) * wT.step,
          dT = Math.min(wT.max, Math.max(wT.min, NT));
        return Math.round(1e3 * dT) / 1e3
      },
      hT = TT => `${Math.round(TT)}%`,
      mT = TT => hT(100 * TT),
      WT = TT => `${TT.toFixed(1)}\xd7`,
      BT = [{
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
      FT = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      RT = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ST = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      AT = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      DT = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      MT = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      uT = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      fT = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      kT = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      XT = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      UT = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      lT = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      bT = {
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
      gT = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      eT = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      LT = dT.d.map((TT => {
        let {
          group: wT,
          actions: NT
        } = TT;
        const dT = NT.map((TT => ({
          kind: "action",
          action: TT
        })));
        return {
          titleKey: gT[wT],
          rows: "gameplay" === wT ? [...eT, ...dT] : dT
        }
      })),
      ET = yT.cb.filter((TT => "Home" !== TT)),
      iT = 1e4;
    class cT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = TT, this.openButton = wT, this.accepts = NT, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(TT, wT) {
        var NT;
        this.updateIgnored(TT, wT);
        const dT = wT - (null !== (NT = this.startMs) && void 0 !== NT ? NT : wT) >= 250;
        for (const yT of ET)
          if (yT !== this.cancelButton && dT && !this.ignoredUntilMs.has(yT) && TT.wasPressed(yT) && this.accepts(yT)) return {
            kind: "bind",
            button: yT
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (TT.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = wT
        }
        return null === this.cancelDownAtMs ? null : TT.isHeld(this.cancelButton) && wT - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : TT.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(TT) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (TT - this.cancelDownAtMs) / 700)
      }
      updateIgnored(TT, wT) {
        if (null === this.startMs) {
          this.startMs = wT;
          for (const wT of ET) TT.isDown(wT) && this.ignoredUntilMs.set(wT, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, wT + 250)
        }
        for (const [NT, dT] of this.ignoredUntilMs) {
          const yT = TT.isDown(NT);
          dT === 1 / 0 ? yT || NT !== this.openButton ? yT || this.ignoredUntilMs.delete(NT) : this.ignoredUntilMs.set(NT, wT + 250) : wT >= dT ? this.ignoredUntilMs.delete(NT) : yT && this.ignoredUntilMs.set(NT, 1 / 0)
        }
      }
    }
    const KT = 6e3;
    class jT {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(TT, wT) {
        let {
          pressed: NT,
          held: dT
        } = TT;
        if (NT) {
          const TT = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== TT && wT - TT < 1500 ? [...this.pressesAtMs, wT] : [wT], this.pressesAtMs.length >= 3) return 1
        }
        return dT ? (this.downAtMs ??= wT, Math.min(1, (wT - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11402: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => WT,
      h: () => mT,
      j: () => yT.j,
      l: () => yT.k,
      m: () => yT.l,
      o: () => yT.m
    });
    var dT = NT(2993),
      yT = NT(1520);
    const rT = TT => {
        const wT = [];
        let NT = TT;
        for (; NT && NT !== document.body;) {
          const TT = getComputedStyle(NT).zIndex;
          "auto" !== TT && wT.push(Number(TT) || 0), NT = NT.parentElement
        }
        return wT.reverse()
      },
      xT = (TT, wT) => {
        const NT = ((TT, wT) => {
          const NT = Math.max(TT.length, wT.length);
          for (let rT = 0; rT < NT; rT++) {
            var dT, yT;
            const NT = (null !== (dT = TT[rT]) && void 0 !== dT ? dT : 0) - (null !== (yT = wT[rT]) && void 0 !== yT ? yT : 0);
            if (0 !== NT) return NT
          }
          return 0
        })(rT(TT), rT(wT));
        if (0 !== NT) return NT > 0;
        if (TT.contains(wT)) return !1;
        if (wT.contains(TT)) return !0;
        const dT = TT.compareDocumentPosition(wT);
        return !!(dT & Node.DOCUMENT_POSITION_PRECEDING) || !(dT & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      YT = (TT, wT) => {
        var NT;
        return null !== (NT = xT(TT.root, wT.root)) && void 0 !== NT ? NT : TT.order > wT.order
      },
      GT = (TT, wT) => wT.some((wT => !wT.contains(TT) && !TT.contains(wT) && !0 === xT(wT, TT)));
    let oT = null,
      VT = null,
      hT = -1;
    const mT = () => {
        var TT;
        const wT = null === (TT = document.timeline) || void 0 === TT ? void 0 : TT.currentTime,
          NT = "number" === typeof wT ? wT : null;
        if (null !== NT && NT === VT && hT === (0, yT.c)()) return oT;
        let rT = null;
        const xT = [],
          mT = [...document.querySelectorAll("[data-pad-covers]")].filter(dT.q);
        for (const oT of (0, yT.e)()) {
          const TT = oT.getRoot(),
            wT = !!TT && (0, dT.q)(TT) && !GT(TT, mT);
          if (oT.shown && !wT && xT.push(oT), oT.shown = wT, !TT || !wT) continue;
          const NT = {
            layer: oT,
            root: TT,
            order: oT.order
          };
          rT && !YT(NT, rT) || (rT = NT)
        }
        oT = rT, VT = NT, hT = (0, yT.c)();
        for (const dT of xT)(0, yT.i)(dT);
        return oT
      },
      WT = () => {
        const TT = mT();
        return !(null === TT || void 0 === TT || !TT.layer.close) && (TT.layer.close(), VT = null, !0)
      }
  },
  11539: (TT, wT, NT) => {
    function dT(TT, wT) {
      return 0 === TT.length ? 0 : TT[Math.min(TT.length - 1, Math.floor(wT * TT.length))]
    }

    function yT(TT) {
      return TT.toFixed(1)
    }
    NT.d(wT, {
      d: () => yT,
      e: () => dT
    })
  },
  11413: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    var dT = NT(32);
    const yT = "localBlockBroken";

    function rT() {
      return {
        onPlayerChangeBlock(TT, wT, NT, rT, xT, YT) {
          "Air" === YT && dT.h.Xh(yT)
        }
      }
    }
  },
  11393: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    var dT = NT(1481);

    function yT(TT, wT) {
      var NT, yT;
      try {
        const NT = (0, dT.c)();
        if ("function" === typeof NT) {
          const dT = new NT(TT, wT);
          if (dT.type === TT) return dT
        }
      } catch {}
      const rT = document.createEvent("Event");
      return rT.initEvent(TT, null !== (NT = null === wT || void 0 === wT ? void 0 : wT.bubbles) && void 0 !== NT && NT, null !== (yT = null === wT || void 0 === wT ? void 0 : wT.cancelable) && void 0 !== yT && yT), rT
    }
  },
  10939: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10943: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10947: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10952: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10955: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10959: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10961: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10965: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10967: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10975: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10981: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10990: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10994: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10998: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11001: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11007: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11010: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  11014: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  11020: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  11024: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  11030: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  11034: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  11037: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11040: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  11047: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  11051: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  11056: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  11064: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11067: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11073: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11078: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11080: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11088: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11097: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11100: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11108: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11110: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11118: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11126: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11133: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11137: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11144: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11153: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11160: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11167: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  11176: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11180: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11184: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11191: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11198: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11203: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11205: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11209: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11215: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11222: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11225: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11229: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11232: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11238: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11241: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11244: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11246: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11255: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11264: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11270: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11276: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11278: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11280: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11283: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11291: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11299: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11303: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11305: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11308: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11311: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11313: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);