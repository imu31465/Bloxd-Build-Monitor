export const id = 38;
export const ids = [38];
export const modules = {
  12896: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      f: () => OU,
      h: () => pU,
      k: () => TU
    });
    var nU = eU(2719);

    function FU() {
      var UU, jU;
      return null !== (UU = null === (jU = nU.e.get("_spectatorHud")) || void 0 === jU ? void 0 : jU.watchingId) && void 0 !== UU ? UU : null
    }

    function OU() {
      return null !== FU()
    }

    function pU(UU) {
      return function() {
        OU() || UU(...arguments)
      }
    }

    function KU(UU, jU) {
      if (null === UU || void 0 === UU) return !1;
      const eU = FU();
      return null === eU ? jU(UU) : `${UU}` === `${eU}`
    }

    function TU(UU) {
      let jU = FU();
      return nU.e.subscribe("_spectatorHud", (() => {
        const eU = FU();
        eU !== jU && (jU = eU, UU(eU))
      }))
    }
  },
  12296: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => FU,
      f: () => OU,
      h: () => AU,
      l: () => uU,
      n: () => wU,
      p: () => KU,
      q: () => nU,
      s: () => lU,
      t: () => JU
    });
    const nU = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      FU = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: nU
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      OU = {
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
      pU = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      KU = UU => {
        var jU;
        return null !== (jU = pU.find((jU => jU.includes(UU)))) && void 0 !== jU ? jU : [UU]
      },
      TU = Object.fromEntries(FU.flatMap((UU => {
        let {
          group: jU,
          actions: eU
        } = UU;
        return eU.map((UU => [UU, jU]))
      }))),
      wU = UU => TU[UU],
      qU = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      uU = UU => {
        var jU;
        return [wU(UU), ...null !== (jU = qU[UU]) && void 0 !== jU ? jU : []]
      },
      AU = new Set(["menu", "inventory", "keyboard"]),
      lU = {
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
      JU = new Set(["forward", "backward", "left", "right"])
  },
  12287: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => qU,
      F: () => cU,
      J: () => EU,
      b: () => fU,
      d: () => DU,
      g: () => AU,
      h: () => lU,
      i: () => ZU,
      l: () => oU,
      m: () => XU,
      p: () => HU,
      s: () => BU,
      u: () => SU,
      x: () => tU,
      z: () => NU
    });
    var nU = eU(12296),
      FU = eU(12298),
      OU = eU(12264),
      pU = eU(12313);
    const KU = UU => {
        var jU, eU;
        return null !== (jU = null === (eU = nU.b.find((jU => {
          let [eU] = jU;
          return eU === UU
        }))) || void 0 === eU ? void 0 : eU[1]) && void 0 !== jU ? jU : UU
      },
      TU = (UU, jU) => {
        var eU;
        const FU = KU(jU);
        return null !== (eU = UU[FU]) && void 0 !== eU ? eU : nU.f[FU]
      },
      wU = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((UU => {
        let [jU, eU] = UU;
        return [
          [jU, eU],
          [eU, jU]
        ]
      }))),
      qU = (UU, jU) => null !== UU && void 0 !== UU ? UU : "nintendo" === jU,
      uU = UU => qU((0, FU.e)().swapConfirmBack, (0, FU.i)()) && wU.get(UU) || UU,
      AU = UU => TU((0, FU.e)().bindings, uU(UU)),
      lU = UU => nU.f[KU(uU(UU))],
      JU = Object.keys(nU.f),
      WU = UU => "gameplay" === (0, nU.n)(UU) ? ["gameplay"] : (0, nU.l)(UU),
      aU = (UU, jU) => {
        const eU = WU(jU);
        return WU(UU).some((UU => eU.includes(UU)))
      },
      zU = (UU, jU, eU) => {
        const FU = TU(UU, jU),
          pU = new Set((0, nU.p)(jU)),
          wU = [...pU];
        for (let nU = wU.pop(); nU; nU = wU.pop())
          for (const jU of JU) {
            const OU = TU(UU, jU);
            pU.has(jU) || OU !== eU && OU !== FU || !aU(nU, jU) || (pU.add(jU), wU.push(jU))
          }
        const qU = {
          ...UU
        };
        for (const uU of pU) {
          const jU = TU(UU, uU) === FU ? eU : FU,
            pU = (0, nU.l)(uU).some((UU => nU.h.has(UU)));
          if ((0, OU.J)(jU) && pU) return null;
          qU[KU(uU)] = jU
        }
        for (const OU of Object.keys(qU)) qU[OU] === nU.f[OU] && delete qU[OU];
        return qU
      },
      fU = (UU, jU) => null !== zU((0, FU.e)().bindings, uU(UU), jU),
      tU = (UU, jU) => {
        if (AU(UU) === jU) return !0;
        const eU = zU((0, FU.e)().bindings, uU(UU), jU);
        return !!eU && ((0, FU.l)({
          bindings: eU
        }), !0)
      },
      HU = (UU, jU) => {
        const eU = (0, nU.p)(jU);
        return JU.filter((jU => KU(jU) === jU && !eU.includes(jU) && TU(UU, uU(jU)) !== AU(jU)))
      },
      DU = ["southpaw", "triggersSwapped"],
      RU = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      LU = UU => Object.keys(RU[UU]),
      SU = (UU, jU) => "southpaw" === UU ? jU.swapSticks : LU(UU).every((eU => TU(jU.bindings, eU) === RU[UU][eU])),
      cU = (UU, jU) => {
        const eU = (0, FU.e)();
        let OU = eU.bindings;
        for (const FU of LU(UU)) {
          const eU = jU ? RU[UU][FU] : nU.f[FU];
          if (OU = zU(OU, FU, eU), !OU) return !1
        }
        return (0, FU.l)({
          swapSticks: "southpaw" === UU ? jU : eU.swapSticks,
          bindings: OU
        }), !0
      },
      NU = () => {
        (0, FU.l)({
          swapSticks: !1,
          bindings: {}
        })
      },
      XU = () => (0, FU.e)().swapSticks ? "RightStick" : "LeftStick",
      oU = () => (0, FU.e)().swapSticks ? "LeftStick" : "RightStick",
      EU = UU => (0, FU.e)().swapSticks && (0, OU.J)(UU),
      BU = UU => EU(UU) ? XU() : oU(),
      ZU = UU => {
        if (nU.t.has(UU)) return XU();
        const jU = nU.s[UU];
        return jU && ("leaderboard" !== jU || (0, pU.g)(UU, (0, pU.d)())) ? AU(jU) : null
      }
  },
  12255: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      ControllerCategory: () => HK,
      ControllerGlyph: () => RF,
      ControllerRoot: () => tp,
      PadLobbyShortcuts: () => hp,
      PadSneakChip: () => Np,
      PadTooltip: () => op,
      attachPressToContinue: () => kp,
      getBoundButton: () => qU.g,
      getControllerSettings: () => AU.e,
      getGlyphForNoaAction: () => qU.i,
      getInventoryCursorState: () => RK,
      getMenuShortcutButton: () => xe,
      getPadGlyphIconName: () => Lp,
      getPadGlyphIconUrl: () => Sp,
      getPadRepeatTiming: () => WU.f,
      handOverPadFocus: () => SK,
      hasActivePad: () => DK,
      isPadSteppingSlots: () => LK
    });
    const nU = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var FU = eU(1527),
      OU = eU(1921),
      pU = eU(12260),
      KU = eU(91),
      TU = eU(15),
      wU = eU(22),
      qU = eU(12287),
      uU = eU(12321),
      AU = eU(12298),
      lU = eU(12327),
      JU = eU(12264),
      WU = eU(12807),
      aU = eU(12809),
      zU = eU(2332);
    const fU = (UU, jU, eU) => Math.max(jU, Math.min(eU, UU)),
      tU = UU => Math.min(UU.width, UU.height) / 720,
      HU = UU => Math.max(.15, UU);
    class DU {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(UU, jU) {
        const eU = Math.hypot(UU.x, UU.y) >= (UU => Math.max(.3, UU))(jU);
        return this.locked ? (this.locked = eU, !1) : eU
      }
    }
    const RU = (UU, jU) => {
        const eU = fU(jU.dtMs, 0, 100),
          nU = eU / 1e3,
          FU = tU(jU.viewport) * (jU.cursorSpeedPercent / 100),
          OU = (0, JU.j)(jU.stick, HU(jU.moveDeadzone)),
          pU = Math.hypot(OU.x, OU.y),
          KU = ((UU, jU, eU) => {
            if (jU < .3) return 0;
            const nU = eU / 350;
            return jU >= .85 ? Math.min(1, UU + nU) : Math.max(0, UU - nU)
          })(UU.speedRamp, pU, eU);
        let TU = UU.x,
          wU = UU.y;
        if (pU > 0) {
          const UU = .45 + .55 * KU,
            eU = jU.context.overInteractive ? .45 : 1,
            qU = 1400 * (UU => {
              const jU = fU(UU, 0, 1);
              return .3 * jU + .7 * jU * jU
            })(pU) * FU * UU * eU;
          TU += OU.x / pU * qU * nU, wU += OU.y / pU * qU * nU
        }
        const qU = Math.hypot(jU.dpad.x, jU.dpad.y);
        if (qU > 0) {
          const UU = 500 * FU;
          TU += jU.dpad.x / qU * UU * nU, wU += jU.dpad.y / qU * UU * nU
        }
        const uU = jU.context.magnetTarget;
        if (uU && pU < .3 && 0 === qU) {
          const UU = ((UU, jU, eU, nU, FU) => {
            const OU = jU.x - UU.x,
              pU = jU.y - UU.y,
              KU = Math.hypot(OU, pU);
            if (0 === KU) return {
              x: 0,
              y: 0
            };
            const TU = Math.min(KU, FU * (1 - nU / .3));
            let wU = OU / KU * TU,
              qU = pU / KU * TU;
            if (nU > 0) {
              const UU = eU.x / nU,
                jU = eU.y / nU,
                FU = wU * UU + qU * jU;
              FU < 0 && (wU -= FU * UU, qU -= FU * jU)
            }
            return {
              x: wU,
              y: qU
            }
          })({
            x: TU,
            y: wU
          }, uU, OU, pU, 120 * tU(jU.viewport) * nU);
          TU += UU.x, wU += UU.y
        }
        return {
          x: fU(TU, 0, Math.max(0, jU.viewport.width - 1)),
          y: fU(wU, 0, Math.max(0, jU.viewport.height - 1)),
          speedRamp: KU
        }
      },
      LU = UU => {
        const jU = (0, JU.j)(UU, .2);
        return 0 !== jU.x || 0 !== jU.y
      },
      SU = (UU, jU) => {
        const eU = (0, JU.j)(UU, .2),
          nU = Math.hypot(eU.x, eU.y);
        if (0 === nU) return {
          x: 0,
          y: 0
        };
        const FU = nU * nU * 1600,
          OU = fU(jU, 0, 100) / 1e3;
        return {
          x: eU.x / nU * FU * OU,
          y: eU.y / nU * FU * OU
        }
      },
      cU = (UU, jU) => "y" === jU ? UU.scrollHeight > UU.clientHeight + 1 : UU.scrollWidth > UU.clientWidth + 1,
      NU = (UU, jU) => {
        if (!cU(UU, jU)) return !1;
        const eU = getComputedStyle(UU),
          nU = "y" === jU ? eU.overflowY : eU.overflowX;
        return "auto" === nU || "scroll" === nU
      },
      XU = (UU, jU, eU) => {
        for (let OU = UU instanceof HTMLElement ? UU : null !== (nU = null === UU || void 0 === UU ? void 0 : UU.parentElement) && void 0 !== nU ? nU : null; OU; OU = OU.parentElement) {
          var nU;
          if (NU(OU, jU)) return OU;
          if (OU === eU) return null
        }
        if (eU) return null;
        const FU = document.scrollingElement;
        return FU instanceof HTMLElement && cU(FU, jU) ? FU : null
      },
      oU = new WeakMap,
      EU = (UU, jU) => {
        const eU = performance.now(),
          nU = oU.get(UU);
        if (nU && nU.axis === jU && eU - nU.atMs < 500 && (!nU.container || nU.container.isConnected)) return nU.container;
        const FU = BU(UU, jU);
        return oU.set(UU, {
          axis: jU,
          atMs: eU,
          container: FU
        }), FU
      },
      BU = (UU, jU) => {
        let eU = NU(UU, jU) ? UU : null,
          nU = eU ? eU.clientWidth * eU.clientHeight : 0;
        for (const FU of UU.querySelectorAll("*")) {
          const UU = FU.clientWidth * FU.clientHeight;
          UU > nU && NU(FU, jU) && (eU = FU, nU = UU)
        }
        return eU
      },
      ZU = (UU, jU, eU) => "y" === jU ? eU < 0 ? UU.scrollTop > 0 : UU.scrollTop + UU.clientHeight < UU.scrollHeight - 1 : eU < 0 ? UU.scrollLeft > 0 : UU.scrollLeft + UU.clientWidth < UU.scrollWidth - 1,
      rU = (UU, jU, eU) => {
        "y" === jU ? UU.scrollBy({
          top: eU,
          behavior: "instant"
        }) : UU.scrollBy({
          left: eU,
          behavior: "instant"
        })
      },
      YU = UU => {
        if (!UU || UU === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const jU = UU.getBoundingClientRect(),
          eU = Math.max(0, jU.left),
          nU = Math.max(0, jU.top);
        return new DOMRect(eU, nU, Math.min(window.innerWidth, jU.right) - eU, Math.min(window.innerHeight, jU.bottom) - nU)
      },
      IU = (UU, jU) => UU.left < jU.right && jU.left < UU.right && UU.top < jU.bottom && jU.top < UU.bottom;
    var GU = eU(70),
      hU = eU(1406),
      VU = eU.n(hU),
      yU = eU(1435);
    let iU = 0,
      gU = !1;
    class QU {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(UU) {
        this.element = UU, this.shownKey = "", this.gap = null
      }
      show(UU) {
        const jU = this.element;
        if (!jU) return;
        const eU = UU ? this.keepOnScreen(jU, UU) : null,
          nU = eU ? `${eU.left},${eU.top},${eU.width},${eU.height}` : "";
        if (nU === this.shownKey) return;
        const FU = "" === this.shownKey;
        this.shownKey = nU, jU.classList.toggle("Visible", null !== eU), eU && (jU.classList.toggle("Snap", FU), jU.style.width = `${eU.width}px`, jU.style.height = `${eU.height}px`, jU.style.transform = `translate(${eU.left}px, ${eU.top}px)`, FU && (jU.offsetWidth, jU.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(UU, jU) {
        var eU;
        const nU = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!gU){gU=!0;const UU=document.createElement("div");UU.setAttribute("aria-hidden","true"),UU.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(UU),new ResizeObserver((()=>{iU++})).observe(UU)}return String(iU)})()}`;
        (null === (eU = this.gap) || void 0 === eU ? void 0 : eU.key) !== nU && (this.gap = {
          px: parseFloat(getComputedStyle(UU).paddingLeft) || 0,
          key: nU
        });
        const FU = this.gap.px + 2,
          OU = Math.max(jU.left, FU),
          pU = Math.max(jU.top, FU),
          KU = Math.min(jU.left + jU.width, window.innerWidth - FU),
          TU = Math.min(jU.top + jU.height, window.innerHeight - FU);
        return KU <= OU || TU <= pU ? jU : {
          left: OU,
          top: pU,
          width: KU - OU,
          height: TU - pU
        }
      }
    }
    const CU = UU => {
      let {
        placer: jU,
        className: eU
      } = UU;
      const nU = (0, GU.useCallback)((UU => {
        jU.setElement(UU)
      }), [jU]);
      return (0, yU.jsx)("div", {
        ref: nU,
        className: VU()("PadReticle", eU),
        "aria-hidden": !0
      })
    };
    var mU = eU(12814);
    const kU = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const sU = new class {
      constructor() {
        this.state = kU, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(UU) {
        if (jU = this.state, eU = UU, (jU.visible || eU.visible) && (jU.visible !== eU.visible || jU.x !== eU.x || jU.y !== eU.y || jU.pressed !== eU.pressed)) {
          var jU, eU;
          this.state = UU;
          for (const jU of this.listeners) jU(UU)
        }
      }
      hide() {
        this.set(kU)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    };
    var bU = eU(12827);
    const MU = (UU, jU) => {
        let {
          kind: eU,
          holding: nU,
          hasPress: FU,
          hasBack: OU,
          slotHasItem: pU
        } = jU;
        switch (UU) {
          case "primary":
            return "slot" === eU ? "slotPrimary" : "recipe" === eU || "button" === eU ? FU ? "pressPrimary" : "click" : "textField" === eU ? "openKeyboard" : null;
          case "secondary":
            return "slot" === eU ? "slotSecondary" : "button" !== eU && "recipe" !== eU || !FU ? null : "pressSecondary";
          case "quickMove":
            return "slot" === eU && pU ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === eU && pU && !nU ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return nU ? "cancel" : OU ? "pressBack" : "close"
        }
      },
      xU = UU => {
        const jU = [];
        if (UU.hotbarPicking) return jU.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), jU.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), jU;
        if (UU.holding) "slot" === UU.kind ? (jU.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), jU.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === UU.kind && jU.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), jU.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), jU.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), UU.openButtonCloses && jU.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var eU;
          "slot" === UU.kind && UU.slotHasItem ? (jU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), jU.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), jU.push({
            actions: ["inventoryQuickMove"],
            labelKey: UU.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), jU.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), jU.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== UU.kind && "recipe" !== UU.kind || !UU.pressHints ? "button" === UU.kind || "recipe" === UU.kind ? jU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === UU.kind && jU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (UU.pressHints.primary && jU.push({
            actions: ["inventoryPrimary"],
            labelKey: UU.pressHints.primary
          }), UU.pressHints.secondary && jU.push({
            actions: ["inventorySecondary"],
            labelKey: UU.pressHints.secondary
          }));
          const nU = null === (eU = UU.pressHints) || void 0 === eU ? void 0 : eU.back;
          nU && jU.push({
            actions: ["inventoryClose"],
            labelKey: nU
          });
          const FU = [];
          UU.openButtonCloses && FU.push("inventory"), nU || FU.push("inventoryClose"), FU.length > 0 && jU.push({
            actions: FU,
            labelKey: "inventoryClose"
          })
        }
        return jU.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), UU.hasCategories ? jU.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : UU.hasList && jU.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), jU
      };
    var vU = eU(12831),
      PU = eU(3258);
    class dU {
      constructor(UU) {
        this.probes = UU, this.byContainer = new Map, this.byParent = new Map
      }
      find(UU, jU) {
        const eU = XU(UU, "y", jU);
        if (!eU) return null;
        let nU = this.byContainer.get(eU);
        return nU || (this.probes.push({
          element: eU,
          rect: nj(eU.getBoundingClientRect())
        }), nU = {
          container: eU,
          box: YU(eU),
          group: ej(eU)
        }, this.byContainer.set(eU, nU)), nU
      }
      findForParent(UU, jU) {
        let eU = this.byParent.get(UU);
        return void 0 === eU && (eU = this.find(UU, jU), this.byParent.set(UU, eU)), eU
      }
    }
    const Uj = new WeakMap;
    let jj = 0;
    const ej = UU => {
        let jU = Uj.get(UU);
        return jU || (jU = "el:" + jj++, Uj.set(UU, jU)), jU
      },
      nj = UU => ({
        left: UU.left,
        top: UU.top,
        width: UU.width,
        height: UU.height
      }),
      Fj = UU => UU.width > 0 && UU.height > 0,
      Oj = (UU, jU) => Fj(UU) && UU.left + UU.width > 0 && UU.top + UU.height > 0 && UU.left < jU.width && UU.top < jU.height,
      pj = (UU, jU, eU) => {
        const nU = UU.top + UU.height / 2;
        return Oj(UU, jU) && (!eU || nU >= eU.top && nU <= eU.bottom)
      },
      Kj = UU => ({
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2
      }),
      Tj = (UU, jU, eU) => UU < 0 ? eU >= 0 ? 0 : jU - 1 : ((UU + eU) % jU + jU) % jU,
      wj = UU => "Left" === UU || "Right" === UU,
      qj = (UU, jU, eU) => {
        const nU = wj(eU),
          FU = nU ? UU.top : UU.left,
          OU = nU ? UU.height : UU.width,
          pU = nU ? jU.top : jU.left,
          KU = nU ? jU.height : jU.width,
          TU = Math.max(0, Math.max(pU - (FU + OU), FU - (pU + KU)));
        return OU > 1.5 * KU ? {
          gap: TU,
          offset: Math.max(0, pU - FU) + .1 * Math.max(0, FU - pU)
        } : {
          gap: TU,
          offset: Math.abs(pU + KU / 2 - (FU + OU / 2))
        }
      },
      uj = (UU, jU, eU) => {
        const nU = ((UU, jU, eU) => {
          const nU = Kj(UU),
            FU = Kj(jU),
            OU = wj(eU) ? Math.min(UU.width, jU.width) / 4 : Math.min(UU.height, jU.height) / 4;
          switch (eU) {
            case "Right":
              return FU.x - nU.x >= OU ? Math.max(0, jU.left - (UU.left + UU.width)) : null;
            case "Left":
              return nU.x - FU.x >= OU ? Math.max(0, UU.left - (jU.left + jU.width)) : null;
            case "Down":
              return FU.y - nU.y >= OU ? Math.max(0, jU.top - (UU.top + UU.height)) : null;
            case "Up":
              return nU.y - FU.y >= OU ? Math.max(0, UU.top - (jU.top + jU.height)) : null
          }
        })(UU, jU, eU);
        if (null === nU) return null;
        const FU = qj(UU, jU, eU);
        return nU + 3 * FU.gap + .5 * FU.offset
      },
      Aj = (UU, jU) => jU.visible || null !== jU.scrollGroup && jU.scrollGroup === UU.scrollGroup,
      lj = (UU, jU, eU, nU) => {
        let FU = null,
          OU = 1 / 0;
        for (const pU of jU) {
          if (pU.key === UU.key || !Aj(UU, pU) || !nU(pU)) continue;
          const jU = uj(UU.rect, pU.rect, eU);
          null !== jU && jU < OU && (FU = pU, OU = jU)
        }
        return FU
      },
      Jj = (UU, jU, eU) => {
        const nU = lj(UU, jU, eU, (() => !0));
        if (!nU || wj(eU) || null === UU.scrollGroup || nU.scrollGroup === UU.scrollGroup) return nU;
        const FU = lj(UU, jU, eU, (jU => 0 === qj(UU.rect, jU.rect, eU).gap));
        return null !== FU && void 0 !== FU ? FU : nU
      },
      Wj = (UU, jU, eU) => {
        let nU = null,
          FU = 1 / 0;
        for (const OU of jU) {
          if (!OU.visible || eU && !eU(OU)) continue;
          const jU = Kj(OU.rect),
            pU = Math.hypot(jU.x - UU.x, jU.y - UU.y);
          pU < FU && (nU = OU, FU = pU)
        }
        return nU
      },
      aj = UU => {
        const {
          rect: jU,
          clip: eU
        } = UU;
        if (!eU) return jU;
        const nU = Math.max(jU.left, eU.left),
          FU = Math.max(jU.top, eU.top);
        return {
          left: nU,
          top: FU,
          width: Math.min(jU.left + jU.width, eU.left + eU.width) - nU,
          height: Math.min(jU.top + jU.height, eU.top + eU.height) - FU
        }
      },
      zj = (UU, jU) => jU.x >= UU.left && jU.x < UU.left + UU.width && jU.y >= UU.top && jU.y < UU.top + UU.height,
      fj = (UU, jU) => {
        let eU = null,
          nU = 1 / 0;
        for (const FU of jU) {
          const jU = aj(FU);
          (FU.visible || FU.clip) && zj(jU, UU) && (jU.width * jU.height < nU && (eU = FU, nU = jU.width * jU.height))
        }
        return eU
      },
      tj = UU => {
        let jU = null;
        for (const eU of UU) {
          if (!eU.visible) continue;
          if (!jU) {
            jU = eU;
            continue
          }
          const UU = Math.min(jU.rect.height, eU.rect.height) / 2,
            nU = eU.rect.top - jU.rect.top;
          (nU < -UU || Math.abs(nU) <= UU && eU.rect.left < jU.rect.left) && (jU = eU)
        }
        return jU
      },
      Hj = (UU, jU, eU, nU, FU) => {
        const OU = FU % jU,
          pU = Math.floor(FU / jU);
        return {
          left: UU.left + OU * eU,
          top: UU.top + pU * nU,
          width: UU.width,
          height: UU.height
        }
      },
      Dj = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Rj = ".LazyLoadedItemWrapper",
      Lj = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Sj = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      cj = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Nj = UU => UU.hasAttribute("data-inven-idx") ? "slot" : UU.hasAttribute("data-recipe-key") ? "recipe" : UU.hasAttribute("data-craft-ingredient") || (0, PU.t)(UU) ? "info" : (0, mU.G)(UU) ? "textField" : "button",
      Xj = (UU, jU) => "slot" === jU ? Number(UU.getAttribute("data-inven-idx")) : null,
      oj = UU => UU.matches(Rj) ? UU.querySelector(Lj) : UU,
      Ej = UU => {
        var jU, eU;
        return {
          element: UU,
          recipe: null !== (jU = UU && (null === (eU = oj(UU)) || void 0 === eU ? void 0 : eU.getAttribute("data-recipe-key"))) && void 0 !== jU ? jU : null
        }
      },
      Bj = UU => {
        const jU = oj(UU);
        if (!jU) return {
          kind: "pending",
          idx: null
        };
        const eU = Nj(jU);
        return {
          kind: eU,
          idx: Xj(jU, eU)
        }
      },
      Zj = UU => {
        const jU = [];
        for (const [eU, nU] of Sj) {
          UU.matches(nU) && jU.push([eU, UU]);
          for (const FU of UU.querySelectorAll(nU)) jU.push([eU, FU])
        }
        return jU
      },
      rj = (UU, jU) => {
        for (const [eU, nU] of UU)
          if (nU.contains(jU)) return eU;
        return "other"
      },
      Yj = (UU, jU, eU, nU, FU, OU, pU, KU) => {
        var TU;
        const wU = UU.children,
          qU = nj(wU[0].getBoundingClientRect()),
          uU = [{
            element: wU[0],
            rect: qU
          }];
        if (OU.push(uU[0]), 0 === qU.width || 0 === qU.height) return;
        let AU = 1;
        for (; AU < wU.length && Math.abs(wU[AU].getBoundingClientRect().top - qU.top) < 1;) AU++;
        const lU = UU => {
            const jU = {
              element: wU[UU],
              rect: nj(wU[UU].getBoundingClientRect())
            };
            return OU.push(jU), uU.push(jU), jU.rect
          },
          JU = AU > 1 ? lU(1).left - qU.left : qU.width,
          WU = wU.length > AU ? lU(AU).top - qU.top : qU.height,
          aU = pU.find(UU, jU);
        let zU = null;
        if (aU) {
          var fU;
          const {
            container: UU,
            box: jU
          } = aU;
          zU = null !== (fU = KU.get(UU)) && void 0 !== fU ? fU : null, zU || (zU = {
            top: UU.scrollTop,
            left: UU.scrollLeft,
            box: jU,
            viewport: nU,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, KU.set(UU, zU)), zU.probes.push(...uU)
        }
        const tU = FU.length;
        for (let LU = 0; LU < wU.length; LU++) {
          var HU, DU, RU;
          const UU = wU[LU],
            jU = Hj(qU, AU, JU, WU, LU),
            OU = UU.firstElementChild ? UU.querySelector(Lj) : null,
            pU = OU ? Nj(OU) : "pending";
          FU.push({
            key: ej(UU),
            rect: jU,
            panel: eU,
            scrollGroup: null !== (HU = null === aU || void 0 === aU ? void 0 : aU.group) && void 0 !== HU ? HU : null,
            visible: pj(jU, nU, null === aU || void 0 === aU ? void 0 : aU.box),
            clip: null !== (DU = null === aU || void 0 === aU ? void 0 : aU.box) && void 0 !== DU ? DU : null,
            element: UU,
            kind: pU,
            idx: OU ? Xj(OU, pU) : null,
            scrollContainer: null !== (RU = null === aU || void 0 === aU ? void 0 : aU.container) && void 0 !== RU ? RU : null
          })
        }
        null === (TU = zU) || void 0 === TU || TU.targets.push(...FU.slice(tU))
      },
      Ij = UU => UU instanceof Element && null !== UU.closest(Rj),
      Gj = UU => null !== UU.scrollContainer && Ij(UU.element);
    class hj {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(UU, jU, eU, nU) {
        this.latched = {
          source: UU,
          focusKey: jU,
          sinceMs: eU,
          hold: {
            id: ++this.presses,
            holdMs: nU
          }
        }
      }
      update(UU, jU, eU) {
        const nU = this.latched;
        return nU ? UU && jU === nU.focusKey ? eU - nU.sinceMs < nU.hold.holdMs ? null : (this.latched = null, nU.source) : (this.latched = null, null) : null
      }
      getHold() {
        var UU, jU;
        return null !== (UU = null === (jU = this.latched) || void 0 === jU ? void 0 : jU.hold) && void 0 !== UU ? UU : null
      }
      reset() {
        this.latched = null
      }
    }
    var Vj = eU(12838);
    const yj = {
        kind: "none"
      },
      ij = UU => ({
        x: UU.clientX,
        y: UU.clientY
      }),
      gj = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Qj {
      constructor() {
        this.hovered = yj, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(UU, jU, eU, nU, FU) {
        const OU = null !== jU ? {
            kind: "slot",
            idx: jU
          } : eU ? {
            kind: "element",
            element: eU
          } : yj,
          pU = `${FU}|${Math.round(nU.clientX)},${Math.round(nU.clientY)}`,
          KU = (TU = this.hovered, wU = OU, "slot" === TU.kind && "slot" === wU.kind ? TU.idx === wU.idx : "element" === TU.kind && "element" === wU.kind ? TU.element === wU.element : TU.kind === wU.kind);
        var TU, wU;
        if (KU && pU === this.signature) return;
        const qU = !KU || FU !== this.holding || "" === this.signature;
        this.signature = pU, this.holding = FU, this.lastPoint = nU;
        const uU = this.hovered;
        if (this.hovered = OU, "slot" === OU.kind) return this.leaveElement(uU, null, nU), void(qU ? UU.hover(OU.idx, nU) : UU.moveTo(nU));
        if (KU) return void("element" === OU.kind ? (0, mU.r)(OU.element, OU.element, ij(nU)) : UU.hover(null, nU));
        UU.hover(null, nU);
        const AU = "element" === OU.kind ? OU.element : null;
        "element" === uU.kind ? (0, mU.r)(uU.element, AU, ij(nU)) : AU && (0, mU.r)(null, AU, ij(nU))
      }
      invalidate() {
        this.signature = ""
      }
      clear(UU) {
        const jU = this.hovered;
        this.hovered = yj, this.signature = "", "none" !== jU.kind && (this.leaveElement(jU, null, this.lastPoint), UU && "slot" === jU.kind && UU.hover(null, this.lastPoint))
      }
      leaveElement(UU, jU, eU) {
        "element" === UU.kind && (0, mU.r)(UU.element, jU, ij(eU))
      }
    }
    class Cj {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(UU, jU) {
        LU(UU) && (this.lastTiltedMs = jU)
      }
      allowsClick(UU) {
        return UU - this.lastTiltedMs > 150
      }
    }
    class mj {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(UU) {
        return 0 !== (0, JU.j)(UU, .2).y
      }
      step(UU, jU, eU) {
        UU !== this.container && (this.container = UU, this.remainder = 0);
        const nU = SU(jU, eU).y;
        if (0 === nU) return this.remainder = 0, !1;
        const FU = this.remainder + nU,
          OU = Math.trunc(FU);
        if (this.remainder = FU - OU, 0 === OU) return !1;
        const pU = UU.scrollTop;
        return UU.scrollTop = pU + OU, UU.scrollTop !== pU
      }
      current() {
        var UU;
        return null !== (UU = this.container) && void 0 !== UU && UU.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var kj = eU(12847);
    const sj = "[data-pad-inventory-default]",
      bj = ".HotBarGameItemsContainer .InvenItem.Selected",
      Mj = {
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
      xj = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      vj = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Pj = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      dj = [...vj, ...Pj],
      Ue = () => {
        return UU = (0, qU.g)("inventory"), !dj.map(qU.g).includes(UU) && !(0, JU.J)(UU);
        var UU
      },
      je = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      ee = (UU, jU) => {
        const eU = !(null === jU || void 0 === jU || !jU.isHolding());
        return function(UU, jU) {
          const eU = UU.find((UU => UU.visible && jU(UU)));
          if (eU) return eU;
          for (var nU = arguments.length, FU = new Array(nU > 2 ? nU - 2 : 0), OU = 2; OU < nU; OU++) FU[OU - 2] = arguments[OU];
          for (const pU of FU) {
            const jU = tj(UU.filter(pU));
            if (jU) return jU
          }
          return tj(UU)
        }(UU, (UU => {
          const {
            element: jU
          } = UU;
          return jU.matches(sj) || null !== jU.querySelector(sj) || jU.matches(bj)
        }), (UU => "slot" === UU.kind ? eU || null !== UU.idx && !(null === jU || void 0 === jU || !jU.hasItemAt(UU.idx)) : "recipe" === UU.kind || "pending" === UU.kind), (UU => "slot" === UU.kind || "button" === UU.kind))
      };
    class ne {
      constructor() {
        this.set = null, this.observer = new MutationObserver((UU => {
          UU.some((UU => !Ij(UU.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = UU => {
          this.scrolled(UU.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const UU = [],
              jU = [];
            let eU = !1;
            const nU = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              FU = new Map,
              OU = new dU(jU);
            for (const uU of document.querySelectorAll(Dj)) {
              const qU = Zj(uU);
              eU ||= null !== uU.querySelector(".CreativeCategoryTab");
              for (const eU of uU.querySelectorAll(`${Rj}:first-child`)) {
                const pU = eU.parentElement;
                Yj(pU, uU, rj(qU, pU), nU, UU, jU, OU, FU)
              }
              for (const eU of uU.querySelectorAll(Lj)) {
                var pU, KU, TU, wU;
                if (eU.closest(Rj) || eU.closest("[data-pad-ignore]")) continue;
                const AU = null === (pU = eU.parentElement) || void 0 === pU ? void 0 : pU.closest(Lj);
                if (AU && uU.contains(AU)) continue;
                const lU = Nj(eU),
                  JU = Xj(eU, lU);
                if (-1 === JU) continue;
                const WU = nj(eU.getBoundingClientRect());
                jU.push({
                  element: eU,
                  rect: WU
                });
                const aU = OU.findForParent(eU.parentElement, uU),
                  zU = aU && !FU.has(aU.container) ? aU : null;
                (zU ? Fj(WU) : Oj(WU, nU)) && UU.push({
                  key: ej(eU),
                  rect: WU,
                  panel: rj(qU, eU),
                  scrollGroup: null !== (KU = null === zU || void 0 === zU ? void 0 : zU.group) && void 0 !== KU ? KU : null,
                  visible: pj(WU, nU, null === zU || void 0 === zU ? void 0 : zU.box),
                  clip: null !== (TU = null === zU || void 0 === zU ? void 0 : zU.box) && void 0 !== TU ? TU : null,
                  element: eU,
                  kind: lU,
                  idx: JU,
                  scrollContainer: null !== (wU = null === zU || void 0 === zU ? void 0 : zU.container) && void 0 !== wU ? wU : null
                })
              }
            }
            for (const [uU, AU] of FU) AU.holdsOthers = jU.some((UU => UU.element !== uU && uU.contains(UU.element) && !UU.element.closest(Rj)));
            const qU = new Map;
            for (const uU of UU) qU.set(uU.element, uU);
            return {
              targets: UU,
              byElement: qU,
              hasCategories: eU,
              probes: jU,
              scrollers: FU
            }
          })(), this.observer.disconnect();
          for (const UU of document.querySelectorAll(Dj)) this.observer.observe(UU, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(UU) {
        !this.set || UU instanceof Element && ((UU, jU) => {
          const eU = UU.scrollers.get(jU);
          if (!eU || eU.holdsOthers || jU.scrollLeft !== eU.left) return !1;
          const nU = jU.scrollTop - eU.top;
          if (0 === nU) return !0;
          eU.top = jU.scrollTop;
          for (const FU of eU.probes) FU.rect.top -= nU;
          for (const FU of eU.targets) FU.rect.top -= nU, FU.visible = pj(FU.rect, eU.viewport, eU.box);
          return !0
        })(this.set, UU) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((UU => {
          return jU = UU.rect, eU = UU.element.getBoundingClientRect(), !(jU.left === eU.left && jU.top === eU.top && jU.width === eU.width && jU.height === eU.height);
          var jU, eU
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Fe = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(JU.E.map((UU => [UU, (0, WU.c)(JU.F)]))), this.stickRepeat = new JU.b((0, WU.c)(JU.nb)), this.pageUpTimer = (0, WU.c)(JU.gb), this.pageDownTimer = (0, WU.c)(JU.gb), this.stickGate = new DU, this.pointer = null, this.activePress = null, this.dropLatch = new hj, this.scroller = new mj, this.scrollStickClick = new Cj, this.hover = new Qj, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new QU, this.targets = new ne, this.hasCategories = !1, this.wasShowing = !1, this.state = Vj.e, this.isActive = () => (0, vU.f)(), this.isShowing = () => "inventory" === uU.b.getActiveConsumerName() && (0, lU.i)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, vU.d)()), (0, vU.f)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var UU;
            this.reopenSlotIdx = null !== (UU = this.focused ? Bj(this.focused).idx : null) && void 0 !== UU ? UU : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, vU.m)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = UU => {
            (0, KU.unstable_batchedUpdates)((() => {
              this.frame(UU)
            }))
          }, this.shouldBlockRealPointer = UU => UU.isTrusted && !(0, zU.q)(UU) && this.isShowing(), this.noteRealPointer = UU => {
            UU instanceof MouseEvent && UU.isTrusted && !(0, zU.q)(UU) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = UU.clientX, this.lastRealPointer.y = UU.clientY)
          }, this.wakePressActs = UU => {
            var jU;
            return UU === (0, qU.g)("inventoryClose") ? !(null !== (jU = (0, vU.d)()) && void 0 !== jU && jU.isHolding()) : !(UU !== (0, qU.g)("inventory") || !Ue()) || ((0, JU.J)(UU) ? this.isNavButton(UU) : Pj.some((jU => (0, qU.g)(jU) === UU)))
          }
        }
        frame(UU) {
          var jU, eU, nU, FU, OU;
          const pU = (0, vU.d)();
          if (!(0, lU.i)()) return void(this.wasShowing && (this.endInteraction(pU), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), UU.wokeDevice && this.focusWakePointer(!(null === pU || void 0 === pU || !pU.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, AU.e)().inventoryNavigation || this.pointer || this.engagePointer();
          const KU = performance.now();
          this.handleNavigation(UU, KU), this.handlePanels(UU), this.handlePaging(UU, KU), this.handleScroll(UU), this.handleButtons(UU, KU, pU), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const TU = this.ensureFocus(),
            wU = this.focusContext(pU);
          this.ring.show(TU);
          const uU = "slot" === wU.kind ? wU.idx : null,
            JU = null !== (jU = null === (eU = wU.actionElement) || void 0 === eU ? void 0 : eU.querySelector(".DoCraftItem")) && void 0 !== jU ? jU : wU.actionElement;
          this.pointer ? (this.hover.sync(pU, uU, JU, ((UU, jU) => {
            const eU = jU ? gj() : 0;
            return {
              clientX: UU.x - eU,
              clientY: UU.y - eU
            }
          })(this.pointer, wU.holding), wU.holding), sU.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: UU.isHeld((0, qU.g)("inventoryPrimary"))
          })) : TU && this.focused && this.hover.sync(pU, uU, JU, ((UU, jU) => {
            if (!jU) return {
              clientX: UU.left + UU.width - 10,
              clientY: UU.top + UU.height / 2 - 10
            };
            const eU = gj();
            return {
              clientX: UU.left + UU.width / 2 - eU,
              clientY: UU.top + UU.height / 2 - eU
            }
          })(TU, wU.holding), wU.holding), this.publishState({
            showing: !0,
            kind: wU.kind,
            holding: wU.holding,
            slotHasItem: wU.slotHasItem,
            pressHints: null !== (nU = null === (FU = wU.press) || void 0 === FU ? void 0 : FU.hints) && void 0 !== nU ? nU : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Gj(this.focusTarget),
            openButtonCloses: Ue(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === wU.kind && !(null === (OU = wU.actionElement) || void 0 === OU || !OU.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(UU) {
          var jU;
          const eU = (0, lU.c)();
          if (!eU) return;
          this.targets.revalidate();
          const nU = this.getTargets().targets;
          this.setFocus(null !== (jU = fj(eU, nU)) && void 0 !== jU ? jU : UU ? Wj(eU, nU, (UU => {
            let {
              rect: jU
            } = UU;
            const nU = Math.max(jU.left - eU.x, 0, eU.x - (jU.left + jU.width)),
              FU = Math.max(jU.top - eU.y, 0, eU.y - (jU.top + jU.height));
            return Math.hypot(nU, FU) <= Math.min(jU.width, jU.height) / 2
          })) : null, !1), "cursor" === (0, AU.e)().inventoryNavigation && (this.pointer = {
            x: eU.x,
            y: eU.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const UU = this.lastRealPointer;
          if (!UU || "keyboardMouse" !== TU.e.get("activeInputDevice")) return;
          const jU = document.elementFromPoint(UU.x, UU.y);
          jU && (0, mU.r)(null, jU, UU)
        }
        endInteraction(UU) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const jU of this.dpadTimers.values()) jU.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(UU), this.ring.hide(), this.releasePointer(), this.publishState(Vj.e)
        }
        getTargets() {
          const UU = this.targets.get();
          return this.hasCategories = UU.hasCategories, UU
        }
        currentTarget() {
          var UU;
          return this.focused && null !== (UU = this.getTargets().byElement.get(this.focused)) && void 0 !== UU ? UU : null
        }
        readFocusRect() {
          const UU = this.focused;
          if (null === UU || void 0 === UU || !UU.isConnected || !UU.closest(Dj)) return null;
          const jU = UU.getBoundingClientRect();
          return jU.width > 0 && jU.height > 0 ? {
            left: jU.left,
            top: jU.top,
            width: jU.width,
            height: jU.height
          } : null
        }
        ensureFocus() {
          const UU = this.readFocusRect();
          if (UU || this.pointer) return UU;
          const {
            targets: jU,
            byElement: eU
          } = this.getTargets();
          let nU = null,
            FU = !1;
          if (this.lastRect) nU = Wj(Kj(this.lastRect), jU);
          else {
            var OU, pU;
            const UU = ((UU, jU) => {
                const eU = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return eU ? ee(UU.filter((UU => eU.contains(UU.element))), jU) : null
              })(jU, (0, vU.d)()),
              KU = jU.find((UU => null !== UU.idx && UU.idx === this.reopenSlotIdx)),
              TU = document.querySelector(bj);
            FU = null !== UU || void 0 !== KU, nU = null !== (OU = null !== (pU = null !== UU && void 0 !== UU ? UU : KU) && void 0 !== pU ? pU : TU && eU.get(TU)) && void 0 !== OU ? OU : tj(jU)
          }
          return this.setFocus(nU, FU), this.lastRect
        }
        setFocus(UU) {
          let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          UU && (this.focused = UU.element, this.focusTarget = UU, this.panelMemory.set(UU.panel, UU.element), jU && UU.scrollContainer && ((UU, jU) => {
            const eU = UU.getBoundingClientRect(),
              nU = YU(jU),
              FU = jU.scrollTop;
            return eU.top < nU.top ? jU.scrollTop -= nU.top - eU.top : eU.bottom > nU.bottom && (jU.scrollTop += eU.bottom - nU.bottom), jU.scrollTop !== FU
          })(UU.element, UU.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, AU.e)().inventoryNavigation) {
              if (this.lastRect) {
                const UU = Kj(this.lastRect);
                this.pointer = {
                  x: UU.x,
                  y: UU.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const UU = this.lastRect ? Kj(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: UU.x,
            y: UU.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, sU.hide()
        }
        hoverAtPointer() {
          var UU;
          const jU = fj(this.pointer, this.getTargets().targets);
          this.focusTarget = jU, (null === jU || void 0 === jU ? void 0 : jU.element) !== this.focused && (this.focused = null !== (UU = null === jU || void 0 === jU ? void 0 : jU.element) && void 0 !== UU ? UU : null, jU && (this.panelMemory.set(jU.panel, jU.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(UU, jU) {
          const eU = this.focusTarget,
            nU = eU && (0, AU.e)().cursorMagnetism ? Kj(aj(eU)) : null;
          this.pointer = RU(this.pointer, {
            stick: UU.leftStick,
            moveDeadzone: (0, AU.e)().moveDeadzone,
            dpad: jU,
            dtMs: UU.dtMs,
            cursorSpeedPercent: (0, AU.e)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: nU
            }
          })
        }
        move(UU) {
          this.targets.revalidate();
          const jU = this.currentTarget();
          jU && this.setFocus(Jj(jU, this.getTargets().targets, UU))
        }
        step(UU) {
          const jU = this.pointer;
          if (jU && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((UU, jU, eU) => {
            var nU;
            const FU = {
              key: "",
              rect: {
                left: UU.x,
                top: UU.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (nU = Jj(FU, jU, eU)) && void 0 !== nU ? nU : Wj(UU, jU)
          })(jU, this.getTargets().targets, UU));
          this.move(UU)
        }
        isNavButton(UU) {
          return !vj.some((jU => (0, qU.g)(jU) === UU)) && !(UU === (0, qU.g)("inventory") && Ue())
        }
        handleNavigation(UU, jU) {
          const eU = (0, AU.e)().inventoryNavigation,
            nU = {
              x: 0,
              y: 0
            };
          let FU = null;
          for (const TU of JU.E) {
            const OU = this.isNavButton(TU) && UU.isHeld(TU);
            OU && (nU.x += Mj[TU].x, nU.y += Mj[TU].y), this.dpadTimers.get(TU).update(OU, jU) && "cursor" !== eU && (FU ??= TU)
          }
          const OU = this.stickGate.update(UU.leftStick, (0, AU.e)().moveDeadzone);
          if (FU && (this.step(FU), this.stickGate.lock()), "slot" !== eU) {
            const jU = ((UU, jU, eU, nU) => "hybrid" !== UU ? "cursor" === UU : !nU && (jU || eU))(eU, null !== this.pointer, OU, null !== FU);
            return jU && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(UU, "cursor" === eU ? nU : {
              x: 0,
              y: 0
            }))
          }
          const pU = (0, JU.j)(UU.leftStick, (0, AU.e)().moveDeadzone),
            KU = this.stickRepeat.update(OU ? (0, JU.rb)(pU) : null, jU);
          KU && this.move(KU)
        }
        applyCategoryPlace() {
          const UU = this.placeAfterCategory;
          if (!UU) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const jU = Wj(Kj(UU.rect), this.getTargets().targets, (jU => jU.scrollGroup === UU.scrollGroup));
          this.setFocus(jU, !1)
        }
        applyFocusRequest() {
          const UU = (0, vU.m)();
          UU && (this.targets.invalidate(), this.setFocus((0, vU.c)(this.getTargets().targets, UU)))
        }
        handlePanels(UU) {
          var jU, eU, nU;
          const FU = UU.wasPressed((0, qU.g)("inventoryPanelPrevious")),
            OU = UU.wasPressed((0, qU.g)("inventoryPanelNext"));
          if (!FU && !OU) return;
          const {
            targets: pU
          } = this.getTargets(), KU = (TU = ((UU, jU) => {
            const eU = [];
            for (const FU of UU) FU.visible && !eU.includes(FU.panel) && eU.push(FU.panel);
            const nU = UU => {
              const nU = jU.indexOf(UU);
              return -1 === nU ? jU.length + eU.indexOf(UU) : nU
            };
            return eU.sort(((UU, jU) => nU(UU) - nU(jU)))
          })(pU, cj), wU = null !== (jU = null === (eU = this.focusTarget) || void 0 === eU ? void 0 : eU.panel) && void 0 !== jU ? jU : null, uU = OU ? 1 : -1, 0 === TU.length ? null : TU[Tj(null === wU ? -1 : TU.indexOf(wU), TU.length, uU)]);
          var TU, wU, uU;
          if (null === KU) return;
          const AU = this.panelMemory.get(KU),
            lU = pU.filter((UU => UU.panel === KU)),
            JU = null !== (nU = lU.find((UU => UU.element === AU && UU.visible))) && void 0 !== nU ? nU : ee(lU, (0, vU.d)());
          this.setFocus(JU)
        }
        handlePaging(UU, jU) {
          const eU = (0, qU.g)("menuPageUp"),
            nU = (0, qU.g)("menuPageDown"),
            FU = this.pageUpTimer.update(UU.isHeld(eU), jU),
            OU = this.pageDownTimer.update(UU.isHeld(nU), jU);
          if (!FU && !OU) return;
          const pU = OU ? 1 : -1;
          if (!UU.wasPressed(OU ? nU : eU) && this.hasCategories) return;
          if ((UU => {
              const jU = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === jU.length) return !1;
              const eU = jU.findIndex((UU => UU.classList.contains("Selected"))),
                nU = jU[Tj(eU, jU.length, UU)];
              return (0, mU.q)(nU, (0, mU.y)(nU)), !0
            })(pU)) {
            var KU, TU;
            this.targets.invalidate();
            const UU = null !== (KU = null === (TU = this.focusTarget) || void 0 === TU ? void 0 : TU.scrollGroup) && void 0 !== KU ? KU : null,
              jU = this.readFocusRect();
            return void(this.placeAfterCategory = null !== UU && jU && !this.pointer ? {
              rect: jU,
              scrollGroup: UU
            } : null)
          }
          const {
            targets: wU
          } = this.getTargets(), uU = this.currentTarget(), AU = uU && Gj(uU) ? uU : wU.find((UU => Gj(UU) && UU.visible));
          if (!AU) return;
          const lU = ((UU, jU, eU, nU) => {
            if (null === UU.scrollGroup) return null;
            const FU = Kj(UU.rect),
              OU = FU.x,
              pU = FU.y + ("Down" === eU ? nU : -nU);
            let KU = null,
              TU = 1 / 0;
            for (const wU of jU) {
              if (wU.scrollGroup !== UU.scrollGroup || wU.key === UU.key) continue;
              const jU = Kj(wU.rect);
              if ("Down" === eU ? jU.y <= FU.y : jU.y >= FU.y) continue;
              const nU = Math.hypot(jU.x - OU, jU.y - pU);
              nU < TU && (KU = wU, TU = nU)
            }
            return KU
          })(AU, wU, pU > 0 ? "Down" : "Up", AU.scrollContainer.clientHeight);
          this.setFocus(null !== lU && void 0 !== lU ? lU : AU)
        }
        handleScroll(UU) {
          var jU, eU, nU, FU, OU, pU;
          if (!this.scroller.isScrolling(UU.rightStick)) return void this.scroller.reset();
          const {
            targets: KU
          } = this.getTargets(), TU = this.pointer, wU = !TU && this.focusTarget && Gj(this.focusTarget) ? this.focusTarget.scrollContainer : null, qU = TU && (null === (jU = KU.find((UU => UU.clip && zj(UU.clip, TU)))) || void 0 === jU ? void 0 : jU.scrollContainer), uU = null !== (eU = null !== (nU = null !== (FU = this.scroller.current()) && void 0 !== FU ? FU : qU) && void 0 !== nU ? nU : wU) && void 0 !== eU ? eU : null === (OU = KU.find(Gj)) || void 0 === OU ? void 0 : OU.scrollContainer;
          if (!uU || !this.scroller.step(uU, UU.rightStick, UU.dtMs)) return;
          this.targets.scrolled(uU);
          const AU = TU || (null === (pU = this.focusTarget) || void 0 === pU ? void 0 : pU.scrollContainer) !== uU ? null : this.readFocusRect();
          if (!AU) return;
          const lU = YU(uU),
            JU = Kj(AU);
          if (JU.y < lU.top || JU.y > lU.bottom) {
            const UU = this.focusTarget.scrollGroup,
              jU = Wj(JU, this.getTargets().targets, (jU => jU.scrollGroup === UU));
            this.setFocus(jU, !1)
          }
        }
        focusContext(UU) {
          const {
            kind: jU,
            idx: eU
          } = this.focused ? Bj(this.focused) : {
            kind: null,
            idx: null
          }, nU = this.focused ? oj(this.focused) : null, FU = nU ? (0, kj.e)(nU) : null;
          return {
            kind: jU,
            idx: eU,
            actionElement: nU,
            press: FU,
            hasPress: null !== FU,
            hasBack: !(null === FU || void 0 === FU || !FU.back),
            holding: UU.isHolding(),
            slotHasItem: null !== eU && UU.hasItemAt(eU)
          }
        }
        handleButtons(UU, jU, eU) {
          var nU, FU;
          if (!this.activePress || UU.isHeld(this.activePress.button) && (nU = this.activePress.target, FU = this.focused, null !== nU.recipe ? Ej(FU).recipe === nU.recipe : FU === nU.element) || this.releasePress(), this.scrollStickClick.update(UU.rightStick, jU), !this.handleHotbarPick(UU, eU)) {
            for (const [nU, FU] of xj) {
              const OU = (0, qU.g)(FU);
              if (!UU.wasPressed(OU) || "openButton" === nU && !Ue()) continue;
              if ("RS" === OU && !this.scrollStickClick.allowsClick(jU)) continue;
              const pU = this.focusContext(eU),
                KU = MU(nU, pU);
              KU && this.runIntent(KU, pU, OU, eU)
            }
            this.handleDrop(UU, jU, eU)
          }
        }
        handleHotbarPick(UU, jU) {
          const eU = this.hotbarPick;
          if (!eU) return !1;
          const nU = UU.wasPressed((0, qU.g)("inventoryPrimary")) || UU.wasPressed((0, qU.g)("inventoryHotbarSwap"));
          if (!nU && !UU.wasPressed((0, qU.g)("inventoryClose")) && !jU.isHolding()) return !(UU.wasPressed((0, qU.g)("inventory")) && Ue());
          const FU = this.focusTarget;
          nU && "hotbar" === (null === FU || void 0 === FU ? void 0 : FU.panel) && null !== FU.idx && FU.idx !== eU.idx && (jU.swapWithHotbar(FU.idx, eU.idx), this.afterAction()), this.hotbarPick = null;
          const OU = eU.element.isConnected ? this.getTargets().byElement.get(eU.element) : void 0;
          return OU && this.setFocus(OU), !0
        }
        startHotbarPick(UU) {
          var jU;
          const {
            targets: eU,
            byElement: nU
          } = this.getTargets(), FU = document.querySelector(bj), OU = null !== (jU = FU && nU.get(FU)) && void 0 !== jU ? jU : eU.find((UU => "hotbar" === UU.panel));
          OU && this.focused && (this.hotbarPick = {
            idx: UU,
            element: this.focused
          }, this.setFocus(OU))
        }
        focusKey() {
          return this.focused ? ej(this.focused) : null
        }
        handleDrop(UU, jU, eU) {
          const nU = (0, qU.g)("inventoryDrop");
          if (UU.wasPressed(nU)) {
            const UU = (FU = this.focusContext(eU)).holding ? {
              kind: "held"
            } : "slot" === FU.kind && FU.slotHasItem && null !== FU.idx ? {
              kind: "slot",
              idx: FU.idx
            } : null;
            return void(UU && (this.dropFrom(UU, !1, eU), this.dropLatch.press(UU, this.focusKey(), jU, aU.e[(0, AU.e)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var FU;
          const OU = this.dropLatch.update(UU.isHeld(nU), this.focusKey(), jU);
          OU && ((UU, jU, eU) => "held" === UU.kind ? jU : !jU && eU(UU.idx))(OU, eU.isHolding(), eU.hasItemAt) && (this.dropFrom(OU, !0, eU), this.afterAction())
        }
        dropFrom(UU, jU, eU) {
          "held" === UU.kind ? eU.dropHeld(jU, this.slotPoint()) : eU.dropSlot(UU.idx, jU)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (UU => {
            const jU = Kj(UU);
            return {
              clientX: jU.x,
              clientY: jU.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(UU, jU, eU, nU) {
          const FU = jU.idx,
            OU = jU.actionElement;
          switch (OU && je.has(UU) && (0, zU.u)(OU), UU) {
            case "slotPrimary":
              nU.primary(FU, this.slotPoint());
              break;
            case "slotSecondary":
              nU.secondary(FU, this.slotPoint());
              break;
            case "slotQuickMove":
              nU.quickMove(FU, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(FU);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(jU.press, "pressPrimary" === UU ? "primary" : "secondary", eU);
              break;
            case "click":
              (0, mU.q)(OU, (0, mU.y)(OU));
              break;
            case "openKeyboard":
              (0, mU.G)(OU) && (0, mU.D)(OU);
              break;
            case "pressBack":
              jU.press.back();
              break;
            case "cancel":
              nU.cancel();
              break;
            case "close":
              return this.releasePress(), void nU.close()
          }
          this.afterAction()
        }
        startPress(UU, jU, eU) {
          this.releasePress(), UU.press(jU) && (this.activePress = {
            handlers: UU,
            button: eU,
            target: Ej(this.focused)
          })
        }
        releasePress() {
          var UU, jU, eU;
          null === (UU = this.activePress) || void 0 === UU || null === (jU = (eU = UU.handlers).release) || void 0 === jU || jU.call(eU), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(UU) {
          ((UU, jU) => {
            var eU, nU, FU, OU, pU, KU;
            return UU.showing === jU.showing && UU.kind === jU.kind && UU.holding === jU.holding && UU.slotHasItem === jU.slotHasItem && (null === (eU = UU.pressHints) || void 0 === eU ? void 0 : eU.primary) === (null === (nU = jU.pressHints) || void 0 === nU ? void 0 : nU.primary) && (null === (FU = UU.pressHints) || void 0 === FU ? void 0 : FU.secondary) === (null === (OU = jU.pressHints) || void 0 === OU ? void 0 : OU.secondary) && (null === (pU = UU.pressHints) || void 0 === pU ? void 0 : pU.back) === (null === (KU = jU.pressHints) || void 0 === KU ? void 0 : KU.back) && UU.hasCategories === jU.hasCategories && UU.hasList === jU.hasList && UU.openButtonCloses === jU.openButtonCloses && UU.steppingSlots === jU.steppingSlots && UU.hotbarPicking === jU.hotbarPicking && UU.quickMoveToHotbar === jU.quickMoveToHotbar && UU.dropStackHold === jU.dropStackHold
          })(UU, this.state) || (this.state = UU, wU.m.Au(Vj.f, UU))
        }
      },
      Oe = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var pe = eU(12853),
      Ke = eU(460),
      Te = eU(2228),
      we = eU(1414),
      qe = eU(1424),
      ue = eU(2719),
      Ae = eU(12860),
      le = eU(4375),
      Je = eU(12296);
    const We = "[data-pad-secondary]",
      ae = UU => UU instanceof HTMLElement && (0, PU.q)(UU) && !(0, PU.t)(UU),
      ze = UU => {
        const jU = UU.querySelector(We);
        if (jU && ae(jU)) return jU;
        for (const FU of null !== (eU = null === (nU = UU.parentElement) || void 0 === nU ? void 0 : nU.children) && void 0 !== eU ? eU : []) {
          var eU, nU;
          if (FU !== UU && FU.matches(We) && ae(FU)) return FU
        }
        return null
      },
      fe = (UU, jU, eU, nU) => Math.max(0, Math.max(UU, eU) - Math.min(jU, nU)),
      te = (UU, jU, eU, nU) => Math.max(0, Math.min(jU, nU) - Math.max(UU, eU)),
      He = (UU, jU, eU) => {
        const nU = (UU.left + UU.right) / 2,
          FU = (UU.top + UU.bottom) / 2,
          OU = (jU.left + jU.right) / 2,
          pU = (jU.top + jU.bottom) / 2;
        if ("Left" === eU || "Right" === eU) {
          const KU = "Right" === eU ? 1 : -1;
          return {
            forwardGap: "Right" === eU ? jU.left - UU.right : UU.left - jU.right,
            centreForward: (OU - nU) * KU,
            sidewaysGap: fe(UU.top, UU.bottom, jU.top, jU.bottom),
            sidewaysOverlap: te(UU.top, UU.bottom, jU.top, jU.bottom),
            centreSideways: Math.abs(pU - FU),
            startSideways: Math.abs(jU.top - UU.top),
            fromSidewaysSize: UU.bottom - UU.top,
            toSidewaysSize: jU.bottom - jU.top,
            toLength: jU.right - jU.left
          }
        }
        const KU = "Down" === eU ? 1 : -1;
        return {
          forwardGap: "Down" === eU ? jU.top - UU.bottom : UU.top - jU.bottom,
          centreForward: (pU - FU) * KU,
          sidewaysGap: fe(UU.left, UU.right, jU.left, jU.right),
          sidewaysOverlap: te(UU.left, UU.right, jU.left, jU.right),
          centreSideways: Math.abs(OU - nU),
          startSideways: Math.abs(jU.left - UU.left),
          fromSidewaysSize: UU.right - UU.left,
          toSidewaysSize: jU.right - jU.left,
          toLength: jU.bottom - jU.top
        }
      },
      De = UU => UU.centreForward > .5 && UU.forwardGap >= -UU.toLength / 2,
      Re = UU => {
        const jU = UU.sidewaysOverlap > 0 ? 0 : 2 * UU.fromSidewaysSize,
          eU = UU.fromSidewaysSize > 1.5 * UU.toSidewaysSize ? UU.startSideways : UU.centreSideways;
        return Math.max(0, UU.forwardGap) + 3 * UU.sidewaysGap + jU + .1 * eU
      },
      Le = (UU, jU) => te(UU.top, UU.bottom, jU.top, jU.bottom) > 0 || jU.bottom - jU.top > jU.right - jU.left,
      Se = (UU, jU, eU, nU, FU, OU) => {
        const pU = FU ? Ne(UU, jU, eU, FU) : new Set,
          KU = oe(UU, jU, eU, pU);
        return KU < 0 && pU.size > 0 && OU ? ce(UU, jU, eU, OU) : nU && KU >= 0 ? Xe(UU, jU, eU, nU, KU, pU) : KU
      },
      ce = (UU, jU, eU, nU) => {
        const FU = new Set,
          OU = oe(UU, jU, "Up", FU) >= 0,
          pU = oe(UU, jU, "Down", FU) >= 0,
          KU = new Set;
        return jU.forEach(((jU, eU) => {
          const FU = jU.top + jU.bottom < UU.top + UU.bottom;
          nU[eU] && !(FU ? OU : pU) || KU.add(eU)
        })), oe(UU, jU, eU, KU)
      },
      Ne = (UU, jU, eU, nU) => {
        const FU = new Set;
        return "Left" !== eU && "Right" !== eU || jU.forEach(((jU, eU) => {
          nU[eU] && te(UU.top, UU.bottom, jU.top, jU.bottom) <= 0 && FU.add(eU)
        })), FU
      },
      Xe = (UU, jU, eU, nU, FU, OU) => {
        const pU = He(UU, jU[FU], eU).forwardGap;
        let KU = FU,
          TU = nU[FU],
          wU = 1 / 0;
        return jU.forEach(((jU, qU) => {
          const uU = nU[qU];
          if (OU.has(qU) || uU < TU || uU === TU && KU === FU) return;
          const AU = He(UU, jU, eU);
          if (!De(AU) || AU.forwardGap < 0 || AU.forwardGap >= pU) return;
          const lU = Re(AU);
          (uU > TU || lU < wU) && (KU = qU, TU = uU, wU = lU)
        })), KU
      },
      oe = (UU, jU, eU, nU) => {
        let FU = -1,
          OU = 1 / 0;
        if (jU.forEach(((jU, pU) => {
            const KU = ((UU, jU, eU) => {
              const nU = He(UU, jU, eU);
              if (!De(nU)) return null;
              const FU = Math.max(0, nU.forwardGap);
              return nU.sidewaysOverlap <= 0 && nU.sidewaysGap > 2 * (FU + 1) ? null : Re(nU)
            })(UU, jU, eU);
            null !== KU && KU < OU && !nU.has(pU) && (OU = KU, FU = pU)
          })), FU < 0) return -1;
        const pU = jU[FU],
          KU = He(UU, pU, eU).forwardGap;
        let TU = KU,
          wU = FU;
        return jU.forEach(((jU, OU) => {
          if (OU === FU || nU.has(OU) || !((UU, jU, eU) => {
              const nU = "Left" === eU || "Right" === eU,
                FU = nU ? te(UU.top, UU.bottom, jU.top, jU.bottom) : te(UU.left, UU.right, jU.left, jU.right),
                OU = nU ? Math.min(UU.bottom - UU.top, jU.bottom - jU.top) : Math.min(UU.right - UU.left, jU.right - jU.left);
              return FU > 0 && FU >= OU / 2
            })(jU, pU, eU)) return;
          const qU = He(UU, jU, eU);
          De(qU) && qU.forwardGap + qU.toLength <= KU + 1 && qU.forwardGap < TU && (TU = qU.forwardGap, wU = OU)
        })), wU
      },
      Ee = (UU, jU) => {
        let eU = -1,
          nU = 1 / 0;
        return jU.forEach(((jU, FU) => {
          const OU = Math.max(jU.left - UU.x, 0, UU.x - jU.right),
            pU = Math.max(jU.top - UU.y, 0, UU.y - jU.bottom),
            KU = Math.hypot(OU, pU);
          KU < nU && (nU = KU, eU = FU)
        })), eU
      },
      Be = (UU, jU) => {
        const eU = Math.min(UU.bottom - UU.top, jU.bottom - jU.top) / 2;
        return Math.abs(UU.top - jU.top) > eU ? UU.top - jU.top : UU.left - jU.left
      },
      Ze = UU => {
        let jU = -1;
        for (let eU = 0; eU < UU.length; eU++)(jU < 0 || Be(UU[eU], UU[jU]) < 0) && (jU = eU);
        return jU
      };
    var re = eU(2354),
      Ye = eU(12868),
      Ie = eU(12874);
    const Ge = UU => {
        if ("death" !== UU || "inGame" !== TU.e.get("gameState") || "off" === (0, AU.e)().quickChat || null === (0, re.c)()) return !1;
        const jU = (0, qU.g)("chat");
        return jU !== (0, qU.g)("menuConfirm") && jU !== (0, qU.g)("menuBack")
      },
      he = new Ye.c;
    var Ve = eU(6797),
      ye = eU(12883),
      ie = eU(12889);
    const ge = UU => {
        let jU = null;
        for (const eU of UU.querySelectorAll("[data-pad-tabs]"))(0, PU.q)(eU) && (!jU || Number(eU.dataset.padTabs) < Number(jU.dataset.padTabs)) && (jU = eU);
        return jU
      },
      Qe = (UU, jU, eU, nU) => {
        UU.focusWhenFound((() => {
          const FU = UU.pickInitial(jU);
          if (FU && !eU.has(FU) && (null === nU || void 0 === nU || !nU.contains(FU))) return FU;
          const OU = ((UU, jU) => {
              const eU = jU => UU.getEnabledCandidates(jU).filter((UU => !UU.closest("[data-pad-tabs]")));
              for (const nU of (0, PU.g)(jU)) {
                const UU = eU(nU);
                if (UU.length > 0) return UU
              }
              return eU(jU)
            })(UU, jU).filter((UU => !eU.has(UU))),
            pU = Ze(OU.map((UU => UU.getBoundingClientRect())));
          return pU >= 0 ? OU[pU] : null
        }), 3e3)
      },
      Ce = (UU, jU, eU, nU) => {
        var FU;
        const OU = ((UU, jU) => {
          if (0 === UU.length) return null;
          const eU = UU.findIndex((UU => "true" === UU.dataset.padSelected));
          return eU < 0 ? jU > 0 ? UU[0] : UU[UU.length - 1] : UU[(eU + jU + UU.length) % UU.length]
        })([...eU.querySelectorAll("[data-pad-tab]")].filter((UU => (0, PU.q)(UU) && !(0, PU.t)(UU))), nU);
        if (!OU) return;
        const pU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== FU ? FU : null,
          KU = !(null === pU || void 0 === pU || !pU.isConnected) && eU.contains(pU),
          TU = UU && !KU ? new Set(UU.getEnabledCandidates(jU)) : null;
        (0, mU.e)(OU), UU && (TU ? Qe(UU, jU, TU, eU) : UU.setFocus(OU, {
          byUser: !0
        }))
      },
      me = UU => {
        var jU;
        const eU = YU(null !== (jU = XU(UU, "x")) && void 0 !== jU ? jU : UU),
          nU = (0, PU.d)(UU).filter((UU => !(0, PU.t)(UU))),
          FU = nU.filter((UU => IU(UU.getBoundingClientRect(), eU)));
        return (FU.length > 0 ? FU : nU).sort(((UU, jU) => Be(UU.getBoundingClientRect(), jU.getBoundingClientRect())))
      },
      ke = (UU, jU, eU) => {
        const nU = [...jU.querySelectorAll("[data-pad-row]")].filter(PU.q),
          FU = UU.getFocused(),
          OU = FU ? nU.findIndex((UU => UU.contains(FU))) : -1;
        let pU = 0,
          KU = eU > 0 ? 0 : nU.length - 1;
        if (OU >= 0 && FU) pU = Math.max(0, me(nU[OU]).indexOf(FU)), KU = OU + eU;
        else if (FU) {
          const UU = FU.getBoundingClientRect(),
            jU = nU.map((jU => {
              const nU = jU.getBoundingClientRect();
              return eU > 0 ? nU.top >= UU.top : nU.bottom <= UU.bottom
            }));
          KU = eU > 0 ? jU.indexOf(!0) : jU.lastIndexOf(!0)
        }
        for (let TU = KU; TU >= 0 && TU < nU.length; TU += eU) {
          const jU = me(nU[TU]);
          if (jU.length > 0) return void UU.setFocus(jU[Math.min(pU, jU.length - 1)], {
            byUser: !0
          })
        }
      },
      se = (UU, jU, eU) => {
        var nU, FU;
        const OU = null !== (nU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== nU ? nU : null,
          pU = null !== OU && void 0 !== OU && OU.closest("[data-pad-row]") ? "x" : "y",
          KU = null !== (FU = OU ? XU(OU, pU, jU) : null) && void 0 !== FU ? FU : EU(jU, pU);
        if (!KU) return;
        const TU = OU ? (0, mU.y)(OU) : null;
        if (rU(KU, pU, eU * ("y" === pU ? KU.clientHeight : KU.clientWidth) * .85), !UU || !TU) return;
        const wU = YU(KU),
          qU = UU.getEnabledCandidates(jU).filter((UU => KU.contains(UU) && IU(UU.getBoundingClientRect(), wU))),
          uU = Ee(TU, qU.map((UU => UU.getBoundingClientRect())));
        uU >= 0 && UU.setFocus(qU[uU], {
          scroll: !1,
          byUser: !0
        })
      };
    let be = null;
    const Me = (UU, jU) => {
        var eU, nU;
        const FU = jU.querySelector("[data-pad-friends-column]"),
          OU = UU.getFocused();
        if (!FU || !OU || !FU.contains(OU)) return !1;
        const pU = UU.getEnabledCandidates(jU).filter((UU => !FU.contains(UU))),
          KU = Ee((0, mU.y)(OU), pU.map((UU => UU.getBoundingClientRect()))),
          TU = null === (eU = be) || void 0 === eU ? void 0 : eU.deref();
        return UU.setFocus(null !== TU && void 0 !== TU && TU.isConnected ? TU : null !== (nU = pU[KU]) && void 0 !== nU ? nU : null, {
          byUser: !0
        }), !0
      },
      xe = UU => {
        const jU = (0, qU.g)(UU);
        return (0, JU.J)(jU) || Je.q.some((UU => (0, qU.g)(UU) === jU)) ? null : jU
      },
      ve = (UU, jU) => {
        const eU = xe(jU);
        return null !== eU && UU.wasPressed(eU)
      },
      Pe = () => ((0, pe.c)(), (0, ie.d)("padMenuShortcut")),
      de = () => (0, Ae.f)(TU.e.get("gameState"), {
        lobbyLeaderboardInfo: ue.e.get("lobbyLeaderboardInfo"),
        lobbyManage: ue.e.get("lobbyManage")
      }),
      Un = UU => null !== UU.closest(".Dropdown-root") || null !== UU.querySelector(".Dropdown-root.is-open"),
      jn = UU => null !== (0, ye.b)() && "popup" !== UU.layer.kind && !ge(UU.root) && !Un(UU.root),
      en = (0, WU.c)(JU.gb),
      nn = (0, WU.c)(JU.gb),
      Fn = (UU, jU, eU) => {
        if (((UU, jU) => {
            const eU = (0, qU.g)("chat");
            return Ge(jU) && UU.isHeld(eU) ? "hold" === he.update(UU.wasPressed(eU), UU.isHeld(eU), performance.now(), aU.e[(0, AU.e)().tapHoldTime].wheelMs) && (uU.b.consumeButton(eU), wU.m.Au(Ie.q), !0) : (he.release(), !1)
          })(jU, eU.layer.kind)) return !0;
        const nU = eU.root;
        for (const [pU, KU] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (jU.wasPressed((0, qU.g)(pU))) {
            const jU = Un(nU) ? null : ge(nU);
            if (jU) Ce(UU, nU, jU, KU);
            else if (jn(eU)) {
              var FU;
              const jU = UU ? new Set(UU.getEnabledCandidates(nU)) : null;
              null !== (FU = (0, ye.b)()) && void 0 !== FU && FU(KU) && UU && jU && Qe(UU, nU, jU, null)
            } else UU && ke(UU, nU, KU);
            return !0
          } for (const [pU, KU, TU] of [
            ["menuPageUp", -1, en],
            ["menuPageDown", 1, nn]
          ]) {
          const eU = (0, qU.g)(pU);
          if (jU.wasPressed(eU) && TU.reset(), TU.update(jU.isHeld(eU), performance.now())) return se(UU, nU, KU), !0
        }
        const OU = "popup" === eU.layer.kind;
        if (ve(jU, "pause")) return OU || (0, Te.t)() && "menu" !== eU.layer.kind || (0, Ve.g)(Pe()), !0;
        if (ve(jU, "leaderboard")) {
          if ("home" === eU.layer.kind)(UU => {
            const jU = [...UU.querySelectorAll("[data-pad-notifications]")].find(PU.q);
            jU && (0, mU.e)(jU)
          })(nU);
          else if (!OU) {
            const jU = de(),
              eU = jU ? (0, le.t)() : null,
              FU = UU && jU && null === eU && (0, qe.k)(we.d.stack()) ? new Set(UU.getEnabledCandidates(nU)) : null;
            (0, Te.T)(Pe(), jU, eU), UU && FU && Qe(UU, nU, FU, null)
          }
          return !0
        }
        return !1
      },
      On = (UU, jU, eU) => {
        if (Fn(UU, jU, eU)) return !0;
        const nU = "home" === eU.layer.kind;
        if (jU.wasPressed((0, qU.g)("menuSecondary"))) {
          const jU = UU.getFocused(),
            FU = jU ? ze(jU) : null;
          if (FU) return (0, mU.e)(FU), !0;
          if (nU) {
            const jU = eU.root.querySelector("[data-pad-search] input");
            return jU && (0, PU.r)(jU, eU.root) ? (UU.setFocus(jU, {
              byUser: !0
            }), (0, mU.e)(jU)) : TU.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!nU || !ve(jU, "inventory")) && (((UU, jU) => {
          var eU, nU;
          const FU = jU.querySelector("[data-pad-friends-column]");
          if (!FU || !(0, PU.q)(FU)) return void(0, Te.Q)((0, ie.d)("padMenuShortcut"), Ke.q.SOCIAL);
          if (Me(UU, jU)) return;
          const OU = null !== (eU = null === (nU = FU.querySelector("[data-pad-friends-start]")) || void 0 === nU ? void 0 : nU.getBoundingClientRect().top) && void 0 !== eU ? eU : -1 / 0,
            pU = UU.getEnabledCandidates(FU),
            KU = pU.filter((UU => UU.getBoundingClientRect().top >= OU)),
            TU = KU.length > 0 ? KU : pU,
            wU = Ze(TU.map((UU => UU.getBoundingClientRect())));
          UU.setFocus(wU >= 0 ? TU[wU] : null, {
            byUser: !0
          })
        })(UU, eU.root), !0)
      },
      pn = UU => {
        var jU, eU, nU;
        const FU = (0, mU.A)(UU);
        if (null !== FU) return FU;
        const OU = (null !== (jU = null !== (eU = null !== (nU = UU.getAttribute("aria-label")) && void 0 !== nU ? nU : UU.getAttribute("title")) && void 0 !== eU ? eU : UU.textContent) && void 0 !== jU ? jU : "").replace(/\s+/g, " ").trim();
        return OU ? `${UU.tagName}:${OU.slice(0,100)}` : null
      };
    class Kn {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(UU) {
        const jU = this.history.indexOf(UU);
        if (jU >= 0) {
          for (const UU of this.history.splice(jU + 1)) this.remembered.delete(UU);
          return !0
        }
        return this.remembered.delete(UU), this.history.push(UU), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(UU) {
        this.remembered.delete(UU);
        const jU = this.history.indexOf(UU);
        jU >= 0 && this.history.splice(jU, 1)
      }
      remember(UU, jU, eU, nU) {
        const FU = pn(jU),
          OU = (0, mU.A)(jU),
          pU = null !== OU && ((UU, jU) => {
            let eU = 0;
            for (const nU of UU.querySelectorAll("[data-pad-key], [href]"))
              if ((nU.getAttribute("data-pad-key") === jU || nU.getAttribute("href") === jU) && (eU++, eU > 1)) return !0;
            return !1
          })(eU, OU) ? Math.max(0, this.twins(nU(), OU).indexOf(jU)) : 0;
        this.remembered.set(UU, {
          element: new WeakRef(jU),
          identity: FU,
          ordinal: pU
        })
      }
      has(UU) {
        return this.remembered.has(UU)
      }
      recall(UU, jU) {
        var eU, nU;
        const FU = this.remembered.get(UU);
        if (!FU) return null;
        const OU = FU.element.deref();
        if (OU && jU.includes(OU)) return OU;
        if (null === FU.identity) return null;
        const pU = this.twins(jU, FU.identity);
        return null !== (eU = null !== (nU = pU[FU.ordinal]) && void 0 !== nU ? nU : pU[0]) && void 0 !== eU ? eU : null
      }
      twins(UU, jU) {
        return UU.filter((UU => pn(UU) === jU))
      }
    }
    var Tn = eU(12894);
    const wn = () => {
        var UU, jU;
        return null !== (UU = null === (jU = (0, Tn.e)()) || void 0 === jU ? void 0 : jU.root) && void 0 !== UU ? UU : null
      },
      qn = UU => UU ? {
        ...UU,
        root: wn()
      } : null;
    let un = null,
      An = null,
      Jn = (0, AU.e)().menuNavigation,
      Wn = null;
    const an = new DU;
    let zn = null;
    wU.m.subscribe(AU.d, (() => {
      const UU = (0, AU.e)().menuNavigation;
      UU !== Jn && (Jn = UU, un = null, An = null)
    }));
    const fn = () => {
        var UU;
        return null !== (UU = un) && void 0 !== UU ? UU : (0, AU.e)().menuNavigation
      },
      tn = UU => {
        if (Ln()) {
          if (Wn = qn(UU), "hybrid" === fn()) return an.lock(), void(An = An ? null : wn());
          un = "focus" === fn() ? "cursor" : "focus"
        }
      },
      Hn = () => {
        const UU = Wn;
        return Wn = null, UU
      };
    let Dn = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Rn = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const eU = Dn.root === UU,
          nU = eU ? Dn.firstSeenMs : jU,
          FU = Dn.has || jU - nU > 1e3;
        return (!eU || !FU || jU - Dn.atMs > 250) && (Dn = {
          root: UU,
          firstSeenMs: nU,
          atMs: jU,
          has: (0, PU.j)(UU)
        }), Dn.has
      },
      Ln = () => {
        const UU = wn();
        return null !== UU && Rn(UU)
      },
      Sn = () => {
        const UU = (0, Tn.e)();
        return An && (null === UU || void 0 === UU ? void 0 : UU.root) !== An && (An = null), (UU => {
          let {
            mode: jU,
            hasLayer: eU,
            hasCandidates: nU,
            hybridCursorEngaged: FU
          } = UU;
          return eU ? "cursor" !== jU && nU() ? "hybrid" === jU && FU ? "cursor" : "focus" : "cursor" : null
        })({
          mode: fn(),
          hasLayer: null !== UU,
          hasCandidates: () => null !== UU && Rn(UU.root),
          hybridCursorEngaged: null !== An
        })
      },
      cn = () => "hybrid" === fn() && Ln(),
      Nn = "pad-focused";
    var Xn = eU(7153),
      En = eU(10441);
    const Bn = "[data-pad-destructive]",
      Zn = `${Bn}, [data-pad-back]`,
      rn = UU => ({
        rect: UU.getBoundingClientRect(),
        destructive: UU.matches(Bn),
        closes: null !== UU.closest("[data-pad-close-button]"),
        unavailable: UU.matches("[data-pad-unavailable]")
      }),
      Yn = UU => {
        let {
          destructive: jU,
          closes: eU,
          unavailable: nU
        } = UU;
        return jU ? eU ? 2 : 3 : nU ? 1 : 0
      },
      In = UU => {
        let jU = -1;
        for (let eU = 0; eU < UU.length; eU++) {
          if (jU < 0) {
            jU = eU;
            continue
          }
          const nU = UU[eU],
            FU = UU[jU];
          Yn(nU) === Yn(FU) ? Be(nU.rect, FU.rect) < 0 && (jU = eU) : Yn(nU) < Yn(FU) && (jU = eU)
        }
        return jU
      },
      Gn = "[data-pad-tabs]",
      hn = "[data-pad-tab]",
      Vn = (UU, jU) => {
        const eU = UU.querySelector(`${hn}[data-pad-selected='true']`);
        return eU && jU.includes(eU) ? eU : null
      },
      yn = (UU, jU) => {
        for (let eU = UU.parentElement; eU && jU.contains(eU); eU = eU.parentElement)
          for (const jU of eU.querySelectorAll("[data-pad-tab-panel]"))
            if (!jU.contains(UU)) return jU;
        return null
      };
    class gn {
      constructor() {
        this.contentReturn = null
      }
      redirect(UU, jU, eU, nU) {
        var FU, OU;
        const pU = UU.closest(Gn),
          KU = jU.closest(Gn);
        var TU;
        if (KU && KU !== pU) return pU || (this.contentReturn = new WeakRef(UU)), null !== (TU = Vn(KU, eU)) && void 0 !== TU ? TU : jU;
        const wU = pU && !KU ? yn(pU, nU) : null;
        if (null === wU || void 0 === wU || !wU.contains(jU)) return jU;
        const qU = null === (FU = this.contentReturn) || void 0 === FU ? void 0 : FU.deref();
        return qU && wU.contains(qU) && eU.includes(qU) ? qU : null !== (OU = this.pickRegionStart(wU, XU(jU, "y", nU), eU)) && void 0 !== OU ? OU : jU
      }
      findTabContent(UU, jU, eU) {
        const nU = UU.closest(Gn);
        if (!nU || !UU.matches(hn) || nU.contains(jU)) return null;
        const FU = yn(nU, eU);
        return null !== FU && void 0 !== FU && FU.contains(jU) ? FU : null
      }
      pickContentStart(UU, jU, eU) {
        return this.contentReturn = null, this.pickRegionStart(UU, XU(UU, "y", eU), jU)
      }
      backToStrip(UU, jU, eU) {
        if (UU.closest(Gn)) return null;
        const nU = ge(eU);
        for (const OU of eU.querySelectorAll(Gn)) {
          var FU;
          if (Number(OU.dataset.padTabs) <= 1 || OU === nU) continue;
          const pU = Vn(OU, jU);
          if (pU && null !== (FU = yn(OU, eU)) && void 0 !== FU && FU.contains(UU)) return this.contentReturn = new WeakRef(UU), pU
        }
        return null
      }
      pickRegionStart(UU, jU, eU) {
        const nU = YU(jU),
          FU = UU => {
            const jU = eU.filter((jU => UU.contains(jU) && !jU.closest(Gn) && IU(jU.getBoundingClientRect(), nU))),
              FU = In(jU.map(rn));
            return FU >= 0 ? jU[FU] : null
          };
        for (const OU of (0, PU.g)(UU)) {
          const UU = FU(OU);
          if (UU) return UU
        }
        for (const OU of UU.querySelectorAll(Gn)) {
          const UU = Vn(OU, eU);
          if (UU) return UU
        }
        return FU(UU)
      }
    }
    const Qn = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Cn = ".Dropdown-root.is-open > .Dropdown-menu",
      mn = "[data-pad-no-step-in]",
      kn = "[data-pad-tabs]",
      sn = "[data-pad-press-area]",
      bn = UU => {
        let jU = UU;
        for (let eU = 0; jU && eU <= 4; eU++, jU = jU.parentElement) {
          const eU = jU.querySelector(".CircleInfo");
          if (eU) return jU === UU || jU.querySelectorAll(PU.b).length <= 1 ? eU : null;
          if (jU !== UU && jU.querySelectorAll(PU.b).length > 1) return null
        }
        return null
      },
      Mn = (UU, jU, eU) => {
        (0, mU.r)(UU, jU, eU);
        const nU = null !== UU && void 0 !== UU && UU.isConnected ? bn(UU) : null,
          FU = bn(jU);
        nU !== FU && (0, mU.r)(nU, FU, FU ? (0, mU.y)(FU) : eU, {
          leaveBelow: UU,
          enterBelow: jU
        })
      },
      xn = UU => UU.getBoundingClientRect(),
      vn = (UU, jU, eU) => {
        const nU = new Set(eU);
        for (let FU = UU; FU; FU = FU === jU ? null : FU.parentElement)
          if (nU.has(FU)) return FU;
        return null
      },
      Pn = (UU, jU) => !UU.root || UU.root === jU || jU.matches(Cn) && UU.root.contains(jU);
    const dn = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Kn, this.tabStripNav = new gn, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, WU.c)(JU.t), this.dpadRepeats = new Map(JU.E.map((UU => [UU, (0, WU.c)(JU.F)]))), this.stickRepeat = new JU.b((0, WU.c)(JU.nb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const UU = uU.b.register({
            name: "focus",
            isActive: () => (0, lU.i)() && "focus" === Sn(),
            onFrame: UU => {
              this.onFrame(UU)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: UU => (0, uU.e)(UU) || UU === (0, qU.g)("menuConfirm") && (0, mU.C)((0, lU.c)())
          }),
          jU = (0, Tn.i)((UU => {
            const jU = (0, Tn.n)(UU);
            null === UU.memoryKey && this.memory.forget(jU), jU === this.layerKey && (this.layerKey = null)
          }));
        let eU = -1 / 0;
        const nU = pU.f.onFrame((UU => {
            (0, lU.i)() || UU.timestampMs - eU < 100 || (eU = UU.timestampMs, (0, Tn.e)())
          })),
          FU = UU => {
            UU.isTrusted && UU.target instanceof Element && pU.f.getActivePad() && this.noteChosenStop(UU.target)
          };
        return document.addEventListener("click", FU, !0), () => {
          UU(), jU(), nU(), document.removeEventListener("click", FU, !0), this.deactivate()
        }
      }
      noteChosenStop(UU) {
        var jU, eU;
        const nU = (0, Tn.e)();
        if (!nU || !nU.root.contains(UU)) return;
        const FU = null !== (jU = null === (eU = UU.closest(".Dropdown-root")) || void 0 === eU ? void 0 : eU.querySelector(".Dropdown-control")) && void 0 !== jU ? jU : UU,
          OU = vn(FU, nU.root, this.getEnabledCandidates(nU.root));
        if (!OU) return;
        const pU = (0, Tn.n)(nU.layer);
        pU === this.layerKey && nU.root === this.layerRoot || this.beginLayer(nU, pU), this.wasActive ? this.setFocus(OU, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = OU, this.lastFocusedCentre = (0, mU.y)(OU), this.rememberFocus(OU), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
      deactivate() {
        var UU;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const UU of this.dpadRepeats.values()) UU.reset();
          this.stickRepeat.reset(), null !== (UU = this.focused) && void 0 !== UU && UU.isConnected && Mn(this.focused, null, (0, mU.y)(this.focused)), this.notify()
        }
      }
      setFocus(UU) {
        var jU;
        let {
          scroll: eU = !0,
          byUser: nU = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (nU && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), UU === this.focused) return;
        const FU = null !== (jU = this.focused) && void 0 !== jU && jU.isConnected ? this.focused : null;
        if (this.focused = UU, UU) {
          eU && (UU.classList.add(Nn), UU.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), nU && ((UU, jU) => {
            const eU = jU.closest("[data-pad-friends-column]");
            eU && UU && !eU.contains(UU) && (be = new WeakRef(UU))
          })(FU, UU);
          const jU = (0, mU.y)(UU);
          this.lastFocusedCentre = jU, this.movedInLayer && this.rememberFocus(UU), Mn(FU, UU, jU), "false" === UU.getAttribute("aria-pressed") && UU.closest("[data-pad-select-on-focus]") && (0, mU.e)(UU)
        } else FU && Mn(FU, null, (0, mU.y)(FU));
        this.notify()
      }
      rememberFocus(UU) {
        const jU = this.layerRoot;
        this.layerKey && jU && this.memory.remember(this.layerKey, UU, jU, (() => this.getEnabledCandidates(jU)))
      }
      noteCursorActivation(UU) {
        const jU = (0, Tn.e)();
        if (!jU || !jU.root.contains(UU)) return;
        const eU = this.getEnabledCandidates(jU.root),
          nU = new Set(eU);
        let FU = UU;
        for (; FU && !nU.has(FU);) FU = FU === jU.root ? null : FU.parentElement;
        if (!(FU instanceof HTMLElement)) return;
        const OU = (0, Tn.n)(jU.layer);
        this.memory.enter(OU), this.memory.remember(OU, FU, jU.root, (() => eU))
      }
      notePageEnteredByCursor(UU) {
        return this.memory.enter(UU)
      }
      recallStop(UU, jU) {
        return this.findRemembered(UU, jU)
      }
      focusWhenFound(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: UU,
          untilMs: performance.now() + jU,
          holdWhile: eU
        }
      }
      getEnabledCandidates(UU) {
        return (0, PU.d)(UU).filter((UU => !(0, PU.t)(UU)))
      }
      onFrame(UU) {
        var jU;
        const eU = (0, Tn.e)();
        if (!eU) return;
        const nU = null !== (jU = this.findOpenDropdown(eU)) && void 0 !== jU ? jU : eU,
          FU = performance.now(),
          OU = (0, Tn.n)(nU.layer);
        if (OU !== this.layerKey || nU.root !== this.layerRoot) {
          const jU = this.focused;
          if (null !== this.layerKey && nU.root === this.layerRoot && jU && (0, PU.r)(jU, nU.root)) this.continueLayer(OU, jU), this.wasActive || this.resume(nU.root, FU);
          else {
            const jU = !this.wasActive && !UU.wokeDevice,
              pU = "death" === this.layerKind || jU,
              KU = this.enterLayer(nU, OU);
            "popup" !== nU.layer.kind || nU !== eU || KU ? "menu" === nU.layer.kind && pU && "inGame" === TU.e.get("gameState") && !(0, pe.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = FU + Xn.e) : (this.pressGuardExtends = jU, this.pressGuardUntilMs = FU + (jU ? Xn.e : pU ? 500 : 250))
          }
        } else this.wasActive || this.resume(nU.root, FU);
        if (this.layerKind = nU.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), UU.wokeDevice && this.focusPointedStop(nU.root), this.validateFocus(nU, FU), FU < this.pressGuardUntilMs && this.pressGuardExtends && (UU.wasPressed((0, qU.g)("menuConfirm")) || UU.wasPressed((0, qU.g)("menuBack"))) && (this.pressGuardUntilMs = FU + Xn.e), FU >= this.pressGuardUntilMs && this.handleButtons(UU, nU)) return;
        const pU = "hybrid" === fn();
        if (pU && (UU => {
            const jU = wn();
            return jU !== zn && (zn = jU, an.lock()), an.update(UU, (0, AU.e)().moveDeadzone)
          })(UU.leftStick)) return KU = this.getHandoff(), Wn = qn(KU), An = wn(), void uU.b.handOffHeldInput();
        var KU;
        this.handleDirections(UU, nU, FU, !pU), this.handleScroll(UU, nU)
      }
      findOpenDropdown(UU) {
        const jU = UU.root.querySelector(Cn);
        if (!jU || !(0, PU.q)(jU)) return null;
        let eU = this.dropdownLayers.get(jU);
        return eU || (this.dropdownLayerCounter++, eU = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: UU.layer.kind,
          getRoot: () => jU,
          close: () => {
            (0, mU.p)(jU)
          },
          memoryKey: null
        }, this.dropdownLayers.set(jU, eU)), {
          layer: eU,
          root: jU,
          order: UU.order
        }
      }
      focusPointedStop(UU) {
        const jU = (0, lU.c)(),
          eU = jU ? document.elementFromPoint(jU.x, jU.y) : null;
        if (!eU || !UU.contains(eU)) return;
        const nU = vn(eU, UU, this.getEnabledCandidates(UU));
        nU && this.setFocus(nU, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(UU, jU) {
        const eU = this.beginLayer(UU, jU),
          nU = Hn();
        return nU && Pn(nU, UU.root) ? (this.takeOver(UU.root, nU, this.enteredLayerAtMs), eU) : (this.restoreLayerFocus(UU.root, eU), eU)
      }
      beginLayer(UU, jU) {
        return this.layerKey = jU, this.layerRoot = UU.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(jU)
      }
      restoreLayerFocus(UU, jU) {
        const eU = jU && this.layerKey ? this.findRemembered(UU, this.layerKey) : null;
        this.restoredFromMemory = null !== eU, this.setFocus(null !== eU && void 0 !== eU ? eU : this.pickInitial(UU, {
          waitForContent: !0
        }))
      }
      continueLayer(UU, jU) {
        this.layerKey = UU;
        const eU = this.memory.enter(UU);
        this.restoreOnFocusLoss = eU, this.movedInLayer && !eU && this.rememberFocus(jU)
      }
      resume(UU, jU) {
        var eU;
        const nU = Hn();
        nU && Pn(nU, UU) ? this.takeOver(UU, nU, jU) : null !== (eU = this.focused) && void 0 !== eU && eU.isConnected && Mn(null, this.focused, (0, mU.y)(this.focused))
      }
      pickPreferred(UU) {
        var jU;
        return null !== (jU = this.layerKey ? this.findRemembered(UU, this.layerKey) : null) && void 0 !== jU ? jU : this.pickInitial(UU, {
          waitForContent: !0
        })
      }
      findRemembered(UU, jU) {
        return this.memory.has(jU) ? this.memory.recall(jU, this.getEnabledCandidates(UU)) : null
      }
      getHandoff() {
        var UU, jU, eU;
        const nU = null !== (UU = this.focused) && void 0 !== UU && UU.isConnected ? this.focused : null,
          FU = null !== (jU = this.layerRoot) && void 0 !== jU && jU.isConnected ? this.layerRoot : null;
        return {
          point: nU ? (0, mU.y)(nU) : null !== (eU = this.lastFocusedCentre) && void 0 !== eU ? eU : this.getLayerStartPoint(FU),
          element: nU,
          direction: null
        }
      }
      getLayerStartPoint(UU) {
        if (!UU) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const jU = this.pickInitial(UU, {
          includeDisabled: !0
        });
        return (0, mU.y)(null !== jU && void 0 !== jU ? jU : UU)
      }
      takeOver(UU, jU, eU) {
        const {
          element: nU,
          direction: FU,
          point: OU
        } = jU, pU = nU instanceof HTMLElement && (0, PU.r)(nU, UU) ? nU : null;
        if (!FU) {
          const jU = this.focused;
          return pU ? this.setFocus(pU, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(UU, OU), void(this.focused && this.focused === jU && this.focused.isConnected && Mn(null, this.focused, (0, mU.y)(this.focused)))
        }
        if (this.dpadRepeats.get(FU).update(!0, eU), pU) return this.setFocus(pU, {
          scroll: !1,
          byUser: !0
        }), void this.move(UU, FU, eU, !0);
        const KU = this.getEnabledCandidates(UU),
          TU = KU.map(xn),
          wU = Se(new DOMRect(OU.x, OU.y, 0, 0), TU, FU),
          qU = wU >= 0 ? wU : Ee(OU, TU);
        this.setFocus(qU >= 0 ? KU[qU] : this.pickInitial(UU), {
          byUser: !0
        })
      }
      focusNearest(UU, jU) {
        const eU = this.getEnabledCandidates(UU),
          nU = Ee(jU, eU.map(xn));
        this.setFocus(nU >= 0 ? eU[nU] : this.pickInitial(UU), {
          byUser: !0
        })
      }
      pickDefault(UU) {
        let {
          includeDisabled: jU = !1,
          exclude: eU = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const nU = [...UU.querySelectorAll(Qn)].filter((nU => (null === eU || void 0 === eU || !eU.has(nU)) && (jU ? (0, PU.w)(nU, UU) : (0, PU.r)(nU, UU)))),
          FU = In(nU.map(rn));
        return FU >= 0 ? nU[FU] : null
      }
      pickNewAreaStart(UU, jU) {
        const eU = [...UU.querySelectorAll(sn)].filter(PU.q);
        for (const nU of [...(0, PU.g)(UU), ...eU]) {
          if (jU.has(nU)) continue;
          const UU = this.getEnabledCandidates(nU),
            eU = In(UU.map(rn));
          if (eU >= 0) return UU[eU]
        }
        return null
      }
      pickInitial(UU) {
        let {
          includeDisabled: jU = !1,
          waitForContent: eU = !1,
          enteredAtMs: nU = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const FU = this.pickDefault(UU, {
          includeDisabled: jU
        });
        if (FU) return FU;
        const OU = UU => jU ? (0, PU.d)(UU) : this.getEnabledCandidates(UU);
        let pU = [];
        for (const AU of (0, PU.g)(UU))
          if (pU = OU(AU), pU.length > 0) break;
        if (0 === pU.length) {
          if (eU && performance.now() - nU < 1e4 && (0, PU.m)(UU)) return null;
          pU = OU(UU)
        }
        const KU = pU.map(xn),
          TU = YU(null),
          wU = pU.filter(((UU, jU) => IU(KU[jU], TU))),
          qU = wU.length > 0 ? wU : pU,
          uU = In(qU.map(rn));
        return uU >= 0 ? qU[uU] : null
      }
      validateFocus(UU, jU) {
        if (this.pendingFocus) {
          var eU, nU;
          const FU = this.pendingFocus.find();
          if (FU && (0, PU.r)(FU, UU.root)) return this.pendingFocus = null, void this.setFocus(FU, {
            byUser: !0
          });
          jU > this.pendingFocus.untilMs && (null === (eU = (nU = this.pendingFocus).holdWhile) || void 0 === eU || !eU.call(nU)) && (this.pendingFocus = null)
        }
        const FU = this.focused,
          OU = !!FU && (0, PU.r)(FU, UU.root);
        if (!(!OU && FU && FU === this.lastActivated && jU - this.lastActivatedAtMs < 5e3 && UU.root.contains(FU) && (0, PU.q)(FU) && (0, PU.t)(FU))) {
          if (!OU && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = jU, void this.restoreLayerFocus(UU.root, !0);
          if ((!OU || !this.movedInLayer && !this.scrolledInLayer) && !(jU - this.lastRefocusCheckMs < (OU ? 200 : 50)))
            if (this.lastRefocusCheckMs = jU, OU) {
              const eU = jU - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(UU.root) : null,
                nU = null !== eU && void 0 !== eU ? eU : this.restoredFromMemory ? null : this.pickDefault(UU.root);
              nU && nU !== FU && this.setFocus(nU)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const jU = this.pendingFocus;
                return this.focusNearest(UU.root, this.lastFocusedCentre), void(this.pendingFocus = jU)
              }
              this.setFocus(this.pickPreferred(UU.root))
            }
        }
      }
      handleButtons(UU, jU) {
        if (UU.wasPressed((0, qU.g)("menuToggleCursor"))) return tn(this.getHandoff()), !0;
        if (UU.wasPressed((0, qU.g)("menuBack"))) {
          const UU = (0, mU.p)(jU.root);
          return UU ? this.setFocus(UU, {
            byUser: !0
          }) : Me(this, jU.root) || ((0, mU.i)(jU.root) ? this.returnToOpener(jU.root) : this.backToStrip(jU.root) || (0, Tn.b)()), !0
        }
        const eU = (0, qU.g)("menuConfirm");
        var nU, FU, OU;
        UU.wasPressed(eU) && (this.confirmPressedOn = null !== (nU = this.focused) && void 0 !== nU && nU.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (FU = null === (OU = this.focused) || void 0 === OU ? void 0 : OU.getAttribute("data-pad-repeat")) && void 0 !== FU ? FU : null, this.confirmRepeated = UU.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (UU.wasReleased(eU)) {
          const UU = this.confirmPressedOn;
          if (this.confirmPressedOn = null, UU && !this.confirmRepeated && UU === this.focused && UU.isConnected && !(0, PU.t)(UU)) {
            const eU = UU.matches("[data-pad-tab]") ? UU.closest(kn) : null;
            eU ? this.enterTab(UU, eU, jU.root, performance.now()) : this.activate(UU)
          }
          return !0
        }
        return this.repeatConfirm(UU, eU), On(this, UU, jU)
      }
      repeatConfirm(UU, jU) {
        const eU = this.confirmPressedOn;
        eU && null !== this.confirmRepeatKey && UU.isHeld(jU) && (eU === this.focused && eU.isConnected && !(0, PU.t)(eU) && eU.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? eU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(eU)) : this.confirmRepeatKey = null)
      }
      backToStrip(UU) {
        const jU = this.focused;
        if (!(0, AU.e)().menuBackToCategories) return !1;
        const eU = null !== jU && void 0 !== jU && jU.isConnected ? this.tabStripNav.backToStrip(jU, this.getEnabledCandidates(UU), UU) : null;
        return eU && this.setFocus(eU, {
          byUser: !0
        }), null !== eU
      }
      returnToOpener(UU) {
        const jU = this.lastActivatedKey;
        jU && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var eU;
          return null !== (eU = this.getEnabledCandidates(UU).find((UU => (0, mU.A)(UU) === jU))) && void 0 !== eU ? eU : null
        })))
      }
      activate(UU) {
        var jU;
        if ((0, En.d)(UU) || (0, mU.B)(UU)) return;
        this.lastActivatedKey = null !== (jU = (0, mU.A)(UU)) && void 0 !== jU ? jU : this.lastActivatedKey, this.lastActivated = UU, this.lastActivatedAtMs = performance.now(), this.rememberFocus(UU);
        const eU = this.layerRoot;
        if (eU) {
          const jU = new Set(eU.querySelectorAll(Qn)),
            nU = new Set(eU.querySelectorAll(`[data-pad-initial-area], ${sn}`)),
            FU = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var FU;
            return (0, PU.r)(UU, eU) ? null : null !== (FU = this.pickDefault(eU, {
              exclude: jU
            })) && void 0 !== FU ? FU : this.pickNewAreaStart(eU, nU)
          }), 5e3, (() => UU.isConnected && (0, PU.t)(UU) && performance.now() - FU < 6e4))
        }(0, mU.e)(UU), (0, mU.l)(UU)
      }
      handleDirections(UU, jU, eU, nU) {
        const FU = Ge(jU.layer.kind) ? (0, qU.g)("chat") : null;
        for (const KU of JU.E) {
          this.dpadRepeats.get(KU).update(UU.isHeld(KU), eU) && (KU !== FU || UU.wasPressed(KU)) && this.move(jU.root, KU, eU, !0)
        }
        const OU = nU ? (0, JU.j)(UU.leftStick, (0, AU.e)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          pU = this.stickRepeat.update((0, JU.rb)(OU), eU);
        if (pU && this.move(jU.root, pU, eU, !0), this.retryMove && eU >= this.retryMove.atMs) {
          const {
            direction: UU
          } = this.retryMove;
          this.retryMove = null, this.move(jU.root, UU, eU, !1)
        }
      }
      move(UU, jU, eU, nU) {
        var FU;
        let OU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (FU = this.tabOpenWait) || void 0 === FU ? void 0 : FU.wait) && jU === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const pU = this.focused;
        if (!pU || !pU.isConnected) {
          const jU = this.pickInitial(UU);
          return void(jU && this.setFocus(jU, {
            byUser: !0
          }))
        }
        const KU = "Left" === jU || "Right" === jU,
          TU = KU ? (0, En.d)(pU) : null;
        if (TU) return void TU.adjust("Left" === jU ? -1 : 1);
        const wU = UU => null !== UU.closest("[data-pad-friends-column]"),
          qU = wU(pU),
          uU = xn(pU),
          AU = KU || pU.closest(kn) ? null : (UU => {
            const jU = new Map;
            return eU => {
              const nU = eU.closest(kn);
              if (!nU) return !1;
              let FU = jU.get(nU);
              if (void 0 === FU) {
                const eU = xn(nU);
                FU = Le(UU, eU) && (eU.right <= UU.left || eU.left >= UU.right), jU.set(nU, FU)
              }
              return FU
            }
          })(uU),
          lU = null !== pU.closest(mn),
          JU = this.getEnabledCandidates(UU).filter((UU => UU !== pU && (KU || wU(UU) === qU) && !(null !== AU && void 0 !== AU && AU(UU)) && (lU || !UU.closest(mn)))),
          WU = JU.map(xn),
          aU = XU(pU, "y", UU),
          zU = YU(aU);
        if (!OU && !IU(uU, zU)) {
          const UU = JU.filter(((UU, jU) => IU(WU[jU], zU)));
          if (UU.length > 0) {
            const jU = {
              x: zU.left + zU.width / 2,
              y: zU.top + zU.height / 2
            };
            return void this.setFocus(UU[Ee(jU, UU.map(xn))], {
              byUser: !0
            })
          }
        }
        const fU = KU ? ((UU, jU, eU) => {
            const nU = xn(UU),
              FU = UU.closest(kn),
              OU = FU ? xn(FU) : null;
            return jU.map(((jU, pU) => {
              const KU = eU[pU];
              if (KU.bottom > nU.top && KU.top < nU.bottom) return !0;
              const TU = jU.closest(kn);
              if (FU && OU) return TU !== FU && (null !== TU || KU.bottom <= OU.top || KU.top >= OU.bottom);
              if (TU) return !Le(nU, xn(TU));
              let wU = UU;
              for (let eU = UU.parentElement; eU && !eU.contains(jU); eU = eU.parentElement) wU = eU;
              const qU = xn(wU);
              return KU.right > qU.left && KU.left < qU.right
            }))
          })(pU, JU, WU) : void 0,
          tU = KU && !pU.closest(kn) ? (UU => UU.map((UU => !UU.closest(Zn))))(JU) : void 0,
          HU = ((UU, jU) => {
            const eU = [];
            for (let FU = UU; FU; FU = FU.parentElement) eU.push(FU);
            const nU = new Map;
            return eU.forEach(((UU, jU) => {
              nU.set(UU, eU.length - 1 - jU)
            })), jU.map((UU => {
              for (let jU = UU; jU; jU = jU.parentElement) {
                const UU = nU.get(jU);
                if (void 0 !== UU) return UU
              }
              return -1
            }))
          })(pU, JU),
          DU = KU ? "x" : "y",
          RU = XU(pU, DU, UU);
        let LU = Se(uU, WU, jU, HU, fU, tU);
        if (LU >= 0 && RU && !RU.contains(JU[LU])) {
          const UU = JU.flatMap(((UU, jU) => RU.contains(UU) ? [jU] : [])),
            eU = jU => jU && UU.map((UU => jU[UU])),
            nU = Se(uU, UU.map((UU => WU[UU])), jU, UU.map((UU => HU[UU])), eU(fU), eU(tU));
          LU = nU >= 0 ? UU[nU] : LU
        }
        if (LU >= 0) return void this.moveTo(pU, JU[LU], JU, UU, jU, OU);
        if (!nU) return;
        const SU = "Right" === jU || "Down" === jU ? 1 : -1;
        if (RU && ZU(RU, DU, SU)) {
          const UU = "y" === DU ? RU.clientHeight : RU.clientWidth;
          rU(RU, DU, SU * UU * .5), this.retryMove = {
            direction: jU,
            atMs: eU + 80
          }
        }
      }
      moveTo(UU, jU, eU, nU, FU, OU) {
        const pU = this.tabStripNav.findTabContent(UU, jU, nU);
        pU && "true" !== UU.dataset.padSelected ? this.openTab(UU, pU, nU, FU) : OU && !pU || this.setFocus(this.tabStripNav.redirect(UU, jU, eU, nU), {
          byUser: !0
        })
      }
      openTab(UU, jU, eU, nU) {
        (0, mU.e)(UU), this.focusWhenFound((() => "true" !== UU.dataset.padSelected ? null : this.tabStripNav.pickContentStart(jU, this.getEnabledCandidates(eU), eU)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: nU
        }
      }
      enterTab(UU, jU, eU, nU) {
        this.move(eU, (UU => {
          const jU = [...UU.querySelectorAll(hn)].filter((jU => jU.closest(Gn) === UU));
          if (jU.length >= 2) {
            const UU = jU[0].getBoundingClientRect(),
              eU = jU[1].getBoundingClientRect();
            return Math.abs(eU.top - UU.top) > Math.abs(eU.left - UU.left) ? "Right" : "Down"
          }
          const eU = UU.getBoundingClientRect();
          return eU.height > eU.width ? "Right" : "Down"
        })(jU), nU, !1, !0), this.focused !== UU || this.pendingFocus || this.activate(UU)
      }
      handleScroll(UU, jU) {
        const eU = (0, JU.j)(UU.rightStick, .2);
        if (0 === eU.x && 0 === eU.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const nU = UU.dtMs / 1e3;
        for (const OU of ["x", "y"]) {
          var FU;
          const UU = eU[OU];
          if (0 === UU) continue;
          const pU = null !== (FU = XU(this.focused, OU, jU.root)) && void 0 !== FU ? FU : EU(jU.root, OU);
          if (!pU) continue;
          const KU = Math.sign(UU) * UU * UU * 1500 * nU + this.scrollRemainder[OU],
            TU = Math.trunc(KU);
          this.scrollRemainder[OU] = KU - TU, 0 !== TU && (rU(pU, OU, TU), this.scrolledInLayer = !0)
        }
      }
    };
    var UF = eU(12335);
    var jF = eU(12896),
      eF = eU(12898);
    const nF = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      FF = {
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
          ...nF,
          minIntervalMs: 1e3
        },
        preview: {
          ...nF,
          minIntervalMs: 0
        }
      };
    const OF = new class {
        constructor(UU) {
          this.deps = UU, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = UU => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", UU))
          }
        }
        play(UU, jU) {
          const eU = FF[UU];
          if (!this.deps.isVibrationOn() || eU.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const nU = this.lastPlayedMs[UU];
          if (void 0 !== nU && jU - nU < eU.minIntervalMs) return !1;
          const FU = this.deps.getActuator();
          if (!FU) return !1;
          this.lastPlayedMs[UU] = jU;
          const {
            duration: OU,
            strongMagnitude: pU,
            weakMagnitude: KU
          } = eU;
          try {
            FU.playEffect("dual-rumble", {
              duration: OU,
              strongMagnitude: pU,
              weakMagnitude: KU
            }).catch(this.logFailure)
          } catch (TU) {
            this.logFailure(TU)
          }
          return !0
        }
      }({
        getActuator: () => (UU => {
          const jU = null === UU || void 0 === UU ? void 0 : UU.vibrationActuator;
          return "function" === typeof(null === jU || void 0 === jU ? void 0 : jU.playEffect) ? jU : null
        })(pU.f.getActiveGamepad()),
        isVibrationOn: () => (0, AU.e)().vibration,
        isPadInUse: lU.i
      }),
      pF = UU => {
        OF.play(UU, performance.now())
      };
    var KF = eU(12341),
      TF = eU(5985),
      wF = eU(819),
      qF = eU(32),
      uF = eU(1246);
    class AF {
      constructor(UU) {
        this.deps = UU
      }
      check() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const jU = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!jU) return "skipped";
        const eU = UU ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === eU || this.deps.readReportedVisitId() === eU ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(eU), this.deps.Hu(jU, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const lF = "controllerUsageReportedVisit";
    var JF = eU(1853),
      WF = eU(2427),
      aF = eU(1970),
      zF = eU(1586);
    const fF = UU => ({
        translationKey: `controller:${UU}`
      }),
      tF = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: fF("padButtonView"),
        Menu: fF("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: fF("padButtonDpadUp"),
        Down: fF("padButtonDpadDown"),
        Left: fF("padButtonDpadLeft"),
        Right: fF("padButtonDpadRight"),
        Home: fF("padButtonHome"),
        LeftStick: fF("padButtonLeftStick"),
        RightStick: fF("padButtonRightStick")
      },
      HF = {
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
          View: fF("padButtonCreate"),
          Menu: fF("padButtonOptions")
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
      DF = (UU, jU) => {
        var eU;
        const nU = null !== (eU = HF[UU][jU]) && void 0 !== eU ? eU : tF[jU];
        return "string" === typeof nU ? nU : (0, FU.H)(zF.h.get().getCurrentLanguageCode(), nU.translationKey)
      },
      RF = UU => {
        let {
          glyph: jU,
          family: eU,
          className: nU
        } = UU;
        const FU = (0, lU.A)(),
          OU = null !== eU && void 0 !== eU ? eU : FU,
          pU = (0, KF.f)(OU, jU);
        return (0, yU.jsx)("span", {
          className: VU()("ControllerGlyph", nU),
          role: "img",
          "aria-label": DF(OU, jU),
          style: {
            "--pad-glyph-mask": `url(${pU})`,
            "--pad-glyph-aspect": (0, KF.e)(OU, jU)
          }
        })
      };
    var LF = eU(2648);
    const SF = UU => {
      let {
        action: jU
      } = UU;
      const {
        t: eU
      } = (0, FU.P)();
      switch (jU.kind) {
        case "reload":
          return (0, yU.jsx)("span", {
            children: eU("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, yU.jsx)(LF.c, {
            text: jU.description ? [{
              icon: jU.icon
            }, ` ${jU.description}`] : [{
              icon: jU.icon
            }]
          });
        case "touchButton":
          return (0, yU.jsx)(LF.c, {
            text: jU.label
          })
      }
    };
    var cF = eU(12907);
    const NF = UU => {
      let {
        hold: jU
      } = UU;
      return (0, yU.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${jU.holdMs}ms`
        },
        children: (0, yU.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, jU.id)
    };
    var XF = eU(12929),
      oF = eU(12934),
      EF = eU(12939),
      BF = eU(12924);
    const ZF = () => {
        const {
          gameState: UU
        } = (0, TU.p)(["gameState"]), jU = (0, lU.x)(), [nU, FU] = (0, GU.useState)(!1), [OU, pU] = (0, GU.useState)(!1);
        return (0, GU.useEffect)((() => {
          "inGame" === UU && FU(!0)
        }), [UU]), (0, GU.useEffect)((() => {
          if (!nU) return;
          let UU = null,
            jU = !1;
          return Promise.all([eU.e(104), eU.e(125), eU.e(350), eU.e(351), eU.e(115), eU.e(323), eU.e(170)]).then((() => eU(44125))).then((UU => UU.startWasmPadGameplay)).then((eU => {
            jU || (UU = eU())
          })).catch((UU => {
            console.error("Pad gameplay failed to load", UU), jU || pU(!0)
          })), () => {
            var eU;
            jU = !0, null === (eU = UU) || void 0 === eU || eU()
          }
        }), [nU]), (0, GU.useEffect)((() => {
          OU && jU && (pU(!1), JF.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((UU => {
            !0 === UU && (0, WF.reloadBloxd)()
          })))
        }), [OU, jU]), (0, yU.jsxs)(yU.Fragment, {
          children: [(0, yU.jsx)(rF, {}), (0, yU.jsx)(YF, {}), (0, yU.jsx)(IF, {})]
        })
      },
      rF = () => {
        const {
          t: UU
        } = (0, FU.P)(), jU = (0, lU.x)(), {
          gameState: eU,
          isUiHidden: nU
        } = (0, TU.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: OU
        } = (0, AU.p)(), pU = (0, cF.g)(), KU = (0, cF.h)(), [wU, uU] = (0, GU.useState)(EF.b);
        return (0, aF.f)(BF.t, uU), !jU || OU || nU || "inGame" !== eU || !pU && !wU ? null : (0, yU.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [pU && (0, yU.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, yU.jsx)(RF, {
              glyph: (0, qU.g)("actionButton")
            }), (0, yU.jsx)(SF, {
              action: pU
            }), KU && (0, yU.jsx)("span", {
              className: "PadActionHintMore",
              children: UU("controller:gameplayActionWheelHint")
            })]
          }), wU && (0, yU.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, yU.jsx)(RF, {
              glyph: (0, qU.g)("pickBlock")
            }), (0, yU.jsx)("span", {
              children: UU("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      YF = () => {
        const {
          t: UU
        } = (0, FU.P)(), jU = (0, lU.x)(), {
          gameState: eU,
          isUiHidden: nU
        } = (0, TU.p)(["gameState", "isUiHidden"]), [OU, pU] = (0, GU.useState)(XF.c);
        return (0, aF.f)(BF.q, pU), jU && !nU && "inGame" === eU && OU ? (0, yU.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, yU.jsx)("span", {
            children: UU("controller:gameplayDropStack")
          }), (0, yU.jsx)(NF, {
            hold: OU
          })]
        }) : null
      },
      IF = () => {
        const {
          t: UU
        } = (0, FU.P)(), jU = (0, lU.x)(), {
          gameState: eU,
          isUiHidden: nU
        } = (0, TU.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: OU
        } = (0, AU.p)(), [pU, KU] = (0, GU.useState)(oF.d);
        return (0, aF.f)(BF.m, KU), jU && !nU && "inGame" === eU && pU ? (0, yU.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!OU && (0, yU.jsx)(RF, {
            glyph: (0, qU.g)("attack")
          }), (0, yU.jsx)("span", {
            children: UU("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var GF = eU(12945),
      hF = eU(4340),
      VF = eU(12313);
    const yF = UU => UU && !(0, GF.d)(ue.e.get("shopInfo")),
      iF = () => {
        const UU = "inGame" === (0, TU.p)(["gameState"]).gameState;
        return (0, hF.f)("shopInfo", (() => {
          (0, VF.k)(yF(UU))
        })), (0, GU.useEffect)((() => {
          (0, VF.k)(yF(UU))
        }), [UU]), null
      },
      gF = () => {
        const {
          t: UU
        } = (0, FU.P)(), {
          hideButtonHints: jU
        } = (0, AU.p)();
        (0, lU.A)();
        const eU = (0, Vj.k)();
        return (0, GU.useEffect)((() => (() => {
          const UU = uU.b.register({
              name: "inventory",
              isActive: Fe.isActive,
              onFrame: Fe.onFrame,
              onDeactivate: Fe.onDeactivate,
              wakePressActs: Fe.wakePressActs
            }),
            jU = UU => {
              Fe.noteRealPointer(UU), Fe.shouldBlockRealPointer(UU) && UU.stopPropagation()
            };
          for (const pU of Oe) window.addEventListener(pU, jU, !0);
          const eU = (0, vU.j)((() => {
              "inventory" !== uU.b.getActiveConsumerName() && Fe.forgetSurface()
            })),
            nU = UU => {
              const jU = UU.target;
              (0, lU.i)() && (0, bU.f)(jU) && jU.closest(Dj) && (0, vU.f)() && (0, vU.l)(jU)
            };
          document.addEventListener("focusout", nU, !0);
          const {
            invalidate: FU,
            onScroll: OU
          } = Fe.targets;
          return document.addEventListener("scroll", OU, !0), window.addEventListener("resize", FU), () => {
            UU(), eU();
            for (const UU of Oe) window.removeEventListener(UU, jU, !0);
            document.removeEventListener("scroll", OU, !0), document.removeEventListener("focusout", nU, !0), window.removeEventListener("resize", FU), Fe.targets.disconnect()
          }
        })()), []), (0, yU.jsxs)(yU.Fragment, {
          children: [(0, yU.jsx)(CU, {
            placer: Fe.ring,
            className: "InventorySlotCursorRing"
          }), eU.showing && !jU && (0, yU.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: xU(eU).map((jU => {
              let {
                actions: nU,
                labelKey: FU
              } = jU;
              return (0, yU.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [nU.map((UU => (0, yU.jsx)(RF, {
                  glyph: (0, qU.g)(UU)
                }, UU))), (0, yU.jsx)("span", {
                  children: UU(`controller:${FU}`)
                }), "inventoryDrop" === FU && eU.dropStackHold && (0, yU.jsx)(NF, {
                  hold: eU.dropStackHold
                })]
              }, FU)
            }))
          })]
        })
      },
      QF = [{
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
      CF = UU => Array.from(UU).map((UU => ({
        type: "char",
        char: UU,
        width: 1
      }))),
      mF = function(UU) {
        return {
          type: "command",
          command: UU,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      kF = [mF("page", 2), mF("otherPage"), mF("caretLeft"), mF("space", 3), mF("caretRight"), mF("close", 1.5), mF("submit", 1.5)],
      sF = [mF("page", 2), mF("otherPage"), mF("caretLeft"), mF("space", 2), mF("caretRight"), mF("newline"), mF("close", 1.5), mF("submit", 1.5)],
      bF = [
        [...CF("1234567890"), mF("backspace")], CF("qwertyuiop/"), CF("asdfghjkl'?"), [mF("shift", 2), ...CF("zxcvbnm,.")]
      ],
      MF = [
        [...CF("1234567890"), mF("backspace")], CF("!@#$%^&*()/"), CF('-_=+[]{};:"'), CF("~`|\\<>'\u20ac\xa3,.")
      ],
      xF = {
        letters: bF,
        accents: [
          [...CF("1234567890"), mF("backspace")], CF("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), CF("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [mF("shift", 2), ...CF("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: MF
      },
      vF = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      PF = (UU, jU) => "letters" === UU ? jU ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === UU ? "symbols" : "accents"
      },
      dF = function(UU, jU) {
        const eU = ((UU, jU) => [...xF[UU], jU ? sF : kF])(UU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === jU) return eU;
        const nU = Math.min(2, UO(eU[0]) / jU);
        return [Array.from({
          length: jU
        }, ((UU, jU) => ({
          type: "phrase",
          phraseIndex: jU,
          width: nU
        }))), ...eU]
      },
      UO = UU => UU.reduce(((UU, jU) => UU + jU.width), 0),
      jO = UU => Math.max(...UU.map(UO)),
      eO = (UU, jU) => {
        const eU = UU[jU.row];
        let nU = (jO(UU) - UO(eU)) / 2;
        for (let FU = 0; FU < jU.col; FU++) nU += eU[FU].width;
        return nU + eU[jU.col].width / 2
      },
      nO = (UU, jU, eU) => {
        let nU = 0,
          FU = 1 / 0;
        for (let OU = 0; OU < UU[jU].length; OU++) {
          const pU = Math.abs(eO(UU, {
            row: jU,
            col: OU
          }) - eU);
          pU < FU - 1e-9 && (nU = OU, FU = pU)
        }
        return nU
      },
      FO = (UU, jU) => {
        const eU = Math.max(0, Math.min(UU.length - 1, jU.row));
        return {
          row: eU,
          col: Math.max(0, Math.min(UU[eU].length - 1, jU.col))
        }
      },
      OO = (UU, jU, eU) => "once" === UU && jU - eU <= 400 ? "caps" : "off" === UU ? "once" : "off",
      pO = (UU, jU) => "once" === UU && (UU => UU.toLowerCase() !== UU.toUpperCase())(jU) ? "off" : UU,
      KO = (UU, jU, eU) => {
        if ("symbols" === jU || "off" === eU) return UU;
        const nU = UU.toUpperCase();
        return 1 === nU.length ? nU : UU
      };
    var TO = eU(12799),
      wO = eU(12955);
    const qO = {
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
      uO = ["Hp", "nameTag"],
      AO = UU => {
        const jU = UU.target instanceof HTMLTextAreaElement && !uO.includes(UU.kind);
        return dF(UU.page, "chat" === UU.kind ? wO.g.length : 0, jU)
      },
      lO = UU => {
        const jU = UU.getBoundingClientRect(),
          eU = window.innerHeight,
          nU = jU.top + jU.height / 2 < eU / 2 ? "bottom" : "top",
          FU = "bottom" === nU ? eU - jU.bottom - 6 : jU.top - 6;
        return {
          placement: nU,
          maxHeightPx: Math.min(.46 * eU, Math.max(.3 * eU, FU))
        }
      },
      JO = UU => {
        (0, re.j)(UU) ? (0, re.c)().close(): (dn.noteChosenStop(UU), UU.blur())
      };
    class WO {
      constructor(UU) {
        this.host = UU, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(UU, jU) {
        this.phraseTexts = UU, this.phrasesFill = jU
      }
      pressKey(UU) {
        const jU = this.host.getState(),
          eU = AO(jU),
          nU = eU[UU.row][UU.col];
        this.host.setState({
          ...jU,
          focus: UU,
          preferredX: eO(eU, UU)
        }), "char" === nU.type ? this.typeChar(nU.char) : "command" === nU.type ? this.runCommand(nU.command) : this.sendPhrase(nU.phraseIndex)
      }
      runCommand(UU) {
        const jU = this.host.getState();
        switch (UU) {
          case "backspace":
            (0, bU.d)(jU.target);
            break;
          case "space":
            (0, bU.e)(jU.target, " ");
            break;
          case "newline":
            (0, bU.e)(jU.target, "\n");
            break;
          case "caretLeft":
            (0, bU.i)(jU.target, -1);
            break;
          case "caretRight":
            (0, bU.i)(jU.target, 1);
            break;
          case "shift": {
            const UU = performance.now();
            this.host.setState({
              ...jU,
              shift: OO(jU.shift, UU, this.lastShiftPressMs)
            }), this.lastShiftPressMs = UU;
            break
          }
          case "page":
          case "otherPage": {
            const eU = PF(jU.page, jU.accentsFirst)[UU];
            this.host.setState({
              ...jU,
              page: eU,
              focus: FO(AO({
                ...jU,
                page: eU
              }), jU.focus)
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
            (0, re.j)(jU.target) && (0, re.c)().selectNextChannel()
        }
      }
      submit() {
        var UU, jU;
        const {
          target: eU
        } = this.host.getState();
        this.host.hide(), (0, re.j)(eU) ? (0, re.c)().submit() : (dn.noteChosenStop(eU), null === (UU = (jU = (0, re.g)(eU)).submit) || void 0 === UU || UU.call(jU), document.activeElement === eU && eU.blur())
      }
      close() {
        const {
          target: UU
        } = this.host.getState();
        this.host.hide(), JO(UU)
      }
      typeChar(UU) {
        const {
          target: jU,
          page: eU,
          shift: nU
        } = this.host.getState();
        (0, bU.e)(jU, KO(UU, eU, nU)), this.host.setState({
          ...this.host.getState(),
          shift: pO(nU, UU)
        })
      }
      sendPhrase(UU) {
        if (this.phrasesFill) {
          const {
            target: jU
          } = this.host.getState(), eU = this.phraseTexts[UU];
          eU && (jU.setSelectionRange(0, jU.value.length), (0, bU.e)(jU, eU))
        } else wO.j.claim(performance.now()) && (this.host.hide(), (0, re.c)().sendLine(this.phraseTexts[UU]))
      }
    }
    var aO = eU(12823);
    const zO = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      fO = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class tO {
      constructor(UU, jU) {
        this.host = UU, this.editor = jU, this.lastDirection = null, this.navRepeat = new JU.b((0, WU.c)(zO)), this.commandRepeats = new Map(QF.filter((UU => {
          let {
            repeats: jU
          } = UU;
          return jU
        })).map((UU => {
          let {
            command: jU
          } = UU;
          return [jU, (0, WU.c)(fO)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const UU of this.commandRepeats.values()) UU.reset()
      }
      onVisibleFrame(UU) {
        const jU = performance.now();
        for (const {
            command: FU,
            action: OU
          }
          of QF) {
          const eU = (0, qU.g)(OU),
            nU = this.commandRepeats.get(FU);
          if ((nU ? nU.update(UU.isHeld(eU), jU) : UU.wasPressed(eU)) && (this.editor.runCommand(FU), !this.host.getState().visible)) return
        }
        if (UU.wasPressed((0, qU.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const eU = this.readNavDirection(UU);
        this.lastDirection = eU;
        const nU = this.navRepeat.update(eU, jU);
        nU && this.navigate(nU)
      }
      onHiddenFrame(UU, jU) {
        var eU;
        if (UU.wasPressed((0, qU.g)("keyboardClose"))) return void JO(jU);
        const nU = (0, qU.g)("keyboardType");
        if (UU.wasPressed(nU)) return uU.b.consumeButton(nU), void this.host.open(jU);
        const FU = this.readNavDirection(UU),
          OU = null !== FU && FU !== this.lastDirection;
        if (this.lastDirection = FU, !OU || (0, re.j)(jU)) return;
        const pU = (null === (eU = (0, Tn.e)()) || void 0 === eU ? void 0 : eU.root.contains(jU)) || null !== jU.closest(".EntireInventoryWrapper");
        JO(jU), pU && uU.b.handOffHeldInput()
      }
      navigate(UU) {
        const jU = this.host.getState();
        if ("Up" === UU && 0 === jU.focus.row && "chat" === jU.kind) return (0, re.c)().stepHistory(), void this.host.setState({
          ...jU
        });
        const eU = ((UU, jU, eU, nU) => {
          if ("Left" === eU || "Right" === eU) {
            const nU = UU[jU.row].length,
              FU = (jU.col + ("Right" === eU ? 1 : -1) + nU) % nU,
              OU = {
                row: jU.row,
                col: FU
              };
            return {
              pos: OU,
              preferredX: eO(UU, OU)
            }
          }
          const FU = (jU.row + ("Down" === eU ? 1 : -1) + UU.length) % UU.length;
          return {
            pos: {
              row: FU,
              col: nO(UU, FU, nU)
            },
            preferredX: nU
          }
        })(AO(jU), jU.focus, UU, jU.preferredX);
        this.host.setState({
          ...jU,
          focus: eU.pos,
          preferredX: eU.preferredX
        })
      }
      readNavDirection(UU) {
        for (const jU of JU.E)
          if (UU.isHeld(jU)) return jU;
        return (0, JU.rb)((0, JU.j)(UU.leftStick, (0, AU.e)().moveDeadzone))
      }
    }
    const HO = ["Up", "Down", "Left", "Right"],
      DO = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const RO = new class {
      constructor() {
        this.state = qO, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new WO(this), this.padInput = new tO(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(UU) {
        const jU = UU.visible !== this.state.visible;
        this.state = UU;
        for (const eU of this.listeners) eU();
        jU && wU.m.Au(aO.c, UU.visible)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      install() {
        const UU = uU.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, bU.f)(document.activeElement),
            onFrame: UU => {
              this.onFrame(UU)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: UU => HO.includes(UU) || !this.state.visible && UU === (0, qU.g)("keyboardType")
          }),
          jU = UU => {
            const jU = UU.target;
            (0, bU.f)(jU) && (jU === this.pendingChatInput || (0, lU.i)() ? this.open(jU) : this.state.visible && jU !== this.state.target && (this.ownedField = null, this.hide()))
          },
          eU = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          nU = UU => {
            UU.isTrusted && this.state.visible && (UU => !UU.repeat && !DO.has(UU.key) && !(0, TO.b)(UU.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(UU.key))(UU) && this.hide()
          },
          FU = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...lO(this.state.target)
            })
          };
        document.addEventListener("focusin", jU, !0), document.addEventListener("focusout", eU, !0), window.addEventListener("keydown", nU, !0), window.addEventListener("resize", FU);
        const OU = wU.m.subscribe(BF.d, (() => {
            this.openChat()
          })),
          pU = wU.m.subscribe(aO.f, (UU => {
            this.openForField(UU)
          }));
        return () => {
          UU(), document.removeEventListener("focusin", jU, !0), document.removeEventListener("focusout", eU, !0), window.removeEventListener("keydown", nU, !0), window.removeEventListener("resize", FU), wU.m.unsubscribe(OU), wU.m.unsubscribe(pU), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const UU = (0, re.c)();
        UU ? document.activeElement !== UU.input ? (this.clearPendingChat(), this.pendingChatInput = UU.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), UU.open()) : this.open(UU.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(UU) {
        (0, bU.f)(UU) ? (document.activeElement !== UU && UU.focus(), document.activeElement === UU && this.open(UU)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", UU)
      }
      open(UU) {
        var jU;
        if (this.clearPendingChat(), this.ownedField = UU, this.state.visible && this.state.target === UU) return;
        this.restoreInputMode(), (0, bU.j)(UU), this.savedInputMode = UU.getAttribute("inputmode"), UU.setAttribute("inputmode", "none");
        const eU = {
          ...qO,
          visible: !0,
          target: UU,
          kind: (0, re.j)(UU) ? "chat" : null !== (jU = (0, re.g)(UU).kind) && void 0 !== jU ? jU : null,
          accentsFirst: (nU = zF.h.get().getCurrentLanguageCode(), vF.has(nU)),
          ...lO(UU)
        };
        var nU;
        const FU = AO(eU),
          OU = ((UU, jU) => {
            for (let eU = 0; eU < UU.length; eU++) {
              const nU = UU[eU].findIndex((UU => "char" === UU.type && UU.char === jU));
              if (-1 !== nU) return {
                row: eU,
                col: nU
              }
            }
            return null
          })(FU, "q");
        this.padInput.reset(), this.setState({
          ...eU,
          focus: OU,
          preferredX: eO(FU, OU)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(qO))
      }
      onFrame(UU) {
        if (this.releaseLostField()) return;
        const jU = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(UU) : (0, bU.f)(jU) && this.padInput.onHiddenFrame(UU, jU)
      }
      releaseLostField() {
        const UU = this.ownedField;
        return !(null === UU || UU.isConnected && document.activeElement === UU) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: UU
        } = this.state;
        UU && (null === this.savedInputMode ? UU.removeAttribute("inputmode") : UU.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var LO = eU(12957),
      SO = eU(5699),
      cO = eU(1621);
    const NO = new Map(QF.map((UU => {
        let {
          command: jU,
          action: eU
        } = UU;
        return [jU, eU]
      }))),
      XO = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      oO = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Hp: "controller:keyboardTargetBookTitle"
      },
      EO = UU => {
        const jU = (() => {
          const [, UU] = (0, GU.useReducer)((UU => UU + 1), 0);
          return UU
        })();
        (0, GU.useEffect)((() => {
          if (!UU) return;
          const eU = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const FU of eU) UU.addEventListener(FU, jU);
          document.addEventListener("selectionchange", jU);
          const nU = new MutationObserver(jU);
          return nU.observe(UU, {
            attributeFilter: ["placeholder"]
          }), () => {
            nU.disconnect();
            for (const nU of eU) UU.removeEventListener(nU, jU);
            document.removeEventListener("selectionchange", jU)
          }
        }), [UU, jU])
      },
      BO = UU => {
        UU.preventDefault()
      },
      ZO = UU => {
        "mouse" !== UU.pointerType && UU.preventDefault()
      },
      rO = () => {
        var UU;
        const {
          t: jU
        } = (0, FU.P)(), eU = (() => {
          const [UU, jU] = (0, GU.useState)(RO.getState());
          return (0, GU.useEffect)((() => RO.subscribe((() => {
            jU(RO.getState())
          }))), []), UU
        })(), nU = (0, lU.x)(), OU = (0, GU.useRef)(null);
        (0, AU.p)(), (0, lU.A)(), (0, GU.useEffect)((() => {
          const UU = RO.install(),
            jU = null;
          return () => {
            UU(), null === jU || void 0 === jU || jU()
          }
        }), []);
        const pU = (0, LO.m)(),
          KU = eU.visible && "chat" === eU.kind ? eU.target : null;
        EO(KU);
        const TU = null !== (UU = null === KU || void 0 === KU ? void 0 : KU.value) && void 0 !== UU ? UU : "",
          wU = (0, wO.e)(TU, TU.startsWith("/") ? (0, SO.f)() : [], wO.g.length),
          uU = TU.startsWith("/"),
          JU = uU ? wO.g.map(((UU, jU) => {
            var eU;
            return null !== (eU = wU[jU]) && void 0 !== eU ? eU : ""
          })) : pU;
        if ((0, GU.useEffect)((() => {
            RO.editor.setPhraseRow(JU, uU)
          })), (0, GU.useEffect)((() => {
            const UU = OU.current;
            if (UU) return UU.addEventListener("touchstart", BO, {
              passive: !1
            }), () => {
              UU.removeEventListener("touchstart", BO)
            }
          }), [eU.visible]), !eU.visible) return null;
        const WU = AO(eU),
          aU = jO(WU),
          zU = UU => "char" === UU.type ? KO(UU.char, eU.page, eU.shift) : "phrase" === UU.type ? JU[UU.phraseIndex] : (UU => {
            switch (UU) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === eU.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return XO[PF(eU.page, eU.accentsFirst)[UU]];
              case "space":
                return jU("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return jU("chat" === eU.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(UU.command),
          fU = UU => {
            RO.editor.pressKey(UU)
          };
        return (0, yU.jsxs)(cO.c, {
          level: 3,
          ref: OU,
          className: VU()(re.r, "top" === eU.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: eU.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": WU.length,
            "--pad-keyboard-height": `${eU.maxHeightPx}px`
          },
          onPointerDown: ZO,
          onMouseDown: BO,
          children: [(0, yU.jsx)(YO, {
            target: eU.target,
            label: eU.kind ? jU(oO[eU.kind]) : eU.target.placeholder || jU("controller:keyboardTargetText")
          }), (0, yU.jsx)("div", {
            className: "PadKeyboardRows",
            children: WU.map(((UU, jU) => (0, yU.jsx)("div", {
              className: VU()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === UU[0].type
              }),
              children: UU.map(((UU, FU) => {
                const OU = nU && eU.focus.row === jU && eU.focus.col === FU,
                  pU = "command" === UU.type ? NO.get(UU.command) : void 0;
                return (0, yU.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: UU.width / aU * 100 + "%"
                  },
                  children: (0, yU.jsxs)(cO.c, {
                    level: 2,
                    className: VU()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: OU,
                      PadKeyboardKeyCommand: "command" === UU.type,
                      PadKeyboardKeyPhrase: "phrase" === UU.type,
                      PadKeyboardKeyActive: "command" === UU.type && "shift" === UU.command && "off" !== eU.shift,
                      PadKeyboardKeySubmit: "command" === UU.type && "submit" === UU.command
                    }),
                    role: "button",
                    onClick: () => {
                      fU({
                        row: jU,
                        col: FU
                      })
                    },
                    onTouchEnd: UU => {
                      var eU, nU;
                      UU.preventDefault(), eU = UU.changedTouches[0], nU = UU.currentTarget.getBoundingClientRect(), eU && eU.clientX >= nU.left && eU.clientX <= nU.right && eU.clientY >= nU.top && eU.clientY <= nU.bottom && fU({
                        row: jU,
                        col: FU
                      })
                    },
                    children: [(0, yU.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: zU(UU)
                    }), nU && pU && (0, yU.jsx)(RF, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, qU.g)(pU)
                    })]
                  })
                }, FU)
              }))
            }, jU)))
          })]
        })
      },
      YO = UU => {
        let {
          target: jU,
          label: eU
        } = UU;
        EO(jU);
        const nU = (0, GU.useRef)(null),
          FU = (0, GU.useRef)(null),
          OU = jU instanceof HTMLTextAreaElement;
        (0, GU.useLayoutEffect)((() => {
          const UU = nU.current,
            jU = FU.current;
          OU ? UU.scrollTop = jU.offsetTop - UU.clientHeight / 2 : UU.scrollLeft = jU.offsetLeft - UU.clientWidth / 2
        }));
        const {
          value: pU,
          start: KU,
          end: TU
        } = (0, bU.k)(jU), wU = "password" === jU.type ? "\u2022".repeat(pU.length) : pU;
        return (0, yU.jsxs)(cO.c, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, yU.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: eU
          }), (0, yU.jsxs)("div", {
            ref: nU,
            className: VU()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: OU
            }),
            children: [(0, yU.jsx)("span", {
              children: wU.slice(0, KU)
            }), (0, yU.jsx)("span", {
              ref: FU,
              className: "PadKeyboardCaret"
            }), KU !== TU && (0, yU.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: wU.slice(KU, TU)
            }), (0, yU.jsx)("span", {
              children: wU.slice(TU)
            }), 0 === wU.length && jU.placeholder && jU.placeholder !== eU && (0, yU.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: jU.placeholder
            })]
          })]
        })
      };
    var IO = eU(1908),
      GO = eU(6572);
    const hO = function() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        return jU.map(qU.g)
      },
      VO = (UU, jU) => {
        const eU = xe(UU);
        return eU ? [{
          glyphs: [eU],
          labelKey: jU
        }] : []
      },
      yO = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      iO = "--pad-hint-bar-clearance",
      gO = "[data-pad-hint-bar-avoid]",
      QO = UU => {
        const jU = [];
        for (const eU of UU)(0, PU.q)(eU) && jU.push(eU.getBoundingClientRect());
        return jU
      },
      CO = UU => {
        if (!UU) return null;
        const jU = (0, Tn.e)(),
          eU = jU ? QO(((UU, jU) => {
            const eU = UU.closest(gO);
            return eU ? [eU] : ("popup" === jU ? document : UU).querySelectorAll(gO)
          })(jU.root, jU.layer.kind)) : [],
          nU = !jU || jU.root.hasAttribute("data-pad-shows-hud");
        if (((0, GO.h)(null === jU || void 0 === jU ? void 0 : jU.layer.kind, (0, GO.j)()) || nU) && eU.push(...QO(document.querySelectorAll(yO.join(",")))), 0 === eU.length) return null;
        const {
          width: FU,
          height: OU
        } = UU.getBoundingClientRect(), pU = window.innerHeight - 8, KU = (0, GO.n)(pU, {
          width: FU,
          height: OU
        }, window.innerWidth / 2, eU, 8);
        return KU === pU ? null : Math.round(window.innerHeight - KU)
      },
      mO = UU => {
        const jU = document.documentElement.style,
          eU = UU ? `${Math.round(window.innerHeight-UU.getBoundingClientRect().top)}px` : "";
        jU.getPropertyValue(iO) !== eU && (eU ? jU.setProperty(iO, eU) : jU.removeProperty(iO))
      },
      kO = () => {
        const {
          t: UU
        } = (0, FU.P)(), {
          hideButtonHints: jU
        } = (0, AU.p)(), eU = (0, lU.x)(), [nU, OU] = (0, GU.useState)(!1), [pU, wU] = (0, GU.useState)([]), [WU, aU] = (0, GU.useState)(null), zU = (0, GU.useRef)(null), fU = (0, GU.useRef)(null);
        (0, aF.f)(aO.c, (UU => {
          OU(UU)
        })), (0, aF.f)(GO.l, (() => {
          var UU;
          null === (UU = fU.current) || void 0 === UU || UU.call(fU)
        }));
        const tU = eU && !jU && !nU;
        return (0, GU.useEffect)((() => {
          if (!tU) return;
          let UU = null;
          const jU = () => {
            const jU = (() => {
                var UU;
                const jU = uU.b.getActiveConsumerName(),
                  eU = (0, GO.f)();
                if (eU) {
                  const UU = (0, qU.g)(eU),
                    jU = "emoteWheel" === eU && "wheel" === (0, AU.e)().emoteButton || !(0, JU.N)(uU.b.getLastFrame().values, UU) ? {
                      glyphs: hO("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [UU],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, qU.s)(UU)],
                    labelKey: "controller:wheelChoose"
                  }, jU, {
                    glyphs: hO("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const nU = (0, Tn.e)();
                if (!nU || "focus" !== jU && "cursor" !== jU) return (0, GO.c)(qU.g);
                const FU = [],
                  OU = {
                    glyphs: hO("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  pU = (0, mU.v)(nU.root),
                  KU = pU ? !(0, PU.t)(pU) : Boolean(nU.layer.close),
                  wU = !pU && nU.layer.closeLabelKey ? nU.layer.closeLabelKey : OU.labelKey,
                  lU = KU ? [{
                    ...OU,
                    labelKey: wU
                  }] : [],
                  WU = Ge(nU.layer.kind) ? [{
                    glyphs: hO("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === jU) return FU.push({
                  glyphs: hO("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), FU.push({
                  glyphs: hO("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), FU.push(...lU), FU.push(...WU), FU.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Ln() && FU.push({
                  glyphs: hO("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), FU;
                const aU = dn.getFocused();
                aU && (0, En.d)(aU) ? FU.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : aU && (0, mU.B)(aU) ? FU.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : FU.push({
                  glyphs: hO("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const zU = aU ? null === (UU = ze(aU)) || void 0 === UU ? void 0 : UU.dataset.padSecondary : void 0;
                zU && FU.push({
                  glyphs: hO("menuSecondary"),
                  labelKey: zU
                }), FU.push(...null !== aU && void 0 !== aU && aU.closest("[data-pad-friends-column]") ? [OU] : lU), FU.push(...WU);
                const fU = "home" === nU.layer.kind;
                if (Un(nU.root) || !ge(nU.root) && !jn(nU) ? fU && FU.push({
                    glyphs: hO("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : FU.push({
                    glyphs: hO("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), fU && (FU.push(...VO("inventory", "controller:menusFriends")), zU || FU.push({
                    glyphs: hO("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), FU.push(...VO("pause", "general:menu")), FU.push(...VO("leaderboard", "controller:menusNotifications"))), "inGame" === TU.e.get("gameState") && "popup" !== nU.layer.kind && (0, Te.t)()) {
                  const UU = (0, qe.k)(we.d.stack()) && de();
                  FU.push(...VO("leaderboard", UU ? "controller:menusLobby" : "controller:menusClose"))
                }
                return FU.push({
                  glyphs: hO("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), FU
              })(),
              eU = CO(zU.current),
              nU = ((UU, jU) => `${UU.map((UU=>`${UU.glyphs.join("+")}:${UU.labelKey}`)).join("|")}@${jU}`)(jU, eU);
            nU !== UU && (UU = nU, (0, KU.unstable_batchedUpdates)((() => {
              wU(jU), aU(eU)
            }))), mO(zU.current)
          };
          jU(), fU.current = jU;
          const eU = requestAnimationFrame(jU),
            nU = setInterval(jU, 150);
          return () => {
            fU.current = null, cancelAnimationFrame(eU), clearInterval(nU), mO(null)
          }
        }), [tU]), (0, GU.useLayoutEffect)((() => {
          if (!tU) return;
          if (0 === pU.length) return void mO(null);
          const UU = CO(zU.current);
          UU === WU ? mO(zU.current) : aU(UU)
        }), [tU, pU, WU]), tU && 0 !== pU.length ? (0, yU.jsx)("div", {
          ref: zU,
          className: "PadButtonHintBar SmallTextBold",
          style: null === WU ? void 0 : {
            bottom: WU
          },
          "aria-hidden": !0,
          children: pU.map((jU => (0, yU.jsxs)("div", {
            className: "PadButtonHint",
            children: [jU.glyphs.map((UU => (0, yU.jsx)(RF, {
              glyph: UU,
              className: "PadButtonHintGlyph"
            }, UU))), (0, yU.jsx)("span", {
              children: UU(jU.labelKey)
            })]
          }, jU.labelKey)))
        }) : null
      };
    var sO = eU(2436);
    const bO = [PU.b, "label", "[data-pad-slider]"].join(","),
      MO = "data-pad-cursor-probe",
      xO = UU => {
        var jU;
        const eU = (UU => {
          const jU = [];
          for (let nU = UU; nU && nU !== document.body && nU !== document.documentElement && (jU.push(nU), !(jU.length > 8)); nU = nU.parentElement);
          const eU = document.documentElement.classList.contains(lU.r) ? jU[jU.length - 1] : void 0;
          null === eU || void 0 === eU || eU.setAttribute(MO, "");
          try {
            return jU.map((UU => ({
              element: UU,
              cursor: getComputedStyle(UU).cursor
            })))
          } finally {
            null === eU || void 0 === eU || eU.removeAttribute(MO)
          }
        })(UU);
        if ("pointer" !== (null === (jU = eU[0]) || void 0 === jU ? void 0 : jU.cursor)) return null;
        let nU = 0;
        for (; nU + 1 < eU.length && "pointer" === eU[nU + 1].cursor;) nU++;
        return eU[nU].element
      },
      vO = (UU, jU, eU, nU) => {
        const FU = nU.root.contains(UU) ? nU.root : null;
        for (let OU = UU; OU && OU !== document.body && OU !== document.documentElement; OU = OU.parentElement) {
          if (OU instanceof HTMLElement && NU(OU, jU) && ZU(OU, jU, eU)) return OU;
          if (OU === FU) break
        }
        return "home" === nU.layer.kind || "gamePage" === nU.layer.kind ? ((UU, jU) => {
          const eU = document.scrollingElement;
          return eU instanceof HTMLElement && ![document.documentElement, document.body].some((jU => {
            const eU = getComputedStyle(jU),
              nU = "y" === UU ? eU.overflowY : eU.overflowX;
            return "hidden" === nU || "clip" === nU
          })) && ZU(eU, UU, jU) ? eU : null
        })(jU, eU) : null
      };
    const PO = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, WU.c)(JU.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const UU = uU.b.register({
              name: "cursor",
              isActive: () => "cursor" === Sn(),
              onFrame: UU => {
                this.onFrame(UU)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: UU => (0, uU.e)(UU) || UU === (0, qU.g)("menuConfirm") && (0, mU.C)((0, lU.c)())
            }),
            jU = (0, Tn.i)((UU => {
              const jU = UU.getRoot();
              jU && this.layerPoints.delete(jU), jU === this.layerRoot && (this.layerRoot = null)
            })),
            eU = wU.m.subscribe("appManagerUpdated|activeInputDevice", (UU => {
              "gamepad" !== UU && this.active && !this.hidden && this.hide()
            }));
          return () => {
            UU(), jU(), wU.m.unsubscribe(eU), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, lU.i)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Au()
        }
        activate(UU) {
          this.active = !0, this.hidden = !1;
          const jU = Hn();
          !jU || jU.root && jU.root !== UU.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(UU), this.jumpTo(jU.point))
        }
        jumpTo(UU) {
          this.state = {
            x: UU.x,
            y: UU.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Au())
        }
        onFrame(UU) {
          const jU = (0, Tn.e)();
          if (!jU) return;
          if (this.active || this.activate(jU), this.followPage(jU)) return;
          this.followLayer(jU);
          const eU = UU.wokeDevice ? (0, lU.c)() : null;
          if (eU && this.jumpTo(eU), !(0, lU.i)()) return void this.hide();
          const nU = (0, qU.g)("menuToggleCursor");
          if (UU.wasPressed(nU)) return uU.b.consumeButton(nU), void tn(this.getHandoff(null));
          if (this.handBackToFocus(UU)) return;
          const FU = (0, qU.g)("menuConfirm"),
            OU = (0, qU.g)("menuSecondary");
          if (UU.wasPressed((0, qU.g)("menuBack"))) return (0, mU.p)(jU.root) || (0, mU.i)(jU.root) || (0, Tn.b)(), void this.Au();
          if (Fn(null, UU, jU)) return UU.wasReleased(FU) && this.press && (this.updateHit(!1), this.updateConfirm(UU, FU)), void this.Au();
          if (document.pointerLockElement) return void this.hide();
          const pU = cn() ? {
              x: 0,
              y: 0
            } : (UU => {
              const jU = (UU, jU) => (UU ? 1 : 0) - (jU ? 1 : 0);
              return {
                x: jU(UU.isHeld("Right"), UU.isHeld("Left")),
                y: jU(UU.isHeld("Down"), UU.isHeld("Up"))
              }
            })(UU),
            KU = (0, AU.e)().moveDeadzone,
            TU = ((UU, jU) => {
              const eU = (0, JU.j)(UU, HU(jU));
              return Math.hypot(eU.x, eU.y)
            })(UU.leftStick, KU) > 0 || 0 !== pU.x || 0 !== pU.y;
          if (this.hidden) {
            const jU = UU.wasPressed(FU),
              eU = UU.wasPressed(OU);
            if (!TU && !LU(UU.rightStick) && !jU && !eU && !UU.wokeDevice) return void this.Au();
            if (this.hidden = !1, this.updateHit(!1), jU || eU) return jU && (this.press = {
              kind: "ignored"
            }, UU.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Au()
          }
          this.movePendingPageStart(TU);
          const wU = this.getPoint();
          this.state = RU(this.state, {
            stick: UU.leftStick,
            moveDeadzone: KU,
            dpad: pU,
            dtMs: UU.dtMs,
            cursorSpeedPercent: (0, AU.e)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const WU = this.state.x !== wU.x || this.state.y !== wU.y,
            aU = [FU, OU].some((jU => UU.wasPressed(jU) || UU.wasReleased(jU)));
          (WU || aU || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(WU), this.updateConfirm(UU, FU), this.updateSecondary(UU, OU), this.updateScroll(UU, jU), this.Au()
        }
        followPage(UU) {
          const jU = "home" === UU.layer.kind || "gamePage" === UU.layer.kind,
            eU = this.page;
          if (this.page = jU ? {
              key: (0, Tn.n)(UU.layer),
              root: UU.root
            } : null, !this.page || !eU || eU.root !== UU.root || eU.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(UU), "hybrid" === fn()) return Wn = null, An = null, an.lock(), !0;
          const {
            key: nU
          } = this.page;
          return this.pendingPageStart = {
            root: UU.root,
            key: nU,
            returning: dn.notePageEnteredByCursor(nU),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(UU) {
          const jU = this.pendingPageStart;
          if (!jU) return;
          if (UU || jU.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const eU = jU.returning ? dn.recallStop(jU.root, jU.key) : null;
          if (!eU && jU.returning && performance.now() - jU.enteredAtMs < 1e3) return;
          const nU = null !== eU && void 0 !== eU ? eU : dn.pickInitial(jU.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: jU.enteredAtMs
          });
          nU && (this.pendingPageStart = null, this.jumpTo((0, mU.y)(nU)))
        }
        setLayer(UU) {
          this.layerRoot = UU.root, this.layerOrder = UU.order
        }
        followLayer(UU) {
          var jU;
          if (UU.root === this.layerRoot) return;
          null !== (jU = this.layerRoot) && void 0 !== jU && jU.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const eU = this.layerPoints.get(UU.root),
            nU = eU && UU.order <= this.layerOrder ? eU : dn.getLayerStartPoint(UU.root);
          this.setLayer(UU), this.jumpTo(nU)
        }
        getHandoff(UU) {
          var jU;
          return {
            point: this.getPoint(),
            element: null !== (jU = this.interactive) && void 0 !== jU ? jU : this.findDraggedSliderNearby(),
            direction: UU
          }
        }
        findDraggedSliderNearby() {
          const UU = this.draggedSlider;
          if (null === UU || void 0 === UU || !UU.isConnected) return null;
          const jU = UU.getBoundingClientRect(),
            {
              y: eU
            } = this.getPoint();
          return eU >= jU.top - 40 && eU <= jU.bottom + 40 ? UU : null
        }
        handBackToFocus(UU) {
          if (!cn()) return !1;
          const jU = JU.E.find((jU => UU.wasPressed(jU)));
          return !!jU && (eU = this.getHandoff(jU), Wn = qn(eU), An = null, an.lock(), uU.b.handOffHeldInput(), !0);
          var eU
        }
        getAssistContext() {
          const UU = this.interactive;
          if (null === UU || void 0 === UU || !UU.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const jU = UU.getBoundingClientRect();
          if (jU.width > .4 * window.innerWidth || jU.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const eU = (0, AU.e)().cursorMagnetism && !(0, sO.g)(UU) && !UU.closest("[data-pad-slider]"),
            nU = this.magnet && this.magnet !== UU && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : jU;
          return {
            overInteractive: !0,
            magnetTarget: eU ? {
              x: nU.left + nU.width / 2,
              y: nU.top + nU.height / 2
            } : null
          }
        }
        updateHit(UU) {
          this.lastHitTestMs = performance.now();
          const jU = this.getPoint(),
            eU = document.elementFromPoint(jU.x, jU.y),
            nU = eU && !(0, zU.m)(eU) && (UU => {
              var jU;
              const eU = (0, Tn.e)();
              return !(eU && !eU.root.contains(UU) && !UU.closest(".tooltip-container")) || !(null !== (jU = document.getElementById("root")) && void 0 !== jU && jU.contains(UU))
            })(eU) ? eU : null;
          if (nU !== this.hit) return (0, mU.r)(this.hit, nU, jU), this.hit = nU, void this.setInteractive(nU ? (UU => {
            const jU = UU.closest(bO);
            if (jU) {
              var eU, nU;
              const UU = null !== (eU = null === (nU = jU.parentElement) || void 0 === nU ? void 0 : nU.closest("[data-pad-focusable]")) && void 0 !== eU ? eU : jU;
              return (0, PU.t)(UU) ? {
                element: null,
                magnet: null
              } : {
                element: UU,
                magnet: jU
              }
            }
            const FU = xO(UU);
            return {
              element: FU,
              magnet: FU
            }
          })(nU) : {
            element: null,
            magnet: null
          });
          UU && nU && (0, mU.r)(nU, nU, jU)
        }
        setInteractive(UU) {
          let {
            element: jU,
            magnet: eU
          } = UU;
          this.interactive = jU, this.magnet = eU
        }
        clearHover() {
          this.hit && (0, mU.r)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const UU = this.hit;
          if (!UU || (0, mU.B)(UU)) return {
            kind: "ignored"
          };
          const jU = (0, En.d)(UU),
            eU = UU.closest("[data-pad-slider]");
          return jU && eU ? {
            kind: "slider",
            slider: eU,
            adjuster: jU
          } : ((0, mU.t)(UU, this.getPoint()), {
            kind: "pointer",
            target: UU
          })
        }
        applySliderFraction(UU) {
          var jU;
          const eU = UU.slider.getBoundingClientRect(),
            nU = eU.height > eU.width,
            FU = null === (jU = UU.slider.querySelector("[data-pad-slider-handle]")) || void 0 === jU ? void 0 : jU.getBoundingClientRect(),
            OU = FU ? nU ? FU.height : FU.width : 0,
            pU = (nU ? eU.height : eU.width) - OU;
          if (pU <= 0) return;
          const KU = nU ? eU.bottom - OU / 2 - this.state.y : this.state.x - eU.left - OU / 2;
          UU.adjuster.setFraction(Math.max(0, Math.min(1, KU / pU)))
        }
        updateConfirm(UU, jU) {
          UU.wasPressed(jU) && (this.press = UU.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const eU = this.press;
          if (!eU) return;
          if (UU.isHeld(jU)) return "slider" === eU.kind && this.applySliderFraction(eU), void this.updateRepeat();
          this.press = null;
          const nU = this.repeated;
          if (this.endRepeat(), !UU.wasReleased(jU)) return void this.endPressWithoutClick(eU);
          const FU = this.getPoint(),
            OU = this.hit;
          if ("slider" === eU.kind && eU.adjuster.endDrag(), "pointer" === eU.kind) {
            const UU = null !== OU && void 0 !== OU ? OU : eU.target.isConnected ? eU.target : null;
            UU && (0, mU.u)(UU, FU);
            const jU = OU && eU.target.isConnected && !nU ? ((UU, jU) => {
              for (let eU = UU; eU; eU = eU.parentElement)
                if (eU.contains(jU)) return eU;
              return null
            })(eU.target, OU) : null;
            jU && (dn.noteCursorActivation(jU), (0, zU.d)(jU, new MouseEvent("click", (0, mU.I)(FU, 0, 0))), (0, mU.l)(jU), (0, mU.G)(jU) && (0, mU.D)(jU))
          }
        }
        beginRepeat() {
          var UU, jU, eU;
          const nU = null !== (UU = null === (jU = this.hit) || void 0 === jU ? void 0 : jU.closest("[data-pad-repeat]")) && void 0 !== UU ? UU : null;
          this.repeatStop = nU, this.repeatKey = null !== (eU = null === nU || void 0 === nU ? void 0 : nU.getAttribute("data-pad-repeat")) && void 0 !== eU ? eU : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const UU = this.repeatStop;
          if (!UU) return;
          const jU = this.hit;
          UU.isConnected && !(0, PU.t)(UU) && UU.getAttribute("data-pad-repeat") === this.repeatKey && jU && UU.contains(jU) ? UU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, dn.noteCursorActivation(UU), (0, zU.d)(UU, new MouseEvent("click", (0, mU.I)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(UU) {
          "slider" === UU.kind && UU.adjuster.endDrag(), "pointer" === UU.kind && UU.target.isConnected && (0, mU.u)(UU.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(UU, jU) {
          UU.wasPressed(jU) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !UU.isHeld(jU) && (this.secondaryArmed = !1, UU.wasReleased(jU) && this.hit && (0, mU.q)(this.hit, this.getPoint(), 2))
        }
        updateScroll(UU, jU) {
          const eU = SU(UU.rightStick, UU.dtMs);
          if (0 === eU.x && 0 === eU.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + eU.x,
            y: this.scrollRemainder.y + eU.y
          };
          const nU = Math.trunc(this.scrollRemainder.x),
            FU = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - nU,
            y: this.scrollRemainder.y - FU
          };
          const OU = this.hit;
          if (!OU) return;
          let pU = !1;
          if (0 !== FU) {
            const UU = vO(OU, "y", FU > 0 ? 1 : -1, jU);
            UU && (UU.scrollBy({
              top: FU,
              behavior: "instant"
            }), pU = !0)
          }
          if (0 !== nU) {
            const UU = vO(OU, "x", nU > 0 ? 1 : -1, jU);
            UU && (UU.scrollBy({
              left: nU,
              behavior: "instant"
            }), pU = !0)
          }
          pU && (this.lastHitTestMs = -1 / 0)
        }
        Au() {
          sU.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      dO = () => {
        const UU = (0, GU.useMemo)((() => new QU), []),
          jU = (0, lU.x)();
        return (0, GU.useEffect)((() => {
          if (!jU) return;
          let eU = 0,
            nU = {
              of: null,
              atMs: 0,
              list: []
            };
          const FU = document.getElementsByClassName(Nn),
            OU = UU => {
              for (const jU of [...FU]) jU !== UU && jU.classList.remove(Nn)
            },
            pU = () => {
              var jU;
              eU = requestAnimationFrame(pU);
              const FU = (() => {
                const UU = dn.getFocused();
                if (dn.isActive() && null !== UU && void 0 !== UU && UU.isConnected) return UU;
                const jU = PO.getHighlighted();
                return null !== jU && void 0 !== jU && jU.isConnected ? jU : null
              })();
              OU(FU), FU && !FU.classList.contains(Nn) && FU.classList.add(Nn);
              const KU = null !== (jU = null === FU || void 0 === FU ? void 0 : FU.closest("[data-pad-reticle-box]")) && void 0 !== jU ? jU : FU;
              UU.show(KU ? ((UU, jU) => {
                let eU = UU.left,
                  nU = UU.top,
                  FU = UU.right,
                  OU = UU.bottom;
                for (const pU of jU) {
                  if (!pU) continue;
                  const UU = YU(pU);
                  eU = Math.max(eU, UU.left), nU = Math.max(nU, UU.top), FU = Math.min(FU, UU.right), OU = Math.min(OU, UU.bottom)
                }
                return FU <= eU || OU <= nU ? null : {
                  left: eU,
                  top: nU,
                  width: FU - eU,
                  height: OU - nU
                }
              })(KU.getBoundingClientRect(), (UU => {
                const jU = performance.now();
                return (nU.of !== UU || jU - nU.atMs > 500) && (nU = {
                  of: UU,
                  atMs: jU,
                  list: [XU(UU, "y"), XU(UU, "x")]
                }), nU.list
              })(KU)) : null)
            };
          return eU = requestAnimationFrame(pU), () => {
            cancelAnimationFrame(eU), OU(null), UU.hide()
          }
        }), [jU, UU]), (0, yU.jsx)(CU, {
          placer: UU,
          className: "PadFocusRing"
        })
      },
      Up = (UU, jU) => {
        UU.style.transform = `translate3d(${jU.x}px, ${jU.y}px, 0)`, UU.classList.toggle("Visible", jU.visible), UU.classList.toggle("Pressed", jU.pressed)
      },
      jp = () => {
        const UU = (0, GU.useRef)(null);
        return (0, GU.useEffect)((() => {
          const jU = sU.subscribe((jU => {
            UU.current && Up(UU.current, jU)
          }));
          return UU.current && Up(UU.current, sU.get()), jU
        }), []), (0, yU.jsx)("div", {
          ref: UU,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, yU.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      ep = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      np = "PadOverThirdParty",
      Fp = new Set(ep.map((UU => UU.id))),
      Op = () => {
        const UU = ep.map((UU => {
            let {
              id: jU,
              find: eU,
              startSelectors: nU
            } = UU;
            return (0, Tn.m)({
              id: jU,
              kind: "popup",
              getRoot: () => {
                const UU = eU(),
                  jU = UU ? ((UU, jU) => {
                    var eU;
                    for (const nU of jU) {
                      const jU = UU.querySelector(nU);
                      if (jU) return jU
                    }
                    return null !== (eU = [...UU.querySelectorAll("button")].find((UU => !UU.matches(".fc-cta-consent")))) && void 0 !== eU ? eU : null
                  })(UU, nU) : null;
                if (UU && jU && !jU.hasAttribute("data-pad-default-focus")) {
                  for (const jU of UU.querySelectorAll("[data-pad-default-focus]")) jU.removeAttribute("data-pad-default-focus");
                  for (const jU of UU.querySelectorAll("[data-pad-hint-bar-avoid]")) jU.removeAttribute("data-pad-hint-bar-avoid");
                  jU.setAttribute("data-pad-default-focus", ""), ((UU, jU) => {
                    let eU = UU;
                    for (let nU = UU.parentElement; nU && jU.contains(nU) && !(nU.getBoundingClientRect().height >= window.innerHeight / 2); nU = nU.parentElement) eU = nU;
                    return eU
                  })(jU, UU).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return UU
              },
              close: null,
              memoryKey: null
            })
          })),
          jU = document.documentElement,
          eU = pU.f.onFrame((() => {
            const UU = (0, lU.i)() ? (0, Tn.e)() : null,
              eU = !!UU && (nU = UU.layer, Fp.has(nU.id));
            var nU;
            jU.classList.contains(np) !== eU && jU.classList.toggle(np, eU)
          }));
        return () => {
          for (const jU of UU) jU();
          eU(), jU.classList.remove(np)
        }
      },
      pp = "PadLargePointer",
      Kp = () => {
        (0, GU.useEffect)((() => {
          const UU = (0, zU.j)(document.body),
            jU = dn.install(),
            eU = PO.install(),
            nU = Op();
          return () => {
            UU(), jU(), eU(), nU()
          }
        }), []);
        const {
          largePointer: UU
        } = (0, AU.p)(), jU = (0, IO.v)() && UU;
        return (0, GU.useEffect)((() => {
          if (jU) return document.documentElement.classList.add(pp), () => {
            document.documentElement.classList.remove(pp)
          }
        }), [jU]), (0, KU.createPortal)((0, yU.jsxs)(yU.Fragment, {
          children: [(0, yU.jsx)(kO, {}), (0, yU.jsx)(dO, {}), (0, yU.jsx)(jp, {})]
        }), document.body)
      };
    var Tp = eU(12962),
      wp = eU(12992),
      qp = eU(12970);
    eU(13034);
    const Ap = (UU, jU) => {
        const [eU, nU] = (0, GU.useState)(!1), [FU, OU] = (0, GU.useState)(null), pU = (0, GU.useRef)(null), KU = (0, GU.useCallback)((UU => {
          pU.current = UU, OU(UU)
        }), []), TU = (0, GU.useCallback)((() => {
          nU(!1), KU(null)
        }), [KU]), qU = (0, GU.useCallback)((() => {
          nU(!0)
        }), []), uU = (0, GU.useCallback)(((UU, jU) => {
          KU((0, qp.H)(UU, jU, pU.current))
        }), [KU]);
        return (0, GU.useLayoutEffect)((() => (jU(eU), (0, GO.s)(UU, eU), wU.m.Au(GO.l), () => {
          jU(!1), (0, GO.s)(UU, !1), wU.m.Au(GO.l)
        })), [eU, UU, jU]), (0, aF.f)("appManagerUpdated|activeInputDevice", (UU => {
          "gamepad" !== UU && TU()
        })), (0, aF.f)("appManagerUpdated|gameState", (UU => {
          "inGame" !== UU && TU()
        })), (0, aF.f)("appManagerUpdated|menuStack", (() => {
          (0, Te.s)() && TU()
        })), {
          open: eU,
          picked: FU,
          pickedRef: pU,
          show: qU,
          aim: uU,
          close: TU
        }
      },
      lp = UU => {
        let {
          className: jU,
          slotCount: eU,
          picked: nU,
          slotLabel: FU,
          renderSlot: OU,
          centre: pU,
          maskedSlot: KU
        } = UU;
        const TU = Array.from({
          length: eU
        }, ((UU, jU) => jU));
        return (0, yU.jsx)("div", {
          className: VU()("EmoteWheelOverlay PadRadialWheel", jU),
          children: (0, yU.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * qp.q + "rem",
              height: 2 * qp.q + "rem"
            },
            children: [(0, yU.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${qp.k} ${qp.k}`,
              children: [TU.map((UU => (0, yU.jsx)("path", {
                d: (0, qp.u)(UU, eU, qp.e, qp.g, qp.i),
                className: VU()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: UU === nU
                }),
                "aria-label": FU(UU),
                "data-replay-mask-text": (null === KU || void 0 === KU ? void 0 : KU(UU)) || void 0
              }, UU))), (0, yU.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: qp.e,
                cy: qp.e,
                r: qp.i
              }), (0, yU.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: qp.e,
                cy: qp.e,
                r: qp.g
              }), null !== nU && (0, yU.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, qp.u)(nU, eU, qp.e, qp.g, qp.i)
              })]
            }), TU.map((UU => {
              const jU = (0, qp.B)(UU, eU);
              return (0, yU.jsx)("div", {
                className: VU()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: UU === nU
                }),
                style: {
                  left: `calc(50% + ${qp.c*Math.cos(jU)}rem)`,
                  top: `calc(50% + ${qp.c*Math.sin(jU)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === KU || void 0 === KU ? void 0 : KU(UU)) || void 0,
                children: OU(UU)
              }, UU)
            })), (0, yU.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: pU
            })]
          })
        })
      },
      Jp = wO.g.length,
      Wp = () => {
        const {
          t: UU
        } = (0, FU.P)(), jU = Ap("chat", Ie.u), eU = (0, LO.m)(), nU = (0, LO.k)(), OU = UU => void 0 !== nU[wO.g[UU]];
        return (0, aF.f)(Ie.q, (() => {
          jU.open || (0, Tp.g)() || (0, wp.l)() || "inGame" !== TU.e.get("gameState") || (0, Te.s)() || !(0, re.c)() || jU.show()
        })), (0, aF.f)(Ie.h, (UU => {
          jU.open && jU.aim(UU, Jp)
        })), (0, aF.f)(Ie.o, (() => {
          var UU;
          if (!jU.open) return;
          const nU = jU.pickedRef.current;
          null !== nU ? wO.j.claim(performance.now()) && (jU.close(), null === (UU = (0, re.c)()) || void 0 === UU || UU.sendLine(eU[nU])) : jU.close()
        })), (0, aF.f)(Ie.k, jU.close), jU.open ? (0, yU.jsx)(lp, {
          className: "QuickChatWheel",
          slotCount: Jp,
          picked: jU.picked,
          slotLabel: UU => eU[UU],
          renderSlot: UU => eU[UU],
          maskedSlot: OU,
          centre: null === jU.picked ? UU("controller:quickChatPick") : (0, yU.jsx)("span", {
            "data-replay-mask-text": OU(jU.picked) || void 0,
            children: eU[jU.picked]
          })
        }) : null
      },
      ap = () => {
        const {
          t: UU
        } = (0, FU.P)(), jU = Ap("actionButton", wp.m), [eU, nU] = (0, GU.useState)([]);
        if ((0, aF.f)(wp.f, (UU => {
            jU.open || (0, Tp.g)() || (0, Ie.d)() || "inGame" !== TU.e.get("gameState") || (0, Te.s)() || (nU(UU), jU.show())
          })), (0, aF.f)(wp.c, (UU => {
            jU.open && jU.aim(UU, eU.length)
          })), (0, aF.f)(wp.e, (() => {
            if (!jU.open) return;
            const UU = jU.pickedRef.current;
            jU.close(), null !== UU && wU.m.Au(wp.j, eU[UU])
          })), (0, aF.f)(wp.d, jU.close), !jU.open) return null;
        const OU = null !== jU.picked ? eU[jU.picked] : null;
        return (0, yU.jsx)(lp, {
          className: "ActionWheel",
          slotCount: eU.length,
          picked: jU.picked,
          slotLabel: jU => {
            const nU = eU[jU];
            return "reload" === nU.kind ? UU("controller:gameplayReload") : "customButton" === nU.kind ? nU.description || nU.icon : "touchButton" === nU.kind && "string" === typeof nU.label ? nU.label : ""
          },
          renderSlot: UU => (0, yU.jsx)(SF, {
            action: eU[UU]
          }),
          centre: OU ? (0, yU.jsx)(SF, {
            action: OU
          }) : UU("controller:actionWheelPick")
        })
      };
    var zp = eU(113);
    const fp = () => ((0, GU.useEffect)((() => {
        var UU, jU;
        const eU = (0, zU.j)(document.getElementById("root")),
          nU = (0, lU.g)(),
          FU = (() => {
            const UU = [wU.m.subscribe(eF.d, (() => {
                pF("blockBreak")
              })), wU.m.subscribe("damagedByOtherPlayer", (0, jF.h)((() => {
                pF("damage")
              }))), wU.m.subscribe("yourAttackHit", (0, jF.h)((UU => {
                let {
                  hitSelf: jU
                } = UU;
                jU || pF("hit")
              })))],
              jU = pU.f.onActivePadChanged((UU => {
                UU && pF("connect")
              }));
            return () => {
              for (const jU of UU) wU.m.unsubscribe(jU);
              jU()
            }
          })(),
          OU = (() => {
            const UU = new AF({
              getVisitId: uF.getVisitSessionId,
              peekVisitId: uF.peekVisitSessionId,
              readReportedVisitId: () => {
                const UU = qF.h.getItem(lF);
                return "string" === typeof UU ? UU : null
              },
              writeReportedVisitId: UU => {
                qF.h.setItem(lF, UU)
              },
              isPadActive: lU.i,
              getPadFamily: () => {
                var UU, jU;
                return null !== (UU = null === (jU = pU.f.getActivePad()) || void 0 === jU ? void 0 : jU.family) && void 0 !== UU ? UU : null
              },
              canReport: TF.isBloxdGa4Ready,
              getInputType: wF.d,
              Hu: TF.logControllerUsedToGtag
            });
            let jU = 0,
              eU = null;
            const nU = FU => {
                null === eU && ("notReady" !== UU.check(FU) || null !== eU || jU >= 20 || (jU++, eU = setTimeout((() => {
                  eU = null, nU(!1)
                }), 3e3)))
              },
              FU = wU.m.subscribe("appManagerUpdated|activeInputDevice", (() => {
                nU(!0)
              })),
              OU = (0, uF.onVisitStarted)((() => {
                jU = 0, nU(!0)
              }));
            return () => {
              wU.m.unsubscribe(FU), OU(), null !== eU && clearTimeout(eU)
            }
          })(),
          KU = pU.f.onFrame(((UU, jU, eU) => {
            const nU = (0, lU.o)(UU, eU);
            uU.b.dispatch(UU, jU, nU)
          }));
        let qU = null !== (UU = null === (jU = pU.f.getActivePad()) || void 0 === jU ? void 0 : jU.family) && void 0 !== UU ? UU : null;
        const JU = pU.f.onActivePadChanged((UU => {
            var jU, eU;
            (uU.b.reset(), (0, lU.s)(), wU.m.Au(pU.c, UU), (null !== (jU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== jU ? jU : null) !== qU) && (qU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== eU ? eU : null, wU.m.Au(AU.c, (0, AU.e)()));
            !UU && (0, lU.i)() && (0, lU.t)(TU.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          WU = () => {
            "visible" !== document.visibilityState && uU.b.clear()
          },
          aU = () => {
            uU.b.clear()
          };
        document.addEventListener("visibilitychange", WU), window.addEventListener("blur", aU), pU.f.start(), (0, KF.h)();
        const fU = null;
        return () => {
          eU(), nU(), FU(), OU(), KU(), JU(), document.removeEventListener("visibilitychange", WU), window.removeEventListener("blur", aU), pU.f.stop(), null === fU || void 0 === fU || fU()
        }
      }), []), (0, yU.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, yU.jsx)(ZF, {}), (0, yU.jsx)(iF, {}), (0, yU.jsx)(gF, {}), (0, yU.jsx)(rO, {}), (0, yU.jsx)(Kp, {}), (0, yU.jsx)(Wp, {}), (0, yU.jsx)(ap, {})]
      })),
      tp = () => zp.featureFlags.useControllerSupport ? (0, yU.jsx)(fp, {}) : null;
    var Hp = eU(12304),
      Dp = eU(13037);
    const Rp = new Set(KF.g),
      Lp = UU => `${Dp.l}${(0,AU.i)()}/${UU}`,
      Sp = UU => {
        if (!(0, Dp.h)(UU)) return null;
        const [jU, eU] = UU.slice(Dp.l.length).split("/");
        return (0, Hp.c)(jU) && Rp.has(eU) ? (0, KF.f)(jU, eU) : null
      };
    var cp = eU(13045);
    const Np = () => {
        const {
          t: UU
        } = (0, FU.P)(), jU = (0, lU.x)(), {
          gameState: eU,
          isUiHidden: nU
        } = (0, TU.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: OU,
          sneakMode: pU
        } = (0, AU.p)(), [KU, wU] = (0, GU.useState)(cp.c);
        return (0, aF.f)(BF.x, wU), jU && !nU && "inGame" === eU && KU ? (0, yU.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!OU && (0, yU.jsx)(RF, {
            glyph: (0, qU.g)("toggle" === pU ? "sneak" : "sneakToggle")
          }), (0, yU.jsx)("span", {
            children: UU("controller:gameplaySneaking")
          })]
        }) : null
      },
      Xp = 12,
      op = UU => {
        let {
          trigger: jU,
          className: eU,
          children: nU
        } = UU;
        const FU = (0, GU.useRef)(null);
        return (0, GU.useEffect)((() => {
          let UU = 0;
          const eU = XU(jU, "y"),
            nU = () => {
              UU = requestAnimationFrame(nU);
              const OU = FU.current;
              if (!OU || null === jU || void 0 === jU || !jU.isConnected) return;
              const {
                left: pU,
                top: KU
              } = function(UU, jU, eU) {
                let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const OU = UU.left + UU.width / 2,
                  pU = Math.max(Xp, eU.width - Xp - jU.width),
                  KU = Math.min(Math.max(OU - jU.width / 2, Xp), pU),
                  TU = eU.height - nU;
                let wU = 0,
                  qU = TU;
                if (FU) {
                  const UU = Math.max(0, FU.top),
                    nU = Math.min(TU, FU.bottom);
                  nU - UU >= Math.max(eU.height / 2, jU.height + 24) && (wU = UU, qU = nU)
                }
                const uU = UU.top + UU.height / 2 < (wU + qU) / 2 ? qU - Xp - jU.height : wU + Xp;
                return {
                  left: KU,
                  top: Math.max(Xp, uU)
                }
              }(jU.getBoundingClientRect(), {
                width: OU.offsetWidth,
                height: OU.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(iO)) || 0, null !== eU && void 0 !== eU && eU.isConnected ? eU.getBoundingClientRect() : null);
              OU.style.transform = `translate3d(${Math.round(pU)}px, ${Math.round(KU)}px, 0)`, OU.style.visibility = "visible"
            };
          return nU(), () => {
            cancelAnimationFrame(UU)
          }
        }), [jU]), (0, yU.jsx)("div", {
          ref: FU,
          className: eU,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: nU
        })
      };
    var Ep = eU(1899),
      Bp = eU(13049),
      Zp = eU(1979),
      rp = eU(4388),
      Yp = eU(13052),
      Ip = eU(13061);
    const Gp = {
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
      hp = () => {
        const {
          t: UU
        } = (0, FU.P)(), jU = (0, lU.x)(), eU = (0, Bp.d)(), nU = (0, hF.h)("_tasks"), OU = (0, hF.h)("_availableLeaderboards");
        if (!jU) return null;
        const pU = (UU => {
          let {
            hasShop: jU,
            hasTasksOrLeaderboards: eU,
            canInvite: nU
          } = UU;
          const FU = [];
          return jU && FU.push("shop"), eU && FU.push("tasks"), nU && FU.push("invite"), FU.push("leave"), FU
        })({
          hasShop: eU,
          hasTasksOrLeaderboards: !(!nU && !OU),
          canInvite: (0, rp.e)()
        });
        return (0, yU.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: pU.map((jU => {
            const {
              icon: eU,
              labelKey: nU
            } = Gp[jU], FU = "leave" === jU ? Zp.T : Zp.f;
            return (0, yU.jsx)(FU, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (UU => {
                  switch (UU) {
                    case "shop":
                      return wU.m.Au(Ip.l), void we.d.openPage(Ke.q.SHOP);
                    case "tasks":
                      return void we.d.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, rp.h)();
                    case "leave":
                      (0, Yp.c)()
                  }
                })(jU)
              },
              children: (0, yU.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, yU.jsx)(Ep.c, {
                  name: eU
                }), (0, yU.jsx)("span", {
                  children: UU(nU)
                })]
              })
            }, jU)
          }))
        })
      };
    var Vp = eU(2656);
    const yp = JU.A,
      ip = ["forward", "backward", "left", "right", "sprint"],
      gp = UU => UU.ctrlKey || UU.altKey || "Alt" === UU.key || "ArrowUp" === UU.key || "ArrowDown" === UU.key || "Tab" === UU.code || "/" === UU.key || "Slash" === UU.code;
    class Qp {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(JU._).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(UU) {
        this.armed = UU
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || jU ? !UU.repeat && this.swallowedKeys.delete(UU.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(UU.code),
          continues: !1
        } : "Escape" === UU.key || UU.repeat && !this.swallowedKeys.has(UU.code) ? {
          swallow: !1,
          continues: !1
        } : eU ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(UU.code), {
          swallow: !0,
          continues: (0, lU.h)(UU)
        })
      }
      onKeyUp(UU) {
        return this.swallowedKeys.delete(UU.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const FU = (0, JU.p)(UU.values, this.previousHeld),
          OU = null === eU ? -1 : (0, JU.l)(eU),
          pU = OU >= 0 && FU[OU] && !this.previousHeld[OU],
          KU = FU.some(((UU, jU) => UU && !this.previousHeld[jU] && jU !== OU)),
          TU = Math.hypot(UU.leftStick.x, UU.leftStick.y) >= yp,
          wU = Math.hypot(UU.rightStick.x, UU.rightStick.y) >= yp,
          qU = TU && !this.leftStickWasPressed || wU && !this.rightStickWasPressed;
        this.previousHeld = FU, this.leftStickWasPressed = TU, this.rightStickWasPressed = wU;
        let uU = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, uU = !0);
        const AU = !jU && pU && !nU,
          lU = !AU && this.armed && !jU && (KU || qU);
        return (AU || lU) && (this.consumeNextFrame = !0, this.consumeAfterContinue = lU, uU = !0), {
          continues: lU,
          back: AU,
          consumeHeld: uU
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Cp = new Set([...Vp.l, ...Vp.D]),
      mp = UU => ((UU, jU, eU) => {
        const nU = Object.keys(jU).filter((nU => !eU.has(nU) && jU[nU].includes(UU)));
        return nU.length > 0 && nU.every((UU => ip.includes(UU)))
      })(UU, Vp.x, Cp),
      kp = (UU, jU, eU) => {
        const nU = new Qp,
          FU = UU => {
            if (!UU.isTrusted) return;
            const {
              swallow: eU,
              continues: FU
            } = nU.onKeyDown(UU, !(0, lU.C)(UU) || (0, UF.j)() || (0, Te.s)(), mp(UU.code));
            eU && (UU.stopImmediatePropagation(), gp(UU) && UU.preventDefault()), FU && ((0, lU.t)("keyboardMouse"), jU())
          },
          OU = UU => {
            UU.isTrusted && nU.onKeyUp(UU) && (UU.stopImmediatePropagation(), gp(UU) && UU.preventDefault())
          },
          KU = () => {
            nU.forgetKeys()
          };
        window.addEventListener("keydown", FU, !0), window.addEventListener("keyup", OU, !0), window.addEventListener("blur", KU);
        const TU = pU.f.onFrame((UU => {
            const FU = uU.b.getActiveConsumerName(),
              OU = eU(),
              pU = OU ? (0, qU.g)("menuBack") : null,
              KU = null !== FU && "gameplay" !== FU,
              {
                continues: TU,
                back: wU,
                consumeHeld: JU
              } = nU.onPadFrame(UU, KU, pU, (0, lU.l)(UU));
            if (JU) {
              const UU = (0, AU.e)().swapSticks ? "right" : "left";
              uU.b.consumeAllHeld(nU.consumeLeavesMoveStick() ? UU : null)
            }
            wU ? null === OU || void 0 === OU || OU() : TU && jU()
          })),
          wU = (0, UF.n)(`pressToContinue:${UU}`, (() => nU.blocksGameplay()));
        return {
          setArmed: UU => {
            nU.setArmed(UU)
          },
          dispose: () => {
            window.removeEventListener("keydown", FU, !0), window.removeEventListener("keyup", OU, !0), window.removeEventListener("blur", KU), TU(), wU()
          }
        }
      };
    var sp = eU(10450),
      bp = eU(6575),
      Mp = eU(5339),
      xp = eU(12308);
    const vp = UU => {
        let {
          text: jU
        } = UU;
        return (0, yU.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: jU
        })
      },
      Pp = UU => {
        let {
          label: jU,
          hint: eU,
          options: nU,
          value: OU,
          onChange: pU
        } = UU;
        const {
          t: KU
        } = (0, FU.P)();
        return (0, yU.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, yU.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, yU.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, yU.jsx)("div", {
                className: "SliderText",
                children: jU
              }), eU && (0, yU.jsx)("div", {
                className: "ControllerSettingsHint",
                children: eU
              })]
            }), (0, yU.jsx)(Mp.e, {
              options: nU.map((UU => ({
                label: "label" in UU ? UU.label : KU(UU.labelKey),
                value: UU.value
              }))),
              value: OU,
              onChange: UU => {
                pU(UU.value)
              }
            })]
          })
        })
      },
      dp = UU => {
        let {
          settingKey: jU,
          label: eU,
          range: nU,
          format: FU
        } = UU;
        const OU = (0, AU.p)();
        return (0, yU.jsx)(sp.i, {
          name: eU,
          min: nU.min,
          max: nU.max,
          step: nU.step,
          padStep: nU.step,
          initValue: OU[jU],
          format: FU,
          onChange: UU => {
            (0, AU.l)({
              [jU]: (0, xp.v)(UU, nU)
            })
          }
        })
      };
    var UK = eU(13064),
      jK = eU(13069);
    const eK = UU => UU instanceof DOMException && ("SecurityError" === UU.name || "NotAllowedError" === UU.name),
      nK = UU => {
        const [jU] = [...UU.controllers].sort(((UU, jU) => jK.q[UU] - jK.q[jU]));
        return jK.o[jU]
      },
      FK = UU => {
        (0, UK.e)().allowPhoneMotion().catch((jU => {
          UU && eK(jU) ? UU() : console.warn("Could not enable the motion sensor", jU)
        }))
      },
      OK = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      pK = UU => {
        let {
          status: jU
        } = UU;
        const {
          t: eU
        } = (0, FU.P)(), [nU, OU] = (0, GU.useState)(null), pU = `${jU.controllers.join(",")}|${jU.phoneMotion}`;
        (0, GU.useEffect)((() => {
          OU(null)
        }), [pU]);
        const KU = () => {
          (0, UK.e)().connectController().then((UU => {
            OU(UU > 0 ? "openFailed" : null)
          })).catch((UU => {
            eK(UU) ? OU("needsClick") : console.warn("Could not connect motion controller", UU)
          }))
        };
        if (jU.hidSupported) {
          let UU = eU("controller:settingsGyroConnectHint");
          return "needsClick" === nU ? UU = eU("controller:settingsGyroConnectNeedsClick") : "openFailed" === nU ? UU = eU("controller:settingsGyroOpenFailed") : jU.controllers.length > 0 && (UU = eU("controller:settingsGyroConnected", {
            name: nK(jU)
          })), (0, yU.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, yU.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, yU.jsx)("div", {
                className: "ControllerSettingsHint",
                children: UU
              }), (0, yU.jsx)(Zp.f, {
                onClick: KU,
                children: eU("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === jU.phoneMotion) return (0, yU.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, yU.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === nU && (0, yU.jsx)("div", {
              className: "ControllerSettingsHint",
              children: eU("controller:settingsGyroAllowNeedsTap")
            }), (0, yU.jsx)(Zp.f, {
              onClick: () => {
                FK((() => {
                  OU("needsTap")
                }))
              },
              children: eU("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const TU = OK[jU.phoneMotion];
        return TU ? (0, yU.jsx)("div", {
          className: "ControllerSettingsHint",
          children: eU(TU)
        }) : null
      },
      KK = () => {
        const {
          t: UU
        } = (0, FU.P)(), jU = (0, AU.p)(), eU = (0, UK.h)(), nU = (0, lU.A)(), OU = !eU.hidSupported && eU.phoneSupported && !eU.padConnected, pU = (eU.hidSupported || eU.phoneSupported) && !OU, KU = (0, qU.g)("pause");
        return (0, yU.jsxs)(yU.Fragment, {
          children: [(0, yU.jsx)(vp, {
            text: UU("controller:settingsGyro")
          }), OU && (0, yU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsGyroPhoneNeedsController")
          }), !pU && !OU && (0, yU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU(eU.hidBlocked || eU.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), pU && (0, yU.jsx)(sp.e, {
            label: UU(eU.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: jU.gyroAiming,
            onClick: UU => {
              var jU, eU;
              (0, AU.l)({
                gyroAiming: UU
              });
              const nU = null === (jU = null === (eU = navigator.userActivation) || void 0 === eU ? void 0 : eU.isActive) || void 0 === jU || jU;
              if (!UU || !nU) return;
              const FU = (0, UK.e)(),
                OU = FU.getStatus();
              OU.hidSupported ? FU.connectControllerIfNoneGranted().catch((UU => {
                console.warn("Motion controller picker unavailable", UU)
              })) : "needsPermission" === OU.phoneMotion && FK()
            },
            circleInfoText: UU(eU.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), pU && eU.hidSupported && (0, yU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsGyroSteamHint")
          }), pU && jU.gyroAiming && (0, yU.jsxs)(yU.Fragment, {
            children: [(0, yU.jsx)(pK, {
              status: eU
            }), (0, yU.jsx)(dp, {
              settingKey: "gyroSensitivity",
              label: UU("controller:settingsGyroSensitivity"),
              range: xp.Q,
              format: xp.J
            }), (0, yU.jsx)(Pp, {
              label: UU("controller:settingsGyroActivation"),
              hint: "aiming" === jU.gyroActivation && (0, yU.jsx)(bp.b, {
                text: UU("controller:settingsGyroAimingHint", {
                  button: bp.d
                }),
                glyph: (0, qU.g)("use")
              }),
              options: xp.O,
              value: jU.gyroActivation,
              onChange: UU => {
                (0, AU.l)({
                  gyroActivation: UU
                })
              }
            }), "button" === jU.gyroActivation && (0, yU.jsx)(Pp, {
              label: UU("controller:settingsGyroButton"),
              hint: UU("controller:settingsGyroButtonHint"),
              options: xp.o.filter((UU => UU !== KU || UU === jU.gyroButton)).map((UU => ({
                label: DF(nU, UU),
                value: UU
              }))),
              value: jU.gyroButton,
              onChange: UU => {
                (0, AU.l)({
                  gyroButton: UU
                })
              }
            })]
          })]
        })
      };
    var TK = eU(2246);
    const wK = () => {
      const {
        t: UU
      } = (0, FU.P)(), jU = (0, AU.p)(), eU = (0, lU.A)();
      return (0, yU.jsxs)(yU.Fragment, {
        children: [(0, yU.jsx)(vp, {
          text: UU("controller:settingsAccessibility")
        }), (0, yU.jsx)(sp.e, {
          label: UU("controller:settingsSwapConfirmBack"),
          checked: (0, qU.D)(jU.swapConfirmBack, eU),
          onClick: UU => {
            (0, AU.l)({
              swapConfirmBack: UU === (0, qU.D)(null, eU) ? null : UU
            }), TK.h.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: UU("controller:settingsSwapConfirmBackInfo")
        }), (0, yU.jsx)(Pp, {
          label: UU("controller:settingsButtonRepeat"),
          hint: UU("controller:settingsButtonRepeatHint"),
          options: xp.k,
          value: jU.buttonRepeat,
          onChange: UU => {
            (0, AU.l)({
              buttonRepeat: UU
            })
          }
        }), (0, yU.jsx)(Pp, {
          label: UU("controller:settingsTapHoldTime"),
          hint: UU("controller:settingsTapHoldTimeHint"),
          options: xp.vb,
          value: jU.tapHoldTime,
          onChange: UU => {
            (0, AU.l)({
              tapHoldTime: UU
            })
          }
        }), (0, yU.jsx)(Pp, {
          label: UU("controller:settingsEmoteButton"),
          hint: UU("wheel" === jU.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: xp.F,
          value: jU.emoteButton,
          onChange: UU => {
            (0, AU.l)({
              emoteButton: UU
            })
          }
        }), (0, yU.jsx)(Pp, {
          label: UU("controller:settingsAttackMode"),
          hint: UU("toggle" === jU.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: xp.h,
          value: jU.attackMode,
          onChange: UU => {
            (0, AU.l)({
              attackMode: UU
            })
          }
        }), (0, yU.jsx)(sp.e, {
          label: UU("controller:settingsLargePointer"),
          checked: jU.largePointer,
          onClick: UU => {
            (0, AU.l)({
              largePointer: UU
            })
          },
          circleInfoText: UU("controller:settingsLargePointerInfo")
        })]
      })
    };
    var qK = eU(13071);
    const uK = new class {
        constructor(UU) {
          this.router = UU, this.current = null
        }
        claim(UU, jU) {
          const eU = this.current;
          eU && (this.current = null, eU.release(), eU.onTakenOver());
          const nU = this.router.register({
              ...UU,
              name: "capture"
            }),
            FU = {
              release: nU,
              onTakenOver: jU
            };
          return this.current = FU, () => {
            this.current === FU && (this.current = null), nU()
          }
        }
      }(uU.b),
      AK = UU => {
        (0, GU.useEffect)((() => {
          if (!UU) return;
          const jU = UU();
          let eU = !1;
          const nU = () => {
              eU || (eU = !0, jU.onEnd())
            },
            FU = uK.claim({
              isActive: () => !eU,
              onFrame: UU => {
                jU.onFrame(UU, nU)
              }
            }, nU),
            OU = void 0 === jU.timeoutMs ? void 0 : window.setTimeout(nU, jU.timeoutMs),
            pU = UU => {
              "Escape" === UU.key && (UU.preventDefault(), UU.stopPropagation(), nU())
            };
          return window.addEventListener("keydown", pU, !0), () => {
            eU = !0, FU(), window.clearTimeout(OU), window.removeEventListener("keydown", pU, !0)
          }
        }), [UU])
      },
      lK = UU => {
        let {
          row: jU,
          capturing: eU,
          onCapture: nU,
          holdFillRef: OU,
          onRebind: pU,
          swapped: KU
        } = UU;
        const {
          t: TU
        } = (0, FU.P)();
        if ("fixed" === jU.kind) return (0, yU.jsx)(cO.c, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, yU.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, yU.jsx)("div", {
              className: "ControlName",
              children: TU(jU.labelKey)
            }), (0, yU.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, yU.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, yU.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, yU.jsx)(RF, {
                    glyph: "move" === jU.stick ? (0, qU.m)() : (0, qU.l)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: wU
        } = jU, uU = (0, qU.g)(wU), AU = (0, qU.h)(wU), lU = uU !== AU && (0, qU.b)(wU, AU);
        return (0, yU.jsxs)(cO.c, {
          level: 2,
          surface: "panel",
          className: VU()("ControlRow PadControlRow", {
            Capturing: eU
          }),
          children: [(0, yU.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, yU.jsx)("div", {
              className: "ControlName",
              children: TU(xp.d[wU])
            }), (0, yU.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!eU && (0, yU.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, yU.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    nU(wU)
                  },
                  children: (0, yU.jsx)(RF, {
                    glyph: uU
                  })
                }), lU && (0, yU.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: TU("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    pU(wU, AU)
                  },
                  children: (0, yU.jsx)(Ep.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), eU && (0, yU.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, yU.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, yU.jsx)("span", {
                    children: TU("controller:settingsCapturePrompt")
                  }), (0, yU.jsx)("div", {
                    ref: OU,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, yU.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    nU(null)
                  },
                  children: "\xd7"
                })]
              }), eU && (0, yU.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, yU.jsx)(bp.b, {
                  text: TU((0, qU.b)(wU, (0, qU.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: bp.d
                  }),
                  glyph: (0, qU.g)("menuBack")
                })
              })]
            })]
          }), KU.map((UU => (0, yU.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, yU.jsx)(bp.b, {
              text: TU("controller:settingsSwapNotice", {
                action: TU(xp.d[UU]),
                button: bp.d
              }),
              glyph: (0, qU.g)(UU)
            })
          }, UU))), eU && (0, yU.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${xp.s}ms`
            }
          })]
        })
      },
      JK = [],
      WK = UU => {
        let {
          layoutSetting: jU
        } = UU;
        const {
          t: eU
        } = (0, FU.P)(), nU = (0, AU.p)();
        (0, lU.A)();
        const OU = (0, GU.useRef)(null),
          [pU, KU] = (0, GU.useState)(null),
          TU = (0, GU.useCallback)(((UU, jU) => {
            const eU = (0, AU.e)().bindings;
            (0, qU.x)(UU, jU);
            const nU = (0, qU.p)(eU, UU);
            KU(nU.length > 0 ? {
              action: UU,
              swapped: nU
            } : null)
          }), []),
          [wU, WU] = ((UU, jU) => {
            const [eU, nU] = (0, GU.useState)(null), FU = (0, GU.useMemo)((() => eU ? () => {
              const FU = (0, qU.g)("menuBack"),
                OU = new xp.b(FU, (0, qU.g)("menuConfirm"), (UU => (0, qU.b)(eU, UU)));
              return {
                onFrame: (nU, pU) => {
                  var KU;
                  const TU = nU.frame.timestampMs,
                    wU = OU.update({
                      ...nU,
                      isDown: UU => (0, JU.N)(nU.frame.values, UU)
                    }, TU);
                  null === (KU = UU.current) || void 0 === KU || KU.style.setProperty("width", 100 * OU.getBindHoldProgress(TU) + "%"), wU && ("bind" === wU.kind ? (uU.b.consumeButton(wU.button), jU(eU, wU.button)) : uU.b.consumeButton(FU), pU())
                },
                onEnd: () => {
                  nU(null)
                },
                timeoutMs: xp.s
              }
            } : null), [eU, UU, jU]);
            return AK(FU), [eU, nU]
          })(OU, TU),
          aU = UU => {
            UU && KU(null), WU(UU)
          };
        (0, GU.useEffect)((() => {
          if (!pU) return;
          const UU = window.setTimeout((() => {
            KU(null)
          }), xp.rb);
          return () => {
            window.clearTimeout(UU)
          }
        }), [pU]);
        const zU = !nU.swapSticks && 0 === Object.keys(nU.bindings).length;
        return (0, yU.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, yU.jsx)("div", {
            className: "SliderText",
            children: eU("controller:settingsRemap")
          }), (0, yU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: eU("controller:settingsRemapHint")
          }), (0, yU.jsx)(Zp.T, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: zU,
            onClick: () => {
              aU(null), KU(null), (0, qU.z)()
            },
            children: eU("controller:settingsResetAll")
          }), jU, xp.kb.map(((UU, jU) => (0, yU.jsx)(qK.b, {
            title: eU(UU.titleKey),
            defaultOpen: 0 === jU,
            children: UU.rows.map((UU => (0, yU.jsx)(lK, {
              row: UU,
              capturing: "action" === UU.kind && UU.action === wU,
              onCapture: aU,
              holdFillRef: OU,
              onRebind: TU,
              swapped: "action" === UU.kind && (null === pU || void 0 === pU ? void 0 : pU.action) === UU.action ? pU.swapped : JK
            }, "action" === UU.kind ? UU.action : UU.labelKey)))
          }, UU.titleKey)))]
        })
      },
      aK = UU => {
        let {
          deadzone: jU,
          dotRef: eU,
          labelKey: nU
        } = UU;
        const {
          t: OU
        } = (0, FU.P)();
        return (0, yU.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, yU.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, yU.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * jU + "%",
                height: 100 * jU + "%"
              }
            }), (0, yU.jsx)("div", {
              ref: eU,
              className: "ControllerTesterDot"
            })]
          }), (0, yU.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: OU(nU)
          })]
        })
      },
      zK = (UU, jU, eU, nU) => {
        var FU;
        UU && (UU.style.left = 50 + 50 * Math.max(-1, Math.min(1, jU.x)) + "%", UU.style.top = 50 + 50 * Math.max(-1, Math.min(1, jU.y)) + "%", null === (FU = UU.parentElement) || void 0 === FU || FU.classList.toggle("Active", nU || Math.hypot(jU.x, jU.y) > eU))
      },
      fK = UU => {
        const jU = {
            deadzone: UU.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          eU = {
            deadzone: UU.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return UU.swapSticks ? {
          left: eU,
          right: jU
        } : {
          left: jU,
          right: eU
        }
      },
      tK = () => {
        const {
          t: UU
        } = (0, FU.P)(), jU = (() => {
          const [UU, jU] = (0, GU.useState)((() => pU.f.getActivePad()));
          return (0, aF.f)(pU.c, (() => {
            jU(pU.f.getActivePad())
          })), UU
        })(), eU = fK((0, AU.p)()), nU = (0, GU.useRef)(null), OU = (0, GU.useRef)(null), KU = (0, GU.useRef)([]), TU = (0, GU.useRef)(null), wU = (0, GU.useRef)(null), [lU, WU] = (UU => {
          const [jU, eU] = (0, GU.useState)(!1), nU = (0, GU.useMemo)((() => jU ? () => {
            const jU = (0, qU.g)("menuBack"),
              nU = new xp.c;
            return {
              onFrame: (eU, FU) => {
                var OU;
                const pU = nU.update({
                  pressed: eU.wasPressed(jU),
                  held: eU.isHeld(jU)
                }, eU.frame.timestampMs);
                null === (OU = UU.current) || void 0 === OU || OU.style.setProperty("width", 100 * pU + "%"), pU >= 1 && (uU.b.consumeButton(jU), FU())
              },
              onEnd: () => {
                eU(!1)
              }
            }
          } : null), [jU, UU]);
          return AK(nU), [jU, eU]
        })(OU);
        (0, GU.useEffect)((() => {
          const UU = UU => {
            for (const eU of JU.cb) {
              const jU = (0, JU.l)(eU),
                nU = KU.current[jU];
              if (!nU) continue;
              const FU = UU.values[jU];
              nU.classList.toggle("Pressed", FU >= JU.A), (0, JU.R)(jU) && nU.style.setProperty("--trigger-fill", `${Math.round(100*FU)}%`)
            }
            const jU = fK((0, AU.e)());
            zK(TU.current, UU.leftStick, jU.left.deadzone, UU.values[(0, JU.l)("LS")] >= JU.A), zK(wU.current, UU.rightStick, jU.right.deadzone, UU.values[(0, JU.l)("RS")] >= JU.A)
          };
          return jU || UU((0, JU.w)()), pU.f.onFrame(UU)
        }), [jU]), (0, GU.useEffect)((() => {
          jU || WU(!1)
        }), [jU, WU]), (0, GU.useEffect)((() => {
          var UU;
          lU && (null === (UU = nU.current) || void 0 === UU || UU.scrollIntoView({
            block: "nearest"
          }))
        }), [lU]);
        const aU = xp.db.find((UU => UU.value === (null === jU || void 0 === jU ? void 0 : jU.family)));
        return (0, yU.jsxs)("div", {
          ref: nU,
          className: VU()("SettingBox ControllerTester", {
            Testing: lU
          }),
          children: [(0, yU.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, yU.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [jU && (0, yU.jsx)("div", {
                children: UU("controller:settingsTesterFamily", {
                  family: aU ? UU(aU.labelKey) : jU.family
                })
              }), jU && (0, yU.jsx)("div", {
                className: "ControllerTesterPadId",
                children: jU.id
              }), !jU && (0, yU.jsx)("div", {
                children: UU("controller:settingsTesterNoPad")
              })]
            }), (jU || lU) && (0, yU.jsx)(Zp.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                WU(!lU)
              },
              children: UU(lU ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), jU && !lU && (0, yU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsTesterHint")
          }), lU && (0, yU.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, yU.jsx)(bp.b, {
              text: UU("controller:settingsTesterTesting", {
                button: bp.d
              }),
              glyph: (0, qU.g)("menuBack")
            }), (0, yU.jsx)("div", {
              ref: OU,
              className: "ControllerTesterExitFill"
            })]
          }), (0, yU.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, yU.jsx)(aK, {
              deadzone: eU.left.deadzone,
              dotRef: TU,
              labelKey: eU.left.labelKey
            }), (0, yU.jsx)("div", {
              className: "ControllerTesterButtons",
              children: JU.cb.map((UU => {
                const eU = (0, JU.l)(UU);
                return (0, yU.jsx)(cO.c, {
                  level: 2,
                  ref: UU => {
                    KU.current[eU] = UU
                  },
                  className: (0, JU.R)(eU) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, yU.jsx)(RF, {
                    glyph: UU,
                    family: null === jU || void 0 === jU ? void 0 : jU.family
                  })
                }, UU)
              }))
            }), (0, yU.jsx)(aK, {
              deadzone: eU.right.deadzone,
              dotRef: wU,
              labelKey: eU.right.labelKey
            })]
          })]
        })
      },
      HK = (0, GU.memo)((function() {
        const {
          t: UU
        } = (0, FU.P)(), jU = (0, AU.p)(), [eU, nU] = (0, GU.useState)(!1);
        return (0, GU.useEffect)((() => {
          if (!eU) return;
          const UU = window.setTimeout((() => {
            nU(!1)
          }), xp.rb);
          return () => {
            window.clearTimeout(UU)
          }
        }), [eU]), (0, yU.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, yU.jsx)(vp, {
            text: UU("controller:settingsLook")
          }), (0, yU.jsx)(dp, {
            settingKey: "lookSensitivityX",
            label: UU("controller:settingsLookSensitivityX"),
            range: xp.mb,
            format: xp.K
          }), (0, yU.jsx)(dp, {
            settingKey: "lookSensitivityY",
            label: UU("controller:settingsLookSensitivityY"),
            range: xp.mb,
            format: xp.K
          }), (0, yU.jsx)(dp, {
            settingKey: "aimLookSensitivity",
            label: UU("controller:settingsAimLookSensitivity"),
            range: xp.e,
            format: xp.K
          }), (0, yU.jsx)(Pp, {
            label: UU("controller:settingsLookCurve"),
            hint: UU("controller:settingsLookCurveHint"),
            options: xp.Z,
            value: jU.lookCurve,
            onChange: UU => {
              (0, AU.l)({
                lookCurve: UU
              })
            }
          }), (0, yU.jsx)(sp.e, {
            label: UU("controller:settingsInvertLookX"),
            checked: jU.invertLookX,
            onClick: UU => {
              (0, AU.l)({
                invertLookX: UU
              })
            }
          }), (0, yU.jsx)(sp.e, {
            label: UU("controller:settingsInvertLookY"),
            checked: jU.invertLookY,
            onClick: UU => {
              (0, AU.l)({
                invertLookY: UU
              })
            }
          }), (0, yU.jsx)(dp, {
            settingKey: "lookDeadzone",
            label: UU("controller:settingsLookDeadzone"),
            range: xp.D,
            format: xp.I
          }), (0, yU.jsx)(KK, {}), (0, yU.jsx)(vp, {
            text: UU("controller:settingsMovement")
          }), (0, yU.jsx)(dp, {
            settingKey: "moveDeadzone",
            label: UU("controller:settingsMoveDeadzone"),
            range: xp.D,
            format: xp.I
          }), (0, yU.jsx)(sp.e, {
            label: UU("controller:settingsAutoSprint"),
            checked: jU.autoSprint,
            onClick: UU => {
              (0, AU.l)({
                autoSprint: UU
              })
            },
            circleInfoText: UU("controller:settingsAutoSprintInfo")
          }), (0, yU.jsx)(Pp, {
            label: UU("controller:settingsSneak"),
            options: xp.pb,
            value: jU.sneakMode,
            onChange: UU => {
              (0, AU.l)({
                sneakMode: UU
              })
            }
          }), (0, yU.jsx)(vp, {
            text: UU("controller:settingsButtons")
          }), (0, yU.jsx)(Pp, {
            label: UU("controller:settingsPromptFamily"),
            options: xp.db,
            value: jU.promptFamily,
            onChange: UU => {
              (0, AU.l)({
                promptFamily: UU
              })
            }
          }), (0, yU.jsx)(sp.e, {
            label: UU("controller:settingsHideButtonHints"),
            checked: jU.hideButtonHints,
            onClick: UU => {
              (0, AU.l)({
                hideButtonHints: UU
              })
            }
          }), (0, yU.jsx)(sp.e, {
            label: UU("controller:settingsVibration"),
            checked: jU.vibration,
            onClick: UU => {
              (0, AU.l)({
                vibration: UU
              }), UU && pF("preview")
            }
          }), (0, yU.jsx)(dp, {
            settingKey: "cursorSpeed",
            label: UU("controller:settingsCursorSpeed"),
            range: xp.z,
            format: xp.K
          }), (0, yU.jsx)(sp.e, {
            label: UU("controller:settingsCursorMagnetism"),
            checked: jU.cursorMagnetism,
            onClick: UU => {
              (0, AU.l)({
                cursorMagnetism: UU
              })
            }
          }), (0, yU.jsx)(sp.e, {
            label: UU("controller:settingsMenuBackToCategories"),
            checked: jU.menuBackToCategories,
            onClick: UU => {
              (0, AU.l)({
                menuBackToCategories: UU
              })
            }
          }), (0, yU.jsx)(WK, {
            layoutSetting: (0, yU.jsxs)(yU.Fragment, {
              children: [qU.d.map((eU => (0, yU.jsx)(sp.e, {
                label: UU(xp.S[eU]),
                checked: (0, qU.u)(eU, jU),
                onClick: UU => {
                  nU(!(0, qU.F)(eU, UU))
                }
              }, eU))), eU && (0, yU.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: UU("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, yU.jsx)(wK, {}), (0, yU.jsx)(vp, {
            text: UU("controller:settingsAlternatives")
          }), (0, yU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsAlternativesHint")
          }), (0, yU.jsx)(Pp, {
            label: UU("controller:settingsMenuNavigation"),
            hint: UU("controller:settingsMenuNavigationHint"),
            options: xp.ab,
            value: jU.menuNavigation,
            onChange: UU => {
              (0, AU.l)({
                menuNavigation: UU
              })
            }
          }), (0, yU.jsx)(Pp, {
            label: UU("controller:settingsInventoryNavigation"),
            hint: UU("controller:settingsInventoryNavigationHint"),
            options: xp.R,
            value: jU.inventoryNavigation,
            onChange: UU => {
              (0, AU.l)({
                inventoryNavigation: UU
              })
            }
          }), (0, yU.jsx)(Pp, {
            label: UU("controller:settingsQuickChat"),
            hint: UU("controller:settingsQuickChatHint"),
            options: xp.gb,
            value: jU.quickChat,
            onChange: UU => {
              (0, AU.l)({
                quickChat: UU
              })
            }
          }), (0, yU.jsx)(Pp, {
            label: UU("controller:settingsLeaderboardButton"),
            hint: UU("controller:settingsLeaderboardButtonHint"),
            options: xp.V,
            value: jU.leaderboardButton,
            onChange: UU => {
              (0, AU.l)({
                leaderboardButton: UU
              })
            }
          }), (0, yU.jsx)(vp, {
            text: UU("controller:settingsTester")
          }), (0, yU.jsx)(tK, {})]
        })
      }));
    (0, FU.e)(nU);
    for (const cK of (0, OU.p)()) cK.connected ? pU.f.handleConnectionEvent(cK) : pU.f.handleDisconnectionEvent(cK);
    const DK = () => null !== pU.f.getActivePad(),
      RK = () => Fe.getState(),
      LK = () => Fe.isSteppingSlots(),
      SK = (UU, jU) => {
        const eU = dn.getFocused();
        dn.isActive() && eU && UU.contains(eU) && dn.setFocus(jU, {
          scroll: !1
        })
      }
  },
  12267: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      f: () => wU
    });
    var nU = eU(1941),
      FU = eU(1937);
    const OU = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      pU = "28de",
      KU = new Set(["1205"]),
      TU = (UU, jU) => {
        const eU = (0, nU.e)(UU);
        if ((null === eU || void 0 === eU ? void 0 : eU.vendor) === pU) return KU.has(eU.product) ? "steamdeck" : "xbox";
        if (eU && OU[eU.vendor]) return OU[eU.vendor];
        if ((0, FU.c)(UU)) return "nintendo";
        const TU = `${UU} ${null!==jU&&void 0!==jU?jU:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(TU) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(TU) ? "nintendo" : /steam deck/.test(TU) ? "steamdeck" : "xbox"
      },
      wU = UU => {
        var jU;
        return (null === (jU = (0, nU.e)(UU)) || void 0 === jU ? void 0 : jU.vendor) === pU
      }
  },
  12321: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU,
      e: () => KU
    });
    var nU = eU(12264);
    const FU = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      OU = new Set(["capture", "gameplay"]),
      pU = ["Up", "Down", "Left", "Right"],
      KU = UU => pU.includes(UU),
      TU = .25;
    const wU = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(nU._).fill(!1), this.previousHeld = new Array(nU._).fill(!1), this.consumedButtons = new Array(nU._).fill(!1), this.suppressedReleases = new Array(nU._).fill(!1), this.wakeOwned = new Array(nU._).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, nU.w)()
      }
      register(UU) {
        return this.consumers.has(UU.name) && console.warn(`Controller consumer "${UU.name}" registered twice; the newer one replaces it.`), this.consumers.set(UU.name, UU), () => {
          var jU;
          this.consumers.get(UU.name) === UU && (this.activeName === UU.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (jU = this.peek) || void 0 === jU ? void 0 : jU.over) === UU.name && (this.peek = null), this.consumers.delete(UU.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(UU) {
        return this.held[(0, nU.l)(UU)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(nU._).fill(!1), this.previousHeld = new Array(nU._).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, nU.w)()
      }
      dispatch(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = UU, this.previousHeld = this.held, this.held = (0, nU.p)(UU.values, this.previousHeld);
        for (let OU = 0; OU < nU._; OU++) this.suppressedReleases[OU] = !this.held[OU] && this.consumedButtons[OU], this.held[OU] || (this.consumedButtons[OU] = !1), this.wakeOwned[OU] && (this.held[OU] ? (this.consumedButtons[OU] = !0, this.wakeOwned[OU] = !1) : UU.values[OU] < nU.Z && (this.wakeOwned[OU] = !1));
        Math.hypot(UU.leftStick.x, UU.leftStick.y) < TU && (this.leftStickConsumed = !1), Math.hypot(UU.rightStick.x, UU.rightStick.y) < TU && (this.rightStickConsumed = !1);
        const FU = this.pickActive();
        if ((null === FU || void 0 === FU ? void 0 : FU.name) !== this.activeName) {
          var pU, KU, wU, qU, uU, AU;
          const UU = this.activeName,
            jU = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            eU = null !== (pU = null === FU || void 0 === FU || null === (KU = FU.peek) || void 0 === KU ? void 0 : KU.call(FU)) && void 0 !== pU ? pU : null,
            OU = null === UU && !!eU && !(null === (wU = this.consumers.get(eU.over)) || void 0 === wU || !wU.onPeekFrame),
            TU = eU && (eU.over === UU || OU) ? eU : null,
            lU = null !== this.peek && this.peek.over === (null === FU || void 0 === FU ? void 0 : FU.name) ? this.peek : null;
          this.deactivateCurrent(null !== TU, null !== lU), this.activeName = null !== (qU = null === FU || void 0 === FU ? void 0 : FU.name) && void 0 !== qU ? qU : null, null === UU || this.handOffPending || this.consumeAllHeld();
          const JU = null === (uU = null !== TU && void 0 !== TU ? TU : lU) || void 0 === uU ? void 0 : uU.stick;
          "left" === JU && jU.left ? this.leftStickConsumed = !1 : "right" === JU && jU.right && (this.rightStickConsumed = !1), this.peek = TU, FU || null === UU ? FU && (null === (AU = this.idleResume) || void 0 === AU ? void 0 : AU.name) === FU.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: UU,
            left: jU.left && this.leftStickConsumed,
            right: jU.right && this.rightStickConsumed
          }, FU && (this.idleResume = null);
          for (let FU = 0; FU < nU._; FU++) this.previousHeld[FU] && !this.held[FU] && (this.suppressedReleases[FU] = !0)
        }
        var lU, JU;
        (this.handOffPending = !1, FU) && (eU && !OU.has(FU.name) && this.consumeWakePress(FU), FU.onFrame(this.buildInput(UU, jU, eU)), this.peek && (null === (lU = this.consumers.get(this.peek.over)) || void 0 === lU || null === (JU = lU.onPeekFrame) || void 0 === JU || JU.call(lU, this.buildInput(UU, jU, !1, this.peek.stick))))
      }
      consumeWakePress(UU) {
        for (let FU = 0; FU < nU._; FU++) {
          var jU, eU;
          const OU = nU.cb[FU];
          (null !== (jU = null === (eU = UU.wakePressActs) || void 0 === eU ? void 0 : eU.call(UU, OU)) && void 0 !== jU ? jU : pU.includes(OU)) || (this.held[FU] ? this.consumedButtons[FU] = !0 : this.lastFrame.values[FU] >= nU.Y && (this.wakeOwned[FU] = !0))
        }
      }
      pickActive() {
        for (const UU of FU) {
          const jU = this.consumers.get(UU);
          if (jU && jU.isActive()) return jU
        }
        return null
      }
      deactivateCurrent() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var eU, nU, FU, OU;
        this.activeName && (null === (eU = this.consumers.get(this.activeName)) || void 0 === eU || null === (nU = eU.onDeactivate) || void 0 === nU || nU.call(eU, UU));
        this.peek && !jU && (null === (FU = this.consumers.get(this.peek.over)) || void 0 === FU || null === (OU = FU.onDeactivate) || void 0 === OU || OU.call(FU, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let FU = 0; FU < nU._; FU++) this.held[FU] && (this.consumedButtons[FU] = !0);
        const {
          leftStick: jU,
          rightStick: eU
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== UU && (this.leftStickConsumed || Math.hypot(jU.x, jU.y) >= TU), this.rightStickConsumed = "right" !== UU && (this.rightStickConsumed || Math.hypot(eU.x, eU.y) >= TU)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(UU) {
        const jU = (0, nU.l)(UU);
        this.held[jU] && (this.consumedButtons[jU] = !0)
      }
      buildInput(UU, jU, eU, FU) {
        const OU = this.held,
          pU = this.previousHeld,
          KU = FU ? new Array(nU._).fill(!0) : [...this.consumedButtons],
          TU = FU ? KU : [...this.suppressedReleases],
          wU = !this.leftStickConsumed && (!FU || "left" === FU),
          qU = !this.rightStickConsumed && (!FU || "right" === FU);
        return {
          frame: UU,
          dtMs: jU,
          isHeld: UU => {
            const jU = (0, nU.l)(UU);
            return OU[jU] && !KU[jU]
          },
          wasPressed: UU => {
            const jU = (0, nU.l)(UU);
            return OU[jU] && !pU[jU] && !KU[jU]
          },
          wasReleased: UU => {
            const jU = (0, nU.l)(UU);
            return !OU[jU] && pU[jU] && !TU[jU]
          },
          value: jU => {
            const eU = (0, nU.l)(jU);
            return KU[eU] ? 0 : UU.values[eU]
          },
          leftStick: wU ? UU.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: qU ? UU.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: eU
        }
      }
    }
  },
  12298: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU.d,
      d: () => AU.e,
      e: () => XU,
      i: () => oU,
      l: () => EU,
      p: () => BU
    });
    var nU = eU(70),
      FU = eU(1101),
      OU = eU(22),
      pU = eU(1970),
      KU = eU(32),
      TU = eU(12304),
      wU = eU(12264),
      qU = eU(12296),
      uU = eU(12260),
      AU = eU(2686),
      lU = eU(12308);
    const JU = {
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
      WU = "controllerSettings",
      aU = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      zU = ["auto", ...TU.b],
      fU = UU => jU => "number" === typeof jU && Number.isFinite(jU) ? (0, lU.v)(jU, UU) : void 0,
      tU = UU => "boolean" === typeof UU ? UU : void 0,
      HU = UU => jU => (0, FU.e)(UU, jU) ? jU : void 0,
      DU = {
        lookSensitivityX: fU(lU.mb),
        lookSensitivityY: fU(lU.mb),
        aimLookSensitivity: fU(lU.e),
        invertLookX: tU,
        invertLookY: tU,
        lookCurve: HU(wU.U),
        lookDeadzone: fU(lU.D),
        moveDeadzone: fU(lU.D),
        swapSticks: tU,
        autoSprint: tU,
        sneakMode: HU(["toggle", "hold"]),
        tapHoldTime: HU(["short", "medium", "long"]),
        attackMode: HU(["hold", "toggle"]),
        promptFamily: HU(zU),
        hideButtonHints: tU,
        vibration: tU,
        cursorSpeed: fU(lU.z),
        cursorMagnetism: tU,
        buttonRepeat: HU(wU.m),
        largePointer: tU,
        menuBackToCategories: tU,
        swapConfirmBack: tU,
        menuNavigation: HU(["hybrid", "focus", "cursor"]),
        inventoryNavigation: HU(["hybrid", "slot", "cursor"]),
        quickChat: HU(["wheel", "off"]),
        leaderboardButton: HU(["shop", "leaderboard"]),
        gyroAiming: tU,
        gyroSensitivity: fU(lU.Q),
        gyroActivation: HU(["always", "aiming", "button"]),
        gyroButton: HU(wU.cb),
        emoteButton: HU(["tapHold", "wheel"])
      },
      RU = [{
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
      LU = UU => {
        const jU = {};
        if ("object" !== typeof UU || null === UU) return jU;
        for (const [eU, nU] of Object.entries(UU)) Object.prototype.hasOwnProperty.call(qU.f, eU) && (0, FU.e)(wU.cb, nU) && (jU[eU] = nU);
        return jU
      },
      SU = UU => {
        const jU = {};
        for (const eU of Object.keys(JU))("bindings" === eU ? Object.keys(UU.bindings).length > 0 : UU[eU] !== JU[eU]) && (jU[eU] = UU[eU]);
        0 !== Object.keys(jU).length ? KU.g.setItem(WU, jU) : KU.g.removeItem(WU)
      };
    let cU = (() => {
        const UU = KU.g.getItem(WU),
          jU = (UU => {
            const jU = "object" === typeof UU && null !== UU ? UU : {},
              eU = {
                ...JU,
                bindings: LU(jU.bindings)
              };
            for (const FU of Object.keys(DU)) {
              const UU = DU[FU](jU[FU]);
              void 0 !== UU && (eU[FU] = UU)
            }
            const nU = Object.keys(jU).filter((UU => !!Object.prototype.hasOwnProperty.call(JU, UU) && ("bindings" === UU ? "object" !== typeof jU.bindings || null === jU.bindings || Object.keys(jU.bindings).length !== Object.keys(eU.bindings).length : eU[UU] !== jU[UU])));
            return nU.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${nU.join(", ")}`), eU
          })(UU);
        return null !== UU && void 0 !== UU && SU(jU), jU
      })(),
      NU = {
        ...cU,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const UU = {},
            jU = new URLSearchParams(window.location.search);
          for (const {
              param: eU,
              key: nU
            }
            of RU) {
            const FU = DU[nU](jU.get(eU));
            void 0 !== FU && (UU[nU] = FU)
          }
          return UU
        })()
      };
    const XU = () => NU,
      oU = () => {
        var UU, jU;
        const eU = XU().promptFamily;
        return "auto" !== eU ? eU : null !== (UU = null === (jU = uU.f.getActivePad()) || void 0 === jU ? void 0 : jU.family) && void 0 !== UU ? UU : "xbox"
      },
      EU = UU => {
        const jU = NU;
        cU = {
          ...cU,
          ...UU
        }, SU(cU), NU = {
          ...NU,
          ...UU
        }, (UU => {
          OU.m.Au(AU.e, NU), aU.some((jU => UU[jU] !== NU[jU])) && OU.m.Au(AU.d, NU)
        })(jU)
      },
      BU = () => {
        const [UU, jU] = (0, nU.useState)(NU);
        return (0, pU.f)(AU.e, jU), UU
      }
  },
  12799: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    const nU = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      FU = UU => nU.has(UU)
  },
  12260: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU.c,
      f: () => WU
    });
    var nU = eU(12264),
      FU = eU(12267),
      OU = eU(12273),
      pU = eU(12278),
      KU = eU(1930),
      TU = eU(1951),
      wU = eU(1937),
      qU = eU(12281),
      uU = eU(2686);
    const AU = OU.d.max,
      lU = UU => {
        const jU = new Array(nU._).fill(0);
        for (let eU = 0; eU < nU._ && eU < UU.buttons.length; eU++) {
          const FU = UU.buttons[eU];
          jU[eU] = FU.pressed && !(0, nU.R)(eU) ? Math.max(FU.value, nU.A) : FU.value
        }
        return jU
      },
      JU = (UU, jU) => {
        var eU, nU;
        return {
          x: null !== (eU = UU.axes[jU]) && void 0 !== eU ? eU : 0,
          y: null !== (nU = UU.axes[jU + 1]) && void 0 !== nU ? nU : 0
        }
      };
    const WU = new class {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.e;
        this.readGamepads = UU, this.requireTrustedPads = jU, this.nativeReader = eU, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, KU.d)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = UU => {
          UU.isTrusted && this.trustedIndices.add(UU.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = UU => {
          this.trustedIndices.delete(UU.gamepad.index)
        }, this.yu = UU => {
          if (this.rafId = 0, !this.running) return;
          const jU = 0 === this.lastTimestampMs ? 16 : Math.min(100, UU - this.lastTimestampMs);
          this.lastTimestampMs = UU;
          try {
            this.poll(UU, jU)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.yu))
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
      onFrame(UU) {
        return this.frameListeners.add(UU), () => {
          this.frameListeners.delete(UU)
        }
      }
      onActivePadChanged(UU) {
        return this.connectionListeners.add(UU), () => {
          this.connectionListeners.delete(UU)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(UU) {
        return this.connectedListeners.add(UU), () => {
          this.connectedListeners.delete(UU)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const UU = this.readPads()[this.activeInfo.index],
          jU = UU ? this.readPad(UU) : null;
        return jU && jU.id === this.activeInfo.id ? UU : null
      }
      poll(UU, jU) {
        var eU, FU;
        const pU = this.readPads();
        let KU = null,
          TU = !1;
        const wU = [],
          qU = Math.max(pU.length, this.slots.length);
        for (let tU = 0; tU < qU; tU++) {
          var uU;
          const jU = tU < pU.length ? pU[tU] : null,
            eU = jU ? this.readPad(jU) : null;
          if (!eU || !eU.connected || !this.isUsable(eU)) {
            this.slots[tU] = null;
            continue
          }
          let FU = this.slots[tU];
          FU && FU.id === eU.id || (FU = {
            id: eU.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new OU.b,
            rightRest: new OU.b
          }, this.slots[tU] = FU);
          const qU = JU(eU, 0),
            WU = JU(eU, 2),
            aU = "standard" === eU.mapping ? 0 : OU.j,
            zU = null === FU.lastPollMs ? 0 : Math.min(Math.max(0, UU - FU.lastPollMs), OU.h);
          FU.lastPollMs = UU, FU.leftInBandMs = Math.hypot(qU.x, qU.y) < AU ? null === FU.leftInBandMs ? 0 : FU.leftInBandMs + zU : null, FU.rightInBandMs = Math.hypot(WU.x, WU.y) < AU ? null === FU.rightInBandMs ? 0 : FU.rightInBandMs + zU : null, !FU.leftSettled && null !== FU.leftInBandMs && FU.leftInBandMs >= aU && (FU.leftSettled = !0), !FU.rightSettled && null !== FU.rightInBandMs && FU.rightInBandMs >= aU && (FU.rightSettled = !0), FU.leftRest.observe(qU, UU), FU.rightRest.observe(WU, UU);
          const fU = lU(eU),
            HU = (0, nU.p)(fU, FU.held),
            DU = FU.held,
            RU = HU.map(((UU, jU) => UU && !DU[jU]));
          FU.held = HU;
          const LU = {
            pad: eU,
            slot: FU,
            values: fU
          };
          tU === (null === (uU = this.activeInfo) || void 0 === uU ? void 0 : uU.index) && eU.id === this.activeInfo.id ? (KU = LU, TU = RU.includes(!0)) : RU.includes(!0) && wU.push({
            polled: LU,
            rose: RU
          })
        }
        const WU = this.slots.some((UU => null !== UU));
        if (WU !== this.anyPadConnected) {
          this.anyPadConnected = WU;
          for (const UU of this.connectedListeners) UU()
        }
        const aU = null !== (eU = null === (FU = KU) || void 0 === FU ? void 0 : FU.slot.held) && void 0 !== eU ? eU : [],
          zU = TU ? void 0 : wU.find((UU => {
            let {
              rose: jU
            } = UU;
            return jU.some(((UU, jU) => UU && !aU[jU]))
          }));
        if (zU ? (KU = zU.polled, this.setActive(zU.polled.pad)) : this.activeInfo && !KU && this.setActive(null), !KU || !this.activeInfo) return;
        const fU = ((UU, jU) => {
          let {
            pad: eU,
            slot: FU,
            values: OU
          } = UU;
          const pU = (0, nU.w)(jU);
          return pU.values = OU, FU.leftSettled && (pU.leftStick = FU.leftRest.apply(JU(eU, 0))), FU.rightSettled && (pU.rightStick = FU.rightRest.apply(JU(eU, 2))), pU
        })(KU, UU);
        for (const nU of this.frameListeners) nU(fU, jU, this.activeInfo)
      }
      readPad(UU) {
        const jU = this.readSnapshot(UU);
        return jU && (0, wU.f)(jU) ? (0, qU.c)(jU) : jU
      }
      readSnapshot(UU) {
        if (this.nativeReader) try {
          return this.nativeReader(UU)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, pU.h)(UU)
      }
      isUsable(UU) {
        if ((0, KU.i)(UU.id)) return !1;
        const jU = !this.requireTrustedPads || this.trustedIndices.has(UU.index);
        return (0, KU.c)(UU, this.androidChromium) ? jU : (this.warnedNonStandardIds.has(UU.id) || (this.warnedNonStandardIds.add(UU.id), console.warn(`Controller "${UU.id}" has no standard button mapping, so it is ignored.`)), jU && (0, TU.c)(UU), !1)
      }
      setActive(UU) {
        this.activeInfo = UU ? {
          index: UU.index,
          id: UU.id,
          family: (0, FU.d)(UU.id, UU.vendorName)
        } : null;
        for (const jU of this.connectionListeners) jU(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (UU) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", UU)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.yu))
      }
    }(pU.f, !0);
    WU.listenForConnections()
  },
  12809: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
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
  12934: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      f: () => KU
    });
    var nU = eU(22),
      FU = eU(12924);
    let OU = !1;
    const pU = () => OU,
      KU = UU => {
        UU !== OU && (OU = UU, nU.m.Au(FU.m, OU))
      }
  },
  12929: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      d: () => TU
    });
    var nU = eU(22),
      FU = eU(12924);
    let OU = null,
      pU = 0;
    const KU = () => OU,
      TU = UU => {
        null === UU && null === OU || (OU = null === UU ? null : {
          id: ++pU,
          holdMs: UU
        }, nU.m.Au(FU.q, OU))
      }
  },
  12939: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      f: () => KU
    });
    var nU = eU(22),
      FU = eU(12924);
    let OU = !1;
    const pU = () => OU,
      KU = UU => {
        UU !== OU && (OU = UU, nU.m.Au(FU.t, OU))
      }
  },
  13045: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      f: () => KU
    });
    var nU = eU(22),
      FU = eU(12924);
    let OU = !1;
    const pU = () => OU,
      KU = UU => {
        UU !== OU && (OU = UU, nU.m.Au(FU.x, OU))
      }
  },
  12868: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    class nU {
      constructor() {
        this.downAtMs = null
      }
      update(UU, jU, eU, nU) {
        if (UU) return this.downAtMs = eU, null;
        if (null === this.downAtMs) return null;
        const FU = eU - this.downAtMs >= nU;
        return jU ? FU ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, FU ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12341: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => uU,
      f: () => AU,
      g: () => KU,
      h: () => tU,
      l: () => fU
    });
    var nU = eU(32),
      FU = eU(12304),
      OU = eU(12264);
    const pU = (() => {
        try {
          return eU(12348)
        } catch {
          return null
        }
      })(),
      KU = [...OU.cb, "LeftStick", "RightStick"],
      TU = new Map,
      wU = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      qU = (new Set(Object.values(wU)), {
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
      uU = (UU, jU) => {
        var eU, nU;
        return null !== (eU = null === (nU = qU[wU[UU]]) || void 0 === nU ? void 0 : nU[jU]) && void 0 !== eU ? eU : 1
      },
      AU = (UU, jU) => {
        const eU = `./${wU[UU]}/${jU}.svg`;
        let nU = TU.get(eU);
        return void 0 === nU && (nU = pU ? pU(eU) : "", TU.set(eU, nU)), nU
      },
      lU = new Set,
      JU = [],
      WU = UU => {
        if (!lU.has(UU)) {
          lU.add(UU);
          for (const jU of KU) {
            const eU = AU(UU, jU);
            if (eU) {
              const UU = new Image;
              UU.crossOrigin = "anonymous", UU.src = eU, JU.push(UU)
            }
          }
        }
      },
      aU = "controllerGlyphFamily";
    let zU = null;
    const fU = UU => {
        UU !== zU && (zU = UU, nU.g.setItem(aU, UU), WU(UU))
      },
      tU = () => {
        const UU = nU.g.getItem(aU);
        (0, FU.c)(UU) && UU !== zU && (zU = UU, WU(UU))
      }
  },
  13064: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => VU,
      h: () => yU
    });
    var nU = eU(70),
      FU = eU(22),
      OU = eU(1970),
      pU = eU(12287),
      KU = eU(12260),
      TU = eU(12321),
      wU = eU(12298);
    const qU = {
        x: 0,
        y: 0,
        z: 0
      },
      uU = Math.PI / 180,
      AU = UU => Math.hypot(UU.x, UU.y, UU.z),
      lU = (UU, jU) => ({
        x: UU.x * jU,
        y: UU.y * jU,
        z: UU.z * jU
      }),
      JU = (UU, jU) => ({
        x: UU.x + jU.x,
        y: UU.y + jU.y,
        z: UU.z + jU.z
      }),
      WU = (UU, jU) => ({
        x: UU.x - jU.x,
        y: UU.y - jU.y,
        z: UU.z - jU.z
      }),
      aU = UU => {
        const jU = AU(UU);
        return 0 === jU ? qU : lU(UU, 1 / jU)
      },
      zU = UU => ({
        min: {
          ...UU
        },
        max: {
          ...UU
        }
      }),
      fU = (UU, jU) => ({
        min: {
          x: Math.min(UU.min.x, jU.x),
          y: Math.min(UU.min.y, jU.y),
          z: Math.min(UU.min.z, jU.z)
        },
        max: {
          x: Math.max(UU.max.x, jU.x),
          y: Math.max(UU.max.y, jU.y),
          z: Math.max(UU.max.z, jU.z)
        }
      }),
      tU = (UU, jU) => UU.max.x - UU.min.x <= jU && UU.max.y - UU.min.y <= jU && UU.max.z - UU.min.z <= jU;
    class HU {
      constructor() {
        this.bias = qU, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = qU, this.windowSec = 0
      }
      update(UU) {
        const jU = this.gyroRange ? fU(this.gyroRange, UU.gyro) : zU(UU.gyro),
          eU = UU.accel ? this.accelRange ? fU(this.accelRange, UU.accel) : zU(UU.accel) : null;
        if (!tU(jU, 1) || eU && !tU(eU, .01)) return void this.restartWindow(UU);
        if (this.gyroRange = jU, this.accelRange = eU, this.sum = JU(this.sum, lU(UU.gyro, UU.dtSec)), this.windowSec += UU.dtSec, this.windowSec < 1) return;
        const nU = lU(this.sum, 1 / this.windowSec);
        if (AU(nU) > 5) return;
        const FU = WU(nU, this.bias);
        let OU = 0;
        !this.calibrated || this.windowSec >= 3 ? OU = 1 : AU(FU) <= 1 && (OU = Math.min(1, UU.dtSec / 1)), this.bias = JU(this.bias, lU(FU, OU)), this.calibrated = this.calibrated || OU > 0
      }
      correct(UU) {
        return WU(UU, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = qU, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = qU, this.windowSec = 0
      }
      restartWindow(UU) {
        this.gyroRange = zU(UU.gyro), this.accelRange = UU.accel ? zU(UU.accel) : null, this.sum = qU, this.windowSec = 0
      }
    }
    class DU {
      constructor() {
        this.down = null
      }
      update(UU, jU, eU) {
        const nU = aU(lU(jU, -1));
        if (!this.down) return this.down = nU, nU;
        const FU = lU(UU, uU * eU),
          OU = this.down,
          pU = {
            x: OU.x - (FU.y * OU.z - FU.z * OU.y),
            y: OU.y - (FU.z * OU.x - FU.x * OU.z),
            z: OU.z - (FU.x * OU.y - FU.y * OU.x)
          },
          KU = 0 === AU(nU) ? 0 : Math.min(1, eU / .25);
        var TU, wU;
        return this.down = aU((wU = KU, JU(TU = pU, lU(WU(nU, TU), wU)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class RU {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(UU, jU, eU) {
        const nU = Math.hypot(UU, jU),
          FU = Math.max(0, Math.min(1, (nU - 2) / 2)),
          OU = {
            yaw: UU * (1 - FU),
            pitch: jU * (1 - FU),
            dtSec: eU
          };
        for (this.entries.push(OU), this.windowSec += eU; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let pU = 0,
          KU = 0;
        for (const wU of this.entries) pU += wU.yaw * wU.dtSec, KU += wU.pitch * wU.dtSec;
        const TU = this.windowSec > 0 ? {
          yaw: pU / this.windowSec,
          pitch: KU / this.windowSec
        } : {
          yaw: OU.yaw,
          pitch: OU.pitch
        };
        return {
          yaw: UU * FU + TU.yaw,
          pitch: jU * FU + TU.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class LU {
      constructor() {
        this.calibrator = new HU, this.gravity = new DU, this.smoother = new RU
      }
      process(UU, jU, eU) {
        const nU = Math.max(0, Math.min(.05, jU));
        this.calibrator.update({
          ...UU,
          dtSec: nU
        });
        const FU = this.calibrator.correct(UU.gyro);
        let OU = FU.y;
        "player" === eU && UU.accel && (OU = ((UU, jU) => {
          const eU = UU.y * jU.y + UU.z * jU.z;
          return -Math.sign(eU) * Math.min(1.41 * Math.abs(eU), Math.hypot(UU.y, UU.z))
        })(FU, this.gravity.update(FU, UU.accel, nU)));
        const pU = this.smoother.apply(OU, FU.x, nU),
          KU = ((UU, jU) => {
            const eU = Math.hypot(UU, jU);
            if (eU >= 1) return {
              yaw: UU,
              pitch: jU
            };
            const nU = eU / 1;
            return {
              yaw: UU * nU,
              pitch: jU * nU
            }
          })(pU.yaw, pU.pitch);
        return {
          yawDeg: KU.yaw * nU,
          pitchDeg: KU.pitch * nU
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
    const SU = (UU, jU) => {
      var eU, nU, FU;
      const OU = jU * uU,
        pU = null !== (eU = UU.beta) && void 0 !== eU ? eU : 0,
        KU = null !== (nU = UU.gamma) && void 0 !== nU ? nU : 0;
      return {
        x: pU * Math.cos(OU) - KU * Math.sin(OU),
        y: pU * Math.sin(OU) + KU * Math.cos(OU),
        z: null !== (FU = UU.alpha) && void 0 !== FU ? FU : 0
      }
    };
    var cU = eU(13069);
    class NU {
      constructor(UU, jU, eU) {
        this.hid = UU, this.sink = jU, this.onControllersChanged = eU, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = UU => {
          this.openController(UU.device).catch((UU => {
            console.warn("Could not open motion controller", UU)
          }))
        }, this.onDisconnect = UU => {
          this.opening.has(UU.device) && this.disconnectedWhileOpening.add(UU.device);
          const jU = this.controllers.get(UU.device);
          jU && (this.forget(jU), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const UU = await this.hid.getDevices();
        for (const jU of UU) await this.openController(jU).catch((UU => {
          console.warn("Could not open motion controller", UU)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const UU of [...this.controllers.values()]) this.forget(UU);
        this.onControllersChanged()
      }
      async request() {
        const UU = await this.hid.requestDevice({
          filters: cU.k
        });
        let jU = 0;
        for (const eU of UU) await this.openController(eU).catch((UU => {
          console.warn("Could not open motion controller", UU), jU++
        }));
        return jU
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((UU => null !== (0, cU.d)(UU.vendorId, UU.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((UU => UU.kind))
      }
      forget(UU) {
        UU.device.removeEventListener("inputreport", UU.onReport), this.controllers.get(UU.device) === UU && this.controllers.delete(UU.device)
      }
      async openController(UU) {
        const jU = (0, cU.d)(UU.vendorId, UU.productId);
        if (!jU || !this.running || this.controllers.has(UU) || this.opening.has(UU)) return;
        this.opening.add(UU);
        let eU = !1;
        try {
          UU.opened || await UU.open()
        } finally {
          this.opening.delete(UU), eU = this.disconnectedWhileOpening.delete(UU)
        }
        if (eU) return void UU.close().catch((UU => {
          console.debug("Could not close an unplugged motion controller", UU)
        }));
        if (!this.running) return;
        const nU = {
          device: UU,
          kind: jU,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: UU => {
            this.onReport(nU, UU)
          }
        };
        this.controllers.set(UU, nU), UU.addEventListener("inputreport", nU.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(nU)
        } catch (FU) {
          console.warn(`Could not turn on motion for ${jU}`, FU), this.controllers.get(UU) === nU && (this.forget(nU), this.onControllersChanged())
        }
      }
      async enableMotion(UU) {
        let {
          device: jU,
          kind: eU
        } = UU;
        if ((0, cU.g)(eU))
          for (const nU of cU.y[eU]) await jU.receiveFeatureReport(nU).catch((UU => {
            console.debug(`Motion controller feature report ${nU} unavailable`, UU)
          }));
        else
          for (let nU = 0; nU < 2; nU++)
            for (const {
                subcommand: UU,
                args: eU
              }
              of cU.A) await jU.sendReport(cU.E, (0, cU.b)(this.switchPacketCounter++, UU, eU)), await new Promise((UU => {
              setTimeout(UU, 60)
            }))
      }
      onReport(UU, jU) {
        const eU = (0, cU.s)(UU.kind, jU.reportId, jU.data, UU.device.productId);
        if (!eU) return;
        const nU = null === UU.lastEventMs ? 0 : (jU.timeStamp - UU.lastEventMs) / 1e3;
        UU.lastEventMs = jU.timeStamp;
        let FU = eU.dtSec;
        if (null !== FU && nU > 0 && (FU = Math.max(.001, Math.min(.017, nU / eU.readings.length))), null === FU && null !== eU.sensorClock && (0, cU.g)(UU.kind)) {
          const jU = (0, cU.u)(UU.kind, UU.lastClock, eU.sensorClock);
          UU.lastClock = eU.sensorClock, FU = 0 === jU ? null : jU
        }
        if (UU.lastReadingMs = jU.timeStamp, this.isPreferred(UU, jU.timeStamp))
          for (const pU of eU.readings) {
            var OU;
            this.sink(pU, null !== (OU = FU) && void 0 !== OU ? OU : nU, `hid${UU.openedOrder}`)
          }
      }
      isPreferred(UU, jU) {
        const eU = UU => 1e6 * cU.q[UU.kind] + UU.openedOrder;
        for (const nU of this.controllers.values())
          if (nU !== UU && jU - nU.lastReadingMs < 500 && eU(nU) < eU(UU)) return !1;
        return !0
      }
    }
    var XU = eU(113);
    const oU = () => DeviceMotionEvent,
      EU = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, XU.isMobile)(),
      BU = () => {
        var UU;
        const jU = null === (UU = window.screen.orientation) || void 0 === UU ? void 0 : UU.angle;
        return "number" === typeof jU ? jU : "number" === typeof window.orientation ? window.orientation : 0
      };
    class ZU {
      constructor(UU, jU) {
        this.sink = UU, this.onStateChanged = jU, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((UU => {
            console.warn("Could not enable the motion sensor", UU)
          }))
        }, this.onMotion = UU => {
          const jU = UU.rotationRate;
          if (!jU || null === jU.alpha && null === jU.beta && null === jU.gamma) return;
          const eU = null === this.lastEventMs ? 0 : (UU.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = UU.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: SU(jU, BU()),
            accel: null
          }, eU, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof oU().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const UU = oU().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof UU) return void this.listen();
        let jU;
        this.disarmGestureRequest();
        try {
          jU = await UU.call(DeviceMotionEvent)
        } catch (eU) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), eU
        }
        this.wanted && ("granted" === jU ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(UU) {
        this.state !== UU && (this.state = UU, this.onStateChanged())
      }
    }
    const rU = "controllerGyroStatusChanged",
      YU = {
        mI: 0,
        nG: 0
      },
      IU = UU => {
        var jU, eU;
        return "undefined" === typeof document || (null === (jU = null === (eU = document.featurePolicy) || void 0 === eU ? void 0 : eU.allowsFeature(UU)) || void 0 === jU || jU)
      };
    class GU {
      constructor() {
        this.processor = new LU, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = UU => {
          const jU = UU.gyroAiming && KU.f.hasConnectedPad();
          var eU, nU;
          jU !== this.phoneRunning && (this.phoneRunning = jU, jU ? null === (eU = this.phone) || void 0 === eU || eU.start() : null === (nU = this.phone) || void 0 === nU || nU.stop());
          if (UU.gyroAiming !== this.running) {
            var FU, OU;
            if (this.running = UU.gyroAiming, this.running) null === (FU = this.hid) || void 0 === FU || FU.start().catch((UU => {
              console.warn("Could not open motion controllers", UU)
            }));
            else null === (OU = this.hid) || void 0 === OU || OU.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          FU.m.Au(rU, this.getStatus())
        };
        const UU = (() => {
            var UU;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (UU = navigator.hid) && void 0 !== UU ? UU : null
          })(),
          jU = IU("hid");
        this.hidBlocked = null !== UU && !jU, this.hid = UU && jU ? new NU(UU, ((UU, jU, eU) => {
          this.lastHidReadingMs = performance.now(), this.feed(UU, jU, "player", eU)
        }), this.publishStatus) : null;
        const eU = IU("accelerometer") && IU("gyroscope");
        this.phoneBlocked = EU() && !eU, this.phone = EU() && eU ? new ZU(((UU, jU, eU) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(UU, jU, "local", eU)
        }), this.publishStatus) : null, FU.m.subscribe(wU.d, this.syncWithSettings), KU.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, wU.e)()), this.publishStatus()
        })), this.syncWithSettings((0, wU.e)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var UU, jU, eU, nU;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (UU = null === (jU = this.hid) || void 0 === jU ? void 0 : jU.getConnectedKinds()) && void 0 !== UU ? UU : [],
          phoneMotion: null !== (eU = null === (nU = this.phone) || void 0 === nU ? void 0 : nU.getState()) && void 0 !== eU ? eU : "off",
          padConnected: KU.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var UU;
        await (null === (UU = this.phone) || void 0 === UU ? void 0 : UU.requestPermission())
      }
      drainLookDelta() {
        const UU = performance.now();
        UU - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = UU;
        const jU = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const eU = (0, wU.e)();
        return eU.gyroAiming && (UU => {
          let {
            activation: jU,
            isHeld: eU,
            useButton: nU,
            gyroButton: FU
          } = UU;
          return "always" === jU || eU("aiming" === jU ? nU : FU)
        })({
          activation: eU.gyroActivation,
          isHeld: UU => TU.b.isButtonHeld(UU),
          useButton: (0, pU.g)("use"),
          gyroButton: eU.gyroButton
        }) ? ((UU, jU) => ({
          mI: -UU.yawDeg * jU * uU,
          nG: -UU.pitchDeg * jU * uU
        }))(jU, eU.gyroSensitivity) : YU
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(UU, jU) {
        this.feed(UU, jU, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(UU, jU, eU, nU) {
        this.source !== nU && (this.processor.reset(), this.source = nU);
        const FU = this.processor.process(UU, jU, eU);
        this.pendingYawDeg += FU.yawDeg, this.pendingPitchDeg += FU.pitchDeg
      }
    }
    let hU = null;
    const VU = () => (hU || (hU = new GU), hU),
      yU = () => {
        const [UU, jU] = (0, nU.useState)((() => VU().getStatus()));
        return (0, OU.f)(rU, jU), (0, nU.useEffect)((() => {
          jU(VU().getStatus())
        }), []), UU
      }
  },
  13069: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => RU,
      E: () => tU,
      b: () => DU,
      d: () => TU,
      g: () => nU,
      k: () => KU,
      o: () => wU,
      q: () => qU,
      s: () => fU,
      u: () => aU,
      y: () => LU
    });
    const nU = UU => "dualShock4" === UU || "dualSense" === UU,
      FU = 1356,
      OU = 1406,
      pU = [{
        vendorId: FU,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: FU,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: FU,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: FU,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: FU,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: OU,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: OU,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: OU,
        productId: 8199,
        kind: "joyConRight"
      }],
      KU = pU.map((UU => {
        let {
          vendorId: jU,
          productId: eU
        } = UU;
        return {
          vendorId: jU,
          productId: eU
        }
      })),
      TU = (UU, jU) => {
        var eU, nU;
        return null !== (eU = null === (nU = pU.find((eU => eU.vendorId === UU && eU.productId === jU))) || void 0 === nU ? void 0 : nU.kind) && void 0 !== eU ? eU : null
      },
      wU = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      qU = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      uU = 2e3 / 32767,
      AU = 1 / 8192,
      lU = 936 / 13371,
      JU = (UU, jU, eU) => ({
        x: UU.getInt16(jU, !0) * eU,
        y: UU.getInt16(jU + 2, !0) * eU,
        z: UU.getInt16(jU + 4, !0) * eU
      }),
      WU = UU => 0 === UU.x && 0 === UU.y && 0 === UU.z,
      aU = (UU, jU, eU) => null === jU ? null : "dualShock4" === UU ? 16 * (eU - jU & 65535) / 3 / 1e6 : (eU - jU >>> 0) / 3 / 1e6,
      zU = (UU, jU) => "joyConRight" === jU ? {
        x: UU.y,
        y: -UU.z,
        z: -UU.x
      } : {
        x: -UU.y,
        y: UU.z,
        z: -UU.x
      },
      fU = (UU, jU, eU, FU) => nU(UU) ? ((UU, jU, eU, nU) => {
        const FU = ((UU, jU, eU) => "dualShock4" === UU ? 1 === jU && eU >= 63 ? 0 : 17 === jU && eU >= 65 ? 2 : null : 1 === jU && eU >= 62 ? 0 : 49 === jU && eU >= 63 ? 1 : null)(UU, jU, eU.byteLength);
        if (null === FU) return null;
        if (2976 === nU && 1 === jU && 0 !== (4 & eU.getUint8(30))) return null;
        const OU = FU + ("dualShock4" === UU ? 12 : 15),
          pU = JU(eU, OU, uU),
          KU = JU(eU, OU + 6, AU);
        return WU(pU) && WU(KU) ? null : {
          readings: [{
            gyro: pU,
            accel: KU
          }],
          dtSec: null,
          sensorClock: "dualShock4" === UU ? eU.getUint16(FU + 9, !0) : eU.getUint32(FU + 27, !0)
        }
      })(UU, jU, eU, FU) : ((UU, jU, eU) => {
        if (48 !== jU && 49 !== jU || eU.byteLength < 48) return null;
        const nU = [];
        for (let FU = 0; FU < 3; FU++) {
          const jU = JU(eU, 12 + 12 * FU, 244e-6),
            OU = JU(eU, 18 + 12 * FU, lU);
          if (WU(OU) && WU(jU)) return null;
          nU.push({
            gyro: zU(OU, UU),
            accel: zU(jU, UU)
          })
        }
        return {
          readings: nU,
          dtSec: .005,
          sensorClock: null
        }
      })(UU, jU, eU),
      tU = 1,
      HU = [0, 1, 64, 64, 0, 1, 64, 64],
      DU = (UU, jU, eU) => new Uint8Array([15 & UU, ...HU, jU, ...eU]),
      RU = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      LU = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12327: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => GU,
      g: () => CU,
      h: () => RU,
      i: () => lU.m,
      l: () => yU,
      o: () => VU,
      r: () => LU,
      s: () => iU,
      t: () => lU.q,
      x: () => lU.v,
      A: () => mU,
      C: () => lU.z,
      D: () => ZU
    });
    var nU = eU(70),
      FU = eU(15),
      OU = eU(22),
      pU = eU(1970),
      KU = eU(1666),
      TU = eU(12298),
      wU = eU(12335),
      qU = eU(12267),
      uU = eU(12260),
      AU = eU(12341),
      lU = eU(1908),
      JU = eU(12264),
      WU = eU(12799),
      aU = eU(6958),
      zU = eU(819);
    class fU {
      constructor(UU) {
        this.deps = UU, this.pads = new Map
      }
      observe(UU, jU, eU) {
        if (!this.deps.touchOnly) return;
        const nU = this.pads.get(jU.id);
        "proven" !== nU && eU ? (this.pads.set(jU.id, "proven"), void 0 !== nU && this.deps.onReleased(jU, UU, UU.timestampMs - nU)) : void 0 === nU && (this.pads.set(jU.id, UU.timestampMs), this.deps.onHeld(jU, UU)), this.deps.setMayHide("proven" === this.pads.get(jU.id))
      }
    }
    const tU = UU => UU.values.flatMap(((UU, jU) => UU >= JU.Y ? [String(jU)] : [])).join(",") || "none",
      HU = (UU, jU, nU, FU, OU) => {
        const pU = (0, lU.h)(),
          KU = document.visibilityState,
          TU = document.hasFocus(),
          wU = "held" === UU ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => eU(5985))), Promise.resolve().then((() => eU(1686))), Promise.resolve().then((() => eU(858)))]).then((eU => {
          let [{
            logControllerHudHoldToGtag: qU
          }, {
            logClientLineFromEveryPage: uU
          }, {
            siteUsed: AU
          }] = eU;
          qU(UU, jU.family, null === OU ? void 0 : Math.round(OU / 1e3)), uU(wU, DU(jU, nU, FU, OU, pU, KU, TU, AU))
        }), (() => {}))
      },
      DU = (UU, jU, eU, nU, FU, OU, pU, KU) => {
        var TU;
        const wU = {
          pad_id: UU.id.slice(0, 120),
          pad_family: UU.family,
          pad_mapping: null !== (TU = null === eU || void 0 === eU ? void 0 : eU.mapping) && void 0 !== TU ? TU : "unread",
          pad_axes: eU ? String(eU.axes.length) : "unread",
          pad_buttons: eU ? String(eU.buttons.length) : "unread",
          pressed: tU(jU),
          ms_since_touch: null === FU ? "none" : String(Math.round(jU.timestampMs - FU)),
          visibility: OU,
          focused: String(pU),
          site: KU
        };
        return null !== nU && (wU.held_ms = String(Math.round(nU))), wU
      };
    const RU = UU => !UU.repeat && !(0, WU.b)(UU.key),
      LU = "PadHidesCursor";
    let SU = !1;
    const cU = UU => {
        UU !== SU && (SU = UU, document.documentElement.classList.toggle(LU, UU))
      },
      NU = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(UU) {
          let jU = !1,
            eU = !1;
          UU.values.forEach(((UU, nU) => {
            const FU = UU >= (this.buttonsDown[nU] ? JU.Z : JU.Y);
            FU && !this.buttonsDown[nU] && (jU = !0, eU = !0), this.buttonsDown[nU] = FU
          }));
          return [UU.leftStick, UU.rightStick].forEach(((UU, nU) => {
            const FU = this.stickAnchors[nU];
            Math.hypot(UU.x, UU.y) < (FU ? JU.Z : .3) ? this.stickAnchors[nU] = null : (!FU || Math.hypot(UU.x - FU.x, UU.y - FU.y) >= .3) && (this.stickAnchors[nU] = {
              x: UU.x,
              y: UU.y
            }, jU = !0, eU ||= !FU)
          })), jU && (this.lastActivityMs = UU.timestampMs), this.onlyMovedOn = jU && !eU, jU
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(UU) {
          return !(UU - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((UU => UU)) || this.stickAnchors.some((UU => null !== UU)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((UU => null !== UU))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      XU = (oU = () => uU.f.getActiveGamepad(), new fU({
        touchOnly: "touchOnly" === (0, zU.d)(),
        setMayHide: lU.r,
        onHeld: (UU, jU) => {
          HU("held", UU, jU, oU(), null)
        },
        onReleased: (UU, jU, eU) => {
          HU("released", UU, jU, oU(), eU)
        }
      }));
    var oU;
    let EU = null,
      BU = !1;
    const ZU = () => BU;
    let rU = null,
      YU = !1,
      IU = null;
    const GU = () => IU;
    let hU = !1;
    const VU = (UU, jU) => {
        if (!NU.observe(UU)) return !1;
        if (XU.observe(UU, jU, NU.isStickOffRest()), hU && NU.wasOnlyMoveOn() && !(0, lU.m)()) return !1;
        hU = !1, BU = !1;
        const eU = !(0, lU.m)();
        return eU && (EU = UU, IU = !SU && YU && rU ? {
          ...rU
        } : null), YU = !1, (0, lU.q)("gamepad"), cU(!0), (0, AU.l)((0, TU.i)()), eU
      },
      yU = UU => !(0, lU.m)() || UU === EU,
      iU = () => {
        NU.reset()
      },
      gU = () => {
        const UU = FU.e.get("activeInputDevice"),
          jU = "gamepad" === UU ? uU.f.getActivePad() : null;
        return {
          device: UU,
          inGame: (0, KU.C)(),
          padMovesMouse: null !== jU && (0, qU.f)(jU.id)
        }
      },
      QU = UU => {
        document.pointerLockElement ? rU = null : (rU ??= {
          x: 0,
          y: 0
        }, rU.x = UU.clientX, rU.y = UU.clientY)
      },
      CU = () => {
        const UU = new aU.b,
          jU = jU => {
            UU.reset(), hU = !1, (0, lU.q)(jU)
          },
          eU = UU => {
            if (UU.isTrusted) {
              if (UU instanceof KeyboardEvent) {
                if ((0, lU.p)(UU), !RU(UU)) return;
                BU = !0
              }
              if (UU instanceof PointerEvent && "touch" === UU.pointerType) return rU = null, void jU("touch");
              UU instanceof PointerEvent && (QU(UU), YU = !0), ("pointerdown" !== UU.type || (UU => {
                let {
                  device: jU,
                  inGame: eU,
                  padMovesMouse: nU
                } = UU;
                return !("gamepad" === jU && nU && eU)
              })(gU())) && jU("keyboardMouse")
            }
          },
          nU = UU => {
            UU.isTrusted && (rU = null, jU("touch"))
          },
          pU = UU => {
            UU.isTrusted && "touch" !== UU.pointerType && !UU.relatedTarget && (rU = null)
          },
          KU = eU => {
            if (!eU.isTrusted || "touch" === eU.pointerType) return;
            QU(eU);
            const nU = eU.movementX || 0,
              OU = eU.movementY || 0;
            if (0 === nU && 0 === OU) return;
            if (YU = !0, cU(!1), "keyboardMouse" === FU.e.get("activeInputDevice")) return;
            const pU = NU.isHolding(eU.timeStamp),
              KU = gU(),
              TU = (UU => {
                let {
                  device: jU,
                  inGame: eU,
                  padMovesMouse: nU,
                  padHolding: FU
                } = UU;
                return ("gamepad" !== jU || !nU) && "keyboardMouse" !== jU && (eU || !FU)
              })({
                ...KU,
                inGame: KU.inGame && (0, wU.i)(),
                padHolding: pU
              });
            TU && UU.add(nU, OU, eU.timeStamp) && (jU("keyboardMouse"), hU = NU.isStickOffRest())
          },
          TU = UU => {
            cU("gamepad" === UU)
          },
          qU = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", eU, qU), window.addEventListener("pointerdown", eU, qU), window.addEventListener("wheel", eU, qU), window.addEventListener("touchstart", nU, qU), window.addEventListener("pointermove", KU, qU), window.addEventListener("pointerout", pU, qU);
        const uU = OU.m.subscribe("appManagerUpdated|activeInputDevice", TU);
        return TU(FU.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", eU, qU), window.removeEventListener("pointerdown", eU, qU), window.removeEventListener("wheel", eU, qU), window.removeEventListener("touchstart", nU, qU), window.removeEventListener("pointermove", KU, qU), window.removeEventListener("pointerout", pU, qU), rU = null, OU.m.unsubscribe(uU), cU(!1)
        }
      },
      mU = () => {
        const [UU, jU] = (0, nU.useState)(TU.i);
        return (0, pU.f)(TU.c, (() => {
          jU((0, TU.i)())
        })), (0, pU.f)(uU.c, (() => {
          jU((0, TU.i)())
        })), UU
      }
  },
  12304: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      c: () => FU
    });
    const nU = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      FU = UU => nU.includes(UU)
  },
  12335: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU,
      i: () => qU,
      j: () => TU,
      n: () => KU
    });
    var nU = eU(15),
      FU = eU(2228),
      OU = eU(2436);
    const pU = new Map,
      KU = (UU, jU) => (pU.has(UU) && console.warn(`Gameplay blocker "${UU}" registered twice; the newer one replaces it.`), pU.set(UU, jU), () => {
        pU.get(UU) === jU && pU.delete(UU)
      }),
      TU = () => (0, OU.g)(document.activeElement),
      wU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [jU, eU] of pU)
          if (!UU.includes(jU) && eU()) return jU;
        return null
      },
      qU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === nU.e.get("gameState") && (!(0, FU.s)() && (!TU() && null === wU(UU)))
      }
  },
  13052: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU
    });
    var nU = eU(15),
      FU = eU(3087),
      OU = eU(1853),
      pU = eU(1908),
      KU = eU(6840);
    const TU = async () => {
      if ((0, pU.m)()) {
        if (!0 !== await OU.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== nU.e.get("gameState")) return
      }
      const UU = await (0, KU.d)();
      "stay" !== UU && "inGame" === nU.e.get("gameState") && ("save" === UU && (0, KU.g)(), (0, FU.f)())
    }
  },
  12264: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => uU,
      E: () => tU,
      F: () => EU,
      J: () => HU,
      N: () => zU,
      R: () => aU,
      U: () => wU,
      Y: () => AU,
      Z: () => lU,
      _: () => FU,
      b: () => ZU,
      cb: () => nU,
      d: () => oU,
      gb: () => RU,
      h: () => qU,
      j: () => TU,
      kb: () => XU,
      l: () => KU,
      m: () => SU,
      nb: () => BU,
      p: () => fU,
      rb: () => DU,
      t: () => LU,
      w: () => OU
    });
    const nU = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      FU = nU.length,
      OU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(FU).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: UU
        }
      },
      pU = Object.fromEntries(nU.map(((UU, jU) => [UU, jU]))),
      KU = UU => pU[UU],
      TU = function(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const nU = Math.hypot(UU.x, UU.y);
        if (nU <= jU) return {
          x: 0,
          y: 0
        };
        const FU = Math.min(1, (nU - jU) / Math.max(1e-4, eU - jU));
        return {
          x: UU.x / nU * FU,
          y: UU.y / nU * FU
        }
      },
      wU = ["exponential", "linear", "boost"],
      qU = (UU, jU) => {
        const eU = Math.hypot(UU.x, UU.y);
        if (0 === eU) return {
          x: 0,
          y: 0
        };
        const nU = ((UU, jU) => {
          const eU = Math.max(0, Math.min(1, UU));
          return "linear" === jU ? eU : eU * eU
        })(eU, jU);
        return {
          x: UU.x / eU * nU,
          y: UU.y / eU * nU
        }
      },
      uU = .5,
      AU = .3,
      lU = .2,
      JU = KU("LT"),
      WU = KU("RT"),
      aU = UU => UU === JU || UU === WU,
      zU = (UU, jU) => {
        const eU = KU(jU);
        return aU(eU) ? UU[eU] > .35 : UU[eU] >= uU
      },
      fU = (UU, jU) => UU.map(((UU, eU) => aU(eU) ? jU[eU] ? UU > .35 : UU >= .55 : UU >= uU)),
      tU = ["Up", "Down", "Left", "Right"],
      HU = UU => tU.includes(UU),
      DU = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(UU.x, UU.y) < jU ? null : Math.abs(UU.x) > Math.abs(UU.y) ? UU.x > 0 ? "Right" : "Left" : UU.y > 0 ? "Down" : "Up"
      },
      RU = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      LU = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      SU = ["default", "slow", "off"],
      cU = 800,
      NU = 250,
      XU = (UU, jU) => "off" === jU ? null : "slow" === jU ? {
        initialDelayMs: Math.max(UU.initialDelayMs, cU),
        intervalMs: Math.max(UU.intervalMs, NU)
      } : UU;
    class oU {
      constructor(UU) {
        this.readTiming = UU, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(UU, jU) {
        return UU ? this.held ? !!(this.timing && jU >= this.nextFireMs) && (this.nextFireMs = jU + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = jU + (null !== (eU = null === (nU = this.timing) || void 0 === nU ? void 0 : nU.initialDelayMs) && void 0 !== eU ? eU : 0), !0) : (this.held = !1, !1);
        var eU, nU
      }
      reset() {
        this.held = !1
      }
    }
    const EU = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      BU = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class ZU {
      constructor(UU) {
        this.timer = UU, this.direction = null
      }
      update(UU, jU) {
        return UU !== this.direction && (this.timer.reset(), this.direction = UU), this.timer.update(null !== UU, jU) ? UU : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12853: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => OU
    });
    let nU = -1 / 0;
    const FU = () => {
        nU = performance.now()
      },
      OU = UU => performance.now() - nU < UU
  },
  12807: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      f: () => OU
    });
    var nU = eU(12298),
      FU = eU(12264);
    const OU = UU => (0, FU.kb)(UU, (0, nU.e)().buttonRepeat),
      pU = UU => new FU.d((() => OU(UU)))
  },
  12313: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      g: () => OU,
      k: () => KU
    });
    var nU = eU(22),
      FU = eU(12298);
    const OU = (UU, jU) => "OpenShop" === UU ? "shop" === jU : "OpenLobbyLeaderboard" !== UU || "leaderboard" === jU;
    let pU = !1;
    const KU = UU => {
        UU !== pU && (pU = UU, nU.m.Au(FU.c, (0, FU.e)()))
      },
      TU = () => ((UU, jU) => "shop" === UU && jU ? "shop" : "leaderboard")((0, FU.e)().leaderboardButton, pU)
  },
  12308: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => KU,
      F: () => DU,
      I: () => AU,
      J: () => lU,
      K: () => uU,
      O: () => HU,
      Q: () => wU,
      R: () => zU,
      S: () => NU,
      V: () => tU,
      Z: () => WU,
      ab: () => aU,
      b: () => YU,
      c: () => GU,
      d: () => XU,
      db: () => JU,
      e: () => pU,
      gb: () => fU,
      h: () => cU,
      k: () => LU,
      kb: () => BU,
      mb: () => OU,
      o: () => ZU,
      pb: () => RU,
      rb: () => IU,
      s: () => rU,
      v: () => qU,
      vb: () => SU,
      z: () => TU
    });
    var nU = eU(12296),
      FU = eU(12264);
    const OU = {
        min: 25,
        max: 500,
        step: 5
      },
      pU = {
        min: 25,
        max: 100,
        step: 5
      },
      KU = {
        min: 0,
        max: .4,
        step: .01
      },
      TU = {
        min: 25,
        max: 300,
        step: 5
      },
      wU = {
        min: .5,
        max: 6,
        step: .1
      },
      qU = (UU, jU) => {
        if (!Number.isFinite(UU)) return jU.min;
        const eU = jU.min + Math.round((UU - jU.min) / jU.step) * jU.step,
          nU = Math.min(jU.max, Math.max(jU.min, eU));
        return Math.round(1e3 * nU) / 1e3
      },
      uU = UU => `${Math.round(UU)}%`,
      AU = UU => uU(100 * UU),
      lU = UU => `${UU.toFixed(1)}\xd7`,
      JU = [{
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
      WU = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      aU = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      zU = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      fU = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      tU = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      HU = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      DU = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      RU = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      LU = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      SU = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      cU = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      NU = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      XU = {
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
      oU = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      EU = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      BU = nU.e.map((UU => {
        let {
          group: jU,
          actions: eU
        } = UU;
        const nU = eU.map((UU => ({
          kind: "action",
          action: UU
        })));
        return {
          titleKey: oU[jU],
          rows: "gameplay" === jU ? [...EU, ...nU] : nU
        }
      })),
      ZU = FU.cb.filter((UU => "Home" !== UU)),
      rU = 1e4;
    class YU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = UU, this.openButton = jU, this.accepts = eU, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(UU, jU) {
        var eU;
        this.updateIgnored(UU, jU);
        const nU = jU - (null !== (eU = this.startMs) && void 0 !== eU ? eU : jU) >= 250;
        for (const FU of ZU)
          if (FU !== this.cancelButton && nU && !this.ignoredUntilMs.has(FU) && UU.wasPressed(FU) && this.accepts(FU)) return {
            kind: "bind",
            button: FU
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (UU.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = jU
        }
        return null === this.cancelDownAtMs ? null : UU.isHeld(this.cancelButton) && jU - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : UU.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(UU) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (UU - this.cancelDownAtMs) / 700)
      }
      updateIgnored(UU, jU) {
        if (null === this.startMs) {
          this.startMs = jU;
          for (const jU of ZU) UU.isDown(jU) && this.ignoredUntilMs.set(jU, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, jU + 250)
        }
        for (const [eU, nU] of this.ignoredUntilMs) {
          const FU = UU.isDown(eU);
          nU === 1 / 0 ? FU || eU !== this.openButton ? FU || this.ignoredUntilMs.delete(eU) : this.ignoredUntilMs.set(eU, jU + 250) : jU >= nU ? this.ignoredUntilMs.delete(eU) : FU && this.ignoredUntilMs.set(eU, 1 / 0)
        }
      }
    }
    const IU = 6e3;
    class GU {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(UU, jU) {
        let {
          pressed: eU,
          held: nU
        } = UU;
        if (eU) {
          const UU = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== UU && jU - UU < 1500 ? [...this.pressesAtMs, jU] : [jU], this.pressesAtMs.length >= 3) return 1
        }
        return nU ? (this.downAtMs ??= jU, Math.min(1, (jU - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12894: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => lU,
      e: () => AU,
      i: () => FU.j,
      m: () => FU.l,
      n: () => FU.n,
      p: () => FU.r
    });
    var nU = eU(3258),
      FU = eU(1637);
    const OU = UU => {
        const jU = [];
        let eU = UU;
        for (; eU && eU !== document.body;) {
          const UU = getComputedStyle(eU).zIndex;
          "auto" !== UU && jU.push(Number(UU) || 0), eU = eU.parentElement
        }
        return jU.reverse()
      },
      pU = (UU, jU) => {
        const eU = ((UU, jU) => {
          const eU = Math.max(UU.length, jU.length);
          for (let OU = 0; OU < eU; OU++) {
            var nU, FU;
            const eU = (null !== (nU = UU[OU]) && void 0 !== nU ? nU : 0) - (null !== (FU = jU[OU]) && void 0 !== FU ? FU : 0);
            if (0 !== eU) return eU
          }
          return 0
        })(OU(UU), OU(jU));
        if (0 !== eU) return eU > 0;
        if (UU.contains(jU)) return !1;
        if (jU.contains(UU)) return !0;
        const nU = UU.compareDocumentPosition(jU);
        return !!(nU & Node.DOCUMENT_POSITION_PRECEDING) || !(nU & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      KU = (UU, jU) => {
        var eU;
        return null !== (eU = pU(UU.root, jU.root)) && void 0 !== eU ? eU : UU.order > jU.order
      },
      TU = (UU, jU) => jU.some((jU => !jU.contains(UU) && !UU.contains(jU) && !0 === pU(jU, UU)));
    let wU = null,
      qU = null,
      uU = -1;
    const AU = () => {
        var UU;
        const jU = null === (UU = document.timeline) || void 0 === UU ? void 0 : UU.currentTime,
          eU = "number" === typeof jU ? jU : null;
        if (null !== eU && eU === qU && uU === (0, FU.d)()) return wU;
        let OU = null;
        const pU = [],
          AU = [...document.querySelectorAll("[data-pad-covers]")].filter(nU.q);
        for (const wU of (0, FU.f)()) {
          const UU = wU.getRoot(),
            jU = !!UU && (0, nU.q)(UU) && !TU(UU, AU);
          if (wU.shown && !jU && pU.push(wU), wU.shown = jU, !UU || !jU) continue;
          const eU = {
            layer: wU,
            root: UU,
            order: wU.order
          };
          OU && !KU(eU, OU) || (OU = eU)
        }
        wU = OU, qU = eU, uU = (0, FU.d)();
        for (const nU of pU)(0, FU.g)(nU);
        return wU
      },
      lU = () => {
        const UU = AU();
        return !(null === UU || void 0 === UU || !UU.layer.close) && (UU.layer.close(), qU = null, !0)
      }
  },
  13028: (UU, jU, eU) => {
    function nU(UU, jU) {
      return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(jU * UU.length))]
    }

    function FU(UU) {
      return UU.toFixed(1)
    }
    eU.d(jU, {
      c: () => FU,
      d: () => nU
    })
  },
  12898: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      d: () => FU
    });
    var nU = eU(22);
    const FU = "localBlockBroken";

    function OU() {
      return {
        onPlayerChangeBlock(UU, jU, eU, OU, pU, KU) {
          "Air" === KU && nU.m.Au(FU)
        }
      }
    }
  },
  12889: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    var nU = eU(1595);

    function FU(UU, jU) {
      var eU, FU;
      try {
        const eU = (0, nU.c)();
        if ("function" === typeof eU) {
          const nU = new eU(UU, jU);
          if (nU.type === UU) return nU
        }
      } catch {}
      const OU = document.createEvent("Event");
      return OU.initEvent(UU, null !== (eU = null === jU || void 0 === jU ? void 0 : jU.bubbles) && void 0 !== eU && eU, null !== (FU = null === jU || void 0 === jU ? void 0 : jU.cancelable) && void 0 !== FU && FU), OU
    }
  },
  13095: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU,
      g: () => pU,
      k: () => KU,
      m: () => TU
    });
    var nU = eU(22);
    const FU = "touchSprintChanged";
    let OU = !0;

    function pU() {
      return OU
    }

    function KU(UU) {
      UU !== OU && (OU = UU, nU.m.Au(FU, UU))
    }

    function TU(UU, jU) {
      return null !== UU && null !== jU && UU > jU
    }
  },
  12348: (UU, jU, eU) => {
    var nU = {
      "./nintendo/A.svg": 12356,
      "./nintendo/B.svg": 12358,
      "./nintendo/Down.svg": 12360,
      "./nintendo/Home.svg": 12364,
      "./nintendo/LB.svg": 12370,
      "./nintendo/LS.svg": 12372,
      "./nintendo/LT.svg": 12380,
      "./nintendo/Left.svg": 12383,
      "./nintendo/LeftStick.svg": 12387,
      "./nintendo/Menu.svg": 12392,
      "./nintendo/RB.svg": 12396,
      "./nintendo/RS.svg": 12399,
      "./nintendo/RT.svg": 12408,
      "./nintendo/Right.svg": 12410,
      "./nintendo/RightStick.svg": 12417,
      "./nintendo/Up.svg": 12421,
      "./nintendo/View.svg": 12428,
      "./nintendo/X.svg": 12434,
      "./nintendo/Y.svg": 12442,
      "./playstation/A.svg": 12445,
      "./playstation/B.svg": 12448,
      "./playstation/Down.svg": 12451,
      "./playstation/Home.svg": 12458,
      "./playstation/LB.svg": 12460,
      "./playstation/LS.svg": 12468,
      "./playstation/LT.svg": 12474,
      "./playstation/Left.svg": 12481,
      "./playstation/LeftStick.svg": 12488,
      "./playstation/Menu.svg": 12497,
      "./playstation/RB.svg": 12502,
      "./playstation/RS.svg": 12511,
      "./playstation/RT.svg": 12520,
      "./playstation/Right.svg": 12525,
      "./playstation/RightStick.svg": 12528,
      "./playstation/Up.svg": 12537,
      "./playstation/View.svg": 12544,
      "./playstation/X.svg": 12551,
      "./playstation/Y.svg": 12558,
      "./steamdeck/A.svg": 12566,
      "./steamdeck/B.svg": 12575,
      "./steamdeck/Down.svg": 12579,
      "./steamdeck/Home.svg": 12584,
      "./steamdeck/LB.svg": 12590,
      "./steamdeck/LS.svg": 12593,
      "./steamdeck/LT.svg": 12596,
      "./steamdeck/Left.svg": 12601,
      "./steamdeck/LeftStick.svg": 12608,
      "./steamdeck/Menu.svg": 12617,
      "./steamdeck/RB.svg": 12621,
      "./steamdeck/RS.svg": 12624,
      "./steamdeck/RT.svg": 12631,
      "./steamdeck/Right.svg": 12636,
      "./steamdeck/RightStick.svg": 12638,
      "./steamdeck/Up.svg": 12646,
      "./steamdeck/View.svg": 12652,
      "./steamdeck/X.svg": 12661,
      "./steamdeck/Y.svg": 12670,
      "./xbox/A.svg": 12679,
      "./xbox/B.svg": 12687,
      "./xbox/Down.svg": 12689,
      "./xbox/Home.svg": 12697,
      "./xbox/LB.svg": 12701,
      "./xbox/LS.svg": 12710,
      "./xbox/LT.svg": 12712,
      "./xbox/Left.svg": 12714,
      "./xbox/LeftStick.svg": 12719,
      "./xbox/Menu.svg": 12725,
      "./xbox/RB.svg": 12733,
      "./xbox/RS.svg": 12740,
      "./xbox/RT.svg": 12749,
      "./xbox/Right.svg": 12756,
      "./xbox/RightStick.svg": 12764,
      "./xbox/Up.svg": 12773,
      "./xbox/View.svg": 12782,
      "./xbox/X.svg": 12785,
      "./xbox/Y.svg": 12791
    };

    function FU(UU) {
      var jU = OU(UU);
      return eU(jU)
    }

    function OU(UU) {
      if (!eU.o(nU, UU)) {
        var jU = new Error("Cannot find module '" + UU + "'");
        throw jU.code = "MODULE_NOT_FOUND", jU
      }
      return nU[UU]
    }
    FU.keys = function() {
      return Object.keys(nU)
    }, FU.resolve = OU, UU.exports = FU, FU.id = 12348
  },
  12356: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12358: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12360: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12364: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12370: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12372: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12380: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12383: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12387: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12392: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12396: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12399: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12408: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12410: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12417: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12421: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12428: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12434: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12442: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12445: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12448: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12451: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12458: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12460: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12468: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12474: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12481: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12488: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12497: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12502: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12511: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12520: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12525: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12528: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12537: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12544: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12551: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12558: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12566: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12575: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12579: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12584: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12590: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12593: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12596: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12601: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12608: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12617: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12621: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12624: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12631: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12636: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12638: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12646: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12652: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12661: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12670: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12679: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12687: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12689: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12697: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12701: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12710: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12712: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12714: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12719: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12725: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12733: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12740: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12749: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12756: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12764: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12773: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12782: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12785: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12791: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);