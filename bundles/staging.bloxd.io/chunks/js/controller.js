export const id = 38;
export const ids = [38];
export const modules = {
  11403: (DD, JD, FD) => {
    var kD = {
      "./nintendo/A.svg": 11412,
      "./nintendo/B.svg": 11420,
      "./nintendo/Down.svg": 11426,
      "./nintendo/Home.svg": 11428,
      "./nintendo/LB.svg": 11431,
      "./nintendo/LS.svg": 11435,
      "./nintendo/LT.svg": 11437,
      "./nintendo/Left.svg": 11441,
      "./nintendo/LeftStick.svg": 11448,
      "./nintendo/Menu.svg": 11455,
      "./nintendo/RB.svg": 11464,
      "./nintendo/RS.svg": 11473,
      "./nintendo/RT.svg": 11478,
      "./nintendo/Right.svg": 11486,
      "./nintendo/RightStick.svg": 11493,
      "./nintendo/Up.svg": 11502,
      "./nintendo/View.svg": 11504,
      "./nintendo/X.svg": 11509,
      "./nintendo/Y.svg": 11512,
      "./playstation/A.svg": 11516,
      "./playstation/B.svg": 11519,
      "./playstation/Down.svg": 11522,
      "./playstation/Home.svg": 11531,
      "./playstation/LB.svg": 11533,
      "./playstation/LS.svg": 11541,
      "./playstation/LT.svg": 11544,
      "./playstation/Left.svg": 11548,
      "./playstation/LeftStick.svg": 11557,
      "./playstation/Menu.svg": 11566,
      "./playstation/RB.svg": 11570,
      "./playstation/RS.svg": 11576,
      "./playstation/RT.svg": 11582,
      "./playstation/Right.svg": 11589,
      "./playstation/RightStick.svg": 11592,
      "./playstation/Up.svg": 11600,
      "./playstation/View.svg": 11603,
      "./playstation/X.svg": 11606,
      "./playstation/Y.svg": 11608,
      "./steamdeck/A.svg": 11614,
      "./steamdeck/B.svg": 11621,
      "./steamdeck/Down.svg": 11625,
      "./steamdeck/Home.svg": 11631,
      "./steamdeck/LB.svg": 11633,
      "./steamdeck/LS.svg": 11642,
      "./steamdeck/LT.svg": 11646,
      "./steamdeck/Left.svg": 11652,
      "./steamdeck/LeftStick.svg": 11661,
      "./steamdeck/Menu.svg": 11669,
      "./steamdeck/RB.svg": 11676,
      "./steamdeck/RS.svg": 11684,
      "./steamdeck/RT.svg": 11689,
      "./steamdeck/Right.svg": 11692,
      "./steamdeck/RightStick.svg": 11697,
      "./steamdeck/Up.svg": 11701,
      "./steamdeck/View.svg": 11710,
      "./steamdeck/X.svg": 11714,
      "./steamdeck/Y.svg": 11716,
      "./xbox/A.svg": 11720,
      "./xbox/B.svg": 11723,
      "./xbox/Down.svg": 11731,
      "./xbox/Home.svg": 11737,
      "./xbox/LB.svg": 11742,
      "./xbox/LS.svg": 11746,
      "./xbox/LT.svg": 11750,
      "./xbox/Left.svg": 11759,
      "./xbox/LeftStick.svg": 11761,
      "./xbox/Menu.svg": 11770,
      "./xbox/RB.svg": 11777,
      "./xbox/RS.svg": 11781,
      "./xbox/RT.svg": 11788,
      "./xbox/Right.svg": 11791,
      "./xbox/RightStick.svg": 11795,
      "./xbox/Up.svg": 11801,
      "./xbox/View.svg": 11808,
      "./xbox/X.svg": 11817,
      "./xbox/Y.svg": 11824
    };

    function sD(DD) {
      var JD = UD(DD);
      return FD(JD)
    }

    function UD(DD) {
      if (!FD.o(kD, DD)) {
        var JD = new Error("Cannot find module '" + DD + "'");
        throw JD.code = "MODULE_NOT_FOUND", JD
      }
      return kD[DD]
    }
    sD.keys = function() {
      return Object.keys(kD)
    }, sD.resolve = UD, DD.exports = sD, sD.id = 11403
  },
  11899: (DD, JD, FD) => {
    function kD(DD) {
      return !(!DD.lobbyLeaderboardInfo && !DD.lobbyManage)
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  11944: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      h: () => UD,
      l: () => xD,
      n: () => uD
    });
    var kD = FD(2742);

    function sD() {
      var DD, JD;
      return null !== (DD = null === (JD = kD.e.get("_spectatorHud")) || void 0 === JD ? void 0 : JD.watchingId) && void 0 !== DD ? DD : null
    }

    function UD() {
      return null !== sD()
    }

    function xD(DD) {
      return function() {
        UD() || DD(...arguments)
      }
    }

    function dD(DD, JD) {
      if (null === DD || void 0 === DD) return !1;
      const FD = sD();
      return null === FD ? JD(DD) : `${DD}` === `${FD}`
    }

    function uD(DD) {
      let JD = sD();
      return kD.e.subscribe("_spectatorHud", (() => {
        const FD = sD();
        FD !== JD && (JD = FD, DD(FD))
      }))
    }
  },
  11364: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => yD,
      c: () => xD,
      f: () => sD,
      j: () => UD,
      m: () => tD,
      n: () => jD,
      r: () => pD,
      t: () => dD,
      u: () => kD,
      y: () => eD
    });
    const kD = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      sD = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: kD
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      UD = {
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
      xD = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      dD = DD => {
        var JD;
        return null !== (JD = xD.find((JD => JD.includes(DD)))) && void 0 !== JD ? JD : [DD]
      },
      uD = Object.fromEntries(sD.flatMap((DD => {
        let {
          group: JD,
          actions: FD
        } = DD;
        return FD.map((DD => [DD, JD]))
      }))),
      pD = DD => uD[DD],
      zD = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      jD = DD => {
        var JD;
        return [pD(DD), ...null !== (JD = zD[DD]) && void 0 !== JD ? JD : []]
      },
      tD = new Set(["menu", "inventory", "keyboard"]),
      eD = {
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
      yD = new Set(["forward", "backward", "left", "right"])
  },
  11355: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => ID,
      F: () => LD,
      H: () => CD,
      K: () => zD,
      O: () => cD,
      Q: () => bD,
      d: () => BD,
      h: () => fD,
      l: () => tD,
      n: () => eD,
      o: () => iD,
      r: () => VD,
      t: () => ZD,
      v: () => SD,
      z: () => TD
    });
    var kD = FD(11364),
      sD = FD(11367),
      UD = FD(11329),
      xD = FD(11377);
    const dD = DD => {
        var JD, FD;
        return null !== (JD = null === (FD = kD.c.find((JD => {
          let [FD] = JD;
          return FD === DD
        }))) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : DD
      },
      uD = (DD, JD) => {
        var FD;
        const sD = dD(JD);
        return null !== (FD = DD[sD]) && void 0 !== FD ? FD : kD.j[sD]
      },
      pD = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((DD => {
        let [JD, FD] = DD;
        return [
          [JD, FD],
          [FD, JD]
        ]
      }))),
      zD = (DD, JD) => null !== DD && void 0 !== DD ? DD : "nintendo" === JD,
      jD = DD => zD((0, sD.g)().swapConfirmBack, (0, sD.k)()) && pD.get(DD) || DD,
      tD = DD => uD((0, sD.g)().bindings, jD(DD)),
      eD = DD => kD.j[dD(jD(DD))],
      yD = Object.keys(kD.j),
      hD = DD => "gameplay" === (0, kD.r)(DD) ? ["gameplay"] : (0, kD.n)(DD),
      rD = (DD, JD) => {
        const FD = hD(JD);
        return hD(DD).some((DD => FD.includes(DD)))
      },
      GD = (DD, JD, FD) => {
        const sD = uD(DD, JD),
          xD = new Set((0, kD.t)(JD)),
          pD = [...xD];
        for (let kD = pD.pop(); kD; kD = pD.pop())
          for (const JD of yD) {
            const UD = uD(DD, JD);
            xD.has(JD) || UD !== FD && UD !== sD || !rD(kD, JD) || (xD.add(JD), pD.push(JD))
          }
        const zD = {
          ...DD
        };
        for (const jD of xD) {
          const JD = uD(DD, jD) === sD ? FD : sD,
            xD = (0, kD.n)(jD).some((DD => kD.m.has(DD)));
          if ((0, UD.F)(JD) && xD) return null;
          zD[dD(jD)] = JD
        }
        for (const UD of Object.keys(zD)) zD[UD] === kD.j[UD] && delete zD[UD];
        return zD
      },
      BD = (DD, JD) => null !== GD((0, sD.g)().bindings, jD(DD), JD),
      LD = (DD, JD) => {
        if (tD(DD) === JD) return !0;
        const FD = GD((0, sD.g)().bindings, jD(DD), JD);
        return !!FD && ((0, sD.l)({
          bindings: FD
        }), !0)
      },
      SD = (DD, JD) => {
        const FD = (0, kD.t)(JD);
        return yD.filter((JD => dD(JD) === JD && !FD.includes(JD) && uD(DD, jD(JD)) !== tD(JD)))
      },
      fD = ["southpaw", "triggersSwapped"],
      nD = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      qD = DD => Object.keys(nD[DD]),
      ID = (DD, JD) => "southpaw" === DD ? JD.swapSticks : qD(DD).every((FD => uD(JD.bindings, FD) === nD[DD][FD])),
      cD = (DD, JD) => {
        const FD = (0, sD.g)();
        let UD = FD.bindings;
        for (const sD of qD(DD)) {
          const FD = JD ? nD[DD][sD] : kD.j[sD];
          if (UD = GD(UD, sD, FD), !UD) return !1
        }
        return (0, sD.l)({
          swapSticks: "southpaw" === DD ? JD : FD.swapSticks,
          bindings: UD
        }), !0
      },
      CD = () => {
        (0, sD.l)({
          swapSticks: !1,
          bindings: {}
        })
      },
      ZD = () => (0, sD.g)().swapSticks ? "RightStick" : "LeftStick",
      VD = () => (0, sD.g)().swapSticks ? "LeftStick" : "RightStick",
      bD = DD => (0, sD.g)().swapSticks && (0, UD.F)(DD),
      TD = DD => bD(DD) ? ZD() : VD(),
      iD = DD => {
        if (kD.C.has(DD)) return ZD();
        const JD = kD.y[DD];
        return JD && ("leaderboard" !== JD || (0, xD.g)(DD, (0, xD.d)())) ? tD(JD) : null
      }
  },
  11318: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      ControllerCategory: () => nd,
      ControllerGlyph: () => Is,
      ControllerRoot: () => fx,
      PadLobbyShortcuts: () => ax,
      PadSneakChip: () => Vx,
      PadTooltip: () => Tx,
      attachPressToContinue: () => Ox,
      getBoundButton: () => zD.l,
      getControllerSettings: () => tD.g,
      getGlyphForNoaAction: () => zD.o,
      getInventoryCursorState: () => Id,
      getMenuShortcutButton: () => WF,
      getPadGlyphIconName: () => cx,
      getPadGlyphIconUrl: () => Cx,
      getPadRepeatTiming: () => hD.g,
      handOverPadFocus: () => Cd,
      hasActivePad: () => qd,
      isPadSteppingSlots: () => cd
    });
    const kD = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var sD = FD(1447),
      UD = FD(1825),
      xD = FD(11323),
      dD = FD(84),
      uD = FD(18),
      pD = FD(22),
      zD = FD(11355),
      jD = FD(11385),
      tD = FD(11367),
      eD = FD(11391),
      yD = FD(11329),
      hD = FD(11842),
      rD = FD(11848),
      GD = FD(2192);
    const BD = (DD, JD, FD) => Math.max(JD, Math.min(FD, DD)),
      LD = DD => Math.min(DD.width, DD.height) / 720,
      SD = DD => Math.max(.15, DD);
    class fD {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(DD, JD) {
        const FD = Math.hypot(DD.x, DD.y) >= (DD => Math.max(.3, DD))(JD);
        return this.locked ? (this.locked = FD, !1) : FD
      }
    }
    const nD = (DD, JD) => {
        const FD = BD(JD.dtMs, 0, 100),
          kD = FD / 1e3,
          sD = LD(JD.viewport) * (JD.cursorSpeedPercent / 100),
          UD = (0, yD.k)(JD.stick, SD(JD.moveDeadzone)),
          xD = Math.hypot(UD.x, UD.y),
          dD = ((DD, JD, FD) => {
            if (JD < .3) return 0;
            const kD = FD / 350;
            return JD >= .85 ? Math.min(1, DD + kD) : Math.max(0, DD - kD)
          })(DD.speedRamp, xD, FD);
        let uD = DD.x,
          pD = DD.y;
        if (xD > 0) {
          const DD = .45 + .55 * dD,
            FD = JD.context.overInteractive ? .45 : 1,
            zD = 1400 * (DD => {
              const JD = BD(DD, 0, 1);
              return .3 * JD + .7 * JD * JD
            })(xD) * sD * DD * FD;
          uD += UD.x / xD * zD * kD, pD += UD.y / xD * zD * kD
        }
        const zD = Math.hypot(JD.dpad.x, JD.dpad.y);
        if (zD > 0) {
          const DD = 500 * sD;
          uD += JD.dpad.x / zD * DD * kD, pD += JD.dpad.y / zD * DD * kD
        }
        const jD = JD.context.magnetTarget;
        if (jD && xD < .3 && 0 === zD) {
          const DD = ((DD, JD, FD, kD, sD) => {
            const UD = JD.x - DD.x,
              xD = JD.y - DD.y,
              dD = Math.hypot(UD, xD);
            if (0 === dD) return {
              x: 0,
              y: 0
            };
            const uD = Math.min(dD, sD * (1 - kD / .3));
            let pD = UD / dD * uD,
              zD = xD / dD * uD;
            if (kD > 0) {
              const DD = FD.x / kD,
                JD = FD.y / kD,
                sD = pD * DD + zD * JD;
              sD < 0 && (pD -= sD * DD, zD -= sD * JD)
            }
            return {
              x: pD,
              y: zD
            }
          })({
            x: uD,
            y: pD
          }, jD, UD, xD, 120 * LD(JD.viewport) * kD);
          uD += DD.x, pD += DD.y
        }
        return {
          x: BD(uD, 0, Math.max(0, JD.viewport.width - 1)),
          y: BD(pD, 0, Math.max(0, JD.viewport.height - 1)),
          speedRamp: dD
        }
      },
      qD = DD => {
        const JD = (0, yD.k)(DD, .2);
        return 0 !== JD.x || 0 !== JD.y
      },
      ID = (DD, JD) => {
        const FD = (0, yD.k)(DD, .2),
          kD = Math.hypot(FD.x, FD.y);
        if (0 === kD) return {
          x: 0,
          y: 0
        };
        const sD = kD * kD * 1600,
          UD = BD(JD, 0, 100) / 1e3;
        return {
          x: FD.x / kD * sD * UD,
          y: FD.y / kD * sD * UD
        }
      },
      cD = (DD, JD) => "y" === JD ? DD.scrollHeight > DD.clientHeight + 1 : DD.scrollWidth > DD.clientWidth + 1,
      CD = (DD, JD) => {
        if (!cD(DD, JD)) return !1;
        const FD = getComputedStyle(DD),
          kD = "y" === JD ? FD.overflowY : FD.overflowX;
        return "auto" === kD || "scroll" === kD
      },
      ZD = (DD, JD, FD) => {
        for (let UD = DD instanceof HTMLElement ? DD : null !== (kD = null === DD || void 0 === DD ? void 0 : DD.parentElement) && void 0 !== kD ? kD : null; UD; UD = UD.parentElement) {
          var kD;
          if (CD(UD, JD)) return UD;
          if (UD === FD) return null
        }
        if (FD) return null;
        const sD = document.scrollingElement;
        return sD instanceof HTMLElement && cD(sD, JD) ? sD : null
      },
      VD = new WeakMap,
      bD = (DD, JD) => {
        const FD = performance.now(),
          kD = VD.get(DD);
        if (kD && kD.axis === JD && FD - kD.atMs < 500 && (!kD.container || kD.container.isConnected)) return kD.container;
        const sD = TD(DD, JD);
        return VD.set(DD, {
          axis: JD,
          atMs: FD,
          container: sD
        }), sD
      },
      TD = (DD, JD) => {
        let FD = CD(DD, JD) ? DD : null,
          kD = FD ? FD.clientWidth * FD.clientHeight : 0;
        for (const sD of DD.querySelectorAll("*")) {
          const DD = sD.clientWidth * sD.clientHeight;
          DD > kD && CD(sD, JD) && (FD = sD, kD = DD)
        }
        return FD
      },
      iD = (DD, JD, FD) => "y" === JD ? FD < 0 ? DD.scrollTop > 0 : DD.scrollTop + DD.clientHeight < DD.scrollHeight - 1 : FD < 0 ? DD.scrollLeft > 0 : DD.scrollLeft + DD.clientWidth < DD.scrollWidth - 1,
      mD = (DD, JD, FD) => {
        "y" === JD ? DD.scrollBy({
          top: FD,
          behavior: "instant"
        }) : DD.scrollBy({
          left: FD,
          behavior: "instant"
        })
      },
      KD = DD => {
        if (!DD || DD === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const JD = DD.getBoundingClientRect(),
          FD = Math.max(0, JD.left),
          kD = Math.max(0, JD.top);
        return new DOMRect(FD, kD, Math.min(window.innerWidth, JD.right) - FD, Math.min(window.innerHeight, JD.bottom) - kD)
      },
      ED = (DD, JD) => DD.left < JD.right && JD.left < DD.right && DD.top < JD.bottom && JD.top < DD.bottom;
    var YD = FD(66),
      MD = FD(1319),
      ND = FD.n(MD),
      aD = FD(1349);
    let RD = 0,
      HD = !1;
    class oD {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(DD) {
        this.element = DD, this.shownKey = "", this.gap = null
      }
      show(DD) {
        const JD = this.element;
        if (!JD) return;
        const FD = DD ? this.keepOnScreen(JD, DD) : null,
          kD = FD ? `${FD.left},${FD.top},${FD.width},${FD.height}` : "";
        if (kD === this.shownKey) return;
        const sD = "" === this.shownKey;
        this.shownKey = kD, JD.classList.toggle("Visible", null !== FD), FD && (JD.classList.toggle("Snap", sD), JD.style.width = `${FD.width}px`, JD.style.height = `${FD.height}px`, JD.style.transform = `translate(${FD.left}px, ${FD.top}px)`, sD && (JD.offsetWidth, JD.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(DD, JD) {
        var FD;
        const kD = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!HD){HD=!0;const DD=document.createElement("div");DD.setAttribute("aria-hidden","true"),DD.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(DD),new ResizeObserver((()=>{RD++})).observe(DD)}return String(RD)})()}`;
        (null === (FD = this.gap) || void 0 === FD ? void 0 : FD.key) !== kD && (this.gap = {
          px: parseFloat(getComputedStyle(DD).paddingLeft) || 0,
          key: kD
        });
        const sD = this.gap.px + 2,
          UD = Math.max(JD.left, sD),
          xD = Math.max(JD.top, sD),
          dD = Math.min(JD.left + JD.width, window.innerWidth - sD),
          uD = Math.min(JD.top + JD.height, window.innerHeight - sD);
        return dD <= UD || uD <= xD ? JD : {
          left: UD,
          top: xD,
          width: dD - UD,
          height: uD - xD
        }
      }
    }
    const gD = DD => {
      let {
        placer: JD,
        className: FD
      } = DD;
      const kD = (0, YD.useCallback)((DD => {
        JD.setElement(DD)
      }), [JD]);
      return (0, aD.jsx)("div", {
        ref: kD,
        className: ND()("PadReticle", FD),
        "aria-hidden": !0
      })
    };
    var vD = FD(11850);
    const PD = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const lD = new class {
      constructor() {
        this.state = PD, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(DD) {
        if (JD = this.state, FD = DD, (JD.visible || FD.visible) && (JD.visible !== FD.visible || JD.x !== FD.x || JD.y !== FD.y || JD.pressed !== FD.pressed)) {
          var JD, FD;
          this.state = DD;
          for (const JD of this.listeners) JD(DD)
        }
      }
      hide() {
        this.set(PD)
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    };
    var OD = FD(11863);
    const QD = (DD, JD) => {
        let {
          kind: FD,
          holding: kD,
          hasPress: sD,
          hasBack: UD,
          slotHasItem: xD
        } = JD;
        switch (DD) {
          case "primary":
            return "slot" === FD ? "slotPrimary" : "recipe" === FD || "button" === FD ? sD ? "pressPrimary" : "click" : "textField" === FD ? "openKeyboard" : null;
          case "secondary":
            return "slot" === FD ? "slotSecondary" : "button" !== FD && "recipe" !== FD || !sD ? null : "pressSecondary";
          case "quickMove":
            return "slot" === FD && xD ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === FD && xD && !kD ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return kD ? "cancel" : UD ? "pressBack" : "close"
        }
      },
      XD = DD => {
        const JD = [];
        if (DD.hotbarPicking) return JD.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), JD.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), JD;
        if (DD.holding) "slot" === DD.kind ? (JD.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), JD.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === DD.kind && JD.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), JD.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), JD.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), DD.openButtonCloses && JD.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var FD;
          "slot" === DD.kind && DD.slotHasItem ? (JD.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), JD.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), JD.push({
            actions: ["inventoryQuickMove"],
            labelKey: DD.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), JD.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), JD.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== DD.kind && "recipe" !== DD.kind || !DD.pressHints ? "button" === DD.kind || "recipe" === DD.kind ? JD.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === DD.kind && JD.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (DD.pressHints.primary && JD.push({
            actions: ["inventoryPrimary"],
            labelKey: DD.pressHints.primary
          }), DD.pressHints.secondary && JD.push({
            actions: ["inventorySecondary"],
            labelKey: DD.pressHints.secondary
          }));
          const kD = null === (FD = DD.pressHints) || void 0 === FD ? void 0 : FD.back;
          kD && JD.push({
            actions: ["inventoryClose"],
            labelKey: kD
          });
          const sD = [];
          DD.openButtonCloses && sD.push("inventory"), kD || sD.push("inventoryClose"), sD.length > 0 && JD.push({
            actions: sD,
            labelKey: "inventoryClose"
          })
        }
        return JD.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), DD.hasCategories ? JD.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : DD.hasList && JD.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), JD
      };
    var wD = FD(11870),
      WD = FD(3185);
    class AD {
      constructor(DD) {
        this.probes = DD, this.byContainer = new Map, this.byParent = new Map
      }
      find(DD, JD) {
        const FD = ZD(DD, "y", JD);
        if (!FD) return null;
        let kD = this.byContainer.get(FD);
        return kD || (this.probes.push({
          element: FD,
          rect: kJ(FD.getBoundingClientRect())
        }), kD = {
          container: FD,
          box: KD(FD),
          group: FJ(FD)
        }, this.byContainer.set(FD, kD)), kD
      }
      findForParent(DD, JD) {
        let FD = this.byParent.get(DD);
        return void 0 === FD && (FD = this.find(DD, JD), this.byParent.set(DD, FD)), FD
      }
    }
    const DJ = new WeakMap;
    let JJ = 0;
    const FJ = DD => {
        let JD = DJ.get(DD);
        return JD || (JD = "el:" + JJ++, DJ.set(DD, JD)), JD
      },
      kJ = DD => ({
        left: DD.left,
        top: DD.top,
        width: DD.width,
        height: DD.height
      }),
      sJ = DD => DD.width > 0 && DD.height > 0,
      UJ = (DD, JD) => sJ(DD) && DD.left + DD.width > 0 && DD.top + DD.height > 0 && DD.left < JD.width && DD.top < JD.height,
      xJ = (DD, JD, FD) => {
        const kD = DD.top + DD.height / 2;
        return UJ(DD, JD) && (!FD || kD >= FD.top && kD <= FD.bottom)
      },
      dJ = DD => ({
        x: DD.left + DD.width / 2,
        y: DD.top + DD.height / 2
      }),
      uJ = (DD, JD, FD) => DD < 0 ? FD >= 0 ? 0 : JD - 1 : ((DD + FD) % JD + JD) % JD,
      pJ = DD => "Left" === DD || "Right" === DD,
      zJ = (DD, JD, FD) => {
        const kD = pJ(FD),
          sD = kD ? DD.top : DD.left,
          UD = kD ? DD.height : DD.width,
          xD = kD ? JD.top : JD.left,
          dD = kD ? JD.height : JD.width,
          uD = Math.max(0, Math.max(xD - (sD + UD), sD - (xD + dD)));
        return UD > 1.5 * dD ? {
          gap: uD,
          offset: Math.max(0, xD - sD) + .1 * Math.max(0, sD - xD)
        } : {
          gap: uD,
          offset: Math.abs(xD + dD / 2 - (sD + UD / 2))
        }
      },
      jJ = (DD, JD, FD) => {
        const kD = ((DD, JD, FD) => {
          const kD = dJ(DD),
            sD = dJ(JD),
            UD = pJ(FD) ? Math.min(DD.width, JD.width) / 4 : Math.min(DD.height, JD.height) / 4;
          switch (FD) {
            case "Right":
              return sD.x - kD.x >= UD ? Math.max(0, JD.left - (DD.left + DD.width)) : null;
            case "Left":
              return kD.x - sD.x >= UD ? Math.max(0, DD.left - (JD.left + JD.width)) : null;
            case "Down":
              return sD.y - kD.y >= UD ? Math.max(0, JD.top - (DD.top + DD.height)) : null;
            case "Up":
              return kD.y - sD.y >= UD ? Math.max(0, DD.top - (JD.top + JD.height)) : null
          }
        })(DD, JD, FD);
        if (null === kD) return null;
        const sD = zJ(DD, JD, FD);
        return kD + 3 * sD.gap + .5 * sD.offset
      },
      tJ = (DD, JD) => JD.visible || null !== JD.scrollGroup && JD.scrollGroup === DD.scrollGroup,
      eJ = (DD, JD, FD, kD) => {
        let sD = null,
          UD = 1 / 0;
        for (const xD of JD) {
          if (xD.key === DD.key || !tJ(DD, xD) || !kD(xD)) continue;
          const JD = jJ(DD.rect, xD.rect, FD);
          null !== JD && JD < UD && (sD = xD, UD = JD)
        }
        return sD
      },
      yJ = (DD, JD, FD) => {
        const kD = eJ(DD, JD, FD, (() => !0));
        if (!kD || pJ(FD) || null === DD.scrollGroup || kD.scrollGroup === DD.scrollGroup) return kD;
        const sD = eJ(DD, JD, FD, (JD => 0 === zJ(DD.rect, JD.rect, FD).gap));
        return null !== sD && void 0 !== sD ? sD : kD
      },
      hJ = (DD, JD, FD) => {
        let kD = null,
          sD = 1 / 0;
        for (const UD of JD) {
          if (!UD.visible || FD && !FD(UD)) continue;
          const JD = dJ(UD.rect),
            xD = Math.hypot(JD.x - DD.x, JD.y - DD.y);
          xD < sD && (kD = UD, sD = xD)
        }
        return kD
      },
      rJ = DD => {
        const {
          rect: JD,
          clip: FD
        } = DD;
        if (!FD) return JD;
        const kD = Math.max(JD.left, FD.left),
          sD = Math.max(JD.top, FD.top);
        return {
          left: kD,
          top: sD,
          width: Math.min(JD.left + JD.width, FD.left + FD.width) - kD,
          height: Math.min(JD.top + JD.height, FD.top + FD.height) - sD
        }
      },
      GJ = (DD, JD) => JD.x >= DD.left && JD.x < DD.left + DD.width && JD.y >= DD.top && JD.y < DD.top + DD.height,
      BJ = (DD, JD) => {
        let FD = null,
          kD = 1 / 0;
        for (const sD of JD) {
          const JD = rJ(sD);
          (sD.visible || sD.clip) && GJ(JD, DD) && (JD.width * JD.height < kD && (FD = sD, kD = JD.width * JD.height))
        }
        return FD
      },
      LJ = DD => {
        let JD = null;
        for (const FD of DD) {
          if (!FD.visible) continue;
          if (!JD) {
            JD = FD;
            continue
          }
          const DD = Math.min(JD.rect.height, FD.rect.height) / 2,
            kD = FD.rect.top - JD.rect.top;
          (kD < -DD || Math.abs(kD) <= DD && FD.rect.left < JD.rect.left) && (JD = FD)
        }
        return JD
      },
      SJ = (DD, JD, FD, kD, sD) => {
        const UD = sD % JD,
          xD = Math.floor(sD / JD);
        return {
          left: DD.left + UD * FD,
          top: DD.top + xD * kD,
          width: DD.width,
          height: DD.height
        }
      },
      fJ = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      nJ = ".LazyLoadedItemWrapper",
      qJ = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      IJ = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      cJ = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      CJ = DD => DD.hasAttribute("data-inven-idx") ? "slot" : DD.hasAttribute("data-recipe-key") ? "recipe" : DD.hasAttribute("data-craft-ingredient") || (0, WD.t)(DD) ? "info" : (0, vD.P)(DD) ? "textField" : "button",
      ZJ = (DD, JD) => "slot" === JD ? Number(DD.getAttribute("data-inven-idx")) : null,
      VJ = DD => DD.matches(nJ) ? DD.querySelector(qJ) : DD,
      bJ = DD => {
        var JD, FD;
        return {
          element: DD,
          recipe: null !== (JD = DD && (null === (FD = VJ(DD)) || void 0 === FD ? void 0 : FD.getAttribute("data-recipe-key"))) && void 0 !== JD ? JD : null
        }
      },
      TJ = DD => {
        const JD = VJ(DD);
        if (!JD) return {
          kind: "pending",
          idx: null
        };
        const FD = CJ(JD);
        return {
          kind: FD,
          idx: ZJ(JD, FD)
        }
      },
      iJ = DD => {
        const JD = [];
        for (const [FD, kD] of IJ) {
          DD.matches(kD) && JD.push([FD, DD]);
          for (const sD of DD.querySelectorAll(kD)) JD.push([FD, sD])
        }
        return JD
      },
      mJ = (DD, JD) => {
        for (const [FD, kD] of DD)
          if (kD.contains(JD)) return FD;
        return "other"
      },
      KJ = (DD, JD, FD, kD, sD, UD, xD, dD) => {
        var uD;
        const pD = DD.children,
          zD = kJ(pD[0].getBoundingClientRect()),
          jD = [{
            element: pD[0],
            rect: zD
          }];
        if (UD.push(jD[0]), 0 === zD.width || 0 === zD.height) return;
        let tD = 1;
        for (; tD < pD.length && Math.abs(pD[tD].getBoundingClientRect().top - zD.top) < 1;) tD++;
        const eD = DD => {
            const JD = {
              element: pD[DD],
              rect: kJ(pD[DD].getBoundingClientRect())
            };
            return UD.push(JD), jD.push(JD), JD.rect
          },
          yD = tD > 1 ? eD(1).left - zD.left : zD.width,
          hD = pD.length > tD ? eD(tD).top - zD.top : zD.height,
          rD = xD.find(DD, JD);
        let GD = null;
        if (rD) {
          var BD;
          const {
            container: DD,
            box: JD
          } = rD;
          GD = null !== (BD = dD.get(DD)) && void 0 !== BD ? BD : null, GD || (GD = {
            top: DD.scrollTop,
            left: DD.scrollLeft,
            box: JD,
            viewport: kD,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, dD.set(DD, GD)), GD.probes.push(...jD)
        }
        const LD = sD.length;
        for (let qD = 0; qD < pD.length; qD++) {
          var SD, fD, nD;
          const DD = pD[qD],
            JD = SJ(zD, tD, yD, hD, qD),
            UD = DD.firstElementChild ? DD.querySelector(qJ) : null,
            xD = UD ? CJ(UD) : "pending";
          sD.push({
            key: FJ(DD),
            rect: JD,
            panel: FD,
            scrollGroup: null !== (SD = null === rD || void 0 === rD ? void 0 : rD.group) && void 0 !== SD ? SD : null,
            visible: xJ(JD, kD, null === rD || void 0 === rD ? void 0 : rD.box),
            clip: null !== (fD = null === rD || void 0 === rD ? void 0 : rD.box) && void 0 !== fD ? fD : null,
            element: DD,
            kind: xD,
            idx: UD ? ZJ(UD, xD) : null,
            scrollContainer: null !== (nD = null === rD || void 0 === rD ? void 0 : rD.container) && void 0 !== nD ? nD : null
          })
        }
        null === (uD = GD) || void 0 === uD || uD.targets.push(...sD.slice(LD))
      },
      EJ = DD => DD instanceof Element && null !== DD.closest(nJ),
      YJ = DD => null !== DD.scrollContainer && EJ(DD.element);
    class MJ {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(DD, JD, FD, kD) {
        this.latched = {
          source: DD,
          focusKey: JD,
          sinceMs: FD,
          hold: {
            id: ++this.presses,
            holdMs: kD
          }
        }
      }
      update(DD, JD, FD) {
        const kD = this.latched;
        return kD ? DD && JD === kD.focusKey ? FD - kD.sinceMs < kD.hold.holdMs ? null : (this.latched = null, kD.source) : (this.latched = null, null) : null
      }
      getHold() {
        var DD, JD;
        return null !== (DD = null === (JD = this.latched) || void 0 === JD ? void 0 : JD.hold) && void 0 !== DD ? DD : null
      }
      reset() {
        this.latched = null
      }
    }
    var NJ = FD(11879);
    const aJ = {
        kind: "none"
      },
      RJ = DD => ({
        x: DD.clientX,
        y: DD.clientY
      }),
      HJ = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class oJ {
      constructor() {
        this.hovered = aJ, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(DD, JD, FD, kD, sD) {
        const UD = null !== JD ? {
            kind: "slot",
            idx: JD
          } : FD ? {
            kind: "element",
            element: FD
          } : aJ,
          xD = `${sD}|${Math.round(kD.clientX)},${Math.round(kD.clientY)}`,
          dD = (uD = this.hovered, pD = UD, "slot" === uD.kind && "slot" === pD.kind ? uD.idx === pD.idx : "element" === uD.kind && "element" === pD.kind ? uD.element === pD.element : uD.kind === pD.kind);
        var uD, pD;
        if (dD && xD === this.signature) return;
        const zD = !dD || sD !== this.holding || "" === this.signature;
        this.signature = xD, this.holding = sD, this.lastPoint = kD;
        const jD = this.hovered;
        if (this.hovered = UD, "slot" === UD.kind) return this.leaveElement(jD, null, kD), void(zD ? DD.hover(UD.idx, kD) : DD.moveTo(kD));
        if (dD) return void("element" === UD.kind ? (0, vD.q)(UD.element, UD.element, RJ(kD)) : DD.hover(null, kD));
        DD.hover(null, kD);
        const tD = "element" === UD.kind ? UD.element : null;
        "element" === jD.kind ? (0, vD.q)(jD.element, tD, RJ(kD)) : tD && (0, vD.q)(null, tD, RJ(kD))
      }
      invalidate() {
        this.signature = ""
      }
      clear(DD) {
        const JD = this.hovered;
        this.hovered = aJ, this.signature = "", "none" !== JD.kind && (this.leaveElement(JD, null, this.lastPoint), DD && "slot" === JD.kind && DD.hover(null, this.lastPoint))
      }
      leaveElement(DD, JD, FD) {
        "element" === DD.kind && (0, vD.q)(DD.element, JD, RJ(FD))
      }
    }
    class gJ {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(DD, JD) {
        qD(DD) && (this.lastTiltedMs = JD)
      }
      allowsClick(DD) {
        return DD - this.lastTiltedMs > 150
      }
    }
    class vJ {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(DD) {
        return 0 !== (0, yD.k)(DD, .2).y
      }
      step(DD, JD, FD) {
        DD !== this.container && (this.container = DD, this.remainder = 0);
        const kD = ID(JD, FD).y;
        if (0 === kD) return this.remainder = 0, !1;
        const sD = this.remainder + kD,
          UD = Math.trunc(sD);
        if (this.remainder = sD - UD, 0 === UD) return !1;
        const xD = DD.scrollTop;
        return DD.scrollTop = xD + UD, DD.scrollTop !== xD
      }
      current() {
        var DD;
        return null !== (DD = this.container) && void 0 !== DD && DD.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var PJ = FD(11887);
    const lJ = "[data-pad-inventory-default]",
      OJ = ".HotBarGameItemsContainer .InvenItem.Selected",
      QJ = {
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
      XJ = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      wJ = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      WJ = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      AJ = [...wJ, ...WJ],
      DF = () => {
        return DD = (0, zD.l)("inventory"), !AJ.map(zD.l).includes(DD) && !(0, yD.F)(DD);
        var DD
      },
      JF = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      FF = (DD, JD) => {
        const FD = !(null === JD || void 0 === JD || !JD.isHolding());
        return function(DD, JD) {
          const FD = DD.find((DD => DD.visible && JD(DD)));
          if (FD) return FD;
          for (var kD = arguments.length, sD = new Array(kD > 2 ? kD - 2 : 0), UD = 2; UD < kD; UD++) sD[UD - 2] = arguments[UD];
          for (const xD of sD) {
            const JD = LJ(DD.filter(xD));
            if (JD) return JD
          }
          return LJ(DD)
        }(DD, (DD => {
          const {
            element: JD
          } = DD;
          return JD.matches(lJ) || null !== JD.querySelector(lJ) || JD.matches(OJ)
        }), (DD => "slot" === DD.kind ? FD || null !== DD.idx && !(null === JD || void 0 === JD || !JD.hasItemAt(DD.idx)) : "recipe" === DD.kind || "pending" === DD.kind), (DD => "slot" === DD.kind || "button" === DD.kind))
      };
    class kF {
      constructor() {
        this.set = null, this.observer = new MutationObserver((DD => {
          DD.some((DD => !EJ(DD.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = DD => {
          this.scrolled(DD.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const DD = [],
              JD = [];
            let FD = !1;
            const kD = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              sD = new Map,
              UD = new AD(JD);
            for (const jD of document.querySelectorAll(fJ)) {
              const zD = iJ(jD);
              FD ||= null !== jD.querySelector(".CreativeCategoryTab");
              for (const FD of jD.querySelectorAll(`${nJ}:first-child`)) {
                const xD = FD.parentElement;
                KJ(xD, jD, mJ(zD, xD), kD, DD, JD, UD, sD)
              }
              for (const FD of jD.querySelectorAll(qJ)) {
                var xD, dD, uD, pD;
                if (FD.closest(nJ) || FD.closest("[data-pad-ignore]")) continue;
                const tD = null === (xD = FD.parentElement) || void 0 === xD ? void 0 : xD.closest(qJ);
                if (tD && jD.contains(tD)) continue;
                const eD = CJ(FD),
                  yD = ZJ(FD, eD);
                if (-1 === yD) continue;
                const hD = kJ(FD.getBoundingClientRect());
                JD.push({
                  element: FD,
                  rect: hD
                });
                const rD = UD.findForParent(FD.parentElement, jD),
                  GD = rD && !sD.has(rD.container) ? rD : null;
                (GD ? sJ(hD) : UJ(hD, kD)) && DD.push({
                  key: FJ(FD),
                  rect: hD,
                  panel: mJ(zD, FD),
                  scrollGroup: null !== (dD = null === GD || void 0 === GD ? void 0 : GD.group) && void 0 !== dD ? dD : null,
                  visible: xJ(hD, kD, null === GD || void 0 === GD ? void 0 : GD.box),
                  clip: null !== (uD = null === GD || void 0 === GD ? void 0 : GD.box) && void 0 !== uD ? uD : null,
                  element: FD,
                  kind: eD,
                  idx: yD,
                  scrollContainer: null !== (pD = null === GD || void 0 === GD ? void 0 : GD.container) && void 0 !== pD ? pD : null
                })
              }
            }
            for (const [jD, tD] of sD) tD.holdsOthers = JD.some((DD => DD.element !== jD && jD.contains(DD.element) && !DD.element.closest(nJ)));
            const zD = new Map;
            for (const jD of DD) zD.set(jD.element, jD);
            return {
              targets: DD,
              byElement: zD,
              hasCategories: FD,
              probes: JD,
              scrollers: sD
            }
          })(), this.observer.disconnect();
          for (const DD of document.querySelectorAll(fJ)) this.observer.observe(DD, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(DD) {
        !this.set || DD instanceof Element && ((DD, JD) => {
          const FD = DD.scrollers.get(JD);
          if (!FD || FD.holdsOthers || JD.scrollLeft !== FD.left) return !1;
          const kD = JD.scrollTop - FD.top;
          if (0 === kD) return !0;
          FD.top = JD.scrollTop;
          for (const sD of FD.probes) sD.rect.top -= kD;
          for (const sD of FD.targets) sD.rect.top -= kD, sD.visible = xJ(sD.rect, FD.viewport, FD.box);
          return !0
        })(this.set, DD) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((DD => {
          return JD = DD.rect, FD = DD.element.getBoundingClientRect(), !(JD.left === FD.left && JD.top === FD.top && JD.width === FD.width && JD.height === FD.height);
          var JD, FD
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const sF = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(yD.z.map((DD => [DD, (0, hD.c)(yD.B)]))), this.stickRepeat = new yD.b((0, hD.c)(yD.$)), this.pageUpTimer = (0, hD.c)(yD.V), this.pageDownTimer = (0, hD.c)(yD.V), this.stickGate = new fD, this.pointer = null, this.activePress = null, this.dropLatch = new MJ, this.scroller = new vJ, this.scrollStickClick = new gJ, this.hover = new oJ, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new oD, this.targets = new kF, this.hasCategories = !1, this.wasShowing = !1, this.state = NJ.e, this.isActive = () => (0, wD.g)(), this.isShowing = () => "inventory" === jD.e.getActiveConsumerName() && (0, eD.i)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, wD.e)()), (0, wD.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var DD;
            this.reopenSlotIdx = null !== (DD = this.focused ? TJ(this.focused).idx : null) && void 0 !== DD ? DD : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, wD.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = DD => {
            (0, dD.unstable_batchedUpdates)((() => {
              this.frame(DD)
            }))
          }, this.shouldBlockRealPointer = DD => DD.isTrusted && !(0, GD.n)(DD) && this.isShowing(), this.noteRealPointer = DD => {
            DD instanceof MouseEvent && DD.isTrusted && !(0, GD.n)(DD) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = DD.clientX, this.lastRealPointer.y = DD.clientY)
          }, this.wakePressActs = DD => {
            var JD;
            return DD === (0, zD.l)("inventoryClose") ? !(null !== (JD = (0, wD.e)()) && void 0 !== JD && JD.isHolding()) : !(DD !== (0, zD.l)("inventory") || !DF()) || ((0, yD.F)(DD) ? this.isNavButton(DD) : WJ.some((JD => (0, zD.l)(JD) === DD)))
          }
        }
        frame(DD) {
          var JD, FD, kD, sD, UD;
          const xD = (0, wD.e)();
          if (!(0, eD.i)()) return void(this.wasShowing && (this.endInteraction(xD), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), DD.wokeDevice && this.focusWakePointer(!(null === xD || void 0 === xD || !xD.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, tD.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const dD = performance.now();
          this.handleNavigation(DD, dD), this.handlePanels(DD), this.handlePaging(DD, dD), this.handleScroll(DD), this.handleButtons(DD, dD, xD), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const uD = this.ensureFocus(),
            pD = this.focusContext(xD);
          this.ring.show(uD);
          const jD = "slot" === pD.kind ? pD.idx : null,
            yD = null !== (JD = null === (FD = pD.actionElement) || void 0 === FD ? void 0 : FD.querySelector(".DoCraftItem")) && void 0 !== JD ? JD : pD.actionElement;
          this.pointer ? (this.hover.sync(xD, jD, yD, ((DD, JD) => {
            const FD = JD ? HJ() : 0;
            return {
              clientX: DD.x - FD,
              clientY: DD.y - FD
            }
          })(this.pointer, pD.holding), pD.holding), lD.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: DD.isHeld((0, zD.l)("inventoryPrimary"))
          })) : uD && this.focused && this.hover.sync(xD, jD, yD, ((DD, JD) => {
            if (!JD) return {
              clientX: DD.left + DD.width - 10,
              clientY: DD.top + DD.height / 2 - 10
            };
            const FD = HJ();
            return {
              clientX: DD.left + DD.width / 2 - FD,
              clientY: DD.top + DD.height / 2 - FD
            }
          })(uD, pD.holding), pD.holding), this.publishState({
            showing: !0,
            kind: pD.kind,
            holding: pD.holding,
            slotHasItem: pD.slotHasItem,
            pressHints: null !== (kD = null === (sD = pD.press) || void 0 === sD ? void 0 : sD.hints) && void 0 !== kD ? kD : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && YJ(this.focusTarget),
            openButtonCloses: DF(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === pD.kind && !(null === (UD = pD.actionElement) || void 0 === UD || !UD.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(DD) {
          var JD;
          const FD = (0, eD.d)();
          if (!FD) return;
          this.targets.revalidate();
          const kD = this.getTargets().targets;
          this.setFocus(null !== (JD = BJ(FD, kD)) && void 0 !== JD ? JD : DD ? hJ(FD, kD, (DD => {
            let {
              rect: JD
            } = DD;
            const kD = Math.max(JD.left - FD.x, 0, FD.x - (JD.left + JD.width)),
              sD = Math.max(JD.top - FD.y, 0, FD.y - (JD.top + JD.height));
            return Math.hypot(kD, sD) <= Math.min(JD.width, JD.height) / 2
          })) : null, !1), "cursor" === (0, tD.g)().inventoryNavigation && (this.pointer = {
            x: FD.x,
            y: FD.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const DD = this.lastRealPointer;
          if (!DD || "keyboardMouse" !== uD.e.get("activeInputDevice")) return;
          const JD = document.elementFromPoint(DD.x, DD.y);
          JD && (0, vD.q)(null, JD, DD)
        }
        endInteraction(DD) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const JD of this.dpadTimers.values()) JD.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(DD), this.ring.hide(), this.releasePointer(), this.publishState(NJ.e)
        }
        getTargets() {
          const DD = this.targets.get();
          return this.hasCategories = DD.hasCategories, DD
        }
        currentTarget() {
          var DD;
          return this.focused && null !== (DD = this.getTargets().byElement.get(this.focused)) && void 0 !== DD ? DD : null
        }
        readFocusRect() {
          const DD = this.focused;
          if (null === DD || void 0 === DD || !DD.isConnected || !DD.closest(fJ)) return null;
          const JD = DD.getBoundingClientRect();
          return JD.width > 0 && JD.height > 0 ? {
            left: JD.left,
            top: JD.top,
            width: JD.width,
            height: JD.height
          } : null
        }
        ensureFocus() {
          const DD = this.readFocusRect();
          if (DD || this.pointer) return DD;
          const {
            targets: JD,
            byElement: FD
          } = this.getTargets();
          let kD = null,
            sD = !1;
          if (this.lastRect) kD = hJ(dJ(this.lastRect), JD);
          else {
            var UD, xD;
            const DD = ((DD, JD) => {
                const FD = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return FD ? FF(DD.filter((DD => FD.contains(DD.element))), JD) : null
              })(JD, (0, wD.e)()),
              dD = JD.find((DD => null !== DD.idx && DD.idx === this.reopenSlotIdx)),
              uD = document.querySelector(OJ);
            sD = null !== DD || void 0 !== dD, kD = null !== (UD = null !== (xD = null !== DD && void 0 !== DD ? DD : dD) && void 0 !== xD ? xD : uD && FD.get(uD)) && void 0 !== UD ? UD : LJ(JD)
          }
          return this.setFocus(kD, sD), this.lastRect
        }
        setFocus(DD) {
          let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          DD && (this.focused = DD.element, this.focusTarget = DD, this.panelMemory.set(DD.panel, DD.element), JD && DD.scrollContainer && ((DD, JD) => {
            const FD = DD.getBoundingClientRect(),
              kD = KD(JD),
              sD = JD.scrollTop;
            return FD.top < kD.top ? JD.scrollTop -= kD.top - FD.top : FD.bottom > kD.bottom && (JD.scrollTop += FD.bottom - kD.bottom), JD.scrollTop !== sD
          })(DD.element, DD.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, tD.g)().inventoryNavigation) {
              if (this.lastRect) {
                const DD = dJ(this.lastRect);
                this.pointer = {
                  x: DD.x,
                  y: DD.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const DD = this.lastRect ? dJ(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: DD.x,
            y: DD.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, lD.hide()
        }
        hoverAtPointer() {
          var DD;
          const JD = BJ(this.pointer, this.getTargets().targets);
          this.focusTarget = JD, (null === JD || void 0 === JD ? void 0 : JD.element) !== this.focused && (this.focused = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.element) && void 0 !== DD ? DD : null, JD && (this.panelMemory.set(JD.panel, JD.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(DD, JD) {
          const FD = this.focusTarget,
            kD = FD && (0, tD.g)().cursorMagnetism ? dJ(rJ(FD)) : null;
          this.pointer = nD(this.pointer, {
            stick: DD.leftStick,
            moveDeadzone: (0, tD.g)().moveDeadzone,
            dpad: JD,
            dtMs: DD.dtMs,
            cursorSpeedPercent: (0, tD.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: kD
            }
          })
        }
        move(DD) {
          this.targets.revalidate();
          const JD = this.currentTarget();
          JD && this.setFocus(yJ(JD, this.getTargets().targets, DD))
        }
        step(DD) {
          const JD = this.pointer;
          if (JD && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((DD, JD, FD) => {
            var kD;
            const sD = {
              key: "",
              rect: {
                left: DD.x,
                top: DD.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (kD = yJ(sD, JD, FD)) && void 0 !== kD ? kD : hJ(DD, JD)
          })(JD, this.getTargets().targets, DD));
          this.move(DD)
        }
        isNavButton(DD) {
          return !wJ.some((JD => (0, zD.l)(JD) === DD)) && !(DD === (0, zD.l)("inventory") && DF())
        }
        handleNavigation(DD, JD) {
          const FD = (0, tD.g)().inventoryNavigation,
            kD = {
              x: 0,
              y: 0
            };
          let sD = null;
          for (const uD of yD.z) {
            const UD = this.isNavButton(uD) && DD.isHeld(uD);
            UD && (kD.x += QJ[uD].x, kD.y += QJ[uD].y), this.dpadTimers.get(uD).update(UD, JD) && "cursor" !== FD && (sD ??= uD)
          }
          const UD = this.stickGate.update(DD.leftStick, (0, tD.g)().moveDeadzone);
          if (sD && (this.step(sD), this.stickGate.lock()), "slot" !== FD) {
            const JD = ((DD, JD, FD, kD) => "hybrid" !== DD ? "cursor" === DD : !kD && (JD || FD))(FD, null !== this.pointer, UD, null !== sD);
            return JD && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(DD, "cursor" === FD ? kD : {
              x: 0,
              y: 0
            }))
          }
          const xD = (0, yD.k)(DD.leftStick, (0, tD.g)().moveDeadzone),
            dD = this.stickRepeat.update(UD ? (0, yD.db)(xD) : null, JD);
          dD && this.move(dD)
        }
        applyCategoryPlace() {
          const DD = this.placeAfterCategory;
          if (!DD) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const JD = hJ(dJ(DD.rect), this.getTargets().targets, (JD => JD.scrollGroup === DD.scrollGroup));
          this.setFocus(JD, !1)
        }
        applyFocusRequest() {
          const DD = (0, wD.t)();
          DD && (this.targets.invalidate(), this.setFocus((0, wD.d)(this.getTargets().targets, DD)))
        }
        handlePanels(DD) {
          var JD, FD, kD;
          const sD = DD.wasPressed((0, zD.l)("inventoryPanelPrevious")),
            UD = DD.wasPressed((0, zD.l)("inventoryPanelNext"));
          if (!sD && !UD) return;
          const {
            targets: xD
          } = this.getTargets(), dD = (uD = ((DD, JD) => {
            const FD = [];
            for (const sD of DD) sD.visible && !FD.includes(sD.panel) && FD.push(sD.panel);
            const kD = DD => {
              const kD = JD.indexOf(DD);
              return -1 === kD ? JD.length + FD.indexOf(DD) : kD
            };
            return FD.sort(((DD, JD) => kD(DD) - kD(JD)))
          })(xD, cJ), pD = null !== (JD = null === (FD = this.focusTarget) || void 0 === FD ? void 0 : FD.panel) && void 0 !== JD ? JD : null, jD = UD ? 1 : -1, 0 === uD.length ? null : uD[uJ(null === pD ? -1 : uD.indexOf(pD), uD.length, jD)]);
          var uD, pD, jD;
          if (null === dD) return;
          const tD = this.panelMemory.get(dD),
            eD = xD.filter((DD => DD.panel === dD)),
            yD = null !== (kD = eD.find((DD => DD.element === tD && DD.visible))) && void 0 !== kD ? kD : FF(eD, (0, wD.e)());
          this.setFocus(yD)
        }
        handlePaging(DD, JD) {
          const FD = (0, zD.l)("menuPageUp"),
            kD = (0, zD.l)("menuPageDown"),
            sD = this.pageUpTimer.update(DD.isHeld(FD), JD),
            UD = this.pageDownTimer.update(DD.isHeld(kD), JD);
          if (!sD && !UD) return;
          const xD = UD ? 1 : -1;
          if (!DD.wasPressed(UD ? kD : FD) && this.hasCategories) return;
          if ((DD => {
              const JD = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === JD.length) return !1;
              const FD = JD.findIndex((DD => DD.classList.contains("Selected"))),
                kD = JD[uJ(FD, JD.length, DD)];
              return (0, vD.p)(kD, (0, vD.B)(kD)), !0
            })(xD)) {
            var dD, uD;
            this.targets.invalidate();
            const DD = null !== (dD = null === (uD = this.focusTarget) || void 0 === uD ? void 0 : uD.scrollGroup) && void 0 !== dD ? dD : null,
              JD = this.readFocusRect();
            return void(this.placeAfterCategory = null !== DD && JD && !this.pointer ? {
              rect: JD,
              scrollGroup: DD
            } : null)
          }
          const {
            targets: pD
          } = this.getTargets(), jD = this.currentTarget(), tD = jD && YJ(jD) ? jD : pD.find((DD => YJ(DD) && DD.visible));
          if (!tD) return;
          const eD = ((DD, JD, FD, kD) => {
            if (null === DD.scrollGroup) return null;
            const sD = dJ(DD.rect),
              UD = sD.x,
              xD = sD.y + ("Down" === FD ? kD : -kD);
            let dD = null,
              uD = 1 / 0;
            for (const pD of JD) {
              if (pD.scrollGroup !== DD.scrollGroup || pD.key === DD.key) continue;
              const JD = dJ(pD.rect);
              if ("Down" === FD ? JD.y <= sD.y : JD.y >= sD.y) continue;
              const kD = Math.hypot(JD.x - UD, JD.y - xD);
              kD < uD && (dD = pD, uD = kD)
            }
            return dD
          })(tD, pD, xD > 0 ? "Down" : "Up", tD.scrollContainer.clientHeight);
          this.setFocus(null !== eD && void 0 !== eD ? eD : tD)
        }
        handleScroll(DD) {
          var JD, FD, kD, sD, UD, xD;
          if (!this.scroller.isScrolling(DD.rightStick)) return void this.scroller.reset();
          const {
            targets: dD
          } = this.getTargets(), uD = this.pointer, pD = !uD && this.focusTarget && YJ(this.focusTarget) ? this.focusTarget.scrollContainer : null, zD = uD && (null === (JD = dD.find((DD => DD.clip && GJ(DD.clip, uD)))) || void 0 === JD ? void 0 : JD.scrollContainer), jD = null !== (FD = null !== (kD = null !== (sD = this.scroller.current()) && void 0 !== sD ? sD : zD) && void 0 !== kD ? kD : pD) && void 0 !== FD ? FD : null === (UD = dD.find(YJ)) || void 0 === UD ? void 0 : UD.scrollContainer;
          if (!jD || !this.scroller.step(jD, DD.rightStick, DD.dtMs)) return;
          this.targets.scrolled(jD);
          const tD = uD || (null === (xD = this.focusTarget) || void 0 === xD ? void 0 : xD.scrollContainer) !== jD ? null : this.readFocusRect();
          if (!tD) return;
          const eD = KD(jD),
            yD = dJ(tD);
          if (yD.y < eD.top || yD.y > eD.bottom) {
            const DD = this.focusTarget.scrollGroup,
              JD = hJ(yD, this.getTargets().targets, (JD => JD.scrollGroup === DD));
            this.setFocus(JD, !1)
          }
        }
        focusContext(DD) {
          const {
            kind: JD,
            idx: FD
          } = this.focused ? TJ(this.focused) : {
            kind: null,
            idx: null
          }, kD = this.focused ? VJ(this.focused) : null, sD = kD ? (0, PJ.d)(kD) : null;
          return {
            kind: JD,
            idx: FD,
            actionElement: kD,
            press: sD,
            hasPress: null !== sD,
            hasBack: !(null === sD || void 0 === sD || !sD.back),
            holding: DD.isHolding(),
            slotHasItem: null !== FD && DD.hasItemAt(FD)
          }
        }
        handleButtons(DD, JD, FD) {
          var kD, sD;
          if (!this.activePress || DD.isHeld(this.activePress.button) && (kD = this.activePress.target, sD = this.focused, null !== kD.recipe ? bJ(sD).recipe === kD.recipe : sD === kD.element) || this.releasePress(), this.scrollStickClick.update(DD.rightStick, JD), !this.handleHotbarPick(DD, FD)) {
            for (const [kD, sD] of XJ) {
              const UD = (0, zD.l)(sD);
              if (!DD.wasPressed(UD) || "openButton" === kD && !DF()) continue;
              if ("RS" === UD && !this.scrollStickClick.allowsClick(JD)) continue;
              const xD = this.focusContext(FD),
                dD = QD(kD, xD);
              dD && this.runIntent(dD, xD, UD, FD)
            }
            this.handleDrop(DD, JD, FD)
          }
        }
        handleHotbarPick(DD, JD) {
          const FD = this.hotbarPick;
          if (!FD) return !1;
          const kD = DD.wasPressed((0, zD.l)("inventoryPrimary")) || DD.wasPressed((0, zD.l)("inventoryHotbarSwap"));
          if (!kD && !DD.wasPressed((0, zD.l)("inventoryClose")) && !JD.isHolding()) return !(DD.wasPressed((0, zD.l)("inventory")) && DF());
          const sD = this.focusTarget;
          kD && "hotbar" === (null === sD || void 0 === sD ? void 0 : sD.panel) && null !== sD.idx && sD.idx !== FD.idx && (JD.swapWithHotbar(sD.idx, FD.idx), this.afterAction()), this.hotbarPick = null;
          const UD = FD.element.isConnected ? this.getTargets().byElement.get(FD.element) : void 0;
          return UD && this.setFocus(UD), !0
        }
        startHotbarPick(DD) {
          var JD;
          const {
            targets: FD,
            byElement: kD
          } = this.getTargets(), sD = document.querySelector(OJ), UD = null !== (JD = sD && kD.get(sD)) && void 0 !== JD ? JD : FD.find((DD => "hotbar" === DD.panel));
          UD && this.focused && (this.hotbarPick = {
            idx: DD,
            element: this.focused
          }, this.setFocus(UD))
        }
        focusKey() {
          return this.focused ? FJ(this.focused) : null
        }
        handleDrop(DD, JD, FD) {
          const kD = (0, zD.l)("inventoryDrop");
          if (DD.wasPressed(kD)) {
            const DD = (sD = this.focusContext(FD)).holding ? {
              kind: "held"
            } : "slot" === sD.kind && sD.slotHasItem && null !== sD.idx ? {
              kind: "slot",
              idx: sD.idx
            } : null;
            return void(DD && (this.dropFrom(DD, !1, FD), this.dropLatch.press(DD, this.focusKey(), JD, rD.d[(0, tD.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var sD;
          const UD = this.dropLatch.update(DD.isHeld(kD), this.focusKey(), JD);
          UD && ((DD, JD, FD) => "held" === DD.kind ? JD : !JD && FD(DD.idx))(UD, FD.isHolding(), FD.hasItemAt) && (this.dropFrom(UD, !0, FD), this.afterAction())
        }
        dropFrom(DD, JD, FD) {
          "held" === DD.kind ? FD.dropHeld(JD, this.slotPoint()) : FD.dropSlot(DD.idx, JD)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (DD => {
            const JD = dJ(DD);
            return {
              clientX: JD.x,
              clientY: JD.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(DD, JD, FD, kD) {
          const sD = JD.idx,
            UD = JD.actionElement;
          switch (UD && JF.has(DD) && (0, GD.u)(UD), DD) {
            case "slotPrimary":
              kD.primary(sD, this.slotPoint());
              break;
            case "slotSecondary":
              kD.secondary(sD, this.slotPoint());
              break;
            case "slotQuickMove":
              kD.quickMove(sD, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(sD);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(JD.press, "pressPrimary" === DD ? "primary" : "secondary", FD);
              break;
            case "click":
              (0, vD.p)(UD, (0, vD.B)(UD));
              break;
            case "openKeyboard":
              (0, vD.P)(UD) && (0, vD.M)(UD);
              break;
            case "pressBack":
              JD.press.back();
              break;
            case "cancel":
              kD.cancel();
              break;
            case "close":
              return this.releasePress(), void kD.close()
          }
          this.afterAction()
        }
        startPress(DD, JD, FD) {
          this.releasePress(), DD.press(JD) && (this.activePress = {
            handlers: DD,
            button: FD,
            target: bJ(this.focused)
          })
        }
        releasePress() {
          var DD, JD, FD;
          null === (DD = this.activePress) || void 0 === DD || null === (JD = (FD = DD.handlers).release) || void 0 === JD || JD.call(FD), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(DD) {
          ((DD, JD) => {
            var FD, kD, sD, UD, xD, dD;
            return DD.showing === JD.showing && DD.kind === JD.kind && DD.holding === JD.holding && DD.slotHasItem === JD.slotHasItem && (null === (FD = DD.pressHints) || void 0 === FD ? void 0 : FD.primary) === (null === (kD = JD.pressHints) || void 0 === kD ? void 0 : kD.primary) && (null === (sD = DD.pressHints) || void 0 === sD ? void 0 : sD.secondary) === (null === (UD = JD.pressHints) || void 0 === UD ? void 0 : UD.secondary) && (null === (xD = DD.pressHints) || void 0 === xD ? void 0 : xD.back) === (null === (dD = JD.pressHints) || void 0 === dD ? void 0 : dD.back) && DD.hasCategories === JD.hasCategories && DD.hasList === JD.hasList && DD.openButtonCloses === JD.openButtonCloses && DD.steppingSlots === JD.steppingSlots && DD.hotbarPicking === JD.hotbarPicking && DD.quickMoveToHotbar === JD.quickMoveToHotbar && DD.dropStackHold === JD.dropStackHold
          })(DD, this.state) || (this.state = DD, pD.h.zj(NJ.f, DD))
        }
      },
      UF = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var xF = FD(11894),
      dF = FD(414),
      uF = FD(2088),
      pF = FD(1324),
      zF = FD(1334),
      jF = FD(1331),
      tF = FD(2742),
      eF = FD(11899),
      yF = FD(4181),
      hF = FD(11364);
    const rF = "[data-pad-secondary]",
      GF = DD => DD instanceof HTMLElement && (0, WD.q)(DD) && !(0, WD.t)(DD),
      BF = DD => {
        const JD = DD.querySelector(rF);
        if (JD && GF(JD)) return JD;
        for (const sD of null !== (FD = null === (kD = DD.parentElement) || void 0 === kD ? void 0 : kD.children) && void 0 !== FD ? FD : []) {
          var FD, kD;
          if (sD !== DD && sD.matches(rF) && GF(sD)) return sD
        }
        return null
      },
      LF = (DD, JD, FD, kD) => Math.max(0, Math.max(DD, FD) - Math.min(JD, kD)),
      SF = (DD, JD, FD, kD) => Math.max(0, Math.min(JD, kD) - Math.max(DD, FD)),
      fF = (DD, JD, FD) => {
        const kD = (DD.left + DD.right) / 2,
          sD = (DD.top + DD.bottom) / 2,
          UD = (JD.left + JD.right) / 2,
          xD = (JD.top + JD.bottom) / 2;
        if ("Left" === FD || "Right" === FD) {
          const dD = "Right" === FD ? 1 : -1;
          return {
            forwardGap: "Right" === FD ? JD.left - DD.right : DD.left - JD.right,
            centreForward: (UD - kD) * dD,
            sidewaysGap: LF(DD.top, DD.bottom, JD.top, JD.bottom),
            sidewaysOverlap: SF(DD.top, DD.bottom, JD.top, JD.bottom),
            centreSideways: Math.abs(xD - sD),
            startSideways: Math.abs(JD.top - DD.top),
            fromSidewaysSize: DD.bottom - DD.top,
            toSidewaysSize: JD.bottom - JD.top,
            toLength: JD.right - JD.left
          }
        }
        const dD = "Down" === FD ? 1 : -1;
        return {
          forwardGap: "Down" === FD ? JD.top - DD.bottom : DD.top - JD.bottom,
          centreForward: (xD - sD) * dD,
          sidewaysGap: LF(DD.left, DD.right, JD.left, JD.right),
          sidewaysOverlap: SF(DD.left, DD.right, JD.left, JD.right),
          centreSideways: Math.abs(UD - kD),
          startSideways: Math.abs(JD.left - DD.left),
          fromSidewaysSize: DD.right - DD.left,
          toSidewaysSize: JD.right - JD.left,
          toLength: JD.bottom - JD.top
        }
      },
      nF = DD => DD.centreForward > .5 && DD.forwardGap >= -DD.toLength / 2,
      qF = DD => {
        const JD = DD.sidewaysOverlap > 0 ? 0 : 2 * DD.fromSidewaysSize,
          FD = DD.fromSidewaysSize > 1.5 * DD.toSidewaysSize ? DD.startSideways : DD.centreSideways;
        return Math.max(0, DD.forwardGap) + 3 * DD.sidewaysGap + JD + .1 * FD
      },
      IF = (DD, JD) => SF(DD.top, DD.bottom, JD.top, JD.bottom) > 0 || JD.bottom - JD.top > JD.right - JD.left,
      cF = (DD, JD, FD, kD, sD, UD) => {
        const xD = sD ? ZF(DD, JD, FD, sD) : new Set,
          dD = bF(DD, JD, FD, xD);
        return dD < 0 && xD.size > 0 && UD ? CF(DD, JD, FD, UD) : kD && dD >= 0 ? VF(DD, JD, FD, kD, dD, xD) : dD
      },
      CF = (DD, JD, FD, kD) => {
        const sD = new Set,
          UD = bF(DD, JD, "Up", sD) >= 0,
          xD = bF(DD, JD, "Down", sD) >= 0,
          dD = new Set;
        return JD.forEach(((JD, FD) => {
          const sD = JD.top + JD.bottom < DD.top + DD.bottom;
          kD[FD] && !(sD ? UD : xD) || dD.add(FD)
        })), bF(DD, JD, FD, dD)
      },
      ZF = (DD, JD, FD, kD) => {
        const sD = new Set;
        return "Left" !== FD && "Right" !== FD || JD.forEach(((JD, FD) => {
          kD[FD] && SF(DD.top, DD.bottom, JD.top, JD.bottom) <= 0 && sD.add(FD)
        })), sD
      },
      VF = (DD, JD, FD, kD, sD, UD) => {
        const xD = fF(DD, JD[sD], FD).forwardGap;
        let dD = sD,
          uD = kD[sD],
          pD = 1 / 0;
        return JD.forEach(((JD, zD) => {
          const jD = kD[zD];
          if (UD.has(zD) || jD < uD || jD === uD && dD === sD) return;
          const tD = fF(DD, JD, FD);
          if (!nF(tD) || tD.forwardGap < 0 || tD.forwardGap >= xD) return;
          const eD = qF(tD);
          (jD > uD || eD < pD) && (dD = zD, uD = jD, pD = eD)
        })), dD
      },
      bF = (DD, JD, FD, kD) => {
        let sD = -1,
          UD = 1 / 0;
        if (JD.forEach(((JD, xD) => {
            const dD = ((DD, JD, FD) => {
              const kD = fF(DD, JD, FD);
              if (!nF(kD)) return null;
              const sD = Math.max(0, kD.forwardGap);
              return kD.sidewaysOverlap <= 0 && kD.sidewaysGap > 2 * (sD + 1) ? null : qF(kD)
            })(DD, JD, FD);
            null !== dD && dD < UD && !kD.has(xD) && (UD = dD, sD = xD)
          })), sD < 0) return -1;
        const xD = JD[sD],
          dD = fF(DD, xD, FD).forwardGap;
        let uD = dD,
          pD = sD;
        return JD.forEach(((JD, UD) => {
          if (UD === sD || kD.has(UD) || !((DD, JD, FD) => {
              const kD = "Left" === FD || "Right" === FD,
                sD = kD ? SF(DD.top, DD.bottom, JD.top, JD.bottom) : SF(DD.left, DD.right, JD.left, JD.right),
                UD = kD ? Math.min(DD.bottom - DD.top, JD.bottom - JD.top) : Math.min(DD.right - DD.left, JD.right - JD.left);
              return sD > 0 && sD >= UD / 2
            })(JD, xD, FD)) return;
          const zD = fF(DD, JD, FD);
          nF(zD) && zD.forwardGap + zD.toLength <= dD + 1 && zD.forwardGap < uD && (uD = zD.forwardGap, pD = UD)
        })), pD
      },
      TF = (DD, JD) => {
        let FD = -1,
          kD = 1 / 0;
        return JD.forEach(((JD, sD) => {
          const UD = Math.max(JD.left - DD.x, 0, DD.x - JD.right),
            xD = Math.max(JD.top - DD.y, 0, DD.y - JD.bottom),
            dD = Math.hypot(UD, xD);
          dD < kD && (kD = dD, FD = sD)
        })), FD
      },
      iF = (DD, JD) => {
        const FD = Math.min(DD.bottom - DD.top, JD.bottom - JD.top) / 2;
        return Math.abs(DD.top - JD.top) > FD ? DD.top - JD.top : DD.left - JD.left
      },
      mF = DD => {
        let JD = -1;
        for (let FD = 0; FD < DD.length; FD++)(JD < 0 || iF(DD[FD], DD[JD]) < 0) && (JD = FD);
        return JD
      };
    var KF = FD(2211),
      EF = FD(11908),
      YF = FD(11916);
    const MF = DD => {
        if ("death" !== DD || "inGame" !== uD.e.get("gameState") || "off" === (0, tD.g)().quickChat || null === (0, KF.d)()) return !1;
        const JD = (0, zD.l)("chat");
        return JD !== (0, zD.l)("menuConfirm") && JD !== (0, zD.l)("menuBack")
      },
      NF = new EF.e;
    var aF = FD(6427);
    const RF = (DD, JD, FD, kD, sD) => {
      var UD, xD;
      const dD = null !== (UD = null === (xD = gF(JD)) || void 0 === xD ? void 0 : xD.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== UD ? UD : null,
        uD = DD && dD ? new Set(DD.getEnabledCandidates(JD)) : null;
      kD === dF.n.SETTINGS && (0, zF.f)((0, zF.y)(pF.d.stack())) ? pF.d.openPage(kD) : (0, uF.W)(FD, kD, sD), DD && uD && dD && vF(DD, JD, uD, dD.closest("[data-pad-tabs]"))
    };
    var HF = FD(11924),
      oF = FD(11932);
    const gF = DD => {
        let JD = null;
        for (const FD of DD.querySelectorAll("[data-pad-tabs]"))(0, WD.q)(FD) && (!JD || Number(FD.dataset.padTabs) < Number(JD.dataset.padTabs)) && (JD = FD);
        return JD
      },
      vF = (DD, JD, FD, kD) => {
        DD.focusWhenFound((() => {
          const sD = DD.pickInitial(JD);
          if (sD && !FD.has(sD) && (null === kD || void 0 === kD || !kD.contains(sD))) return sD;
          const UD = ((DD, JD) => {
              const FD = JD => DD.getEnabledCandidates(JD).filter((DD => !DD.closest("[data-pad-tabs]")));
              for (const kD of (0, WD.k)(JD)) {
                const DD = FD(kD);
                if (DD.length > 0) return DD
              }
              return FD(JD)
            })(DD, JD).filter((DD => !FD.has(DD))),
            xD = mF(UD.map((DD => DD.getBoundingClientRect())));
          return xD >= 0 ? UD[xD] : null
        }), 3e3)
      },
      PF = (DD, JD, FD, kD) => {
        var sD;
        const UD = ((DD, JD) => {
          if (0 === DD.length) return null;
          const FD = DD.findIndex((DD => "true" === DD.dataset.padSelected));
          return FD < 0 ? JD > 0 ? DD[0] : DD[DD.length - 1] : DD[(FD + JD + DD.length) % DD.length]
        })([...FD.querySelectorAll("[data-pad-tab]")].filter((DD => (0, WD.q)(DD) && !(0, WD.t)(DD))), kD);
        if (!UD) return;
        const xD = null !== (sD = null === DD || void 0 === DD ? void 0 : DD.getFocused()) && void 0 !== sD ? sD : null,
          dD = !(null === xD || void 0 === xD || !xD.isConnected) && FD.contains(xD),
          uD = DD && !dD ? new Set(DD.getEnabledCandidates(JD)) : null;
        (0, vD.c)(UD), DD && (uD ? vF(DD, JD, uD, FD) : DD.setFocus(UD, {
          byUser: !0
        }))
      },
      lF = DD => {
        var JD;
        const FD = KD(null !== (JD = ZD(DD, "x")) && void 0 !== JD ? JD : DD),
          kD = (0, WD.h)(DD).filter((DD => !(0, WD.t)(DD))),
          sD = kD.filter((DD => ED(DD.getBoundingClientRect(), FD)));
        return (sD.length > 0 ? sD : kD).sort(((DD, JD) => iF(DD.getBoundingClientRect(), JD.getBoundingClientRect())))
      },
      OF = (DD, JD, FD) => {
        const kD = [...JD.querySelectorAll("[data-pad-row]")].filter(WD.q),
          sD = DD.getFocused(),
          UD = sD ? kD.findIndex((DD => DD.contains(sD))) : -1;
        let xD = 0,
          dD = FD > 0 ? 0 : kD.length - 1;
        if (UD >= 0 && sD) xD = Math.max(0, lF(kD[UD]).indexOf(sD)), dD = UD + FD;
        else if (sD) {
          const DD = sD.getBoundingClientRect(),
            JD = kD.map((JD => {
              const kD = JD.getBoundingClientRect();
              return FD > 0 ? kD.top >= DD.top : kD.bottom <= DD.bottom
            }));
          dD = FD > 0 ? JD.indexOf(!0) : JD.lastIndexOf(!0)
        }
        for (let uD = dD; uD >= 0 && uD < kD.length; uD += FD) {
          const JD = lF(kD[uD]);
          if (JD.length > 0) return void DD.setFocus(JD[Math.min(xD, JD.length - 1)], {
            byUser: !0
          })
        }
      },
      QF = (DD, JD, FD) => {
        var kD, sD;
        const UD = null !== (kD = null === DD || void 0 === DD ? void 0 : DD.getFocused()) && void 0 !== kD ? kD : null,
          xD = null !== UD && void 0 !== UD && UD.closest("[data-pad-row]") ? "x" : "y",
          dD = null !== (sD = UD ? ZD(UD, xD, JD) : null) && void 0 !== sD ? sD : bD(JD, xD);
        if (!dD) return;
        const uD = UD ? (0, vD.B)(UD) : null;
        if (mD(dD, xD, FD * ("y" === xD ? dD.clientHeight : dD.clientWidth) * .85), !DD || !uD) return;
        const pD = KD(dD),
          zD = DD.getEnabledCandidates(JD).filter((DD => dD.contains(DD) && ED(DD.getBoundingClientRect(), pD))),
          jD = TF(uD, zD.map((DD => DD.getBoundingClientRect())));
        jD >= 0 && DD.setFocus(zD[jD], {
          scroll: !1,
          byUser: !0
        })
      };
    let XF = null;
    const wF = (DD, JD) => {
        var FD, kD;
        const sD = JD.querySelector("[data-pad-friends-column]"),
          UD = DD.getFocused();
        if (!sD || !UD || !sD.contains(UD)) return !1;
        const xD = DD.getEnabledCandidates(JD).filter((DD => !sD.contains(DD))),
          dD = TF((0, vD.B)(UD), xD.map((DD => DD.getBoundingClientRect()))),
          uD = null === (FD = XF) || void 0 === FD ? void 0 : FD.deref();
        return DD.setFocus(null !== uD && void 0 !== uD && uD.isConnected ? uD : null !== (kD = xD[dD]) && void 0 !== kD ? kD : null, {
          byUser: !0
        }), !0
      },
      WF = DD => {
        const JD = (0, zD.l)(DD);
        return (0, yD.F)(JD) || hF.u.some((DD => (0, zD.l)(DD) === JD)) ? null : JD
      },
      AF = (DD, JD) => {
        const FD = WF(JD);
        return null !== FD && DD.wasPressed(FD)
      },
      Dk = () => ((0, xF.d)(), (0, oF.e)("padMenuShortcut")),
      Jk = () => "inGame" === uD.e.get("gameState") && (0, eF.e)({
        lobbyLeaderboardInfo: tF.e.get("lobbyLeaderboardInfo"),
        lobbyManage: tF.e.get("lobbyManage")
      }),
      Fk = DD => null !== DD.closest(".Dropdown-root") || null !== DD.querySelector(".Dropdown-root.is-open"),
      kk = DD => null !== (0, HF.d)() && "popup" !== DD.layer.kind && !gF(DD.root) && !Fk(DD.root),
      sk = (0, hD.c)(yD.V),
      Uk = (0, hD.c)(yD.V),
      xk = (DD, JD, FD) => {
        if (((DD, JD) => {
            const FD = (0, zD.l)("chat");
            return MF(JD) && DD.isHeld(FD) ? "hold" === NF.update(DD.wasPressed(FD), DD.isHeld(FD), performance.now(), rD.d[(0, tD.g)().tapHoldTime].wheelMs) && (jD.e.consumeButton(FD), pD.h.zj(YF.m), !0) : (NF.release(), !1)
          })(JD, FD.layer.kind)) return !0;
        const kD = FD.root;
        for (const [xD, dD] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (JD.wasPressed((0, zD.l)(xD))) {
            const JD = Fk(kD) ? null : gF(kD);
            if (JD) PF(DD, kD, JD, dD);
            else if (kk(FD)) {
              var sD;
              const JD = DD ? new Set(DD.getEnabledCandidates(kD)) : null;
              null !== (sD = (0, HF.d)()) && void 0 !== sD && sD(dD) && DD && JD && vF(DD, kD, JD, null)
            } else DD && OF(DD, kD, dD);
            return !0
          } for (const [xD, dD, uD] of [
            ["menuPageUp", -1, sk],
            ["menuPageDown", 1, Uk]
          ]) {
          const FD = (0, zD.l)(xD);
          if (JD.wasPressed(FD) && uD.reset(), uD.update(JD.isHeld(FD), performance.now())) return QF(DD, kD, dD), !0
        }
        const UD = "popup" === FD.layer.kind;
        if (AF(JD, "pause")) return UD || (0, uF.x)() && "menu" !== FD.layer.kind || (jF.b ? (0, aF.h)(Dk()) : ((DD, JD, FD) => {
          RF(DD, JD, FD, (0, uF.x)() ? dF.n.SETTINGS : (0, aF.c)(), !0)
        })(DD, kD, Dk())), !0;
        if (AF(JD, "leaderboard")) {
          if ("home" === FD.layer.kind)(DD => {
            const JD = [...DD.querySelectorAll("[data-pad-notifications]")].find(WD.q);
            JD && (0, vD.c)(JD)
          })(kD);
          else if (UD || jF.b) {
            if (!UD) {
              const JD = Jk(),
                FD = JD ? (0, yF.q)() : null,
                sD = DD && JD && null === FD && (0, zF.n)(pF.d.stack()) ? new Set(DD.getEnabledCandidates(kD)) : null;
              (0, uF._)(Dk(), JD, FD), DD && sD && vF(DD, kD, sD, null)
            }
          } else((DD, JD, FD) => {
            RF(DD, JD, FD, dF.n.LOBBY_LEADERBOARD, "inGame" === uD.e.get("gameState"))
          })(DD, kD, Dk());
          return !0
        }
        return !1
      },
      dk = (DD, JD, FD) => {
        if (xk(DD, JD, FD)) return !0;
        const kD = "home" === FD.layer.kind;
        if (JD.wasPressed((0, zD.l)("menuSecondary"))) {
          const JD = DD.getFocused(),
            sD = JD ? BF(JD) : null;
          if (sD) return (0, vD.c)(sD), !0;
          if (kD) {
            const JD = FD.root.querySelector("[data-pad-search] input");
            return JD && (0, WD.s)(JD, FD.root) ? (DD.setFocus(JD, {
              byUser: !0
            }), (0, vD.c)(JD)) : uD.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!kD || !AF(JD, "inventory")) && (((DD, JD) => {
          var FD, kD;
          const sD = JD.querySelector("[data-pad-friends-column]");
          if (!sD || !(0, WD.q)(sD)) return void(0, uF.W)((0, oF.e)("padMenuShortcut"), dF.n.SOCIAL);
          if (wF(DD, JD)) return;
          const UD = null !== (FD = null === (kD = sD.querySelector("[data-pad-friends-start]")) || void 0 === kD ? void 0 : kD.getBoundingClientRect().top) && void 0 !== FD ? FD : -1 / 0,
            xD = DD.getEnabledCandidates(sD),
            dD = xD.filter((DD => DD.getBoundingClientRect().top >= UD)),
            uD = dD.length > 0 ? dD : xD,
            pD = mF(uD.map((DD => DD.getBoundingClientRect())));
          DD.setFocus(pD >= 0 ? uD[pD] : null, {
            byUser: !0
          })
        })(DD, FD.root), !0)
      },
      uk = DD => {
        var JD, FD, kD;
        const sD = (0, vD.E)(DD);
        if (null !== sD) return sD;
        const UD = (null !== (JD = null !== (FD = null !== (kD = DD.getAttribute("aria-label")) && void 0 !== kD ? kD : DD.getAttribute("title")) && void 0 !== FD ? FD : DD.textContent) && void 0 !== JD ? JD : "").replace(/\s+/g, " ").trim();
        return UD ? `${DD.tagName}:${UD.slice(0,100)}` : null
      };
    class pk {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(DD) {
        const JD = this.history.indexOf(DD);
        if (JD >= 0) {
          for (const DD of this.history.splice(JD + 1)) this.remembered.delete(DD);
          return !0
        }
        return this.remembered.delete(DD), this.history.push(DD), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(DD) {
        this.remembered.delete(DD);
        const JD = this.history.indexOf(DD);
        JD >= 0 && this.history.splice(JD, 1)
      }
      remember(DD, JD, FD, kD) {
        const sD = uk(JD),
          UD = (0, vD.E)(JD),
          xD = null !== UD && ((DD, JD) => {
            let FD = 0;
            for (const kD of DD.querySelectorAll("[data-pad-key], [href]"))
              if ((kD.getAttribute("data-pad-key") === JD || kD.getAttribute("href") === JD) && (FD++, FD > 1)) return !0;
            return !1
          })(FD, UD) ? Math.max(0, this.twins(kD(), UD).indexOf(JD)) : 0;
        this.remembered.set(DD, {
          element: new WeakRef(JD),
          identity: sD,
          ordinal: xD
        })
      }
      has(DD) {
        return this.remembered.has(DD)
      }
      recall(DD, JD) {
        var FD, kD;
        const sD = this.remembered.get(DD);
        if (!sD) return null;
        const UD = sD.element.deref();
        if (UD && JD.includes(UD)) return UD;
        if (null === sD.identity) return null;
        const xD = this.twins(JD, sD.identity);
        return null !== (FD = null !== (kD = xD[sD.ordinal]) && void 0 !== kD ? kD : xD[0]) && void 0 !== FD ? FD : null
      }
      twins(DD, JD) {
        return DD.filter((DD => uk(DD) === JD))
      }
    }
    var zk = FD(11939);
    const jk = () => {
        var DD, JD;
        return null !== (DD = null === (JD = (0, zk.h)()) || void 0 === JD ? void 0 : JD.root) && void 0 !== DD ? DD : null
      },
      tk = DD => DD ? {
        ...DD,
        root: jk()
      } : null;
    let ek = null,
      yk = null,
      hk = (0, tD.g)().menuNavigation,
      rk = null;
    const Gk = new fD;
    let Bk = null;
    pD.h.subscribe(tD.e, (() => {
      const DD = (0, tD.g)().menuNavigation;
      DD !== hk && (hk = DD, ek = null, yk = null)
    }));
    const Lk = () => {
        var DD;
        return null !== (DD = ek) && void 0 !== DD ? DD : (0, tD.g)().menuNavigation
      },
      Sk = DD => {
        if (Ik()) {
          if (rk = tk(DD), "hybrid" === Lk()) return Gk.lock(), void(yk = yk ? null : jk());
          ek = "focus" === Lk() ? "cursor" : "focus"
        }
      },
      fk = () => {
        const DD = rk;
        return rk = null, DD
      };
    let nk = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const qk = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const FD = nk.root === DD,
          kD = FD ? nk.firstSeenMs : JD,
          sD = nk.has || JD - kD > 1e3;
        return (!FD || !sD || JD - nk.atMs > 250) && (nk = {
          root: DD,
          firstSeenMs: kD,
          atMs: JD,
          has: (0, WD.n)(DD)
        }), nk.has
      },
      Ik = () => {
        const DD = jk();
        return null !== DD && qk(DD)
      },
      ck = () => {
        const DD = (0, zk.h)();
        return yk && (null === DD || void 0 === DD ? void 0 : DD.root) !== yk && (yk = null), (DD => {
          let {
            mode: JD,
            hasLayer: FD,
            hasCandidates: kD,
            hybridCursorEngaged: sD
          } = DD;
          return FD ? "cursor" !== JD && kD() ? "hybrid" === JD && sD ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Lk(),
          hasLayer: null !== DD,
          hasCandidates: () => null !== DD && qk(DD.root),
          hybridCursorEngaged: null !== yk
        })
      },
      Ck = () => "hybrid" === Lk() && Ik(),
      Zk = "pad-focused";
    var Vk = FD(6750),
      bk = FD(9542);
    const Tk = "[data-pad-destructive]",
      ik = `${Tk}, [data-pad-back]`,
      mk = DD => ({
        rect: DD.getBoundingClientRect(),
        destructive: DD.matches(Tk),
        closes: null !== DD.closest("[data-pad-close-button]"),
        unavailable: DD.matches("[data-pad-unavailable]")
      }),
      Kk = DD => {
        let {
          destructive: JD,
          closes: FD,
          unavailable: kD
        } = DD;
        return JD ? FD ? 2 : 3 : kD ? 1 : 0
      },
      Ek = DD => {
        let JD = -1;
        for (let FD = 0; FD < DD.length; FD++) {
          if (JD < 0) {
            JD = FD;
            continue
          }
          const kD = DD[FD],
            sD = DD[JD];
          Kk(kD) === Kk(sD) ? iF(kD.rect, sD.rect) < 0 && (JD = FD) : Kk(kD) < Kk(sD) && (JD = FD)
        }
        return JD
      },
      Yk = "[data-pad-tabs]",
      Mk = "[data-pad-tab]",
      Nk = (DD, JD) => {
        const FD = DD.querySelector(`${Mk}[data-pad-selected='true']`);
        return FD && JD.includes(FD) ? FD : null
      },
      ak = (DD, JD) => {
        let FD = JD;
        for (let kD = JD.parentElement; kD && !kD.contains(DD); kD = kD.parentElement) FD = kD;
        return FD
      };
    class Rk {
      constructor() {
        this.contentReturn = null
      }
      redirect(DD, JD, FD, kD) {
        var sD, UD;
        const xD = DD.closest(Yk),
          dD = JD.closest(Yk);
        var uD;
        if (dD && dD !== xD) return xD || (this.contentReturn = new WeakRef(DD)), null !== (uD = Nk(dD, FD)) && void 0 !== uD ? uD : JD;
        if (!xD || dD) return JD;
        const pD = ak(DD, JD),
          zD = null === (sD = this.contentReturn) || void 0 === sD ? void 0 : sD.deref();
        return zD && pD.contains(zD) && FD.includes(zD) ? zD : null !== (UD = this.pickRegionStart(pD, ZD(JD, "y", kD), FD)) && void 0 !== UD ? UD : JD
      }
      findTabContent(DD, JD, FD) {
        const kD = DD.closest(Yk);
        if (!kD || !DD.matches(Mk) || kD.contains(JD)) return null;
        const sD = JD.closest(Yk);
        if (sD && Number(sD.dataset.padTabs) <= Number(kD.dataset.padTabs)) return null;
        const UD = ak(DD, JD);
        return FD.some((DD => UD.contains(DD) && !DD.closest(ik))) || !JD.closest(ik) ? UD : null
      }
      pickContentStart(DD, JD, FD) {
        return this.contentReturn = null, this.pickRegionStart(DD, ZD(DD, "y", FD), JD)
      }
      pickReplacedContentStart(DD, JD, FD, kD) {
        if (!JD.contains(DD)) return null;
        const sD = ak(JD, DD),
          UD = FD.filter((DD => JD.contains(DD) && !sD.contains(DD) && !DD.closest(ik)));
        return 0 === UD.length ? null : (this.contentReturn = null, this.pickRegionStart(JD, ZD(UD[0], "y", kD), UD))
      }
      backToStrip(DD, JD, FD) {
        if (DD.closest(Yk)) return null;
        const kD = gF(FD);
        for (const sD of FD.querySelectorAll(Yk)) {
          if (Number(sD.dataset.padTabs) <= 1 || sD === kD) continue;
          const UD = Nk(sD, JD),
            xD = UD ? ak(DD, sD).parentElement : null;
          if (UD && xD && xD !== FD && FD.contains(xD)) return this.contentReturn = new WeakRef(DD), UD
        }
        return null
      }
      pickRegionStart(DD, JD, FD) {
        const kD = KD(JD),
          sD = DD => {
            const JD = FD.filter((JD => DD.contains(JD) && !JD.closest(Yk) && ED(JD.getBoundingClientRect(), kD))),
              sD = Ek(JD.map(mk));
            return sD >= 0 ? JD[sD] : null
          };
        for (const UD of (0, WD.k)(DD)) {
          const DD = sD(UD);
          if (DD) return DD
        }
        for (const UD of DD.querySelectorAll(Yk)) {
          const DD = Nk(UD, FD);
          if (DD) return DD
        }
        return sD(DD)
      }
    }
    const Hk = "[data-pad-default-focus], .Dropdown-option.is-selected",
      gk = ".Dropdown-root.is-open > .Dropdown-menu",
      vk = "[data-pad-no-step-in]",
      Pk = "[data-pad-tabs]",
      lk = "[data-pad-press-area]",
      Ok = DD => {
        let JD = DD;
        for (let FD = 0; JD && FD <= 4; FD++, JD = JD.parentElement) {
          const FD = JD.querySelector(".CircleInfo");
          if (FD) return JD === DD || JD.querySelectorAll(WD.d).length <= 1 ? FD : null;
          if (JD !== DD && JD.querySelectorAll(WD.d).length > 1) return null
        }
        return null
      },
      Qk = (DD, JD, FD) => {
        (0, vD.q)(DD, JD, FD);
        const kD = null !== DD && void 0 !== DD && DD.isConnected ? Ok(DD) : null,
          sD = Ok(JD);
        kD !== sD && (0, vD.q)(kD, sD, sD ? (0, vD.B)(sD) : FD, {
          leaveBelow: DD,
          enterBelow: JD
        })
      },
      Xk = DD => DD.getBoundingClientRect(),
      wk = (DD, JD, FD) => {
        const kD = new Set(FD);
        for (let sD = DD; sD; sD = sD === JD ? null : sD.parentElement)
          if (kD.has(sD)) return sD;
        return null
      },
      Wk = (DD, JD) => !DD.root || DD.root === JD || JD.matches(gk) && DD.root.contains(JD);
    const Ak = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new pk, this.tabStripNav = new Rk, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, hD.c)(yD.t), this.dpadRepeats = new Map(yD.z.map((DD => [DD, (0, hD.c)(yD.B)]))), this.stickRepeat = new yD.b((0, hD.c)(yD.$)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const DD = jD.e.register({
            name: "focus",
            isActive: () => (0, eD.i)() && "focus" === ck(),
            onFrame: DD => {
              this.onFrame(DD)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: DD => (0, jD.f)(DD) || DD === (0, zD.l)("menuConfirm") && (0, vD.J)((0, eD.d)())
          }),
          JD = (0, zk.i)((DD => {
            const JD = (0, zk.o)(DD);
            null === DD.memoryKey && this.memory.forget(JD), JD === this.layerKey && (this.layerKey = null)
          }));
        let FD = -1 / 0;
        const kD = xD.f.onFrame((DD => {
            (0, eD.i)() || DD.timestampMs - FD < 100 || (FD = DD.timestampMs, (0, zk.h)())
          })),
          sD = DD => {
            DD.isTrusted && DD.target instanceof Element && xD.f.getActivePad() && this.noteChosenStop(DD.target)
          };
        return document.addEventListener("click", sD, !0), () => {
          DD(), JD(), kD(), document.removeEventListener("click", sD, !0), this.deactivate()
        }
      }
      noteChosenStop(DD) {
        var JD, FD;
        const kD = (0, zk.h)();
        if (!kD || !kD.root.contains(DD)) return;
        const sD = null !== (JD = null === (FD = DD.closest(".Dropdown-root")) || void 0 === FD ? void 0 : FD.querySelector(".Dropdown-control")) && void 0 !== JD ? JD : DD,
          UD = wk(sD, kD.root, this.getEnabledCandidates(kD.root));
        if (!UD) return;
        const xD = (0, zk.o)(kD.layer);
        xD === this.layerKey && kD.root === this.layerRoot || this.beginLayer(kD, xD), this.wasActive ? this.setFocus(UD, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = UD, this.lastFocusedCentre = (0, vD.B)(UD), this.rememberFocus(UD), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
      deactivate() {
        var DD;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const DD of this.dpadRepeats.values()) DD.reset();
          this.stickRepeat.reset(), null !== (DD = this.focused) && void 0 !== DD && DD.isConnected && Qk(this.focused, null, (0, vD.B)(this.focused)), this.notify()
        }
      }
      setFocus(DD) {
        var JD;
        let {
          scroll: FD = !0,
          byUser: kD = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (kD && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), DD === this.focused) return;
        const sD = null !== (JD = this.focused) && void 0 !== JD && JD.isConnected ? this.focused : null;
        if (this.focused = DD, DD) {
          FD && (DD.classList.add(Zk), DD.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), kD && ((DD, JD) => {
            const FD = JD.closest("[data-pad-friends-column]");
            FD && DD && !FD.contains(DD) && (XF = new WeakRef(DD))
          })(sD, DD);
          const JD = (0, vD.B)(DD);
          this.lastFocusedCentre = JD, this.movedInLayer && this.rememberFocus(DD), Qk(sD, DD, JD), "false" === DD.getAttribute("aria-pressed") && DD.closest("[data-pad-select-on-focus]") && (0, vD.c)(DD)
        } else sD && Qk(sD, null, (0, vD.B)(sD));
        this.notify()
      }
      rememberFocus(DD) {
        const JD = this.layerRoot;
        this.layerKey && JD && this.memory.remember(this.layerKey, DD, JD, (() => this.getEnabledCandidates(JD)))
      }
      noteCursorActivation(DD) {
        const JD = (0, zk.h)();
        if (!JD || !JD.root.contains(DD)) return;
        const FD = this.getEnabledCandidates(JD.root),
          kD = new Set(FD);
        let sD = DD;
        for (; sD && !kD.has(sD);) sD = sD === JD.root ? null : sD.parentElement;
        if (!(sD instanceof HTMLElement)) return;
        const UD = (0, zk.o)(JD.layer);
        this.memory.enter(UD), this.memory.remember(UD, sD, JD.root, (() => FD))
      }
      notePageEnteredByCursor(DD) {
        return this.memory.enter(DD)
      }
      recallStop(DD, JD) {
        return this.findRemembered(DD, JD)
      }
      focusWhenFound(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: DD,
          untilMs: performance.now() + JD,
          holdWhile: FD
        }
      }
      getEnabledCandidates(DD) {
        return (0, WD.h)(DD).filter((DD => !(0, WD.t)(DD)))
      }
      onFrame(DD) {
        var JD;
        const FD = (0, zk.h)();
        if (!FD) return;
        const kD = null !== (JD = this.findOpenDropdown(FD)) && void 0 !== JD ? JD : FD,
          sD = performance.now(),
          UD = (0, zk.o)(kD.layer);
        if (UD !== this.layerKey || kD.root !== this.layerRoot) {
          const JD = this.focused;
          if (null !== this.layerKey && kD.root === this.layerRoot && JD && (0, WD.s)(JD, kD.root)) this.continueLayer(UD, JD), this.wasActive || this.resume(kD.root, sD);
          else {
            const JD = !this.wasActive && !DD.wokeDevice,
              xD = "death" === this.layerKind || JD,
              dD = this.enterLayer(kD, UD);
            "popup" !== kD.layer.kind || kD !== FD || dD ? "menu" === kD.layer.kind && xD && "inGame" === uD.e.get("gameState") && !(0, xF.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = sD + Vk.e) : (this.pressGuardExtends = JD, this.pressGuardUntilMs = sD + (JD ? Vk.e : xD ? 500 : 250))
          }
        } else this.wasActive || this.resume(kD.root, sD);
        if (this.layerKind = kD.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), DD.wokeDevice && this.focusPointedStop(kD.root), this.validateFocus(kD, sD), sD < this.pressGuardUntilMs && this.pressGuardExtends && (DD.wasPressed((0, zD.l)("menuConfirm")) || DD.wasPressed((0, zD.l)("menuBack"))) && (this.pressGuardUntilMs = sD + Vk.e), sD >= this.pressGuardUntilMs && this.handleButtons(DD, kD)) return;
        const xD = "hybrid" === Lk();
        if (xD && (DD => {
            const JD = jk();
            return JD !== Bk && (Bk = JD, Gk.lock()), Gk.update(DD, (0, tD.g)().moveDeadzone)
          })(DD.leftStick)) return dD = this.getHandoff(), rk = tk(dD), yk = jk(), void jD.e.handOffHeldInput();
        var dD;
        this.handleDirections(DD, kD, sD, !xD), this.handleScroll(DD, kD)
      }
      findOpenDropdown(DD) {
        const JD = DD.root.querySelector(gk);
        if (!JD || !(0, WD.q)(JD)) return null;
        let FD = this.dropdownLayers.get(JD);
        return FD || (this.dropdownLayerCounter++, FD = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: DD.layer.kind,
          getRoot: () => JD,
          close: () => {
            (0, vD.l)(JD)
          },
          memoryKey: null
        }, this.dropdownLayers.set(JD, FD)), {
          layer: FD,
          root: JD,
          order: DD.order
        }
      }
      focusPointedStop(DD) {
        const JD = (0, eD.d)(),
          FD = JD ? document.elementFromPoint(JD.x, JD.y) : null;
        if (!FD || !DD.contains(FD)) return;
        const kD = wk(FD, DD, this.getEnabledCandidates(DD));
        kD && this.setFocus(kD, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(DD, JD) {
        const FD = this.beginLayer(DD, JD),
          kD = fk();
        return kD && Wk(kD, DD.root) ? (this.takeOver(DD.root, kD, this.enteredLayerAtMs), FD) : (this.restoreLayerFocus(DD.root, FD), FD)
      }
      beginLayer(DD, JD) {
        return this.layerKey = JD, this.layerRoot = DD.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(JD)
      }
      restoreLayerFocus(DD, JD) {
        const FD = JD && this.layerKey ? this.findRemembered(DD, this.layerKey) : null;
        this.restoredFromMemory = null !== FD, this.setFocus(null !== FD && void 0 !== FD ? FD : this.pickInitial(DD, {
          waitForContent: !0
        }))
      }
      continueLayer(DD, JD) {
        this.layerKey = DD;
        const FD = this.memory.enter(DD);
        this.restoreOnFocusLoss = FD, this.movedInLayer && !FD && this.rememberFocus(JD)
      }
      resume(DD, JD) {
        var FD;
        const kD = fk();
        kD && Wk(kD, DD) ? this.takeOver(DD, kD, JD) : null !== (FD = this.focused) && void 0 !== FD && FD.isConnected && Qk(null, this.focused, (0, vD.B)(this.focused))
      }
      pickPreferred(DD) {
        var JD;
        return null !== (JD = this.layerKey ? this.findRemembered(DD, this.layerKey) : null) && void 0 !== JD ? JD : this.pickInitial(DD, {
          waitForContent: !0
        })
      }
      findRemembered(DD, JD) {
        return this.memory.has(JD) ? this.memory.recall(JD, this.getEnabledCandidates(DD)) : null
      }
      getHandoff() {
        var DD, JD, FD;
        const kD = null !== (DD = this.focused) && void 0 !== DD && DD.isConnected ? this.focused : null,
          sD = null !== (JD = this.layerRoot) && void 0 !== JD && JD.isConnected ? this.layerRoot : null;
        return {
          point: kD ? (0, vD.B)(kD) : null !== (FD = this.lastFocusedCentre) && void 0 !== FD ? FD : this.getLayerStartPoint(sD),
          element: kD,
          direction: null
        }
      }
      getLayerStartPoint(DD) {
        if (!DD) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const JD = this.pickInitial(DD, {
          includeDisabled: !0
        });
        return (0, vD.B)(null !== JD && void 0 !== JD ? JD : DD)
      }
      takeOver(DD, JD, FD) {
        const {
          element: kD,
          direction: sD,
          point: UD
        } = JD, xD = kD instanceof HTMLElement && (0, WD.s)(kD, DD) ? kD : null;
        if (!sD) {
          const JD = this.focused;
          return xD ? this.setFocus(xD, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(DD, UD), void(this.focused && this.focused === JD && this.focused.isConnected && Qk(null, this.focused, (0, vD.B)(this.focused)))
        }
        if (this.dpadRepeats.get(sD).update(!0, FD), xD) return this.setFocus(xD, {
          scroll: !1,
          byUser: !0
        }), void this.move(DD, sD, FD, !0);
        const dD = this.getEnabledCandidates(DD),
          uD = dD.map(Xk),
          pD = cF(new DOMRect(UD.x, UD.y, 0, 0), uD, sD),
          zD = pD >= 0 ? pD : TF(UD, uD);
        this.setFocus(zD >= 0 ? dD[zD] : this.pickInitial(DD), {
          byUser: !0
        })
      }
      focusNearest(DD, JD) {
        const FD = this.getEnabledCandidates(DD),
          kD = TF(JD, FD.map(Xk));
        this.setFocus(kD >= 0 ? FD[kD] : this.pickInitial(DD), {
          byUser: !0
        })
      }
      pickDefault(DD) {
        let {
          includeDisabled: JD = !1,
          exclude: FD = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const kD = [...DD.querySelectorAll(Hk)].filter((kD => (null === FD || void 0 === FD || !FD.has(kD)) && (JD ? (0, WD.x)(kD, DD) : (0, WD.s)(kD, DD)))),
          sD = Ek(kD.map(mk));
        return sD >= 0 ? kD[sD] : null
      }
      pickNewAreaStart(DD, JD) {
        const FD = [...DD.querySelectorAll(lk)].filter(WD.q);
        for (const kD of [...(0, WD.k)(DD), ...FD]) {
          if (JD.has(kD)) continue;
          const DD = this.getEnabledCandidates(kD),
            FD = Ek(DD.map(mk));
          if (FD >= 0) return DD[FD]
        }
        return null
      }
      pickInitial(DD) {
        let {
          includeDisabled: JD = !1,
          waitForContent: FD = !1,
          enteredAtMs: kD = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sD = this.pickDefault(DD, {
          includeDisabled: JD
        });
        if (sD) return sD;
        const UD = DD => JD ? (0, WD.h)(DD) : this.getEnabledCandidates(DD);
        let xD = [];
        for (const tD of (0, WD.k)(DD))
          if (xD = UD(tD), xD.length > 0) break;
        if (0 === xD.length) {
          if (FD && performance.now() - kD < 1e4 && (0, WD.o)(DD)) return null;
          xD = UD(DD)
        }
        const dD = xD.map(Xk),
          uD = KD(null),
          pD = xD.filter(((DD, JD) => ED(dD[JD], uD))),
          zD = pD.length > 0 ? pD : xD,
          jD = Ek(zD.map(mk));
        return jD >= 0 ? zD[jD] : null
      }
      validateFocus(DD, JD) {
        if (this.pendingFocus) {
          var FD, kD;
          const sD = this.pendingFocus.find();
          if (sD && (0, WD.s)(sD, DD.root)) return this.pendingFocus = null, void this.setFocus(sD, {
            byUser: !0
          });
          JD > this.pendingFocus.untilMs && (null === (FD = (kD = this.pendingFocus).holdWhile) || void 0 === FD || !FD.call(kD)) && (this.pendingFocus = null)
        }
        const sD = this.focused,
          UD = !!sD && (0, WD.s)(sD, DD.root);
        if (!(!UD && sD && sD === this.lastActivated && JD - this.lastActivatedAtMs < 5e3 && DD.root.contains(sD) && (0, WD.q)(sD) && (0, WD.t)(sD))) {
          if (!UD && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = JD, void this.restoreLayerFocus(DD.root, !0);
          if ((!UD || !this.movedInLayer && !this.scrolledInLayer) && !(JD - this.lastRefocusCheckMs < (UD ? 200 : 50)))
            if (this.lastRefocusCheckMs = JD, UD) {
              const FD = JD - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(DD.root) : null,
                kD = null !== FD && void 0 !== FD ? FD : this.restoredFromMemory ? null : this.pickDefault(DD.root);
              kD && kD !== sD && this.setFocus(kD)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const JD = this.pendingFocus;
                return this.focusNearest(DD.root, this.lastFocusedCentre), void(this.pendingFocus = JD)
              }
              this.setFocus(this.pickPreferred(DD.root))
            }
        }
      }
      handleButtons(DD, JD) {
        if (DD.wasPressed((0, zD.l)("menuToggleCursor"))) return Sk(this.getHandoff()), !0;
        if (DD.wasPressed((0, zD.l)("menuBack"))) {
          const DD = (0, vD.l)(JD.root);
          return DD ? this.setFocus(DD, {
            byUser: !0
          }) : wF(this, JD.root) || ((0, vD.e)(JD.root) ? this.returnToOpener(JD.root) : this.backToStrip(JD.root) || (0, zk.e)()), !0
        }
        const FD = (0, zD.l)("menuConfirm");
        var kD, sD;
        DD.wasPressed(FD) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (kD = null === (sD = this.focused) || void 0 === sD ? void 0 : sD.getAttribute("data-pad-repeat")) && void 0 !== kD ? kD : null, this.confirmRepeated = DD.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (DD.wasReleased(FD)) {
          const DD = this.confirmPressedOn;
          if (this.confirmPressedOn = null, DD && !this.confirmRepeated && DD === this.focused && DD.isConnected && !(0, WD.t)(DD)) {
            const FD = DD.matches("[data-pad-tab]") ? DD.closest(Pk) : null;
            FD ? this.enterTab(DD, FD, JD.root, performance.now()) : this.activate(DD)
          }
          return !0
        }
        return this.repeatConfirm(DD, FD), dk(this, DD, JD)
      }
      repeatConfirm(DD, JD) {
        const FD = this.confirmPressedOn;
        FD && null !== this.confirmRepeatKey && DD.isHeld(JD) && (FD === this.focused && FD.isConnected && !(0, WD.t)(FD) && FD.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? FD.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(FD)) : this.confirmRepeatKey = null)
      }
      backToStrip(DD) {
        const JD = this.focused;
        if (!(0, tD.g)().menuBackToCategories) return !1;
        const FD = null !== JD && void 0 !== JD && JD.isConnected ? this.tabStripNav.backToStrip(JD, this.getEnabledCandidates(DD), DD) : null;
        return FD && this.setFocus(FD, {
          byUser: !0
        }), null !== FD
      }
      returnToOpener(DD) {
        const JD = this.lastActivatedKey;
        JD && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var FD;
          return null !== (FD = this.getEnabledCandidates(DD).find((DD => (0, vD.E)(DD) === JD))) && void 0 !== FD ? FD : null
        })))
      }
      activate(DD) {
        var JD;
        if ((0, bk.e)(DD) || (0, vD.I)(DD)) return;
        this.lastActivatedKey = null !== (JD = (0, vD.E)(DD)) && void 0 !== JD ? JD : this.lastActivatedKey, this.lastActivated = DD, this.lastActivatedAtMs = performance.now(), this.rememberFocus(DD);
        const FD = this.layerRoot;
        if (FD) {
          const JD = new Set(FD.querySelectorAll(Hk)),
            kD = new Set(FD.querySelectorAll(`[data-pad-initial-area], ${lk}`)),
            sD = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var sD;
            return (0, WD.s)(DD, FD) ? null : null !== (sD = this.pickDefault(FD, {
              exclude: JD
            })) && void 0 !== sD ? sD : this.pickNewAreaStart(FD, kD)
          }), 5e3, (() => DD.isConnected && (0, WD.t)(DD) && performance.now() - sD < 6e4))
        }(0, vD.c)(DD), (0, vD.h)(DD)
      }
      handleDirections(DD, JD, FD, kD) {
        const sD = MF(JD.layer.kind) ? (0, zD.l)("chat") : null;
        for (const dD of yD.z) {
          this.dpadRepeats.get(dD).update(DD.isHeld(dD), FD) && (dD !== sD || DD.wasPressed(dD)) && this.move(JD.root, dD, FD, !0)
        }
        const UD = kD ? (0, yD.k)(DD.leftStick, (0, tD.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          xD = this.stickRepeat.update((0, yD.db)(UD), FD);
        if (xD && this.move(JD.root, xD, FD, !0), this.retryMove && FD >= this.retryMove.atMs) {
          const {
            direction: DD
          } = this.retryMove;
          this.retryMove = null, this.move(JD.root, DD, FD, !1)
        }
      }
      move(DD, JD, FD, kD) {
        var sD;
        let UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (sD = this.tabOpenWait) || void 0 === sD ? void 0 : sD.wait) && JD === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const xD = this.focused;
        if (!xD || !xD.isConnected) {
          const JD = this.pickInitial(DD);
          return void(JD && this.setFocus(JD, {
            byUser: !0
          }))
        }
        const dD = "Left" === JD || "Right" === JD,
          uD = dD ? (0, bk.e)(xD) : null;
        if (uD) return void uD.adjust("Left" === JD ? -1 : 1);
        const pD = DD => null !== DD.closest("[data-pad-friends-column]"),
          zD = pD(xD),
          jD = Xk(xD),
          tD = dD || xD.closest(Pk) ? null : (DD => {
            const JD = new Map;
            return FD => {
              const kD = FD.closest(Pk);
              if (!kD) return !1;
              let sD = JD.get(kD);
              if (void 0 === sD) {
                const FD = Xk(kD);
                sD = IF(DD, FD) && (FD.right <= DD.left || FD.left >= DD.right), JD.set(kD, sD)
              }
              return sD
            }
          })(jD),
          eD = null !== xD.closest(vk),
          yD = this.getEnabledCandidates(DD).filter((DD => DD !== xD && (dD || pD(DD) === zD) && !(null !== tD && void 0 !== tD && tD(DD)) && (eD || !DD.closest(vk)))),
          hD = yD.map(Xk),
          rD = ZD(xD, "y", DD),
          GD = KD(rD);
        if (!UD && !ED(jD, GD)) {
          const DD = yD.filter(((DD, JD) => ED(hD[JD], GD)));
          if (DD.length > 0) {
            const JD = {
              x: GD.left + GD.width / 2,
              y: GD.top + GD.height / 2
            };
            return void this.setFocus(DD[TF(JD, DD.map(Xk))], {
              byUser: !0
            })
          }
        }
        const BD = dD ? ((DD, JD, FD) => {
            const kD = Xk(DD),
              sD = DD.closest(Pk),
              UD = sD ? Xk(sD) : null;
            return JD.map(((JD, xD) => {
              const dD = FD[xD];
              if (dD.bottom > kD.top && dD.top < kD.bottom) return !0;
              const uD = JD.closest(Pk);
              if (sD && UD) return uD !== sD && (null !== uD || dD.bottom <= UD.top || dD.top >= UD.bottom);
              if (uD) return !IF(kD, Xk(uD));
              let pD = DD;
              for (let FD = DD.parentElement; FD && !FD.contains(JD); FD = FD.parentElement) pD = FD;
              const zD = Xk(pD);
              return dD.right > zD.left && dD.left < zD.right
            }))
          })(xD, yD, hD) : void 0,
          LD = dD && !xD.closest(Pk) ? (DD => DD.map((DD => !DD.closest(ik))))(yD) : void 0,
          SD = ((DD, JD) => {
            const FD = [];
            for (let sD = DD; sD; sD = sD.parentElement) FD.push(sD);
            const kD = new Map;
            return FD.forEach(((DD, JD) => {
              kD.set(DD, FD.length - 1 - JD)
            })), JD.map((DD => {
              for (let JD = DD; JD; JD = JD.parentElement) {
                const DD = kD.get(JD);
                if (void 0 !== DD) return DD
              }
              return -1
            }))
          })(xD, yD),
          fD = dD ? "x" : "y",
          nD = ZD(xD, fD, DD);
        let qD = cF(jD, hD, JD, SD, BD, LD);
        if (qD >= 0 && nD && !nD.contains(yD[qD])) {
          const DD = yD.flatMap(((DD, JD) => nD.contains(DD) ? [JD] : [])),
            FD = JD => JD && DD.map((DD => JD[DD])),
            kD = cF(jD, DD.map((DD => hD[DD])), JD, DD.map((DD => SD[DD])), FD(BD), FD(LD));
          qD = kD >= 0 ? DD[kD] : qD
        }
        if (qD >= 0) return void this.moveTo(xD, yD[qD], yD, DD, JD, UD);
        if (!kD) return;
        const ID = "Right" === JD || "Down" === JD ? 1 : -1;
        if (nD && iD(nD, fD, ID)) {
          const DD = "y" === fD ? nD.clientHeight : nD.clientWidth;
          mD(nD, fD, ID * DD * .5), this.retryMove = {
            direction: JD,
            atMs: FD + 80
          }
        }
      }
      moveTo(DD, JD, FD, kD, sD, UD) {
        const xD = this.tabStripNav.findTabContent(DD, JD, FD);
        xD && "true" !== DD.dataset.padSelected ? this.openTab(DD, xD, kD, sD) : UD && !xD || this.setFocus(this.tabStripNav.redirect(DD, JD, FD, kD), {
          byUser: !0
        })
      }
      openTab(DD, JD, FD, kD) {
        const sD = JD.parentElement;
        (0, vD.c)(DD), this.focusWhenFound((() => "true" !== DD.dataset.padSelected ? null : JD.isConnected ? this.tabStripNav.pickContentStart(JD, this.getEnabledCandidates(FD), FD) : sD ? this.tabStripNav.pickReplacedContentStart(DD, sD, this.getEnabledCandidates(FD), FD) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: kD
        }
      }
      enterTab(DD, JD, FD, kD) {
        this.move(FD, (DD => {
          const JD = [...DD.querySelectorAll(Mk)].filter((JD => JD.closest(Yk) === DD));
          if (JD.length >= 2) {
            const DD = JD[0].getBoundingClientRect(),
              FD = JD[1].getBoundingClientRect();
            return Math.abs(FD.top - DD.top) > Math.abs(FD.left - DD.left) ? "Right" : "Down"
          }
          const FD = DD.getBoundingClientRect();
          return FD.height > FD.width ? "Right" : "Down"
        })(JD), kD, !1, !0), this.focused !== DD || this.pendingFocus || this.activate(DD)
      }
      handleScroll(DD, JD) {
        const FD = (0, yD.k)(DD.rightStick, .2);
        if (0 === FD.x && 0 === FD.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const kD = DD.dtMs / 1e3;
        for (const UD of ["x", "y"]) {
          var sD;
          const DD = FD[UD];
          if (0 === DD) continue;
          const xD = null !== (sD = ZD(this.focused, UD, JD.root)) && void 0 !== sD ? sD : bD(JD.root, UD);
          if (!xD) continue;
          const dD = Math.sign(DD) * DD * DD * 1500 * kD + this.scrollRemainder[UD],
            uD = Math.trunc(dD);
          this.scrollRemainder[UD] = dD - uD, 0 !== uD && (mD(xD, UD, uD), this.scrolledInLayer = !0)
        }
      }
    };
    var Ds = FD(11394);
    var Fs = FD(11944),
      ks = FD(11952);
    const ss = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Us = {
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
          ...ss,
          minIntervalMs: 1e3
        },
        preview: {
          ...ss,
          minIntervalMs: 0
        }
      };
    const xs = new class {
        constructor(DD) {
          this.deps = DD, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = DD => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", DD))
          }
        }
        play(DD, JD) {
          const FD = Us[DD];
          if (!this.deps.isVibrationOn() || FD.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const kD = this.lastPlayedMs[DD];
          if (void 0 !== kD && JD - kD < FD.minIntervalMs) return !1;
          const sD = this.deps.getActuator();
          if (!sD) return !1;
          this.lastPlayedMs[DD] = JD;
          const {
            duration: UD,
            strongMagnitude: xD,
            weakMagnitude: dD
          } = FD;
          try {
            sD.playEffect("dual-rumble", {
              duration: UD,
              strongMagnitude: xD,
              weakMagnitude: dD
            }).catch(this.logFailure)
          } catch (uD) {
            this.logFailure(uD)
          }
          return !0
        }
      }({
        getActuator: () => (DD => {
          const JD = null === DD || void 0 === DD ? void 0 : DD.vibrationActuator;
          return "function" === typeof(null === JD || void 0 === JD ? void 0 : JD.playEffect) ? JD : null
        })(xD.f.getActiveGamepad()),
        isVibrationOn: () => (0, tD.g)().vibration,
        isPadInUse: eD.i
      }),
      ds = DD => {
        xs.play(DD, performance.now())
      };
    var us = FD(11400),
      ps = FD(5698),
      zs = FD(770),
      ts = FD(27),
      es = FD(1186);
    class ys {
      constructor(DD) {
        this.deps = DD
      }
      check() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const JD = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!JD) return "skipped";
        const FD = DD ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === FD || this.deps.readReportedVisitId() === FD ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(FD), this.deps.Bj(JD, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const hs = "controllerUsageReportedVisit";
    var rs = FD(1748),
      Gs = FD(2481),
      Bs = FD(1855),
      Ls = FD(1495);
    const Ss = DD => ({
        translationKey: `controller:${DD}`
      }),
      fs = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Ss("padButtonView"),
        Menu: Ss("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Ss("padButtonDpadUp"),
        Down: Ss("padButtonDpadDown"),
        Left: Ss("padButtonDpadLeft"),
        Right: Ss("padButtonDpadRight"),
        Home: Ss("padButtonHome"),
        LeftStick: Ss("padButtonLeftStick"),
        RightStick: Ss("padButtonRightStick")
      },
      ns = {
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
          View: Ss("padButtonCreate"),
          Menu: Ss("padButtonOptions")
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
      qs = (DD, JD) => {
        var FD;
        const kD = null !== (FD = ns[DD][JD]) && void 0 !== FD ? FD : fs[JD];
        return "string" === typeof kD ? kD : (0, sD.B)(Ls.g.get().getCurrentLanguageCode(), kD.translationKey)
      },
      Is = DD => {
        let {
          glyph: JD,
          family: FD,
          className: kD
        } = DD;
        const sD = (0, eD.A)(),
          UD = null !== FD && void 0 !== FD ? FD : sD,
          xD = (0, us.f)(UD, JD);
        return (0, aD.jsx)("span", {
          className: ND()("ControllerGlyph", kD),
          role: "img",
          "aria-label": qs(UD, JD),
          style: {
            "--pad-glyph-mask": `url(${xD})`,
            "--pad-glyph-aspect": (0, us.e)(UD, JD)
          }
        })
      };
    var cs = FD(2677);
    const Cs = DD => {
      let {
        action: JD
      } = DD;
      const {
        t: FD
      } = (0, sD.I)();
      switch (JD.kind) {
        case "reload":
          return (0, aD.jsx)("span", {
            children: FD("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, aD.jsx)(cs.d, {
            text: JD.description ? [{
              icon: JD.icon
            }, ` ${JD.description}`] : [{
              icon: JD.icon
            }]
          });
        case "touchButton":
          return (0, aD.jsx)(cs.d, {
            text: JD.label
          })
      }
    };
    var Zs = FD(11955);
    const Vs = DD => {
      let {
        hold: JD
      } = DD;
      return (0, aD.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${JD.holdMs}ms`
        },
        children: (0, aD.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, JD.id)
    };
    var bs = FD(11971),
      Ts = FD(11980),
      is = FD(11984),
      ms = FD(11969);
    const Ks = () => {
        const {
          gameState: DD
        } = (0, uD.p)(["gameState"]), JD = (0, eD.w)(), [kD, sD] = (0, YD.useState)(!1), [UD, xD] = (0, YD.useState)(!1);
        return (0, YD.useEffect)((() => {
          "inGame" === DD && sD(!0)
        }), [DD]), (0, YD.useEffect)((() => {
          if (!kD) return;
          let DD = null,
            JD = !1;
          return Promise.all([FD.e(100), FD.e(122), FD.e(343), FD.e(344), FD.e(121), FD.e(313), FD.e(165)]).then((() => FD(43820))).then((DD => DD.startWasmPadGameplay)).then((FD => {
            JD || (DD = FD())
          })).catch((DD => {
            console.error("Pad gameplay failed to load", DD), JD || xD(!0)
          })), () => {
            var FD;
            JD = !0, null === (FD = DD) || void 0 === FD || FD()
          }
        }), [kD]), (0, YD.useEffect)((() => {
          UD && JD && (xD(!1), rs.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((DD => {
            !0 === DD && (0, Gs.reloadBloxd)()
          })))
        }), [UD, JD]), (0, aD.jsxs)(aD.Fragment, {
          children: [(0, aD.jsx)(Es, {}), (0, aD.jsx)(Ys, {}), (0, aD.jsx)(Ms, {})]
        })
      },
      Es = () => {
        const {
          t: DD
        } = (0, sD.I)(), JD = (0, eD.w)(), {
          gameState: FD,
          isUiHidden: kD
        } = (0, uD.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: UD
        } = (0, tD.o)(), xD = (0, Zs.g)(), dD = (0, Zs.h)(), [pD, jD] = (0, YD.useState)(is.e);
        return (0, Bs.f)(ms.s, jD), !JD || UD || kD || "inGame" !== FD || !xD && !pD ? null : (0, aD.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [xD && (0, aD.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, aD.jsx)(Is, {
              glyph: (0, zD.l)("actionButton")
            }), (0, aD.jsx)(Cs, {
              action: xD
            }), dD && (0, aD.jsx)("span", {
              className: "PadActionHintMore",
              children: DD("controller:gameplayActionWheelHint")
            })]
          }), pD && (0, aD.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, aD.jsx)(Is, {
              glyph: (0, zD.l)("pickBlock")
            }), (0, aD.jsx)("span", {
              children: DD("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Ys = () => {
        const {
          t: DD
        } = (0, sD.I)(), JD = (0, eD.w)(), {
          gameState: FD,
          isUiHidden: kD
        } = (0, uD.p)(["gameState", "isUiHidden"]), [UD, xD] = (0, YD.useState)(bs.e);
        return (0, Bs.f)(ms.p, xD), JD && !kD && "inGame" === FD && UD ? (0, aD.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, aD.jsx)("span", {
            children: DD("controller:gameplayDropStack")
          }), (0, aD.jsx)(Vs, {
            hold: UD
          })]
        }) : null
      },
      Ms = () => {
        const {
          t: DD
        } = (0, sD.I)(), JD = (0, eD.w)(), {
          gameState: FD,
          isUiHidden: kD
        } = (0, uD.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: UD
        } = (0, tD.o)(), [xD, dD] = (0, YD.useState)(Ts.c);
        return (0, Bs.f)(ms.l, dD), JD && !kD && "inGame" === FD && xD ? (0, aD.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!UD && (0, aD.jsx)(Is, {
            glyph: (0, zD.l)("attack")
          }), (0, aD.jsx)("span", {
            children: DD("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Ns = FD(11990),
      as = FD(4150),
      Rs = FD(11377);
    const Hs = DD => DD && !(0, Ns.e)(tF.e.get("shopInfo")),
      os = () => {
        const DD = "inGame" === (0, uD.p)(["gameState"]).gameState;
        return (0, as.j)("shopInfo", (() => {
          (0, Rs.k)(Hs(DD))
        })), (0, YD.useEffect)((() => {
          (0, Rs.k)(Hs(DD))
        }), [DD]), null
      },
      gs = () => {
        const {
          t: DD
        } = (0, sD.I)(), {
          hideButtonHints: JD
        } = (0, tD.o)();
        (0, eD.A)();
        const FD = (0, NJ.k)();
        return (0, YD.useEffect)((() => (() => {
          const DD = jD.e.register({
              name: "inventory",
              isActive: sF.isActive,
              onFrame: sF.onFrame,
              onDeactivate: sF.onDeactivate,
              wakePressActs: sF.wakePressActs
            }),
            JD = DD => {
              sF.noteRealPointer(DD), sF.shouldBlockRealPointer(DD) && DD.stopPropagation()
            };
          for (const xD of UF) window.addEventListener(xD, JD, !0);
          const FD = (0, wD.k)((() => {
              "inventory" !== jD.e.getActiveConsumerName() && sF.forgetSurface()
            })),
            kD = DD => {
              const JD = DD.target;
              (0, eD.i)() && (0, OD.h)(JD) && JD.closest(fJ) && (0, wD.g)() && (0, wD.s)(JD)
            };
          document.addEventListener("focusout", kD, !0);
          const {
            invalidate: sD,
            onScroll: UD
          } = sF.targets;
          return document.addEventListener("scroll", UD, !0), window.addEventListener("resize", sD), () => {
            DD(), FD();
            for (const DD of UF) window.removeEventListener(DD, JD, !0);
            document.removeEventListener("scroll", UD, !0), document.removeEventListener("focusout", kD, !0), window.removeEventListener("resize", sD), sF.targets.disconnect()
          }
        })()), []), (0, aD.jsxs)(aD.Fragment, {
          children: [(0, aD.jsx)(gD, {
            placer: sF.ring,
            className: "InventorySlotCursorRing"
          }), FD.showing && !JD && (0, aD.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: XD(FD).map((JD => {
              let {
                actions: kD,
                labelKey: sD
              } = JD;
              return (0, aD.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [kD.map((DD => (0, aD.jsx)(Is, {
                  glyph: (0, zD.l)(DD)
                }, DD))), (0, aD.jsx)("span", {
                  children: DD(`controller:${sD}`)
                }), "inventoryDrop" === sD && FD.dropStackHold && (0, aD.jsx)(Vs, {
                  hold: FD.dropStackHold
                })]
              }, sD)
            }))
          })]
        })
      },
      vs = [{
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
      Ps = DD => Array.from(DD).map((DD => ({
        type: "char",
        char: DD,
        width: 1
      }))),
      ls = function(DD) {
        return {
          type: "command",
          command: DD,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Os = [ls("page", 2), ls("otherPage"), ls("caretLeft"), ls("space", 3), ls("caretRight"), ls("close", 1.5), ls("submit", 1.5)],
      Qs = [ls("page", 2), ls("otherPage"), ls("caretLeft"), ls("space", 2), ls("caretRight"), ls("newline"), ls("close", 1.5), ls("submit", 1.5)],
      Xs = [
        [...Ps("1234567890"), ls("backspace")], Ps("qwertyuiop/"), Ps("asdfghjkl'?"), [ls("shift", 2), ...Ps("zxcvbnm,.")]
      ],
      ws = [
        [...Ps("1234567890"), ls("backspace")], Ps("!@#$%^&*()/"), Ps('-_=+[]{};:"'), Ps("~`|\\<>'\u20ac\xa3,.")
      ],
      Ws = {
        letters: Xs,
        accents: [
          [...Ps("1234567890"), ls("backspace")], Ps("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Ps("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [ls("shift", 2), ...Ps("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: ws
      },
      As = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      DU = (DD, JD) => "letters" === DD ? JD ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === DD ? "symbols" : "accents"
      },
      JU = function(DD, JD) {
        const FD = ((DD, JD) => [...Ws[DD], JD ? Qs : Os])(DD, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === JD) return FD;
        const kD = Math.min(2, FU(FD[0]) / JD);
        return [Array.from({
          length: JD
        }, ((DD, JD) => ({
          type: "phrase",
          phraseIndex: JD,
          width: kD
        }))), ...FD]
      },
      FU = DD => DD.reduce(((DD, JD) => DD + JD.width), 0),
      kU = DD => Math.max(...DD.map(FU)),
      sU = (DD, JD) => {
        const FD = DD[JD.row];
        let kD = (kU(DD) - FU(FD)) / 2;
        for (let sD = 0; sD < JD.col; sD++) kD += FD[sD].width;
        return kD + FD[JD.col].width / 2
      },
      UU = (DD, JD, FD) => {
        let kD = 0,
          sD = 1 / 0;
        for (let UD = 0; UD < DD[JD].length; UD++) {
          const xD = Math.abs(sU(DD, {
            row: JD,
            col: UD
          }) - FD);
          xD < sD - 1e-9 && (kD = UD, sD = xD)
        }
        return kD
      },
      xU = (DD, JD) => {
        const FD = Math.max(0, Math.min(DD.length - 1, JD.row));
        return {
          row: FD,
          col: Math.max(0, Math.min(DD[FD].length - 1, JD.col))
        }
      },
      dU = (DD, JD, FD) => "once" === DD && JD - FD <= 400 ? "caps" : "off" === DD ? "once" : "off",
      uU = (DD, JD) => "once" === DD && (DD => DD.toLowerCase() !== DD.toUpperCase())(JD) ? "off" : DD,
      pU = (DD, JD, FD) => {
        if ("symbols" === JD || "off" === FD) return DD;
        const kD = DD.toUpperCase();
        return 1 === kD.length ? kD : DD
      };
    var zU = FD(11833),
      jU = FD(11999);
    const tU = {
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
      eU = ["wp", "nameTag"],
      yU = DD => {
        const JD = DD.target instanceof HTMLTextAreaElement && !eU.includes(DD.kind);
        return JU(DD.page, "chat" === DD.kind ? jU.g.length : 0, JD)
      },
      hU = DD => {
        const JD = DD.getBoundingClientRect(),
          FD = window.innerHeight,
          kD = JD.top + JD.height / 2 < FD / 2 ? "bottom" : "top",
          sD = "bottom" === kD ? FD - JD.bottom - 6 : JD.top - 6;
        return {
          placement: kD,
          maxHeightPx: Math.min(.46 * FD, Math.max(.3 * FD, sD))
        }
      },
      rU = DD => {
        (0, KF.g)(DD) ? (0, KF.d)().close(): (Ak.noteChosenStop(DD), DD.blur())
      };
    class GU {
      constructor(DD) {
        this.host = DD, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(DD, JD) {
        this.phraseTexts = DD, this.phrasesFill = JD
      }
      pressKey(DD) {
        const JD = this.host.getState(),
          FD = yU(JD),
          kD = FD[DD.row][DD.col];
        this.host.setState({
          ...JD,
          focus: DD,
          preferredX: sU(FD, DD)
        }), "char" === kD.type ? this.typeChar(kD.char) : "command" === kD.type ? this.runCommand(kD.command) : this.sendPhrase(kD.phraseIndex)
      }
      runCommand(DD) {
        const JD = this.host.getState();
        switch (DD) {
          case "backspace":
            (0, OD.e)(JD.target);
            break;
          case "space":
            (0, OD.f)(JD.target, " ");
            break;
          case "newline":
            (0, OD.f)(JD.target, "\n");
            break;
          case "caretLeft":
            (0, OD.j)(JD.target, -1);
            break;
          case "caretRight":
            (0, OD.j)(JD.target, 1);
            break;
          case "shift": {
            const DD = performance.now();
            this.host.setState({
              ...JD,
              shift: dU(JD.shift, DD, this.lastShiftPressMs)
            }), this.lastShiftPressMs = DD;
            break
          }
          case "page":
          case "otherPage": {
            const FD = DU(JD.page, JD.accentsFirst)[DD];
            this.host.setState({
              ...JD,
              page: FD,
              focus: xU(yU({
                ...JD,
                page: FD
              }), JD.focus)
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
            (0, KF.g)(JD.target) && (0, KF.d)().selectNextChannel()
        }
      }
      submit() {
        var DD, JD;
        const {
          target: FD
        } = this.host.getState();
        this.host.hide(), (0, KF.g)(FD) ? (0, KF.d)().submit() : (Ak.noteChosenStop(FD), null === (DD = (JD = (0, KF.e)(FD)).submit) || void 0 === DD || DD.call(JD), document.activeElement === FD && FD.blur())
      }
      close() {
        const {
          target: DD
        } = this.host.getState();
        this.host.hide(), rU(DD)
      }
      typeChar(DD) {
        const {
          target: JD,
          page: FD,
          shift: kD
        } = this.host.getState();
        (0, OD.f)(JD, pU(DD, FD, kD)), this.host.setState({
          ...this.host.getState(),
          shift: uU(kD, DD)
        })
      }
      sendPhrase(DD) {
        if (this.phrasesFill) {
          const {
            target: JD
          } = this.host.getState(), FD = this.phraseTexts[DD];
          FD && (JD.setSelectionRange(0, JD.value.length), (0, OD.f)(JD, FD))
        } else jU.k.claim(performance.now()) && (this.host.hide(), (0, KF.d)().sendLine(this.phraseTexts[DD]))
      }
    }
    var BU = FD(11854);
    const LU = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      SU = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class fU {
      constructor(DD, JD) {
        this.host = DD, this.editor = JD, this.lastDirection = null, this.navRepeat = new yD.b((0, hD.c)(LU)), this.commandRepeats = new Map(vs.filter((DD => {
          let {
            repeats: JD
          } = DD;
          return JD
        })).map((DD => {
          let {
            command: JD
          } = DD;
          return [JD, (0, hD.c)(SU)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const DD of this.commandRepeats.values()) DD.reset()
      }
      onVisibleFrame(DD) {
        const JD = performance.now();
        for (const {
            command: sD,
            action: UD
          }
          of vs) {
          const FD = (0, zD.l)(UD),
            kD = this.commandRepeats.get(sD);
          if ((kD ? kD.update(DD.isHeld(FD), JD) : DD.wasPressed(FD)) && (this.editor.runCommand(sD), !this.host.getState().visible)) return
        }
        if (DD.wasPressed((0, zD.l)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const FD = this.readNavDirection(DD);
        this.lastDirection = FD;
        const kD = this.navRepeat.update(FD, JD);
        kD && this.navigate(kD)
      }
      onHiddenFrame(DD, JD) {
        var FD;
        if (DD.wasPressed((0, zD.l)("keyboardClose"))) return void rU(JD);
        const kD = (0, zD.l)("keyboardType");
        if (DD.wasPressed(kD)) return jD.e.consumeButton(kD), void this.host.open(JD);
        const sD = this.readNavDirection(DD),
          UD = null !== sD && sD !== this.lastDirection;
        if (this.lastDirection = sD, !UD || (0, KF.g)(JD)) return;
        const xD = (null === (FD = (0, zk.h)()) || void 0 === FD ? void 0 : FD.root.contains(JD)) || null !== JD.closest(".EntireInventoryWrapper");
        rU(JD), xD && jD.e.handOffHeldInput()
      }
      navigate(DD) {
        const JD = this.host.getState();
        if ("Up" === DD && 0 === JD.focus.row && "chat" === JD.kind) return (0, KF.d)().stepHistory(), void this.host.setState({
          ...JD
        });
        const FD = ((DD, JD, FD, kD) => {
          if ("Left" === FD || "Right" === FD) {
            const kD = DD[JD.row].length,
              sD = (JD.col + ("Right" === FD ? 1 : -1) + kD) % kD,
              UD = {
                row: JD.row,
                col: sD
              };
            return {
              pos: UD,
              preferredX: sU(DD, UD)
            }
          }
          const sD = (JD.row + ("Down" === FD ? 1 : -1) + DD.length) % DD.length;
          return {
            pos: {
              row: sD,
              col: UU(DD, sD, kD)
            },
            preferredX: kD
          }
        })(yU(JD), JD.focus, DD, JD.preferredX);
        this.host.setState({
          ...JD,
          focus: FD.pos,
          preferredX: FD.preferredX
        })
      }
      readNavDirection(DD) {
        for (const JD of yD.z)
          if (DD.isHeld(JD)) return JD;
        return (0, yD.db)((0, yD.k)(DD.leftStick, (0, tD.g)().moveDeadzone))
      }
    }
    const nU = ["Up", "Down", "Left", "Right"],
      qU = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const IU = new class {
      constructor() {
        this.state = tU, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new GU(this), this.padInput = new fU(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(DD) {
        const JD = DD.visible !== this.state.visible;
        this.state = DD;
        for (const FD of this.listeners) FD();
        JD && pD.h.zj(BU.d, DD.visible)
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      install() {
        const DD = jD.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, OD.h)(document.activeElement),
            onFrame: DD => {
              this.onFrame(DD)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: DD => nU.includes(DD) || !this.state.visible && DD === (0, zD.l)("keyboardType")
          }),
          JD = DD => {
            const JD = DD.target;
            (0, OD.h)(JD) && (JD === this.pendingChatInput || (0, eD.i)() ? this.open(JD) : this.state.visible && JD !== this.state.target && (this.ownedField = null, this.hide()))
          },
          FD = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          kD = DD => {
            DD.isTrusted && this.state.visible && (DD => !DD.repeat && !qU.has(DD.key) && !(0, zU.e)(DD.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(DD.key))(DD) && this.hide()
          },
          sD = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...hU(this.state.target)
            })
          };
        document.addEventListener("focusin", JD, !0), document.addEventListener("focusout", FD, !0), window.addEventListener("keydown", kD, !0), window.addEventListener("resize", sD);
        const UD = pD.h.subscribe(ms.c, (() => {
            this.openChat()
          })),
          xD = pD.h.subscribe(BU.g, (DD => {
            this.openForField(DD)
          }));
        return () => {
          DD(), document.removeEventListener("focusin", JD, !0), document.removeEventListener("focusout", FD, !0), window.removeEventListener("keydown", kD, !0), window.removeEventListener("resize", sD), pD.h.unsubscribe(UD), pD.h.unsubscribe(xD), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const DD = (0, KF.d)();
        DD ? document.activeElement !== DD.input ? (this.clearPendingChat(), this.pendingChatInput = DD.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), DD.open()) : this.open(DD.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(DD) {
        (0, OD.h)(DD) ? (document.activeElement !== DD && DD.focus(), document.activeElement === DD && this.open(DD)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", DD)
      }
      open(DD) {
        var JD;
        if (this.clearPendingChat(), this.ownedField = DD, this.state.visible && this.state.target === DD) return;
        this.restoreInputMode(), (0, OD.m)(DD), this.savedInputMode = DD.getAttribute("inputmode"), DD.setAttribute("inputmode", "none");
        const FD = {
          ...tU,
          visible: !0,
          target: DD,
          kind: (0, KF.g)(DD) ? "chat" : null !== (JD = (0, KF.e)(DD).kind) && void 0 !== JD ? JD : null,
          accentsFirst: (kD = Ls.g.get().getCurrentLanguageCode(), As.has(kD)),
          ...hU(DD)
        };
        var kD;
        const sD = yU(FD),
          UD = ((DD, JD) => {
            for (let FD = 0; FD < DD.length; FD++) {
              const kD = DD[FD].findIndex((DD => "char" === DD.type && DD.char === JD));
              if (-1 !== kD) return {
                row: FD,
                col: kD
              }
            }
            return null
          })(sD, "q");
        this.padInput.reset(), this.setState({
          ...FD,
          focus: UD,
          preferredX: sU(sD, UD)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(tU))
      }
      onFrame(DD) {
        if (this.releaseLostField()) return;
        const JD = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(DD) : (0, OD.h)(JD) && this.padInput.onHiddenFrame(DD, JD)
      }
      releaseLostField() {
        const DD = this.ownedField;
        return !(null === DD || DD.isConnected && document.activeElement === DD) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: DD
        } = this.state;
        DD && (null === this.savedInputMode ? DD.removeAttribute("inputmode") : DD.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var cU = FD(12006),
      CU = FD(5427),
      ZU = FD(1530);
    const VU = new Map(vs.map((DD => {
        let {
          command: JD,
          action: FD
        } = DD;
        return [JD, FD]
      }))),
      bU = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      TU = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        wp: "controller:keyboardTargetBookTitle"
      },
      iU = DD => {
        const JD = (() => {
          const [, DD] = (0, YD.useReducer)((DD => DD + 1), 0);
          return DD
        })();
        (0, YD.useEffect)((() => {
          if (!DD) return;
          const FD = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const sD of FD) DD.addEventListener(sD, JD);
          document.addEventListener("selectionchange", JD);
          const kD = new MutationObserver(JD);
          return kD.observe(DD, {
            attributeFilter: ["placeholder"]
          }), () => {
            kD.disconnect();
            for (const kD of FD) DD.removeEventListener(kD, JD);
            document.removeEventListener("selectionchange", JD)
          }
        }), [DD, JD])
      },
      mU = DD => {
        DD.preventDefault()
      },
      KU = DD => {
        "mouse" !== DD.pointerType && DD.preventDefault()
      },
      EU = () => {
        var DD;
        const {
          t: JD
        } = (0, sD.I)(), FD = (() => {
          const [DD, JD] = (0, YD.useState)(IU.getState());
          return (0, YD.useEffect)((() => IU.subscribe((() => {
            JD(IU.getState())
          }))), []), DD
        })(), kD = (0, eD.w)(), UD = (0, YD.useRef)(null);
        (0, tD.o)(), (0, eD.A)(), (0, YD.useEffect)((() => {
          const DD = IU.install(),
            JD = null;
          return () => {
            DD(), null === JD || void 0 === JD || JD()
          }
        }), []);
        const xD = (0, cU.s)(),
          dD = FD.visible && "chat" === FD.kind ? FD.target : null;
        iU(dD);
        const uD = null !== (DD = null === dD || void 0 === dD ? void 0 : dD.value) && void 0 !== DD ? DD : "",
          pD = (0, jU.c)(uD, uD.startsWith("/") ? (0, CU.i)() : [], jU.g.length),
          jD = uD.startsWith("/"),
          yD = jD ? jU.g.map(((DD, JD) => {
            var FD;
            return null !== (FD = pD[JD]) && void 0 !== FD ? FD : ""
          })) : xD;
        if ((0, YD.useEffect)((() => {
            IU.editor.setPhraseRow(yD, jD)
          })), (0, YD.useEffect)((() => {
            const DD = UD.current;
            if (DD) return DD.addEventListener("touchstart", mU, {
              passive: !1
            }), () => {
              DD.removeEventListener("touchstart", mU)
            }
          }), [FD.visible]), !FD.visible) return null;
        const hD = yU(FD),
          rD = kU(hD),
          GD = DD => "char" === DD.type ? pU(DD.char, FD.page, FD.shift) : "phrase" === DD.type ? yD[DD.phraseIndex] : (DD => {
            switch (DD) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === FD.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return bU[DU(FD.page, FD.accentsFirst)[DD]];
              case "space":
                return JD("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return JD("chat" === FD.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(DD.command),
          BD = DD => {
            IU.editor.pressKey(DD)
          };
        return (0, aD.jsxs)(ZU.e, {
          level: 3,
          ref: UD,
          className: ND()(KF.j, "top" === FD.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: FD.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": hD.length,
            "--pad-keyboard-height": `${FD.maxHeightPx}px`
          },
          onPointerDown: KU,
          onMouseDown: mU,
          children: [(0, aD.jsx)(YU, {
            target: FD.target,
            label: FD.kind ? JD(TU[FD.kind]) : FD.target.placeholder || JD("controller:keyboardTargetText")
          }), (0, aD.jsx)("div", {
            className: "PadKeyboardRows",
            children: hD.map(((DD, JD) => (0, aD.jsx)("div", {
              className: ND()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === DD[0].type
              }),
              children: DD.map(((DD, sD) => {
                const UD = kD && FD.focus.row === JD && FD.focus.col === sD,
                  xD = "command" === DD.type ? VU.get(DD.command) : void 0;
                return (0, aD.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: DD.width / rD * 100 + "%"
                  },
                  children: (0, aD.jsxs)(ZU.e, {
                    level: 2,
                    className: ND()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: UD,
                      PadKeyboardKeyCommand: "command" === DD.type,
                      PadKeyboardKeyPhrase: "phrase" === DD.type,
                      PadKeyboardKeyActive: "command" === DD.type && "shift" === DD.command && "off" !== FD.shift,
                      PadKeyboardKeySubmit: "command" === DD.type && "submit" === DD.command
                    }),
                    role: "button",
                    onClick: () => {
                      BD({
                        row: JD,
                        col: sD
                      })
                    },
                    onTouchEnd: DD => {
                      var FD, kD;
                      DD.preventDefault(), FD = DD.changedTouches[0], kD = DD.currentTarget.getBoundingClientRect(), FD && FD.clientX >= kD.left && FD.clientX <= kD.right && FD.clientY >= kD.top && FD.clientY <= kD.bottom && BD({
                        row: JD,
                        col: sD
                      })
                    },
                    children: [(0, aD.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: GD(DD)
                    }), kD && xD && (0, aD.jsx)(Is, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, zD.l)(xD)
                    })]
                  })
                }, sD)
              }))
            }, JD)))
          })]
        })
      },
      YU = DD => {
        let {
          target: JD,
          label: FD
        } = DD;
        iU(JD);
        const kD = (0, YD.useRef)(null),
          sD = (0, YD.useRef)(null),
          UD = JD instanceof HTMLTextAreaElement;
        (0, YD.useLayoutEffect)((() => {
          const DD = kD.current,
            JD = sD.current;
          UD ? DD.scrollTop = JD.offsetTop - DD.clientHeight / 2 : DD.scrollLeft = JD.offsetLeft - DD.clientWidth / 2
        }));
        const {
          value: xD,
          start: dD,
          end: uD
        } = (0, OD.n)(JD), pD = "password" === JD.type ? "\u2022".repeat(xD.length) : xD;
        return (0, aD.jsxs)(ZU.e, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, aD.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: FD
          }), (0, aD.jsxs)("div", {
            ref: kD,
            className: ND()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: UD
            }),
            children: [(0, aD.jsx)("span", {
              children: pD.slice(0, dD)
            }), (0, aD.jsx)("span", {
              ref: sD,
              className: "PadKeyboardCaret"
            }), dD !== uD && (0, aD.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: pD.slice(dD, uD)
            }), (0, aD.jsx)("span", {
              children: pD.slice(uD)
            }), 0 === pD.length && JD.placeholder && JD.placeholder !== FD && (0, aD.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: JD.placeholder
            })]
          })]
        })
      };
    var MU = FD(1812),
      NU = FD(6167);
    const aU = function() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        return JD.map(zD.l)
      },
      RU = (DD, JD) => {
        const FD = WF(DD);
        return FD ? [{
          glyphs: [FD],
          labelKey: JD
        }] : []
      },
      HU = () => {
        const DD = pF.d.stack();
        if (jF.b) return RU("leaderboard", (0, zF.n)(DD) && Jk() ? "controller:menusLobby" : "controller:menusClose");
        const JD = (0, zF.y)(DD);
        return (0, zF.f)(JD) ? RU("leaderboard", "controller:menusClose") : JD === dF.n.LOBBY_LEADERBOARD ? [] : RU("leaderboard", "controller:menusLobby")
      },
      oU = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      gU = "--pad-hint-bar-clearance",
      vU = "[data-pad-hint-bar-avoid]",
      PU = DD => {
        const JD = [];
        for (const FD of DD)(0, WD.q)(FD) && JD.push(FD.getBoundingClientRect());
        return JD
      },
      lU = DD => {
        if (!DD) return null;
        const JD = (0, zk.h)(),
          FD = JD ? PU(((DD, JD) => {
            const FD = DD.closest(vU);
            return FD ? [FD] : ("popup" === JD ? document : DD).querySelectorAll(vU)
          })(JD.root, JD.layer.kind)) : [],
          kD = !JD || JD.root.hasAttribute("data-pad-shows-hud");
        if (((0, NU.h)(null === JD || void 0 === JD ? void 0 : JD.layer.kind, (0, NU.k)()) || kD) && FD.push(...PU(document.querySelectorAll(oU.join(",")))), 0 === FD.length) return null;
        const {
          width: sD,
          height: UD
        } = DD.getBoundingClientRect(), xD = window.innerHeight - 8, dD = (0, NU.p)(xD, {
          width: sD,
          height: UD
        }, window.innerWidth / 2, FD, 8);
        return dD === xD ? null : Math.round(window.innerHeight - dD)
      },
      OU = DD => {
        const JD = document.documentElement.style,
          FD = DD ? `${Math.round(window.innerHeight-DD.getBoundingClientRect().top)}px` : "";
        JD.getPropertyValue(gU) !== FD && (FD ? JD.setProperty(gU, FD) : JD.removeProperty(gU))
      },
      QU = () => {
        const {
          t: DD
        } = (0, sD.I)(), {
          hideButtonHints: JD
        } = (0, tD.o)(), FD = (0, eD.w)(), [kD, UD] = (0, YD.useState)(!1), [xD, pD] = (0, YD.useState)([]), [hD, rD] = (0, YD.useState)(null), GD = (0, YD.useRef)(null), BD = (0, YD.useRef)(null);
        (0, Bs.f)(BU.d, (DD => {
          UD(DD)
        })), (0, Bs.f)(NU.n, (() => {
          var DD;
          null === (DD = BD.current) || void 0 === DD || DD.call(BD)
        }));
        const LD = FD && !JD && !kD;
        return (0, YD.useEffect)((() => {
          if (!LD) return;
          let DD = null;
          const JD = () => {
            const JD = (() => {
                var DD;
                const JD = jD.e.getActiveConsumerName(),
                  FD = (0, NU.g)();
                if (FD) {
                  const DD = (0, zD.l)(FD),
                    JD = "emoteWheel" === FD && "wheel" === (0, tD.g)().emoteButton || !(0, yD.G)(jD.e.getLastFrame().values, DD) ? {
                      glyphs: aU("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [DD],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, zD.z)(DD)],
                    labelKey: "controller:wheelChoose"
                  }, JD, {
                    glyphs: aU("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const kD = (0, zk.h)();
                if (!kD || "focus" !== JD && "cursor" !== JD) return (0, NU.d)(zD.l);
                const sD = [],
                  UD = {
                    glyphs: aU("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  xD = (0, vD.x)(kD.root),
                  dD = xD ? !(0, WD.t)(xD) : Boolean(kD.layer.close),
                  pD = !xD && kD.layer.closeLabelKey ? kD.layer.closeLabelKey : UD.labelKey,
                  eD = dD ? [{
                    ...UD,
                    labelKey: pD
                  }] : [],
                  hD = MF(kD.layer.kind) ? [{
                    glyphs: aU("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === JD) return sD.push({
                  glyphs: aU("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), sD.push({
                  glyphs: aU("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), sD.push(...eD), sD.push(...hD), sD.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Ik() && sD.push({
                  glyphs: aU("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), sD;
                const rD = Ak.getFocused();
                rD && (0, bk.e)(rD) ? sD.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : rD && (0, vD.I)(rD) ? sD.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : sD.push({
                  glyphs: aU("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const GD = rD ? null === (DD = BF(rD)) || void 0 === DD ? void 0 : DD.dataset.padSecondary : void 0;
                GD && sD.push({
                  glyphs: aU("menuSecondary"),
                  labelKey: GD
                }), sD.push(...null !== rD && void 0 !== rD && rD.closest("[data-pad-friends-column]") ? [UD] : eD), sD.push(...hD);
                const BD = "home" === kD.layer.kind;
                return Fk(kD.root) || !gF(kD.root) && !kk(kD) ? BD && sD.push({
                  glyphs: aU("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : sD.push({
                  glyphs: aU("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), BD && (sD.push(...RU("inventory", "controller:menusFriends")), GD || sD.push({
                  glyphs: aU("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), sD.push(...RU("pause", jF.b ? "general:menu" : "controller:menusSettings")), sD.push(...RU("leaderboard", "controller:menusNotifications"))), "inGame" === uD.e.get("gameState") && "popup" !== kD.layer.kind && (0, uF.x)() && sD.push(...HU()), sD.push({
                  glyphs: aU("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), sD
              })(),
              FD = lU(GD.current),
              kD = ((DD, JD) => `${DD.map((DD=>`${DD.glyphs.join("+")}:${DD.labelKey}`)).join("|")}@${JD}`)(JD, FD);
            kD !== DD && (DD = kD, (0, dD.unstable_batchedUpdates)((() => {
              pD(JD), rD(FD)
            }))), OU(GD.current)
          };
          JD(), BD.current = JD;
          const FD = requestAnimationFrame(JD),
            kD = setInterval(JD, 150);
          return () => {
            BD.current = null, cancelAnimationFrame(FD), clearInterval(kD), OU(null)
          }
        }), [LD]), (0, YD.useLayoutEffect)((() => {
          if (!LD) return;
          if (0 === xD.length) return void OU(null);
          const DD = lU(GD.current);
          DD === hD ? OU(GD.current) : rD(DD)
        }), [LD, xD, hD]), LD && 0 !== xD.length ? (0, aD.jsx)("div", {
          ref: GD,
          className: "PadButtonHintBar SmallTextBold",
          style: null === hD ? void 0 : {
            bottom: hD
          },
          "aria-hidden": !0,
          children: xD.map((JD => (0, aD.jsxs)("div", {
            className: "PadButtonHint",
            children: [JD.glyphs.map((DD => (0, aD.jsx)(Is, {
              glyph: DD,
              className: "PadButtonHintGlyph"
            }, DD))), (0, aD.jsx)("span", {
              children: DD(JD.labelKey)
            })]
          }, JD.labelKey)))
        }) : null
      };
    var XU = FD(2484);
    const wU = [WD.d, "label", "[data-pad-slider]"].join(","),
      WU = "data-pad-cursor-probe",
      AU = DD => {
        var JD;
        const FD = (DD => {
          const JD = [];
          for (let kD = DD; kD && kD !== document.body && kD !== document.documentElement && (JD.push(kD), !(JD.length > 8)); kD = kD.parentElement);
          const FD = document.documentElement.classList.contains(eD.r) ? JD[JD.length - 1] : void 0;
          null === FD || void 0 === FD || FD.setAttribute(WU, "");
          try {
            return JD.map((DD => ({
              element: DD,
              cursor: getComputedStyle(DD).cursor
            })))
          } finally {
            null === FD || void 0 === FD || FD.removeAttribute(WU)
          }
        })(DD);
        if ("pointer" !== (null === (JD = FD[0]) || void 0 === JD ? void 0 : JD.cursor)) return null;
        let kD = 0;
        for (; kD + 1 < FD.length && "pointer" === FD[kD + 1].cursor;) kD++;
        return FD[kD].element
      },
      Dx = (DD, JD, FD, kD) => {
        const sD = kD.root.contains(DD) ? kD.root : null;
        for (let UD = DD; UD && UD !== document.body && UD !== document.documentElement; UD = UD.parentElement) {
          if (UD instanceof HTMLElement && CD(UD, JD) && iD(UD, JD, FD)) return UD;
          if (UD === sD) break
        }
        return "home" === kD.layer.kind || "gamePage" === kD.layer.kind ? ((DD, JD) => {
          const FD = document.scrollingElement;
          return FD instanceof HTMLElement && ![document.documentElement, document.body].some((JD => {
            const FD = getComputedStyle(JD),
              kD = "y" === DD ? FD.overflowY : FD.overflowX;
            return "hidden" === kD || "clip" === kD
          })) && iD(FD, DD, JD) ? FD : null
        })(JD, FD) : null
      };
    const Jx = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, hD.c)(yD.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const DD = jD.e.register({
              name: "cursor",
              isActive: () => "cursor" === ck(),
              onFrame: DD => {
                this.onFrame(DD)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: DD => (0, jD.f)(DD) || DD === (0, zD.l)("menuConfirm") && (0, vD.J)((0, eD.d)())
            }),
            JD = (0, zk.i)((DD => {
              const JD = DD.getRoot();
              JD && this.layerPoints.delete(JD), JD === this.layerRoot && (this.layerRoot = null)
            })),
            FD = pD.h.subscribe("appManagerUpdated|activeInputDevice", (DD => {
              "gamepad" !== DD && this.active && !this.hidden && this.hide()
            }));
          return () => {
            DD(), JD(), pD.h.unsubscribe(FD), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, eD.i)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.zj()
        }
        activate(DD) {
          this.active = !0, this.hidden = !1;
          const JD = fk();
          !JD || JD.root && JD.root !== DD.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(DD), this.jumpTo(JD.point))
        }
        jumpTo(DD) {
          this.state = {
            x: DD.x,
            y: DD.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.zj())
        }
        onFrame(DD) {
          const JD = (0, zk.h)();
          if (!JD) return;
          if (this.active || this.activate(JD), this.followPage(JD)) return;
          this.followLayer(JD);
          const FD = DD.wokeDevice ? (0, eD.d)() : null;
          if (FD && this.jumpTo(FD), !(0, eD.i)()) return void this.hide();
          const kD = (0, zD.l)("menuToggleCursor");
          if (DD.wasPressed(kD)) return jD.e.consumeButton(kD), void Sk(this.getHandoff(null));
          if (this.handBackToFocus(DD)) return;
          const sD = (0, zD.l)("menuConfirm"),
            UD = (0, zD.l)("menuSecondary");
          if (DD.wasPressed((0, zD.l)("menuBack"))) return (0, vD.l)(JD.root) || (0, vD.e)(JD.root) || (0, zk.e)(), void this.zj();
          if (xk(null, DD, JD)) return DD.wasReleased(sD) && this.press && (this.updateHit(!1), this.updateConfirm(DD, sD)), void this.zj();
          if (document.pointerLockElement) return void this.hide();
          const xD = Ck() ? {
              x: 0,
              y: 0
            } : (DD => {
              const JD = (DD, JD) => (DD ? 1 : 0) - (JD ? 1 : 0);
              return {
                x: JD(DD.isHeld("Right"), DD.isHeld("Left")),
                y: JD(DD.isHeld("Down"), DD.isHeld("Up"))
              }
            })(DD),
            dD = (0, tD.g)().moveDeadzone,
            uD = ((DD, JD) => {
              const FD = (0, yD.k)(DD, SD(JD));
              return Math.hypot(FD.x, FD.y)
            })(DD.leftStick, dD) > 0 || 0 !== xD.x || 0 !== xD.y;
          if (this.hidden) {
            const JD = DD.wasPressed(sD),
              FD = DD.wasPressed(UD);
            if (!uD && !qD(DD.rightStick) && !JD && !FD && !DD.wokeDevice) return void this.zj();
            if (this.hidden = !1, this.updateHit(!1), JD || FD) return JD && (this.press = {
              kind: "ignored"
            }, DD.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.zj()
          }
          this.movePendingPageStart(uD);
          const pD = this.getPoint();
          this.state = nD(this.state, {
            stick: DD.leftStick,
            moveDeadzone: dD,
            dpad: xD,
            dtMs: DD.dtMs,
            cursorSpeedPercent: (0, tD.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const hD = this.state.x !== pD.x || this.state.y !== pD.y,
            rD = [sD, UD].some((JD => DD.wasPressed(JD) || DD.wasReleased(JD)));
          (hD || rD || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(hD), this.updateConfirm(DD, sD), this.updateSecondary(DD, UD), this.updateScroll(DD, JD), this.zj()
        }
        followPage(DD) {
          const JD = "home" === DD.layer.kind || "gamePage" === DD.layer.kind,
            FD = this.page;
          if (this.page = JD ? {
              key: (0, zk.o)(DD.layer),
              root: DD.root
            } : null, !this.page || !FD || FD.root !== DD.root || FD.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(DD), "hybrid" === Lk()) return rk = null, yk = null, Gk.lock(), !0;
          const {
            key: kD
          } = this.page;
          return this.pendingPageStart = {
            root: DD.root,
            key: kD,
            returning: Ak.notePageEnteredByCursor(kD),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(DD) {
          const JD = this.pendingPageStart;
          if (!JD) return;
          if (DD || JD.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const FD = JD.returning ? Ak.recallStop(JD.root, JD.key) : null;
          if (!FD && JD.returning && performance.now() - JD.enteredAtMs < 1e3) return;
          const kD = null !== FD && void 0 !== FD ? FD : Ak.pickInitial(JD.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: JD.enteredAtMs
          });
          kD && (this.pendingPageStart = null, this.jumpTo((0, vD.B)(kD)))
        }
        setLayer(DD) {
          this.layerRoot = DD.root, this.layerOrder = DD.order
        }
        followLayer(DD) {
          var JD;
          if (DD.root === this.layerRoot) return;
          null !== (JD = this.layerRoot) && void 0 !== JD && JD.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const FD = this.layerPoints.get(DD.root),
            kD = FD && DD.order <= this.layerOrder ? FD : Ak.getLayerStartPoint(DD.root);
          this.setLayer(DD), this.jumpTo(kD)
        }
        getHandoff(DD) {
          var JD;
          return {
            point: this.getPoint(),
            element: null !== (JD = this.interactive) && void 0 !== JD ? JD : this.findDraggedSliderNearby(),
            direction: DD
          }
        }
        findDraggedSliderNearby() {
          const DD = this.draggedSlider;
          if (null === DD || void 0 === DD || !DD.isConnected) return null;
          const JD = DD.getBoundingClientRect(),
            {
              y: FD
            } = this.getPoint();
          return FD >= JD.top - 40 && FD <= JD.bottom + 40 ? DD : null
        }
        handBackToFocus(DD) {
          if (!Ck()) return !1;
          const JD = yD.z.find((JD => DD.wasPressed(JD)));
          return !!JD && (FD = this.getHandoff(JD), rk = tk(FD), yk = null, Gk.lock(), jD.e.handOffHeldInput(), !0);
          var FD
        }
        getAssistContext() {
          const DD = this.interactive;
          if (null === DD || void 0 === DD || !DD.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const JD = DD.getBoundingClientRect();
          if (JD.width > .4 * window.innerWidth || JD.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const FD = (0, tD.g)().cursorMagnetism && !(0, XU.g)(DD) && !DD.closest("[data-pad-slider]"),
            kD = this.magnet && this.magnet !== DD && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : JD;
          return {
            overInteractive: !0,
            magnetTarget: FD ? {
              x: kD.left + kD.width / 2,
              y: kD.top + kD.height / 2
            } : null
          }
        }
        updateHit(DD) {
          this.lastHitTestMs = performance.now();
          const JD = this.getPoint(),
            FD = document.elementFromPoint(JD.x, JD.y),
            kD = FD && !(0, GD.k)(FD) && (DD => {
              var JD;
              const FD = (0, zk.h)();
              return !(FD && !FD.root.contains(DD) && !DD.closest(".tooltip-container")) || !(null !== (JD = document.getElementById("root")) && void 0 !== JD && JD.contains(DD))
            })(FD) ? FD : null;
          if (kD !== this.hit) return (0, vD.q)(this.hit, kD, JD), this.hit = kD, void this.setInteractive(kD ? (DD => {
            const JD = DD.closest(wU);
            if (JD) {
              var FD, kD;
              const DD = null !== (FD = null === (kD = JD.parentElement) || void 0 === kD ? void 0 : kD.closest("[data-pad-focusable]")) && void 0 !== FD ? FD : JD;
              return (0, WD.t)(DD) ? {
                element: null,
                magnet: null
              } : {
                element: DD,
                magnet: JD
              }
            }
            const sD = AU(DD);
            return {
              element: sD,
              magnet: sD
            }
          })(kD) : {
            element: null,
            magnet: null
          });
          DD && kD && (0, vD.q)(kD, kD, JD)
        }
        setInteractive(DD) {
          let {
            element: JD,
            magnet: FD
          } = DD;
          this.interactive = JD, this.magnet = FD
        }
        clearHover() {
          this.hit && (0, vD.q)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const DD = this.hit;
          if (!DD || (0, vD.I)(DD)) return {
            kind: "ignored"
          };
          const JD = (0, bk.e)(DD),
            FD = DD.closest("[data-pad-slider]");
          return JD && FD ? {
            kind: "slider",
            slider: FD,
            adjuster: JD
          } : ((0, vD.r)(DD, this.getPoint()), {
            kind: "pointer",
            target: DD
          })
        }
        applySliderFraction(DD) {
          var JD;
          const FD = DD.slider.getBoundingClientRect(),
            kD = FD.height > FD.width,
            sD = null === (JD = DD.slider.querySelector("[data-pad-slider-handle]")) || void 0 === JD ? void 0 : JD.getBoundingClientRect(),
            UD = sD ? kD ? sD.height : sD.width : 0,
            xD = (kD ? FD.height : FD.width) - UD;
          if (xD <= 0) return;
          const dD = kD ? FD.bottom - UD / 2 - this.state.y : this.state.x - FD.left - UD / 2;
          DD.adjuster.setFraction(Math.max(0, Math.min(1, dD / xD)))
        }
        updateConfirm(DD, JD) {
          DD.wasPressed(JD) && (this.press = DD.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const FD = this.press;
          if (!FD) return;
          if (DD.isHeld(JD)) return "slider" === FD.kind && this.applySliderFraction(FD), void this.updateRepeat();
          this.press = null;
          const kD = this.repeated;
          if (this.endRepeat(), !DD.wasReleased(JD)) return void this.endPressWithoutClick(FD);
          const sD = this.getPoint(),
            UD = this.hit;
          if ("slider" === FD.kind && FD.adjuster.endDrag(), "pointer" === FD.kind) {
            const DD = null !== UD && void 0 !== UD ? UD : FD.target.isConnected ? FD.target : null;
            DD && (0, vD.t)(DD, sD);
            const JD = UD && FD.target.isConnected && !kD ? ((DD, JD) => {
              for (let FD = DD; FD; FD = FD.parentElement)
                if (FD.contains(JD)) return FD;
              return null
            })(FD.target, UD) : null;
            JD && (Ak.noteCursorActivation(JD), (0, GD.g)(JD, new MouseEvent("click", (0, vD.T)(sD, 0, 0))), (0, vD.h)(JD), (0, vD.P)(JD) && (0, vD.M)(JD))
          }
        }
        beginRepeat() {
          var DD, JD, FD;
          const kD = null !== (DD = null === (JD = this.hit) || void 0 === JD ? void 0 : JD.closest("[data-pad-repeat]")) && void 0 !== DD ? DD : null;
          this.repeatStop = kD, this.repeatKey = null !== (FD = null === kD || void 0 === kD ? void 0 : kD.getAttribute("data-pad-repeat")) && void 0 !== FD ? FD : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const DD = this.repeatStop;
          if (!DD) return;
          const JD = this.hit;
          DD.isConnected && !(0, WD.t)(DD) && DD.getAttribute("data-pad-repeat") === this.repeatKey && JD && DD.contains(JD) ? DD.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ak.noteCursorActivation(DD), (0, GD.g)(DD, new MouseEvent("click", (0, vD.T)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(DD) {
          "slider" === DD.kind && DD.adjuster.endDrag(), "pointer" === DD.kind && DD.target.isConnected && (0, vD.t)(DD.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(DD, JD) {
          DD.wasPressed(JD) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !DD.isHeld(JD) && (this.secondaryArmed = !1, DD.wasReleased(JD) && this.hit && (0, vD.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(DD, JD) {
          const FD = ID(DD.rightStick, DD.dtMs);
          if (0 === FD.x && 0 === FD.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + FD.x,
            y: this.scrollRemainder.y + FD.y
          };
          const kD = Math.trunc(this.scrollRemainder.x),
            sD = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - kD,
            y: this.scrollRemainder.y - sD
          };
          const UD = this.hit;
          if (!UD) return;
          let xD = !1;
          if (0 !== sD) {
            const DD = Dx(UD, "y", sD > 0 ? 1 : -1, JD);
            DD && (DD.scrollBy({
              top: sD,
              behavior: "instant"
            }), xD = !0)
          }
          if (0 !== kD) {
            const DD = Dx(UD, "x", kD > 0 ? 1 : -1, JD);
            DD && (DD.scrollBy({
              left: kD,
              behavior: "instant"
            }), xD = !0)
          }
          xD && (this.lastHitTestMs = -1 / 0)
        }
        zj() {
          lD.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Fx = () => {
        const DD = (0, YD.useMemo)((() => new oD), []),
          JD = (0, eD.w)();
        return (0, YD.useEffect)((() => {
          if (!JD) return;
          let FD = 0,
            kD = {
              of: null,
              atMs: 0,
              list: []
            };
          const sD = document.getElementsByClassName(Zk),
            UD = DD => {
              for (const JD of [...sD]) JD !== DD && JD.classList.remove(Zk)
            },
            xD = () => {
              var JD;
              FD = requestAnimationFrame(xD);
              const sD = (() => {
                const DD = Ak.getFocused();
                if (Ak.isActive() && null !== DD && void 0 !== DD && DD.isConnected) return DD;
                const JD = Jx.getHighlighted();
                return null !== JD && void 0 !== JD && JD.isConnected ? JD : null
              })();
              UD(sD), sD && !sD.classList.contains(Zk) && sD.classList.add(Zk);
              const dD = null !== (JD = null === sD || void 0 === sD ? void 0 : sD.closest("[data-pad-reticle-box]")) && void 0 !== JD ? JD : sD;
              DD.show(dD ? ((DD, JD) => {
                let FD = DD.left,
                  kD = DD.top,
                  sD = DD.right,
                  UD = DD.bottom;
                for (const xD of JD) {
                  if (!xD) continue;
                  const DD = KD(xD);
                  FD = Math.max(FD, DD.left), kD = Math.max(kD, DD.top), sD = Math.min(sD, DD.right), UD = Math.min(UD, DD.bottom)
                }
                return sD <= FD || UD <= kD ? null : {
                  left: FD,
                  top: kD,
                  width: sD - FD,
                  height: UD - kD
                }
              })(dD.getBoundingClientRect(), (DD => {
                const JD = performance.now();
                return (kD.of !== DD || JD - kD.atMs > 500) && (kD = {
                  of: DD,
                  atMs: JD,
                  list: [ZD(DD, "y"), ZD(DD, "x")]
                }), kD.list
              })(dD)) : null)
            };
          return FD = requestAnimationFrame(xD), () => {
            cancelAnimationFrame(FD), UD(null), DD.hide()
          }
        }), [JD, DD]), (0, aD.jsx)(gD, {
          placer: DD,
          className: "PadFocusRing"
        })
      },
      kx = (DD, JD) => {
        DD.style.transform = `translate3d(${JD.x}px, ${JD.y}px, 0)`, DD.classList.toggle("Visible", JD.visible), DD.classList.toggle("Pressed", JD.pressed)
      },
      sx = () => {
        const DD = (0, YD.useRef)(null);
        return (0, YD.useEffect)((() => {
          const JD = lD.subscribe((JD => {
            DD.current && kx(DD.current, JD)
          }));
          return DD.current && kx(DD.current, lD.get()), JD
        }), []), (0, aD.jsx)("div", {
          ref: DD,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, aD.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Ux = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      xx = "PadOverThirdParty",
      dx = new Set(Ux.map((DD => DD.id))),
      ux = () => {
        const DD = Ux.map((DD => {
            let {
              id: JD,
              find: FD,
              startSelectors: kD
            } = DD;
            return (0, zk.k)({
              id: JD,
              kind: "popup",
              getRoot: () => {
                const DD = FD(),
                  JD = DD ? ((DD, JD) => {
                    var FD;
                    for (const kD of JD) {
                      const JD = DD.querySelector(kD);
                      if (JD) return JD
                    }
                    return null !== (FD = [...DD.querySelectorAll("button")].find((DD => !DD.matches(".fc-cta-consent")))) && void 0 !== FD ? FD : null
                  })(DD, kD) : null;
                if (DD && JD && !JD.hasAttribute("data-pad-default-focus")) {
                  for (const JD of DD.querySelectorAll("[data-pad-default-focus]")) JD.removeAttribute("data-pad-default-focus");
                  for (const JD of DD.querySelectorAll("[data-pad-hint-bar-avoid]")) JD.removeAttribute("data-pad-hint-bar-avoid");
                  JD.setAttribute("data-pad-default-focus", ""), ((DD, JD) => {
                    let FD = DD;
                    for (let kD = DD.parentElement; kD && JD.contains(kD) && !(kD.getBoundingClientRect().height >= window.innerHeight / 2); kD = kD.parentElement) FD = kD;
                    return FD
                  })(JD, DD).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return DD
              },
              close: null,
              memoryKey: null
            })
          })),
          JD = document.documentElement,
          FD = xD.f.onFrame((() => {
            const DD = (0, eD.i)() ? (0, zk.h)() : null,
              FD = !!DD && (kD = DD.layer, dx.has(kD.id));
            var kD;
            JD.classList.contains(xx) !== FD && JD.classList.toggle(xx, FD)
          }));
        return () => {
          for (const JD of DD) JD();
          FD(), JD.classList.remove(xx)
        }
      },
      px = "PadLargePointer",
      zx = () => {
        (0, YD.useEffect)((() => {
          const DD = (0, GD.j)(document.body),
            JD = Ak.install(),
            FD = Jx.install(),
            kD = ux();
          return () => {
            DD(), JD(), FD(), kD()
          }
        }), []);
        const {
          largePointer: DD
        } = (0, tD.o)(), JD = (0, MU.w)() && DD;
        return (0, YD.useEffect)((() => {
          if (JD) return document.documentElement.classList.add(px), () => {
            document.documentElement.classList.remove(px)
          }
        }), [JD]), (0, dD.createPortal)((0, aD.jsxs)(aD.Fragment, {
          children: [(0, aD.jsx)(QU, {}), (0, aD.jsx)(Fx, {}), (0, aD.jsx)(sx, {})]
        }), document.body)
      };
    var jx = FD(12013),
      tx = FD(12038),
      ex = FD(12024);
    FD(12079);
    const yx = (DD, JD) => {
        const [FD, kD] = (0, YD.useState)(!1), [sD, UD] = (0, YD.useState)(null), xD = (0, YD.useRef)(null), dD = (0, YD.useCallback)((DD => {
          xD.current = DD, UD(DD)
        }), []), uD = (0, YD.useCallback)((() => {
          kD(!1), dD(null)
        }), [dD]), zD = (0, YD.useCallback)((() => {
          kD(!0)
        }), []), jD = (0, YD.useCallback)(((DD, JD) => {
          dD((0, ex.E)(DD, JD, xD.current))
        }), [dD]);
        return (0, YD.useLayoutEffect)((() => (JD(FD), (0, NU.u)(DD, FD), pD.h.zj(NU.n), () => {
          JD(!1), (0, NU.u)(DD, !1), pD.h.zj(NU.n)
        })), [FD, DD, JD]), (0, Bs.f)("appManagerUpdated|activeInputDevice", (DD => {
          "gamepad" !== DD && uD()
        })), (0, Bs.f)("appManagerUpdated|gameState", (DD => {
          "inGame" !== DD && uD()
        })), (0, Bs.f)("appManagerUpdated|menuStack", (() => {
          (0, uF.t)() && uD()
        })), {
          open: FD,
          picked: sD,
          pickedRef: xD,
          show: zD,
          aim: jD,
          close: uD
        }
      },
      hx = DD => {
        let {
          className: JD,
          slotCount: FD,
          picked: kD,
          slotLabel: sD,
          renderSlot: UD,
          centre: xD,
          maskedSlot: dD
        } = DD;
        const uD = Array.from({
          length: FD
        }, ((DD, JD) => JD));
        return (0, aD.jsx)("div", {
          className: ND()("EmoteWheelOverlay PadRadialWheel", JD),
          children: (0, aD.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * ex.r + "rem",
              height: 2 * ex.r + "rem"
            },
            children: [(0, aD.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${ex.o} ${ex.o}`,
              children: [uD.map((DD => (0, aD.jsx)("path", {
                d: (0, ex.v)(DD, FD, ex.f, ex.i, ex.l),
                className: ND()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: DD === kD
                }),
                "aria-label": sD(DD),
                "data-replay-mask-text": (null === dD || void 0 === dD ? void 0 : dD(DD)) || void 0
              }, DD))), (0, aD.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: ex.f,
                cy: ex.f,
                r: ex.l
              }), (0, aD.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: ex.f,
                cy: ex.f,
                r: ex.i
              }), null !== kD && (0, aD.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, ex.v)(kD, FD, ex.f, ex.i, ex.l)
              })]
            }), uD.map((DD => {
              const JD = (0, ex.B)(DD, FD);
              return (0, aD.jsx)("div", {
                className: ND()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: DD === kD
                }),
                style: {
                  left: `calc(50% + ${ex.e*Math.cos(JD)}rem)`,
                  top: `calc(50% + ${ex.e*Math.sin(JD)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === dD || void 0 === dD ? void 0 : dD(DD)) || void 0,
                children: UD(DD)
              }, DD)
            })), (0, aD.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: xD
            })]
          })
        })
      },
      rx = jU.g.length,
      Gx = () => {
        const {
          t: DD
        } = (0, sD.I)(), JD = yx("chat", YF.n), FD = (0, cU.s)(), kD = (0, cU.o)(), UD = DD => void 0 !== kD[jU.g[DD]];
        return (0, Bs.f)(YF.m, (() => {
          JD.open || (0, jx.d)() || (0, tx.o)() || "inGame" !== uD.e.get("gameState") || (0, uF.t)() || !(0, KF.d)() || JD.show()
        })), (0, Bs.f)(YF.e, (DD => {
          JD.open && JD.aim(DD, rx)
        })), (0, Bs.f)(YF.j, (() => {
          var DD;
          if (!JD.open) return;
          const kD = JD.pickedRef.current;
          null !== kD ? jU.k.claim(performance.now()) && (JD.close(), null === (DD = (0, KF.d)()) || void 0 === DD || DD.sendLine(FD[kD])) : JD.close()
        })), (0, Bs.f)(YF.f, JD.close), JD.open ? (0, aD.jsx)(hx, {
          className: "QuickChatWheel",
          slotCount: rx,
          picked: JD.picked,
          slotLabel: DD => FD[DD],
          renderSlot: DD => FD[DD],
          maskedSlot: UD,
          centre: null === JD.picked ? DD("controller:quickChatPick") : (0, aD.jsx)("span", {
            "data-replay-mask-text": UD(JD.picked) || void 0,
            children: FD[JD.picked]
          })
        }) : null
      },
      Bx = () => {
        const {
          t: DD
        } = (0, sD.I)(), JD = yx("actionButton", tx.r), [FD, kD] = (0, YD.useState)([]);
        if ((0, Bs.f)(tx.l, (DD => {
            JD.open || (0, jx.d)() || (0, YF.c)() || "inGame" !== uD.e.get("gameState") || (0, uF.t)() || (kD(DD), JD.show())
          })), (0, Bs.f)(tx.e, (DD => {
            JD.open && JD.aim(DD, FD.length)
          })), (0, Bs.f)(tx.j, (() => {
            if (!JD.open) return;
            const DD = JD.pickedRef.current;
            JD.close(), null !== DD && pD.h.zj(tx.n, FD[DD])
          })), (0, Bs.f)(tx.h, JD.close), !JD.open) return null;
        const UD = null !== JD.picked ? FD[JD.picked] : null;
        return (0, aD.jsx)(hx, {
          className: "ActionWheel",
          slotCount: FD.length,
          picked: JD.picked,
          slotLabel: JD => {
            const kD = FD[JD];
            return "reload" === kD.kind ? DD("controller:gameplayReload") : "customButton" === kD.kind ? kD.description || kD.icon : "touchButton" === kD.kind && "string" === typeof kD.label ? kD.label : ""
          },
          renderSlot: DD => (0, aD.jsx)(Cs, {
            action: FD[DD]
          }),
          centre: UD ? (0, aD.jsx)(Cs, {
            action: UD
          }) : DD("controller:actionWheelPick")
        })
      };
    var Lx = FD(105);
    const Sx = () => ((0, YD.useEffect)((() => {
        var DD, JD;
        const FD = (0, GD.j)(document.getElementById("root")),
          kD = (0, eD.e)(),
          sD = (() => {
            const DD = [pD.h.subscribe(ks.h, (() => {
                ds("blockBreak")
              })), pD.h.subscribe("damagedByOtherPlayer", (0, Fs.l)((() => {
                ds("damage")
              }))), pD.h.subscribe("yourAttackHit", (0, Fs.l)((DD => {
                let {
                  hitSelf: JD
                } = DD;
                JD || ds("hit")
              })))],
              JD = xD.f.onActivePadChanged((DD => {
                DD && ds("connect")
              }));
            return () => {
              for (const JD of DD) pD.h.unsubscribe(JD);
              JD()
            }
          })(),
          UD = (() => {
            const DD = new ys({
              getVisitId: es.getVisitSessionId,
              peekVisitId: es.peekVisitSessionId,
              readReportedVisitId: () => {
                const DD = ts.l.getItem(hs);
                return "string" === typeof DD ? DD : null
              },
              writeReportedVisitId: DD => {
                ts.l.setItem(hs, DD)
              },
              isPadActive: eD.i,
              getPadFamily: () => {
                var DD, JD;
                return null !== (DD = null === (JD = xD.f.getActivePad()) || void 0 === JD ? void 0 : JD.family) && void 0 !== DD ? DD : null
              },
              canReport: ps.isBloxdGa4Ready,
              getInputType: zs.b,
              Bj: ps.logControllerUsedToGtag
            });
            let JD = 0,
              FD = null;
            const kD = sD => {
                null === FD && ("notReady" !== DD.check(sD) || null !== FD || JD >= 20 || (JD++, FD = setTimeout((() => {
                  FD = null, kD(!1)
                }), 3e3)))
              },
              sD = pD.h.subscribe("appManagerUpdated|activeInputDevice", (() => {
                kD(!0)
              })),
              UD = (0, es.onVisitStarted)((() => {
                JD = 0, kD(!0)
              }));
            return () => {
              pD.h.unsubscribe(sD), UD(), null !== FD && clearTimeout(FD)
            }
          })(),
          dD = xD.f.onFrame(((DD, JD, FD) => {
            const kD = (0, eD.n)(DD, FD);
            jD.e.dispatch(DD, JD, kD)
          }));
        let zD = null !== (DD = null === (JD = xD.f.getActivePad()) || void 0 === JD ? void 0 : JD.family) && void 0 !== DD ? DD : null;
        const yD = xD.f.onActivePadChanged((DD => {
            var JD, FD;
            (jD.e.reset(), (0, eD.s)(), pD.h.zj(xD.b, DD), (null !== (JD = null === DD || void 0 === DD ? void 0 : DD.family) && void 0 !== JD ? JD : null) !== zD) && (zD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.family) && void 0 !== FD ? FD : null, pD.h.zj(tD.b, (0, tD.g)()));
            !DD && (0, eD.i)() && (0, eD.t)(uD.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          hD = () => {
            "visible" !== document.visibilityState && jD.e.clear()
          },
          rD = () => {
            jD.e.clear()
          };
        document.addEventListener("visibilitychange", hD), window.addEventListener("blur", rD), xD.f.start(), (0, us.l)();
        const BD = null;
        return () => {
          FD(), kD(), sD(), UD(), dD(), yD(), document.removeEventListener("visibilitychange", hD), window.removeEventListener("blur", rD), xD.f.stop(), null === BD || void 0 === BD || BD()
        }
      }), []), (0, aD.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, aD.jsx)(Ks, {}), (0, aD.jsx)(os, {}), (0, aD.jsx)(gs, {}), (0, aD.jsx)(EU, {}), (0, aD.jsx)(zx, {}), (0, aD.jsx)(Gx, {}), (0, aD.jsx)(Bx, {})]
      })),
      fx = () => Lx.featureFlags.useControllerSupport ? (0, aD.jsx)(Sx, {}) : null;
    var nx = FD(11369),
      qx = FD(12082);
    const Ix = new Set(us.i),
      cx = DD => `${qx.l}${(0,tD.k)()}/${DD}`,
      Cx = DD => {
        if (!(0, qx.i)(DD)) return null;
        const [JD, FD] = DD.slice(qx.l.length).split("/");
        return (0, nx.f)(JD) && Ix.has(FD) ? (0, us.f)(JD, FD) : null
      };
    var Zx = FD(12087);
    const Vx = () => {
        const {
          t: DD
        } = (0, sD.I)(), JD = (0, eD.w)(), {
          gameState: FD,
          isUiHidden: kD
        } = (0, uD.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: UD,
          sneakMode: xD
        } = (0, tD.o)(), [dD, pD] = (0, YD.useState)(Zx.c);
        return (0, Bs.f)(ms.u, pD), JD && !kD && "inGame" === FD && dD ? (0, aD.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!UD && (0, aD.jsx)(Is, {
            glyph: (0, zD.l)("toggle" === xD ? "sneak" : "sneakToggle")
          }), (0, aD.jsx)("span", {
            children: DD("controller:gameplaySneaking")
          })]
        }) : null
      },
      bx = 12,
      Tx = DD => {
        let {
          trigger: JD,
          className: FD,
          children: kD
        } = DD;
        const sD = (0, YD.useRef)(null);
        return (0, YD.useEffect)((() => {
          let DD = 0;
          const FD = ZD(JD, "y"),
            kD = () => {
              DD = requestAnimationFrame(kD);
              const UD = sD.current;
              if (!UD || null === JD || void 0 === JD || !JD.isConnected) return;
              const {
                left: xD,
                top: dD
              } = function(DD, JD, FD) {
                let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const UD = DD.left + DD.width / 2,
                  xD = Math.max(bx, FD.width - bx - JD.width),
                  dD = Math.min(Math.max(UD - JD.width / 2, bx), xD),
                  uD = FD.height - kD;
                let pD = 0,
                  zD = uD;
                if (sD) {
                  const DD = Math.max(0, sD.top),
                    kD = Math.min(uD, sD.bottom);
                  kD - DD >= Math.max(FD.height / 2, JD.height + 24) && (pD = DD, zD = kD)
                }
                const jD = DD.top + DD.height / 2 < (pD + zD) / 2 ? zD - bx - JD.height : pD + bx;
                return {
                  left: dD,
                  top: Math.max(bx, jD)
                }
              }(JD.getBoundingClientRect(), {
                width: UD.offsetWidth,
                height: UD.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(gU)) || 0, null !== FD && void 0 !== FD && FD.isConnected ? FD.getBoundingClientRect() : null);
              UD.style.transform = `translate3d(${Math.round(xD)}px, ${Math.round(dD)}px, 0)`, UD.style.visibility = "visible"
            };
          return kD(), () => {
            cancelAnimationFrame(DD)
          }
        }), [JD]), (0, aD.jsx)("div", {
          ref: sD,
          className: FD,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: kD
        })
      };
    var ix = FD(1788),
      mx = FD(12094),
      Kx = FD(1862),
      Ex = FD(4192),
      Yx = FD(12098),
      Mx = FD(12101);
    const Nx = {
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
      ax = () => {
        const {
          t: DD
        } = (0, sD.I)(), JD = (0, eD.w)(), FD = (0, mx.c)(), kD = (0, as.n)("_tasks"), UD = (0, as.n)("_availableLeaderboards");
        if (!JD) return null;
        const xD = (DD => {
          let {
            hasShop: JD,
            hasTasksOrLeaderboards: FD,
            canInvite: kD
          } = DD;
          const sD = [];
          return JD && sD.push("shop"), FD && sD.push("tasks"), kD && sD.push("invite"), sD.push("leave"), sD
        })({
          hasShop: FD,
          hasTasksOrLeaderboards: !(!kD && !UD),
          canInvite: (0, Ex.d)()
        });
        return (0, aD.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: xD.map((JD => {
            const {
              icon: FD,
              labelKey: kD
            } = Nx[JD], sD = "leave" === JD ? Kx.S : Kx.h;
            return (0, aD.jsx)(sD, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (DD => {
                  switch (DD) {
                    case "shop":
                      return pD.h.zj(Mx.k), void pF.d.openPage(dF.n.SHOP);
                    case "tasks":
                      return void pF.d.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Ex.l)();
                    case "leave":
                      (0, Yx.e)()
                  }
                })(JD)
              },
              children: (0, aD.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, aD.jsx)(ix.e, {
                  name: FD
                }), (0, aD.jsx)("span", {
                  children: DD(kD)
                })]
              })
            }, JD)
          }))
        })
      };
    var Rx = FD(2686);
    const Hx = yD.w,
      ox = ["forward", "backward", "left", "right", "sprint"],
      gx = DD => DD.ctrlKey || DD.altKey || "Alt" === DD.key || "ArrowUp" === DD.key || "ArrowDown" === DD.key || "Tab" === DD.code || "/" === DD.key || "Slash" === DD.code;
    class vx {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(yD.Q).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(DD) {
        this.armed = DD
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || JD ? !DD.repeat && this.swallowedKeys.delete(DD.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(DD.code),
          continues: !1
        } : "Escape" === DD.key || DD.repeat && !this.swallowedKeys.has(DD.code) ? {
          swallow: !1,
          continues: !1
        } : FD ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(DD.code), {
          swallow: !0,
          continues: (0, eD.h)(DD)
        })
      }
      onKeyUp(DD) {
        return this.swallowedKeys.delete(DD.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sD = (0, yD.q)(DD.values, this.previousHeld),
          UD = null === FD ? -1 : (0, yD.m)(FD),
          xD = UD >= 0 && sD[UD] && !this.previousHeld[UD],
          dD = sD.some(((DD, JD) => DD && !this.previousHeld[JD] && JD !== UD)),
          uD = Math.hypot(DD.leftStick.x, DD.leftStick.y) >= Hx,
          pD = Math.hypot(DD.rightStick.x, DD.rightStick.y) >= Hx,
          zD = uD && !this.leftStickWasPressed || pD && !this.rightStickWasPressed;
        this.previousHeld = sD, this.leftStickWasPressed = uD, this.rightStickWasPressed = pD;
        let jD = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, jD = !0);
        const tD = !JD && xD && !kD,
          eD = !tD && this.armed && !JD && (dD || zD);
        return (tD || eD) && (this.consumeNextFrame = !0, this.consumeAfterContinue = eD, jD = !0), {
          continues: eD,
          back: tD,
          consumeHeld: jD
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Px = new Set([...Rx.i, ...Rx.A]),
      lx = DD => ((DD, JD, FD) => {
        const kD = Object.keys(JD).filter((kD => !FD.has(kD) && JD[kD].includes(DD)));
        return kD.length > 0 && kD.every((DD => ox.includes(DD)))
      })(DD, Rx.t, Px),
      Ox = (DD, JD, FD) => {
        const kD = new vx,
          sD = DD => {
            if (!DD.isTrusted) return;
            const {
              swallow: FD,
              continues: sD
            } = kD.onKeyDown(DD, !(0, eD.D)(DD) || (0, Ds.j)() || (0, uF.t)(), lx(DD.code));
            FD && (DD.stopImmediatePropagation(), gx(DD) && DD.preventDefault()), sD && ((0, eD.t)("keyboardMouse"), JD())
          },
          UD = DD => {
            DD.isTrusted && kD.onKeyUp(DD) && (DD.stopImmediatePropagation(), gx(DD) && DD.preventDefault())
          },
          dD = () => {
            kD.forgetKeys()
          };
        window.addEventListener("keydown", sD, !0), window.addEventListener("keyup", UD, !0), window.addEventListener("blur", dD);
        const uD = xD.f.onFrame((DD => {
            const sD = jD.e.getActiveConsumerName(),
              UD = FD(),
              xD = UD ? (0, zD.l)("menuBack") : null,
              dD = null !== sD && "gameplay" !== sD,
              {
                continues: uD,
                back: pD,
                consumeHeld: yD
              } = kD.onPadFrame(DD, dD, xD, (0, eD.j)(DD));
            if (yD) {
              const DD = (0, tD.g)().swapSticks ? "right" : "left";
              jD.e.consumeAllHeld(kD.consumeLeavesMoveStick() ? DD : null)
            }
            pD ? null === UD || void 0 === UD || UD() : uD && JD()
          })),
          pD = (0, Ds.k)(`pressToContinue:${DD}`, (() => kD.blocksGameplay()));
        return {
          setArmed: DD => {
            kD.setArmed(DD)
          },
          dispose: () => {
            window.removeEventListener("keydown", sD, !0), window.removeEventListener("keyup", UD, !0), window.removeEventListener("blur", dD), uD(), pD()
          }
        }
      };
    var Qx = FD(9546),
      Xx = FD(6174),
      wx = FD(5051),
      Wx = FD(11372);
    const Ax = DD => {
        let {
          text: JD
        } = DD;
        return (0, aD.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: JD
        })
      },
      Dd = DD => {
        let {
          label: JD,
          hint: FD,
          options: kD,
          value: UD,
          onChange: xD
        } = DD;
        const {
          t: dD
        } = (0, sD.I)();
        return (0, aD.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, aD.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, aD.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, aD.jsx)("div", {
                className: "SliderText",
                children: JD
              }), FD && (0, aD.jsx)("div", {
                className: "ControllerSettingsHint",
                children: FD
              })]
            }), (0, aD.jsx)(wx.e, {
              options: kD.map((DD => ({
                label: "label" in DD ? DD.label : dD(DD.labelKey),
                value: DD.value
              }))),
              value: UD,
              onChange: DD => {
                xD(DD.value)
              }
            })]
          })
        })
      },
      Jd = DD => {
        let {
          settingKey: JD,
          label: FD,
          range: kD,
          format: sD
        } = DD;
        const UD = (0, tD.o)();
        return (0, aD.jsx)(Qx.f, {
          name: FD,
          min: kD.min,
          max: kD.max,
          step: kD.step,
          padStep: kD.step,
          initValue: UD[JD],
          format: sD,
          onChange: DD => {
            (0, tD.l)({
              [JD]: (0, Wx.B)(DD, kD)
            })
          }
        })
      };
    var Fd = FD(12108),
      kd = FD(12110);
    const sd = DD => DD instanceof DOMException && ("SecurityError" === DD.name || "NotAllowedError" === DD.name),
      Ud = DD => {
        const [JD] = [...DD.controllers].sort(((DD, JD) => kd.m[DD] - kd.m[JD]));
        return kd.l[JD]
      },
      xd = DD => {
        (0, Fd.d)().allowPhoneMotion().catch((JD => {
          DD && sd(JD) ? DD() : console.warn("Could not enable the motion sensor", JD)
        }))
      },
      dd = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      ud = DD => {
        let {
          status: JD
        } = DD;
        const {
          t: FD
        } = (0, sD.I)(), [kD, UD] = (0, YD.useState)(null), xD = `${JD.controllers.join(",")}|${JD.phoneMotion}`;
        (0, YD.useEffect)((() => {
          UD(null)
        }), [xD]);
        const dD = () => {
          (0, Fd.d)().connectController().then((DD => {
            UD(DD > 0 ? "openFailed" : null)
          })).catch((DD => {
            sd(DD) ? UD("needsClick") : console.warn("Could not connect motion controller", DD)
          }))
        };
        if (JD.hidSupported) {
          let DD = FD("controller:settingsGyroConnectHint");
          return "needsClick" === kD ? DD = FD("controller:settingsGyroConnectNeedsClick") : "openFailed" === kD ? DD = FD("controller:settingsGyroOpenFailed") : JD.controllers.length > 0 && (DD = FD("controller:settingsGyroConnected", {
            name: Ud(JD)
          })), (0, aD.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, aD.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, aD.jsx)("div", {
                className: "ControllerSettingsHint",
                children: DD
              }), (0, aD.jsx)(Kx.h, {
                onClick: dD,
                children: FD("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === JD.phoneMotion) return (0, aD.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, aD.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === kD && (0, aD.jsx)("div", {
              className: "ControllerSettingsHint",
              children: FD("controller:settingsGyroAllowNeedsTap")
            }), (0, aD.jsx)(Kx.h, {
              onClick: () => {
                xd((() => {
                  UD("needsTap")
                }))
              },
              children: FD("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const uD = dd[JD.phoneMotion];
        return uD ? (0, aD.jsx)("div", {
          className: "ControllerSettingsHint",
          children: FD(uD)
        }) : null
      },
      pd = () => {
        const {
          t: DD
        } = (0, sD.I)(), JD = (0, tD.o)(), FD = (0, Fd.g)(), kD = (0, eD.A)(), UD = !FD.hidSupported && FD.phoneSupported && !FD.padConnected, xD = (FD.hidSupported || FD.phoneSupported) && !UD, dD = (0, zD.l)("pause");
        return (0, aD.jsxs)(aD.Fragment, {
          children: [(0, aD.jsx)(Ax, {
            text: DD("controller:settingsGyro")
          }), UD && (0, aD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD("controller:settingsGyroPhoneNeedsController")
          }), !xD && !UD && (0, aD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD(FD.hidBlocked || FD.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), xD && (0, aD.jsx)(Qx.d, {
            label: DD(FD.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: JD.gyroAiming,
            onClick: DD => {
              var JD, FD;
              (0, tD.l)({
                gyroAiming: DD
              });
              const kD = null === (JD = null === (FD = navigator.userActivation) || void 0 === FD ? void 0 : FD.isActive) || void 0 === JD || JD;
              if (!DD || !kD) return;
              const sD = (0, Fd.d)(),
                UD = sD.getStatus();
              UD.hidSupported ? sD.connectControllerIfNoneGranted().catch((DD => {
                console.warn("Motion controller picker unavailable", DD)
              })) : "needsPermission" === UD.phoneMotion && xd()
            },
            circleInfoText: DD(FD.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), xD && FD.hidSupported && (0, aD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD("controller:settingsGyroSteamHint")
          }), xD && JD.gyroAiming && (0, aD.jsxs)(aD.Fragment, {
            children: [(0, aD.jsx)(ud, {
              status: FD
            }), (0, aD.jsx)(Jd, {
              settingKey: "gyroSensitivity",
              label: DD("controller:settingsGyroSensitivity"),
              range: Wx.Z,
              format: Wx.R
            }), (0, aD.jsx)(Dd, {
              label: DD("controller:settingsGyroActivation"),
              hint: "aiming" === JD.gyroActivation && (0, aD.jsx)(Xx.b, {
                text: DD("controller:settingsGyroAimingHint", {
                  button: Xx.d
                }),
                glyph: (0, zD.l)("use")
              }),
              options: Wx.Y,
              value: JD.gyroActivation,
              onChange: DD => {
                (0, tD.l)({
                  gyroActivation: DD
                })
              }
            }), "button" === JD.gyroActivation && (0, aD.jsx)(Dd, {
              label: DD("controller:settingsGyroButton"),
              hint: DD("controller:settingsGyroButtonHint"),
              options: Wx.x.filter((DD => DD !== dD || DD === JD.gyroButton)).map((DD => ({
                label: qs(kD, DD),
                value: DD
              }))),
              value: JD.gyroButton,
              onChange: DD => {
                (0, tD.l)({
                  gyroButton: DD
                })
              }
            })]
          })]
        })
      };
    var zd = FD(2114);
    const jd = () => {
      const {
        t: DD
      } = (0, sD.I)(), JD = (0, tD.o)(), FD = (0, eD.A)();
      return (0, aD.jsxs)(aD.Fragment, {
        children: [(0, aD.jsx)(Ax, {
          text: DD("controller:settingsAccessibility")
        }), (0, aD.jsx)(Qx.d, {
          label: DD("controller:settingsSwapConfirmBack"),
          checked: (0, zD.K)(JD.swapConfirmBack, FD),
          onClick: DD => {
            (0, tD.l)({
              swapConfirmBack: DD === (0, zD.K)(null, FD) ? null : DD
            }), zd.h.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: DD("controller:settingsSwapConfirmBackInfo")
        }), (0, aD.jsx)(Dd, {
          label: DD("controller:settingsButtonRepeat"),
          hint: DD("controller:settingsButtonRepeatHint"),
          options: Wx.u,
          value: JD.buttonRepeat,
          onChange: DD => {
            (0, tD.l)({
              buttonRepeat: DD
            })
          }
        }), (0, aD.jsx)(Dd, {
          label: DD("controller:settingsTapHoldTime"),
          hint: DD("controller:settingsTapHoldTimeHint"),
          options: Wx.tb,
          value: JD.tapHoldTime,
          onChange: DD => {
            (0, tD.l)({
              tapHoldTime: DD
            })
          }
        }), (0, aD.jsx)(Dd, {
          label: DD("controller:settingsEmoteButton"),
          hint: DD("wheel" === JD.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Wx.K,
          value: JD.emoteButton,
          onChange: DD => {
            (0, tD.l)({
              emoteButton: DD
            })
          }
        }), (0, aD.jsx)(Dd, {
          label: DD("controller:settingsAttackMode"),
          hint: DD("toggle" === JD.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Wx.q,
          value: JD.attackMode,
          onChange: DD => {
            (0, tD.l)({
              attackMode: DD
            })
          }
        }), (0, aD.jsx)(Qx.d, {
          label: DD("controller:settingsLargePointer"),
          checked: JD.largePointer,
          onClick: DD => {
            (0, tD.l)({
              largePointer: DD
            })
          },
          circleInfoText: DD("controller:settingsLargePointerInfo")
        })]
      })
    };
    var td = FD(12112);
    const ed = new class {
        constructor(DD) {
          this.router = DD, this.current = null
        }
        claim(DD, JD) {
          const FD = this.current;
          FD && (this.current = null, FD.release(), FD.onTakenOver());
          const kD = this.router.register({
              ...DD,
              name: "capture"
            }),
            sD = {
              release: kD,
              onTakenOver: JD
            };
          return this.current = sD, () => {
            this.current === sD && (this.current = null), kD()
          }
        }
      }(jD.e),
      yd = DD => {
        (0, YD.useEffect)((() => {
          if (!DD) return;
          const JD = DD();
          let FD = !1;
          const kD = () => {
              FD || (FD = !0, JD.onEnd())
            },
            sD = ed.claim({
              isActive: () => !FD,
              onFrame: DD => {
                JD.onFrame(DD, kD)
              }
            }, kD),
            UD = void 0 === JD.timeoutMs ? void 0 : window.setTimeout(kD, JD.timeoutMs),
            xD = DD => {
              "Escape" === DD.key && (DD.preventDefault(), DD.stopPropagation(), kD())
            };
          return window.addEventListener("keydown", xD, !0), () => {
            FD = !0, sD(), window.clearTimeout(UD), window.removeEventListener("keydown", xD, !0)
          }
        }), [DD])
      },
      hd = DD => {
        let {
          row: JD,
          capturing: FD,
          onCapture: kD,
          holdFillRef: UD,
          onRebind: xD,
          swapped: dD
        } = DD;
        const {
          t: uD
        } = (0, sD.I)();
        if ("fixed" === JD.kind) return (0, aD.jsx)(ZU.e, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, aD.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, aD.jsx)("div", {
              className: "ControlName",
              children: uD(JD.labelKey)
            }), (0, aD.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, aD.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, aD.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, aD.jsx)(Is, {
                    glyph: "move" === JD.stick ? (0, zD.t)() : (0, zD.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: pD
        } = JD, jD = (0, zD.l)(pD), tD = (0, zD.n)(pD), eD = jD !== tD && (0, zD.d)(pD, tD);
        return (0, aD.jsxs)(ZU.e, {
          level: 2,
          surface: "panel",
          className: ND()("ControlRow PadControlRow", {
            Capturing: FD
          }),
          children: [(0, aD.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, aD.jsx)("div", {
              className: "ControlName",
              children: uD(Wx.j[pD])
            }), (0, aD.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!FD && (0, aD.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, aD.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    kD(pD)
                  },
                  children: (0, aD.jsx)(Is, {
                    glyph: jD
                  })
                }), eD && (0, aD.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: uD("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    xD(pD, tD)
                  },
                  children: (0, aD.jsx)(ix.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), FD && (0, aD.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, aD.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, aD.jsx)("span", {
                    children: uD("controller:settingsCapturePrompt")
                  }), (0, aD.jsx)("div", {
                    ref: UD,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, aD.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    kD(null)
                  },
                  children: "\xd7"
                })]
              }), FD && (0, aD.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, aD.jsx)(Xx.b, {
                  text: uD((0, zD.d)(pD, (0, zD.l)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Xx.d
                  }),
                  glyph: (0, zD.l)("menuBack")
                })
              })]
            })]
          }), dD.map((DD => (0, aD.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, aD.jsx)(Xx.b, {
              text: uD("controller:settingsSwapNotice", {
                action: uD(Wx.j[DD]),
                button: Xx.d
              }),
              glyph: (0, zD.l)(DD)
            })
          }, DD))), FD && (0, aD.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Wx.z}ms`
            }
          })]
        })
      },
      rd = [],
      Gd = DD => {
        let {
          layoutSetting: JD
        } = DD;
        const {
          t: FD
        } = (0, sD.I)(), kD = (0, tD.o)();
        (0, eD.A)();
        const UD = (0, YD.useRef)(null),
          [xD, dD] = (0, YD.useState)(null),
          uD = (0, YD.useCallback)(((DD, JD) => {
            const FD = (0, tD.g)().bindings;
            (0, zD.F)(DD, JD);
            const kD = (0, zD.v)(FD, DD);
            dD(kD.length > 0 ? {
              action: DD,
              swapped: kD
            } : null)
          }), []),
          [pD, hD] = ((DD, JD) => {
            const [FD, kD] = (0, YD.useState)(null), sD = (0, YD.useMemo)((() => FD ? () => {
              const sD = (0, zD.l)("menuBack"),
                UD = new Wx.d(sD, (0, zD.l)("menuConfirm"), (DD => (0, zD.d)(FD, DD)));
              return {
                onFrame: (kD, xD) => {
                  var dD;
                  const uD = kD.frame.timestampMs,
                    pD = UD.update({
                      ...kD,
                      isDown: DD => (0, yD.G)(kD.frame.values, DD)
                    }, uD);
                  null === (dD = DD.current) || void 0 === dD || dD.style.setProperty("width", 100 * UD.getBindHoldProgress(uD) + "%"), pD && ("bind" === pD.kind ? (jD.e.consumeButton(pD.button), JD(FD, pD.button)) : jD.e.consumeButton(sD), xD())
                },
                onEnd: () => {
                  kD(null)
                },
                timeoutMs: Wx.z
              }
            } : null), [FD, DD, JD]);
            return yd(sD), [FD, kD]
          })(UD, uD),
          rD = DD => {
            DD && dD(null), hD(DD)
          };
        (0, YD.useEffect)((() => {
          if (!xD) return;
          const DD = window.setTimeout((() => {
            dD(null)
          }), Wx.rb);
          return () => {
            window.clearTimeout(DD)
          }
        }), [xD]);
        const GD = !kD.swapSticks && 0 === Object.keys(kD.bindings).length;
        return (0, aD.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, aD.jsx)("div", {
            className: "SliderText",
            children: FD("controller:settingsRemap")
          }), (0, aD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FD("controller:settingsRemapHint")
          }), (0, aD.jsx)(Kx.S, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: GD,
            onClick: () => {
              rD(null), dD(null), (0, zD.H)()
            },
            children: FD("controller:settingsResetAll")
          }), JD, Wx.ob.map(((DD, JD) => (0, aD.jsx)(td.c, {
            title: FD(DD.titleKey),
            defaultOpen: 0 === JD,
            children: DD.rows.map((DD => (0, aD.jsx)(hd, {
              row: DD,
              capturing: "action" === DD.kind && DD.action === pD,
              onCapture: rD,
              holdFillRef: UD,
              onRebind: uD,
              swapped: "action" === DD.kind && (null === xD || void 0 === xD ? void 0 : xD.action) === DD.action ? xD.swapped : rd
            }, "action" === DD.kind ? DD.action : DD.labelKey)))
          }, DD.titleKey)))]
        })
      },
      Bd = DD => {
        let {
          deadzone: JD,
          dotRef: FD,
          labelKey: kD
        } = DD;
        const {
          t: UD
        } = (0, sD.I)();
        return (0, aD.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, aD.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, aD.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * JD + "%",
                height: 100 * JD + "%"
              }
            }), (0, aD.jsx)("div", {
              ref: FD,
              className: "ControllerTesterDot"
            })]
          }), (0, aD.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: UD(kD)
          })]
        })
      },
      Ld = (DD, JD, FD, kD) => {
        var sD;
        DD && (DD.style.left = 50 + 50 * Math.max(-1, Math.min(1, JD.x)) + "%", DD.style.top = 50 + 50 * Math.max(-1, Math.min(1, JD.y)) + "%", null === (sD = DD.parentElement) || void 0 === sD || sD.classList.toggle("Active", kD || Math.hypot(JD.x, JD.y) > FD))
      },
      Sd = DD => {
        const JD = {
            deadzone: DD.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          FD = {
            deadzone: DD.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return DD.swapSticks ? {
          left: FD,
          right: JD
        } : {
          left: JD,
          right: FD
        }
      },
      fd = () => {
        const {
          t: DD
        } = (0, sD.I)(), JD = (() => {
          const [DD, JD] = (0, YD.useState)((() => xD.f.getActivePad()));
          return (0, Bs.f)(xD.b, (() => {
            JD(xD.f.getActivePad())
          })), DD
        })(), FD = Sd((0, tD.o)()), kD = (0, YD.useRef)(null), UD = (0, YD.useRef)(null), dD = (0, YD.useRef)([]), uD = (0, YD.useRef)(null), pD = (0, YD.useRef)(null), [eD, hD] = (DD => {
          const [JD, FD] = (0, YD.useState)(!1), kD = (0, YD.useMemo)((() => JD ? () => {
            const JD = (0, zD.l)("menuBack"),
              kD = new Wx.g;
            return {
              onFrame: (FD, sD) => {
                var UD;
                const xD = kD.update({
                  pressed: FD.wasPressed(JD),
                  held: FD.isHeld(JD)
                }, FD.frame.timestampMs);
                null === (UD = DD.current) || void 0 === UD || UD.style.setProperty("width", 100 * xD + "%"), xD >= 1 && (jD.e.consumeButton(JD), sD())
              },
              onEnd: () => {
                FD(!1)
              }
            }
          } : null), [JD, DD]);
          return yd(kD), [JD, FD]
        })(UD);
        (0, YD.useEffect)((() => {
          const DD = DD => {
            for (const FD of yD.S) {
              const JD = (0, yD.m)(FD),
                kD = dD.current[JD];
              if (!kD) continue;
              const sD = DD.values[JD];
              kD.classList.toggle("Pressed", sD >= yD.w), (0, yD.I)(JD) && kD.style.setProperty("--trigger-fill", `${Math.round(100*sD)}%`)
            }
            const JD = Sd((0, tD.g)());
            Ld(uD.current, DD.leftStick, JD.left.deadzone, DD.values[(0, yD.m)("LS")] >= yD.w), Ld(pD.current, DD.rightStick, JD.right.deadzone, DD.values[(0, yD.m)("RS")] >= yD.w)
          };
          return JD || DD((0, yD.u)()), xD.f.onFrame(DD)
        }), [JD]), (0, YD.useEffect)((() => {
          JD || hD(!1)
        }), [JD, hD]), (0, YD.useEffect)((() => {
          var DD;
          eD && (null === (DD = kD.current) || void 0 === DD || DD.scrollIntoView({
            block: "nearest"
          }))
        }), [eD]);
        const rD = Wx.kb.find((DD => DD.value === (null === JD || void 0 === JD ? void 0 : JD.family)));
        return (0, aD.jsxs)("div", {
          ref: kD,
          className: ND()("SettingBox ControllerTester", {
            Testing: eD
          }),
          children: [(0, aD.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, aD.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [JD && (0, aD.jsx)("div", {
                children: DD("controller:settingsTesterFamily", {
                  family: rD ? DD(rD.labelKey) : JD.family
                })
              }), JD && (0, aD.jsx)("div", {
                className: "ControllerTesterPadId",
                children: JD.id
              }), !JD && (0, aD.jsx)("div", {
                children: DD("controller:settingsTesterNoPad")
              })]
            }), (JD || eD) && (0, aD.jsx)(Kx.h, {
              className: "ControllerTesterToggle",
              onClick: () => {
                hD(!eD)
              },
              children: DD(eD ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), JD && !eD && (0, aD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD("controller:settingsTesterHint")
          }), eD && (0, aD.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, aD.jsx)(Xx.b, {
              text: DD("controller:settingsTesterTesting", {
                button: Xx.d
              }),
              glyph: (0, zD.l)("menuBack")
            }), (0, aD.jsx)("div", {
              ref: UD,
              className: "ControllerTesterExitFill"
            })]
          }), (0, aD.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, aD.jsx)(Bd, {
              deadzone: FD.left.deadzone,
              dotRef: uD,
              labelKey: FD.left.labelKey
            }), (0, aD.jsx)("div", {
              className: "ControllerTesterButtons",
              children: yD.S.map((DD => {
                const FD = (0, yD.m)(DD);
                return (0, aD.jsx)(ZU.e, {
                  level: 2,
                  ref: DD => {
                    dD.current[FD] = DD
                  },
                  className: (0, yD.I)(FD) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, aD.jsx)(Is, {
                    glyph: DD,
                    family: null === JD || void 0 === JD ? void 0 : JD.family
                  })
                }, DD)
              }))
            }), (0, aD.jsx)(Bd, {
              deadzone: FD.right.deadzone,
              dotRef: pD,
              labelKey: FD.right.labelKey
            })]
          })]
        })
      },
      nd = (0, YD.memo)((function() {
        const {
          t: DD
        } = (0, sD.I)(), JD = (0, tD.o)(), [FD, kD] = (0, YD.useState)(!1);
        return (0, YD.useEffect)((() => {
          if (!FD) return;
          const DD = window.setTimeout((() => {
            kD(!1)
          }), Wx.rb);
          return () => {
            window.clearTimeout(DD)
          }
        }), [FD]), (0, aD.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, aD.jsx)(Ax, {
            text: DD("controller:settingsLook")
          }), (0, aD.jsx)(Jd, {
            settingKey: "lookSensitivityX",
            label: DD("controller:settingsLookSensitivityX"),
            range: Wx.pb,
            format: Wx.V
          }), (0, aD.jsx)(Jd, {
            settingKey: "lookSensitivityY",
            label: DD("controller:settingsLookSensitivityY"),
            range: Wx.pb,
            format: Wx.V
          }), (0, aD.jsx)(Jd, {
            settingKey: "aimLookSensitivity",
            label: DD("controller:settingsAimLookSensitivity"),
            range: Wx.m,
            format: Wx.V
          }), (0, aD.jsx)(Dd, {
            label: DD("controller:settingsLookCurve"),
            hint: DD("controller:settingsLookCurveHint"),
            options: Wx.gb,
            value: JD.lookCurve,
            onChange: DD => {
              (0, tD.l)({
                lookCurve: DD
              })
            }
          }), (0, aD.jsx)(Qx.d, {
            label: DD("controller:settingsInvertLookX"),
            checked: JD.invertLookX,
            onClick: DD => {
              (0, tD.l)({
                invertLookX: DD
              })
            }
          }), (0, aD.jsx)(Qx.d, {
            label: DD("controller:settingsInvertLookY"),
            checked: JD.invertLookY,
            onClick: DD => {
              (0, tD.l)({
                invertLookY: DD
              })
            }
          }), (0, aD.jsx)(Jd, {
            settingKey: "lookDeadzone",
            label: DD("controller:settingsLookDeadzone"),
            range: Wx.G,
            format: Wx.O
          }), (0, aD.jsx)(pd, {}), (0, aD.jsx)(Ax, {
            text: DD("controller:settingsMovement")
          }), (0, aD.jsx)(Jd, {
            settingKey: "moveDeadzone",
            label: DD("controller:settingsMoveDeadzone"),
            range: Wx.G,
            format: Wx.O
          }), (0, aD.jsx)(Qx.d, {
            label: DD("controller:settingsAutoSprint"),
            checked: JD.autoSprint,
            onClick: DD => {
              (0, tD.l)({
                autoSprint: DD
              })
            },
            circleInfoText: DD("controller:settingsAutoSprintInfo")
          }), (0, aD.jsx)(Dd, {
            label: DD("controller:settingsSneak"),
            options: Wx.qb,
            value: JD.sneakMode,
            onChange: DD => {
              (0, tD.l)({
                sneakMode: DD
              })
            }
          }), (0, aD.jsx)(Ax, {
            text: DD("controller:settingsButtons")
          }), (0, aD.jsx)(Dd, {
            label: DD("controller:settingsPromptFamily"),
            options: Wx.kb,
            value: JD.promptFamily,
            onChange: DD => {
              (0, tD.l)({
                promptFamily: DD
              })
            }
          }), (0, aD.jsx)(Qx.d, {
            label: DD("controller:settingsHideButtonHints"),
            checked: JD.hideButtonHints,
            onClick: DD => {
              (0, tD.l)({
                hideButtonHints: DD
              })
            }
          }), (0, aD.jsx)(Qx.d, {
            label: DD("controller:settingsVibration"),
            checked: JD.vibration,
            onClick: DD => {
              (0, tD.l)({
                vibration: DD
              }), DD && ds("preview")
            }
          }), (0, aD.jsx)(Jd, {
            settingKey: "cursorSpeed",
            label: DD("controller:settingsCursorSpeed"),
            range: Wx.F,
            format: Wx.V
          }), (0, aD.jsx)(Qx.d, {
            label: DD("controller:settingsCursorMagnetism"),
            checked: JD.cursorMagnetism,
            onClick: DD => {
              (0, tD.l)({
                cursorMagnetism: DD
              })
            }
          }), (0, aD.jsx)(Qx.d, {
            label: DD("controller:settingsMenuBackToCategories"),
            checked: JD.menuBackToCategories,
            onClick: DD => {
              (0, tD.l)({
                menuBackToCategories: DD
              })
            }
          }), (0, aD.jsx)(Gd, {
            layoutSetting: (0, aD.jsxs)(aD.Fragment, {
              children: [zD.h.map((FD => (0, aD.jsx)(Qx.d, {
                label: DD(Wx.bb[FD]),
                checked: (0, zD.C)(FD, JD),
                onClick: DD => {
                  kD(!(0, zD.O)(FD, DD))
                }
              }, FD))), FD && (0, aD.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: DD("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, aD.jsx)(jd, {}), (0, aD.jsx)(Ax, {
            text: DD("controller:settingsAlternatives")
          }), (0, aD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD("controller:settingsAlternativesHint")
          }), (0, aD.jsx)(Dd, {
            label: DD("controller:settingsMenuNavigation"),
            hint: DD("controller:settingsMenuNavigationHint"),
            options: Wx.hb,
            value: JD.menuNavigation,
            onChange: DD => {
              (0, tD.l)({
                menuNavigation: DD
              })
            }
          }), (0, aD.jsx)(Dd, {
            label: DD("controller:settingsInventoryNavigation"),
            hint: DD("controller:settingsInventoryNavigationHint"),
            options: Wx.$,
            value: JD.inventoryNavigation,
            onChange: DD => {
              (0, tD.l)({
                inventoryNavigation: DD
              })
            }
          }), (0, aD.jsx)(Dd, {
            label: DD("controller:settingsQuickChat"),
            hint: DD("controller:settingsQuickChatHint"),
            options: Wx.nb,
            value: JD.quickChat,
            onChange: DD => {
              (0, tD.l)({
                quickChat: DD
              })
            }
          }), (0, aD.jsx)(Dd, {
            label: DD("controller:settingsLeaderboardButton"),
            hint: DD("controller:settingsLeaderboardButtonHint"),
            options: Wx.db,
            value: JD.leaderboardButton,
            onChange: DD => {
              (0, tD.l)({
                leaderboardButton: DD
              })
            }
          }), (0, aD.jsx)(Ax, {
            text: DD("controller:settingsTester")
          }), (0, aD.jsx)(fd, {})]
        })
      }));
    (0, sD.e)(kD);
    for (const Zd of (0, UD.s)()) Zd.connected ? xD.f.handleConnectionEvent(Zd) : xD.f.handleDisconnectionEvent(Zd);
    const qd = () => null !== xD.f.getActivePad(),
      Id = () => sF.getState(),
      cd = () => sF.isSteppingSlots(),
      Cd = (DD, JD) => {
        const FD = Ak.getFocused();
        Ak.isActive() && FD && DD.contains(FD) && Ak.setFocus(JD, {
          scroll: !1
        })
      }
  },
  11335: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      e: () => pD
    });
    var kD = FD(1841),
      sD = FD(1837);
    const UD = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      xD = "28de",
      dD = new Set(["1205"]),
      uD = (DD, JD) => {
        const FD = (0, kD.d)(DD);
        if ((null === FD || void 0 === FD ? void 0 : FD.vendor) === xD) return dD.has(FD.product) ? "steamdeck" : "xbox";
        if (FD && UD[FD.vendor]) return UD[FD.vendor];
        if ((0, sD.e)(DD)) return "nintendo";
        const uD = `${DD} ${null!==JD&&void 0!==JD?JD:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(uD) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(uD) ? "nintendo" : /steam deck/.test(uD) ? "steamdeck" : "xbox"
      },
      pD = DD => {
        var JD;
        return (null === (JD = (0, kD.d)(DD)) || void 0 === JD ? void 0 : JD.vendor) === xD
      }
  },
  11385: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => pD,
      f: () => dD
    });
    var kD = FD(11329);
    const sD = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      UD = new Set(["capture", "gameplay"]),
      xD = ["Up", "Down", "Left", "Right"],
      dD = DD => xD.includes(DD),
      uD = .25;
    const pD = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(kD.Q).fill(!1), this.previousHeld = new Array(kD.Q).fill(!1), this.consumedButtons = new Array(kD.Q).fill(!1), this.suppressedReleases = new Array(kD.Q).fill(!1), this.wakeOwned = new Array(kD.Q).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, kD.u)()
      }
      register(DD) {
        return this.consumers.has(DD.name) && console.warn(`Controller consumer "${DD.name}" registered twice; the newer one replaces it.`), this.consumers.set(DD.name, DD), () => {
          var JD;
          this.consumers.get(DD.name) === DD && (this.activeName === DD.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (JD = this.peek) || void 0 === JD ? void 0 : JD.over) === DD.name && (this.peek = null), this.consumers.delete(DD.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(DD) {
        return this.held[(0, kD.m)(DD)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(kD.Q).fill(!1), this.previousHeld = new Array(kD.Q).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, kD.u)()
      }
      dispatch(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = DD, this.previousHeld = this.held, this.held = (0, kD.q)(DD.values, this.previousHeld);
        for (let UD = 0; UD < kD.Q; UD++) this.suppressedReleases[UD] = !this.held[UD] && this.consumedButtons[UD], this.held[UD] || (this.consumedButtons[UD] = !1), this.wakeOwned[UD] && (this.held[UD] ? (this.consumedButtons[UD] = !0, this.wakeOwned[UD] = !1) : DD.values[UD] < kD.P && (this.wakeOwned[UD] = !1));
        Math.hypot(DD.leftStick.x, DD.leftStick.y) < uD && (this.leftStickConsumed = !1), Math.hypot(DD.rightStick.x, DD.rightStick.y) < uD && (this.rightStickConsumed = !1);
        const sD = this.pickActive();
        if ((null === sD || void 0 === sD ? void 0 : sD.name) !== this.activeName) {
          var xD, dD, pD, zD, jD, tD;
          const DD = this.activeName,
            JD = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            FD = null !== (xD = null === sD || void 0 === sD || null === (dD = sD.peek) || void 0 === dD ? void 0 : dD.call(sD)) && void 0 !== xD ? xD : null,
            UD = null === DD && !!FD && !(null === (pD = this.consumers.get(FD.over)) || void 0 === pD || !pD.onPeekFrame),
            uD = FD && (FD.over === DD || UD) ? FD : null,
            eD = null !== this.peek && this.peek.over === (null === sD || void 0 === sD ? void 0 : sD.name) ? this.peek : null;
          this.deactivateCurrent(null !== uD, null !== eD), this.activeName = null !== (zD = null === sD || void 0 === sD ? void 0 : sD.name) && void 0 !== zD ? zD : null, null === DD || this.handOffPending || this.consumeAllHeld();
          const yD = null === (jD = null !== uD && void 0 !== uD ? uD : eD) || void 0 === jD ? void 0 : jD.stick;
          "left" === yD && JD.left ? this.leftStickConsumed = !1 : "right" === yD && JD.right && (this.rightStickConsumed = !1), this.peek = uD, sD || null === DD ? sD && (null === (tD = this.idleResume) || void 0 === tD ? void 0 : tD.name) === sD.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: DD,
            left: JD.left && this.leftStickConsumed,
            right: JD.right && this.rightStickConsumed
          }, sD && (this.idleResume = null);
          for (let sD = 0; sD < kD.Q; sD++) this.previousHeld[sD] && !this.held[sD] && (this.suppressedReleases[sD] = !0)
        }
        var eD, yD;
        (this.handOffPending = !1, sD) && (FD && !UD.has(sD.name) && this.consumeWakePress(sD), sD.onFrame(this.buildInput(DD, JD, FD)), this.peek && (null === (eD = this.consumers.get(this.peek.over)) || void 0 === eD || null === (yD = eD.onPeekFrame) || void 0 === yD || yD.call(eD, this.buildInput(DD, JD, !1, this.peek.stick))))
      }
      consumeWakePress(DD) {
        for (let sD = 0; sD < kD.Q; sD++) {
          var JD, FD;
          const UD = kD.S[sD];
          (null !== (JD = null === (FD = DD.wakePressActs) || void 0 === FD ? void 0 : FD.call(DD, UD)) && void 0 !== JD ? JD : xD.includes(UD)) || (this.held[sD] ? this.consumedButtons[sD] = !0 : this.lastFrame.values[sD] >= kD.L && (this.wakeOwned[sD] = !0))
        }
      }
      pickActive() {
        for (const DD of sD) {
          const JD = this.consumers.get(DD);
          if (JD && JD.isActive()) return JD
        }
        return null
      }
      deactivateCurrent() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var FD, kD, sD, UD;
        this.activeName && (null === (FD = this.consumers.get(this.activeName)) || void 0 === FD || null === (kD = FD.onDeactivate) || void 0 === kD || kD.call(FD, DD));
        this.peek && !JD && (null === (sD = this.consumers.get(this.peek.over)) || void 0 === sD || null === (UD = sD.onDeactivate) || void 0 === UD || UD.call(sD, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let sD = 0; sD < kD.Q; sD++) this.held[sD] && (this.consumedButtons[sD] = !0);
        const {
          leftStick: JD,
          rightStick: FD
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== DD && (this.leftStickConsumed || Math.hypot(JD.x, JD.y) >= uD), this.rightStickConsumed = "right" !== DD && (this.rightStickConsumed || Math.hypot(FD.x, FD.y) >= uD)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(DD) {
        const JD = (0, kD.m)(DD);
        this.held[JD] && (this.consumedButtons[JD] = !0)
      }
      buildInput(DD, JD, FD, sD) {
        const UD = this.held,
          xD = this.previousHeld,
          dD = sD ? new Array(kD.Q).fill(!0) : [...this.consumedButtons],
          uD = sD ? dD : [...this.suppressedReleases],
          pD = !this.leftStickConsumed && (!sD || "left" === sD),
          zD = !this.rightStickConsumed && (!sD || "right" === sD);
        return {
          frame: DD,
          dtMs: JD,
          isHeld: DD => {
            const JD = (0, kD.m)(DD);
            return UD[JD] && !dD[JD]
          },
          wasPressed: DD => {
            const JD = (0, kD.m)(DD);
            return UD[JD] && !xD[JD] && !dD[JD]
          },
          wasReleased: DD => {
            const JD = (0, kD.m)(DD);
            return !UD[JD] && xD[JD] && !uD[JD]
          },
          value: JD => {
            const FD = (0, kD.m)(JD);
            return dD[FD] ? 0 : DD.values[FD]
          },
          leftStick: pD ? DD.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: zD ? DD.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: FD
        }
      }
    }
  },
  11367: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD.e,
      e: () => tD.i,
      g: () => ZD,
      k: () => VD,
      l: () => bD,
      o: () => TD
    });
    var kD = FD(66),
      sD = FD(1055),
      UD = FD(22),
      xD = FD(1855),
      dD = FD(27),
      uD = FD(11369),
      pD = FD(11329),
      zD = FD(11364),
      jD = FD(11323),
      tD = FD(2705),
      eD = FD(11372);
    const yD = {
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
      hD = "controllerSettings",
      rD = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      GD = ["auto", ...uD.b],
      BD = DD => JD => "number" === typeof JD && Number.isFinite(JD) ? (0, eD.B)(JD, DD) : void 0,
      LD = DD => "boolean" === typeof DD ? DD : void 0,
      SD = DD => JD => (0, sD.g)(DD, JD) ? JD : void 0,
      fD = {
        lookSensitivityX: BD(eD.pb),
        lookSensitivityY: BD(eD.pb),
        aimLookSensitivity: BD(eD.m),
        invertLookX: LD,
        invertLookY: LD,
        lookCurve: SD(pD.K),
        lookDeadzone: BD(eD.G),
        moveDeadzone: BD(eD.G),
        swapSticks: LD,
        autoSprint: LD,
        sneakMode: SD(["toggle", "hold"]),
        tapHoldTime: SD(["short", "medium", "long"]),
        attackMode: SD(["hold", "toggle"]),
        promptFamily: SD(GD),
        hideButtonHints: LD,
        vibration: LD,
        cursorSpeed: BD(eD.F),
        cursorMagnetism: LD,
        buttonRepeat: SD(pD.p),
        largePointer: LD,
        menuBackToCategories: LD,
        swapConfirmBack: LD,
        menuNavigation: SD(["hybrid", "focus", "cursor"]),
        inventoryNavigation: SD(["hybrid", "slot", "cursor"]),
        quickChat: SD(["wheel", "off"]),
        leaderboardButton: SD(["shop", "leaderboard"]),
        gyroAiming: LD,
        gyroSensitivity: BD(eD.Z),
        gyroActivation: SD(["always", "aiming", "button"]),
        gyroButton: SD(pD.S),
        emoteButton: SD(["tapHold", "wheel"])
      },
      nD = [{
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
      qD = DD => {
        const JD = {};
        if ("object" !== typeof DD || null === DD) return JD;
        for (const [FD, kD] of Object.entries(DD)) Object.prototype.hasOwnProperty.call(zD.j, FD) && (0, sD.g)(pD.S, kD) && (JD[FD] = kD);
        return JD
      },
      ID = DD => {
        const JD = {};
        for (const FD of Object.keys(yD))("bindings" === FD ? Object.keys(DD.bindings).length > 0 : DD[FD] !== yD[FD]) && (JD[FD] = DD[FD]);
        0 !== Object.keys(JD).length ? dD.h.setItem(hD, JD) : dD.h.removeItem(hD)
      };
    let cD = (() => {
        const DD = dD.h.getItem(hD),
          JD = (DD => {
            const JD = "object" === typeof DD && null !== DD ? DD : {},
              FD = {
                ...yD,
                bindings: qD(JD.bindings)
              };
            for (const sD of Object.keys(fD)) {
              const DD = fD[sD](JD[sD]);
              void 0 !== DD && (FD[sD] = DD)
            }
            const kD = Object.keys(JD).filter((DD => !!Object.prototype.hasOwnProperty.call(yD, DD) && ("bindings" === DD ? "object" !== typeof JD.bindings || null === JD.bindings || Object.keys(JD.bindings).length !== Object.keys(FD.bindings).length : FD[DD] !== JD[DD])));
            return kD.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${kD.join(", ")}`), FD
          })(DD);
        return null !== DD && void 0 !== DD && ID(JD), JD
      })(),
      CD = {
        ...cD,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const DD = {},
            JD = new URLSearchParams(window.location.search);
          for (const {
              param: FD,
              key: kD
            }
            of nD) {
            const sD = fD[kD](JD.get(FD));
            void 0 !== sD && (DD[kD] = sD)
          }
          return DD
        })()
      };
    const ZD = () => CD,
      VD = () => {
        var DD, JD;
        const FD = ZD().promptFamily;
        return "auto" !== FD ? FD : null !== (DD = null === (JD = jD.f.getActivePad()) || void 0 === JD ? void 0 : JD.family) && void 0 !== DD ? DD : "xbox"
      },
      bD = DD => {
        const JD = CD;
        cD = {
          ...cD,
          ...DD
        }, ID(cD), CD = {
          ...CD,
          ...DD
        }, (DD => {
          UD.h.zj(tD.i, CD), rD.some((JD => DD[JD] !== CD[JD])) && UD.h.zj(tD.e, CD)
        })(JD)
      },
      TD = () => {
        const [DD, JD] = (0, kD.useState)(CD);
        return (0, xD.f)(tD.i, JD), DD
      }
  },
  11833: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD
    });
    const kD = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      sD = DD => kD.has(DD)
  },
  11323: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD.d,
      f: () => rD
    });
    var kD = FD(11329),
      sD = FD(11335);
    const UD = .1,
      xD = .3;
    class dD {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(DD, JD) {
        const FD = null === this.lastMs ? 0 : Math.min(Math.max(0, JD - this.lastMs), 100);
        this.lastMs = JD;
        const kD = Math.hypot(DD.x, DD.y);
        if (kD >= xD) return this.anchor = null, void(this.returning = !0);
        kD >= UD || (this.returning = !1);
        const sD = this.anchor;
        if (!sD || Math.hypot(DD.x - sD.x, DD.y - sD.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: DD.x,
          y: DD.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += FD, this.steadyMs < 1e3) return;
        const dD = Math.max(kD, Math.hypot(sD.x, sD.y));
        dD < UD ? this.deadzone = 0 : this.returning && (this.deadzone = dD + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(DD) {
        return Math.hypot(DD.x, DD.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : DD
      }
    }
    var uD = FD(11342),
      pD = FD(1829),
      zD = FD(1837),
      jD = FD(11348),
      tD = FD(2705);
    const eD = xD,
      yD = DD => {
        const JD = new Array(kD.Q).fill(0);
        for (let FD = 0; FD < kD.Q && FD < DD.buttons.length; FD++) {
          const sD = DD.buttons[FD];
          JD[FD] = sD.pressed && !(0, kD.I)(FD) ? Math.max(sD.value, kD.w) : sD.value
        }
        return JD
      },
      hD = (DD, JD) => {
        var FD, kD;
        return {
          x: null !== (FD = DD.axes[JD]) && void 0 !== FD ? FD : 0,
          y: null !== (kD = DD.axes[JD + 1]) && void 0 !== kD ? kD : 0
        }
      };
    const rD = new class {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uD.e;
        this.readGamepads = DD, this.requireTrustedPads = JD, this.nativeReader = FD, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = DD => {
          DD.isTrusted && this.trustedIndices.add(DD.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = DD => {
          this.trustedIndices.delete(DD.gamepad.index)
        }, this.Yj = DD => {
          if (this.rafId = 0, !this.running) return;
          const JD = 0 === this.lastTimestampMs ? 16 : Math.min(100, DD - this.lastTimestampMs);
          this.lastTimestampMs = DD;
          try {
            this.poll(DD, JD)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Yj))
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
      onFrame(DD) {
        return this.frameListeners.add(DD), () => {
          this.frameListeners.delete(DD)
        }
      }
      onActivePadChanged(DD) {
        return this.connectionListeners.add(DD), () => {
          this.connectionListeners.delete(DD)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(DD) {
        return this.connectedListeners.add(DD), () => {
          this.connectedListeners.delete(DD)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const DD = this.readPads()[this.activeInfo.index],
          JD = DD ? this.readPad(DD) : null;
        return JD && JD.id === this.activeInfo.id ? DD : null
      }
      poll(DD, JD) {
        var FD, sD;
        const UD = this.readPads();
        let xD = null,
          uD = !1;
        const pD = [],
          zD = Math.max(UD.length, this.slots.length);
        for (let LD = 0; LD < zD; LD++) {
          var jD;
          const JD = LD < UD.length ? UD[LD] : null,
            FD = JD ? this.readPad(JD) : null;
          if (!FD || !FD.connected || !this.isUsable(FD)) {
            this.slots[LD] = null;
            continue
          }
          let sD = this.slots[LD];
          sD && sD.id === FD.id || (sD = {
            id: FD.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new dD,
            rightRest: new dD
          }, this.slots[LD] = sD);
          const zD = hD(FD, 0),
            tD = hD(FD, 2);
          !sD.leftSettled && Math.hypot(zD.x, zD.y) < eD && (sD.leftSettled = !0), !sD.rightSettled && Math.hypot(tD.x, tD.y) < eD && (sD.rightSettled = !0), sD.leftRest.observe(zD, DD), sD.rightRest.observe(tD, DD);
          const rD = yD(FD),
            GD = (0, kD.q)(rD, sD.held),
            BD = sD.held,
            SD = GD.map(((DD, JD) => DD && !BD[JD]));
          sD.held = GD;
          const fD = {
            pad: FD,
            slot: sD,
            values: rD
          };
          LD === (null === (jD = this.activeInfo) || void 0 === jD ? void 0 : jD.index) && FD.id === this.activeInfo.id ? (xD = fD, uD = SD.includes(!0)) : SD.includes(!0) && pD.push({
            polled: fD,
            rose: SD
          })
        }
        const tD = this.slots.some((DD => null !== DD));
        if (tD !== this.anyPadConnected) {
          this.anyPadConnected = tD;
          for (const DD of this.connectedListeners) DD()
        }
        const rD = null !== (FD = null === (sD = xD) || void 0 === sD ? void 0 : sD.slot.held) && void 0 !== FD ? FD : [],
          GD = uD ? void 0 : pD.find((DD => {
            let {
              rose: JD
            } = DD;
            return JD.some(((DD, JD) => DD && !rD[JD]))
          }));
        if (GD ? (xD = GD.polled, this.setActive(GD.polled.pad)) : this.activeInfo && !xD && this.setActive(null), !xD || !this.activeInfo) return;
        const BD = ((DD, JD) => {
          let {
            pad: FD,
            slot: sD,
            values: UD
          } = DD;
          const xD = (0, kD.u)(JD);
          return xD.values = UD, sD.leftSettled && (xD.leftStick = sD.leftRest.apply(hD(FD, 0))), sD.rightSettled && (xD.rightStick = sD.rightRest.apply(hD(FD, 2))), xD
        })(xD, DD);
        for (const kD of this.frameListeners) kD(BD, JD, this.activeInfo)
      }
      readPad(DD) {
        const JD = this.readSnapshot(DD);
        return JD && (0, zD.i)(JD) ? (0, jD.c)(JD) : JD
      }
      readSnapshot(DD) {
        if (this.nativeReader) try {
          return this.nativeReader(DD)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, uD.g)(DD)
      }
      isUsable(DD) {
        return !(0, pD.e)(DD.id) && ("standard" !== DD.mapping ? (this.warnedNonStandardIds.has(DD.id) || (this.warnedNonStandardIds.add(DD.id), console.warn(`Controller "${DD.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(DD.index))
      }
      setActive(DD) {
        this.activeInfo = DD ? {
          index: DD.index,
          id: DD.id,
          family: (0, sD.d)(DD.id, DD.vendorName)
        } : null;
        for (const JD of this.connectionListeners) JD(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (DD) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", DD)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Yj))
      }
    }(uD.f, !0);
    rD.listenForConnections()
  },
  11848: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD
    });
    const kD = {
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
  11980: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => dD
    });
    var kD = FD(22),
      sD = FD(11969);
    let UD = !1;
    const xD = () => UD,
      dD = DD => {
        DD !== UD && (UD = DD, kD.h.zj(sD.l, UD))
      }
  },
  11971: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      g: () => uD
    });
    var kD = FD(22),
      sD = FD(11969);
    let UD = null,
      xD = 0;
    const dD = () => UD,
      uD = DD => {
        null === DD && null === UD || (UD = null === DD ? null : {
          id: ++xD,
          holdMs: DD
        }, kD.h.zj(sD.p, UD))
      }
  },
  11984: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      f: () => dD
    });
    var kD = FD(22),
      sD = FD(11969);
    let UD = !1;
    const xD = () => UD,
      dD = DD => {
        DD !== UD && (UD = DD, kD.h.zj(sD.s, UD))
      }
  },
  12087: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      f: () => dD
    });
    var kD = FD(22),
      sD = FD(11969);
    let UD = !1;
    const xD = () => UD,
      dD = DD => {
        DD !== UD && (UD = DD, kD.h.zj(sD.u, UD))
      }
  },
  11908: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    class kD {
      constructor() {
        this.downAtMs = null
      }
      update(DD, JD, FD, kD) {
        if (DD) return this.downAtMs = FD, null;
        if (null === this.downAtMs) return null;
        const sD = FD - this.downAtMs >= kD;
        return JD ? sD ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, sD ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  11400: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => jD,
      f: () => tD,
      i: () => dD,
      l: () => LD,
      p: () => BD
    });
    var kD = FD(27),
      sD = FD(11369),
      UD = FD(11329);
    const xD = (() => {
        try {
          return FD(11403)
        } catch {
          return null
        }
      })(),
      dD = [...UD.S, "LeftStick", "RightStick"],
      uD = new Map,
      pD = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      zD = (new Set(Object.values(pD)), {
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
      jD = (DD, JD) => {
        var FD, kD;
        return null !== (FD = null === (kD = zD[pD[DD]]) || void 0 === kD ? void 0 : kD[JD]) && void 0 !== FD ? FD : 1
      },
      tD = (DD, JD) => {
        const FD = `./${pD[DD]}/${JD}.svg`;
        let kD = uD.get(FD);
        return void 0 === kD && (kD = xD ? xD(FD) : "", uD.set(FD, kD)), kD
      },
      eD = new Set,
      yD = [],
      hD = DD => {
        if (!eD.has(DD)) {
          eD.add(DD);
          for (const JD of dD) {
            const FD = tD(DD, JD);
            if (FD) {
              const DD = new Image;
              DD.crossOrigin = "anonymous", DD.src = FD, yD.push(DD)
            }
          }
        }
      },
      rD = "controllerGlyphFamily";
    let GD = null;
    const BD = DD => {
        DD !== GD && (GD = DD, kD.h.setItem(rD, DD), hD(DD))
      },
      LD = () => {
        const DD = kD.h.getItem(rD);
        (0, sD.f)(DD) && DD !== GD && (GD = DD, hD(DD))
      }
  },
  12108: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => ND,
      g: () => aD
    });
    var kD = FD(66),
      sD = FD(22),
      UD = FD(1855),
      xD = FD(11355),
      dD = FD(11323),
      uD = FD(11385),
      pD = FD(11367);
    const zD = {
        x: 0,
        y: 0,
        z: 0
      },
      jD = Math.PI / 180,
      tD = DD => Math.hypot(DD.x, DD.y, DD.z),
      eD = (DD, JD) => ({
        x: DD.x * JD,
        y: DD.y * JD,
        z: DD.z * JD
      }),
      yD = (DD, JD) => ({
        x: DD.x + JD.x,
        y: DD.y + JD.y,
        z: DD.z + JD.z
      }),
      hD = (DD, JD) => ({
        x: DD.x - JD.x,
        y: DD.y - JD.y,
        z: DD.z - JD.z
      }),
      rD = DD => {
        const JD = tD(DD);
        return 0 === JD ? zD : eD(DD, 1 / JD)
      },
      GD = DD => ({
        min: {
          ...DD
        },
        max: {
          ...DD
        }
      }),
      BD = (DD, JD) => ({
        min: {
          x: Math.min(DD.min.x, JD.x),
          y: Math.min(DD.min.y, JD.y),
          z: Math.min(DD.min.z, JD.z)
        },
        max: {
          x: Math.max(DD.max.x, JD.x),
          y: Math.max(DD.max.y, JD.y),
          z: Math.max(DD.max.z, JD.z)
        }
      }),
      LD = (DD, JD) => DD.max.x - DD.min.x <= JD && DD.max.y - DD.min.y <= JD && DD.max.z - DD.min.z <= JD;
    class SD {
      constructor() {
        this.bias = zD, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = zD, this.windowSec = 0
      }
      update(DD) {
        const JD = this.gyroRange ? BD(this.gyroRange, DD.gyro) : GD(DD.gyro),
          FD = DD.accel ? this.accelRange ? BD(this.accelRange, DD.accel) : GD(DD.accel) : null;
        if (!LD(JD, 1) || FD && !LD(FD, .01)) return void this.restartWindow(DD);
        if (this.gyroRange = JD, this.accelRange = FD, this.sum = yD(this.sum, eD(DD.gyro, DD.dtSec)), this.windowSec += DD.dtSec, this.windowSec < 1) return;
        const kD = eD(this.sum, 1 / this.windowSec);
        if (tD(kD) > 5) return;
        const sD = hD(kD, this.bias);
        let UD = 0;
        !this.calibrated || this.windowSec >= 3 ? UD = 1 : tD(sD) <= 1 && (UD = Math.min(1, DD.dtSec / 1)), this.bias = yD(this.bias, eD(sD, UD)), this.calibrated = this.calibrated || UD > 0
      }
      correct(DD) {
        return hD(DD, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = zD, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = zD, this.windowSec = 0
      }
      restartWindow(DD) {
        this.gyroRange = GD(DD.gyro), this.accelRange = DD.accel ? GD(DD.accel) : null, this.sum = zD, this.windowSec = 0
      }
    }
    class fD {
      constructor() {
        this.down = null
      }
      update(DD, JD, FD) {
        const kD = rD(eD(JD, -1));
        if (!this.down) return this.down = kD, kD;
        const sD = eD(DD, jD * FD),
          UD = this.down,
          xD = {
            x: UD.x - (sD.y * UD.z - sD.z * UD.y),
            y: UD.y - (sD.z * UD.x - sD.x * UD.z),
            z: UD.z - (sD.x * UD.y - sD.y * UD.x)
          },
          dD = 0 === tD(kD) ? 0 : Math.min(1, FD / .25);
        var uD, pD;
        return this.down = rD((pD = dD, yD(uD = xD, eD(hD(kD, uD), pD)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class nD {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(DD, JD, FD) {
        const kD = Math.hypot(DD, JD),
          sD = Math.max(0, Math.min(1, (kD - 2) / 2)),
          UD = {
            yaw: DD * (1 - sD),
            pitch: JD * (1 - sD),
            dtSec: FD
          };
        for (this.entries.push(UD), this.windowSec += FD; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let xD = 0,
          dD = 0;
        for (const pD of this.entries) xD += pD.yaw * pD.dtSec, dD += pD.pitch * pD.dtSec;
        const uD = this.windowSec > 0 ? {
          yaw: xD / this.windowSec,
          pitch: dD / this.windowSec
        } : {
          yaw: UD.yaw,
          pitch: UD.pitch
        };
        return {
          yaw: DD * sD + uD.yaw,
          pitch: JD * sD + uD.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class qD {
      constructor() {
        this.calibrator = new SD, this.gravity = new fD, this.smoother = new nD
      }
      process(DD, JD, FD) {
        const kD = Math.max(0, Math.min(.05, JD));
        this.calibrator.update({
          ...DD,
          dtSec: kD
        });
        const sD = this.calibrator.correct(DD.gyro);
        let UD = sD.y;
        "player" === FD && DD.accel && (UD = ((DD, JD) => {
          const FD = DD.y * JD.y + DD.z * JD.z;
          return -Math.sign(FD) * Math.min(1.41 * Math.abs(FD), Math.hypot(DD.y, DD.z))
        })(sD, this.gravity.update(sD, DD.accel, kD)));
        const xD = this.smoother.apply(UD, sD.x, kD),
          dD = ((DD, JD) => {
            const FD = Math.hypot(DD, JD);
            if (FD >= 1) return {
              yaw: DD,
              pitch: JD
            };
            const kD = FD / 1;
            return {
              yaw: DD * kD,
              pitch: JD * kD
            }
          })(xD.yaw, xD.pitch);
        return {
          yawDeg: dD.yaw * kD,
          pitchDeg: dD.pitch * kD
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
    const ID = (DD, JD) => {
      var FD, kD, sD;
      const UD = JD * jD,
        xD = null !== (FD = DD.beta) && void 0 !== FD ? FD : 0,
        dD = null !== (kD = DD.gamma) && void 0 !== kD ? kD : 0;
      return {
        x: xD * Math.cos(UD) - dD * Math.sin(UD),
        y: xD * Math.sin(UD) + dD * Math.cos(UD),
        z: null !== (sD = DD.alpha) && void 0 !== sD ? sD : 0
      }
    };
    var cD = FD(12110);
    class CD {
      constructor(DD, JD, FD) {
        this.hid = DD, this.sink = JD, this.onControllersChanged = FD, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = DD => {
          this.openController(DD.device).catch((DD => {
            console.warn("Could not open motion controller", DD)
          }))
        }, this.onDisconnect = DD => {
          this.opening.has(DD.device) && this.disconnectedWhileOpening.add(DD.device);
          const JD = this.controllers.get(DD.device);
          JD && (this.forget(JD), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const DD = await this.hid.getDevices();
        for (const JD of DD) await this.openController(JD).catch((DD => {
          console.warn("Could not open motion controller", DD)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const DD of [...this.controllers.values()]) this.forget(DD);
        this.onControllersChanged()
      }
      async request() {
        const DD = await this.hid.requestDevice({
          filters: cD.k
        });
        let JD = 0;
        for (const FD of DD) await this.openController(FD).catch((DD => {
          console.warn("Could not open motion controller", DD), JD++
        }));
        return JD
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((DD => null !== (0, cD.f)(DD.vendorId, DD.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((DD => DD.kind))
      }
      forget(DD) {
        DD.device.removeEventListener("inputreport", DD.onReport), this.controllers.get(DD.device) === DD && this.controllers.delete(DD.device)
      }
      async openController(DD) {
        const JD = (0, cD.f)(DD.vendorId, DD.productId);
        if (!JD || !this.running || this.controllers.has(DD) || this.opening.has(DD)) return;
        this.opening.add(DD);
        let FD = !1;
        try {
          DD.opened || await DD.open()
        } finally {
          this.opening.delete(DD), FD = this.disconnectedWhileOpening.delete(DD)
        }
        if (FD) return void DD.close().catch((DD => {
          console.debug("Could not close an unplugged motion controller", DD)
        }));
        if (!this.running) return;
        const kD = {
          device: DD,
          kind: JD,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: DD => {
            this.onReport(kD, DD)
          }
        };
        this.controllers.set(DD, kD), DD.addEventListener("inputreport", kD.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(kD)
        } catch (sD) {
          console.warn(`Could not turn on motion for ${JD}`, sD), this.controllers.get(DD) === kD && (this.forget(kD), this.onControllersChanged())
        }
      }
      async enableMotion(DD) {
        let {
          device: JD,
          kind: FD
        } = DD;
        if ((0, cD.h)(FD))
          for (const kD of cD.w[FD]) await JD.receiveFeatureReport(kD).catch((DD => {
            console.debug(`Motion controller feature report ${kD} unavailable`, DD)
          }));
        else
          for (let kD = 0; kD < 2; kD++)
            for (const {
                subcommand: DD,
                args: FD
              }
              of cD.z) await JD.sendReport(cD.D, (0, cD.d)(this.switchPacketCounter++, DD, FD)), await new Promise((DD => {
              setTimeout(DD, 60)
            }))
      }
      onReport(DD, JD) {
        const FD = (0, cD.p)(DD.kind, JD.reportId, JD.data, DD.device.productId);
        if (!FD) return;
        const kD = null === DD.lastEventMs ? 0 : (JD.timeStamp - DD.lastEventMs) / 1e3;
        DD.lastEventMs = JD.timeStamp;
        let sD = FD.dtSec;
        if (null !== sD && kD > 0 && (sD = Math.max(.001, Math.min(.017, kD / FD.readings.length))), null === sD && null !== FD.sensorClock && (0, cD.h)(DD.kind)) {
          const JD = (0, cD.s)(DD.kind, DD.lastClock, FD.sensorClock);
          DD.lastClock = FD.sensorClock, sD = 0 === JD ? null : JD
        }
        if (DD.lastReadingMs = JD.timeStamp, this.isPreferred(DD, JD.timeStamp))
          for (const xD of FD.readings) {
            var UD;
            this.sink(xD, null !== (UD = sD) && void 0 !== UD ? UD : kD, `hid${DD.openedOrder}`)
          }
      }
      isPreferred(DD, JD) {
        const FD = DD => 1e6 * cD.m[DD.kind] + DD.openedOrder;
        for (const kD of this.controllers.values())
          if (kD !== DD && JD - kD.lastReadingMs < 500 && FD(kD) < FD(DD)) return !1;
        return !0
      }
    }
    var ZD = FD(105);
    const VD = () => DeviceMotionEvent,
      bD = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, ZD.isMobile)(),
      TD = () => {
        var DD;
        const JD = null === (DD = window.screen.orientation) || void 0 === DD ? void 0 : DD.angle;
        return "number" === typeof JD ? JD : "number" === typeof window.orientation ? window.orientation : 0
      };
    class iD {
      constructor(DD, JD) {
        this.sink = DD, this.onStateChanged = JD, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((DD => {
            console.warn("Could not enable the motion sensor", DD)
          }))
        }, this.onMotion = DD => {
          const JD = DD.rotationRate;
          if (!JD || null === JD.alpha && null === JD.beta && null === JD.gamma) return;
          const FD = null === this.lastEventMs ? 0 : (DD.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = DD.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: ID(JD, TD()),
            accel: null
          }, FD, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof VD().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const DD = VD().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof DD) return void this.listen();
        let JD;
        this.disarmGestureRequest();
        try {
          JD = await DD.call(DeviceMotionEvent)
        } catch (FD) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), FD
        }
        this.wanted && ("granted" === JD ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(DD) {
        this.state !== DD && (this.state = DD, this.onStateChanged())
      }
    }
    const mD = "controllerGyroStatusChanged",
      KD = {
        sE: 0,
        uE: 0
      },
      ED = DD => {
        var JD, FD;
        return "undefined" === typeof document || (null === (JD = null === (FD = document.featurePolicy) || void 0 === FD ? void 0 : FD.allowsFeature(DD)) || void 0 === JD || JD)
      };
    class YD {
      constructor() {
        this.processor = new qD, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = DD => {
          const JD = DD.gyroAiming && dD.f.hasConnectedPad();
          var FD, kD;
          JD !== this.phoneRunning && (this.phoneRunning = JD, JD ? null === (FD = this.phone) || void 0 === FD || FD.start() : null === (kD = this.phone) || void 0 === kD || kD.stop());
          if (DD.gyroAiming !== this.running) {
            var sD, UD;
            if (this.running = DD.gyroAiming, this.running) null === (sD = this.hid) || void 0 === sD || sD.start().catch((DD => {
              console.warn("Could not open motion controllers", DD)
            }));
            else null === (UD = this.hid) || void 0 === UD || UD.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          sD.h.zj(mD, this.getStatus())
        };
        const DD = (() => {
            var DD;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (DD = navigator.hid) && void 0 !== DD ? DD : null
          })(),
          JD = ED("hid");
        this.hidBlocked = null !== DD && !JD, this.hid = DD && JD ? new CD(DD, ((DD, JD, FD) => {
          this.lastHidReadingMs = performance.now(), this.feed(DD, JD, "player", FD)
        }), this.publishStatus) : null;
        const FD = ED("accelerometer") && ED("gyroscope");
        this.phoneBlocked = bD() && !FD, this.phone = bD() && FD ? new iD(((DD, JD, FD) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(DD, JD, "local", FD)
        }), this.publishStatus) : null, sD.h.subscribe(pD.e, this.syncWithSettings), dD.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, pD.g)()), this.publishStatus()
        })), this.syncWithSettings((0, pD.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var DD, JD, FD, kD;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (DD = null === (JD = this.hid) || void 0 === JD ? void 0 : JD.getConnectedKinds()) && void 0 !== DD ? DD : [],
          phoneMotion: null !== (FD = null === (kD = this.phone) || void 0 === kD ? void 0 : kD.getState()) && void 0 !== FD ? FD : "off",
          padConnected: dD.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var DD;
        await (null === (DD = this.phone) || void 0 === DD ? void 0 : DD.requestPermission())
      }
      drainLookDelta() {
        const DD = performance.now();
        DD - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = DD;
        const JD = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const FD = (0, pD.g)();
        return FD.gyroAiming && (DD => {
          let {
            activation: JD,
            isHeld: FD,
            useButton: kD,
            gyroButton: sD
          } = DD;
          return "always" === JD || FD("aiming" === JD ? kD : sD)
        })({
          activation: FD.gyroActivation,
          isHeld: DD => uD.e.isButtonHeld(DD),
          useButton: (0, xD.l)("use"),
          gyroButton: FD.gyroButton
        }) ? ((DD, JD) => ({
          sE: -DD.yawDeg * JD * jD,
          uE: -DD.pitchDeg * JD * jD
        }))(JD, FD.gyroSensitivity) : KD
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(DD, JD) {
        this.feed(DD, JD, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(DD, JD, FD, kD) {
        this.source !== kD && (this.processor.reset(), this.source = kD);
        const sD = this.processor.process(DD, JD, FD);
        this.pendingYawDeg += sD.yawDeg, this.pendingPitchDeg += sD.pitchDeg
      }
    }
    let MD = null;
    const ND = () => (MD || (MD = new YD), MD),
      aD = () => {
        const [DD, JD] = (0, kD.useState)((() => ND().getStatus()));
        return (0, UD.f)(mD, JD), (0, kD.useEffect)((() => {
          JD(ND().getStatus())
        }), []), DD
      }
  },
  12110: (DD, JD, FD) => {
    FD.d(JD, {
      D: () => LD,
      d: () => fD,
      f: () => uD,
      h: () => kD,
      k: () => dD,
      l: () => pD,
      m: () => zD,
      p: () => BD,
      s: () => rD,
      w: () => qD,
      z: () => nD
    });
    const kD = DD => "dualShock4" === DD || "dualSense" === DD,
      sD = 1356,
      UD = 1406,
      xD = [{
        vendorId: sD,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: sD,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: sD,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: sD,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: sD,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: UD,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: UD,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: UD,
        productId: 8199,
        kind: "joyConRight"
      }],
      dD = xD.map((DD => {
        let {
          vendorId: JD,
          productId: FD
        } = DD;
        return {
          vendorId: JD,
          productId: FD
        }
      })),
      uD = (DD, JD) => {
        var FD, kD;
        return null !== (FD = null === (kD = xD.find((FD => FD.vendorId === DD && FD.productId === JD))) || void 0 === kD ? void 0 : kD.kind) && void 0 !== FD ? FD : null
      },
      pD = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      zD = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      jD = 2e3 / 32767,
      tD = 1 / 8192,
      eD = 936 / 13371,
      yD = (DD, JD, FD) => ({
        x: DD.getInt16(JD, !0) * FD,
        y: DD.getInt16(JD + 2, !0) * FD,
        z: DD.getInt16(JD + 4, !0) * FD
      }),
      hD = DD => 0 === DD.x && 0 === DD.y && 0 === DD.z,
      rD = (DD, JD, FD) => null === JD ? null : "dualShock4" === DD ? 16 * (FD - JD & 65535) / 3 / 1e6 : (FD - JD >>> 0) / 3 / 1e6,
      GD = (DD, JD) => "joyConRight" === JD ? {
        x: DD.y,
        y: -DD.z,
        z: -DD.x
      } : {
        x: -DD.y,
        y: DD.z,
        z: -DD.x
      },
      BD = (DD, JD, FD, sD) => kD(DD) ? ((DD, JD, FD, kD) => {
        const sD = ((DD, JD, FD) => "dualShock4" === DD ? 1 === JD && FD >= 63 ? 0 : 17 === JD && FD >= 65 ? 2 : null : 1 === JD && FD >= 62 ? 0 : 49 === JD && FD >= 63 ? 1 : null)(DD, JD, FD.byteLength);
        if (null === sD) return null;
        if (2976 === kD && 1 === JD && 0 !== (4 & FD.getUint8(30))) return null;
        const UD = sD + ("dualShock4" === DD ? 12 : 15),
          xD = yD(FD, UD, jD),
          dD = yD(FD, UD + 6, tD);
        return hD(xD) && hD(dD) ? null : {
          readings: [{
            gyro: xD,
            accel: dD
          }],
          dtSec: null,
          sensorClock: "dualShock4" === DD ? FD.getUint16(sD + 9, !0) : FD.getUint32(sD + 27, !0)
        }
      })(DD, JD, FD, sD) : ((DD, JD, FD) => {
        if (48 !== JD && 49 !== JD || FD.byteLength < 48) return null;
        const kD = [];
        for (let sD = 0; sD < 3; sD++) {
          const JD = yD(FD, 12 + 12 * sD, 244e-6),
            UD = yD(FD, 18 + 12 * sD, eD);
          if (hD(UD) && hD(JD)) return null;
          kD.push({
            gyro: GD(UD, DD),
            accel: GD(JD, DD)
          })
        }
        return {
          readings: kD,
          dtSec: .005,
          sensorClock: null
        }
      })(DD, JD, FD),
      LD = 1,
      SD = [0, 1, 64, 64, 0, 1, 64, 64],
      fD = (DD, JD, FD) => new Uint8Array([15 & DD, ...SD, JD, ...FD]),
      nD = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      qD = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  11391: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => YD,
      e: () => gD,
      h: () => nD,
      i: () => eD.j,
      j: () => aD,
      n: () => ND,
      r: () => qD,
      s: () => RD,
      t: () => eD.t,
      w: () => eD.w,
      A: () => vD,
      D: () => eD.B,
      G: () => iD
    });
    var kD = FD(66),
      sD = FD(18),
      UD = FD(22),
      xD = FD(1855),
      dD = FD(1564),
      uD = FD(11367),
      pD = FD(11394),
      zD = FD(11335),
      jD = FD(11323),
      tD = FD(11400),
      eD = FD(1812),
      yD = FD(11329),
      hD = FD(11833),
      rD = FD(6581),
      GD = FD(770);
    class BD {
      constructor(DD) {
        this.deps = DD, this.pads = new Map
      }
      observe(DD, JD, FD) {
        if (!this.deps.touchOnly) return;
        const kD = this.pads.get(JD.id);
        "proven" !== kD && FD ? (this.pads.set(JD.id, "proven"), void 0 !== kD && this.deps.onReleased(JD, DD, DD.timestampMs - kD)) : void 0 === kD && (this.pads.set(JD.id, DD.timestampMs), this.deps.onHeld(JD, DD)), this.deps.setMayHide("proven" === this.pads.get(JD.id))
      }
    }
    const LD = DD => DD.values.flatMap(((DD, JD) => DD >= yD.L ? [String(JD)] : [])).join(",") || "none",
      SD = (DD, JD, kD, sD, UD) => {
        const xD = (0, eD.h)(),
          dD = document.visibilityState,
          uD = document.hasFocus(),
          pD = "held" === DD ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => FD(5698))), Promise.resolve().then((() => FD(1585))), Promise.resolve().then((() => FD(791)))]).then((FD => {
          let [{
            logControllerHudHoldToGtag: zD
          }, {
            logClientLineFromEveryPage: jD
          }, {
            siteUsed: tD
          }] = FD;
          zD(DD, JD.family, null === UD ? void 0 : Math.round(UD / 1e3)), jD(pD, fD(JD, kD, sD, UD, xD, dD, uD, tD))
        }), (() => {}))
      },
      fD = (DD, JD, FD, kD, sD, UD, xD, dD) => {
        var uD;
        const pD = {
          pad_id: DD.id.slice(0, 120),
          pad_family: DD.family,
          pad_mapping: null !== (uD = null === FD || void 0 === FD ? void 0 : FD.mapping) && void 0 !== uD ? uD : "unread",
          pad_axes: FD ? String(FD.axes.length) : "unread",
          pad_buttons: FD ? String(FD.buttons.length) : "unread",
          pressed: LD(JD),
          ms_since_touch: null === sD ? "none" : String(Math.round(JD.timestampMs - sD)),
          visibility: UD,
          focused: String(xD),
          site: dD
        };
        return null !== kD && (pD.held_ms = String(Math.round(kD))), pD
      };
    const nD = DD => !DD.repeat && !(0, hD.e)(DD.key),
      qD = "PadHidesCursor";
    let ID = !1;
    const cD = DD => {
        DD !== ID && (ID = DD, document.documentElement.classList.toggle(qD, DD))
      },
      CD = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(DD) {
          let JD = !1,
            FD = !1;
          DD.values.forEach(((DD, kD) => {
            const sD = DD >= (this.buttonsDown[kD] ? yD.P : yD.L);
            sD && !this.buttonsDown[kD] && (JD = !0, FD = !0), this.buttonsDown[kD] = sD
          }));
          return [DD.leftStick, DD.rightStick].forEach(((DD, kD) => {
            const sD = this.stickAnchors[kD];
            Math.hypot(DD.x, DD.y) < (sD ? yD.P : .3) ? this.stickAnchors[kD] = null : (!sD || Math.hypot(DD.x - sD.x, DD.y - sD.y) >= .3) && (this.stickAnchors[kD] = {
              x: DD.x,
              y: DD.y
            }, JD = !0, FD ||= !sD)
          })), JD && (this.lastActivityMs = DD.timestampMs), this.onlyMovedOn = JD && !FD, JD
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(DD) {
          return !(DD - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((DD => DD)) || this.stickAnchors.some((DD => null !== DD)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((DD => null !== DD))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      ZD = (VD = () => jD.f.getActiveGamepad(), new BD({
        touchOnly: "touchOnly" === (0, GD.b)(),
        setMayHide: eD.u,
        onHeld: (DD, JD) => {
          SD("held", DD, JD, VD(), null)
        },
        onReleased: (DD, JD, FD) => {
          SD("released", DD, JD, VD(), FD)
        }
      }));
    var VD;
    let bD = null,
      TD = !1;
    const iD = () => TD;
    let mD = null,
      KD = !1,
      ED = null;
    const YD = () => ED;
    let MD = !1;
    const ND = (DD, JD) => {
        if (!CD.observe(DD)) return !1;
        if (ZD.observe(DD, JD, CD.isStickOffRest()), MD && CD.wasOnlyMoveOn() && !(0, eD.j)()) return !1;
        MD = !1, TD = !1;
        const FD = !(0, eD.j)();
        return FD && (bD = DD, ED = !ID && KD && mD ? {
          ...mD
        } : null), KD = !1, (0, eD.t)("gamepad"), cD(!0), (0, tD.p)((0, uD.k)()), FD
      },
      aD = DD => !(0, eD.j)() || DD === bD,
      RD = () => {
        CD.reset()
      },
      HD = () => {
        const DD = sD.e.get("activeInputDevice"),
          JD = "gamepad" === DD ? jD.f.getActivePad() : null;
        return {
          device: DD,
          inGame: (0, dD.B)(),
          padMovesMouse: null !== JD && (0, zD.e)(JD.id)
        }
      },
      oD = DD => {
        document.pointerLockElement ? mD = null : (mD ??= {
          x: 0,
          y: 0
        }, mD.x = DD.clientX, mD.y = DD.clientY)
      },
      gD = () => {
        const DD = new rD.d,
          JD = JD => {
            DD.reset(), MD = !1, (0, eD.t)(JD)
          },
          FD = DD => {
            if (DD.isTrusted) {
              if (DD instanceof KeyboardEvent) {
                if ((0, eD.q)(DD), !nD(DD)) return;
                TD = !0
              }
              if (DD instanceof PointerEvent && "touch" === DD.pointerType) return mD = null, void JD("touch");
              DD instanceof PointerEvent && (oD(DD), KD = !0), ("pointerdown" !== DD.type || (DD => {
                let {
                  device: JD,
                  inGame: FD,
                  padMovesMouse: kD
                } = DD;
                return !("gamepad" === JD && kD && FD)
              })(HD())) && JD("keyboardMouse")
            }
          },
          kD = DD => {
            DD.isTrusted && (mD = null, JD("touch"))
          },
          xD = DD => {
            DD.isTrusted && "touch" !== DD.pointerType && !DD.relatedTarget && (mD = null)
          },
          dD = FD => {
            if (!FD.isTrusted || "touch" === FD.pointerType) return;
            oD(FD);
            const kD = FD.movementX || 0,
              UD = FD.movementY || 0;
            if (0 === kD && 0 === UD) return;
            if (KD = !0, cD(!1), "keyboardMouse" === sD.e.get("activeInputDevice")) return;
            const xD = CD.isHolding(FD.timeStamp),
              dD = HD(),
              uD = (DD => {
                let {
                  device: JD,
                  inGame: FD,
                  padMovesMouse: kD,
                  padHolding: sD
                } = DD;
                return ("gamepad" !== JD || !kD) && "keyboardMouse" !== JD && (FD || !sD)
              })({
                ...dD,
                inGame: dD.inGame && (0, pD.f)(),
                padHolding: xD
              });
            uD && DD.add(kD, UD, FD.timeStamp) && (JD("keyboardMouse"), MD = CD.isStickOffRest())
          },
          uD = DD => {
            cD("gamepad" === DD)
          },
          zD = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", FD, zD), window.addEventListener("pointerdown", FD, zD), window.addEventListener("wheel", FD, zD), window.addEventListener("touchstart", kD, zD), window.addEventListener("pointermove", dD, zD), window.addEventListener("pointerout", xD, zD);
        const jD = UD.h.subscribe("appManagerUpdated|activeInputDevice", uD);
        return uD(sD.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", FD, zD), window.removeEventListener("pointerdown", FD, zD), window.removeEventListener("wheel", FD, zD), window.removeEventListener("touchstart", kD, zD), window.removeEventListener("pointermove", dD, zD), window.removeEventListener("pointerout", xD, zD), mD = null, UD.h.unsubscribe(jD), cD(!1)
        }
      },
      vD = () => {
        const [DD, JD] = (0, kD.useState)(uD.k);
        return (0, xD.f)(uD.b, (() => {
          JD((0, uD.k)())
        })), (0, xD.f)(jD.b, (() => {
          JD((0, uD.k)())
        })), DD
      }
  },
  11369: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      f: () => sD
    });
    const kD = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      sD = DD => kD.includes(DD)
  },
  11394: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      f: () => zD,
      j: () => uD,
      k: () => dD
    });
    var kD = FD(18),
      sD = FD(2088),
      UD = FD(2484);
    const xD = new Map,
      dD = (DD, JD) => (xD.has(DD) && console.warn(`Gameplay blocker "${DD}" registered twice; the newer one replaces it.`), xD.set(DD, JD), () => {
        xD.get(DD) === JD && xD.delete(DD)
      }),
      uD = () => (0, UD.g)(document.activeElement),
      pD = function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [JD, FD] of xD)
          if (!DD.includes(JD) && FD()) return JD;
        return null
      },
      zD = function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === kD.e.get("gameState") && (!(0, sD.t)() && (!uD() && null === pD(DD)))
      }
  },
  12098: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(18),
      sD = FD(3031),
      UD = FD(1748),
      xD = FD(1812),
      dD = FD(6457);
    const uD = async () => {
      if ((0, xD.j)()) {
        if (!0 !== await UD.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== kD.e.get("gameState")) return
      }
      const DD = await (0, dD.d)();
      "stay" !== DD && "inGame" === kD.e.get("gameState") && ("save" === DD && (0, dD.i)(), (0, sD.h)())
    }
  },
  11329: (DD, JD, FD) => {
    FD.d(JD, {
      $: () => TD,
      B: () => bD,
      F: () => SD,
      G: () => GD,
      I: () => rD,
      K: () => pD,
      L: () => tD,
      P: () => eD,
      Q: () => sD,
      S: () => kD,
      V: () => nD,
      Z: () => ZD,
      b: () => iD,
      d: () => VD,
      db: () => fD,
      g: () => zD,
      k: () => uD,
      m: () => dD,
      p: () => ID,
      q: () => BD,
      t: () => qD,
      u: () => UD,
      w: () => jD,
      z: () => LD
    });
    const kD = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      sD = kD.length,
      UD = function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(sD).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: DD
        }
      },
      xD = Object.fromEntries(kD.map(((DD, JD) => [DD, JD]))),
      dD = DD => xD[DD],
      uD = function(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const kD = Math.hypot(DD.x, DD.y);
        if (kD <= JD) return {
          x: 0,
          y: 0
        };
        const sD = Math.min(1, (kD - JD) / Math.max(1e-4, FD - JD));
        return {
          x: DD.x / kD * sD,
          y: DD.y / kD * sD
        }
      },
      pD = ["exponential", "linear", "boost"],
      zD = (DD, JD) => {
        const FD = Math.hypot(DD.x, DD.y);
        if (0 === FD) return {
          x: 0,
          y: 0
        };
        const kD = ((DD, JD) => {
          const FD = Math.max(0, Math.min(1, DD));
          return "linear" === JD ? FD : FD * FD
        })(FD, JD);
        return {
          x: DD.x / FD * kD,
          y: DD.y / FD * kD
        }
      },
      jD = .5,
      tD = .3,
      eD = .2,
      yD = dD("LT"),
      hD = dD("RT"),
      rD = DD => DD === yD || DD === hD,
      GD = (DD, JD) => {
        const FD = dD(JD);
        return rD(FD) ? DD[FD] > .35 : DD[FD] >= jD
      },
      BD = (DD, JD) => DD.map(((DD, FD) => rD(FD) ? JD[FD] ? DD > .35 : DD >= .55 : DD >= jD)),
      LD = ["Up", "Down", "Left", "Right"],
      SD = DD => LD.includes(DD),
      fD = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(DD.x, DD.y) < JD ? null : Math.abs(DD.x) > Math.abs(DD.y) ? DD.x > 0 ? "Right" : "Left" : DD.y > 0 ? "Down" : "Up"
      },
      nD = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      qD = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      ID = ["default", "slow", "off"],
      cD = 800,
      CD = 250,
      ZD = (DD, JD) => "off" === JD ? null : "slow" === JD ? {
        initialDelayMs: Math.max(DD.initialDelayMs, cD),
        intervalMs: Math.max(DD.intervalMs, CD)
      } : DD;
    class VD {
      constructor(DD) {
        this.readTiming = DD, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(DD, JD) {
        return DD ? this.held ? !!(this.timing && JD >= this.nextFireMs) && (this.nextFireMs = JD + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = JD + (null !== (FD = null === (kD = this.timing) || void 0 === kD ? void 0 : kD.initialDelayMs) && void 0 !== FD ? FD : 0), !0) : (this.held = !1, !1);
        var FD, kD
      }
      reset() {
        this.held = !1
      }
    }
    const bD = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      TD = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class iD {
      constructor(DD) {
        this.timer = DD, this.direction = null
      }
      update(DD, JD) {
        return DD !== this.direction && (this.timer.reset(), this.direction = DD), this.timer.update(null !== DD, JD) ? DD : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11894: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD,
      g: () => UD
    });
    let kD = -1 / 0;
    const sD = () => {
        kD = performance.now()
      },
      UD = DD => performance.now() - kD < DD
  },
  11842: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => UD
    });
    var kD = FD(11367),
      sD = FD(11329);
    const UD = DD => (0, sD.Z)(DD, (0, kD.g)().buttonRepeat),
      xD = DD => new sD.d((() => UD(DD)))
  },
  11377: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      g: () => UD,
      k: () => dD
    });
    var kD = FD(22),
      sD = FD(11367);
    const UD = (DD, JD) => "OpenShop" === DD ? "shop" === JD : "OpenLobbyLeaderboard" !== DD || "leaderboard" === JD;
    let xD = !1;
    const dD = DD => {
        DD !== xD && (xD = DD, kD.h.zj(sD.b, (0, sD.g)()))
      },
      uD = () => ((DD, JD) => "shop" === DD && JD ? "shop" : "leaderboard")((0, sD.g)().leaderboardButton, xD)
  },
  11372: (DD, JD, FD) => {
    FD.d(JD, {
      $: () => GD,
      B: () => zD,
      F: () => uD,
      G: () => dD,
      K: () => fD,
      O: () => tD,
      R: () => eD,
      V: () => jD,
      Y: () => SD,
      Z: () => pD,
      bb: () => CD,
      d: () => KD,
      db: () => LD,
      g: () => YD,
      gb: () => hD,
      hb: () => rD,
      j: () => ZD,
      kb: () => yD,
      m: () => xD,
      nb: () => BD,
      ob: () => TD,
      pb: () => UD,
      q: () => cD,
      qb: () => nD,
      rb: () => ED,
      tb: () => ID,
      u: () => qD,
      x: () => iD,
      z: () => mD
    });
    var kD = FD(11364),
      sD = FD(11329);
    const UD = {
        min: 25,
        max: 500,
        step: 5
      },
      xD = {
        min: 25,
        max: 100,
        step: 5
      },
      dD = {
        min: 0,
        max: .4,
        step: .01
      },
      uD = {
        min: 25,
        max: 300,
        step: 5
      },
      pD = {
        min: .5,
        max: 6,
        step: .1
      },
      zD = (DD, JD) => {
        if (!Number.isFinite(DD)) return JD.min;
        const FD = JD.min + Math.round((DD - JD.min) / JD.step) * JD.step,
          kD = Math.min(JD.max, Math.max(JD.min, FD));
        return Math.round(1e3 * kD) / 1e3
      },
      jD = DD => `${Math.round(DD)}%`,
      tD = DD => jD(100 * DD),
      eD = DD => `${DD.toFixed(1)}\xd7`,
      yD = [{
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
      hD = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      rD = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      GD = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      BD = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      LD = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      SD = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      fD = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      nD = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      qD = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      ID = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      cD = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      CD = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      ZD = {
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
      VD = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      bD = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      TD = kD.f.map((DD => {
        let {
          group: JD,
          actions: FD
        } = DD;
        const kD = FD.map((DD => ({
          kind: "action",
          action: DD
        })));
        return {
          titleKey: VD[JD],
          rows: "gameplay" === JD ? [...bD, ...kD] : kD
        }
      })),
      iD = sD.S.filter((DD => "Home" !== DD)),
      mD = 1e4;
    class KD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = DD, this.openButton = JD, this.accepts = FD, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(DD, JD) {
        var FD;
        this.updateIgnored(DD, JD);
        const kD = JD - (null !== (FD = this.startMs) && void 0 !== FD ? FD : JD) >= 250;
        for (const sD of iD)
          if (sD !== this.cancelButton && kD && !this.ignoredUntilMs.has(sD) && DD.wasPressed(sD) && this.accepts(sD)) return {
            kind: "bind",
            button: sD
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (DD.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = JD
        }
        return null === this.cancelDownAtMs ? null : DD.isHeld(this.cancelButton) && JD - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : DD.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(DD) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (DD - this.cancelDownAtMs) / 700)
      }
      updateIgnored(DD, JD) {
        if (null === this.startMs) {
          this.startMs = JD;
          for (const JD of iD) DD.isDown(JD) && this.ignoredUntilMs.set(JD, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, JD + 250)
        }
        for (const [FD, kD] of this.ignoredUntilMs) {
          const sD = DD.isDown(FD);
          kD === 1 / 0 ? sD || FD !== this.openButton ? sD || this.ignoredUntilMs.delete(FD) : this.ignoredUntilMs.set(FD, JD + 250) : JD >= kD ? this.ignoredUntilMs.delete(FD) : sD && this.ignoredUntilMs.set(FD, 1 / 0)
        }
      }
    }
    const ED = 6e3;
    class YD {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(DD, JD) {
        let {
          pressed: FD,
          held: kD
        } = DD;
        if (FD) {
          const DD = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== DD && JD - DD < 1500 ? [...this.pressesAtMs, JD] : [JD], this.pressesAtMs.length >= 3) return 1
        }
        return kD ? (this.downAtMs ??= JD, Math.min(1, (JD - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11939: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => eD,
      h: () => tD,
      i: () => sD.h,
      k: () => sD.j,
      o: () => sD.k,
      r: () => sD.o
    });
    var kD = FD(3185),
      sD = FD(1536);
    const UD = DD => {
        const JD = [];
        let FD = DD;
        for (; FD && FD !== document.body;) {
          const DD = getComputedStyle(FD).zIndex;
          "auto" !== DD && JD.push(Number(DD) || 0), FD = FD.parentElement
        }
        return JD.reverse()
      },
      xD = (DD, JD) => {
        const FD = ((DD, JD) => {
          const FD = Math.max(DD.length, JD.length);
          for (let UD = 0; UD < FD; UD++) {
            var kD, sD;
            const FD = (null !== (kD = DD[UD]) && void 0 !== kD ? kD : 0) - (null !== (sD = JD[UD]) && void 0 !== sD ? sD : 0);
            if (0 !== FD) return FD
          }
          return 0
        })(UD(DD), UD(JD));
        if (0 !== FD) return FD > 0;
        if (DD.contains(JD)) return !1;
        if (JD.contains(DD)) return !0;
        const kD = DD.compareDocumentPosition(JD);
        return !!(kD & Node.DOCUMENT_POSITION_PRECEDING) || !(kD & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      dD = (DD, JD) => {
        var FD;
        return null !== (FD = xD(DD.root, JD.root)) && void 0 !== FD ? FD : DD.order > JD.order
      },
      uD = (DD, JD) => JD.some((JD => !JD.contains(DD) && !DD.contains(JD) && !0 === xD(JD, DD)));
    let pD = null,
      zD = null,
      jD = -1;
    const tD = () => {
        var DD;
        const JD = null === (DD = document.timeline) || void 0 === DD ? void 0 : DD.currentTime,
          FD = "number" === typeof JD ? JD : null;
        if (null !== FD && FD === zD && jD === (0, sD.d)()) return pD;
        let UD = null;
        const xD = [],
          tD = [...document.querySelectorAll("[data-pad-covers]")].filter(kD.q);
        for (const pD of (0, sD.e)()) {
          const DD = pD.getRoot(),
            JD = !!DD && (0, kD.q)(DD) && !uD(DD, tD);
          if (pD.shown && !JD && xD.push(pD), pD.shown = JD, !DD || !JD) continue;
          const FD = {
            layer: pD,
            root: DD,
            order: pD.order
          };
          UD && !dD(FD, UD) || (UD = FD)
        }
        pD = UD, zD = FD, jD = (0, sD.d)();
        for (const kD of xD)(0, sD.f)(kD);
        return pD
      },
      eD = () => {
        const DD = tD();
        return !(null === DD || void 0 === DD || !DD.layer.close) && (DD.layer.close(), zD = null, !0)
      }
  },
  12071: (DD, JD, FD) => {
    function kD(DD, JD) {
      return 0 === DD.length ? 0 : DD[Math.min(DD.length - 1, Math.floor(JD * DD.length))]
    }

    function sD(DD) {
      return DD.toFixed(1)
    }
    FD.d(JD, {
      d: () => sD,
      h: () => kD
    })
  },
  11952: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => sD
    });
    var kD = FD(22);
    const sD = "localBlockBroken";

    function UD() {
      return {
        onPlayerChangeBlock(DD, JD, FD, UD, xD, dD) {
          "Air" === dD && kD.h.zj(sD)
        }
      }
    }
  },
  11932: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD
    });
    var kD = FD(1501);

    function sD(DD, JD) {
      var FD, sD;
      try {
        const FD = (0, kD.d)();
        if ("function" === typeof FD) {
          const kD = new FD(DD, JD);
          if (kD.type === DD) return kD
        }
      } catch {}
      const UD = document.createEvent("Event");
      return UD.initEvent(DD, null !== (FD = null === JD || void 0 === JD ? void 0 : JD.bubbles) && void 0 !== FD && FD, null !== (sD = null === JD || void 0 === JD ? void 0 : JD.cancelable) && void 0 !== sD && sD), UD
    }
  },
  11412: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  11420: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  11426: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11428: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11431: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  11435: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11437: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  11441: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11448: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11455: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  11464: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  11473: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11478: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  11486: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11493: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11502: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11504: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  11509: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  11512: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  11516: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  11519: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  11522: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  11531: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11533: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  11541: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  11544: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  11548: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  11557: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11566: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11570: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11576: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11582: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11589: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11592: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11600: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11603: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11606: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11608: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11614: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11621: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11625: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11631: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11633: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11642: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11646: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  11652: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11661: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11669: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11676: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11684: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11689: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11692: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11697: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11701: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11710: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11714: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11716: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11720: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11723: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11731: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11737: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11742: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11746: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11750: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11759: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11761: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11770: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11777: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11781: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11788: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11791: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11795: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11801: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11808: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11817: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11824: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);