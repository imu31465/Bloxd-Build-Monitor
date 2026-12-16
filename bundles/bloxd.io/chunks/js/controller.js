export const id = 38;
export const ids = [38];
export const modules = {
  12047: (ww, Pw, Uw) => {
    function Fw(ww) {
      return !(!ww.lobbyLeaderboardInfo && !ww.lobbyManage)
    }
    Uw.d(Pw, {
      b: () => Fw
    })
  },
  12080: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      f: () => uw,
      h: () => jw,
      l: () => ow
    });
    var Fw = Uw(2654);

    function Dw() {
      var ww, Pw;
      return null !== (ww = null === (Pw = Fw.b.get("_spectatorHud")) || void 0 === Pw ? void 0 : Pw.watchingId) && void 0 !== ww ? ww : null
    }

    function uw() {
      return null !== Dw()
    }

    function jw(ww) {
      return function() {
        uw() || ww(...arguments)
      }
    }

    function pw(ww, Pw) {
      if (null === ww || void 0 === ww) return !1;
      const Uw = Dw();
      return null === Uw ? Pw(ww) : `${ww}` === `${Uw}`
    }

    function ow(ww) {
      let Pw = Dw();
      return Fw.b.subscribe("_spectatorHud", (() => {
        const Uw = Dw();
        Uw !== Pw && (Pw = Uw, ww(Uw))
      }))
    }
  },
  11548: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      d: () => Dw,
      e: () => uw,
      i: () => ew,
      m: () => tw,
      p: () => Lw,
      q: () => pw,
      r: () => Fw,
      u: () => Qw,
      w: () => hw
    });
    const Fw = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Dw = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Fw
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      uw = {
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
      jw = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      pw = ww => {
        var Pw;
        return null !== (Pw = jw.find((Pw => Pw.includes(ww)))) && void 0 !== Pw ? Pw : [ww]
      },
      ow = Object.fromEntries(Dw.flatMap((ww => {
        let {
          group: Pw,
          actions: Uw
        } = ww;
        return Uw.map((ww => [ww, Pw]))
      }))),
      Lw = ww => ow[ww],
      Kw = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      tw = ww => {
        var Pw;
        return [Lw(ww), ...null !== (Pw = Kw[ww]) && void 0 !== Pw ? Pw : []]
      },
      ew = new Set(["menu", "inventory", "keyboard"]),
      Qw = {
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
      hw = new Set(["forward", "backward", "left", "right"])
  },
  11546: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => nw,
      D: () => qw,
      H: () => Kw,
      L: () => Hw,
      P: () => fw,
      b: () => Ww,
      c: () => aw,
      e: () => ew,
      f: () => Qw,
      j: () => zw,
      l: () => mw,
      n: () => Mw,
      q: () => sw,
      u: () => Bw,
      y: () => dw
    });
    var Fw = Uw(11548),
      Dw = Uw(11555),
      uw = Uw(11520),
      jw = Uw(11572);
    const pw = ww => {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = Fw.c.find((Pw => {
          let [Uw] = Pw;
          return Uw === ww
        }))) || void 0 === Uw ? void 0 : Uw[1]) && void 0 !== Pw ? Pw : ww
      },
      ow = (ww, Pw) => {
        var Uw;
        const Dw = pw(Pw);
        return null !== (Uw = ww[Dw]) && void 0 !== Uw ? Uw : Fw.e[Dw]
      },
      Lw = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ww => {
        let [Pw, Uw] = ww;
        return [
          [Pw, Uw],
          [Uw, Pw]
        ]
      }))),
      Kw = (ww, Pw) => null !== ww && void 0 !== ww ? ww : "nintendo" === Pw,
      tw = ww => Kw((0, Dw.k)().swapConfirmBack, (0, Dw.o)()) && Lw.get(ww) || ww,
      ew = ww => ow((0, Dw.k)().bindings, tw(ww)),
      Qw = ww => Fw.e[pw(tw(ww))],
      hw = Object.keys(Fw.e),
      Ew = ww => "gameplay" === (0, Fw.p)(ww) ? ["gameplay"] : (0, Fw.m)(ww),
      Zw = (ww, Pw) => {
        const Uw = Ew(Pw);
        return Ew(ww).some((ww => Uw.includes(ww)))
      },
      gw = (ww, Pw, Uw) => {
        const Dw = ow(ww, Pw),
          jw = new Set((0, Fw.q)(Pw)),
          Lw = [...jw];
        for (let Fw = Lw.pop(); Fw; Fw = Lw.pop())
          for (const Pw of hw) {
            const uw = ow(ww, Pw);
            jw.has(Pw) || uw !== Uw && uw !== Dw || !Zw(Fw, Pw) || (jw.add(Pw), Lw.push(Pw))
          }
        const Kw = {
          ...ww
        };
        for (const tw of jw) {
          const Pw = ow(ww, tw) === Dw ? Uw : Dw,
            jw = (0, Fw.m)(tw).some((ww => Fw.i.has(ww)));
          if ((0, uw.R)(Pw) && jw) return null;
          Kw[pw(tw)] = Pw
        }
        for (const uw of Object.keys(Kw)) Kw[uw] === Fw.e[uw] && delete Kw[uw];
        return Kw
      },
      Ww = (ww, Pw) => null !== gw((0, Dw.k)().bindings, tw(ww), Pw),
      nw = (ww, Pw) => {
        if (ew(ww) === Pw) return !0;
        const Uw = gw((0, Dw.k)().bindings, tw(ww), Pw);
        return !!Uw && ((0, Dw.q)({
          bindings: Uw
        }), !0)
      },
      sw = (ww, Pw) => {
        const Uw = (0, Fw.q)(Pw);
        return hw.filter((Pw => pw(Pw) === Pw && !Uw.includes(Pw) && ow(ww, tw(Pw)) !== ew(Pw)))
      },
      aw = ["southpaw", "triggersSwapped"],
      Aw = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      lw = ww => Object.keys(Aw[ww]),
      dw = (ww, Pw) => "southpaw" === ww ? Pw.swapSticks : lw(ww).every((Uw => ow(Pw.bindings, Uw) === Aw[ww][Uw])),
      Hw = (ww, Pw) => {
        const Uw = (0, Dw.k)();
        let uw = Uw.bindings;
        for (const Dw of lw(ww)) {
          const Uw = Pw ? Aw[ww][Dw] : Fw.e[Dw];
          if (uw = gw(uw, Dw, Uw), !uw) return !1
        }
        return (0, Dw.q)({
          swapSticks: "southpaw" === ww ? Pw : Uw.swapSticks,
          bindings: uw
        }), !0
      },
      qw = () => {
        (0, Dw.q)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Mw = () => (0, Dw.k)().swapSticks ? "RightStick" : "LeftStick",
      mw = () => (0, Dw.k)().swapSticks ? "LeftStick" : "RightStick",
      fw = ww => (0, Dw.k)().swapSticks && (0, uw.R)(ww),
      Bw = ww => fw(ww) ? Mw() : mw(),
      zw = ww => {
        if (Fw.w.has(ww)) return Mw();
        const Pw = Fw.u[ww];
        return Pw && ("leaderboard" !== Pw || (0, jw.h)(ww, (0, jw.d)())) ? ew(Pw) : null
      }
  },
  11505: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      ControllerCategory: () => ap,
      ControllerGlyph: () => AD,
      ControllerRoot: () => nj,
      PadLobbyShortcuts: () => xj,
      PadSneakChip: () => qj,
      PadTooltip: () => mj,
      attachPressToContinue: () => Tj,
      getBoundButton: () => Kw.e,
      getControllerSettings: () => ew.k,
      getGlyphForNoaAction: () => Kw.j,
      getInventoryCursorState: () => lp,
      getMenuShortcutButton: () => bU,
      getPadGlyphIconName: () => lj,
      getPadGlyphIconUrl: () => dj,
      getPadRepeatTiming: () => Ew.e,
      handOverPadFocus: () => Hp,
      hasActivePad: () => Ap,
      isPadSteppingSlots: () => dp
    });
    const Fw = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Dw = Uw(1527),
      uw = Uw(1885),
      jw = Uw(11512),
      pw = Uw(97),
      ow = Uw(18),
      Lw = Uw(25),
      Kw = Uw(11546),
      tw = Uw(11577),
      ew = Uw(11555),
      Qw = Uw(11579),
      hw = Uw(11520),
      Ew = Uw(12008),
      Zw = Uw(12011),
      gw = Uw(2274);
    const Ww = (ww, Pw, Uw) => Math.max(Pw, Math.min(Uw, ww)),
      nw = ww => Math.min(ww.width, ww.height) / 720,
      sw = ww => Math.max(.15, ww);
    class aw {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ww, Pw) {
        const Uw = Math.hypot(ww.x, ww.y) >= (ww => Math.max(.3, ww))(Pw);
        return this.locked ? (this.locked = Uw, !1) : Uw
      }
    }
    const Aw = (ww, Pw) => {
        const Uw = Ww(Pw.dtMs, 0, 100),
          Fw = Uw / 1e3,
          Dw = nw(Pw.viewport) * (Pw.cursorSpeedPercent / 100),
          uw = (0, hw.l)(Pw.stick, sw(Pw.moveDeadzone)),
          jw = Math.hypot(uw.x, uw.y),
          pw = ((ww, Pw, Uw) => {
            if (Pw < .3) return 0;
            const Fw = Uw / 350;
            return Pw >= .85 ? Math.min(1, ww + Fw) : Math.max(0, ww - Fw)
          })(ww.speedRamp, jw, Uw);
        let ow = ww.x,
          Lw = ww.y;
        if (jw > 0) {
          const ww = .45 + .55 * pw,
            Uw = Pw.context.overInteractive ? .45 : 1,
            Kw = 1400 * (ww => {
              const Pw = Ww(ww, 0, 1);
              return .3 * Pw + .7 * Pw * Pw
            })(jw) * Dw * ww * Uw;
          ow += uw.x / jw * Kw * Fw, Lw += uw.y / jw * Kw * Fw
        }
        const Kw = Math.hypot(Pw.dpad.x, Pw.dpad.y);
        if (Kw > 0) {
          const ww = 500 * Dw;
          ow += Pw.dpad.x / Kw * ww * Fw, Lw += Pw.dpad.y / Kw * ww * Fw
        }
        const tw = Pw.context.magnetTarget;
        if (tw && jw < .3 && 0 === Kw) {
          const ww = ((ww, Pw, Uw, Fw, Dw) => {
            const uw = Pw.x - ww.x,
              jw = Pw.y - ww.y,
              pw = Math.hypot(uw, jw);
            if (0 === pw) return {
              x: 0,
              y: 0
            };
            const ow = Math.min(pw, Dw * (1 - Fw / .3));
            let Lw = uw / pw * ow,
              Kw = jw / pw * ow;
            if (Fw > 0) {
              const ww = Uw.x / Fw,
                Pw = Uw.y / Fw,
                Dw = Lw * ww + Kw * Pw;
              Dw < 0 && (Lw -= Dw * ww, Kw -= Dw * Pw)
            }
            return {
              x: Lw,
              y: Kw
            }
          })({
            x: ow,
            y: Lw
          }, tw, uw, jw, 120 * nw(Pw.viewport) * Fw);
          ow += ww.x, Lw += ww.y
        }
        return {
          x: Ww(ow, 0, Math.max(0, Pw.viewport.width - 1)),
          y: Ww(Lw, 0, Math.max(0, Pw.viewport.height - 1)),
          speedRamp: pw
        }
      },
      lw = ww => {
        const Pw = (0, hw.l)(ww, .2);
        return 0 !== Pw.x || 0 !== Pw.y
      },
      dw = (ww, Pw) => {
        const Uw = (0, hw.l)(ww, .2),
          Fw = Math.hypot(Uw.x, Uw.y);
        if (0 === Fw) return {
          x: 0,
          y: 0
        };
        const Dw = Fw * Fw * 1600,
          uw = Ww(Pw, 0, 100) / 1e3;
        return {
          x: Uw.x / Fw * Dw * uw,
          y: Uw.y / Fw * Dw * uw
        }
      },
      Hw = (ww, Pw) => "y" === Pw ? ww.scrollHeight > ww.clientHeight + 1 : ww.scrollWidth > ww.clientWidth + 1,
      qw = (ww, Pw) => {
        if (!Hw(ww, Pw)) return !1;
        const Uw = getComputedStyle(ww),
          Fw = "y" === Pw ? Uw.overflowY : Uw.overflowX;
        return "auto" === Fw || "scroll" === Fw
      },
      Mw = (ww, Pw, Uw) => {
        for (let uw = ww instanceof HTMLElement ? ww : null !== (Fw = null === ww || void 0 === ww ? void 0 : ww.parentElement) && void 0 !== Fw ? Fw : null; uw; uw = uw.parentElement) {
          var Fw;
          if (qw(uw, Pw)) return uw;
          if (uw === Uw) return null
        }
        if (Uw) return null;
        const Dw = document.scrollingElement;
        return Dw instanceof HTMLElement && Hw(Dw, Pw) ? Dw : null
      },
      mw = new WeakMap,
      fw = (ww, Pw) => {
        const Uw = performance.now(),
          Fw = mw.get(ww);
        if (Fw && Fw.axis === Pw && Uw - Fw.atMs < 500 && (!Fw.container || Fw.container.isConnected)) return Fw.container;
        const Dw = Bw(ww, Pw);
        return mw.set(ww, {
          axis: Pw,
          atMs: Uw,
          container: Dw
        }), Dw
      },
      Bw = (ww, Pw) => {
        let Uw = qw(ww, Pw) ? ww : null,
          Fw = Uw ? Uw.clientWidth * Uw.clientHeight : 0;
        for (const Dw of ww.querySelectorAll("*")) {
          const ww = Dw.clientWidth * Dw.clientHeight;
          ww > Fw && qw(Dw, Pw) && (Uw = Dw, Fw = ww)
        }
        return Uw
      },
      zw = (ww, Pw, Uw) => "y" === Pw ? Uw < 0 ? ww.scrollTop > 0 : ww.scrollTop + ww.clientHeight < ww.scrollHeight - 1 : Uw < 0 ? ww.scrollLeft > 0 : ww.scrollLeft + ww.clientWidth < ww.scrollWidth - 1,
      Yw = (ww, Pw, Uw) => {
        "y" === Pw ? ww.scrollBy({
          top: Uw,
          behavior: "instant"
        }) : ww.scrollBy({
          left: Uw,
          behavior: "instant"
        })
      },
      Sw = ww => {
        if (!ww || ww === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Pw = ww.getBoundingClientRect(),
          Uw = Math.max(0, Pw.left),
          Fw = Math.max(0, Pw.top);
        return new DOMRect(Uw, Fw, Math.min(window.innerWidth, Pw.right) - Uw, Math.min(window.innerHeight, Pw.bottom) - Fw)
      },
      iw = (ww, Pw) => ww.left < Pw.right && Pw.left < ww.right && ww.top < Pw.bottom && Pw.top < ww.bottom;
    var kw = Uw(76),
      xw = Uw(1390),
      Gw = Uw.n(xw),
      vw = Uw(1428);
    let Cw = 0,
      yw = !1;
    class Rw {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ww) {
        this.element = ww, this.shownKey = "", this.gap = null
      }
      show(ww) {
        const Pw = this.element;
        if (!Pw) return;
        const Uw = ww ? this.keepOnScreen(Pw, ww) : null,
          Fw = Uw ? `${Uw.left},${Uw.top},${Uw.width},${Uw.height}` : "";
        if (Fw === this.shownKey) return;
        const Dw = "" === this.shownKey;
        this.shownKey = Fw, Pw.classList.toggle("Visible", null !== Uw), Uw && (Pw.classList.toggle("Snap", Dw), Pw.style.width = `${Uw.width}px`, Pw.style.height = `${Uw.height}px`, Pw.style.transform = `translate(${Uw.left}px, ${Uw.top}px)`, Dw && (Pw.offsetWidth, Pw.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ww, Pw) {
        var Uw;
        const Fw = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!yw){yw=!0;const ww=document.createElement("div");ww.setAttribute("aria-hidden","true"),ww.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ww),new ResizeObserver((()=>{Cw++})).observe(ww)}return String(Cw)})()}`;
        (null === (Uw = this.gap) || void 0 === Uw ? void 0 : Uw.key) !== Fw && (this.gap = {
          px: parseFloat(getComputedStyle(ww).paddingLeft) || 0,
          key: Fw
        });
        const Dw = this.gap.px + 2,
          uw = Math.max(Pw.left, Dw),
          jw = Math.max(Pw.top, Dw),
          pw = Math.min(Pw.left + Pw.width, window.innerWidth - Dw),
          ow = Math.min(Pw.top + Pw.height, window.innerHeight - Dw);
        return pw <= uw || ow <= jw ? Pw : {
          left: uw,
          top: jw,
          width: pw - uw,
          height: ow - jw
        }
      }
    }
    const Ow = ww => {
      let {
        placer: Pw,
        className: Uw
      } = ww;
      const Fw = (0, kw.useCallback)((ww => {
        Pw.setElement(ww)
      }), [Pw]);
      return (0, vw.jsx)("div", {
        ref: Fw,
        className: Gw()("PadReticle", Uw),
        "aria-hidden": !0
      })
    };
    var Tw = Uw(12015);
    const Jw = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Vw = new class {
      constructor() {
        this.state = Jw, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ww) {
        if (Pw = this.state, Uw = ww, (Pw.visible || Uw.visible) && (Pw.visible !== Uw.visible || Pw.x !== Uw.x || Pw.y !== Uw.y || Pw.pressed !== Uw.pressed)) {
          var Pw, Uw;
          this.state = ww;
          for (const Pw of this.listeners) Pw(ww)
        }
      }
      hide() {
        this.set(Jw)
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
    };
    var rw = Uw(12024);
    const Iw = (ww, Pw) => {
        let {
          kind: Uw,
          holding: Fw,
          hasPress: Dw,
          hasBack: uw,
          slotHasItem: jw
        } = Pw;
        switch (ww) {
          case "primary":
            return "slot" === Uw ? "slotPrimary" : "recipe" === Uw || "button" === Uw ? Dw ? "pressPrimary" : "click" : "textField" === Uw ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Uw ? "slotSecondary" : "button" !== Uw && "recipe" !== Uw || !Dw ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Uw && jw ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Uw && jw && !Fw ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Fw ? "cancel" : uw ? "pressBack" : "close"
        }
      },
      Xw = ww => {
        const Pw = [];
        if (ww.hotbarPicking) return Pw.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Pw.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Pw;
        if (ww.holding) "slot" === ww.kind ? (Pw.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Pw.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ww.kind && Pw.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Pw.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Pw.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ww.openButtonCloses && Pw.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Uw;
          "slot" === ww.kind && ww.slotHasItem ? (Pw.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Pw.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Pw.push({
            actions: ["inventoryQuickMove"],
            labelKey: ww.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Pw.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Pw.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ww.kind && "recipe" !== ww.kind || !ww.pressHints ? "button" === ww.kind || "recipe" === ww.kind ? Pw.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ww.kind && Pw.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ww.pressHints.primary && Pw.push({
            actions: ["inventoryPrimary"],
            labelKey: ww.pressHints.primary
          }), ww.pressHints.secondary && Pw.push({
            actions: ["inventorySecondary"],
            labelKey: ww.pressHints.secondary
          }));
          const Fw = null === (Uw = ww.pressHints) || void 0 === Uw ? void 0 : Uw.back;
          Fw && Pw.push({
            actions: ["inventoryClose"],
            labelKey: Fw
          });
          const Dw = [];
          ww.openButtonCloses && Dw.push("inventory"), Fw || Dw.push("inventoryClose"), Dw.length > 0 && Pw.push({
            actions: Dw,
            labelKey: "inventoryClose"
          })
        }
        return Pw.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ww.hasCategories ? Pw.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ww.hasList && Pw.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Pw
      };
    var Nw = Uw(12026),
      bw = Uw(3184);
    class wP {
      constructor(ww) {
        this.probes = ww, this.byContainer = new Map, this.byParent = new Map
      }
      find(ww, Pw) {
        const Uw = Mw(ww, "y", Pw);
        if (!Uw) return null;
        let Fw = this.byContainer.get(Uw);
        return Fw || (this.probes.push({
          element: Uw,
          rect: DP(Uw.getBoundingClientRect())
        }), Fw = {
          container: Uw,
          box: Sw(Uw),
          group: FP(Uw)
        }, this.byContainer.set(Uw, Fw)), Fw
      }
      findForParent(ww, Pw) {
        let Uw = this.byParent.get(ww);
        return void 0 === Uw && (Uw = this.find(ww, Pw), this.byParent.set(ww, Uw)), Uw
      }
    }
    const PP = new WeakMap;
    let UP = 0;
    const FP = ww => {
        let Pw = PP.get(ww);
        return Pw || (Pw = "el:" + UP++, PP.set(ww, Pw)), Pw
      },
      DP = ww => ({
        left: ww.left,
        top: ww.top,
        width: ww.width,
        height: ww.height
      }),
      uP = ww => ww.width > 0 && ww.height > 0,
      jP = (ww, Pw) => uP(ww) && ww.left + ww.width > 0 && ww.top + ww.height > 0 && ww.left < Pw.width && ww.top < Pw.height,
      pP = (ww, Pw, Uw) => {
        const Fw = ww.top + ww.height / 2;
        return jP(ww, Pw) && (!Uw || Fw >= Uw.top && Fw <= Uw.bottom)
      },
      oP = ww => ({
        x: ww.left + ww.width / 2,
        y: ww.top + ww.height / 2
      }),
      LP = (ww, Pw, Uw) => ww < 0 ? Uw >= 0 ? 0 : Pw - 1 : ((ww + Uw) % Pw + Pw) % Pw,
      KP = ww => "Left" === ww || "Right" === ww,
      tP = (ww, Pw, Uw) => {
        const Fw = KP(Uw),
          Dw = Fw ? ww.top : ww.left,
          uw = Fw ? ww.height : ww.width,
          jw = Fw ? Pw.top : Pw.left,
          pw = Fw ? Pw.height : Pw.width,
          ow = Math.max(0, Math.max(jw - (Dw + uw), Dw - (jw + pw)));
        return uw > 1.5 * pw ? {
          gap: ow,
          offset: Math.max(0, jw - Dw) + .1 * Math.max(0, Dw - jw)
        } : {
          gap: ow,
          offset: Math.abs(jw + pw / 2 - (Dw + uw / 2))
        }
      },
      eP = (ww, Pw, Uw) => {
        const Fw = ((ww, Pw, Uw) => {
          const Fw = oP(ww),
            Dw = oP(Pw),
            uw = KP(Uw) ? Math.min(ww.width, Pw.width) / 4 : Math.min(ww.height, Pw.height) / 4;
          switch (Uw) {
            case "Right":
              return Dw.x - Fw.x >= uw ? Math.max(0, Pw.left - (ww.left + ww.width)) : null;
            case "Left":
              return Fw.x - Dw.x >= uw ? Math.max(0, ww.left - (Pw.left + Pw.width)) : null;
            case "Down":
              return Dw.y - Fw.y >= uw ? Math.max(0, Pw.top - (ww.top + ww.height)) : null;
            case "Up":
              return Fw.y - Dw.y >= uw ? Math.max(0, ww.top - (Pw.top + Pw.height)) : null
          }
        })(ww, Pw, Uw);
        if (null === Fw) return null;
        const Dw = tP(ww, Pw, Uw);
        return Fw + 3 * Dw.gap + .5 * Dw.offset
      },
      QP = (ww, Pw) => Pw.visible || null !== Pw.scrollGroup && Pw.scrollGroup === ww.scrollGroup,
      hP = (ww, Pw, Uw, Fw) => {
        let Dw = null,
          uw = 1 / 0;
        for (const jw of Pw) {
          if (jw.key === ww.key || !QP(ww, jw) || !Fw(jw)) continue;
          const Pw = eP(ww.rect, jw.rect, Uw);
          null !== Pw && Pw < uw && (Dw = jw, uw = Pw)
        }
        return Dw
      },
      EP = (ww, Pw, Uw) => {
        const Fw = hP(ww, Pw, Uw, (() => !0));
        if (!Fw || KP(Uw) || null === ww.scrollGroup || Fw.scrollGroup === ww.scrollGroup) return Fw;
        const Dw = hP(ww, Pw, Uw, (Pw => 0 === tP(ww.rect, Pw.rect, Uw).gap));
        return null !== Dw && void 0 !== Dw ? Dw : Fw
      },
      ZP = (ww, Pw, Uw) => {
        let Fw = null,
          Dw = 1 / 0;
        for (const uw of Pw) {
          if (!uw.visible || Uw && !Uw(uw)) continue;
          const Pw = oP(uw.rect),
            jw = Math.hypot(Pw.x - ww.x, Pw.y - ww.y);
          jw < Dw && (Fw = uw, Dw = jw)
        }
        return Fw
      },
      gP = ww => {
        const {
          rect: Pw,
          clip: Uw
        } = ww;
        if (!Uw) return Pw;
        const Fw = Math.max(Pw.left, Uw.left),
          Dw = Math.max(Pw.top, Uw.top);
        return {
          left: Fw,
          top: Dw,
          width: Math.min(Pw.left + Pw.width, Uw.left + Uw.width) - Fw,
          height: Math.min(Pw.top + Pw.height, Uw.top + Uw.height) - Dw
        }
      },
      WP = (ww, Pw) => Pw.x >= ww.left && Pw.x < ww.left + ww.width && Pw.y >= ww.top && Pw.y < ww.top + ww.height,
      nP = (ww, Pw) => {
        let Uw = null,
          Fw = 1 / 0;
        for (const Dw of Pw) {
          const Pw = gP(Dw);
          (Dw.visible || Dw.clip) && WP(Pw, ww) && (Pw.width * Pw.height < Fw && (Uw = Dw, Fw = Pw.width * Pw.height))
        }
        return Uw
      },
      sP = ww => {
        let Pw = null;
        for (const Uw of ww) {
          if (!Uw.visible) continue;
          if (!Pw) {
            Pw = Uw;
            continue
          }
          const ww = Math.min(Pw.rect.height, Uw.rect.height) / 2,
            Fw = Uw.rect.top - Pw.rect.top;
          (Fw < -ww || Math.abs(Fw) <= ww && Uw.rect.left < Pw.rect.left) && (Pw = Uw)
        }
        return Pw
      },
      aP = (ww, Pw, Uw, Fw, Dw) => {
        const uw = Dw % Pw,
          jw = Math.floor(Dw / Pw);
        return {
          left: ww.left + uw * Uw,
          top: ww.top + jw * Fw,
          width: ww.width,
          height: ww.height
        }
      },
      AP = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      lP = ".LazyLoadedItemWrapper",
      dP = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      HP = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      qP = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      MP = ww => ww.hasAttribute("data-inven-idx") ? "slot" : ww.hasAttribute("data-recipe-key") ? "recipe" : ww.hasAttribute("data-craft-ingredient") || (0, bw.r)(ww) ? "info" : (0, Tw.I)(ww) ? "textField" : "button",
      mP = (ww, Pw) => "slot" === Pw ? Number(ww.getAttribute("data-inven-idx")) : null,
      fP = ww => ww.matches(lP) ? ww.querySelector(dP) : ww,
      BP = ww => {
        var Pw, Uw;
        return {
          element: ww,
          recipe: null !== (Pw = ww && (null === (Uw = fP(ww)) || void 0 === Uw ? void 0 : Uw.getAttribute("data-recipe-key"))) && void 0 !== Pw ? Pw : null
        }
      },
      zP = ww => {
        const Pw = fP(ww);
        if (!Pw) return {
          kind: "pending",
          idx: null
        };
        const Uw = MP(Pw);
        return {
          kind: Uw,
          idx: mP(Pw, Uw)
        }
      },
      YP = ww => {
        const Pw = [];
        for (const [Uw, Fw] of HP) {
          ww.matches(Fw) && Pw.push([Uw, ww]);
          for (const Dw of ww.querySelectorAll(Fw)) Pw.push([Uw, Dw])
        }
        return Pw
      },
      SP = (ww, Pw) => {
        for (const [Uw, Fw] of ww)
          if (Fw.contains(Pw)) return Uw;
        return "other"
      },
      iP = (ww, Pw, Uw, Fw, Dw, uw, jw, pw) => {
        var ow;
        const Lw = ww.children,
          Kw = DP(Lw[0].getBoundingClientRect()),
          tw = [{
            element: Lw[0],
            rect: Kw
          }];
        if (uw.push(tw[0]), 0 === Kw.width || 0 === Kw.height) return;
        let ew = 1;
        for (; ew < Lw.length && Math.abs(Lw[ew].getBoundingClientRect().top - Kw.top) < 1;) ew++;
        const Qw = ww => {
            const Pw = {
              element: Lw[ww],
              rect: DP(Lw[ww].getBoundingClientRect())
            };
            return uw.push(Pw), tw.push(Pw), Pw.rect
          },
          hw = ew > 1 ? Qw(1).left - Kw.left : Kw.width,
          Ew = Lw.length > ew ? Qw(ew).top - Kw.top : Kw.height,
          Zw = jw.find(ww, Pw);
        let gw = null;
        if (Zw) {
          var Ww;
          const {
            container: ww,
            box: Pw
          } = Zw;
          gw = null !== (Ww = pw.get(ww)) && void 0 !== Ww ? Ww : null, gw || (gw = {
            top: ww.scrollTop,
            left: ww.scrollLeft,
            box: Pw,
            viewport: Fw,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, pw.set(ww, gw)), gw.probes.push(...tw)
        }
        const nw = Dw.length;
        for (let lw = 0; lw < Lw.length; lw++) {
          var sw, aw, Aw;
          const ww = Lw[lw],
            Pw = aP(Kw, ew, hw, Ew, lw),
            uw = ww.firstElementChild ? ww.querySelector(dP) : null,
            jw = uw ? MP(uw) : "pending";
          Dw.push({
            key: FP(ww),
            rect: Pw,
            panel: Uw,
            scrollGroup: null !== (sw = null === Zw || void 0 === Zw ? void 0 : Zw.group) && void 0 !== sw ? sw : null,
            visible: pP(Pw, Fw, null === Zw || void 0 === Zw ? void 0 : Zw.box),
            clip: null !== (aw = null === Zw || void 0 === Zw ? void 0 : Zw.box) && void 0 !== aw ? aw : null,
            element: ww,
            kind: jw,
            idx: uw ? mP(uw, jw) : null,
            scrollContainer: null !== (Aw = null === Zw || void 0 === Zw ? void 0 : Zw.container) && void 0 !== Aw ? Aw : null
          })
        }
        null === (ow = gw) || void 0 === ow || ow.targets.push(...Dw.slice(nw))
      },
      kP = ww => ww instanceof Element && null !== ww.closest(lP),
      xP = ww => null !== ww.scrollContainer && kP(ww.element);
    class GP {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ww, Pw, Uw, Fw) {
        this.latched = {
          source: ww,
          focusKey: Pw,
          sinceMs: Uw,
          hold: {
            id: ++this.presses,
            holdMs: Fw
          }
        }
      }
      update(ww, Pw, Uw) {
        const Fw = this.latched;
        return Fw ? ww && Pw === Fw.focusKey ? Uw - Fw.sinceMs < Fw.hold.holdMs ? null : (this.latched = null, Fw.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.latched) || void 0 === Pw ? void 0 : Pw.hold) && void 0 !== ww ? ww : null
      }
      reset() {
        this.latched = null
      }
    }
    var vP = Uw(12035);
    const CP = {
        kind: "none"
      },
      yP = ww => ({
        x: ww.clientX,
        y: ww.clientY
      }),
      RP = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class OP {
      constructor() {
        this.hovered = CP, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ww, Pw, Uw, Fw, Dw) {
        const uw = null !== Pw ? {
            kind: "slot",
            idx: Pw
          } : Uw ? {
            kind: "element",
            element: Uw
          } : CP,
          jw = `${Dw}|${Math.round(Fw.clientX)},${Math.round(Fw.clientY)}`,
          pw = (ow = this.hovered, Lw = uw, "slot" === ow.kind && "slot" === Lw.kind ? ow.idx === Lw.idx : "element" === ow.kind && "element" === Lw.kind ? ow.element === Lw.element : ow.kind === Lw.kind);
        var ow, Lw;
        if (pw && jw === this.signature) return;
        const Kw = !pw || Dw !== this.holding || "" === this.signature;
        this.signature = jw, this.holding = Dw, this.lastPoint = Fw;
        const tw = this.hovered;
        if (this.hovered = uw, "slot" === uw.kind) return this.leaveElement(tw, null, Fw), void(Kw ? ww.hover(uw.idx, Fw) : ww.moveTo(Fw));
        if (pw) return void("element" === uw.kind ? (0, Tw.n)(uw.element, uw.element, yP(Fw)) : ww.hover(null, Fw));
        ww.hover(null, Fw);
        const ew = "element" === uw.kind ? uw.element : null;
        "element" === tw.kind ? (0, Tw.n)(tw.element, ew, yP(Fw)) : ew && (0, Tw.n)(null, ew, yP(Fw))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ww) {
        const Pw = this.hovered;
        this.hovered = CP, this.signature = "", "none" !== Pw.kind && (this.leaveElement(Pw, null, this.lastPoint), ww && "slot" === Pw.kind && ww.hover(null, this.lastPoint))
      }
      leaveElement(ww, Pw, Uw) {
        "element" === ww.kind && (0, Tw.n)(ww.element, Pw, yP(Uw))
      }
    }
    class cP {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ww, Pw) {
        lw(ww) && (this.lastTiltedMs = Pw)
      }
      allowsClick(ww) {
        return ww - this.lastTiltedMs > 150
      }
    }
    class TP {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ww) {
        return 0 !== (0, hw.l)(ww, .2).y
      }
      step(ww, Pw, Uw) {
        ww !== this.container && (this.container = ww, this.remainder = 0);
        const Fw = dw(Pw, Uw).y;
        if (0 === Fw) return this.remainder = 0, !1;
        const Dw = this.remainder + Fw,
          uw = Math.trunc(Dw);
        if (this.remainder = Dw - uw, 0 === uw) return !1;
        const jw = ww.scrollTop;
        return ww.scrollTop = jw + uw, ww.scrollTop !== jw
      }
      current() {
        var ww;
        return null !== (ww = this.container) && void 0 !== ww && ww.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var JP = Uw(12042);
    const VP = "[data-pad-inventory-default]",
      rP = ".HotBarGameItemsContainer .InvenItem.Selected",
      IP = {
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
      XP = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      NP = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      bP = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      wU = [...NP, ...bP],
      PU = () => {
        return ww = (0, Kw.e)("inventory"), !wU.map(Kw.e).includes(ww) && !(0, hw.R)(ww);
        var ww
      },
      UU = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      FU = (ww, Pw) => {
        const Uw = !(null === Pw || void 0 === Pw || !Pw.isHolding());
        return function(ww, Pw) {
          const Uw = ww.find((ww => ww.visible && Pw(ww)));
          if (Uw) return Uw;
          for (var Fw = arguments.length, Dw = new Array(Fw > 2 ? Fw - 2 : 0), uw = 2; uw < Fw; uw++) Dw[uw - 2] = arguments[uw];
          for (const jw of Dw) {
            const Pw = sP(ww.filter(jw));
            if (Pw) return Pw
          }
          return sP(ww)
        }(ww, (ww => {
          const {
            element: Pw
          } = ww;
          return Pw.matches(VP) || null !== Pw.querySelector(VP) || Pw.matches(rP)
        }), (ww => "slot" === ww.kind ? Uw || null !== ww.idx && !(null === Pw || void 0 === Pw || !Pw.hasItemAt(ww.idx)) : "recipe" === ww.kind || "pending" === ww.kind), (ww => "slot" === ww.kind || "button" === ww.kind))
      };
    class DU {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ww => {
          ww.some((ww => !kP(ww.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = ww => {
          this.scrolled(ww.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const ww = [],
              Pw = [];
            let Uw = !1;
            const Fw = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Dw = new Map,
              uw = new wP(Pw);
            for (const tw of document.querySelectorAll(AP)) {
              const Kw = YP(tw);
              Uw ||= null !== tw.querySelector(".CreativeCategoryTab");
              for (const Uw of tw.querySelectorAll(`${lP}:first-child`)) {
                const jw = Uw.parentElement;
                iP(jw, tw, SP(Kw, jw), Fw, ww, Pw, uw, Dw)
              }
              for (const Uw of tw.querySelectorAll(dP)) {
                var jw, pw, ow, Lw;
                if (Uw.closest(lP) || Uw.closest("[data-pad-ignore]")) continue;
                const ew = null === (jw = Uw.parentElement) || void 0 === jw ? void 0 : jw.closest(dP);
                if (ew && tw.contains(ew)) continue;
                const Qw = MP(Uw),
                  hw = mP(Uw, Qw);
                if (-1 === hw) continue;
                const Ew = DP(Uw.getBoundingClientRect());
                Pw.push({
                  element: Uw,
                  rect: Ew
                });
                const Zw = uw.findForParent(Uw.parentElement, tw),
                  gw = Zw && !Dw.has(Zw.container) ? Zw : null;
                (gw ? uP(Ew) : jP(Ew, Fw)) && ww.push({
                  key: FP(Uw),
                  rect: Ew,
                  panel: SP(Kw, Uw),
                  scrollGroup: null !== (pw = null === gw || void 0 === gw ? void 0 : gw.group) && void 0 !== pw ? pw : null,
                  visible: pP(Ew, Fw, null === gw || void 0 === gw ? void 0 : gw.box),
                  clip: null !== (ow = null === gw || void 0 === gw ? void 0 : gw.box) && void 0 !== ow ? ow : null,
                  element: Uw,
                  kind: Qw,
                  idx: hw,
                  scrollContainer: null !== (Lw = null === gw || void 0 === gw ? void 0 : gw.container) && void 0 !== Lw ? Lw : null
                })
              }
            }
            for (const [tw, ew] of Dw) ew.holdsOthers = Pw.some((ww => ww.element !== tw && tw.contains(ww.element) && !ww.element.closest(lP)));
            const Kw = new Map;
            for (const tw of ww) Kw.set(tw.element, tw);
            return {
              targets: ww,
              byElement: Kw,
              hasCategories: Uw,
              probes: Pw,
              scrollers: Dw
            }
          })(), this.observer.disconnect();
          for (const ww of document.querySelectorAll(AP)) this.observer.observe(ww, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ww) {
        !this.set || ww instanceof Element && ((ww, Pw) => {
          const Uw = ww.scrollers.get(Pw);
          if (!Uw || Uw.holdsOthers || Pw.scrollLeft !== Uw.left) return !1;
          const Fw = Pw.scrollTop - Uw.top;
          if (0 === Fw) return !0;
          Uw.top = Pw.scrollTop;
          for (const Dw of Uw.probes) Dw.rect.top -= Fw;
          for (const Dw of Uw.targets) Dw.rect.top -= Fw, Dw.visible = pP(Dw.rect, Uw.viewport, Uw.box);
          return !0
        })(this.set, ww) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ww => {
          return Pw = ww.rect, Uw = ww.element.getBoundingClientRect(), !(Pw.left === Uw.left && Pw.top === Uw.top && Pw.width === Uw.width && Pw.height === Uw.height);
          var Pw, Uw
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const uU = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(hw.K.map((ww => [ww, (0, Ew.b)(hw.O)]))), this.stickRepeat = new hw.e((0, Ew.b)(hw.ob)), this.pageUpTimer = (0, Ew.b)(hw.kb), this.pageDownTimer = (0, Ew.b)(hw.kb), this.stickGate = new aw, this.pointer = null, this.activePress = null, this.dropLatch = new GP, this.scroller = new TP, this.scrollStickClick = new cP, this.hover = new OP, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Rw, this.targets = new DU, this.hasCategories = !1, this.wasShowing = !1, this.state = vP.e, this.isActive = () => (0, Nw.j)(), this.isShowing = () => "inventory" === tw.c.getActiveConsumerName() && (0, Qw.k)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Nw.g)()), (0, Nw.j)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ww;
            this.reopenSlotIdx = null !== (ww = this.focused ? zP(this.focused).idx : null) && void 0 !== ww ? ww : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Nw.u)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ww => {
            (0, pw.unstable_batchedUpdates)((() => {
              this.frame(ww)
            }))
          }, this.shouldBlockRealPointer = ww => ww.isTrusted && !(0, gw.s)(ww) && this.isShowing(), this.noteRealPointer = ww => {
            ww instanceof MouseEvent && ww.isTrusted && !(0, gw.s)(ww) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ww.clientX, this.lastRealPointer.y = ww.clientY)
          }, this.wakePressActs = ww => {
            var Pw;
            return ww === (0, Kw.e)("inventoryClose") ? !(null !== (Pw = (0, Nw.g)()) && void 0 !== Pw && Pw.isHolding()) : !(ww !== (0, Kw.e)("inventory") || !PU()) || ((0, hw.R)(ww) ? this.isNavButton(ww) : bP.some((Pw => (0, Kw.e)(Pw) === ww)))
          }
        }
        frame(ww) {
          var Pw, Uw, Fw, Dw, uw;
          const jw = (0, Nw.g)();
          if (!(0, Qw.k)()) return void(this.wasShowing && (this.endInteraction(jw), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ww.wokeDevice && this.focusWakePointer(!(null === jw || void 0 === jw || !jw.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, ew.k)().inventoryNavigation || this.pointer || this.engagePointer();
          const pw = performance.now();
          this.handleNavigation(ww, pw), this.handlePanels(ww), this.handlePaging(ww, pw), this.handleScroll(ww), this.handleButtons(ww, pw, jw), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const ow = this.ensureFocus(),
            Lw = this.focusContext(jw);
          this.ring.show(ow);
          const tw = "slot" === Lw.kind ? Lw.idx : null,
            hw = null !== (Pw = null === (Uw = Lw.actionElement) || void 0 === Uw ? void 0 : Uw.querySelector(".DoCraftItem")) && void 0 !== Pw ? Pw : Lw.actionElement;
          this.pointer ? (this.hover.sync(jw, tw, hw, ((ww, Pw) => {
            const Uw = Pw ? RP() : 0;
            return {
              clientX: ww.x - Uw,
              clientY: ww.y - Uw
            }
          })(this.pointer, Lw.holding), Lw.holding), Vw.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ww.isHeld((0, Kw.e)("inventoryPrimary"))
          })) : ow && this.focused && this.hover.sync(jw, tw, hw, ((ww, Pw) => {
            if (!Pw) return {
              clientX: ww.left + ww.width - 10,
              clientY: ww.top + ww.height / 2 - 10
            };
            const Uw = RP();
            return {
              clientX: ww.left + ww.width / 2 - Uw,
              clientY: ww.top + ww.height / 2 - Uw
            }
          })(ow, Lw.holding), Lw.holding), this.publishState({
            showing: !0,
            kind: Lw.kind,
            holding: Lw.holding,
            slotHasItem: Lw.slotHasItem,
            pressHints: null !== (Fw = null === (Dw = Lw.press) || void 0 === Dw ? void 0 : Dw.hints) && void 0 !== Fw ? Fw : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && xP(this.focusTarget),
            openButtonCloses: PU(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Lw.kind && !(null === (uw = Lw.actionElement) || void 0 === uw || !uw.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ww) {
          var Pw;
          const Uw = (0, Qw.b)();
          if (!Uw) return;
          this.targets.revalidate();
          const Fw = this.getTargets().targets;
          this.setFocus(null !== (Pw = nP(Uw, Fw)) && void 0 !== Pw ? Pw : ww ? ZP(Uw, Fw, (ww => {
            let {
              rect: Pw
            } = ww;
            const Fw = Math.max(Pw.left - Uw.x, 0, Uw.x - (Pw.left + Pw.width)),
              Dw = Math.max(Pw.top - Uw.y, 0, Uw.y - (Pw.top + Pw.height));
            return Math.hypot(Fw, Dw) <= Math.min(Pw.width, Pw.height) / 2
          })) : null, !1), "cursor" === (0, ew.k)().inventoryNavigation && (this.pointer = {
            x: Uw.x,
            y: Uw.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ww = this.lastRealPointer;
          if (!ww || "keyboardMouse" !== ow.d.get("activeInputDevice")) return;
          const Pw = document.elementFromPoint(ww.x, ww.y);
          Pw && (0, Tw.n)(null, Pw, ww)
        }
        endInteraction(ww) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Pw of this.dpadTimers.values()) Pw.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ww), this.ring.hide(), this.releasePointer(), this.publishState(vP.e)
        }
        getTargets() {
          const ww = this.targets.get();
          return this.hasCategories = ww.hasCategories, ww
        }
        currentTarget() {
          var ww;
          return this.focused && null !== (ww = this.getTargets().byElement.get(this.focused)) && void 0 !== ww ? ww : null
        }
        readFocusRect() {
          const ww = this.focused;
          if (null === ww || void 0 === ww || !ww.isConnected || !ww.closest(AP)) return null;
          const Pw = ww.getBoundingClientRect();
          return Pw.width > 0 && Pw.height > 0 ? {
            left: Pw.left,
            top: Pw.top,
            width: Pw.width,
            height: Pw.height
          } : null
        }
        ensureFocus() {
          const ww = this.readFocusRect();
          if (ww || this.pointer) return ww;
          const {
            targets: Pw,
            byElement: Uw
          } = this.getTargets();
          let Fw = null,
            Dw = !1;
          if (this.lastRect) Fw = ZP(oP(this.lastRect), Pw);
          else {
            var uw, jw;
            const ww = ((ww, Pw) => {
                const Uw = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Uw ? FU(ww.filter((ww => Uw.contains(ww.element))), Pw) : null
              })(Pw, (0, Nw.g)()),
              pw = Pw.find((ww => null !== ww.idx && ww.idx === this.reopenSlotIdx)),
              ow = document.querySelector(rP);
            Dw = null !== ww || void 0 !== pw, Fw = null !== (uw = null !== (jw = null !== ww && void 0 !== ww ? ww : pw) && void 0 !== jw ? jw : ow && Uw.get(ow)) && void 0 !== uw ? uw : sP(Pw)
          }
          return this.setFocus(Fw, Dw), this.lastRect
        }
        setFocus(ww) {
          let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ww && (this.focused = ww.element, this.focusTarget = ww, this.panelMemory.set(ww.panel, ww.element), Pw && ww.scrollContainer && ((ww, Pw) => {
            const Uw = ww.getBoundingClientRect(),
              Fw = Sw(Pw),
              Dw = Pw.scrollTop;
            return Uw.top < Fw.top ? Pw.scrollTop -= Fw.top - Uw.top : Uw.bottom > Fw.bottom && (Pw.scrollTop += Uw.bottom - Fw.bottom), Pw.scrollTop !== Dw
          })(ww.element, ww.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, ew.k)().inventoryNavigation) {
              if (this.lastRect) {
                const ww = oP(this.lastRect);
                this.pointer = {
                  x: ww.x,
                  y: ww.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ww = this.lastRect ? oP(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: ww.x,
            y: ww.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Vw.hide()
        }
        hoverAtPointer() {
          var ww;
          const Pw = nP(this.pointer, this.getTargets().targets);
          this.focusTarget = Pw, (null === Pw || void 0 === Pw ? void 0 : Pw.element) !== this.focused && (this.focused = null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.element) && void 0 !== ww ? ww : null, Pw && (this.panelMemory.set(Pw.panel, Pw.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ww, Pw) {
          const Uw = this.focusTarget,
            Fw = Uw && (0, ew.k)().cursorMagnetism ? oP(gP(Uw)) : null;
          this.pointer = Aw(this.pointer, {
            stick: ww.leftStick,
            moveDeadzone: (0, ew.k)().moveDeadzone,
            dpad: Pw,
            dtMs: ww.dtMs,
            cursorSpeedPercent: (0, ew.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Fw
            }
          })
        }
        move(ww) {
          this.targets.revalidate();
          const Pw = this.currentTarget();
          Pw && this.setFocus(EP(Pw, this.getTargets().targets, ww))
        }
        step(ww) {
          const Pw = this.pointer;
          if (Pw && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ww, Pw, Uw) => {
            var Fw;
            const Dw = {
              key: "",
              rect: {
                left: ww.x,
                top: ww.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (Fw = EP(Dw, Pw, Uw)) && void 0 !== Fw ? Fw : ZP(ww, Pw)
          })(Pw, this.getTargets().targets, ww));
          this.move(ww)
        }
        isNavButton(ww) {
          return !NP.some((Pw => (0, Kw.e)(Pw) === ww)) && !(ww === (0, Kw.e)("inventory") && PU())
        }
        handleNavigation(ww, Pw) {
          const Uw = (0, ew.k)().inventoryNavigation,
            Fw = {
              x: 0,
              y: 0
            };
          let Dw = null;
          for (const ow of hw.K) {
            const uw = this.isNavButton(ow) && ww.isHeld(ow);
            uw && (Fw.x += IP[ow].x, Fw.y += IP[ow].y), this.dpadTimers.get(ow).update(uw, Pw) && "cursor" !== Uw && (Dw ??= ow)
          }
          const uw = this.stickGate.update(ww.leftStick, (0, ew.k)().moveDeadzone);
          if (Dw && (this.step(Dw), this.stickGate.lock()), "slot" !== Uw) {
            const Pw = ((ww, Pw, Uw, Fw) => "hybrid" !== ww ? "cursor" === ww : !Fw && (Pw || Uw))(Uw, null !== this.pointer, uw, null !== Dw);
            return Pw && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ww, "cursor" === Uw ? Fw : {
              x: 0,
              y: 0
            }))
          }
          const jw = (0, hw.l)(ww.leftStick, (0, ew.k)().moveDeadzone),
            pw = this.stickRepeat.update(uw ? (0, hw.rb)(jw) : null, Pw);
          pw && this.move(pw)
        }
        applyCategoryPlace() {
          const ww = this.placeAfterCategory;
          if (!ww) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Pw = ZP(oP(ww.rect), this.getTargets().targets, (Pw => Pw.scrollGroup === ww.scrollGroup));
          this.setFocus(Pw, !1)
        }
        applyFocusRequest() {
          const ww = (0, Nw.u)();
          ww && (this.targets.invalidate(), this.setFocus((0, Nw.c)(this.getTargets().targets, ww)))
        }
        handlePanels(ww) {
          var Pw, Uw, Fw;
          const Dw = ww.wasPressed((0, Kw.e)("inventoryPanelPrevious")),
            uw = ww.wasPressed((0, Kw.e)("inventoryPanelNext"));
          if (!Dw && !uw) return;
          const {
            targets: jw
          } = this.getTargets(), pw = (ow = ((ww, Pw) => {
            const Uw = [];
            for (const Dw of ww) Dw.visible && !Uw.includes(Dw.panel) && Uw.push(Dw.panel);
            const Fw = ww => {
              const Fw = Pw.indexOf(ww);
              return -1 === Fw ? Pw.length + Uw.indexOf(ww) : Fw
            };
            return Uw.sort(((ww, Pw) => Fw(ww) - Fw(Pw)))
          })(jw, qP), Lw = null !== (Pw = null === (Uw = this.focusTarget) || void 0 === Uw ? void 0 : Uw.panel) && void 0 !== Pw ? Pw : null, tw = uw ? 1 : -1, 0 === ow.length ? null : ow[LP(null === Lw ? -1 : ow.indexOf(Lw), ow.length, tw)]);
          var ow, Lw, tw;
          if (null === pw) return;
          const ew = this.panelMemory.get(pw),
            Qw = jw.filter((ww => ww.panel === pw)),
            hw = null !== (Fw = Qw.find((ww => ww.element === ew && ww.visible))) && void 0 !== Fw ? Fw : FU(Qw, (0, Nw.g)());
          this.setFocus(hw)
        }
        handlePaging(ww, Pw) {
          const Uw = (0, Kw.e)("menuPageUp"),
            Fw = (0, Kw.e)("menuPageDown"),
            Dw = this.pageUpTimer.update(ww.isHeld(Uw), Pw),
            uw = this.pageDownTimer.update(ww.isHeld(Fw), Pw);
          if (!Dw && !uw) return;
          const jw = uw ? 1 : -1;
          if (!ww.wasPressed(uw ? Fw : Uw) && this.hasCategories) return;
          if ((ww => {
              const Pw = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Pw.length) return !1;
              const Uw = Pw.findIndex((ww => ww.classList.contains("Selected"))),
                Fw = Pw[LP(Uw, Pw.length, ww)];
              return (0, Tw.j)(Fw, (0, Tw.u)(Fw)), !0
            })(jw)) {
            var pw, ow;
            this.targets.invalidate();
            const ww = null !== (pw = null === (ow = this.focusTarget) || void 0 === ow ? void 0 : ow.scrollGroup) && void 0 !== pw ? pw : null,
              Pw = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ww && Pw && !this.pointer ? {
              rect: Pw,
              scrollGroup: ww
            } : null)
          }
          const {
            targets: Lw
          } = this.getTargets(), tw = this.currentTarget(), ew = tw && xP(tw) ? tw : Lw.find((ww => xP(ww) && ww.visible));
          if (!ew) return;
          const Qw = ((ww, Pw, Uw, Fw) => {
            if (null === ww.scrollGroup) return null;
            const Dw = oP(ww.rect),
              uw = Dw.x,
              jw = Dw.y + ("Down" === Uw ? Fw : -Fw);
            let pw = null,
              ow = 1 / 0;
            for (const Lw of Pw) {
              if (Lw.scrollGroup !== ww.scrollGroup || Lw.key === ww.key) continue;
              const Pw = oP(Lw.rect);
              if ("Down" === Uw ? Pw.y <= Dw.y : Pw.y >= Dw.y) continue;
              const Fw = Math.hypot(Pw.x - uw, Pw.y - jw);
              Fw < ow && (pw = Lw, ow = Fw)
            }
            return pw
          })(ew, Lw, jw > 0 ? "Down" : "Up", ew.scrollContainer.clientHeight);
          this.setFocus(null !== Qw && void 0 !== Qw ? Qw : ew)
        }
        handleScroll(ww) {
          var Pw, Uw, Fw, Dw, uw, jw;
          if (!this.scroller.isScrolling(ww.rightStick)) return void this.scroller.reset();
          const {
            targets: pw
          } = this.getTargets(), ow = this.pointer, Lw = !ow && this.focusTarget && xP(this.focusTarget) ? this.focusTarget.scrollContainer : null, Kw = ow && (null === (Pw = pw.find((ww => ww.clip && WP(ww.clip, ow)))) || void 0 === Pw ? void 0 : Pw.scrollContainer), tw = null !== (Uw = null !== (Fw = null !== (Dw = this.scroller.current()) && void 0 !== Dw ? Dw : Kw) && void 0 !== Fw ? Fw : Lw) && void 0 !== Uw ? Uw : null === (uw = pw.find(xP)) || void 0 === uw ? void 0 : uw.scrollContainer;
          if (!tw || !this.scroller.step(tw, ww.rightStick, ww.dtMs)) return;
          this.targets.scrolled(tw);
          const ew = ow || (null === (jw = this.focusTarget) || void 0 === jw ? void 0 : jw.scrollContainer) !== tw ? null : this.readFocusRect();
          if (!ew) return;
          const Qw = Sw(tw),
            hw = oP(ew);
          if (hw.y < Qw.top || hw.y > Qw.bottom) {
            const ww = this.focusTarget.scrollGroup,
              Pw = ZP(hw, this.getTargets().targets, (Pw => Pw.scrollGroup === ww));
            this.setFocus(Pw, !1)
          }
        }
        focusContext(ww) {
          const {
            kind: Pw,
            idx: Uw
          } = this.focused ? zP(this.focused) : {
            kind: null,
            idx: null
          }, Fw = this.focused ? fP(this.focused) : null, Dw = Fw ? (0, JP.c)(Fw) : null;
          return {
            kind: Pw,
            idx: Uw,
            actionElement: Fw,
            press: Dw,
            hasPress: null !== Dw,
            hasBack: !(null === Dw || void 0 === Dw || !Dw.back),
            holding: ww.isHolding(),
            slotHasItem: null !== Uw && ww.hasItemAt(Uw)
          }
        }
        handleButtons(ww, Pw, Uw) {
          var Fw, Dw;
          if (!this.activePress || ww.isHeld(this.activePress.button) && (Fw = this.activePress.target, Dw = this.focused, null !== Fw.recipe ? BP(Dw).recipe === Fw.recipe : Dw === Fw.element) || this.releasePress(), this.scrollStickClick.update(ww.rightStick, Pw), !this.handleHotbarPick(ww, Uw)) {
            for (const [Fw, Dw] of XP) {
              const uw = (0, Kw.e)(Dw);
              if (!ww.wasPressed(uw) || "openButton" === Fw && !PU()) continue;
              if ("RS" === uw && !this.scrollStickClick.allowsClick(Pw)) continue;
              const jw = this.focusContext(Uw),
                pw = Iw(Fw, jw);
              pw && this.runIntent(pw, jw, uw, Uw)
            }
            this.handleDrop(ww, Pw, Uw)
          }
        }
        handleHotbarPick(ww, Pw) {
          const Uw = this.hotbarPick;
          if (!Uw) return !1;
          const Fw = ww.wasPressed((0, Kw.e)("inventoryPrimary")) || ww.wasPressed((0, Kw.e)("inventoryHotbarSwap"));
          if (!Fw && !ww.wasPressed((0, Kw.e)("inventoryClose")) && !Pw.isHolding()) return !(ww.wasPressed((0, Kw.e)("inventory")) && PU());
          const Dw = this.focusTarget;
          Fw && "hotbar" === (null === Dw || void 0 === Dw ? void 0 : Dw.panel) && null !== Dw.idx && Dw.idx !== Uw.idx && (Pw.swapWithHotbar(Dw.idx, Uw.idx), this.afterAction()), this.hotbarPick = null;
          const uw = Uw.element.isConnected ? this.getTargets().byElement.get(Uw.element) : void 0;
          return uw && this.setFocus(uw), !0
        }
        startHotbarPick(ww) {
          var Pw;
          const {
            targets: Uw,
            byElement: Fw
          } = this.getTargets(), Dw = document.querySelector(rP), uw = null !== (Pw = Dw && Fw.get(Dw)) && void 0 !== Pw ? Pw : Uw.find((ww => "hotbar" === ww.panel));
          uw && this.focused && (this.hotbarPick = {
            idx: ww,
            element: this.focused
          }, this.setFocus(uw))
        }
        focusKey() {
          return this.focused ? FP(this.focused) : null
        }
        handleDrop(ww, Pw, Uw) {
          const Fw = (0, Kw.e)("inventoryDrop");
          if (ww.wasPressed(Fw)) {
            const ww = (Dw = this.focusContext(Uw)).holding ? {
              kind: "held"
            } : "slot" === Dw.kind && Dw.slotHasItem && null !== Dw.idx ? {
              kind: "slot",
              idx: Dw.idx
            } : null;
            return void(ww && (this.dropFrom(ww, !1, Uw), this.dropLatch.press(ww, this.focusKey(), Pw, Zw.e[(0, ew.k)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Dw;
          const uw = this.dropLatch.update(ww.isHeld(Fw), this.focusKey(), Pw);
          uw && ((ww, Pw, Uw) => "held" === ww.kind ? Pw : !Pw && Uw(ww.idx))(uw, Uw.isHolding(), Uw.hasItemAt) && (this.dropFrom(uw, !0, Uw), this.afterAction())
        }
        dropFrom(ww, Pw, Uw) {
          "held" === ww.kind ? Uw.dropHeld(Pw, this.slotPoint()) : Uw.dropSlot(ww.idx, Pw)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ww => {
            const Pw = oP(ww);
            return {
              clientX: Pw.x,
              clientY: Pw.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ww, Pw, Uw, Fw) {
          const Dw = Pw.idx,
            uw = Pw.actionElement;
          switch (uw && UU.has(ww) && (0, gw.x)(uw), ww) {
            case "slotPrimary":
              Fw.primary(Dw, this.slotPoint());
              break;
            case "slotSecondary":
              Fw.secondary(Dw, this.slotPoint());
              break;
            case "slotQuickMove":
              Fw.quickMove(Dw, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Dw);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Pw.press, "pressPrimary" === ww ? "primary" : "secondary", Uw);
              break;
            case "click":
              (0, Tw.j)(uw, (0, Tw.u)(uw));
              break;
            case "openKeyboard":
              (0, Tw.I)(uw) && (0, Tw.F)(uw);
              break;
            case "pressBack":
              Pw.press.back();
              break;
            case "cancel":
              Fw.cancel();
              break;
            case "close":
              return this.releasePress(), void Fw.close()
          }
          this.afterAction()
        }
        startPress(ww, Pw, Uw) {
          this.releasePress(), ww.press(Pw) && (this.activePress = {
            handlers: ww,
            button: Uw,
            target: BP(this.focused)
          })
        }
        releasePress() {
          var ww, Pw, Uw;
          null === (ww = this.activePress) || void 0 === ww || null === (Pw = (Uw = ww.handlers).release) || void 0 === Pw || Pw.call(Uw), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ww) {
          ((ww, Pw) => {
            var Uw, Fw, Dw, uw, jw, pw;
            return ww.showing === Pw.showing && ww.kind === Pw.kind && ww.holding === Pw.holding && ww.slotHasItem === Pw.slotHasItem && (null === (Uw = ww.pressHints) || void 0 === Uw ? void 0 : Uw.primary) === (null === (Fw = Pw.pressHints) || void 0 === Fw ? void 0 : Fw.primary) && (null === (Dw = ww.pressHints) || void 0 === Dw ? void 0 : Dw.secondary) === (null === (uw = Pw.pressHints) || void 0 === uw ? void 0 : uw.secondary) && (null === (jw = ww.pressHints) || void 0 === jw ? void 0 : jw.back) === (null === (pw = Pw.pressHints) || void 0 === pw ? void 0 : pw.back) && ww.hasCategories === Pw.hasCategories && ww.hasList === Pw.hasList && ww.openButtonCloses === Pw.openButtonCloses && ww.steppingSlots === Pw.steppingSlots && ww.hotbarPicking === Pw.hotbarPicking && ww.quickMoveToHotbar === Pw.quickMoveToHotbar && ww.dropStackHold === Pw.dropStackHold
          })(ww, this.state) || (this.state = ww, Lw.l.Kt(vP.h, ww))
        }
      },
      jU = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var pU = Uw(12045),
      oU = Uw(459),
      LU = Uw(2162),
      KU = Uw(1392),
      tU = Uw(1409),
      eU = Uw(1401),
      QU = Uw(2654),
      hU = Uw(12047),
      EU = Uw(4349),
      ZU = Uw(11548);
    const gU = "[data-pad-secondary]",
      WU = ww => ww instanceof HTMLElement && (0, bw.k)(ww) && !(0, bw.r)(ww),
      nU = ww => {
        const Pw = ww.querySelector(gU);
        if (Pw && WU(Pw)) return Pw;
        for (const Dw of null !== (Uw = null === (Fw = ww.parentElement) || void 0 === Fw ? void 0 : Fw.children) && void 0 !== Uw ? Uw : []) {
          var Uw, Fw;
          if (Dw !== ww && Dw.matches(gU) && WU(Dw)) return Dw
        }
        return null
      },
      sU = (ww, Pw, Uw, Fw) => Math.max(0, Math.max(ww, Uw) - Math.min(Pw, Fw)),
      aU = (ww, Pw, Uw, Fw) => Math.max(0, Math.min(Pw, Fw) - Math.max(ww, Uw)),
      AU = (ww, Pw, Uw) => {
        const Fw = (ww.left + ww.right) / 2,
          Dw = (ww.top + ww.bottom) / 2,
          uw = (Pw.left + Pw.right) / 2,
          jw = (Pw.top + Pw.bottom) / 2;
        if ("Left" === Uw || "Right" === Uw) {
          const pw = "Right" === Uw ? 1 : -1;
          return {
            forwardGap: "Right" === Uw ? Pw.left - ww.right : ww.left - Pw.right,
            centreForward: (uw - Fw) * pw,
            sidewaysGap: sU(ww.top, ww.bottom, Pw.top, Pw.bottom),
            sidewaysOverlap: aU(ww.top, ww.bottom, Pw.top, Pw.bottom),
            centreSideways: Math.abs(jw - Dw),
            startSideways: Math.abs(Pw.top - ww.top),
            fromSidewaysSize: ww.bottom - ww.top,
            toSidewaysSize: Pw.bottom - Pw.top,
            toLength: Pw.right - Pw.left
          }
        }
        const pw = "Down" === Uw ? 1 : -1;
        return {
          forwardGap: "Down" === Uw ? Pw.top - ww.bottom : ww.top - Pw.bottom,
          centreForward: (jw - Dw) * pw,
          sidewaysGap: sU(ww.left, ww.right, Pw.left, Pw.right),
          sidewaysOverlap: aU(ww.left, ww.right, Pw.left, Pw.right),
          centreSideways: Math.abs(uw - Fw),
          startSideways: Math.abs(Pw.left - ww.left),
          fromSidewaysSize: ww.right - ww.left,
          toSidewaysSize: Pw.right - Pw.left,
          toLength: Pw.bottom - Pw.top
        }
      },
      lU = ww => ww.centreForward > .5 && ww.forwardGap >= -ww.toLength / 2,
      dU = ww => {
        const Pw = ww.sidewaysOverlap > 0 ? 0 : 2 * ww.fromSidewaysSize,
          Uw = ww.fromSidewaysSize > 1.5 * ww.toSidewaysSize ? ww.startSideways : ww.centreSideways;
        return Math.max(0, ww.forwardGap) + 3 * ww.sidewaysGap + Pw + .1 * Uw
      },
      HU = (ww, Pw) => aU(ww.top, ww.bottom, Pw.top, Pw.bottom) > 0 || Pw.bottom - Pw.top > Pw.right - Pw.left,
      qU = (ww, Pw, Uw, Fw, Dw, uw) => {
        const jw = Dw ? mU(ww, Pw, Uw, Dw) : new Set,
          pw = BU(ww, Pw, Uw, jw);
        return pw < 0 && jw.size > 0 && uw ? MU(ww, Pw, Uw, uw) : Fw && pw >= 0 ? fU(ww, Pw, Uw, Fw, pw, jw) : pw
      },
      MU = (ww, Pw, Uw, Fw) => {
        const Dw = new Set,
          uw = BU(ww, Pw, "Up", Dw) >= 0,
          jw = BU(ww, Pw, "Down", Dw) >= 0,
          pw = new Set;
        return Pw.forEach(((Pw, Uw) => {
          const Dw = Pw.top + Pw.bottom < ww.top + ww.bottom;
          Fw[Uw] && !(Dw ? uw : jw) || pw.add(Uw)
        })), BU(ww, Pw, Uw, pw)
      },
      mU = (ww, Pw, Uw, Fw) => {
        const Dw = new Set;
        return "Left" !== Uw && "Right" !== Uw || Pw.forEach(((Pw, Uw) => {
          Fw[Uw] && aU(ww.top, ww.bottom, Pw.top, Pw.bottom) <= 0 && Dw.add(Uw)
        })), Dw
      },
      fU = (ww, Pw, Uw, Fw, Dw, uw) => {
        const jw = AU(ww, Pw[Dw], Uw).forwardGap;
        let pw = Dw,
          ow = Fw[Dw],
          Lw = 1 / 0;
        return Pw.forEach(((Pw, Kw) => {
          const tw = Fw[Kw];
          if (uw.has(Kw) || tw < ow || tw === ow && pw === Dw) return;
          const ew = AU(ww, Pw, Uw);
          if (!lU(ew) || ew.forwardGap < 0 || ew.forwardGap >= jw) return;
          const Qw = dU(ew);
          (tw > ow || Qw < Lw) && (pw = Kw, ow = tw, Lw = Qw)
        })), pw
      },
      BU = (ww, Pw, Uw, Fw) => {
        let Dw = -1,
          uw = 1 / 0;
        if (Pw.forEach(((Pw, jw) => {
            const pw = ((ww, Pw, Uw) => {
              const Fw = AU(ww, Pw, Uw);
              if (!lU(Fw)) return null;
              const Dw = Math.max(0, Fw.forwardGap);
              return Fw.sidewaysOverlap <= 0 && Fw.sidewaysGap > 2 * (Dw + 1) ? null : dU(Fw)
            })(ww, Pw, Uw);
            null !== pw && pw < uw && !Fw.has(jw) && (uw = pw, Dw = jw)
          })), Dw < 0) return -1;
        const jw = Pw[Dw],
          pw = AU(ww, jw, Uw).forwardGap;
        let ow = pw,
          Lw = Dw;
        return Pw.forEach(((Pw, uw) => {
          if (uw === Dw || Fw.has(uw) || !((ww, Pw, Uw) => {
              const Fw = "Left" === Uw || "Right" === Uw,
                Dw = Fw ? aU(ww.top, ww.bottom, Pw.top, Pw.bottom) : aU(ww.left, ww.right, Pw.left, Pw.right),
                uw = Fw ? Math.min(ww.bottom - ww.top, Pw.bottom - Pw.top) : Math.min(ww.right - ww.left, Pw.right - Pw.left);
              return Dw > 0 && Dw >= uw / 2
            })(Pw, jw, Uw)) return;
          const Kw = AU(ww, Pw, Uw);
          lU(Kw) && Kw.forwardGap + Kw.toLength <= pw + 1 && Kw.forwardGap < ow && (ow = Kw.forwardGap, Lw = uw)
        })), Lw
      },
      zU = (ww, Pw) => {
        let Uw = -1,
          Fw = 1 / 0;
        return Pw.forEach(((Pw, Dw) => {
          const uw = Math.max(Pw.left - ww.x, 0, ww.x - Pw.right),
            jw = Math.max(Pw.top - ww.y, 0, ww.y - Pw.bottom),
            pw = Math.hypot(uw, jw);
          pw < Fw && (Fw = pw, Uw = Dw)
        })), Uw
      },
      YU = (ww, Pw) => {
        const Uw = Math.min(ww.bottom - ww.top, Pw.bottom - Pw.top) / 2;
        return Math.abs(ww.top - Pw.top) > Uw ? ww.top - Pw.top : ww.left - Pw.left
      },
      SU = ww => {
        let Pw = -1;
        for (let Uw = 0; Uw < ww.length; Uw++)(Pw < 0 || YU(ww[Uw], ww[Pw]) < 0) && (Pw = Uw);
        return Pw
      };
    var iU = Uw(2296),
      kU = Uw(12051),
      xU = Uw(12055);
    const GU = ww => {
        if ("death" !== ww || "inGame" !== ow.d.get("gameState") || "off" === (0, ew.k)().quickChat || null === (0, iU.c)()) return !1;
        const Pw = (0, Kw.e)("chat");
        return Pw !== (0, Kw.e)("menuConfirm") && Pw !== (0, Kw.e)("menuBack")
      },
      vU = new kU.b;
    var CU = Uw(6593);
    const yU = (ww, Pw, Uw, Fw, Dw) => {
      var uw, jw;
      const pw = null !== (uw = null === (jw = cU(Pw)) || void 0 === jw ? void 0 : jw.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== uw ? uw : null,
        ow = ww && pw ? new Set(ww.getEnabledCandidates(Pw)) : null;
      Fw === oU.p.SETTINGS && (0, tU.d)((0, tU.p)(KU.b.stack())) ? KU.b.openPage(Fw) : (0, LU.R)(Uw, Fw, Dw), ww && ow && pw && TU(ww, Pw, ow, pw.closest("[data-pad-tabs]"))
    };
    var RU = Uw(12061),
      OU = Uw(12070);
    const cU = ww => {
        let Pw = null;
        for (const Uw of ww.querySelectorAll("[data-pad-tabs]"))(0, bw.k)(Uw) && (!Pw || Number(Uw.dataset.padTabs) < Number(Pw.dataset.padTabs)) && (Pw = Uw);
        return Pw
      },
      TU = (ww, Pw, Uw, Fw) => {
        ww.focusWhenFound((() => {
          const Dw = ww.pickInitial(Pw);
          if (Dw && !Uw.has(Dw) && (null === Fw || void 0 === Fw || !Fw.contains(Dw))) return Dw;
          const uw = ((ww, Pw) => {
              const Uw = Pw => ww.getEnabledCandidates(Pw).filter((ww => !ww.closest("[data-pad-tabs]")));
              for (const Fw of (0, bw.d)(Pw)) {
                const ww = Uw(Fw);
                if (ww.length > 0) return ww
              }
              return Uw(Pw)
            })(ww, Pw).filter((ww => !Uw.has(ww))),
            jw = SU(uw.map((ww => ww.getBoundingClientRect())));
          return jw >= 0 ? uw[jw] : null
        }), 3e3)
      },
      JU = (ww, Pw, Uw, Fw) => {
        var Dw;
        const uw = ((ww, Pw) => {
          if (0 === ww.length) return null;
          const Uw = ww.findIndex((ww => "true" === ww.dataset.padSelected));
          return Uw < 0 ? Pw > 0 ? ww[0] : ww[ww.length - 1] : ww[(Uw + Pw + ww.length) % ww.length]
        })([...Uw.querySelectorAll("[data-pad-tab]")].filter((ww => (0, bw.k)(ww) && !(0, bw.r)(ww))), Fw);
        if (!uw) return;
        const jw = null !== (Dw = null === ww || void 0 === ww ? void 0 : ww.getFocused()) && void 0 !== Dw ? Dw : null,
          pw = !(null === jw || void 0 === jw || !jw.isConnected) && Uw.contains(jw),
          ow = ww && !pw ? new Set(ww.getEnabledCandidates(Pw)) : null;
        (0, Tw.c)(uw), ww && (ow ? TU(ww, Pw, ow, Uw) : ww.setFocus(uw, {
          byUser: !0
        }))
      },
      VU = ww => {
        var Pw;
        const Uw = Sw(null !== (Pw = Mw(ww, "x")) && void 0 !== Pw ? Pw : ww),
          Fw = (0, bw.c)(ww).filter((ww => !(0, bw.r)(ww))),
          Dw = Fw.filter((ww => iw(ww.getBoundingClientRect(), Uw)));
        return (Dw.length > 0 ? Dw : Fw).sort(((ww, Pw) => YU(ww.getBoundingClientRect(), Pw.getBoundingClientRect())))
      },
      rU = (ww, Pw, Uw) => {
        const Fw = [...Pw.querySelectorAll("[data-pad-row]")].filter(bw.k),
          Dw = ww.getFocused(),
          uw = Dw ? Fw.findIndex((ww => ww.contains(Dw))) : -1;
        let jw = 0,
          pw = Uw > 0 ? 0 : Fw.length - 1;
        if (uw >= 0 && Dw) jw = Math.max(0, VU(Fw[uw]).indexOf(Dw)), pw = uw + Uw;
        else if (Dw) {
          const ww = Dw.getBoundingClientRect(),
            Pw = Fw.map((Pw => {
              const Fw = Pw.getBoundingClientRect();
              return Uw > 0 ? Fw.top >= ww.top : Fw.bottom <= ww.bottom
            }));
          pw = Uw > 0 ? Pw.indexOf(!0) : Pw.lastIndexOf(!0)
        }
        for (let ow = pw; ow >= 0 && ow < Fw.length; ow += Uw) {
          const Pw = VU(Fw[ow]);
          if (Pw.length > 0) return void ww.setFocus(Pw[Math.min(jw, Pw.length - 1)], {
            byUser: !0
          })
        }
      },
      IU = (ww, Pw, Uw) => {
        var Fw, Dw;
        const uw = null !== (Fw = null === ww || void 0 === ww ? void 0 : ww.getFocused()) && void 0 !== Fw ? Fw : null,
          jw = null !== uw && void 0 !== uw && uw.closest("[data-pad-row]") ? "x" : "y",
          pw = null !== (Dw = uw ? Mw(uw, jw, Pw) : null) && void 0 !== Dw ? Dw : fw(Pw, jw);
        if (!pw) return;
        const ow = uw ? (0, Tw.u)(uw) : null;
        if (Yw(pw, jw, Uw * ("y" === jw ? pw.clientHeight : pw.clientWidth) * .85), !ww || !ow) return;
        const Lw = Sw(pw),
          Kw = ww.getEnabledCandidates(Pw).filter((ww => pw.contains(ww) && iw(ww.getBoundingClientRect(), Lw))),
          tw = zU(ow, Kw.map((ww => ww.getBoundingClientRect())));
        tw >= 0 && ww.setFocus(Kw[tw], {
          scroll: !1,
          byUser: !0
        })
      };
    let XU = null;
    const NU = (ww, Pw) => {
        var Uw, Fw;
        const Dw = Pw.querySelector("[data-pad-friends-column]"),
          uw = ww.getFocused();
        if (!Dw || !uw || !Dw.contains(uw)) return !1;
        const jw = ww.getEnabledCandidates(Pw).filter((ww => !Dw.contains(ww))),
          pw = zU((0, Tw.u)(uw), jw.map((ww => ww.getBoundingClientRect()))),
          ow = null === (Uw = XU) || void 0 === Uw ? void 0 : Uw.deref();
        return ww.setFocus(null !== ow && void 0 !== ow && ow.isConnected ? ow : null !== (Fw = jw[pw]) && void 0 !== Fw ? Fw : null, {
          byUser: !0
        }), !0
      },
      bU = ww => {
        const Pw = (0, Kw.e)(ww);
        return (0, hw.R)(Pw) || ZU.r.some((ww => (0, Kw.e)(ww) === Pw)) ? null : Pw
      },
      wF = (ww, Pw) => {
        const Uw = bU(Pw);
        return null !== Uw && ww.wasPressed(Uw)
      },
      PF = () => ((0, pU.c)(), (0, OU.e)("padMenuShortcut")),
      UF = () => "inGame" === ow.d.get("gameState") && (0, hU.b)({
        lobbyLeaderboardInfo: QU.b.get("lobbyLeaderboardInfo"),
        lobbyManage: QU.b.get("lobbyManage")
      }),
      FF = ww => null !== ww.closest(".Dropdown-root") || null !== ww.querySelector(".Dropdown-root.is-open"),
      DF = ww => null !== (0, RU.d)() && "popup" !== ww.layer.kind && !cU(ww.root) && !FF(ww.root),
      uF = (0, Ew.b)(hw.kb),
      jF = (0, Ew.b)(hw.kb),
      pF = (ww, Pw, Uw) => {
        if (((ww, Pw) => {
            const Uw = (0, Kw.e)("chat");
            return GU(Pw) && ww.isHeld(Uw) ? "hold" === vU.update(ww.wasPressed(Uw), ww.isHeld(Uw), performance.now(), Zw.e[(0, ew.k)().tapHoldTime].wheelMs) && (tw.c.consumeButton(Uw), Lw.l.Kt(xU.l), !0) : (vU.release(), !1)
          })(Pw, Uw.layer.kind)) return !0;
        const Fw = Uw.root;
        for (const [jw, pw] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Pw.wasPressed((0, Kw.e)(jw))) {
            const Pw = FF(Fw) ? null : cU(Fw);
            if (Pw) JU(ww, Fw, Pw, pw);
            else if (DF(Uw)) {
              var Dw;
              const Pw = ww ? new Set(ww.getEnabledCandidates(Fw)) : null;
              null !== (Dw = (0, RU.d)()) && void 0 !== Dw && Dw(pw) && ww && Pw && TU(ww, Fw, Pw, null)
            } else ww && rU(ww, Fw, pw);
            return !0
          } for (const [jw, pw, ow] of [
            ["menuPageUp", -1, uF],
            ["menuPageDown", 1, jF]
          ]) {
          const Uw = (0, Kw.e)(jw);
          if (Pw.wasPressed(Uw) && ow.reset(), ow.update(Pw.isHeld(Uw), performance.now())) return IU(ww, Fw, pw), !0
        }
        const uw = "popup" === Uw.layer.kind;
        if (wF(Pw, "pause")) return uw || (0, LU.u)() && "menu" !== Uw.layer.kind || (eU.b ? (0, CU.j)(PF()) : ((ww, Pw, Uw) => {
          yU(ww, Pw, Uw, (0, LU.u)() ? oU.p.SETTINGS : (0, CU.e)(), !0)
        })(ww, Fw, PF())), !0;
        if (wF(Pw, "leaderboard")) {
          if ("home" === Uw.layer.kind)(ww => {
            const Pw = [...ww.querySelectorAll("[data-pad-notifications]")].find(bw.k);
            Pw && (0, Tw.c)(Pw)
          })(Fw);
          else if (uw || eU.b) {
            if (!uw) {
              const Pw = UF(),
                Uw = Pw ? (0, EU.z)() : null,
                Dw = ww && Pw && null === Uw && (0, tU.k)(KU.b.stack()) ? new Set(ww.getEnabledCandidates(Fw)) : null;
              (0, LU.S)(PF(), Pw, Uw), ww && Dw && TU(ww, Fw, Dw, null)
            }
          } else((ww, Pw, Uw) => {
            yU(ww, Pw, Uw, oU.p.LOBBY_LEADERBOARD, "inGame" === ow.d.get("gameState"))
          })(ww, Fw, PF());
          return !0
        }
        return !1
      },
      oF = (ww, Pw, Uw) => {
        if (pF(ww, Pw, Uw)) return !0;
        const Fw = "home" === Uw.layer.kind;
        if (Pw.wasPressed((0, Kw.e)("menuSecondary"))) {
          const Pw = ww.getFocused(),
            Dw = Pw ? nU(Pw) : null;
          if (Dw) return (0, Tw.c)(Dw), !0;
          if (Fw) {
            const Pw = Uw.root.querySelector("[data-pad-search] input");
            return Pw && (0, bw.n)(Pw, Uw.root) ? (ww.setFocus(Pw, {
              byUser: !0
            }), (0, Tw.c)(Pw)) : ow.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Fw || !wF(Pw, "inventory")) && (((ww, Pw) => {
          var Uw, Fw;
          const Dw = Pw.querySelector("[data-pad-friends-column]");
          if (!Dw || !(0, bw.k)(Dw)) return void(0, LU.R)((0, OU.e)("padMenuShortcut"), oU.p.SOCIAL);
          if (NU(ww, Pw)) return;
          const uw = null !== (Uw = null === (Fw = Dw.querySelector("[data-pad-friends-start]")) || void 0 === Fw ? void 0 : Fw.getBoundingClientRect().top) && void 0 !== Uw ? Uw : -1 / 0,
            jw = ww.getEnabledCandidates(Dw),
            pw = jw.filter((ww => ww.getBoundingClientRect().top >= uw)),
            ow = pw.length > 0 ? pw : jw,
            Lw = SU(ow.map((ww => ww.getBoundingClientRect())));
          ww.setFocus(Lw >= 0 ? ow[Lw] : null, {
            byUser: !0
          })
        })(ww, Uw.root), !0)
      },
      LF = ww => {
        var Pw, Uw, Fw;
        const Dw = (0, Tw.v)(ww);
        if (null !== Dw) return Dw;
        const uw = (null !== (Pw = null !== (Uw = null !== (Fw = ww.getAttribute("aria-label")) && void 0 !== Fw ? Fw : ww.getAttribute("title")) && void 0 !== Uw ? Uw : ww.textContent) && void 0 !== Pw ? Pw : "").replace(/\s+/g, " ").trim();
        return uw ? `${ww.tagName}:${uw.slice(0,100)}` : null
      };
    class KF {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ww) {
        const Pw = this.history.indexOf(ww);
        if (Pw >= 0) {
          for (const ww of this.history.splice(Pw + 1)) this.remembered.delete(ww);
          return !0
        }
        return this.remembered.delete(ww), this.history.push(ww), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ww) {
        this.remembered.delete(ww);
        const Pw = this.history.indexOf(ww);
        Pw >= 0 && this.history.splice(Pw, 1)
      }
      remember(ww, Pw, Uw, Fw) {
        const Dw = LF(Pw),
          uw = (0, Tw.v)(Pw),
          jw = null !== uw && ((ww, Pw) => {
            let Uw = 0;
            for (const Fw of ww.querySelectorAll("[data-pad-key], [href]"))
              if ((Fw.getAttribute("data-pad-key") === Pw || Fw.getAttribute("href") === Pw) && (Uw++, Uw > 1)) return !0;
            return !1
          })(Uw, uw) ? Math.max(0, this.twins(Fw(), uw).indexOf(Pw)) : 0;
        this.remembered.set(ww, {
          element: new WeakRef(Pw),
          identity: Dw,
          ordinal: jw
        })
      }
      has(ww) {
        return this.remembered.has(ww)
      }
      recall(ww, Pw) {
        var Uw, Fw;
        const Dw = this.remembered.get(ww);
        if (!Dw) return null;
        const uw = Dw.element.deref();
        if (uw && Pw.includes(uw)) return uw;
        if (null === Dw.identity) return null;
        const jw = this.twins(Pw, Dw.identity);
        return null !== (Uw = null !== (Fw = jw[Dw.ordinal]) && void 0 !== Fw ? Fw : jw[0]) && void 0 !== Uw ? Uw : null
      }
      twins(ww, Pw) {
        return ww.filter((ww => LF(ww) === Pw))
      }
    }
    var tF = Uw(12073);
    const eF = () => {
        var ww, Pw;
        return null !== (ww = null === (Pw = (0, tF.f)()) || void 0 === Pw ? void 0 : Pw.root) && void 0 !== ww ? ww : null
      },
      QF = ww => ww ? {
        ...ww,
        root: eF()
      } : null;
    let hF = null,
      EF = null,
      ZF = (0, ew.k)().menuNavigation,
      gF = null;
    const WF = new aw;
    let nF = null;
    Lw.l.subscribe(ew.h, (() => {
      const ww = (0, ew.k)().menuNavigation;
      ww !== ZF && (ZF = ww, hF = null, EF = null)
    }));
    const sF = () => {
        var ww;
        return null !== (ww = hF) && void 0 !== ww ? ww : (0, ew.k)().menuNavigation
      },
      aF = ww => {
        if (HF()) {
          if (gF = QF(ww), "hybrid" === sF()) return WF.lock(), void(EF = EF ? null : eF());
          hF = "focus" === sF() ? "cursor" : "focus"
        }
      },
      AF = () => {
        const ww = gF;
        return gF = null, ww
      };
    let lF = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const dF = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Uw = lF.root === ww,
          Fw = Uw ? lF.firstSeenMs : Pw,
          Dw = lF.has || Pw - Fw > 1e3;
        return (!Uw || !Dw || Pw - lF.atMs > 250) && (lF = {
          root: ww,
          firstSeenMs: Fw,
          atMs: Pw,
          has: (0, bw.e)(ww)
        }), lF.has
      },
      HF = () => {
        const ww = eF();
        return null !== ww && dF(ww)
      },
      qF = () => {
        const ww = (0, tF.f)();
        return EF && (null === ww || void 0 === ww ? void 0 : ww.root) !== EF && (EF = null), (ww => {
          let {
            mode: Pw,
            hasLayer: Uw,
            hasCandidates: Fw,
            hybridCursorEngaged: Dw
          } = ww;
          return Uw ? "cursor" !== Pw && Fw() ? "hybrid" === Pw && Dw ? "cursor" : "focus" : "cursor" : null
        })({
          mode: sF(),
          hasLayer: null !== ww,
          hasCandidates: () => null !== ww && dF(ww.root),
          hybridCursorEngaged: null !== EF
        })
      },
      MF = () => "hybrid" === sF() && HF(),
      mF = "pad-focused";
    var fF = Uw(6993),
      BF = Uw(9694);
    const zF = "[data-pad-destructive]",
      YF = `${zF}, [data-pad-back]`,
      SF = ww => ({
        rect: ww.getBoundingClientRect(),
        destructive: ww.matches(zF),
        closes: null !== ww.closest("[data-pad-close-button]"),
        unavailable: ww.matches("[data-pad-unavailable]")
      }),
      iF = ww => {
        let {
          destructive: Pw,
          closes: Uw,
          unavailable: Fw
        } = ww;
        return Pw ? Uw ? 2 : 3 : Fw ? 1 : 0
      },
      kF = ww => {
        let Pw = -1;
        for (let Uw = 0; Uw < ww.length; Uw++) {
          if (Pw < 0) {
            Pw = Uw;
            continue
          }
          const Fw = ww[Uw],
            Dw = ww[Pw];
          iF(Fw) === iF(Dw) ? YU(Fw.rect, Dw.rect) < 0 && (Pw = Uw) : iF(Fw) < iF(Dw) && (Pw = Uw)
        }
        return Pw
      },
      xF = "[data-pad-tabs]",
      GF = "[data-pad-tab]",
      vF = (ww, Pw) => {
        const Uw = ww.querySelector(`${GF}[data-pad-selected='true']`);
        return Uw && Pw.includes(Uw) ? Uw : null
      },
      CF = (ww, Pw) => {
        let Uw = Pw;
        for (let Fw = Pw.parentElement; Fw && !Fw.contains(ww); Fw = Fw.parentElement) Uw = Fw;
        return Uw
      };
    class yF {
      constructor() {
        this.contentReturn = null
      }
      redirect(ww, Pw, Uw, Fw) {
        var Dw, uw;
        const jw = ww.closest(xF),
          pw = Pw.closest(xF);
        var ow;
        if (pw && pw !== jw) return jw || (this.contentReturn = new WeakRef(ww)), null !== (ow = vF(pw, Uw)) && void 0 !== ow ? ow : Pw;
        if (!jw || pw) return Pw;
        const Lw = CF(ww, Pw),
          Kw = null === (Dw = this.contentReturn) || void 0 === Dw ? void 0 : Dw.deref();
        return Kw && Lw.contains(Kw) && Uw.includes(Kw) ? Kw : null !== (uw = this.pickRegionStart(Lw, Mw(Pw, "y", Fw), Uw)) && void 0 !== uw ? uw : Pw
      }
      findTabContent(ww, Pw, Uw) {
        const Fw = ww.closest(xF);
        if (!Fw || !ww.matches(GF) || Fw.contains(Pw)) return null;
        const Dw = Pw.closest(xF);
        if (Dw && Number(Dw.dataset.padTabs) <= Number(Fw.dataset.padTabs)) return null;
        const uw = CF(ww, Pw);
        return Uw.some((ww => uw.contains(ww) && !ww.closest(YF))) || !Pw.closest(YF) ? uw : null
      }
      pickContentStart(ww, Pw, Uw) {
        return this.contentReturn = null, this.pickRegionStart(ww, Mw(ww, "y", Uw), Pw)
      }
      pickReplacedContentStart(ww, Pw, Uw, Fw) {
        if (!Pw.contains(ww)) return null;
        const Dw = CF(Pw, ww),
          uw = Uw.filter((ww => Pw.contains(ww) && !Dw.contains(ww) && !ww.closest(YF)));
        return 0 === uw.length ? null : (this.contentReturn = null, this.pickRegionStart(Pw, Mw(uw[0], "y", Fw), uw))
      }
      backToStrip(ww, Pw, Uw) {
        if (ww.closest(xF)) return null;
        const Fw = cU(Uw);
        for (const Dw of Uw.querySelectorAll(xF)) {
          if (Number(Dw.dataset.padTabs) <= 1 || Dw === Fw) continue;
          const uw = vF(Dw, Pw),
            jw = uw ? CF(ww, Dw).parentElement : null;
          if (uw && jw && jw !== Uw && Uw.contains(jw)) return this.contentReturn = new WeakRef(ww), uw
        }
        return null
      }
      pickRegionStart(ww, Pw, Uw) {
        const Fw = Sw(Pw),
          Dw = ww => {
            const Pw = Uw.filter((Pw => ww.contains(Pw) && !Pw.closest(xF) && iw(Pw.getBoundingClientRect(), Fw))),
              Dw = kF(Pw.map(SF));
            return Dw >= 0 ? Pw[Dw] : null
          };
        for (const uw of (0, bw.d)(ww)) {
          const ww = Dw(uw);
          if (ww) return ww
        }
        for (const uw of ww.querySelectorAll(xF)) {
          const ww = vF(uw, Uw);
          if (ww) return ww
        }
        return Dw(ww)
      }
    }
    const RF = "[data-pad-default-focus], .Dropdown-option.is-selected",
      OF = ".Dropdown-root.is-open > .Dropdown-menu",
      cF = "[data-pad-no-step-in]",
      TF = "[data-pad-tabs]",
      JF = "[data-pad-press-area]",
      VF = ww => {
        let Pw = ww;
        for (let Uw = 0; Pw && Uw <= 4; Uw++, Pw = Pw.parentElement) {
          const Uw = Pw.querySelector(".CircleInfo");
          if (Uw) return Pw === ww || Pw.querySelectorAll(bw.b).length <= 1 ? Uw : null;
          if (Pw !== ww && Pw.querySelectorAll(bw.b).length > 1) return null
        }
        return null
      },
      rF = (ww, Pw, Uw) => {
        (0, Tw.n)(ww, Pw, Uw);
        const Fw = null !== ww && void 0 !== ww && ww.isConnected ? VF(ww) : null,
          Dw = VF(Pw);
        Fw !== Dw && (0, Tw.n)(Fw, Dw, Dw ? (0, Tw.u)(Dw) : Uw, {
          leaveBelow: ww,
          enterBelow: Pw
        })
      },
      IF = ww => ww.getBoundingClientRect(),
      XF = (ww, Pw, Uw) => {
        const Fw = new Set(Uw);
        for (let Dw = ww; Dw; Dw = Dw === Pw ? null : Dw.parentElement)
          if (Fw.has(Dw)) return Dw;
        return null
      },
      NF = (ww, Pw) => !ww.root || ww.root === Pw || Pw.matches(OF) && ww.root.contains(Pw);
    const bF = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new KF, this.tabStripNav = new yF, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Ew.b)(hw.y), this.dpadRepeats = new Map(hw.K.map((ww => [ww, (0, Ew.b)(hw.O)]))), this.stickRepeat = new hw.e((0, Ew.b)(hw.ob)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ww = tw.c.register({
            name: "focus",
            isActive: () => (0, Qw.k)() && "focus" === qF(),
            onFrame: ww => {
              this.onFrame(ww)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ww => (0, tw.d)(ww) || ww === (0, Kw.e)("menuConfirm") && (0, Tw.C)((0, Qw.b)())
          }),
          Pw = (0, tF.j)((ww => {
            const Pw = (0, tF.o)(ww);
            null === ww.memoryKey && this.memory.forget(Pw), Pw === this.layerKey && (this.layerKey = null)
          }));
        let Uw = -1 / 0;
        const Fw = jw.g.onFrame((ww => {
            (0, Qw.k)() || ww.timestampMs - Uw < 100 || (Uw = ww.timestampMs, (0, tF.f)())
          })),
          Dw = ww => {
            ww.isTrusted && ww.target instanceof Element && jw.g.getActivePad() && this.noteChosenStop(ww.target)
          };
        return document.addEventListener("click", Dw, !0), () => {
          ww(), Pw(), Fw(), document.removeEventListener("click", Dw, !0), this.deactivate()
        }
      }
      noteChosenStop(ww) {
        var Pw, Uw;
        const Fw = (0, tF.f)();
        if (!Fw || !Fw.root.contains(ww)) return;
        const Dw = null !== (Pw = null === (Uw = ww.closest(".Dropdown-root")) || void 0 === Uw ? void 0 : Uw.querySelector(".Dropdown-control")) && void 0 !== Pw ? Pw : ww,
          uw = XF(Dw, Fw.root, this.getEnabledCandidates(Fw.root));
        if (!uw) return;
        const jw = (0, tF.o)(Fw.layer);
        jw === this.layerKey && Fw.root === this.layerRoot || this.beginLayer(Fw, jw), this.wasActive ? this.setFocus(uw, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = uw, this.lastFocusedCentre = (0, Tw.u)(uw), this.rememberFocus(uw), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
      deactivate() {
        var ww;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const ww of this.dpadRepeats.values()) ww.reset();
          this.stickRepeat.reset(), null !== (ww = this.focused) && void 0 !== ww && ww.isConnected && rF(this.focused, null, (0, Tw.u)(this.focused)), this.notify()
        }
      }
      setFocus(ww) {
        var Pw;
        let {
          scroll: Uw = !0,
          byUser: Fw = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Fw && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ww === this.focused) return;
        const Dw = null !== (Pw = this.focused) && void 0 !== Pw && Pw.isConnected ? this.focused : null;
        if (this.focused = ww, ww) {
          Uw && (ww.classList.add(mF), ww.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Fw && ((ww, Pw) => {
            const Uw = Pw.closest("[data-pad-friends-column]");
            Uw && ww && !Uw.contains(ww) && (XU = new WeakRef(ww))
          })(Dw, ww);
          const Pw = (0, Tw.u)(ww);
          this.lastFocusedCentre = Pw, this.movedInLayer && this.rememberFocus(ww), rF(Dw, ww, Pw), "false" === ww.getAttribute("aria-pressed") && ww.closest("[data-pad-select-on-focus]") && (0, Tw.c)(ww)
        } else Dw && rF(Dw, null, (0, Tw.u)(Dw));
        this.notify()
      }
      rememberFocus(ww) {
        const Pw = this.layerRoot;
        this.layerKey && Pw && this.memory.remember(this.layerKey, ww, Pw, (() => this.getEnabledCandidates(Pw)))
      }
      noteCursorActivation(ww) {
        const Pw = (0, tF.f)();
        if (!Pw || !Pw.root.contains(ww)) return;
        const Uw = this.getEnabledCandidates(Pw.root),
          Fw = new Set(Uw);
        let Dw = ww;
        for (; Dw && !Fw.has(Dw);) Dw = Dw === Pw.root ? null : Dw.parentElement;
        if (!(Dw instanceof HTMLElement)) return;
        const uw = (0, tF.o)(Pw.layer);
        this.memory.enter(uw), this.memory.remember(uw, Dw, Pw.root, (() => Uw))
      }
      notePageEnteredByCursor(ww) {
        return this.memory.enter(ww)
      }
      recallStop(ww, Pw) {
        return this.findRemembered(ww, Pw)
      }
      focusWhenFound(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ww,
          untilMs: performance.now() + Pw,
          holdWhile: Uw
        }
      }
      getEnabledCandidates(ww) {
        return (0, bw.c)(ww).filter((ww => !(0, bw.r)(ww)))
      }
      onFrame(ww) {
        var Pw;
        const Uw = (0, tF.f)();
        if (!Uw) return;
        const Fw = null !== (Pw = this.findOpenDropdown(Uw)) && void 0 !== Pw ? Pw : Uw,
          Dw = performance.now(),
          uw = (0, tF.o)(Fw.layer);
        if (uw !== this.layerKey || Fw.root !== this.layerRoot) {
          const Pw = this.focused;
          if (null !== this.layerKey && Fw.root === this.layerRoot && Pw && (0, bw.n)(Pw, Fw.root)) this.continueLayer(uw, Pw), this.wasActive || this.resume(Fw.root, Dw);
          else {
            const Pw = !this.wasActive && !ww.wokeDevice,
              jw = "death" === this.layerKind || Pw,
              pw = this.enterLayer(Fw, uw);
            "popup" !== Fw.layer.kind || Fw !== Uw || pw ? "menu" === Fw.layer.kind && jw && "inGame" === ow.d.get("gameState") && !(0, pU.d)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Dw + fF.e) : (this.pressGuardExtends = Pw, this.pressGuardUntilMs = Dw + (Pw ? fF.e : jw ? 500 : 250))
          }
        } else this.wasActive || this.resume(Fw.root, Dw);
        if (this.layerKind = Fw.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ww.wokeDevice && this.focusPointedStop(Fw.root), this.validateFocus(Fw, Dw), Dw < this.pressGuardUntilMs && this.pressGuardExtends && (ww.wasPressed((0, Kw.e)("menuConfirm")) || ww.wasPressed((0, Kw.e)("menuBack"))) && (this.pressGuardUntilMs = Dw + fF.e), Dw >= this.pressGuardUntilMs && this.handleButtons(ww, Fw)) return;
        const jw = "hybrid" === sF();
        if (jw && (ww => {
            const Pw = eF();
            return Pw !== nF && (nF = Pw, WF.lock()), WF.update(ww, (0, ew.k)().moveDeadzone)
          })(ww.leftStick)) return pw = this.getHandoff(), gF = QF(pw), EF = eF(), void tw.c.handOffHeldInput();
        var pw;
        this.handleDirections(ww, Fw, Dw, !jw), this.handleScroll(ww, Fw)
      }
      findOpenDropdown(ww) {
        const Pw = ww.root.querySelector(OF);
        if (!Pw || !(0, bw.k)(Pw)) return null;
        let Uw = this.dropdownLayers.get(Pw);
        return Uw || (this.dropdownLayerCounter++, Uw = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ww.layer.kind,
          getRoot: () => Pw,
          close: () => {
            (0, Tw.h)(Pw)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Pw, Uw)), {
          layer: Uw,
          root: Pw,
          order: ww.order
        }
      }
      focusPointedStop(ww) {
        const Pw = (0, Qw.b)(),
          Uw = Pw ? document.elementFromPoint(Pw.x, Pw.y) : null;
        if (!Uw || !ww.contains(Uw)) return;
        const Fw = XF(Uw, ww, this.getEnabledCandidates(ww));
        Fw && this.setFocus(Fw, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ww, Pw) {
        const Uw = this.beginLayer(ww, Pw),
          Fw = AF();
        return Fw && NF(Fw, ww.root) ? (this.takeOver(ww.root, Fw, this.enteredLayerAtMs), Uw) : (this.restoreLayerFocus(ww.root, Uw), Uw)
      }
      beginLayer(ww, Pw) {
        return this.layerKey = Pw, this.layerRoot = ww.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Pw)
      }
      restoreLayerFocus(ww, Pw) {
        const Uw = Pw && this.layerKey ? this.findRemembered(ww, this.layerKey) : null;
        this.restoredFromMemory = null !== Uw, this.setFocus(null !== Uw && void 0 !== Uw ? Uw : this.pickInitial(ww, {
          waitForContent: !0
        }))
      }
      continueLayer(ww, Pw) {
        this.layerKey = ww;
        const Uw = this.memory.enter(ww);
        this.restoreOnFocusLoss = Uw, this.movedInLayer && !Uw && this.rememberFocus(Pw)
      }
      resume(ww, Pw) {
        var Uw;
        const Fw = AF();
        Fw && NF(Fw, ww) ? this.takeOver(ww, Fw, Pw) : null !== (Uw = this.focused) && void 0 !== Uw && Uw.isConnected && rF(null, this.focused, (0, Tw.u)(this.focused))
      }
      pickPreferred(ww) {
        var Pw;
        return null !== (Pw = this.layerKey ? this.findRemembered(ww, this.layerKey) : null) && void 0 !== Pw ? Pw : this.pickInitial(ww, {
          waitForContent: !0
        })
      }
      findRemembered(ww, Pw) {
        return this.memory.has(Pw) ? this.memory.recall(Pw, this.getEnabledCandidates(ww)) : null
      }
      getHandoff() {
        var ww, Pw, Uw;
        const Fw = null !== (ww = this.focused) && void 0 !== ww && ww.isConnected ? this.focused : null,
          Dw = null !== (Pw = this.layerRoot) && void 0 !== Pw && Pw.isConnected ? this.layerRoot : null;
        return {
          point: Fw ? (0, Tw.u)(Fw) : null !== (Uw = this.lastFocusedCentre) && void 0 !== Uw ? Uw : this.getLayerStartPoint(Dw),
          element: Fw,
          direction: null
        }
      }
      getLayerStartPoint(ww) {
        if (!ww) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Pw = this.pickInitial(ww, {
          includeDisabled: !0
        });
        return (0, Tw.u)(null !== Pw && void 0 !== Pw ? Pw : ww)
      }
      takeOver(ww, Pw, Uw) {
        const {
          element: Fw,
          direction: Dw,
          point: uw
        } = Pw, jw = Fw instanceof HTMLElement && (0, bw.n)(Fw, ww) ? Fw : null;
        if (!Dw) {
          const Pw = this.focused;
          return jw ? this.setFocus(jw, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ww, uw), void(this.focused && this.focused === Pw && this.focused.isConnected && rF(null, this.focused, (0, Tw.u)(this.focused)))
        }
        if (this.dpadRepeats.get(Dw).update(!0, Uw), jw) return this.setFocus(jw, {
          scroll: !1,
          byUser: !0
        }), void this.move(ww, Dw, Uw, !0);
        const pw = this.getEnabledCandidates(ww),
          ow = pw.map(IF),
          Lw = qU(new DOMRect(uw.x, uw.y, 0, 0), ow, Dw),
          Kw = Lw >= 0 ? Lw : zU(uw, ow);
        this.setFocus(Kw >= 0 ? pw[Kw] : this.pickInitial(ww), {
          byUser: !0
        })
      }
      focusNearest(ww, Pw) {
        const Uw = this.getEnabledCandidates(ww),
          Fw = zU(Pw, Uw.map(IF));
        this.setFocus(Fw >= 0 ? Uw[Fw] : this.pickInitial(ww), {
          byUser: !0
        })
      }
      pickDefault(ww) {
        let {
          includeDisabled: Pw = !1,
          exclude: Uw = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Fw = [...ww.querySelectorAll(RF)].filter((Fw => (null === Uw || void 0 === Uw || !Uw.has(Fw)) && (Pw ? (0, bw.t)(Fw, ww) : (0, bw.n)(Fw, ww)))),
          Dw = kF(Fw.map(SF));
        return Dw >= 0 ? Fw[Dw] : null
      }
      pickNewAreaStart(ww, Pw) {
        const Uw = [...ww.querySelectorAll(JF)].filter(bw.k);
        for (const Fw of [...(0, bw.d)(ww), ...Uw]) {
          if (Pw.has(Fw)) continue;
          const ww = this.getEnabledCandidates(Fw),
            Uw = kF(ww.map(SF));
          if (Uw >= 0) return ww[Uw]
        }
        return null
      }
      pickInitial(ww) {
        let {
          includeDisabled: Pw = !1,
          waitForContent: Uw = !1,
          enteredAtMs: Fw = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Dw = this.pickDefault(ww, {
          includeDisabled: Pw
        });
        if (Dw) return Dw;
        const uw = ww => Pw ? (0, bw.c)(ww) : this.getEnabledCandidates(ww);
        let jw = [];
        for (const ew of (0, bw.d)(ww))
          if (jw = uw(ew), jw.length > 0) break;
        if (0 === jw.length) {
          if (Uw && performance.now() - Fw < 1e4 && (0, bw.g)(ww)) return null;
          jw = uw(ww)
        }
        const pw = jw.map(IF),
          ow = Sw(null),
          Lw = jw.filter(((ww, Pw) => iw(pw[Pw], ow))),
          Kw = Lw.length > 0 ? Lw : jw,
          tw = kF(Kw.map(SF));
        return tw >= 0 ? Kw[tw] : null
      }
      validateFocus(ww, Pw) {
        if (this.pendingFocus) {
          var Uw, Fw;
          const Dw = this.pendingFocus.find();
          if (Dw && (0, bw.n)(Dw, ww.root)) return this.pendingFocus = null, void this.setFocus(Dw, {
            byUser: !0
          });
          Pw > this.pendingFocus.untilMs && (null === (Uw = (Fw = this.pendingFocus).holdWhile) || void 0 === Uw || !Uw.call(Fw)) && (this.pendingFocus = null)
        }
        const Dw = this.focused,
          uw = !!Dw && (0, bw.n)(Dw, ww.root);
        if (!(!uw && Dw && Dw === this.lastActivated && Pw - this.lastActivatedAtMs < 5e3 && ww.root.contains(Dw) && (0, bw.k)(Dw) && (0, bw.r)(Dw))) {
          if (!uw && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Pw, void this.restoreLayerFocus(ww.root, !0);
          if ((!uw || !this.movedInLayer && !this.scrolledInLayer) && !(Pw - this.lastRefocusCheckMs < (uw ? 200 : 50)))
            if (this.lastRefocusCheckMs = Pw, uw) {
              const Uw = Pw - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ww.root) : null,
                Fw = null !== Uw && void 0 !== Uw ? Uw : this.restoredFromMemory ? null : this.pickDefault(ww.root);
              Fw && Fw !== Dw && this.setFocus(Fw)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Pw = this.pendingFocus;
                return this.focusNearest(ww.root, this.lastFocusedCentre), void(this.pendingFocus = Pw)
              }
              this.setFocus(this.pickPreferred(ww.root))
            }
        }
      }
      handleButtons(ww, Pw) {
        if (ww.wasPressed((0, Kw.e)("menuToggleCursor"))) return aF(this.getHandoff()), !0;
        if (ww.wasPressed((0, Kw.e)("menuBack"))) {
          const ww = (0, Tw.h)(Pw.root);
          return ww ? this.setFocus(ww, {
            byUser: !0
          }) : NU(this, Pw.root) || ((0, Tw.d)(Pw.root) ? this.returnToOpener(Pw.root) : this.backToStrip(Pw.root) || (0, tF.d)()), !0
        }
        const Uw = (0, Kw.e)("menuConfirm");
        var Fw, Dw;
        ww.wasPressed(Uw) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Fw = null === (Dw = this.focused) || void 0 === Dw ? void 0 : Dw.getAttribute("data-pad-repeat")) && void 0 !== Fw ? Fw : null, this.confirmRepeated = ww.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ww.wasReleased(Uw)) {
          const ww = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ww && !this.confirmRepeated && ww === this.focused && ww.isConnected && !(0, bw.r)(ww)) {
            const Uw = ww.matches("[data-pad-tab]") ? ww.closest(TF) : null;
            Uw ? this.enterTab(ww, Uw, Pw.root, performance.now()) : this.activate(ww)
          }
          return !0
        }
        return this.repeatConfirm(ww, Uw), oF(this, ww, Pw)
      }
      repeatConfirm(ww, Pw) {
        const Uw = this.confirmPressedOn;
        Uw && null !== this.confirmRepeatKey && ww.isHeld(Pw) && (Uw === this.focused && Uw.isConnected && !(0, bw.r)(Uw) && Uw.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Uw.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Uw)) : this.confirmRepeatKey = null)
      }
      backToStrip(ww) {
        const Pw = this.focused;
        if (!(0, ew.k)().menuBackToCategories) return !1;
        const Uw = null !== Pw && void 0 !== Pw && Pw.isConnected ? this.tabStripNav.backToStrip(Pw, this.getEnabledCandidates(ww), ww) : null;
        return Uw && this.setFocus(Uw, {
          byUser: !0
        }), null !== Uw
      }
      returnToOpener(ww) {
        const Pw = this.lastActivatedKey;
        Pw && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Uw;
          return null !== (Uw = this.getEnabledCandidates(ww).find((ww => (0, Tw.v)(ww) === Pw))) && void 0 !== Uw ? Uw : null
        })))
      }
      activate(ww) {
        var Pw;
        if ((0, BF.d)(ww) || (0, Tw.z)(ww)) return;
        this.lastActivatedKey = null !== (Pw = (0, Tw.v)(ww)) && void 0 !== Pw ? Pw : this.lastActivatedKey, this.lastActivated = ww, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ww);
        const Uw = this.layerRoot;
        if (Uw) {
          const Pw = new Set(Uw.querySelectorAll(RF)),
            Fw = new Set(Uw.querySelectorAll(`[data-pad-initial-area], ${JF}`)),
            Dw = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Dw;
            return (0, bw.n)(ww, Uw) ? null : null !== (Dw = this.pickDefault(Uw, {
              exclude: Pw
            })) && void 0 !== Dw ? Dw : this.pickNewAreaStart(Uw, Fw)
          }), 5e3, (() => ww.isConnected && (0, bw.r)(ww) && performance.now() - Dw < 6e4))
        }(0, Tw.c)(ww), (0, Tw.e)(ww)
      }
      handleDirections(ww, Pw, Uw, Fw) {
        const Dw = GU(Pw.layer.kind) ? (0, Kw.e)("chat") : null;
        for (const pw of hw.K) {
          this.dpadRepeats.get(pw).update(ww.isHeld(pw), Uw) && (pw !== Dw || ww.wasPressed(pw)) && this.move(Pw.root, pw, Uw, !0)
        }
        const uw = Fw ? (0, hw.l)(ww.leftStick, (0, ew.k)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          jw = this.stickRepeat.update((0, hw.rb)(uw), Uw);
        if (jw && this.move(Pw.root, jw, Uw, !0), this.retryMove && Uw >= this.retryMove.atMs) {
          const {
            direction: ww
          } = this.retryMove;
          this.retryMove = null, this.move(Pw.root, ww, Uw, !1)
        }
      }
      move(ww, Pw, Uw, Fw) {
        var Dw;
        let uw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Dw = this.tabOpenWait) || void 0 === Dw ? void 0 : Dw.wait) && Pw === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const jw = this.focused;
        if (!jw || !jw.isConnected) {
          const Pw = this.pickInitial(ww);
          return void(Pw && this.setFocus(Pw, {
            byUser: !0
          }))
        }
        const pw = "Left" === Pw || "Right" === Pw,
          ow = pw ? (0, BF.d)(jw) : null;
        if (ow) return void ow.adjust("Left" === Pw ? -1 : 1);
        const Lw = ww => null !== ww.closest("[data-pad-friends-column]"),
          Kw = Lw(jw),
          tw = IF(jw),
          ew = pw || jw.closest(TF) ? null : (ww => {
            const Pw = new Map;
            return Uw => {
              const Fw = Uw.closest(TF);
              if (!Fw) return !1;
              let Dw = Pw.get(Fw);
              if (void 0 === Dw) {
                const Uw = IF(Fw);
                Dw = HU(ww, Uw) && (Uw.right <= ww.left || Uw.left >= ww.right), Pw.set(Fw, Dw)
              }
              return Dw
            }
          })(tw),
          Qw = null !== jw.closest(cF),
          hw = this.getEnabledCandidates(ww).filter((ww => ww !== jw && (pw || Lw(ww) === Kw) && !(null !== ew && void 0 !== ew && ew(ww)) && (Qw || !ww.closest(cF)))),
          Ew = hw.map(IF),
          Zw = Mw(jw, "y", ww),
          gw = Sw(Zw);
        if (!uw && !iw(tw, gw)) {
          const ww = hw.filter(((ww, Pw) => iw(Ew[Pw], gw)));
          if (ww.length > 0) {
            const Pw = {
              x: gw.left + gw.width / 2,
              y: gw.top + gw.height / 2
            };
            return void this.setFocus(ww[zU(Pw, ww.map(IF))], {
              byUser: !0
            })
          }
        }
        const Ww = pw ? ((ww, Pw, Uw) => {
            const Fw = IF(ww),
              Dw = ww.closest(TF),
              uw = Dw ? IF(Dw) : null;
            return Pw.map(((Pw, jw) => {
              const pw = Uw[jw];
              if (pw.bottom > Fw.top && pw.top < Fw.bottom) return !0;
              const ow = Pw.closest(TF);
              if (Dw && uw) return ow !== Dw && (null !== ow || pw.bottom <= uw.top || pw.top >= uw.bottom);
              if (ow) return !HU(Fw, IF(ow));
              let Lw = ww;
              for (let Uw = ww.parentElement; Uw && !Uw.contains(Pw); Uw = Uw.parentElement) Lw = Uw;
              const Kw = IF(Lw);
              return pw.right > Kw.left && pw.left < Kw.right
            }))
          })(jw, hw, Ew) : void 0,
          nw = pw && !jw.closest(TF) ? (ww => ww.map((ww => !ww.closest(YF))))(hw) : void 0,
          sw = ((ww, Pw) => {
            const Uw = [];
            for (let Dw = ww; Dw; Dw = Dw.parentElement) Uw.push(Dw);
            const Fw = new Map;
            return Uw.forEach(((ww, Pw) => {
              Fw.set(ww, Uw.length - 1 - Pw)
            })), Pw.map((ww => {
              for (let Pw = ww; Pw; Pw = Pw.parentElement) {
                const ww = Fw.get(Pw);
                if (void 0 !== ww) return ww
              }
              return -1
            }))
          })(jw, hw),
          aw = pw ? "x" : "y",
          Aw = Mw(jw, aw, ww);
        let lw = qU(tw, Ew, Pw, sw, Ww, nw);
        if (lw >= 0 && Aw && !Aw.contains(hw[lw])) {
          const ww = hw.flatMap(((ww, Pw) => Aw.contains(ww) ? [Pw] : [])),
            Uw = Pw => Pw && ww.map((ww => Pw[ww])),
            Fw = qU(tw, ww.map((ww => Ew[ww])), Pw, ww.map((ww => sw[ww])), Uw(Ww), Uw(nw));
          lw = Fw >= 0 ? ww[Fw] : lw
        }
        if (lw >= 0) return void this.moveTo(jw, hw[lw], hw, ww, Pw, uw);
        if (!Fw) return;
        const dw = "Right" === Pw || "Down" === Pw ? 1 : -1;
        if (Aw && zw(Aw, aw, dw)) {
          const ww = "y" === aw ? Aw.clientHeight : Aw.clientWidth;
          Yw(Aw, aw, dw * ww * .5), this.retryMove = {
            direction: Pw,
            atMs: Uw + 80
          }
        }
      }
      moveTo(ww, Pw, Uw, Fw, Dw, uw) {
        const jw = this.tabStripNav.findTabContent(ww, Pw, Uw);
        jw && "true" !== ww.dataset.padSelected ? this.openTab(ww, jw, Fw, Dw) : uw && !jw || this.setFocus(this.tabStripNav.redirect(ww, Pw, Uw, Fw), {
          byUser: !0
        })
      }
      openTab(ww, Pw, Uw, Fw) {
        const Dw = Pw.parentElement;
        (0, Tw.c)(ww), this.focusWhenFound((() => "true" !== ww.dataset.padSelected ? null : Pw.isConnected ? this.tabStripNav.pickContentStart(Pw, this.getEnabledCandidates(Uw), Uw) : Dw ? this.tabStripNav.pickReplacedContentStart(ww, Dw, this.getEnabledCandidates(Uw), Uw) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Fw
        }
      }
      enterTab(ww, Pw, Uw, Fw) {
        this.move(Uw, (ww => {
          const Pw = [...ww.querySelectorAll(GF)].filter((Pw => Pw.closest(xF) === ww));
          if (Pw.length >= 2) {
            const ww = Pw[0].getBoundingClientRect(),
              Uw = Pw[1].getBoundingClientRect();
            return Math.abs(Uw.top - ww.top) > Math.abs(Uw.left - ww.left) ? "Right" : "Down"
          }
          const Uw = ww.getBoundingClientRect();
          return Uw.height > Uw.width ? "Right" : "Down"
        })(Pw), Fw, !1, !0), this.focused !== ww || this.pendingFocus || this.activate(ww)
      }
      handleScroll(ww, Pw) {
        const Uw = (0, hw.l)(ww.rightStick, .2);
        if (0 === Uw.x && 0 === Uw.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Fw = ww.dtMs / 1e3;
        for (const uw of ["x", "y"]) {
          var Dw;
          const ww = Uw[uw];
          if (0 === ww) continue;
          const jw = null !== (Dw = Mw(this.focused, uw, Pw.root)) && void 0 !== Dw ? Dw : fw(Pw.root, uw);
          if (!jw) continue;
          const pw = Math.sign(ww) * ww * ww * 1500 * Fw + this.scrollRemainder[uw],
            ow = Math.trunc(pw);
          this.scrollRemainder[uw] = pw - ow, 0 !== ow && (Yw(jw, uw, ow), this.scrolledInLayer = !0)
        }
      }
    };
    var wD = Uw(11586);
    var PD = Uw(12080),
      UD = Uw(12084);
    const FD = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      DD = {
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
          ...FD,
          minIntervalMs: 1e3
        },
        preview: {
          ...FD,
          minIntervalMs: 0
        }
      };
    const uD = new class {
        constructor(ww) {
          this.deps = ww, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ww => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ww))
          }
        }
        play(ww, Pw) {
          const Uw = DD[ww];
          if (!this.deps.isVibrationOn() || Uw.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Fw = this.lastPlayedMs[ww];
          if (void 0 !== Fw && Pw - Fw < Uw.minIntervalMs) return !1;
          const Dw = this.deps.getActuator();
          if (!Dw) return !1;
          this.lastPlayedMs[ww] = Pw;
          const {
            duration: uw,
            strongMagnitude: jw,
            weakMagnitude: pw
          } = Uw;
          try {
            Dw.playEffect("dual-rumble", {
              duration: uw,
              strongMagnitude: jw,
              weakMagnitude: pw
            }).catch(this.logFailure)
          } catch (ow) {
            this.logFailure(ow)
          }
          return !0
        }
      }({
        getActuator: () => (ww => {
          const Pw = null === ww || void 0 === ww ? void 0 : ww.vibrationActuator;
          return "function" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.playEffect) ? Pw : null
        })(jw.g.getActiveGamepad()),
        isVibrationOn: () => (0, ew.k)().vibration,
        isPadInUse: Qw.k
      }),
      jD = ww => {
        uD.play(ww, performance.now())
      };
    var pD = Uw(11591),
      oD = Uw(5843),
      LD = Uw(833),
      KD = Uw(36),
      tD = Uw(1235);
    class eD {
      constructor(ww) {
        this.deps = ww
      }
      check() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Pw = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Pw) return "skipped";
        const Uw = ww ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Uw || this.deps.readReportedVisitId() === Uw ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Uw), this.deps.Wt(Pw, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const QD = "controllerUsageReportedVisit";
    var hD = Uw(1813),
      ED = Uw(2360),
      ZD = Uw(1938),
      gD = Uw(1577);
    const WD = ww => ({
        translationKey: `controller:${ww}`
      }),
      nD = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: WD("padButtonView"),
        Menu: WD("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: WD("padButtonDpadUp"),
        Down: WD("padButtonDpadDown"),
        Left: WD("padButtonDpadLeft"),
        Right: WD("padButtonDpadRight"),
        Home: WD("padButtonHome"),
        LeftStick: WD("padButtonLeftStick"),
        RightStick: WD("padButtonRightStick")
      },
      sD = {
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
          View: WD("padButtonCreate"),
          Menu: WD("padButtonOptions")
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
      aD = (ww, Pw) => {
        var Uw;
        const Fw = null !== (Uw = sD[ww][Pw]) && void 0 !== Uw ? Uw : nD[Pw];
        return "string" === typeof Fw ? Fw : (0, Dw.A)(gD.i.get().getCurrentLanguageCode(), Fw.translationKey)
      },
      AD = ww => {
        let {
          glyph: Pw,
          family: Uw,
          className: Fw
        } = ww;
        const Dw = (0, Qw.E)(),
          uw = null !== Uw && void 0 !== Uw ? Uw : Dw,
          jw = (0, pD.g)(uw, Pw);
        return (0, vw.jsx)("span", {
          className: Gw()("ControllerGlyph", Fw),
          role: "img",
          "aria-label": aD(uw, Pw),
          style: {
            "--pad-glyph-mask": `url(${jw})`,
            "--pad-glyph-aspect": (0, pD.c)(uw, Pw)
          }
        })
      };
    var lD = Uw(2581);
    const dD = ww => {
      let {
        action: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Dw.F)();
      switch (Pw.kind) {
        case "reload":
          return (0, vw.jsx)("span", {
            children: Uw("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, vw.jsx)(lD.d, {
            text: Pw.description ? [{
              icon: Pw.icon
            }, ` ${Pw.description}`] : [{
              icon: Pw.icon
            }]
          });
        case "touchButton":
          return (0, vw.jsx)(lD.d, {
            text: Pw.label
          })
      }
    };
    var HD = Uw(12093);
    const qD = ww => {
      let {
        hold: Pw
      } = ww;
      return (0, vw.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Pw.holdMs}ms`
        },
        children: (0, vw.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Pw.id)
    };
    var MD = Uw(12115),
      mD = Uw(12123),
      fD = Uw(12127),
      BD = Uw(12111);
    const zD = () => {
        const {
          gameState: ww
        } = (0, ow.p)(["gameState"]), Pw = (0, Qw.A)(), [Fw, Dw] = (0, kw.useState)(!1), [uw, jw] = (0, kw.useState)(!1);
        return (0, kw.useEffect)((() => {
          "inGame" === ww && Dw(!0)
        }), [ww]), (0, kw.useEffect)((() => {
          if (!Fw) return;
          let ww = null,
            Pw = !1;
          return Promise.all([Uw.e(103), Uw.e(125), Uw.e(349), Uw.e(350), Uw.e(114), Uw.e(319), Uw.e(168)]).then((() => Uw(43659))).then((ww => ww.startWasmPadGameplay)).then((Uw => {
            Pw || (ww = Uw())
          })).catch((ww => {
            console.error("Pad gameplay failed to load", ww), Pw || jw(!0)
          })), () => {
            var Uw;
            Pw = !0, null === (Uw = ww) || void 0 === Uw || Uw()
          }
        }), [Fw]), (0, kw.useEffect)((() => {
          uw && Pw && (jw(!1), hD.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ww => {
            !0 === ww && (0, ED.reloadBloxd)()
          })))
        }), [uw, Pw]), (0, vw.jsxs)(vw.Fragment, {
          children: [(0, vw.jsx)(YD, {}), (0, vw.jsx)(SD, {}), (0, vw.jsx)(iD, {})]
        })
      },
      YD = () => {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = (0, Qw.A)(), {
          gameState: Uw,
          isUiHidden: Fw
        } = (0, ow.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: uw
        } = (0, ew.u)(), jw = (0, HD.h)(), pw = (0, HD.j)(), [Lw, tw] = (0, kw.useState)(fD.d);
        return (0, ZD.i)(BD.s, tw), !Pw || uw || Fw || "inGame" !== Uw || !jw && !Lw ? null : (0, vw.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [jw && (0, vw.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, vw.jsx)(AD, {
              glyph: (0, Kw.e)("actionButton")
            }), (0, vw.jsx)(dD, {
              action: jw
            }), pw && (0, vw.jsx)("span", {
              className: "PadActionHintMore",
              children: ww("controller:gameplayActionWheelHint")
            })]
          }), Lw && (0, vw.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, vw.jsx)(AD, {
              glyph: (0, Kw.e)("pickBlock")
            }), (0, vw.jsx)("span", {
              children: ww("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      SD = () => {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = (0, Qw.A)(), {
          gameState: Uw,
          isUiHidden: Fw
        } = (0, ow.p)(["gameState", "isUiHidden"]), [uw, jw] = (0, kw.useState)(MD.d);
        return (0, ZD.i)(BD.r, jw), Pw && !Fw && "inGame" === Uw && uw ? (0, vw.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, vw.jsx)("span", {
            children: ww("controller:gameplayDropStack")
          }), (0, vw.jsx)(qD, {
            hold: uw
          })]
        }) : null
      },
      iD = () => {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = (0, Qw.A)(), {
          gameState: Uw,
          isUiHidden: Fw
        } = (0, ow.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: uw
        } = (0, ew.u)(), [jw, pw] = (0, kw.useState)(mD.e);
        return (0, ZD.i)(BD.o, pw), Pw && !Fw && "inGame" === Uw && jw ? (0, vw.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!uw && (0, vw.jsx)(AD, {
            glyph: (0, Kw.e)("attack")
          }), (0, vw.jsx)("span", {
            children: ww("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var kD = Uw(12130),
      xD = Uw(4325),
      GD = Uw(11572);
    const vD = ww => ww && !(0, kD.d)(QU.b.get("shopInfo")),
      CD = () => {
        const ww = "inGame" === (0, ow.p)(["gameState"]).gameState;
        return (0, xD.j)("shopInfo", (() => {
          (0, GD.j)(vD(ww))
        })), (0, kw.useEffect)((() => {
          (0, GD.j)(vD(ww))
        }), [ww]), null
      },
      yD = () => {
        const {
          t: ww
        } = (0, Dw.F)(), {
          hideButtonHints: Pw
        } = (0, ew.u)();
        (0, Qw.E)();
        const Uw = (0, vP.m)();
        return (0, kw.useEffect)((() => (() => {
          const ww = tw.c.register({
              name: "inventory",
              isActive: uU.isActive,
              onFrame: uU.onFrame,
              onDeactivate: uU.onDeactivate,
              wakePressActs: uU.wakePressActs
            }),
            Pw = ww => {
              uU.noteRealPointer(ww), uU.shouldBlockRealPointer(ww) && ww.stopPropagation()
            };
          for (const jw of jU) window.addEventListener(jw, Pw, !0);
          const Uw = (0, Nw.m)((() => {
              "inventory" !== tw.c.getActiveConsumerName() && uU.forgetSurface()
            })),
            Fw = ww => {
              const Pw = ww.target;
              (0, Qw.k)() && (0, rw.k)(Pw) && Pw.closest(AP) && (0, Nw.j)() && (0, Nw.s)(Pw)
            };
          document.addEventListener("focusout", Fw, !0);
          const {
            invalidate: Dw,
            onScroll: uw
          } = uU.targets;
          return document.addEventListener("scroll", uw, !0), window.addEventListener("resize", Dw), () => {
            ww(), Uw();
            for (const ww of jU) window.removeEventListener(ww, Pw, !0);
            document.removeEventListener("scroll", uw, !0), document.removeEventListener("focusout", Fw, !0), window.removeEventListener("resize", Dw), uU.targets.disconnect()
          }
        })()), []), (0, vw.jsxs)(vw.Fragment, {
          children: [(0, vw.jsx)(Ow, {
            placer: uU.ring,
            className: "InventorySlotCursorRing"
          }), Uw.showing && !Pw && (0, vw.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Xw(Uw).map((Pw => {
              let {
                actions: Fw,
                labelKey: Dw
              } = Pw;
              return (0, vw.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Fw.map((ww => (0, vw.jsx)(AD, {
                  glyph: (0, Kw.e)(ww)
                }, ww))), (0, vw.jsx)("span", {
                  children: ww(`controller:${Dw}`)
                }), "inventoryDrop" === Dw && Uw.dropStackHold && (0, vw.jsx)(qD, {
                  hold: Uw.dropStackHold
                })]
              }, Dw)
            }))
          })]
        })
      },
      RD = [{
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
      OD = ww => Array.from(ww).map((ww => ({
        type: "char",
        char: ww,
        width: 1
      }))),
      cD = function(ww) {
        return {
          type: "command",
          command: ww,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      TD = [cD("page", 2), cD("otherPage"), cD("caretLeft"), cD("space", 3), cD("caretRight"), cD("close", 1.5), cD("submit", 1.5)],
      JD = [cD("page", 2), cD("otherPage"), cD("caretLeft"), cD("space", 2), cD("caretRight"), cD("newline"), cD("close", 1.5), cD("submit", 1.5)],
      VD = [
        [...OD("1234567890"), cD("backspace")], OD("qwertyuiop/"), OD("asdfghjkl'?"), [cD("shift", 2), ...OD("zxcvbnm,.")]
      ],
      rD = [
        [...OD("1234567890"), cD("backspace")], OD("!@#$%^&*()/"), OD('-_=+[]{};:"'), OD("~`|\\<>'\u20ac\xa3,.")
      ],
      ID = {
        letters: VD,
        accents: [
          [...OD("1234567890"), cD("backspace")], OD("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), OD("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [cD("shift", 2), ...OD("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: rD
      },
      XD = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      ND = (ww, Pw) => "letters" === ww ? Pw ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ww ? "symbols" : "accents"
      },
      bD = function(ww, Pw) {
        const Uw = ((ww, Pw) => [...ID[ww], Pw ? JD : TD])(ww, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Pw) return Uw;
        const Fw = Math.min(2, wu(Uw[0]) / Pw);
        return [Array.from({
          length: Pw
        }, ((ww, Pw) => ({
          type: "phrase",
          phraseIndex: Pw,
          width: Fw
        }))), ...Uw]
      },
      wu = ww => ww.reduce(((ww, Pw) => ww + Pw.width), 0),
      Pu = ww => Math.max(...ww.map(wu)),
      Uu = (ww, Pw) => {
        const Uw = ww[Pw.row];
        let Fw = (Pu(ww) - wu(Uw)) / 2;
        for (let Dw = 0; Dw < Pw.col; Dw++) Fw += Uw[Dw].width;
        return Fw + Uw[Pw.col].width / 2
      },
      Fu = (ww, Pw, Uw) => {
        let Fw = 0,
          Dw = 1 / 0;
        for (let uw = 0; uw < ww[Pw].length; uw++) {
          const jw = Math.abs(Uu(ww, {
            row: Pw,
            col: uw
          }) - Uw);
          jw < Dw - 1e-9 && (Fw = uw, Dw = jw)
        }
        return Fw
      },
      Du = (ww, Pw) => {
        const Uw = Math.max(0, Math.min(ww.length - 1, Pw.row));
        return {
          row: Uw,
          col: Math.max(0, Math.min(ww[Uw].length - 1, Pw.col))
        }
      },
      uu = (ww, Pw, Uw) => "once" === ww && Pw - Uw <= 400 ? "caps" : "off" === ww ? "once" : "off",
      ju = (ww, Pw) => "once" === ww && (ww => ww.toLowerCase() !== ww.toUpperCase())(Pw) ? "off" : ww,
      pu = (ww, Pw, Uw) => {
        if ("symbols" === Pw || "off" === Uw) return ww;
        const Fw = ww.toUpperCase();
        return 1 === Fw.length ? Fw : ww
      };
    var ou = Uw(12e3),
      Lu = Uw(12145);
    const Ku = {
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
      tu = ["wj", "nameTag"],
      eu = ww => {
        const Pw = ww.target instanceof HTMLTextAreaElement && !tu.includes(ww.kind);
        return bD(ww.page, "chat" === ww.kind ? Lu.e.length : 0, Pw)
      },
      Qu = ww => {
        const Pw = ww.getBoundingClientRect(),
          Uw = window.innerHeight,
          Fw = Pw.top + Pw.height / 2 < Uw / 2 ? "bottom" : "top",
          Dw = "bottom" === Fw ? Uw - Pw.bottom - 6 : Pw.top - 6;
        return {
          placement: Fw,
          maxHeightPx: Math.min(.46 * Uw, Math.max(.3 * Uw, Dw))
        }
      },
      hu = ww => {
        (0, iU.i)(ww) ? (0, iU.c)().close(): (bF.noteChosenStop(ww), ww.blur())
      };
    class Eu {
      constructor(ww) {
        this.host = ww, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ww, Pw) {
        this.phraseTexts = ww, this.phrasesFill = Pw
      }
      pressKey(ww) {
        const Pw = this.host.getState(),
          Uw = eu(Pw),
          Fw = Uw[ww.row][ww.col];
        this.host.setState({
          ...Pw,
          focus: ww,
          preferredX: Uu(Uw, ww)
        }), "char" === Fw.type ? this.typeChar(Fw.char) : "command" === Fw.type ? this.runCommand(Fw.command) : this.sendPhrase(Fw.phraseIndex)
      }
      runCommand(ww) {
        const Pw = this.host.getState();
        switch (ww) {
          case "backspace":
            (0, rw.c)(Pw.target);
            break;
          case "space":
            (0, rw.g)(Pw.target, " ");
            break;
          case "newline":
            (0, rw.g)(Pw.target, "\n");
            break;
          case "caretLeft":
            (0, rw.o)(Pw.target, -1);
            break;
          case "caretRight":
            (0, rw.o)(Pw.target, 1);
            break;
          case "shift": {
            const ww = performance.now();
            this.host.setState({
              ...Pw,
              shift: uu(Pw.shift, ww, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ww;
            break
          }
          case "page":
          case "otherPage": {
            const Uw = ND(Pw.page, Pw.accentsFirst)[ww];
            this.host.setState({
              ...Pw,
              page: Uw,
              focus: Du(eu({
                ...Pw,
                page: Uw
              }), Pw.focus)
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
            (0, iU.i)(Pw.target) && (0, iU.c)().selectNextChannel()
        }
      }
      submit() {
        var ww, Pw;
        const {
          target: Uw
        } = this.host.getState();
        this.host.hide(), (0, iU.i)(Uw) ? (0, iU.c)().submit() : (bF.noteChosenStop(Uw), null === (ww = (Pw = (0, iU.e)(Uw)).submit) || void 0 === ww || ww.call(Pw), document.activeElement === Uw && Uw.blur())
      }
      close() {
        const {
          target: ww
        } = this.host.getState();
        this.host.hide(), hu(ww)
      }
      typeChar(ww) {
        const {
          target: Pw,
          page: Uw,
          shift: Fw
        } = this.host.getState();
        (0, rw.g)(Pw, pu(ww, Uw, Fw)), this.host.setState({
          ...this.host.getState(),
          shift: ju(Fw, ww)
        })
      }
      sendPhrase(ww) {
        if (this.phrasesFill) {
          const {
            target: Pw
          } = this.host.getState(), Uw = this.phraseTexts[ww];
          Uw && (Pw.setSelectionRange(0, Pw.value.length), (0, rw.g)(Pw, Uw))
        } else Lu.f.claim(performance.now()) && (this.host.hide(), (0, iU.c)().sendLine(this.phraseTexts[ww]))
      }
    }
    var Zu = Uw(12018);
    const gu = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Wu = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class nu {
      constructor(ww, Pw) {
        this.host = ww, this.editor = Pw, this.lastDirection = null, this.navRepeat = new hw.e((0, Ew.b)(gu)), this.commandRepeats = new Map(RD.filter((ww => {
          let {
            repeats: Pw
          } = ww;
          return Pw
        })).map((ww => {
          let {
            command: Pw
          } = ww;
          return [Pw, (0, Ew.b)(Wu)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ww of this.commandRepeats.values()) ww.reset()
      }
      onVisibleFrame(ww) {
        const Pw = performance.now();
        for (const {
            command: Dw,
            action: uw
          }
          of RD) {
          const Uw = (0, Kw.e)(uw),
            Fw = this.commandRepeats.get(Dw);
          if ((Fw ? Fw.update(ww.isHeld(Uw), Pw) : ww.wasPressed(Uw)) && (this.editor.runCommand(Dw), !this.host.getState().visible)) return
        }
        if (ww.wasPressed((0, Kw.e)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Uw = this.readNavDirection(ww);
        this.lastDirection = Uw;
        const Fw = this.navRepeat.update(Uw, Pw);
        Fw && this.navigate(Fw)
      }
      onHiddenFrame(ww, Pw) {
        var Uw;
        if (ww.wasPressed((0, Kw.e)("keyboardClose"))) return void hu(Pw);
        const Fw = (0, Kw.e)("keyboardType");
        if (ww.wasPressed(Fw)) return tw.c.consumeButton(Fw), void this.host.open(Pw);
        const Dw = this.readNavDirection(ww),
          uw = null !== Dw && Dw !== this.lastDirection;
        if (this.lastDirection = Dw, !uw || (0, iU.i)(Pw)) return;
        const jw = (null === (Uw = (0, tF.f)()) || void 0 === Uw ? void 0 : Uw.root.contains(Pw)) || null !== Pw.closest(".EntireInventoryWrapper");
        hu(Pw), jw && tw.c.handOffHeldInput()
      }
      navigate(ww) {
        const Pw = this.host.getState();
        if ("Up" === ww && 0 === Pw.focus.row && "chat" === Pw.kind) return (0, iU.c)().stepHistory(), void this.host.setState({
          ...Pw
        });
        const Uw = ((ww, Pw, Uw, Fw) => {
          if ("Left" === Uw || "Right" === Uw) {
            const Fw = ww[Pw.row].length,
              Dw = (Pw.col + ("Right" === Uw ? 1 : -1) + Fw) % Fw,
              uw = {
                row: Pw.row,
                col: Dw
              };
            return {
              pos: uw,
              preferredX: Uu(ww, uw)
            }
          }
          const Dw = (Pw.row + ("Down" === Uw ? 1 : -1) + ww.length) % ww.length;
          return {
            pos: {
              row: Dw,
              col: Fu(ww, Dw, Fw)
            },
            preferredX: Fw
          }
        })(eu(Pw), Pw.focus, ww, Pw.preferredX);
        this.host.setState({
          ...Pw,
          focus: Uw.pos,
          preferredX: Uw.preferredX
        })
      }
      readNavDirection(ww) {
        for (const Pw of hw.K)
          if (ww.isHeld(Pw)) return Pw;
        return (0, hw.rb)((0, hw.l)(ww.leftStick, (0, ew.k)().moveDeadzone))
      }
    }
    const su = ["Up", "Down", "Left", "Right"],
      au = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Au = new class {
      constructor() {
        this.state = Ku, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Eu(this), this.padInput = new nu(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ww) {
        const Pw = ww.visible !== this.state.visible;
        this.state = ww;
        for (const Uw of this.listeners) Uw();
        Pw && Lw.l.Kt(Zu.b, ww.visible)
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      install() {
        const ww = tw.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, rw.k)(document.activeElement),
            onFrame: ww => {
              this.onFrame(ww)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ww => su.includes(ww) || !this.state.visible && ww === (0, Kw.e)("keyboardType")
          }),
          Pw = ww => {
            const Pw = ww.target;
            (0, rw.k)(Pw) && (Pw === this.pendingChatInput || (0, Qw.k)() ? this.open(Pw) : this.state.visible && Pw !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Uw = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Fw = ww => {
            ww.isTrusted && this.state.visible && (ww => !ww.repeat && !au.has(ww.key) && !(0, ou.d)(ww.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ww.key))(ww) && this.hide()
          },
          Dw = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Qu(this.state.target)
            })
          };
        document.addEventListener("focusin", Pw, !0), document.addEventListener("focusout", Uw, !0), window.addEventListener("keydown", Fw, !0), window.addEventListener("resize", Dw);
        const uw = Lw.l.subscribe(BD.d, (() => {
            this.openChat()
          })),
          jw = Lw.l.subscribe(Zu.e, (ww => {
            this.openForField(ww)
          }));
        return () => {
          ww(), document.removeEventListener("focusin", Pw, !0), document.removeEventListener("focusout", Uw, !0), window.removeEventListener("keydown", Fw, !0), window.removeEventListener("resize", Dw), Lw.l.unsubscribe(uw), Lw.l.unsubscribe(jw), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ww = (0, iU.c)();
        ww ? document.activeElement !== ww.input ? (this.clearPendingChat(), this.pendingChatInput = ww.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ww.open()) : this.open(ww.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ww) {
        (0, rw.k)(ww) ? (document.activeElement !== ww && ww.focus(), document.activeElement === ww && this.open(ww)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ww)
      }
      open(ww) {
        var Pw;
        if (this.clearPendingChat(), this.ownedField = ww, this.state.visible && this.state.target === ww) return;
        this.restoreInputMode(), (0, rw.r)(ww), this.savedInputMode = ww.getAttribute("inputmode"), ww.setAttribute("inputmode", "none");
        const Uw = {
          ...Ku,
          visible: !0,
          target: ww,
          kind: (0, iU.i)(ww) ? "chat" : null !== (Pw = (0, iU.e)(ww).kind) && void 0 !== Pw ? Pw : null,
          accentsFirst: (Fw = gD.i.get().getCurrentLanguageCode(), XD.has(Fw)),
          ...Qu(ww)
        };
        var Fw;
        const Dw = eu(Uw),
          uw = ((ww, Pw) => {
            for (let Uw = 0; Uw < ww.length; Uw++) {
              const Fw = ww[Uw].findIndex((ww => "char" === ww.type && ww.char === Pw));
              if (-1 !== Fw) return {
                row: Uw,
                col: Fw
              }
            }
            return null
          })(Dw, "q");
        this.padInput.reset(), this.setState({
          ...Uw,
          focus: uw,
          preferredX: Uu(Dw, uw)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Ku))
      }
      onFrame(ww) {
        if (this.releaseLostField()) return;
        const Pw = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ww) : (0, rw.k)(Pw) && this.padInput.onHiddenFrame(ww, Pw)
      }
      releaseLostField() {
        const ww = this.ownedField;
        return !(null === ww || ww.isConnected && document.activeElement === ww) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: ww
        } = this.state;
        ww && (null === this.savedInputMode ? ww.removeAttribute("inputmode") : ww.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var lu = Uw(12147),
      du = Uw(5552),
      Hu = Uw(1597);
    const qu = new Map(RD.map((ww => {
        let {
          command: Pw,
          action: Uw
        } = ww;
        return [Pw, Uw]
      }))),
      Mu = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      mu = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        wj: "controller:keyboardTargetBookTitle"
      },
      fu = ww => {
        const Pw = (() => {
          const [, ww] = (0, kw.useReducer)((ww => ww + 1), 0);
          return ww
        })();
        (0, kw.useEffect)((() => {
          if (!ww) return;
          const Uw = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Dw of Uw) ww.addEventListener(Dw, Pw);
          document.addEventListener("selectionchange", Pw);
          const Fw = new MutationObserver(Pw);
          return Fw.observe(ww, {
            attributeFilter: ["placeholder"]
          }), () => {
            Fw.disconnect();
            for (const Fw of Uw) ww.removeEventListener(Fw, Pw);
            document.removeEventListener("selectionchange", Pw)
          }
        }), [ww, Pw])
      },
      Bu = ww => {
        ww.preventDefault()
      },
      zu = ww => {
        "mouse" !== ww.pointerType && ww.preventDefault()
      },
      Yu = () => {
        var ww;
        const {
          t: Pw
        } = (0, Dw.F)(), Uw = (() => {
          const [ww, Pw] = (0, kw.useState)(Au.getState());
          return (0, kw.useEffect)((() => Au.subscribe((() => {
            Pw(Au.getState())
          }))), []), ww
        })(), Fw = (0, Qw.A)(), uw = (0, kw.useRef)(null);
        (0, ew.u)(), (0, Qw.E)(), (0, kw.useEffect)((() => {
          const ww = Au.install(),
            Pw = null;
          return () => {
            ww(), null === Pw || void 0 === Pw || Pw()
          }
        }), []);
        const jw = (0, lu.s)(),
          pw = Uw.visible && "chat" === Uw.kind ? Uw.target : null;
        fu(pw);
        const ow = null !== (ww = null === pw || void 0 === pw ? void 0 : pw.value) && void 0 !== ww ? ww : "",
          Lw = (0, Lu.b)(ow, ow.startsWith("/") ? (0, du.g)() : [], Lu.e.length),
          tw = ow.startsWith("/"),
          hw = tw ? Lu.e.map(((ww, Pw) => {
            var Uw;
            return null !== (Uw = Lw[Pw]) && void 0 !== Uw ? Uw : ""
          })) : jw;
        if ((0, kw.useEffect)((() => {
            Au.editor.setPhraseRow(hw, tw)
          })), (0, kw.useEffect)((() => {
            const ww = uw.current;
            if (ww) return ww.addEventListener("touchstart", Bu, {
              passive: !1
            }), () => {
              ww.removeEventListener("touchstart", Bu)
            }
          }), [Uw.visible]), !Uw.visible) return null;
        const Ew = eu(Uw),
          Zw = Pu(Ew),
          gw = ww => "char" === ww.type ? pu(ww.char, Uw.page, Uw.shift) : "phrase" === ww.type ? hw[ww.phraseIndex] : (ww => {
            switch (ww) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Uw.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Mu[ND(Uw.page, Uw.accentsFirst)[ww]];
              case "space":
                return Pw("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Pw("chat" === Uw.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ww.command),
          Ww = ww => {
            Au.editor.pressKey(ww)
          };
        return (0, vw.jsxs)(Hu.d, {
          level: 3,
          ref: uw,
          className: Gw()(iU.n, "top" === Uw.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Uw.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Ew.length,
            "--pad-keyboard-height": `${Uw.maxHeightPx}px`
          },
          onPointerDown: zu,
          onMouseDown: Bu,
          children: [(0, vw.jsx)(Su, {
            target: Uw.target,
            label: Uw.kind ? Pw(mu[Uw.kind]) : Uw.target.placeholder || Pw("controller:keyboardTargetText")
          }), (0, vw.jsx)("div", {
            className: "PadKeyboardRows",
            children: Ew.map(((ww, Pw) => (0, vw.jsx)("div", {
              className: Gw()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ww[0].type
              }),
              children: ww.map(((ww, Dw) => {
                const uw = Fw && Uw.focus.row === Pw && Uw.focus.col === Dw,
                  jw = "command" === ww.type ? qu.get(ww.command) : void 0;
                return (0, vw.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ww.width / Zw * 100 + "%"
                  },
                  children: (0, vw.jsxs)(Hu.d, {
                    level: 2,
                    className: Gw()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: uw,
                      PadKeyboardKeyCommand: "command" === ww.type,
                      PadKeyboardKeyPhrase: "phrase" === ww.type,
                      PadKeyboardKeyActive: "command" === ww.type && "shift" === ww.command && "off" !== Uw.shift,
                      PadKeyboardKeySubmit: "command" === ww.type && "submit" === ww.command
                    }),
                    role: "button",
                    onClick: () => {
                      Ww({
                        row: Pw,
                        col: Dw
                      })
                    },
                    onTouchEnd: ww => {
                      var Uw, Fw;
                      ww.preventDefault(), Uw = ww.changedTouches[0], Fw = ww.currentTarget.getBoundingClientRect(), Uw && Uw.clientX >= Fw.left && Uw.clientX <= Fw.right && Uw.clientY >= Fw.top && Uw.clientY <= Fw.bottom && Ww({
                        row: Pw,
                        col: Dw
                      })
                    },
                    children: [(0, vw.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: gw(ww)
                    }), Fw && jw && (0, vw.jsx)(AD, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Kw.e)(jw)
                    })]
                  })
                }, Dw)
              }))
            }, Pw)))
          })]
        })
      },
      Su = ww => {
        let {
          target: Pw,
          label: Uw
        } = ww;
        fu(Pw);
        const Fw = (0, kw.useRef)(null),
          Dw = (0, kw.useRef)(null),
          uw = Pw instanceof HTMLTextAreaElement;
        (0, kw.useLayoutEffect)((() => {
          const ww = Fw.current,
            Pw = Dw.current;
          uw ? ww.scrollTop = Pw.offsetTop - ww.clientHeight / 2 : ww.scrollLeft = Pw.offsetLeft - ww.clientWidth / 2
        }));
        const {
          value: jw,
          start: pw,
          end: ow
        } = (0, rw.v)(Pw), Lw = "password" === Pw.type ? "\u2022".repeat(jw.length) : jw;
        return (0, vw.jsxs)(Hu.d, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, vw.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Uw
          }), (0, vw.jsxs)("div", {
            ref: Fw,
            className: Gw()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: uw
            }),
            children: [(0, vw.jsx)("span", {
              children: Lw.slice(0, pw)
            }), (0, vw.jsx)("span", {
              ref: Dw,
              className: "PadKeyboardCaret"
            }), pw !== ow && (0, vw.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Lw.slice(pw, ow)
            }), (0, vw.jsx)("span", {
              children: Lw.slice(ow)
            }), 0 === Lw.length && Pw.placeholder && Pw.placeholder !== Uw && (0, vw.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Pw.placeholder
            })]
          })]
        })
      };
    var iu = Uw(1869),
      ku = Uw(6328);
    const xu = function() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        return Pw.map(Kw.e)
      },
      Gu = (ww, Pw) => {
        const Uw = bU(ww);
        return Uw ? [{
          glyphs: [Uw],
          labelKey: Pw
        }] : []
      },
      vu = () => {
        const ww = KU.b.stack();
        if (eU.b) return Gu("leaderboard", (0, tU.k)(ww) && UF() ? "controller:menusLobby" : "controller:menusClose");
        const Pw = (0, tU.p)(ww);
        return (0, tU.d)(Pw) ? Gu("leaderboard", "controller:menusClose") : Pw === oU.p.LOBBY_LEADERBOARD ? [] : Gu("leaderboard", "controller:menusLobby")
      },
      Cu = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      yu = "--pad-hint-bar-clearance",
      Ru = "[data-pad-hint-bar-avoid]",
      Ou = ww => {
        const Pw = [];
        for (const Uw of ww)(0, bw.k)(Uw) && Pw.push(Uw.getBoundingClientRect());
        return Pw
      },
      cu = ww => {
        if (!ww) return null;
        const Pw = (0, tF.f)(),
          Uw = Pw ? Ou(((ww, Pw) => {
            const Uw = ww.closest(Ru);
            return Uw ? [Uw] : ("popup" === Pw ? document : ww).querySelectorAll(Ru)
          })(Pw.root, Pw.layer.kind)) : [],
          Fw = !Pw || Pw.root.hasAttribute("data-pad-shows-hud");
        if (((0, ku.f)(null === Pw || void 0 === Pw ? void 0 : Pw.layer.kind, (0, ku.h)()) || Fw) && Uw.push(...Ou(document.querySelectorAll(Cu.join(",")))), 0 === Uw.length) return null;
        const {
          width: Dw,
          height: uw
        } = ww.getBoundingClientRect(), jw = window.innerHeight - 8, pw = (0, ku.k)(jw, {
          width: Dw,
          height: uw
        }, window.innerWidth / 2, Uw, 8);
        return pw === jw ? null : Math.round(window.innerHeight - pw)
      },
      Tu = ww => {
        const Pw = document.documentElement.style,
          Uw = ww ? `${Math.round(window.innerHeight-ww.getBoundingClientRect().top)}px` : "";
        Pw.getPropertyValue(yu) !== Uw && (Uw ? Pw.setProperty(yu, Uw) : Pw.removeProperty(yu))
      },
      Ju = () => {
        const {
          t: ww
        } = (0, Dw.F)(), {
          hideButtonHints: Pw
        } = (0, ew.u)(), Uw = (0, Qw.A)(), [Fw, uw] = (0, kw.useState)(!1), [jw, Lw] = (0, kw.useState)([]), [Ew, Zw] = (0, kw.useState)(null), gw = (0, kw.useRef)(null), Ww = (0, kw.useRef)(null);
        (0, ZD.i)(Zu.b, (ww => {
          uw(ww)
        })), (0, ZD.i)(ku.i, (() => {
          var ww;
          null === (ww = Ww.current) || void 0 === ww || ww.call(Ww)
        }));
        const nw = Uw && !Pw && !Fw;
        return (0, kw.useEffect)((() => {
          if (!nw) return;
          let ww = null;
          const Pw = () => {
            const Pw = (() => {
                var ww;
                const Pw = tw.c.getActiveConsumerName(),
                  Uw = (0, ku.c)();
                if (Uw) {
                  const ww = (0, Kw.e)(Uw),
                    Pw = "emoteWheel" === Uw && "wheel" === (0, ew.k)().emoteButton || !(0, hw.U)(tw.c.getLastFrame().values, ww) ? {
                      glyphs: xu("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ww],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Kw.u)(ww)],
                    labelKey: "controller:wheelChoose"
                  }, Pw, {
                    glyphs: xu("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Fw = (0, tF.f)();
                if (!Fw || "focus" !== Pw && "cursor" !== Pw) return (0, ku.b)(Kw.e);
                const Dw = [],
                  uw = {
                    glyphs: xu("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  jw = (0, Tw.t)(Fw.root),
                  pw = jw ? !(0, bw.r)(jw) : Boolean(Fw.layer.close),
                  Lw = !jw && Fw.layer.closeLabelKey ? Fw.layer.closeLabelKey : uw.labelKey,
                  Qw = pw ? [{
                    ...uw,
                    labelKey: Lw
                  }] : [],
                  Ew = GU(Fw.layer.kind) ? [{
                    glyphs: xu("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Pw) return Dw.push({
                  glyphs: xu("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Dw.push({
                  glyphs: xu("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Dw.push(...Qw), Dw.push(...Ew), Dw.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), HF() && Dw.push({
                  glyphs: xu("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Dw;
                const Zw = bF.getFocused();
                Zw && (0, BF.d)(Zw) ? Dw.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Zw && (0, Tw.z)(Zw) ? Dw.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Dw.push({
                  glyphs: xu("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const gw = Zw ? null === (ww = nU(Zw)) || void 0 === ww ? void 0 : ww.dataset.padSecondary : void 0;
                gw && Dw.push({
                  glyphs: xu("menuSecondary"),
                  labelKey: gw
                }), Dw.push(...null !== Zw && void 0 !== Zw && Zw.closest("[data-pad-friends-column]") ? [uw] : Qw), Dw.push(...Ew);
                const Ww = "home" === Fw.layer.kind;
                return FF(Fw.root) || !cU(Fw.root) && !DF(Fw) ? Ww && Dw.push({
                  glyphs: xu("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : Dw.push({
                  glyphs: xu("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), Ww && (Dw.push(...Gu("inventory", "controller:menusFriends")), gw || Dw.push({
                  glyphs: xu("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), Dw.push(...Gu("pause", eU.b ? "general:menu" : "controller:menusSettings")), Dw.push(...Gu("leaderboard", "controller:menusNotifications"))), "inGame" === ow.d.get("gameState") && "popup" !== Fw.layer.kind && (0, LU.u)() && Dw.push(...vu()), Dw.push({
                  glyphs: xu("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Dw
              })(),
              Uw = cu(gw.current),
              Fw = ((ww, Pw) => `${ww.map((ww=>`${ww.glyphs.join("+")}:${ww.labelKey}`)).join("|")}@${Pw}`)(Pw, Uw);
            Fw !== ww && (ww = Fw, (0, pw.unstable_batchedUpdates)((() => {
              Lw(Pw), Zw(Uw)
            }))), Tu(gw.current)
          };
          Pw(), Ww.current = Pw;
          const Uw = requestAnimationFrame(Pw),
            Fw = setInterval(Pw, 150);
          return () => {
            Ww.current = null, cancelAnimationFrame(Uw), clearInterval(Fw), Tu(null)
          }
        }), [nw]), (0, kw.useLayoutEffect)((() => {
          if (!nw) return;
          if (0 === jw.length) return void Tu(null);
          const ww = cu(gw.current);
          ww === Ew ? Tu(gw.current) : Zw(ww)
        }), [nw, jw, Ew]), nw && 0 !== jw.length ? (0, vw.jsx)("div", {
          ref: gw,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Ew ? void 0 : {
            bottom: Ew
          },
          "aria-hidden": !0,
          children: jw.map((Pw => (0, vw.jsxs)("div", {
            className: "PadButtonHint",
            children: [Pw.glyphs.map((ww => (0, vw.jsx)(AD, {
              glyph: ww,
              className: "PadButtonHintGlyph"
            }, ww))), (0, vw.jsx)("span", {
              children: ww(Pw.labelKey)
            })]
          }, Pw.labelKey)))
        }) : null
      };
    var Vu = Uw(2368);
    const ru = [bw.b, "label", "[data-pad-slider]"].join(","),
      Iu = "data-pad-cursor-probe",
      Xu = ww => {
        var Pw;
        const Uw = (ww => {
          const Pw = [];
          for (let Fw = ww; Fw && Fw !== document.body && Fw !== document.documentElement && (Pw.push(Fw), !(Pw.length > 8)); Fw = Fw.parentElement);
          const Uw = document.documentElement.classList.contains(Qw.t) ? Pw[Pw.length - 1] : void 0;
          null === Uw || void 0 === Uw || Uw.setAttribute(Iu, "");
          try {
            return Pw.map((ww => ({
              element: ww,
              cursor: getComputedStyle(ww).cursor
            })))
          } finally {
            null === Uw || void 0 === Uw || Uw.removeAttribute(Iu)
          }
        })(ww);
        if ("pointer" !== (null === (Pw = Uw[0]) || void 0 === Pw ? void 0 : Pw.cursor)) return null;
        let Fw = 0;
        for (; Fw + 1 < Uw.length && "pointer" === Uw[Fw + 1].cursor;) Fw++;
        return Uw[Fw].element
      },
      Nu = (ww, Pw, Uw, Fw) => {
        const Dw = Fw.root.contains(ww) ? Fw.root : null;
        for (let uw = ww; uw && uw !== document.body && uw !== document.documentElement; uw = uw.parentElement) {
          if (uw instanceof HTMLElement && qw(uw, Pw) && zw(uw, Pw, Uw)) return uw;
          if (uw === Dw) break
        }
        return "home" === Fw.layer.kind || "gamePage" === Fw.layer.kind ? ((ww, Pw) => {
          const Uw = document.scrollingElement;
          return Uw instanceof HTMLElement && ![document.documentElement, document.body].some((Pw => {
            const Uw = getComputedStyle(Pw),
              Fw = "y" === ww ? Uw.overflowY : Uw.overflowX;
            return "hidden" === Fw || "clip" === Fw
          })) && zw(Uw, ww, Pw) ? Uw : null
        })(Pw, Uw) : null
      };
    const bu = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Ew.b)(hw.y), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ww = tw.c.register({
              name: "cursor",
              isActive: () => "cursor" === qF(),
              onFrame: ww => {
                this.onFrame(ww)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ww => (0, tw.d)(ww) || ww === (0, Kw.e)("menuConfirm") && (0, Tw.C)((0, Qw.b)())
            }),
            Pw = (0, tF.j)((ww => {
              const Pw = ww.getRoot();
              Pw && this.layerPoints.delete(Pw), Pw === this.layerRoot && (this.layerRoot = null)
            })),
            Uw = Lw.l.subscribe("appManagerUpdated|activeInputDevice", (ww => {
              "gamepad" !== ww && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ww(), Pw(), Lw.l.unsubscribe(Uw), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Qw.k)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Kt()
        }
        activate(ww) {
          this.active = !0, this.hidden = !1;
          const Pw = AF();
          !Pw || Pw.root && Pw.root !== ww.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ww), this.jumpTo(Pw.point))
        }
        jumpTo(ww) {
          this.state = {
            x: ww.x,
            y: ww.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Kt())
        }
        onFrame(ww) {
          const Pw = (0, tF.f)();
          if (!Pw) return;
          if (this.active || this.activate(Pw), this.followPage(Pw)) return;
          this.followLayer(Pw);
          const Uw = ww.wokeDevice ? (0, Qw.b)() : null;
          if (Uw && this.jumpTo(Uw), !(0, Qw.k)()) return void this.hide();
          const Fw = (0, Kw.e)("menuToggleCursor");
          if (ww.wasPressed(Fw)) return tw.c.consumeButton(Fw), void aF(this.getHandoff(null));
          if (this.handBackToFocus(ww)) return;
          const Dw = (0, Kw.e)("menuConfirm"),
            uw = (0, Kw.e)("menuSecondary");
          if (ww.wasPressed((0, Kw.e)("menuBack"))) return (0, Tw.h)(Pw.root) || (0, Tw.d)(Pw.root) || (0, tF.d)(), void this.Kt();
          if (pF(null, ww, Pw)) return ww.wasReleased(Dw) && this.press && (this.updateHit(!1), this.updateConfirm(ww, Dw)), void this.Kt();
          if (document.pointerLockElement) return void this.hide();
          const jw = MF() ? {
              x: 0,
              y: 0
            } : (ww => {
              const Pw = (ww, Pw) => (ww ? 1 : 0) - (Pw ? 1 : 0);
              return {
                x: Pw(ww.isHeld("Right"), ww.isHeld("Left")),
                y: Pw(ww.isHeld("Down"), ww.isHeld("Up"))
              }
            })(ww),
            pw = (0, ew.k)().moveDeadzone,
            ow = ((ww, Pw) => {
              const Uw = (0, hw.l)(ww, sw(Pw));
              return Math.hypot(Uw.x, Uw.y)
            })(ww.leftStick, pw) > 0 || 0 !== jw.x || 0 !== jw.y;
          if (this.hidden) {
            const Pw = ww.wasPressed(Dw),
              Uw = ww.wasPressed(uw);
            if (!ow && !lw(ww.rightStick) && !Pw && !Uw && !ww.wokeDevice) return void this.Kt();
            if (this.hidden = !1, this.updateHit(!1), Pw || Uw) return Pw && (this.press = {
              kind: "ignored"
            }, ww.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Kt()
          }
          this.movePendingPageStart(ow);
          const Lw = this.getPoint();
          this.state = Aw(this.state, {
            stick: ww.leftStick,
            moveDeadzone: pw,
            dpad: jw,
            dtMs: ww.dtMs,
            cursorSpeedPercent: (0, ew.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Ew = this.state.x !== Lw.x || this.state.y !== Lw.y,
            Zw = [Dw, uw].some((Pw => ww.wasPressed(Pw) || ww.wasReleased(Pw)));
          (Ew || Zw || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Ew), this.updateConfirm(ww, Dw), this.updateSecondary(ww, uw), this.updateScroll(ww, Pw), this.Kt()
        }
        followPage(ww) {
          const Pw = "home" === ww.layer.kind || "gamePage" === ww.layer.kind,
            Uw = this.page;
          if (this.page = Pw ? {
              key: (0, tF.o)(ww.layer),
              root: ww.root
            } : null, !this.page || !Uw || Uw.root !== ww.root || Uw.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ww), "hybrid" === sF()) return gF = null, EF = null, WF.lock(), !0;
          const {
            key: Fw
          } = this.page;
          return this.pendingPageStart = {
            root: ww.root,
            key: Fw,
            returning: bF.notePageEnteredByCursor(Fw),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ww) {
          const Pw = this.pendingPageStart;
          if (!Pw) return;
          if (ww || Pw.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Uw = Pw.returning ? bF.recallStop(Pw.root, Pw.key) : null;
          if (!Uw && Pw.returning && performance.now() - Pw.enteredAtMs < 1e3) return;
          const Fw = null !== Uw && void 0 !== Uw ? Uw : bF.pickInitial(Pw.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Pw.enteredAtMs
          });
          Fw && (this.pendingPageStart = null, this.jumpTo((0, Tw.u)(Fw)))
        }
        setLayer(ww) {
          this.layerRoot = ww.root, this.layerOrder = ww.order
        }
        followLayer(ww) {
          var Pw;
          if (ww.root === this.layerRoot) return;
          null !== (Pw = this.layerRoot) && void 0 !== Pw && Pw.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Uw = this.layerPoints.get(ww.root),
            Fw = Uw && ww.order <= this.layerOrder ? Uw : bF.getLayerStartPoint(ww.root);
          this.setLayer(ww), this.jumpTo(Fw)
        }
        getHandoff(ww) {
          var Pw;
          return {
            point: this.getPoint(),
            element: null !== (Pw = this.interactive) && void 0 !== Pw ? Pw : this.findDraggedSliderNearby(),
            direction: ww
          }
        }
        findDraggedSliderNearby() {
          const ww = this.draggedSlider;
          if (null === ww || void 0 === ww || !ww.isConnected) return null;
          const Pw = ww.getBoundingClientRect(),
            {
              y: Uw
            } = this.getPoint();
          return Uw >= Pw.top - 40 && Uw <= Pw.bottom + 40 ? ww : null
        }
        handBackToFocus(ww) {
          if (!MF()) return !1;
          const Pw = hw.K.find((Pw => ww.wasPressed(Pw)));
          return !!Pw && (Uw = this.getHandoff(Pw), gF = QF(Uw), EF = null, WF.lock(), tw.c.handOffHeldInput(), !0);
          var Uw
        }
        getAssistContext() {
          const ww = this.interactive;
          if (null === ww || void 0 === ww || !ww.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Pw = ww.getBoundingClientRect();
          if (Pw.width > .4 * window.innerWidth || Pw.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Uw = (0, ew.k)().cursorMagnetism && !(0, Vu.e)(ww) && !ww.closest("[data-pad-slider]"),
            Fw = this.magnet && this.magnet !== ww && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Pw;
          return {
            overInteractive: !0,
            magnetTarget: Uw ? {
              x: Fw.left + Fw.width / 2,
              y: Fw.top + Fw.height / 2
            } : null
          }
        }
        updateHit(ww) {
          this.lastHitTestMs = performance.now();
          const Pw = this.getPoint(),
            Uw = document.elementFromPoint(Pw.x, Pw.y),
            Fw = Uw && !(0, gw.p)(Uw) && (ww => {
              var Pw;
              const Uw = (0, tF.f)();
              return !(Uw && !Uw.root.contains(ww) && !ww.closest(".tooltip-container")) || !(null !== (Pw = document.getElementById("root")) && void 0 !== Pw && Pw.contains(ww))
            })(Uw) ? Uw : null;
          if (Fw !== this.hit) return (0, Tw.n)(this.hit, Fw, Pw), this.hit = Fw, void this.setInteractive(Fw ? (ww => {
            const Pw = ww.closest(ru);
            if (Pw) {
              var Uw, Fw;
              const ww = null !== (Uw = null === (Fw = Pw.parentElement) || void 0 === Fw ? void 0 : Fw.closest("[data-pad-focusable]")) && void 0 !== Uw ? Uw : Pw;
              return (0, bw.r)(ww) ? {
                element: null,
                magnet: null
              } : {
                element: ww,
                magnet: Pw
              }
            }
            const Dw = Xu(ww);
            return {
              element: Dw,
              magnet: Dw
            }
          })(Fw) : {
            element: null,
            magnet: null
          });
          ww && Fw && (0, Tw.n)(Fw, Fw, Pw)
        }
        setInteractive(ww) {
          let {
            element: Pw,
            magnet: Uw
          } = ww;
          this.interactive = Pw, this.magnet = Uw
        }
        clearHover() {
          this.hit && (0, Tw.n)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ww = this.hit;
          if (!ww || (0, Tw.z)(ww)) return {
            kind: "ignored"
          };
          const Pw = (0, BF.d)(ww),
            Uw = ww.closest("[data-pad-slider]");
          return Pw && Uw ? {
            kind: "slider",
            slider: Uw,
            adjuster: Pw
          } : ((0, Tw.p)(ww, this.getPoint()), {
            kind: "pointer",
            target: ww
          })
        }
        applySliderFraction(ww) {
          var Pw;
          const Uw = ww.slider.getBoundingClientRect(),
            Fw = Uw.height > Uw.width,
            Dw = null === (Pw = ww.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Pw ? void 0 : Pw.getBoundingClientRect(),
            uw = Dw ? Fw ? Dw.height : Dw.width : 0,
            jw = (Fw ? Uw.height : Uw.width) - uw;
          if (jw <= 0) return;
          const pw = Fw ? Uw.bottom - uw / 2 - this.state.y : this.state.x - Uw.left - uw / 2;
          ww.adjuster.setFraction(Math.max(0, Math.min(1, pw / jw)))
        }
        updateConfirm(ww, Pw) {
          ww.wasPressed(Pw) && (this.press = ww.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Uw = this.press;
          if (!Uw) return;
          if (ww.isHeld(Pw)) return "slider" === Uw.kind && this.applySliderFraction(Uw), void this.updateRepeat();
          this.press = null;
          const Fw = this.repeated;
          if (this.endRepeat(), !ww.wasReleased(Pw)) return void this.endPressWithoutClick(Uw);
          const Dw = this.getPoint(),
            uw = this.hit;
          if ("slider" === Uw.kind && Uw.adjuster.endDrag(), "pointer" === Uw.kind) {
            const ww = null !== uw && void 0 !== uw ? uw : Uw.target.isConnected ? Uw.target : null;
            ww && (0, Tw.r)(ww, Dw);
            const Pw = uw && Uw.target.isConnected && !Fw ? ((ww, Pw) => {
              for (let Uw = ww; Uw; Uw = Uw.parentElement)
                if (Uw.contains(Pw)) return Uw;
              return null
            })(Uw.target, uw) : null;
            Pw && (bF.noteCursorActivation(Pw), (0, gw.h)(Pw, new MouseEvent("click", (0, Tw.M)(Dw, 0, 0))), (0, Tw.e)(Pw), (0, Tw.I)(Pw) && (0, Tw.F)(Pw))
          }
        }
        beginRepeat() {
          var ww, Pw, Uw;
          const Fw = null !== (ww = null === (Pw = this.hit) || void 0 === Pw ? void 0 : Pw.closest("[data-pad-repeat]")) && void 0 !== ww ? ww : null;
          this.repeatStop = Fw, this.repeatKey = null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.getAttribute("data-pad-repeat")) && void 0 !== Uw ? Uw : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ww = this.repeatStop;
          if (!ww) return;
          const Pw = this.hit;
          ww.isConnected && !(0, bw.r)(ww) && ww.getAttribute("data-pad-repeat") === this.repeatKey && Pw && ww.contains(Pw) ? ww.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, bF.noteCursorActivation(ww), (0, gw.h)(ww, new MouseEvent("click", (0, Tw.M)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ww) {
          "slider" === ww.kind && ww.adjuster.endDrag(), "pointer" === ww.kind && ww.target.isConnected && (0, Tw.r)(ww.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ww, Pw) {
          ww.wasPressed(Pw) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ww.isHeld(Pw) && (this.secondaryArmed = !1, ww.wasReleased(Pw) && this.hit && (0, Tw.j)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ww, Pw) {
          const Uw = dw(ww.rightStick, ww.dtMs);
          if (0 === Uw.x && 0 === Uw.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Uw.x,
            y: this.scrollRemainder.y + Uw.y
          };
          const Fw = Math.trunc(this.scrollRemainder.x),
            Dw = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Fw,
            y: this.scrollRemainder.y - Dw
          };
          const uw = this.hit;
          if (!uw) return;
          let jw = !1;
          if (0 !== Dw) {
            const ww = Nu(uw, "y", Dw > 0 ? 1 : -1, Pw);
            ww && (ww.scrollBy({
              top: Dw,
              behavior: "instant"
            }), jw = !0)
          }
          if (0 !== Fw) {
            const ww = Nu(uw, "x", Fw > 0 ? 1 : -1, Pw);
            ww && (ww.scrollBy({
              left: Fw,
              behavior: "instant"
            }), jw = !0)
          }
          jw && (this.lastHitTestMs = -1 / 0)
        }
        Kt() {
          Vw.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      wj = () => {
        const ww = (0, kw.useMemo)((() => new Rw), []),
          Pw = (0, Qw.A)();
        return (0, kw.useEffect)((() => {
          if (!Pw) return;
          let Uw = 0,
            Fw = {
              of: null,
              atMs: 0,
              list: []
            };
          const Dw = document.getElementsByClassName(mF),
            uw = ww => {
              for (const Pw of [...Dw]) Pw !== ww && Pw.classList.remove(mF)
            },
            jw = () => {
              var Pw;
              Uw = requestAnimationFrame(jw);
              const Dw = (() => {
                const ww = bF.getFocused();
                if (bF.isActive() && null !== ww && void 0 !== ww && ww.isConnected) return ww;
                const Pw = bu.getHighlighted();
                return null !== Pw && void 0 !== Pw && Pw.isConnected ? Pw : null
              })();
              uw(Dw), Dw && !Dw.classList.contains(mF) && Dw.classList.add(mF);
              const pw = null !== (Pw = null === Dw || void 0 === Dw ? void 0 : Dw.closest("[data-pad-reticle-box]")) && void 0 !== Pw ? Pw : Dw;
              ww.show(pw ? ((ww, Pw) => {
                let Uw = ww.left,
                  Fw = ww.top,
                  Dw = ww.right,
                  uw = ww.bottom;
                for (const jw of Pw) {
                  if (!jw) continue;
                  const ww = Sw(jw);
                  Uw = Math.max(Uw, ww.left), Fw = Math.max(Fw, ww.top), Dw = Math.min(Dw, ww.right), uw = Math.min(uw, ww.bottom)
                }
                return Dw <= Uw || uw <= Fw ? null : {
                  left: Uw,
                  top: Fw,
                  width: Dw - Uw,
                  height: uw - Fw
                }
              })(pw.getBoundingClientRect(), (ww => {
                const Pw = performance.now();
                return (Fw.of !== ww || Pw - Fw.atMs > 500) && (Fw = {
                  of: ww,
                  atMs: Pw,
                  list: [Mw(ww, "y"), Mw(ww, "x")]
                }), Fw.list
              })(pw)) : null)
            };
          return Uw = requestAnimationFrame(jw), () => {
            cancelAnimationFrame(Uw), uw(null), ww.hide()
          }
        }), [Pw, ww]), (0, vw.jsx)(Ow, {
          placer: ww,
          className: "PadFocusRing"
        })
      },
      Pj = (ww, Pw) => {
        ww.style.transform = `translate3d(${Pw.x}px, ${Pw.y}px, 0)`, ww.classList.toggle("Visible", Pw.visible), ww.classList.toggle("Pressed", Pw.pressed)
      },
      Uj = () => {
        const ww = (0, kw.useRef)(null);
        return (0, kw.useEffect)((() => {
          const Pw = Vw.subscribe((Pw => {
            ww.current && Pj(ww.current, Pw)
          }));
          return ww.current && Pj(ww.current, Vw.get()), Pw
        }), []), (0, vw.jsx)("div", {
          ref: ww,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, vw.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Fj = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Dj = "PadOverThirdParty",
      uj = new Set(Fj.map((ww => ww.id))),
      jj = () => {
        const ww = Fj.map((ww => {
            let {
              id: Pw,
              find: Uw,
              startSelectors: Fw
            } = ww;
            return (0, tF.n)({
              id: Pw,
              kind: "popup",
              getRoot: () => {
                const ww = Uw(),
                  Pw = ww ? ((ww, Pw) => {
                    var Uw;
                    for (const Fw of Pw) {
                      const Pw = ww.querySelector(Fw);
                      if (Pw) return Pw
                    }
                    return null !== (Uw = [...ww.querySelectorAll("button")].find((ww => !ww.matches(".fc-cta-consent")))) && void 0 !== Uw ? Uw : null
                  })(ww, Fw) : null;
                if (ww && Pw && !Pw.hasAttribute("data-pad-default-focus")) {
                  for (const Pw of ww.querySelectorAll("[data-pad-default-focus]")) Pw.removeAttribute("data-pad-default-focus");
                  for (const Pw of ww.querySelectorAll("[data-pad-hint-bar-avoid]")) Pw.removeAttribute("data-pad-hint-bar-avoid");
                  Pw.setAttribute("data-pad-default-focus", ""), ((ww, Pw) => {
                    let Uw = ww;
                    for (let Fw = ww.parentElement; Fw && Pw.contains(Fw) && !(Fw.getBoundingClientRect().height >= window.innerHeight / 2); Fw = Fw.parentElement) Uw = Fw;
                    return Uw
                  })(Pw, ww).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ww
              },
              close: null,
              memoryKey: null
            })
          })),
          Pw = document.documentElement,
          Uw = jw.g.onFrame((() => {
            const ww = (0, Qw.k)() ? (0, tF.f)() : null,
              Uw = !!ww && (Fw = ww.layer, uj.has(Fw.id));
            var Fw;
            Pw.classList.contains(Dj) !== Uw && Pw.classList.toggle(Dj, Uw)
          }));
        return () => {
          for (const Pw of ww) Pw();
          Uw(), Pw.classList.remove(Dj)
        }
      },
      pj = "PadLargePointer",
      oj = () => {
        (0, kw.useEffect)((() => {
          const ww = (0, gw.l)(document.body),
            Pw = bF.install(),
            Uw = bu.install(),
            Fw = jj();
          return () => {
            ww(), Pw(), Uw(), Fw()
          }
        }), []);
        const {
          largePointer: ww
        } = (0, ew.u)(), Pw = (0, iu.u)() && ww;
        return (0, kw.useEffect)((() => {
          if (Pw) return document.documentElement.classList.add(pj), () => {
            document.documentElement.classList.remove(pj)
          }
        }), [Pw]), (0, pw.createPortal)((0, vw.jsxs)(vw.Fragment, {
          children: [(0, vw.jsx)(Ju, {}), (0, vw.jsx)(wj, {}), (0, vw.jsx)(Uj, {})]
        }), document.body)
      };
    var Lj = Uw(12154),
      Kj = Uw(12177),
      tj = Uw(12158);
    Uw(12212);
    const ej = (ww, Pw) => {
        const [Uw, Fw] = (0, kw.useState)(!1), [Dw, uw] = (0, kw.useState)(null), jw = (0, kw.useRef)(null), pw = (0, kw.useCallback)((ww => {
          jw.current = ww, uw(ww)
        }), []), ow = (0, kw.useCallback)((() => {
          Fw(!1), pw(null)
        }), [pw]), Kw = (0, kw.useCallback)((() => {
          Fw(!0)
        }), []), tw = (0, kw.useCallback)(((ww, Pw) => {
          pw((0, tj.E)(ww, Pw, jw.current))
        }), [pw]);
        return (0, kw.useLayoutEffect)((() => (Pw(Uw), (0, ku.n)(ww, Uw), Lw.l.Kt(ku.i), () => {
          Pw(!1), (0, ku.n)(ww, !1), Lw.l.Kt(ku.i)
        })), [Uw, ww, Pw]), (0, ZD.i)("appManagerUpdated|activeInputDevice", (ww => {
          "gamepad" !== ww && ow()
        })), (0, ZD.i)("appManagerUpdated|gameState", (ww => {
          "inGame" !== ww && ow()
        })), (0, ZD.i)("appManagerUpdated|menuStack", (() => {
          (0, LU.q)() && ow()
        })), {
          open: Uw,
          picked: Dw,
          pickedRef: jw,
          show: Kw,
          aim: tw,
          close: ow
        }
      },
      Qj = ww => {
        let {
          className: Pw,
          slotCount: Uw,
          picked: Fw,
          slotLabel: Dw,
          renderSlot: uw,
          centre: jw,
          maskedSlot: pw
        } = ww;
        const ow = Array.from({
          length: Uw
        }, ((ww, Pw) => Pw));
        return (0, vw.jsx)("div", {
          className: Gw()("EmoteWheelOverlay PadRadialWheel", Pw),
          children: (0, vw.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * tj.t + "rem",
              height: 2 * tj.t + "rem"
            },
            children: [(0, vw.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${tj.o} ${tj.o}`,
              children: [ow.map((ww => (0, vw.jsx)("path", {
                d: (0, tj.u)(ww, Uw, tj.h, tj.i, tj.l),
                className: Gw()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ww === Fw
                }),
                "aria-label": Dw(ww),
                "data-replay-mask-text": (null === pw || void 0 === pw ? void 0 : pw(ww)) || void 0
              }, ww))), (0, vw.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: tj.h,
                cy: tj.h,
                r: tj.l
              }), (0, vw.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: tj.h,
                cy: tj.h,
                r: tj.i
              }), null !== Fw && (0, vw.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, tj.u)(Fw, Uw, tj.h, tj.i, tj.l)
              })]
            }), ow.map((ww => {
              const Pw = (0, tj.z)(ww, Uw);
              return (0, vw.jsx)("div", {
                className: Gw()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ww === Fw
                }),
                style: {
                  left: `calc(50% + ${tj.d*Math.cos(Pw)}rem)`,
                  top: `calc(50% + ${tj.d*Math.sin(Pw)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === pw || void 0 === pw ? void 0 : pw(ww)) || void 0,
                children: uw(ww)
              }, ww)
            })), (0, vw.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: jw
            })]
          })
        })
      },
      hj = Lu.e.length,
      Ej = () => {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = ej("chat", xU.o), Uw = (0, lu.s)(), Fw = (0, lu.r)(), uw = ww => void 0 !== Fw[Lu.e[ww]];
        return (0, ZD.i)(xU.l, (() => {
          Pw.open || (0, Lj.g)() || (0, Kj.s)() || "inGame" !== ow.d.get("gameState") || (0, LU.q)() || !(0, iU.c)() || Pw.show()
        })), (0, ZD.i)(xU.d, (ww => {
          Pw.open && Pw.aim(ww, hj)
        })), (0, ZD.i)(xU.h, (() => {
          var ww;
          if (!Pw.open) return;
          const Fw = Pw.pickedRef.current;
          null !== Fw ? Lu.f.claim(performance.now()) && (Pw.close(), null === (ww = (0, iU.c)()) || void 0 === ww || ww.sendLine(Uw[Fw])) : Pw.close()
        })), (0, ZD.i)(xU.f, Pw.close), Pw.open ? (0, vw.jsx)(Qj, {
          className: "QuickChatWheel",
          slotCount: hj,
          picked: Pw.picked,
          slotLabel: ww => Uw[ww],
          renderSlot: ww => Uw[ww],
          maskedSlot: uw,
          centre: null === Pw.picked ? ww("controller:quickChatPick") : (0, vw.jsx)("span", {
            "data-replay-mask-text": uw(Pw.picked) || void 0,
            children: Uw[Pw.picked]
          })
        }) : null
      },
      Zj = () => {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = ej("actionButton", Kj.v), [Uw, Fw] = (0, kw.useState)([]);
        if ((0, ZD.i)(Kj.l, (ww => {
            Pw.open || (0, Lj.g)() || (0, xU.c)() || "inGame" !== ow.d.get("gameState") || (0, LU.q)() || (Fw(ww), Pw.show())
          })), (0, ZD.i)(Kj.c, (ww => {
            Pw.open && Pw.aim(ww, Uw.length)
          })), (0, ZD.i)(Kj.j, (() => {
            if (!Pw.open) return;
            const ww = Pw.pickedRef.current;
            Pw.close(), null !== ww && Lw.l.Kt(Kj.p, Uw[ww])
          })), (0, ZD.i)(Kj.g, Pw.close), !Pw.open) return null;
        const uw = null !== Pw.picked ? Uw[Pw.picked] : null;
        return (0, vw.jsx)(Qj, {
          className: "ActionWheel",
          slotCount: Uw.length,
          picked: Pw.picked,
          slotLabel: Pw => {
            const Fw = Uw[Pw];
            return "reload" === Fw.kind ? ww("controller:gameplayReload") : "customButton" === Fw.kind ? Fw.description || Fw.icon : "touchButton" === Fw.kind && "string" === typeof Fw.label ? Fw.label : ""
          },
          renderSlot: ww => (0, vw.jsx)(dD, {
            action: Uw[ww]
          }),
          centre: uw ? (0, vw.jsx)(dD, {
            action: uw
          }) : ww("controller:actionWheelPick")
        })
      };
    var gj = Uw(127);
    const Wj = () => ((0, kw.useEffect)((() => {
        var ww, Pw;
        const Uw = (0, gw.l)(document.getElementById("root")),
          Fw = (0, Qw.f)(),
          Dw = (() => {
            const ww = [Lw.l.subscribe(UD.f, (() => {
                jD("blockBreak")
              })), Lw.l.subscribe("damagedByOtherPlayer", (0, PD.h)((() => {
                jD("damage")
              }))), Lw.l.subscribe("yourAttackHit", (0, PD.h)((ww => {
                let {
                  hitSelf: Pw
                } = ww;
                Pw || jD("hit")
              })))],
              Pw = jw.g.onActivePadChanged((ww => {
                ww && jD("connect")
              }));
            return () => {
              for (const Pw of ww) Lw.l.unsubscribe(Pw);
              Pw()
            }
          })(),
          uw = (() => {
            const ww = new eD({
              getVisitId: tD.getVisitSessionId,
              peekVisitId: tD.peekVisitSessionId,
              readReportedVisitId: () => {
                const ww = KD.k.getItem(QD);
                return "string" === typeof ww ? ww : null
              },
              writeReportedVisitId: ww => {
                KD.k.setItem(QD, ww)
              },
              isPadActive: Qw.k,
              getPadFamily: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = jw.g.getActivePad()) || void 0 === Pw ? void 0 : Pw.family) && void 0 !== ww ? ww : null
              },
              canReport: oD.isBloxdGa4Ready,
              getInputType: LD.d,
              Wt: oD.logControllerUsedToGtag
            });
            let Pw = 0,
              Uw = null;
            const Fw = Dw => {
                null === Uw && ("notReady" !== ww.check(Dw) || null !== Uw || Pw >= 20 || (Pw++, Uw = setTimeout((() => {
                  Uw = null, Fw(!1)
                }), 3e3)))
              },
              Dw = Lw.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Fw(!0)
              })),
              uw = (0, tD.onVisitStarted)((() => {
                Pw = 0, Fw(!0)
              }));
            return () => {
              Lw.l.unsubscribe(Dw), uw(), null !== Uw && clearTimeout(Uw)
            }
          })(),
          pw = jw.g.onFrame(((ww, Pw, Uw) => {
            const Fw = (0, Qw.q)(ww, Uw);
            tw.c.dispatch(ww, Pw, Fw)
          }));
        let Kw = null !== (ww = null === (Pw = jw.g.getActivePad()) || void 0 === Pw ? void 0 : Pw.family) && void 0 !== ww ? ww : null;
        const hw = jw.g.onActivePadChanged((ww => {
            var Pw, Uw;
            (tw.c.reset(), (0, Qw.w)(), Lw.l.Kt(jw.c, ww), (null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.family) && void 0 !== Pw ? Pw : null) !== Kw) && (Kw = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.family) && void 0 !== Uw ? Uw : null, Lw.l.Kt(ew.d, (0, ew.k)()));
            !ww && (0, Qw.k)() && (0, Qw.y)(ow.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Ew = () => {
            "visible" !== document.visibilityState && tw.c.clear()
          },
          Zw = () => {
            tw.c.clear()
          };
        document.addEventListener("visibilitychange", Ew), window.addEventListener("blur", Zw), jw.g.start(), (0, pD.k)();
        const Ww = null;
        return () => {
          Uw(), Fw(), Dw(), uw(), pw(), hw(), document.removeEventListener("visibilitychange", Ew), window.removeEventListener("blur", Zw), jw.g.stop(), null === Ww || void 0 === Ww || Ww()
        }
      }), []), (0, vw.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, vw.jsx)(zD, {}), (0, vw.jsx)(CD, {}), (0, vw.jsx)(yD, {}), (0, vw.jsx)(Yu, {}), (0, vw.jsx)(oj, {}), (0, vw.jsx)(Ej, {}), (0, vw.jsx)(Zj, {})]
      })),
      nj = () => gj.featureFlags.useControllerSupport ? (0, vw.jsx)(Wj, {}) : null;
    var sj = Uw(11561),
      aj = Uw(12218);
    const Aj = new Set(pD.h),
      lj = ww => `${aj.f}${(0,ew.o)()}/${ww}`,
      dj = ww => {
        if (!(0, aj.e)(ww)) return null;
        const [Pw, Uw] = ww.slice(aj.f.length).split("/");
        return (0, sj.i)(Pw) && Aj.has(Uw) ? (0, pD.g)(Pw, Uw) : null
      };
    var Hj = Uw(12225);
    const qj = () => {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = (0, Qw.A)(), {
          gameState: Uw,
          isUiHidden: Fw
        } = (0, ow.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: uw,
          sneakMode: jw
        } = (0, ew.u)(), [pw, Lw] = (0, kw.useState)(Hj.b);
        return (0, ZD.i)(BD.t, Lw), Pw && !Fw && "inGame" === Uw && pw ? (0, vw.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!uw && (0, vw.jsx)(AD, {
            glyph: (0, Kw.e)("toggle" === jw ? "sneak" : "sneakToggle")
          }), (0, vw.jsx)("span", {
            children: ww("controller:gameplaySneaking")
          })]
        }) : null
      },
      Mj = 12,
      mj = ww => {
        let {
          trigger: Pw,
          className: Uw,
          children: Fw
        } = ww;
        const Dw = (0, kw.useRef)(null);
        return (0, kw.useEffect)((() => {
          let ww = 0;
          const Uw = Mw(Pw, "y"),
            Fw = () => {
              ww = requestAnimationFrame(Fw);
              const uw = Dw.current;
              if (!uw || null === Pw || void 0 === Pw || !Pw.isConnected) return;
              const {
                left: jw,
                top: pw
              } = function(ww, Pw, Uw) {
                let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const uw = ww.left + ww.width / 2,
                  jw = Math.max(Mj, Uw.width - Mj - Pw.width),
                  pw = Math.min(Math.max(uw - Pw.width / 2, Mj), jw),
                  ow = Uw.height - Fw;
                let Lw = 0,
                  Kw = ow;
                if (Dw) {
                  const ww = Math.max(0, Dw.top),
                    Fw = Math.min(ow, Dw.bottom);
                  Fw - ww >= Math.max(Uw.height / 2, Pw.height + 24) && (Lw = ww, Kw = Fw)
                }
                const tw = ww.top + ww.height / 2 < (Lw + Kw) / 2 ? Kw - Mj - Pw.height : Lw + Mj;
                return {
                  left: pw,
                  top: Math.max(Mj, tw)
                }
              }(Pw.getBoundingClientRect(), {
                width: uw.offsetWidth,
                height: uw.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(yu)) || 0, null !== Uw && void 0 !== Uw && Uw.isConnected ? Uw.getBoundingClientRect() : null);
              uw.style.transform = `translate3d(${Math.round(jw)}px, ${Math.round(pw)}px, 0)`, uw.style.visibility = "visible"
            };
          return Fw(), () => {
            cancelAnimationFrame(ww)
          }
        }), [Pw]), (0, vw.jsx)("div", {
          ref: Dw,
          className: Uw,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Fw
        })
      };
    var fj = Uw(1853),
      Bj = Uw(12230),
      zj = Uw(1943),
      Yj = Uw(4357),
      Sj = Uw(12235),
      ij = Uw(12243);
    const kj = {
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
      xj = () => {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = (0, Qw.A)(), Uw = (0, Bj.e)(), Fw = (0, xD.n)("_tasks"), uw = (0, xD.n)("_availableLeaderboards");
        if (!Pw) return null;
        const jw = (ww => {
          let {
            hasShop: Pw,
            hasTasksOrLeaderboards: Uw,
            canInvite: Fw
          } = ww;
          const Dw = [];
          return Pw && Dw.push("shop"), Uw && Dw.push("tasks"), Fw && Dw.push("invite"), Dw.push("leave"), Dw
        })({
          hasShop: Uw,
          hasTasksOrLeaderboards: !(!Fw && !uw),
          canInvite: (0, Yj.b)()
        });
        return (0, vw.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: jw.map((Pw => {
            const {
              icon: Uw,
              labelKey: Fw
            } = kj[Pw], Dw = "leave" === Pw ? zj.P : zj.g;
            return (0, vw.jsx)(Dw, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ww => {
                  switch (ww) {
                    case "shop":
                      return Lw.l.Kt(ij.n), void KU.b.openPage(oU.p.SHOP);
                    case "tasks":
                      return void KU.b.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Yj.h)();
                    case "leave":
                      (0, Sj.b)()
                  }
                })(Pw)
              },
              children: (0, vw.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, vw.jsx)(fj.b, {
                  name: Uw
                }), (0, vw.jsx)("span", {
                  children: ww(Fw)
                })]
              })
            }, Pw)
          }))
        })
      };
    var Gj = Uw(2597);
    const vj = hw.G,
      Cj = ["forward", "backward", "left", "right", "sprint"],
      yj = ww => ww.ctrlKey || ww.altKey || "Alt" === ww.key || "ArrowUp" === ww.key || "ArrowDown" === ww.key || "Tab" === ww.code || "/" === ww.key || "Slash" === ww.code;
    class Rj {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(hw.fb).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ww) {
        this.armed = ww
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Pw ? !ww.repeat && this.swallowedKeys.delete(ww.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ww.code),
          continues: !1
        } : "Escape" === ww.key || ww.repeat && !this.swallowedKeys.has(ww.code) ? {
          swallow: !1,
          continues: !1
        } : Uw ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ww.code), {
          swallow: !0,
          continues: (0, Qw.g)(ww)
        })
      }
      onKeyUp(ww) {
        return this.swallowedKeys.delete(ww.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Dw = (0, hw.v)(ww.values, this.previousHeld),
          uw = null === Uw ? -1 : (0, hw.p)(Uw),
          jw = uw >= 0 && Dw[uw] && !this.previousHeld[uw],
          pw = Dw.some(((ww, Pw) => ww && !this.previousHeld[Pw] && Pw !== uw)),
          ow = Math.hypot(ww.leftStick.x, ww.leftStick.y) >= vj,
          Lw = Math.hypot(ww.rightStick.x, ww.rightStick.y) >= vj,
          Kw = ow && !this.leftStickWasPressed || Lw && !this.rightStickWasPressed;
        this.previousHeld = Dw, this.leftStickWasPressed = ow, this.rightStickWasPressed = Lw;
        let tw = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, tw = !0);
        const ew = !Pw && jw && !Fw,
          Qw = !ew && this.armed && !Pw && (pw || Kw);
        return (ew || Qw) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Qw, tw = !0), {
          continues: Qw,
          back: ew,
          consumeHeld: tw
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Oj = new Set([...Gj.l, ...Gj.I]),
      cj = ww => ((ww, Pw, Uw) => {
        const Fw = Object.keys(Pw).filter((Fw => !Uw.has(Fw) && Pw[Fw].includes(ww)));
        return Fw.length > 0 && Fw.every((ww => Cj.includes(ww)))
      })(ww, Gj.A, Oj),
      Tj = (ww, Pw, Uw) => {
        const Fw = new Rj,
          Dw = ww => {
            if (!ww.isTrusted) return;
            const {
              swallow: Uw,
              continues: Dw
            } = Fw.onKeyDown(ww, !(0, Qw.G)(ww) || (0, wD.e)() || (0, LU.q)(), cj(ww.code));
            Uw && (ww.stopImmediatePropagation(), yj(ww) && ww.preventDefault()), Dw && ((0, Qw.y)("keyboardMouse"), Pw())
          },
          uw = ww => {
            ww.isTrusted && Fw.onKeyUp(ww) && (ww.stopImmediatePropagation(), yj(ww) && ww.preventDefault())
          },
          pw = () => {
            Fw.forgetKeys()
          };
        window.addEventListener("keydown", Dw, !0), window.addEventListener("keyup", uw, !0), window.addEventListener("blur", pw);
        const ow = jw.g.onFrame((ww => {
            const Dw = tw.c.getActiveConsumerName(),
              uw = Uw(),
              jw = uw ? (0, Kw.e)("menuBack") : null,
              pw = null !== Dw && "gameplay" !== Dw,
              {
                continues: ow,
                back: Lw,
                consumeHeld: hw
              } = Fw.onPadFrame(ww, pw, jw, (0, Qw.n)(ww));
            if (hw) {
              const ww = (0, ew.k)().swapSticks ? "right" : "left";
              tw.c.consumeAllHeld(Fw.consumeLeavesMoveStick() ? ww : null)
            }
            Lw ? null === uw || void 0 === uw || uw() : ow && Pw()
          })),
          Lw = (0, wD.h)(`pressToContinue:${ww}`, (() => Fw.blocksGameplay()));
        return {
          setArmed: ww => {
            Fw.setArmed(ww)
          },
          dispose: () => {
            window.removeEventListener("keydown", Dw, !0), window.removeEventListener("keyup", uw, !0), window.removeEventListener("blur", pw), ow(), Lw()
          }
        }
      };
    var Jj = Uw(9697),
      Vj = Uw(6333),
      rj = Uw(5241),
      Ij = Uw(11566);
    const Xj = ww => {
        let {
          text: Pw
        } = ww;
        return (0, vw.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Pw
        })
      },
      Nj = ww => {
        let {
          label: Pw,
          hint: Uw,
          options: Fw,
          value: uw,
          onChange: jw
        } = ww;
        const {
          t: pw
        } = (0, Dw.F)();
        return (0, vw.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, vw.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, vw.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, vw.jsx)("div", {
                className: "SliderText",
                children: Pw
              }), Uw && (0, vw.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Uw
              })]
            }), (0, vw.jsx)(rj.b, {
              options: Fw.map((ww => ({
                label: "label" in ww ? ww.label : pw(ww.labelKey),
                value: ww.value
              }))),
              value: uw,
              onChange: ww => {
                jw(ww.value)
              }
            })]
          })
        })
      },
      bj = ww => {
        let {
          settingKey: Pw,
          label: Uw,
          range: Fw,
          format: Dw
        } = ww;
        const uw = (0, ew.u)();
        return (0, vw.jsx)(Jj.j, {
          name: Uw,
          min: Fw.min,
          max: Fw.max,
          step: Fw.step,
          padStep: Fw.step,
          initValue: uw[Pw],
          format: Dw,
          onChange: ww => {
            (0, ew.q)({
              [Pw]: (0, Ij.B)(ww, Fw)
            })
          }
        })
      };
    var wp = Uw(12252),
      Pp = Uw(12256);
    const Up = ww => ww instanceof DOMException && ("SecurityError" === ww.name || "NotAllowedError" === ww.name),
      Fp = ww => {
        const [Pw] = [...ww.controllers].sort(((ww, Pw) => Pp.n[ww] - Pp.n[Pw]));
        return Pp.k[Pw]
      },
      Dp = ww => {
        (0, wp.d)().allowPhoneMotion().catch((Pw => {
          ww && Up(Pw) ? ww() : console.warn("Could not enable the motion sensor", Pw)
        }))
      },
      jp = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      pp = ww => {
        let {
          status: Pw
        } = ww;
        const {
          t: Uw
        } = (0, Dw.F)(), [Fw, uw] = (0, kw.useState)(null), jw = `${Pw.controllers.join(",")}|${Pw.phoneMotion}`;
        (0, kw.useEffect)((() => {
          uw(null)
        }), [jw]);
        const pw = () => {
          (0, wp.d)().connectController().then((ww => {
            uw(ww > 0 ? "openFailed" : null)
          })).catch((ww => {
            Up(ww) ? uw("needsClick") : console.warn("Could not connect motion controller", ww)
          }))
        };
        if (Pw.hidSupported) {
          let ww = Uw("controller:settingsGyroConnectHint");
          return "needsClick" === Fw ? ww = Uw("controller:settingsGyroConnectNeedsClick") : "openFailed" === Fw ? ww = Uw("controller:settingsGyroOpenFailed") : Pw.controllers.length > 0 && (ww = Uw("controller:settingsGyroConnected", {
            name: Fp(Pw)
          })), (0, vw.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, vw.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, vw.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ww
              }), (0, vw.jsx)(zj.g, {
                onClick: pw,
                children: Uw("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Pw.phoneMotion) return (0, vw.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, vw.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Fw && (0, vw.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Uw("controller:settingsGyroAllowNeedsTap")
            }), (0, vw.jsx)(zj.g, {
              onClick: () => {
                Dp((() => {
                  uw("needsTap")
                }))
              },
              children: Uw("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const ow = jp[Pw.phoneMotion];
        return ow ? (0, vw.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Uw(ow)
        }) : null
      },
      op = () => {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = (0, ew.u)(), Uw = (0, wp.h)(), Fw = (0, Qw.E)(), uw = !Uw.hidSupported && Uw.phoneSupported && !Uw.padConnected, jw = (Uw.hidSupported || Uw.phoneSupported) && !uw, pw = (0, Kw.e)("pause");
        return (0, vw.jsxs)(vw.Fragment, {
          children: [(0, vw.jsx)(Xj, {
            text: ww("controller:settingsGyro")
          }), uw && (0, vw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww("controller:settingsGyroPhoneNeedsController")
          }), !jw && !uw && (0, vw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww(Uw.hidBlocked || Uw.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), jw && (0, vw.jsx)(Jj.e, {
            label: ww(Uw.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Pw.gyroAiming,
            onClick: ww => {
              var Pw, Uw;
              (0, ew.q)({
                gyroAiming: ww
              });
              const Fw = null === (Pw = null === (Uw = navigator.userActivation) || void 0 === Uw ? void 0 : Uw.isActive) || void 0 === Pw || Pw;
              if (!ww || !Fw) return;
              const Dw = (0, wp.d)(),
                uw = Dw.getStatus();
              uw.hidSupported ? Dw.connectControllerIfNoneGranted().catch((ww => {
                console.warn("Motion controller picker unavailable", ww)
              })) : "needsPermission" === uw.phoneMotion && Dp()
            },
            circleInfoText: ww(Uw.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), jw && Uw.hidSupported && (0, vw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww("controller:settingsGyroSteamHint")
          }), jw && Pw.gyroAiming && (0, vw.jsxs)(vw.Fragment, {
            children: [(0, vw.jsx)(pp, {
              status: Uw
            }), (0, vw.jsx)(bj, {
              settingKey: "gyroSensitivity",
              label: ww("controller:settingsGyroSensitivity"),
              range: Ij.V,
              format: Ij.O
            }), (0, vw.jsx)(Nj, {
              label: ww("controller:settingsGyroActivation"),
              hint: "aiming" === Pw.gyroActivation && (0, vw.jsx)(Vj.c, {
                text: ww("controller:settingsGyroAimingHint", {
                  button: Vj.e
                }),
                glyph: (0, Kw.e)("use")
              }),
              options: Ij.T,
              value: Pw.gyroActivation,
              onChange: ww => {
                (0, ew.q)({
                  gyroActivation: ww
                })
              }
            }), "button" === Pw.gyroActivation && (0, vw.jsx)(Nj, {
              label: ww("controller:settingsGyroButton"),
              hint: ww("controller:settingsGyroButtonHint"),
              options: Ij.t.filter((ww => ww !== pw || ww === Pw.gyroButton)).map((ww => ({
                label: aD(Fw, ww),
                value: ww
              }))),
              value: Pw.gyroButton,
              onChange: ww => {
                (0, ew.q)({
                  gyroButton: ww
                })
              }
            })]
          })]
        })
      };
    var Lp = Uw(2191);
    const Kp = () => {
      const {
        t: ww
      } = (0, Dw.F)(), Pw = (0, ew.u)(), Uw = (0, Qw.E)();
      return (0, vw.jsxs)(vw.Fragment, {
        children: [(0, vw.jsx)(Xj, {
          text: ww("controller:settingsAccessibility")
        }), (0, vw.jsx)(Jj.e, {
          label: ww("controller:settingsSwapConfirmBack"),
          checked: (0, Kw.H)(Pw.swapConfirmBack, Uw),
          onClick: ww => {
            (0, ew.q)({
              swapConfirmBack: ww === (0, Kw.H)(null, Uw) ? null : ww
            }), Lp.d.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ww("controller:settingsSwapConfirmBackInfo")
        }), (0, vw.jsx)(Nj, {
          label: ww("controller:settingsButtonRepeat"),
          hint: ww("controller:settingsButtonRepeatHint"),
          options: Ij.p,
          value: Pw.buttonRepeat,
          onChange: ww => {
            (0, ew.q)({
              buttonRepeat: ww
            })
          }
        }), (0, vw.jsx)(Nj, {
          label: ww("controller:settingsTapHoldTime"),
          hint: ww("controller:settingsTapHoldTimeHint"),
          options: Ij.Ab,
          value: Pw.tapHoldTime,
          onChange: ww => {
            (0, ew.q)({
              tapHoldTime: ww
            })
          }
        }), (0, vw.jsx)(Nj, {
          label: ww("controller:settingsEmoteButton"),
          hint: ww("wheel" === Pw.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Ij.K,
          value: Pw.emoteButton,
          onChange: ww => {
            (0, ew.q)({
              emoteButton: ww
            })
          }
        }), (0, vw.jsx)(Nj, {
          label: ww("controller:settingsAttackMode"),
          hint: ww("toggle" === Pw.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Ij.l,
          value: Pw.attackMode,
          onChange: ww => {
            (0, ew.q)({
              attackMode: ww
            })
          }
        }), (0, vw.jsx)(Jj.e, {
          label: ww("controller:settingsLargePointer"),
          checked: Pw.largePointer,
          onClick: ww => {
            (0, ew.q)({
              largePointer: ww
            })
          },
          circleInfoText: ww("controller:settingsLargePointerInfo")
        })]
      })
    };
    var tp = Uw(12265);
    const ep = new class {
        constructor(ww) {
          this.router = ww, this.current = null
        }
        claim(ww, Pw) {
          const Uw = this.current;
          Uw && (this.current = null, Uw.release(), Uw.onTakenOver());
          const Fw = this.router.register({
              ...ww,
              name: "capture"
            }),
            Dw = {
              release: Fw,
              onTakenOver: Pw
            };
          return this.current = Dw, () => {
            this.current === Dw && (this.current = null), Fw()
          }
        }
      }(tw.c),
      Qp = ww => {
        (0, kw.useEffect)((() => {
          if (!ww) return;
          const Pw = ww();
          let Uw = !1;
          const Fw = () => {
              Uw || (Uw = !0, Pw.onEnd())
            },
            Dw = ep.claim({
              isActive: () => !Uw,
              onFrame: ww => {
                Pw.onFrame(ww, Fw)
              }
            }, Fw),
            uw = void 0 === Pw.timeoutMs ? void 0 : window.setTimeout(Fw, Pw.timeoutMs),
            jw = ww => {
              "Escape" === ww.key && (ww.preventDefault(), ww.stopPropagation(), Fw())
            };
          return window.addEventListener("keydown", jw, !0), () => {
            Uw = !0, Dw(), window.clearTimeout(uw), window.removeEventListener("keydown", jw, !0)
          }
        }), [ww])
      },
      hp = ww => {
        let {
          row: Pw,
          capturing: Uw,
          onCapture: Fw,
          holdFillRef: uw,
          onRebind: jw,
          swapped: pw
        } = ww;
        const {
          t: ow
        } = (0, Dw.F)();
        if ("fixed" === Pw.kind) return (0, vw.jsx)(Hu.d, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, vw.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, vw.jsx)("div", {
              className: "ControlName",
              children: ow(Pw.labelKey)
            }), (0, vw.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, vw.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, vw.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, vw.jsx)(AD, {
                    glyph: "move" === Pw.stick ? (0, Kw.n)() : (0, Kw.l)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Lw
        } = Pw, tw = (0, Kw.e)(Lw), ew = (0, Kw.f)(Lw), Qw = tw !== ew && (0, Kw.b)(Lw, ew);
        return (0, vw.jsxs)(Hu.d, {
          level: 2,
          surface: "panel",
          className: Gw()("ControlRow PadControlRow", {
            Capturing: Uw
          }),
          children: [(0, vw.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, vw.jsx)("div", {
              className: "ControlName",
              children: ow(Ij.g[Lw])
            }), (0, vw.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Uw && (0, vw.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, vw.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Fw(Lw)
                  },
                  children: (0, vw.jsx)(AD, {
                    glyph: tw
                  })
                }), Qw && (0, vw.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: ow("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    jw(Lw, ew)
                  },
                  children: (0, vw.jsx)(fj.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), Uw && (0, vw.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, vw.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, vw.jsx)("span", {
                    children: ow("controller:settingsCapturePrompt")
                  }), (0, vw.jsx)("div", {
                    ref: uw,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, vw.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Fw(null)
                  },
                  children: "\xd7"
                })]
              }), Uw && (0, vw.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, vw.jsx)(Vj.c, {
                  text: ow((0, Kw.b)(Lw, (0, Kw.e)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Vj.e
                  }),
                  glyph: (0, Kw.e)("menuBack")
                })
              })]
            })]
          }), pw.map((ww => (0, vw.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, vw.jsx)(Vj.c, {
              text: ow("controller:settingsSwapNotice", {
                action: ow(Ij.g[ww]),
                button: Vj.e
              }),
              glyph: (0, Kw.e)(ww)
            })
          }, ww))), Uw && (0, vw.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Ij.x}ms`
            }
          })]
        })
      },
      Ep = [],
      Zp = ww => {
        let {
          layoutSetting: Pw
        } = ww;
        const {
          t: Uw
        } = (0, Dw.F)(), Fw = (0, ew.u)();
        (0, Qw.E)();
        const uw = (0, kw.useRef)(null),
          [jw, pw] = (0, kw.useState)(null),
          ow = (0, kw.useCallback)(((ww, Pw) => {
            const Uw = (0, ew.k)().bindings;
            (0, Kw.A)(ww, Pw);
            const Fw = (0, Kw.q)(Uw, ww);
            pw(Fw.length > 0 ? {
              action: ww,
              swapped: Fw
            } : null)
          }), []),
          [Lw, Ew] = ((ww, Pw) => {
            const [Uw, Fw] = (0, kw.useState)(null), Dw = (0, kw.useMemo)((() => Uw ? () => {
              const Dw = (0, Kw.e)("menuBack"),
                uw = new Ij.d(Dw, (0, Kw.e)("menuConfirm"), (ww => (0, Kw.b)(Uw, ww)));
              return {
                onFrame: (Fw, jw) => {
                  var pw;
                  const ow = Fw.frame.timestampMs,
                    Lw = uw.update({
                      ...Fw,
                      isDown: ww => (0, hw.U)(Fw.frame.values, ww)
                    }, ow);
                  null === (pw = ww.current) || void 0 === pw || pw.style.setProperty("width", 100 * uw.getBindHoldProgress(ow) + "%"), Lw && ("bind" === Lw.kind ? (tw.c.consumeButton(Lw.button), Pw(Uw, Lw.button)) : tw.c.consumeButton(Dw), jw())
                },
                onEnd: () => {
                  Fw(null)
                },
                timeoutMs: Ij.x
              }
            } : null), [Uw, ww, Pw]);
            return Qp(Dw), [Uw, Fw]
          })(uw, ow),
          Zw = ww => {
            ww && pw(null), Ew(ww)
          };
        (0, kw.useEffect)((() => {
          if (!jw) return;
          const ww = window.setTimeout((() => {
            pw(null)
          }), Ij.wb);
          return () => {
            window.clearTimeout(ww)
          }
        }), [jw]);
        const gw = !Fw.swapSticks && 0 === Object.keys(Fw.bindings).length;
        return (0, vw.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, vw.jsx)("div", {
            className: "SliderText",
            children: Uw("controller:settingsRemap")
          }), (0, vw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Uw("controller:settingsRemapHint")
          }), (0, vw.jsx)(zj.P, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: gw,
            onClick: () => {
              Zw(null), pw(null), (0, Kw.D)()
            },
            children: Uw("controller:settingsResetAll")
          }), Pw, Ij.kb.map(((ww, Pw) => (0, vw.jsx)(tp.d, {
            title: Uw(ww.titleKey),
            defaultOpen: 0 === Pw,
            children: ww.rows.map((ww => (0, vw.jsx)(hp, {
              row: ww,
              capturing: "action" === ww.kind && ww.action === Lw,
              onCapture: Zw,
              holdFillRef: uw,
              onRebind: ow,
              swapped: "action" === ww.kind && (null === jw || void 0 === jw ? void 0 : jw.action) === ww.action ? jw.swapped : Ep
            }, "action" === ww.kind ? ww.action : ww.labelKey)))
          }, ww.titleKey)))]
        })
      },
      gp = ww => {
        let {
          deadzone: Pw,
          dotRef: Uw,
          labelKey: Fw
        } = ww;
        const {
          t: uw
        } = (0, Dw.F)();
        return (0, vw.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, vw.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, vw.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Pw + "%",
                height: 100 * Pw + "%"
              }
            }), (0, vw.jsx)("div", {
              ref: Uw,
              className: "ControllerTesterDot"
            })]
          }), (0, vw.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: uw(Fw)
          })]
        })
      },
      Wp = (ww, Pw, Uw, Fw) => {
        var Dw;
        ww && (ww.style.left = 50 + 50 * Math.max(-1, Math.min(1, Pw.x)) + "%", ww.style.top = 50 + 50 * Math.max(-1, Math.min(1, Pw.y)) + "%", null === (Dw = ww.parentElement) || void 0 === Dw || Dw.classList.toggle("Active", Fw || Math.hypot(Pw.x, Pw.y) > Uw))
      },
      np = ww => {
        const Pw = {
            deadzone: ww.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Uw = {
            deadzone: ww.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ww.swapSticks ? {
          left: Uw,
          right: Pw
        } : {
          left: Pw,
          right: Uw
        }
      },
      sp = () => {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = (() => {
          const [ww, Pw] = (0, kw.useState)((() => jw.g.getActivePad()));
          return (0, ZD.i)(jw.c, (() => {
            Pw(jw.g.getActivePad())
          })), ww
        })(), Uw = np((0, ew.u)()), Fw = (0, kw.useRef)(null), uw = (0, kw.useRef)(null), pw = (0, kw.useRef)([]), ow = (0, kw.useRef)(null), Lw = (0, kw.useRef)(null), [Qw, Ew] = (ww => {
          const [Pw, Uw] = (0, kw.useState)(!1), Fw = (0, kw.useMemo)((() => Pw ? () => {
            const Pw = (0, Kw.e)("menuBack"),
              Fw = new Ij.e;
            return {
              onFrame: (Uw, Dw) => {
                var uw;
                const jw = Fw.update({
                  pressed: Uw.wasPressed(Pw),
                  held: Uw.isHeld(Pw)
                }, Uw.frame.timestampMs);
                null === (uw = ww.current) || void 0 === uw || uw.style.setProperty("width", 100 * jw + "%"), jw >= 1 && (tw.c.consumeButton(Pw), Dw())
              },
              onEnd: () => {
                Uw(!1)
              }
            }
          } : null), [Pw, ww]);
          return Qp(Fw), [Pw, Uw]
        })(uw);
        (0, kw.useEffect)((() => {
          const ww = ww => {
            for (const Uw of hw.jb) {
              const Pw = (0, hw.p)(Uw),
                Fw = pw.current[Pw];
              if (!Fw) continue;
              const Dw = ww.values[Pw];
              Fw.classList.toggle("Pressed", Dw >= hw.G), (0, hw.Y)(Pw) && Fw.style.setProperty("--trigger-fill", `${Math.round(100*Dw)}%`)
            }
            const Pw = np((0, ew.k)());
            Wp(ow.current, ww.leftStick, Pw.left.deadzone, ww.values[(0, hw.p)("LS")] >= hw.G), Wp(Lw.current, ww.rightStick, Pw.right.deadzone, ww.values[(0, hw.p)("RS")] >= hw.G)
          };
          return Pw || ww((0, hw.C)()), jw.g.onFrame(ww)
        }), [Pw]), (0, kw.useEffect)((() => {
          Pw || Ew(!1)
        }), [Pw, Ew]), (0, kw.useEffect)((() => {
          var ww;
          Qw && (null === (ww = Fw.current) || void 0 === ww || ww.scrollIntoView({
            block: "nearest"
          }))
        }), [Qw]);
        const Zw = Ij.hb.find((ww => ww.value === (null === Pw || void 0 === Pw ? void 0 : Pw.family)));
        return (0, vw.jsxs)("div", {
          ref: Fw,
          className: Gw()("SettingBox ControllerTester", {
            Testing: Qw
          }),
          children: [(0, vw.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, vw.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Pw && (0, vw.jsx)("div", {
                children: ww("controller:settingsTesterFamily", {
                  family: Zw ? ww(Zw.labelKey) : Pw.family
                })
              }), Pw && (0, vw.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Pw.id
              }), !Pw && (0, vw.jsx)("div", {
                children: ww("controller:settingsTesterNoPad")
              })]
            }), (Pw || Qw) && (0, vw.jsx)(zj.g, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Ew(!Qw)
              },
              children: ww(Qw ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Pw && !Qw && (0, vw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww("controller:settingsTesterHint")
          }), Qw && (0, vw.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, vw.jsx)(Vj.c, {
              text: ww("controller:settingsTesterTesting", {
                button: Vj.e
              }),
              glyph: (0, Kw.e)("menuBack")
            }), (0, vw.jsx)("div", {
              ref: uw,
              className: "ControllerTesterExitFill"
            })]
          }), (0, vw.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, vw.jsx)(gp, {
              deadzone: Uw.left.deadzone,
              dotRef: ow,
              labelKey: Uw.left.labelKey
            }), (0, vw.jsx)("div", {
              className: "ControllerTesterButtons",
              children: hw.jb.map((ww => {
                const Uw = (0, hw.p)(ww);
                return (0, vw.jsx)(Hu.d, {
                  level: 2,
                  ref: ww => {
                    pw.current[Uw] = ww
                  },
                  className: (0, hw.Y)(Uw) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, vw.jsx)(AD, {
                    glyph: ww,
                    family: null === Pw || void 0 === Pw ? void 0 : Pw.family
                  })
                }, ww)
              }))
            }), (0, vw.jsx)(gp, {
              deadzone: Uw.right.deadzone,
              dotRef: Lw,
              labelKey: Uw.right.labelKey
            })]
          })]
        })
      },
      ap = (0, kw.memo)((function() {
        const {
          t: ww
        } = (0, Dw.F)(), Pw = (0, ew.u)(), [Uw, Fw] = (0, kw.useState)(!1);
        return (0, kw.useEffect)((() => {
          if (!Uw) return;
          const ww = window.setTimeout((() => {
            Fw(!1)
          }), Ij.wb);
          return () => {
            window.clearTimeout(ww)
          }
        }), [Uw]), (0, vw.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, vw.jsx)(Xj, {
            text: ww("controller:settingsLook")
          }), (0, vw.jsx)(bj, {
            settingKey: "lookSensitivityX",
            label: ww("controller:settingsLookSensitivityX"),
            range: Ij.ob,
            format: Ij.P
          }), (0, vw.jsx)(bj, {
            settingKey: "lookSensitivityY",
            label: ww("controller:settingsLookSensitivityY"),
            range: Ij.ob,
            format: Ij.P
          }), (0, vw.jsx)(bj, {
            settingKey: "aimLookSensitivity",
            label: ww("controller:settingsAimLookSensitivity"),
            range: Ij.j,
            format: Ij.P
          }), (0, vw.jsx)(Nj, {
            label: ww("controller:settingsLookCurve"),
            hint: ww("controller:settingsLookCurveHint"),
            options: Ij.db,
            value: Pw.lookCurve,
            onChange: ww => {
              (0, ew.q)({
                lookCurve: ww
              })
            }
          }), (0, vw.jsx)(Jj.e, {
            label: ww("controller:settingsInvertLookX"),
            checked: Pw.invertLookX,
            onClick: ww => {
              (0, ew.q)({
                invertLookX: ww
              })
            }
          }), (0, vw.jsx)(Jj.e, {
            label: ww("controller:settingsInvertLookY"),
            checked: Pw.invertLookY,
            onClick: ww => {
              (0, ew.q)({
                invertLookY: ww
              })
            }
          }), (0, vw.jsx)(bj, {
            settingKey: "lookDeadzone",
            label: ww("controller:settingsLookDeadzone"),
            range: Ij.G,
            format: Ij.N
          }), (0, vw.jsx)(op, {}), (0, vw.jsx)(Xj, {
            text: ww("controller:settingsMovement")
          }), (0, vw.jsx)(bj, {
            settingKey: "moveDeadzone",
            label: ww("controller:settingsMoveDeadzone"),
            range: Ij.G,
            format: Ij.N
          }), (0, vw.jsx)(Jj.e, {
            label: ww("controller:settingsAutoSprint"),
            checked: Pw.autoSprint,
            onClick: ww => {
              (0, ew.q)({
                autoSprint: ww
              })
            },
            circleInfoText: ww("controller:settingsAutoSprintInfo")
          }), (0, vw.jsx)(Nj, {
            label: ww("controller:settingsSneak"),
            options: Ij.sb,
            value: Pw.sneakMode,
            onChange: ww => {
              (0, ew.q)({
                sneakMode: ww
              })
            }
          }), (0, vw.jsx)(Xj, {
            text: ww("controller:settingsButtons")
          }), (0, vw.jsx)(Nj, {
            label: ww("controller:settingsPromptFamily"),
            options: Ij.hb,
            value: Pw.promptFamily,
            onChange: ww => {
              (0, ew.q)({
                promptFamily: ww
              })
            }
          }), (0, vw.jsx)(Jj.e, {
            label: ww("controller:settingsHideButtonHints"),
            checked: Pw.hideButtonHints,
            onClick: ww => {
              (0, ew.q)({
                hideButtonHints: ww
              })
            }
          }), (0, vw.jsx)(Jj.e, {
            label: ww("controller:settingsVibration"),
            checked: Pw.vibration,
            onClick: ww => {
              (0, ew.q)({
                vibration: ww
              }), ww && jD("preview")
            }
          }), (0, vw.jsx)(bj, {
            settingKey: "cursorSpeed",
            label: ww("controller:settingsCursorSpeed"),
            range: Ij.E,
            format: Ij.P
          }), (0, vw.jsx)(Jj.e, {
            label: ww("controller:settingsCursorMagnetism"),
            checked: Pw.cursorMagnetism,
            onClick: ww => {
              (0, ew.q)({
                cursorMagnetism: ww
              })
            }
          }), (0, vw.jsx)(Jj.e, {
            label: ww("controller:settingsMenuBackToCategories"),
            checked: Pw.menuBackToCategories,
            onClick: ww => {
              (0, ew.q)({
                menuBackToCategories: ww
              })
            }
          }), (0, vw.jsx)(Zp, {
            layoutSetting: (0, vw.jsxs)(vw.Fragment, {
              children: [Kw.c.map((Uw => (0, vw.jsx)(Jj.e, {
                label: ww(Ij.Z[Uw]),
                checked: (0, Kw.y)(Uw, Pw),
                onClick: ww => {
                  Fw(!(0, Kw.L)(Uw, ww))
                }
              }, Uw))), Uw && (0, vw.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ww("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, vw.jsx)(Kp, {}), (0, vw.jsx)(Xj, {
            text: ww("controller:settingsAlternatives")
          }), (0, vw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww("controller:settingsAlternativesHint")
          }), (0, vw.jsx)(Nj, {
            label: ww("controller:settingsMenuNavigation"),
            hint: ww("controller:settingsMenuNavigationHint"),
            options: Ij.fb,
            value: Pw.menuNavigation,
            onChange: ww => {
              (0, ew.q)({
                menuNavigation: ww
              })
            }
          }), (0, vw.jsx)(Nj, {
            label: ww("controller:settingsInventoryNavigation"),
            hint: ww("controller:settingsInventoryNavigationHint"),
            options: Ij.Y,
            value: Pw.inventoryNavigation,
            onChange: ww => {
              (0, ew.q)({
                inventoryNavigation: ww
              })
            }
          }), (0, vw.jsx)(Nj, {
            label: ww("controller:settingsQuickChat"),
            hint: ww("controller:settingsQuickChatHint"),
            options: Ij.jb,
            value: Pw.quickChat,
            onChange: ww => {
              (0, ew.q)({
                quickChat: ww
              })
            }
          }), (0, vw.jsx)(Nj, {
            label: ww("controller:settingsLeaderboardButton"),
            hint: ww("controller:settingsLeaderboardButtonHint"),
            options: Ij.bb,
            value: Pw.leaderboardButton,
            onChange: ww => {
              (0, ew.q)({
                leaderboardButton: ww
              })
            }
          }), (0, vw.jsx)(Xj, {
            text: ww("controller:settingsTester")
          }), (0, vw.jsx)(sp, {})]
        })
      }));
    (0, Dw.d)(Fw);
    for (const qp of (0, uw.p)()) qp.connected ? jw.g.handleConnectionEvent(qp) : jw.g.handleDisconnectionEvent(qp);
    const Ap = () => null !== jw.g.getActivePad(),
      lp = () => uU.getState(),
      dp = () => uU.isSteppingSlots(),
      Hp = (ww, Pw) => {
        const Uw = bF.getFocused();
        bF.isActive() && Uw && ww.contains(Uw) && bF.setFocus(Pw, {
          scroll: !1
        })
      }
  },
  11522: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      f: () => Lw
    });
    var Fw = Uw(1912),
      Dw = Uw(1903);
    const uw = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      jw = "28de",
      pw = new Set(["1205"]),
      ow = (ww, Pw) => {
        const Uw = (0, Fw.e)(ww);
        if ((null === Uw || void 0 === Uw ? void 0 : Uw.vendor) === jw) return pw.has(Uw.product) ? "steamdeck" : "xbox";
        if (Uw && uw[Uw.vendor]) return uw[Uw.vendor];
        if ((0, Dw.e)(ww)) return "nintendo";
        const ow = `${ww} ${null!==Pw&&void 0!==Pw?Pw:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(ow) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(ow) ? "nintendo" : /steam deck/.test(ow) ? "steamdeck" : "xbox"
      },
      Lw = ww => {
        var Pw;
        return (null === (Pw = (0, Fw.e)(ww)) || void 0 === Pw ? void 0 : Pw.vendor) === jw
      }
  },
  11577: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      d: () => pw
    });
    var Fw = Uw(11520);
    const Dw = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      uw = new Set(["capture", "gameplay"]),
      jw = ["Up", "Down", "Left", "Right"],
      pw = ww => jw.includes(ww),
      ow = .25;
    const Lw = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(Fw.fb).fill(!1), this.previousHeld = new Array(Fw.fb).fill(!1), this.consumedButtons = new Array(Fw.fb).fill(!1), this.suppressedReleases = new Array(Fw.fb).fill(!1), this.wakeOwned = new Array(Fw.fb).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Fw.C)()
      }
      register(ww) {
        return this.consumers.has(ww.name) && console.warn(`Controller consumer "${ww.name}" registered twice; the newer one replaces it.`), this.consumers.set(ww.name, ww), () => {
          var Pw;
          this.consumers.get(ww.name) === ww && (this.activeName === ww.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Pw = this.peek) || void 0 === Pw ? void 0 : Pw.over) === ww.name && (this.peek = null), this.consumers.delete(ww.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ww) {
        return this.held[(0, Fw.p)(ww)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(Fw.fb).fill(!1), this.previousHeld = new Array(Fw.fb).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Fw.C)()
      }
      dispatch(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ww, this.previousHeld = this.held, this.held = (0, Fw.v)(ww.values, this.previousHeld);
        for (let uw = 0; uw < Fw.fb; uw++) this.suppressedReleases[uw] = !this.held[uw] && this.consumedButtons[uw], this.held[uw] || (this.consumedButtons[uw] = !1), this.wakeOwned[uw] && (this.held[uw] ? (this.consumedButtons[uw] = !0, this.wakeOwned[uw] = !1) : ww.values[uw] < Fw.cb && (this.wakeOwned[uw] = !1));
        Math.hypot(ww.leftStick.x, ww.leftStick.y) < ow && (this.leftStickConsumed = !1), Math.hypot(ww.rightStick.x, ww.rightStick.y) < ow && (this.rightStickConsumed = !1);
        const Dw = this.pickActive();
        if ((null === Dw || void 0 === Dw ? void 0 : Dw.name) !== this.activeName) {
          var jw, pw, Lw, Kw, tw, ew;
          const ww = this.activeName,
            Pw = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Uw = null !== (jw = null === Dw || void 0 === Dw || null === (pw = Dw.peek) || void 0 === pw ? void 0 : pw.call(Dw)) && void 0 !== jw ? jw : null,
            uw = null === ww && !!Uw && !(null === (Lw = this.consumers.get(Uw.over)) || void 0 === Lw || !Lw.onPeekFrame),
            ow = Uw && (Uw.over === ww || uw) ? Uw : null,
            Qw = null !== this.peek && this.peek.over === (null === Dw || void 0 === Dw ? void 0 : Dw.name) ? this.peek : null;
          this.deactivateCurrent(null !== ow, null !== Qw), this.activeName = null !== (Kw = null === Dw || void 0 === Dw ? void 0 : Dw.name) && void 0 !== Kw ? Kw : null, null === ww || this.handOffPending || this.consumeAllHeld();
          const hw = null === (tw = null !== ow && void 0 !== ow ? ow : Qw) || void 0 === tw ? void 0 : tw.stick;
          "left" === hw && Pw.left ? this.leftStickConsumed = !1 : "right" === hw && Pw.right && (this.rightStickConsumed = !1), this.peek = ow, Dw || null === ww ? Dw && (null === (ew = this.idleResume) || void 0 === ew ? void 0 : ew.name) === Dw.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ww,
            left: Pw.left && this.leftStickConsumed,
            right: Pw.right && this.rightStickConsumed
          }, Dw && (this.idleResume = null);
          for (let Dw = 0; Dw < Fw.fb; Dw++) this.previousHeld[Dw] && !this.held[Dw] && (this.suppressedReleases[Dw] = !0)
        }
        var Qw, hw;
        (this.handOffPending = !1, Dw) && (Uw && !uw.has(Dw.name) && this.consumeWakePress(Dw), Dw.onFrame(this.buildInput(ww, Pw, Uw)), this.peek && (null === (Qw = this.consumers.get(this.peek.over)) || void 0 === Qw || null === (hw = Qw.onPeekFrame) || void 0 === hw || hw.call(Qw, this.buildInput(ww, Pw, !1, this.peek.stick))))
      }
      consumeWakePress(ww) {
        for (let Dw = 0; Dw < Fw.fb; Dw++) {
          var Pw, Uw;
          const uw = Fw.jb[Dw];
          (null !== (Pw = null === (Uw = ww.wakePressActs) || void 0 === Uw ? void 0 : Uw.call(ww, uw)) && void 0 !== Pw ? Pw : jw.includes(uw)) || (this.held[Dw] ? this.consumedButtons[Dw] = !0 : this.lastFrame.values[Dw] >= Fw._ && (this.wakeOwned[Dw] = !0))
        }
      }
      pickActive() {
        for (const ww of Dw) {
          const Pw = this.consumers.get(ww);
          if (Pw && Pw.isActive()) return Pw
        }
        return null
      }
      deactivateCurrent() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Uw, Fw, Dw, uw;
        this.activeName && (null === (Uw = this.consumers.get(this.activeName)) || void 0 === Uw || null === (Fw = Uw.onDeactivate) || void 0 === Fw || Fw.call(Uw, ww));
        this.peek && !Pw && (null === (Dw = this.consumers.get(this.peek.over)) || void 0 === Dw || null === (uw = Dw.onDeactivate) || void 0 === uw || uw.call(Dw, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Dw = 0; Dw < Fw.fb; Dw++) this.held[Dw] && (this.consumedButtons[Dw] = !0);
        const {
          leftStick: Pw,
          rightStick: Uw
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ww && (this.leftStickConsumed || Math.hypot(Pw.x, Pw.y) >= ow), this.rightStickConsumed = "right" !== ww && (this.rightStickConsumed || Math.hypot(Uw.x, Uw.y) >= ow)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ww) {
        const Pw = (0, Fw.p)(ww);
        this.held[Pw] && (this.consumedButtons[Pw] = !0)
      }
      buildInput(ww, Pw, Uw, Dw) {
        const uw = this.held,
          jw = this.previousHeld,
          pw = Dw ? new Array(Fw.fb).fill(!0) : [...this.consumedButtons],
          ow = Dw ? pw : [...this.suppressedReleases],
          Lw = !this.leftStickConsumed && (!Dw || "left" === Dw),
          Kw = !this.rightStickConsumed && (!Dw || "right" === Dw);
        return {
          frame: ww,
          dtMs: Pw,
          isHeld: ww => {
            const Pw = (0, Fw.p)(ww);
            return uw[Pw] && !pw[Pw]
          },
          wasPressed: ww => {
            const Pw = (0, Fw.p)(ww);
            return uw[Pw] && !jw[Pw] && !pw[Pw]
          },
          wasReleased: ww => {
            const Pw = (0, Fw.p)(ww);
            return !uw[Pw] && jw[Pw] && !ow[Pw]
          },
          value: Pw => {
            const Uw = (0, Fw.p)(Pw);
            return pw[Uw] ? 0 : ww.values[Uw]
          },
          leftStick: Lw ? ww.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Kw ? ww.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Uw
        }
      }
    }
  },
  11555: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew.e,
      h: () => ew.i,
      k: () => Mw,
      o: () => mw,
      q: () => fw,
      u: () => Bw
    });
    var Fw = Uw(76),
      Dw = Uw(1107),
      uw = Uw(25),
      jw = Uw(1938),
      pw = Uw(36),
      ow = Uw(11561),
      Lw = Uw(11520),
      Kw = Uw(11548),
      tw = Uw(11512),
      ew = Uw(2621),
      Qw = Uw(11566);
    const hw = {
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
      Ew = "controllerSettings",
      Zw = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      gw = ["auto", ...ow.e],
      Ww = ww => Pw => "number" === typeof Pw && Number.isFinite(Pw) ? (0, Qw.B)(Pw, ww) : void 0,
      nw = ww => "boolean" === typeof ww ? ww : void 0,
      sw = ww => Pw => (0, Dw.h)(ww, Pw) ? Pw : void 0,
      aw = {
        lookSensitivityX: Ww(Qw.ob),
        lookSensitivityY: Ww(Qw.ob),
        aimLookSensitivity: Ww(Qw.j),
        invertLookX: nw,
        invertLookY: nw,
        lookCurve: sw(Lw.Z),
        lookDeadzone: Ww(Qw.G),
        moveDeadzone: Ww(Qw.G),
        swapSticks: nw,
        autoSprint: nw,
        sneakMode: sw(["toggle", "hold"]),
        tapHoldTime: sw(["short", "medium", "long"]),
        attackMode: sw(["hold", "toggle"]),
        promptFamily: sw(gw),
        hideButtonHints: nw,
        vibration: nw,
        cursorSpeed: Ww(Qw.E),
        cursorMagnetism: nw,
        buttonRepeat: sw(Lw.r),
        largePointer: nw,
        menuBackToCategories: nw,
        swapConfirmBack: nw,
        menuNavigation: sw(["hybrid", "focus", "cursor"]),
        inventoryNavigation: sw(["hybrid", "slot", "cursor"]),
        quickChat: sw(["wheel", "off"]),
        leaderboardButton: sw(["shop", "leaderboard"]),
        gyroAiming: nw,
        gyroSensitivity: Ww(Qw.V),
        gyroActivation: sw(["always", "aiming", "button"]),
        gyroButton: sw(Lw.jb),
        emoteButton: sw(["tapHold", "wheel"])
      },
      Aw = [{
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
      lw = ww => {
        const Pw = {};
        if ("object" !== typeof ww || null === ww) return Pw;
        for (const [Uw, Fw] of Object.entries(ww)) Object.prototype.hasOwnProperty.call(Kw.e, Uw) && (0, Dw.h)(Lw.jb, Fw) && (Pw[Uw] = Fw);
        return Pw
      },
      dw = ww => {
        const Pw = {};
        for (const Uw of Object.keys(hw))("bindings" === Uw ? Object.keys(ww.bindings).length > 0 : ww[Uw] !== hw[Uw]) && (Pw[Uw] = ww[Uw]);
        0 !== Object.keys(Pw).length ? pw.h.setItem(Ew, Pw) : pw.h.removeItem(Ew)
      };
    let Hw = (() => {
        const ww = pw.h.getItem(Ew),
          Pw = (ww => {
            const Pw = "object" === typeof ww && null !== ww ? ww : {},
              Uw = {
                ...hw,
                bindings: lw(Pw.bindings)
              };
            for (const Dw of Object.keys(aw)) {
              const ww = aw[Dw](Pw[Dw]);
              void 0 !== ww && (Uw[Dw] = ww)
            }
            const Fw = Object.keys(Pw).filter((ww => !!Object.prototype.hasOwnProperty.call(hw, ww) && ("bindings" === ww ? "object" !== typeof Pw.bindings || null === Pw.bindings || Object.keys(Pw.bindings).length !== Object.keys(Uw.bindings).length : Uw[ww] !== Pw[ww])));
            return Fw.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Fw.join(", ")}`), Uw
          })(ww);
        return null !== ww && void 0 !== ww && dw(Pw), Pw
      })(),
      qw = {
        ...Hw,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ww = {},
            Pw = new URLSearchParams(window.location.search);
          for (const {
              param: Uw,
              key: Fw
            }
            of Aw) {
            const Dw = aw[Fw](Pw.get(Uw));
            void 0 !== Dw && (ww[Fw] = Dw)
          }
          return ww
        })()
      };
    const Mw = () => qw,
      mw = () => {
        var ww, Pw;
        const Uw = Mw().promptFamily;
        return "auto" !== Uw ? Uw : null !== (ww = null === (Pw = tw.g.getActivePad()) || void 0 === Pw ? void 0 : Pw.family) && void 0 !== ww ? ww : "xbox"
      },
      fw = ww => {
        const Pw = qw;
        Hw = {
          ...Hw,
          ...ww
        }, dw(Hw), qw = {
          ...qw,
          ...ww
        }, (ww => {
          uw.l.Kt(ew.i, qw), Zw.some((Pw => ww[Pw] !== qw[Pw])) && uw.l.Kt(ew.e, qw)
        })(Pw)
      },
      Bw = () => {
        const [ww, Pw] = (0, Fw.useState)(qw);
        return (0, jw.i)(ew.i, Pw), ww
      }
  },
  12e3: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    const Fw = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Dw = ww => Fw.has(ww)
  },
  11512: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw.c,
      g: () => Ew
    });
    var Fw = Uw(11520),
      Dw = Uw(11522),
      uw = Uw(11525),
      jw = Uw(11534),
      pw = Uw(1888),
      ow = Uw(1918),
      Lw = Uw(1903),
      Kw = Uw(11539),
      tw = Uw(2621);
    const ew = uw.e.max,
      Qw = ww => {
        const Pw = new Array(Fw.fb).fill(0);
        for (let Uw = 0; Uw < Fw.fb && Uw < ww.buttons.length; Uw++) {
          const Dw = ww.buttons[Uw];
          Pw[Uw] = Dw.pressed && !(0, Fw.Y)(Uw) ? Math.max(Dw.value, Fw.G) : Dw.value
        }
        return Pw
      },
      hw = (ww, Pw) => {
        var Uw, Fw;
        return {
          x: null !== (Uw = ww.axes[Pw]) && void 0 !== Uw ? Uw : 0,
          y: null !== (Fw = ww.axes[Pw + 1]) && void 0 !== Fw ? Fw : 0
        }
      };
    const Ew = new class {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jw.c;
        this.readGamepads = ww, this.requireTrustedPads = Pw, this.nativeReader = Uw, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, pw.g)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ww => {
          ww.isTrusted && this.trustedIndices.add(ww.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ww => {
          this.trustedIndices.delete(ww.gamepad.index)
        }, this.yt = ww => {
          if (this.rafId = 0, !this.running) return;
          const Pw = 0 === this.lastTimestampMs ? 16 : Math.min(100, ww - this.lastTimestampMs);
          this.lastTimestampMs = ww;
          try {
            this.poll(ww, Pw)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.yt))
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
      onFrame(ww) {
        return this.frameListeners.add(ww), () => {
          this.frameListeners.delete(ww)
        }
      }
      onActivePadChanged(ww) {
        return this.connectionListeners.add(ww), () => {
          this.connectionListeners.delete(ww)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(ww) {
        return this.connectedListeners.add(ww), () => {
          this.connectedListeners.delete(ww)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const ww = this.readPads()[this.activeInfo.index],
          Pw = ww ? this.readPad(ww) : null;
        return Pw && Pw.id === this.activeInfo.id ? ww : null
      }
      poll(ww, Pw) {
        var Uw, Dw;
        const jw = this.readPads();
        let pw = null,
          ow = !1;
        const Lw = [],
          Kw = Math.max(jw.length, this.slots.length);
        for (let nw = 0; nw < Kw; nw++) {
          var tw;
          const Pw = nw < jw.length ? jw[nw] : null,
            Uw = Pw ? this.readPad(Pw) : null;
          if (!Uw || !Uw.connected || !this.isUsable(Uw)) {
            this.slots[nw] = null;
            continue
          }
          let Dw = this.slots[nw];
          Dw && Dw.id === Uw.id || (Dw = {
            id: Uw.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new uw.b,
            rightRest: new uw.b
          }, this.slots[nw] = Dw);
          const Kw = hw(Uw, 0),
            Ew = hw(Uw, 2),
            Zw = "standard" === Uw.mapping ? 0 : uw.h,
            gw = null === Dw.lastPollMs ? 0 : Math.min(Math.max(0, ww - Dw.lastPollMs), uw.f);
          Dw.lastPollMs = ww, Dw.leftInBandMs = Math.hypot(Kw.x, Kw.y) < ew ? null === Dw.leftInBandMs ? 0 : Dw.leftInBandMs + gw : null, Dw.rightInBandMs = Math.hypot(Ew.x, Ew.y) < ew ? null === Dw.rightInBandMs ? 0 : Dw.rightInBandMs + gw : null, !Dw.leftSettled && null !== Dw.leftInBandMs && Dw.leftInBandMs >= Zw && (Dw.leftSettled = !0), !Dw.rightSettled && null !== Dw.rightInBandMs && Dw.rightInBandMs >= Zw && (Dw.rightSettled = !0), Dw.leftRest.observe(Kw, ww), Dw.rightRest.observe(Ew, ww);
          const Ww = Qw(Uw),
            sw = (0, Fw.v)(Ww, Dw.held),
            aw = Dw.held,
            Aw = sw.map(((ww, Pw) => ww && !aw[Pw]));
          Dw.held = sw;
          const lw = {
            pad: Uw,
            slot: Dw,
            values: Ww
          };
          nw === (null === (tw = this.activeInfo) || void 0 === tw ? void 0 : tw.index) && Uw.id === this.activeInfo.id ? (pw = lw, ow = Aw.includes(!0)) : Aw.includes(!0) && Lw.push({
            polled: lw,
            rose: Aw
          })
        }
        const Ew = this.slots.some((ww => null !== ww));
        if (Ew !== this.anyPadConnected) {
          this.anyPadConnected = Ew;
          for (const ww of this.connectedListeners) ww()
        }
        const Zw = null !== (Uw = null === (Dw = pw) || void 0 === Dw ? void 0 : Dw.slot.held) && void 0 !== Uw ? Uw : [],
          gw = ow ? void 0 : Lw.find((ww => {
            let {
              rose: Pw
            } = ww;
            return Pw.some(((ww, Pw) => ww && !Zw[Pw]))
          }));
        if (gw ? (pw = gw.polled, this.setActive(gw.polled.pad)) : this.activeInfo && !pw && this.setActive(null), !pw || !this.activeInfo) return;
        const Ww = ((ww, Pw) => {
          let {
            pad: Uw,
            slot: Dw,
            values: uw
          } = ww;
          const jw = (0, Fw.C)(Pw);
          return jw.values = uw, Dw.leftSettled && (jw.leftStick = Dw.leftRest.apply(hw(Uw, 0))), Dw.rightSettled && (jw.rightStick = Dw.rightRest.apply(hw(Uw, 2))), jw
        })(pw, ww);
        for (const Fw of this.frameListeners) Fw(Ww, Pw, this.activeInfo)
      }
      readPad(ww) {
        const Pw = this.readSnapshot(ww);
        return Pw && (0, Lw.h)(Pw) ? (0, Kw.d)(Pw) : Pw
      }
      readSnapshot(ww) {
        if (this.nativeReader) try {
          return this.nativeReader(ww)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, jw.e)(ww)
      }
      isUsable(ww) {
        if ((0, pw.k)(ww.id)) return !1;
        const Pw = !this.requireTrustedPads || this.trustedIndices.has(ww.index);
        return (0, pw.c)(ww, this.androidChromium) ? Pw : (this.warnedNonStandardIds.has(ww.id) || (this.warnedNonStandardIds.add(ww.id), console.warn(`Controller "${ww.id}" has no standard button mapping, so it is ignored.`)), Pw && (0, ow.b)(ww), !1)
      }
      setActive(ww) {
        this.activeInfo = ww ? {
          index: ww.index,
          id: ww.id,
          family: (0, Dw.e)(ww.id, ww.vendorName)
        } : null;
        for (const Pw of this.connectionListeners) Pw(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ww) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ww)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.yt))
      }
    }(jw.d, !0);
    Ew.listenForConnections()
  },
  12011: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw
    });
    const Fw = {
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
  12123: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => pw
    });
    var Fw = Uw(25),
      Dw = Uw(12111);
    let uw = !1;
    const jw = () => uw,
      pw = ww => {
        ww !== uw && (uw = ww, Fw.l.Kt(Dw.o, uw))
      }
  },
  12115: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      e: () => ow
    });
    var Fw = Uw(25),
      Dw = Uw(12111);
    let uw = null,
      jw = 0;
    const pw = () => uw,
      ow = ww => {
        null === ww && null === uw || (uw = null === ww ? null : {
          id: ++jw,
          holdMs: ww
        }, Fw.l.Kt(Dw.r, uw))
      }
  },
  12127: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      h: () => pw
    });
    var Fw = Uw(25),
      Dw = Uw(12111);
    let uw = !1;
    const jw = () => uw,
      pw = ww => {
        ww !== uw && (uw = ww, Fw.l.Kt(Dw.s, uw))
      }
  },
  12225: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      e: () => pw
    });
    var Fw = Uw(25),
      Dw = Uw(12111);
    let uw = !1;
    const jw = () => uw,
      pw = ww => {
        ww !== uw && (uw = ww, Fw.l.Kt(Dw.t, uw))
      }
  },
  12051: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    class Fw {
      constructor() {
        this.downAtMs = null
      }
      update(ww, Pw, Uw, Fw) {
        if (ww) return this.downAtMs = Uw, null;
        if (null === this.downAtMs) return null;
        const Dw = Uw - this.downAtMs >= Fw;
        return Pw ? Dw ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Dw ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  11591: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      g: () => ew,
      h: () => pw,
      k: () => nw,
      o: () => Ww
    });
    var Fw = Uw(36),
      Dw = Uw(11561),
      uw = Uw(11520);
    const jw = (() => {
        try {
          return Uw(11599)
        } catch {
          return null
        }
      })(),
      pw = [...uw.jb, "LeftStick", "RightStick"],
      ow = new Map,
      Lw = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Kw = (new Set(Object.values(Lw)), {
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
      tw = (ww, Pw) => {
        var Uw, Fw;
        return null !== (Uw = null === (Fw = Kw[Lw[ww]]) || void 0 === Fw ? void 0 : Fw[Pw]) && void 0 !== Uw ? Uw : 1
      },
      ew = (ww, Pw) => {
        const Uw = `./${Lw[ww]}/${Pw}.svg`;
        let Fw = ow.get(Uw);
        return void 0 === Fw && (Fw = jw ? jw(Uw) : "", ow.set(Uw, Fw)), Fw
      },
      Qw = new Set,
      hw = [],
      Ew = ww => {
        if (!Qw.has(ww)) {
          Qw.add(ww);
          for (const Pw of pw) {
            const Uw = ew(ww, Pw);
            if (Uw) {
              const ww = new Image;
              ww.crossOrigin = "anonymous", ww.src = Uw, hw.push(ww)
            }
          }
        }
      },
      Zw = "controllerGlyphFamily";
    let gw = null;
    const Ww = ww => {
        ww !== gw && (gw = ww, Fw.h.setItem(Zw, ww), Ew(ww))
      },
      nw = () => {
        const ww = Fw.h.getItem(Zw);
        (0, Dw.i)(ww) && ww !== gw && (gw = ww, Ew(ww))
      }
  },
  12252: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Gw,
      h: () => vw
    });
    var Fw = Uw(76),
      Dw = Uw(25),
      uw = Uw(1938),
      jw = Uw(11546),
      pw = Uw(11512),
      ow = Uw(11577),
      Lw = Uw(11555);
    const Kw = {
        x: 0,
        y: 0,
        z: 0
      },
      tw = Math.PI / 180,
      ew = ww => Math.hypot(ww.x, ww.y, ww.z),
      Qw = (ww, Pw) => ({
        x: ww.x * Pw,
        y: ww.y * Pw,
        z: ww.z * Pw
      }),
      hw = (ww, Pw) => ({
        x: ww.x + Pw.x,
        y: ww.y + Pw.y,
        z: ww.z + Pw.z
      }),
      Ew = (ww, Pw) => ({
        x: ww.x - Pw.x,
        y: ww.y - Pw.y,
        z: ww.z - Pw.z
      }),
      Zw = ww => {
        const Pw = ew(ww);
        return 0 === Pw ? Kw : Qw(ww, 1 / Pw)
      },
      gw = ww => ({
        min: {
          ...ww
        },
        max: {
          ...ww
        }
      }),
      Ww = (ww, Pw) => ({
        min: {
          x: Math.min(ww.min.x, Pw.x),
          y: Math.min(ww.min.y, Pw.y),
          z: Math.min(ww.min.z, Pw.z)
        },
        max: {
          x: Math.max(ww.max.x, Pw.x),
          y: Math.max(ww.max.y, Pw.y),
          z: Math.max(ww.max.z, Pw.z)
        }
      }),
      nw = (ww, Pw) => ww.max.x - ww.min.x <= Pw && ww.max.y - ww.min.y <= Pw && ww.max.z - ww.min.z <= Pw;
    class sw {
      constructor() {
        this.bias = Kw, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Kw, this.windowSec = 0
      }
      update(ww) {
        const Pw = this.gyroRange ? Ww(this.gyroRange, ww.gyro) : gw(ww.gyro),
          Uw = ww.accel ? this.accelRange ? Ww(this.accelRange, ww.accel) : gw(ww.accel) : null;
        if (!nw(Pw, 1) || Uw && !nw(Uw, .01)) return void this.restartWindow(ww);
        if (this.gyroRange = Pw, this.accelRange = Uw, this.sum = hw(this.sum, Qw(ww.gyro, ww.dtSec)), this.windowSec += ww.dtSec, this.windowSec < 1) return;
        const Fw = Qw(this.sum, 1 / this.windowSec);
        if (ew(Fw) > 5) return;
        const Dw = Ew(Fw, this.bias);
        let uw = 0;
        !this.calibrated || this.windowSec >= 3 ? uw = 1 : ew(Dw) <= 1 && (uw = Math.min(1, ww.dtSec / 1)), this.bias = hw(this.bias, Qw(Dw, uw)), this.calibrated = this.calibrated || uw > 0
      }
      correct(ww) {
        return Ew(ww, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Kw, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Kw, this.windowSec = 0
      }
      restartWindow(ww) {
        this.gyroRange = gw(ww.gyro), this.accelRange = ww.accel ? gw(ww.accel) : null, this.sum = Kw, this.windowSec = 0
      }
    }
    class aw {
      constructor() {
        this.down = null
      }
      update(ww, Pw, Uw) {
        const Fw = Zw(Qw(Pw, -1));
        if (!this.down) return this.down = Fw, Fw;
        const Dw = Qw(ww, tw * Uw),
          uw = this.down,
          jw = {
            x: uw.x - (Dw.y * uw.z - Dw.z * uw.y),
            y: uw.y - (Dw.z * uw.x - Dw.x * uw.z),
            z: uw.z - (Dw.x * uw.y - Dw.y * uw.x)
          },
          pw = 0 === ew(Fw) ? 0 : Math.min(1, Uw / .25);
        var ow, Lw;
        return this.down = Zw((Lw = pw, hw(ow = jw, Qw(Ew(Fw, ow), Lw)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Aw {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ww, Pw, Uw) {
        const Fw = Math.hypot(ww, Pw),
          Dw = Math.max(0, Math.min(1, (Fw - 2) / 2)),
          uw = {
            yaw: ww * (1 - Dw),
            pitch: Pw * (1 - Dw),
            dtSec: Uw
          };
        for (this.entries.push(uw), this.windowSec += Uw; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let jw = 0,
          pw = 0;
        for (const Lw of this.entries) jw += Lw.yaw * Lw.dtSec, pw += Lw.pitch * Lw.dtSec;
        const ow = this.windowSec > 0 ? {
          yaw: jw / this.windowSec,
          pitch: pw / this.windowSec
        } : {
          yaw: uw.yaw,
          pitch: uw.pitch
        };
        return {
          yaw: ww * Dw + ow.yaw,
          pitch: Pw * Dw + ow.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class lw {
      constructor() {
        this.calibrator = new sw, this.gravity = new aw, this.smoother = new Aw
      }
      process(ww, Pw, Uw) {
        const Fw = Math.max(0, Math.min(.05, Pw));
        this.calibrator.update({
          ...ww,
          dtSec: Fw
        });
        const Dw = this.calibrator.correct(ww.gyro);
        let uw = Dw.y;
        "player" === Uw && ww.accel && (uw = ((ww, Pw) => {
          const Uw = ww.y * Pw.y + ww.z * Pw.z;
          return -Math.sign(Uw) * Math.min(1.41 * Math.abs(Uw), Math.hypot(ww.y, ww.z))
        })(Dw, this.gravity.update(Dw, ww.accel, Fw)));
        const jw = this.smoother.apply(uw, Dw.x, Fw),
          pw = ((ww, Pw) => {
            const Uw = Math.hypot(ww, Pw);
            if (Uw >= 1) return {
              yaw: ww,
              pitch: Pw
            };
            const Fw = Uw / 1;
            return {
              yaw: ww * Fw,
              pitch: Pw * Fw
            }
          })(jw.yaw, jw.pitch);
        return {
          yawDeg: pw.yaw * Fw,
          pitchDeg: pw.pitch * Fw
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
    const dw = (ww, Pw) => {
      var Uw, Fw, Dw;
      const uw = Pw * tw,
        jw = null !== (Uw = ww.beta) && void 0 !== Uw ? Uw : 0,
        pw = null !== (Fw = ww.gamma) && void 0 !== Fw ? Fw : 0;
      return {
        x: jw * Math.cos(uw) - pw * Math.sin(uw),
        y: jw * Math.sin(uw) + pw * Math.cos(uw),
        z: null !== (Dw = ww.alpha) && void 0 !== Dw ? Dw : 0
      }
    };
    var Hw = Uw(12256);
    class qw {
      constructor(ww, Pw, Uw) {
        this.hid = ww, this.sink = Pw, this.onControllersChanged = Uw, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ww => {
          this.openController(ww.device).catch((ww => {
            console.warn("Could not open motion controller", ww)
          }))
        }, this.onDisconnect = ww => {
          this.opening.has(ww.device) && this.disconnectedWhileOpening.add(ww.device);
          const Pw = this.controllers.get(ww.device);
          Pw && (this.forget(Pw), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ww = await this.hid.getDevices();
        for (const Pw of ww) await this.openController(Pw).catch((ww => {
          console.warn("Could not open motion controller", ww)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const ww of [...this.controllers.values()]) this.forget(ww);
        this.onControllersChanged()
      }
      async request() {
        const ww = await this.hid.requestDevice({
          filters: Hw.j
        });
        let Pw = 0;
        for (const Uw of ww) await this.openController(Uw).catch((ww => {
          console.warn("Could not open motion controller", ww), Pw++
        }));
        return Pw
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ww => null !== (0, Hw.f)(ww.vendorId, ww.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ww => ww.kind))
      }
      forget(ww) {
        ww.device.removeEventListener("inputreport", ww.onReport), this.controllers.get(ww.device) === ww && this.controllers.delete(ww.device)
      }
      async openController(ww) {
        const Pw = (0, Hw.f)(ww.vendorId, ww.productId);
        if (!Pw || !this.running || this.controllers.has(ww) || this.opening.has(ww)) return;
        this.opening.add(ww);
        let Uw = !1;
        try {
          ww.opened || await ww.open()
        } finally {
          this.opening.delete(ww), Uw = this.disconnectedWhileOpening.delete(ww)
        }
        if (Uw) return void ww.close().catch((ww => {
          console.debug("Could not close an unplugged motion controller", ww)
        }));
        if (!this.running) return;
        const Fw = {
          device: ww,
          kind: Pw,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ww => {
            this.onReport(Fw, ww)
          }
        };
        this.controllers.set(ww, Fw), ww.addEventListener("inputreport", Fw.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Fw)
        } catch (Dw) {
          console.warn(`Could not turn on motion for ${Pw}`, Dw), this.controllers.get(ww) === Fw && (this.forget(Fw), this.onControllersChanged())
        }
      }
      async enableMotion(ww) {
        let {
          device: Pw,
          kind: Uw
        } = ww;
        if ((0, Hw.h)(Uw))
          for (const Fw of Hw.t[Uw]) await Pw.receiveFeatureReport(Fw).catch((ww => {
            console.debug(`Motion controller feature report ${Fw} unavailable`, ww)
          }));
        else
          for (let Fw = 0; Fw < 2; Fw++)
            for (const {
                subcommand: ww,
                args: Uw
              }
              of Hw.v) await Pw.sendReport(Hw.z, (0, Hw.d)(this.switchPacketCounter++, ww, Uw)), await new Promise((ww => {
              setTimeout(ww, 60)
            }))
      }
      onReport(ww, Pw) {
        const Uw = (0, Hw.p)(ww.kind, Pw.reportId, Pw.data, ww.device.productId);
        if (!Uw) return;
        const Fw = null === ww.lastEventMs ? 0 : (Pw.timeStamp - ww.lastEventMs) / 1e3;
        ww.lastEventMs = Pw.timeStamp;
        let Dw = Uw.dtSec;
        if (null !== Dw && Fw > 0 && (Dw = Math.max(.001, Math.min(.017, Fw / Uw.readings.length))), null === Dw && null !== Uw.sensorClock && (0, Hw.h)(ww.kind)) {
          const Pw = (0, Hw.r)(ww.kind, ww.lastClock, Uw.sensorClock);
          ww.lastClock = Uw.sensorClock, Dw = 0 === Pw ? null : Pw
        }
        if (ww.lastReadingMs = Pw.timeStamp, this.isPreferred(ww, Pw.timeStamp))
          for (const jw of Uw.readings) {
            var uw;
            this.sink(jw, null !== (uw = Dw) && void 0 !== uw ? uw : Fw, `hid${ww.openedOrder}`)
          }
      }
      isPreferred(ww, Pw) {
        const Uw = ww => 1e6 * Hw.n[ww.kind] + ww.openedOrder;
        for (const Fw of this.controllers.values())
          if (Fw !== ww && Pw - Fw.lastReadingMs < 500 && Uw(Fw) < Uw(ww)) return !1;
        return !0
      }
    }
    var Mw = Uw(127);
    const mw = () => DeviceMotionEvent,
      fw = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Mw.isMobile)(),
      Bw = () => {
        var ww;
        const Pw = null === (ww = window.screen.orientation) || void 0 === ww ? void 0 : ww.angle;
        return "number" === typeof Pw ? Pw : "number" === typeof window.orientation ? window.orientation : 0
      };
    class zw {
      constructor(ww, Pw) {
        this.sink = ww, this.onStateChanged = Pw, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ww => {
            console.warn("Could not enable the motion sensor", ww)
          }))
        }, this.onMotion = ww => {
          const Pw = ww.rotationRate;
          if (!Pw || null === Pw.alpha && null === Pw.beta && null === Pw.gamma) return;
          const Uw = null === this.lastEventMs ? 0 : (ww.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ww.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: dw(Pw, Bw()),
            accel: null
          }, Uw, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof mw().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ww = mw().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ww) return void this.listen();
        let Pw;
        this.disarmGestureRequest();
        try {
          Pw = await ww.call(DeviceMotionEvent)
        } catch (Uw) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Uw
        }
        this.wanted && ("granted" === Pw ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(ww) {
        this.state !== ww && (this.state = ww, this.onStateChanged())
      }
    }
    const Yw = "controllerGyroStatusChanged",
      Sw = {
        rG: 0,
        IG: 0
      },
      iw = ww => {
        var Pw, Uw;
        return "undefined" === typeof document || (null === (Pw = null === (Uw = document.featurePolicy) || void 0 === Uw ? void 0 : Uw.allowsFeature(ww)) || void 0 === Pw || Pw)
      };
    class kw {
      constructor() {
        this.processor = new lw, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ww => {
          const Pw = ww.gyroAiming && pw.g.hasConnectedPad();
          var Uw, Fw;
          Pw !== this.phoneRunning && (this.phoneRunning = Pw, Pw ? null === (Uw = this.phone) || void 0 === Uw || Uw.start() : null === (Fw = this.phone) || void 0 === Fw || Fw.stop());
          if (ww.gyroAiming !== this.running) {
            var Dw, uw;
            if (this.running = ww.gyroAiming, this.running) null === (Dw = this.hid) || void 0 === Dw || Dw.start().catch((ww => {
              console.warn("Could not open motion controllers", ww)
            }));
            else null === (uw = this.hid) || void 0 === uw || uw.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Dw.l.Kt(Yw, this.getStatus())
        };
        const ww = (() => {
            var ww;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ww = navigator.hid) && void 0 !== ww ? ww : null
          })(),
          Pw = iw("hid");
        this.hidBlocked = null !== ww && !Pw, this.hid = ww && Pw ? new qw(ww, ((ww, Pw, Uw) => {
          this.lastHidReadingMs = performance.now(), this.feed(ww, Pw, "player", Uw)
        }), this.publishStatus) : null;
        const Uw = iw("accelerometer") && iw("gyroscope");
        this.phoneBlocked = fw() && !Uw, this.phone = fw() && Uw ? new zw(((ww, Pw, Uw) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ww, Pw, "local", Uw)
        }), this.publishStatus) : null, Dw.l.subscribe(Lw.h, this.syncWithSettings), pw.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Lw.k)()), this.publishStatus()
        })), this.syncWithSettings((0, Lw.k)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ww, Pw, Uw, Fw;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ww = null === (Pw = this.hid) || void 0 === Pw ? void 0 : Pw.getConnectedKinds()) && void 0 !== ww ? ww : [],
          phoneMotion: null !== (Uw = null === (Fw = this.phone) || void 0 === Fw ? void 0 : Fw.getState()) && void 0 !== Uw ? Uw : "off",
          padConnected: pw.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var ww;
        await (null === (ww = this.phone) || void 0 === ww ? void 0 : ww.requestPermission())
      }
      drainLookDelta() {
        const ww = performance.now();
        ww - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = ww;
        const Pw = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Uw = (0, Lw.k)();
        return Uw.gyroAiming && (ww => {
          let {
            activation: Pw,
            isHeld: Uw,
            useButton: Fw,
            gyroButton: Dw
          } = ww;
          return "always" === Pw || Uw("aiming" === Pw ? Fw : Dw)
        })({
          activation: Uw.gyroActivation,
          isHeld: ww => ow.c.isButtonHeld(ww),
          useButton: (0, jw.e)("use"),
          gyroButton: Uw.gyroButton
        }) ? ((ww, Pw) => ({
          rG: -ww.yawDeg * Pw * tw,
          IG: -ww.pitchDeg * Pw * tw
        }))(Pw, Uw.gyroSensitivity) : Sw
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ww, Pw) {
        this.feed(ww, Pw, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ww, Pw, Uw, Fw) {
        this.source !== Fw && (this.processor.reset(), this.source = Fw);
        const Dw = this.processor.process(ww, Pw, Uw);
        this.pendingYawDeg += Dw.yawDeg, this.pendingPitchDeg += Dw.pitchDeg
      }
    }
    let xw = null;
    const Gw = () => (xw || (xw = new kw), xw),
      vw = () => {
        const [ww, Pw] = (0, Fw.useState)((() => Gw().getStatus()));
        return (0, uw.i)(Yw, Pw), (0, Fw.useEffect)((() => {
          Pw(Gw().getStatus())
        }), []), ww
      }
  },
  12256: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => aw,
      f: () => ow,
      h: () => Fw,
      j: () => pw,
      k: () => Lw,
      n: () => Kw,
      p: () => Ww,
      r: () => Zw,
      t: () => lw,
      v: () => Aw,
      z: () => nw
    });
    const Fw = ww => "dualShock4" === ww || "dualSense" === ww,
      Dw = 1356,
      uw = 1406,
      jw = [{
        vendorId: Dw,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Dw,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Dw,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Dw,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Dw,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: uw,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: uw,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: uw,
        productId: 8199,
        kind: "joyConRight"
      }],
      pw = jw.map((ww => {
        let {
          vendorId: Pw,
          productId: Uw
        } = ww;
        return {
          vendorId: Pw,
          productId: Uw
        }
      })),
      ow = (ww, Pw) => {
        var Uw, Fw;
        return null !== (Uw = null === (Fw = jw.find((Uw => Uw.vendorId === ww && Uw.productId === Pw))) || void 0 === Fw ? void 0 : Fw.kind) && void 0 !== Uw ? Uw : null
      },
      Lw = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Kw = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      tw = 2e3 / 32767,
      ew = 1 / 8192,
      Qw = 936 / 13371,
      hw = (ww, Pw, Uw) => ({
        x: ww.getInt16(Pw, !0) * Uw,
        y: ww.getInt16(Pw + 2, !0) * Uw,
        z: ww.getInt16(Pw + 4, !0) * Uw
      }),
      Ew = ww => 0 === ww.x && 0 === ww.y && 0 === ww.z,
      Zw = (ww, Pw, Uw) => null === Pw ? null : "dualShock4" === ww ? 16 * (Uw - Pw & 65535) / 3 / 1e6 : (Uw - Pw >>> 0) / 3 / 1e6,
      gw = (ww, Pw) => "joyConRight" === Pw ? {
        x: ww.y,
        y: -ww.z,
        z: -ww.x
      } : {
        x: -ww.y,
        y: ww.z,
        z: -ww.x
      },
      Ww = (ww, Pw, Uw, Dw) => Fw(ww) ? ((ww, Pw, Uw, Fw) => {
        const Dw = ((ww, Pw, Uw) => "dualShock4" === ww ? 1 === Pw && Uw >= 63 ? 0 : 17 === Pw && Uw >= 65 ? 2 : null : 1 === Pw && Uw >= 62 ? 0 : 49 === Pw && Uw >= 63 ? 1 : null)(ww, Pw, Uw.byteLength);
        if (null === Dw) return null;
        if (2976 === Fw && 1 === Pw && 0 !== (4 & Uw.getUint8(30))) return null;
        const uw = Dw + ("dualShock4" === ww ? 12 : 15),
          jw = hw(Uw, uw, tw),
          pw = hw(Uw, uw + 6, ew);
        return Ew(jw) && Ew(pw) ? null : {
          readings: [{
            gyro: jw,
            accel: pw
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ww ? Uw.getUint16(Dw + 9, !0) : Uw.getUint32(Dw + 27, !0)
        }
      })(ww, Pw, Uw, Dw) : ((ww, Pw, Uw) => {
        if (48 !== Pw && 49 !== Pw || Uw.byteLength < 48) return null;
        const Fw = [];
        for (let Dw = 0; Dw < 3; Dw++) {
          const Pw = hw(Uw, 12 + 12 * Dw, 244e-6),
            uw = hw(Uw, 18 + 12 * Dw, Qw);
          if (Ew(uw) && Ew(Pw)) return null;
          Fw.push({
            gyro: gw(uw, ww),
            accel: gw(Pw, ww)
          })
        }
        return {
          readings: Fw,
          dtSec: .005,
          sensorClock: null
        }
      })(ww, Pw, Uw),
      nw = 1,
      sw = [0, 1, 64, 64, 0, 1, 64, 64],
      aw = (ww, Pw, Uw) => new Uint8Array([15 & ww, ...sw, Pw, ...Uw]),
      Aw = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      lw = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  11579: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => kw,
      f: () => Ow,
      g: () => Aw,
      k: () => Qw.j,
      n: () => vw,
      q: () => Gw,
      t: () => lw,
      w: () => Cw,
      y: () => Qw.r,
      A: () => Qw.u,
      E: () => Tw,
      G: () => Qw.A,
      J: () => zw
    });
    var Fw = Uw(76),
      Dw = Uw(18),
      uw = Uw(25),
      jw = Uw(1938),
      pw = Uw(1632),
      ow = Uw(11555),
      Lw = Uw(11586),
      Kw = Uw(11522),
      tw = Uw(11512),
      ew = Uw(11591),
      Qw = Uw(1869),
      hw = Uw(11520),
      Ew = Uw(12e3),
      Zw = Uw(6795),
      gw = Uw(833);
    class Ww {
      constructor(ww) {
        this.deps = ww, this.pads = new Map
      }
      observe(ww, Pw, Uw) {
        if (!this.deps.touchOnly) return;
        const Fw = this.pads.get(Pw.id);
        "proven" !== Fw && Uw ? (this.pads.set(Pw.id, "proven"), void 0 !== Fw && this.deps.onReleased(Pw, ww, ww.timestampMs - Fw)) : void 0 === Fw && (this.pads.set(Pw.id, ww.timestampMs), this.deps.onHeld(Pw, ww)), this.deps.setMayHide("proven" === this.pads.get(Pw.id))
      }
    }
    const nw = ww => ww.values.flatMap(((ww, Pw) => ww >= hw._ ? [String(Pw)] : [])).join(",") || "none",
      sw = (ww, Pw, Fw, Dw, uw) => {
        const jw = (0, Qw.g)(),
          pw = document.visibilityState,
          ow = document.hasFocus(),
          Lw = "held" === ww ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Uw(5843))), Promise.resolve().then((() => Uw(1647))), Promise.resolve().then((() => Uw(868)))]).then((Uw => {
          let [{
            logControllerHudHoldToGtag: Kw
          }, {
            logClientLineFromEveryPage: tw
          }, {
            siteUsed: ew
          }] = Uw;
          Kw(ww, Pw.family, null === uw ? void 0 : Math.round(uw / 1e3)), tw(Lw, aw(Pw, Fw, Dw, uw, jw, pw, ow, ew))
        }), (() => {}))
      },
      aw = (ww, Pw, Uw, Fw, Dw, uw, jw, pw) => {
        var ow;
        const Lw = {
          pad_id: ww.id.slice(0, 120),
          pad_family: ww.family,
          pad_mapping: null !== (ow = null === Uw || void 0 === Uw ? void 0 : Uw.mapping) && void 0 !== ow ? ow : "unread",
          pad_axes: Uw ? String(Uw.axes.length) : "unread",
          pad_buttons: Uw ? String(Uw.buttons.length) : "unread",
          pressed: nw(Pw),
          ms_since_touch: null === Dw ? "none" : String(Math.round(Pw.timestampMs - Dw)),
          visibility: uw,
          focused: String(jw),
          site: pw
        };
        return null !== Fw && (Lw.held_ms = String(Math.round(Fw))), Lw
      };
    const Aw = ww => !ww.repeat && !(0, Ew.d)(ww.key),
      lw = "PadHidesCursor";
    let dw = !1;
    const Hw = ww => {
        ww !== dw && (dw = ww, document.documentElement.classList.toggle(lw, ww))
      },
      qw = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ww) {
          let Pw = !1,
            Uw = !1;
          ww.values.forEach(((ww, Fw) => {
            const Dw = ww >= (this.buttonsDown[Fw] ? hw.cb : hw._);
            Dw && !this.buttonsDown[Fw] && (Pw = !0, Uw = !0), this.buttonsDown[Fw] = Dw
          }));
          return [ww.leftStick, ww.rightStick].forEach(((ww, Fw) => {
            const Dw = this.stickAnchors[Fw];
            Math.hypot(ww.x, ww.y) < (Dw ? hw.cb : .3) ? this.stickAnchors[Fw] = null : (!Dw || Math.hypot(ww.x - Dw.x, ww.y - Dw.y) >= .3) && (this.stickAnchors[Fw] = {
              x: ww.x,
              y: ww.y
            }, Pw = !0, Uw ||= !Dw)
          })), Pw && (this.lastActivityMs = ww.timestampMs), this.onlyMovedOn = Pw && !Uw, Pw
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(ww) {
          return !(ww - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((ww => ww)) || this.stickAnchors.some((ww => null !== ww)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((ww => null !== ww))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      Mw = (mw = () => tw.g.getActiveGamepad(), new Ww({
        touchOnly: "touchOnly" === (0, gw.d)(),
        setMayHide: Qw.t,
        onHeld: (ww, Pw) => {
          sw("held", ww, Pw, mw(), null)
        },
        onReleased: (ww, Pw, Uw) => {
          sw("released", ww, Pw, mw(), Uw)
        }
      }));
    var mw;
    let fw = null,
      Bw = !1;
    const zw = () => Bw;
    let Yw = null,
      Sw = !1,
      iw = null;
    const kw = () => iw;
    let xw = !1;
    const Gw = (ww, Pw) => {
        if (!qw.observe(ww)) return !1;
        if (Mw.observe(ww, Pw, qw.isStickOffRest()), xw && qw.wasOnlyMoveOn() && !(0, Qw.j)()) return !1;
        xw = !1, Bw = !1;
        const Uw = !(0, Qw.j)();
        return Uw && (fw = ww, iw = !dw && Sw && Yw ? {
          ...Yw
        } : null), Sw = !1, (0, Qw.r)("gamepad"), Hw(!0), (0, ew.o)((0, ow.o)()), Uw
      },
      vw = ww => !(0, Qw.j)() || ww === fw,
      Cw = () => {
        qw.reset()
      },
      yw = () => {
        const ww = Dw.d.get("activeInputDevice"),
          Pw = "gamepad" === ww ? tw.g.getActivePad() : null;
        return {
          device: ww,
          inGame: (0, pw.A)(),
          padMovesMouse: null !== Pw && (0, Kw.f)(Pw.id)
        }
      },
      Rw = ww => {
        document.pointerLockElement ? Yw = null : (Yw ??= {
          x: 0,
          y: 0
        }, Yw.x = ww.clientX, Yw.y = ww.clientY)
      },
      Ow = () => {
        const ww = new Zw.e,
          Pw = Pw => {
            ww.reset(), xw = !1, (0, Qw.r)(Pw)
          },
          Uw = ww => {
            if (ww.isTrusted) {
              if (ww instanceof KeyboardEvent) {
                if ((0, Qw.n)(ww), !Aw(ww)) return;
                Bw = !0
              }
              if (ww instanceof PointerEvent && "touch" === ww.pointerType) return Yw = null, void Pw("touch");
              ww instanceof PointerEvent && (Rw(ww), Sw = !0), ("pointerdown" !== ww.type || (ww => {
                let {
                  device: Pw,
                  inGame: Uw,
                  padMovesMouse: Fw
                } = ww;
                return !("gamepad" === Pw && Fw && Uw)
              })(yw())) && Pw("keyboardMouse")
            }
          },
          Fw = ww => {
            ww.isTrusted && (Yw = null, Pw("touch"))
          },
          jw = ww => {
            ww.isTrusted && "touch" !== ww.pointerType && !ww.relatedTarget && (Yw = null)
          },
          pw = Uw => {
            if (!Uw.isTrusted || "touch" === Uw.pointerType) return;
            Rw(Uw);
            const Fw = Uw.movementX || 0,
              uw = Uw.movementY || 0;
            if (0 === Fw && 0 === uw) return;
            if (Sw = !0, Hw(!1), "keyboardMouse" === Dw.d.get("activeInputDevice")) return;
            const jw = qw.isHolding(Uw.timeStamp),
              pw = yw(),
              ow = (ww => {
                let {
                  device: Pw,
                  inGame: Uw,
                  padMovesMouse: Fw,
                  padHolding: Dw
                } = ww;
                return ("gamepad" !== Pw || !Fw) && "keyboardMouse" !== Pw && (Uw || !Dw)
              })({
                ...pw,
                inGame: pw.inGame && (0, Lw.d)(),
                padHolding: jw
              });
            ow && ww.add(Fw, uw, Uw.timeStamp) && (Pw("keyboardMouse"), xw = qw.isStickOffRest())
          },
          ow = ww => {
            Hw("gamepad" === ww)
          },
          Kw = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Uw, Kw), window.addEventListener("pointerdown", Uw, Kw), window.addEventListener("wheel", Uw, Kw), window.addEventListener("touchstart", Fw, Kw), window.addEventListener("pointermove", pw, Kw), window.addEventListener("pointerout", jw, Kw);
        const tw = uw.l.subscribe("appManagerUpdated|activeInputDevice", ow);
        return ow(Dw.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Uw, Kw), window.removeEventListener("pointerdown", Uw, Kw), window.removeEventListener("wheel", Uw, Kw), window.removeEventListener("touchstart", Fw, Kw), window.removeEventListener("pointermove", pw, Kw), window.removeEventListener("pointerout", jw, Kw), Yw = null, uw.l.unsubscribe(tw), Hw(!1)
        }
      },
      Tw = () => {
        const [ww, Pw] = (0, Fw.useState)(ow.o);
        return (0, jw.i)(ow.d, (() => {
          Pw((0, ow.o)())
        })), (0, jw.i)(tw.c, (() => {
          Pw((0, ow.o)())
        })), ww
      }
  },
  11561: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      i: () => Dw
    });
    const Fw = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Dw = ww => Fw.includes(ww)
  },
  11586: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Lw,
      d: () => Kw,
      e: () => ow,
      h: () => pw
    });
    var Fw = Uw(18),
      Dw = Uw(2162),
      uw = Uw(2368);
    const jw = new Map,
      pw = (ww, Pw) => (jw.has(ww) && console.warn(`Gameplay blocker "${ww}" registered twice; the newer one replaces it.`), jw.set(ww, Pw), () => {
        jw.get(ww) === Pw && jw.delete(ww)
      }),
      ow = () => (0, uw.e)(document.activeElement),
      Lw = function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Pw, Uw] of jw)
          if (!ww.includes(Pw) && Uw()) return Pw;
        return null
      },
      Kw = function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Fw.d.get("gameState") && (!(0, Dw.q)() && (!ow() && null === Lw(ww)))
      }
  },
  12235: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    var Fw = Uw(18),
      Dw = Uw(3018),
      uw = Uw(1813),
      jw = Uw(1869),
      pw = Uw(6648);
    const ow = async () => {
      if ((0, jw.j)()) {
        if (!0 !== await uw.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            destructive: !0
          }).getResult() || "inGame" !== Fw.d.get("gameState")) return
      }
      const ww = await (0, pw.d)();
      "stay" !== ww && "inGame" === Fw.d.get("gameState") && ("save" === ww && (0, pw.h)(), (0, Dw.g)())
    }
  },
  11520: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => uw,
      G: () => tw,
      K: () => nw,
      O: () => fw,
      R: () => sw,
      U: () => gw,
      Y: () => Zw,
      Z: () => Lw,
      _: () => ew,
      cb: () => Qw,
      e: () => zw,
      fb: () => Dw,
      i: () => mw,
      j: () => Kw,
      jb: () => Fw,
      kb: () => Aw,
      l: () => ow,
      lb: () => Mw,
      ob: () => Bw,
      p: () => pw,
      r: () => dw,
      rb: () => aw,
      v: () => Ww,
      y: () => lw
    });
    const Fw = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Dw = Fw.length,
      uw = function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Dw).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: ww
        }
      },
      jw = Object.fromEntries(Fw.map(((ww, Pw) => [ww, Pw]))),
      pw = ww => jw[ww],
      ow = function(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Fw = Math.hypot(ww.x, ww.y);
        if (Fw <= Pw) return {
          x: 0,
          y: 0
        };
        const Dw = Math.min(1, (Fw - Pw) / Math.max(1e-4, Uw - Pw));
        return {
          x: ww.x / Fw * Dw,
          y: ww.y / Fw * Dw
        }
      },
      Lw = ["exponential", "linear", "boost"],
      Kw = (ww, Pw) => {
        const Uw = Math.hypot(ww.x, ww.y);
        if (0 === Uw) return {
          x: 0,
          y: 0
        };
        const Fw = ((ww, Pw) => {
          const Uw = Math.max(0, Math.min(1, ww));
          return "linear" === Pw ? Uw : Uw * Uw
        })(Uw, Pw);
        return {
          x: ww.x / Uw * Fw,
          y: ww.y / Uw * Fw
        }
      },
      tw = .5,
      ew = .3,
      Qw = .2,
      hw = pw("LT"),
      Ew = pw("RT"),
      Zw = ww => ww === hw || ww === Ew,
      gw = (ww, Pw) => {
        const Uw = pw(Pw);
        return Zw(Uw) ? ww[Uw] > .35 : ww[Uw] >= tw
      },
      Ww = (ww, Pw) => ww.map(((ww, Uw) => Zw(Uw) ? Pw[Uw] ? ww > .35 : ww >= .55 : ww >= tw)),
      nw = ["Up", "Down", "Left", "Right"],
      sw = ww => nw.includes(ww),
      aw = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ww.x, ww.y) < Pw ? null : Math.abs(ww.x) > Math.abs(ww.y) ? ww.x > 0 ? "Right" : "Left" : ww.y > 0 ? "Down" : "Up"
      },
      Aw = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      lw = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      dw = ["default", "slow", "off"],
      Hw = 800,
      qw = 250,
      Mw = (ww, Pw) => "off" === Pw ? null : "slow" === Pw ? {
        initialDelayMs: Math.max(ww.initialDelayMs, Hw),
        intervalMs: Math.max(ww.intervalMs, qw)
      } : ww;
    class mw {
      constructor(ww) {
        this.readTiming = ww, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ww, Pw) {
        return ww ? this.held ? !!(this.timing && Pw >= this.nextFireMs) && (this.nextFireMs = Pw + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Pw + (null !== (Uw = null === (Fw = this.timing) || void 0 === Fw ? void 0 : Fw.initialDelayMs) && void 0 !== Uw ? Uw : 0), !0) : (this.held = !1, !1);
        var Uw, Fw
      }
      reset() {
        this.held = !1
      }
    }
    const fw = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Bw = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class zw {
      constructor(ww) {
        this.timer = ww, this.direction = null
      }
      update(ww, Pw) {
        return ww !== this.direction && (this.timer.reset(), this.direction = ww), this.timer.update(null !== ww, Pw) ? ww : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12045: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      d: () => uw
    });
    let Fw = -1 / 0;
    const Dw = () => {
        Fw = performance.now()
      },
      uw = ww => performance.now() - Fw < ww
  },
  12008: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      e: () => uw
    });
    var Fw = Uw(11555),
      Dw = Uw(11520);
    const uw = ww => (0, Dw.lb)(ww, (0, Fw.k)().buttonRepeat),
      jw = ww => new Dw.i((() => uw(ww)))
  },
  11572: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow,
      h: () => uw,
      j: () => pw
    });
    var Fw = Uw(25),
      Dw = Uw(11555);
    const uw = (ww, Pw) => "OpenShop" === ww ? "shop" === Pw : "OpenLobbyLeaderboard" !== ww || "leaderboard" === Pw;
    let jw = !1;
    const pw = ww => {
        ww !== jw && (jw = ww, Fw.l.Kt(Dw.d, (0, Dw.k)()))
      },
      ow = () => ((ww, Pw) => "shop" === ww && Pw ? "shop" : "leaderboard")((0, Dw.k)().leaderboardButton, jw)
  },
  11566: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      Ab: () => dw,
      B: () => Kw,
      E: () => ow,
      G: () => pw,
      K: () => aw,
      N: () => ew,
      O: () => Qw,
      P: () => tw,
      T: () => sw,
      V: () => Lw,
      Y: () => gw,
      Z: () => qw,
      bb: () => nw,
      d: () => Sw,
      db: () => Ew,
      e: () => kw,
      fb: () => Zw,
      g: () => Mw,
      hb: () => hw,
      j: () => jw,
      jb: () => Ww,
      kb: () => Bw,
      l: () => Hw,
      ob: () => uw,
      p: () => lw,
      sb: () => Aw,
      t: () => zw,
      wb: () => iw,
      x: () => Yw
    });
    var Fw = Uw(11548),
      Dw = Uw(11520);
    const uw = {
        min: 25,
        max: 500,
        step: 5
      },
      jw = {
        min: 25,
        max: 100,
        step: 5
      },
      pw = {
        min: 0,
        max: .4,
        step: .01
      },
      ow = {
        min: 25,
        max: 300,
        step: 5
      },
      Lw = {
        min: .5,
        max: 6,
        step: .1
      },
      Kw = (ww, Pw) => {
        if (!Number.isFinite(ww)) return Pw.min;
        const Uw = Pw.min + Math.round((ww - Pw.min) / Pw.step) * Pw.step,
          Fw = Math.min(Pw.max, Math.max(Pw.min, Uw));
        return Math.round(1e3 * Fw) / 1e3
      },
      tw = ww => `${Math.round(ww)}%`,
      ew = ww => tw(100 * ww),
      Qw = ww => `${ww.toFixed(1)}\xd7`,
      hw = [{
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
      Ew = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Zw = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      gw = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Ww = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      nw = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      sw = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      aw = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Aw = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      lw = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      dw = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Hw = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      qw = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Mw = {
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
      mw = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      fw = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Bw = Fw.d.map((ww => {
        let {
          group: Pw,
          actions: Uw
        } = ww;
        const Fw = Uw.map((ww => ({
          kind: "action",
          action: ww
        })));
        return {
          titleKey: mw[Pw],
          rows: "gameplay" === Pw ? [...fw, ...Fw] : Fw
        }
      })),
      zw = Dw.jb.filter((ww => "Home" !== ww)),
      Yw = 1e4;
    class Sw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ww, this.openButton = Pw, this.accepts = Uw, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ww, Pw) {
        var Uw;
        this.updateIgnored(ww, Pw);
        const Fw = Pw - (null !== (Uw = this.startMs) && void 0 !== Uw ? Uw : Pw) >= 250;
        for (const Dw of zw)
          if (Dw !== this.cancelButton && Fw && !this.ignoredUntilMs.has(Dw) && ww.wasPressed(Dw) && this.accepts(Dw)) return {
            kind: "bind",
            button: Dw
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ww.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Pw
        }
        return null === this.cancelDownAtMs ? null : ww.isHeld(this.cancelButton) && Pw - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ww.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ww) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ww - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ww, Pw) {
        if (null === this.startMs) {
          this.startMs = Pw;
          for (const Pw of zw) ww.isDown(Pw) && this.ignoredUntilMs.set(Pw, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Pw + 250)
        }
        for (const [Uw, Fw] of this.ignoredUntilMs) {
          const Dw = ww.isDown(Uw);
          Fw === 1 / 0 ? Dw || Uw !== this.openButton ? Dw || this.ignoredUntilMs.delete(Uw) : this.ignoredUntilMs.set(Uw, Pw + 250) : Pw >= Fw ? this.ignoredUntilMs.delete(Uw) : Dw && this.ignoredUntilMs.set(Uw, 1 / 0)
        }
      }
    }
    const iw = 6e3;
    class kw {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ww, Pw) {
        let {
          pressed: Uw,
          held: Fw
        } = ww;
        if (Uw) {
          const ww = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ww && Pw - ww < 1500 ? [...this.pressesAtMs, Pw] : [Pw], this.pressesAtMs.length >= 3) return 1
        }
        return Fw ? (this.downAtMs ??= Pw, Math.min(1, (Pw - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12073: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Qw,
      f: () => ew,
      j: () => Dw.l,
      n: () => Dw.m,
      o: () => Dw.n,
      s: () => Dw.r
    });
    var Fw = Uw(3184),
      Dw = Uw(1612);
    const uw = ww => {
        const Pw = [];
        let Uw = ww;
        for (; Uw && Uw !== document.body;) {
          const ww = getComputedStyle(Uw).zIndex;
          "auto" !== ww && Pw.push(Number(ww) || 0), Uw = Uw.parentElement
        }
        return Pw.reverse()
      },
      jw = (ww, Pw) => {
        const Uw = ((ww, Pw) => {
          const Uw = Math.max(ww.length, Pw.length);
          for (let uw = 0; uw < Uw; uw++) {
            var Fw, Dw;
            const Uw = (null !== (Fw = ww[uw]) && void 0 !== Fw ? Fw : 0) - (null !== (Dw = Pw[uw]) && void 0 !== Dw ? Dw : 0);
            if (0 !== Uw) return Uw
          }
          return 0
        })(uw(ww), uw(Pw));
        if (0 !== Uw) return Uw > 0;
        if (ww.contains(Pw)) return !1;
        if (Pw.contains(ww)) return !0;
        const Fw = ww.compareDocumentPosition(Pw);
        return !!(Fw & Node.DOCUMENT_POSITION_PRECEDING) || !(Fw & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      pw = (ww, Pw) => {
        var Uw;
        return null !== (Uw = jw(ww.root, Pw.root)) && void 0 !== Uw ? Uw : ww.order > Pw.order
      },
      ow = (ww, Pw) => Pw.some((Pw => !Pw.contains(ww) && !ww.contains(Pw) && !0 === jw(Pw, ww)));
    let Lw = null,
      Kw = null,
      tw = -1;
    const ew = () => {
        var ww;
        const Pw = null === (ww = document.timeline) || void 0 === ww ? void 0 : ww.currentTime,
          Uw = "number" === typeof Pw ? Pw : null;
        if (null !== Uw && Uw === Kw && tw === (0, Dw.e)()) return Lw;
        let uw = null;
        const jw = [],
          ew = [...document.querySelectorAll("[data-pad-covers]")].filter(Fw.k);
        for (const Lw of (0, Dw.g)()) {
          const ww = Lw.getRoot(),
            Pw = !!ww && (0, Fw.k)(ww) && !ow(ww, ew);
          if (Lw.shown && !Pw && jw.push(Lw), Lw.shown = Pw, !ww || !Pw) continue;
          const Uw = {
            layer: Lw,
            root: ww,
            order: Lw.order
          };
          uw && !pw(Uw, uw) || (uw = Uw)
        }
        Lw = uw, Kw = Uw, tw = (0, Dw.e)();
        for (const Fw of jw)(0, Dw.h)(Fw);
        return Lw
      },
      Qw = () => {
        const ww = ew();
        return !(null === ww || void 0 === ww || !ww.layer.close) && (ww.layer.close(), Kw = null, !0)
      }
  },
  12205: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return 0 === ww.length ? 0 : ww[Math.min(ww.length - 1, Math.floor(Pw * ww.length))]
    }

    function Dw(ww) {
      return ww.toFixed(1)
    }
    Uw.d(Pw, {
      b: () => Dw,
      e: () => Fw
    })
  },
  12084: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => Dw
    });
    var Fw = Uw(25);
    const Dw = "localBlockBroken";

    function uw() {
      return {
        onPlayerChangeBlock(ww, Pw, Uw, uw, jw, pw) {
          "Air" === pw && Fw.l.Kt(Dw)
        }
      }
    }
  },
  12070: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw
    });
    var Fw = Uw(1580);

    function Dw(ww, Pw) {
      var Uw, Dw;
      try {
        const Uw = (0, Fw.d)();
        if ("function" === typeof Uw) {
          const Fw = new Uw(ww, Pw);
          if (Fw.type === ww) return Fw
        }
      } catch {}
      const uw = document.createEvent("Event");
      return uw.initEvent(ww, null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.bubbles) && void 0 !== Uw && Uw, null !== (Dw = null === Pw || void 0 === Pw ? void 0 : Pw.cancelable) && void 0 !== Dw && Dw), uw
    }
  },
  11599: (ww, Pw, Uw) => {
    var Fw = {
      "./nintendo/A.svg": 11605,
      "./nintendo/B.svg": 11612,
      "./nintendo/Down.svg": 11619,
      "./nintendo/Home.svg": 11625,
      "./nintendo/LB.svg": 11627,
      "./nintendo/LS.svg": 11632,
      "./nintendo/LT.svg": 11634,
      "./nintendo/Left.svg": 11636,
      "./nintendo/LeftStick.svg": 11638,
      "./nintendo/Menu.svg": 11644,
      "./nintendo/RB.svg": 11653,
      "./nintendo/RS.svg": 11662,
      "./nintendo/RT.svg": 11665,
      "./nintendo/Right.svg": 11672,
      "./nintendo/RightStick.svg": 11681,
      "./nintendo/Up.svg": 11684,
      "./nintendo/View.svg": 11690,
      "./nintendo/X.svg": 11693,
      "./nintendo/Y.svg": 11699,
      "./playstation/A.svg": 11703,
      "./playstation/B.svg": 11709,
      "./playstation/Down.svg": 11712,
      "./playstation/Home.svg": 11721,
      "./playstation/LB.svg": 11723,
      "./playstation/LS.svg": 11731,
      "./playstation/LT.svg": 11738,
      "./playstation/Left.svg": 11741,
      "./playstation/LeftStick.svg": 11743,
      "./playstation/Menu.svg": 11750,
      "./playstation/RB.svg": 11752,
      "./playstation/RS.svg": 11757,
      "./playstation/RT.svg": 11766,
      "./playstation/Right.svg": 11771,
      "./playstation/RightStick.svg": 11774,
      "./playstation/Up.svg": 11777,
      "./playstation/View.svg": 11782,
      "./playstation/X.svg": 11784,
      "./playstation/Y.svg": 11789,
      "./steamdeck/A.svg": 11795,
      "./steamdeck/B.svg": 11798,
      "./steamdeck/Down.svg": 11801,
      "./steamdeck/Home.svg": 11808,
      "./steamdeck/LB.svg": 11810,
      "./steamdeck/LS.svg": 11815,
      "./steamdeck/LT.svg": 11823,
      "./steamdeck/Left.svg": 11832,
      "./steamdeck/LeftStick.svg": 11835,
      "./steamdeck/Menu.svg": 11843,
      "./steamdeck/RB.svg": 11846,
      "./steamdeck/RS.svg": 11852,
      "./steamdeck/RT.svg": 11857,
      "./steamdeck/Right.svg": 11860,
      "./steamdeck/RightStick.svg": 11867,
      "./steamdeck/Up.svg": 11875,
      "./steamdeck/View.svg": 11881,
      "./steamdeck/X.svg": 11883,
      "./steamdeck/Y.svg": 11892,
      "./xbox/A.svg": 11901,
      "./xbox/B.svg": 11908,
      "./xbox/Down.svg": 11917,
      "./xbox/Home.svg": 11922,
      "./xbox/LB.svg": 11926,
      "./xbox/LS.svg": 11929,
      "./xbox/LT.svg": 11937,
      "./xbox/Left.svg": 11944,
      "./xbox/LeftStick.svg": 11953,
      "./xbox/Menu.svg": 11956,
      "./xbox/RB.svg": 11961,
      "./xbox/RS.svg": 11966,
      "./xbox/RT.svg": 11968,
      "./xbox/Right.svg": 11970,
      "./xbox/RightStick.svg": 11974,
      "./xbox/Up.svg": 11983,
      "./xbox/View.svg": 11987,
      "./xbox/X.svg": 11989,
      "./xbox/Y.svg": 11991
    };

    function Dw(ww) {
      var Pw = uw(ww);
      return Uw(Pw)
    }

    function uw(ww) {
      if (!Uw.o(Fw, ww)) {
        var Pw = new Error("Cannot find module '" + ww + "'");
        throw Pw.code = "MODULE_NOT_FOUND", Pw
      }
      return Fw[ww]
    }
    Dw.keys = function() {
      return Object.keys(Fw)
    }, Dw.resolve = uw, ww.exports = Dw, Dw.id = 11599
  },
  11605: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  11612: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  11619: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11625: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11627: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  11632: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11634: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  11636: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11638: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11644: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  11653: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  11662: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11665: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  11672: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11681: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11684: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11690: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  11693: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  11699: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  11703: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  11709: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  11712: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  11721: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11723: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  11731: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  11738: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  11741: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  11743: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11750: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11752: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11757: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11766: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11771: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11774: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11777: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11782: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11784: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11789: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11795: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11798: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11801: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11808: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11810: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11815: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11823: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  11832: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11835: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11843: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11846: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11852: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11857: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11860: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11867: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11875: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11881: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11883: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11892: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11901: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11908: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11917: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11922: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11926: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11929: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11937: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11944: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11953: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11956: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11961: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11966: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11968: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11970: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11974: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11983: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11987: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11989: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11991: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);