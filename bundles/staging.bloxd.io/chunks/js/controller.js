export const id = 38;
export const ids = [38];
export const modules = {
  12591: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      i: () => Qk,
      l: () => wk,
      m: () => ck
    });
    var rk = jk(2633);

    function Yk() {
      var kk, Rk;
      return null !== (kk = null === (Rk = rk.c.get("_spectatorHud")) || void 0 === Rk ? void 0 : Rk.watchingId) && void 0 !== kk ? kk : null
    }

    function Qk() {
      return null !== Yk()
    }

    function wk(kk) {
      return function() {
        Qk() || kk(...arguments)
      }
    }

    function Tk(kk, Rk) {
      if (null === kk || void 0 === kk) return !1;
      const jk = Yk();
      return null === jk ? Rk(kk) : `${kk}` === `${jk}`
    }

    function ck(kk) {
      let Rk = Yk();
      return rk.c.subscribe("_spectatorHud", (() => {
        const jk = Yk();
        jk !== Rk && (Rk = jk, kk(jk))
      }))
    }
  },
  11985: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      c: () => Yk,
      f: () => Qk,
      g: () => Ck,
      k: () => Ak,
      o: () => yk,
      s: () => Tk,
      t: () => rk,
      w: () => Ek,
      y: () => Gk
    });
    const rk = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Yk = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: rk
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Qk = {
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
      Tk = kk => {
        var Rk;
        return null !== (Rk = wk.find((Rk => Rk.includes(kk)))) && void 0 !== Rk ? Rk : [kk]
      },
      ck = Object.fromEntries(Yk.flatMap((kk => {
        let {
          group: Rk,
          actions: jk
        } = kk;
        return jk.map((kk => [kk, Rk]))
      }))),
      yk = kk => ck[kk],
      Uk = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Ak = kk => {
        var Rk;
        return [yk(kk), ...null !== (Rk = Uk[kk]) && void 0 !== Rk ? Rk : []]
      },
      Ck = new Set(["menu", "inventory", "keyboard"]),
      Ek = {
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
      Gk = new Set(["forward", "backward", "left", "right"])
  },
  11978: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Hk,
      D: () => nk,
      H: () => Ik,
      I: () => ak,
      K: () => Uk,
      M: () => Kk,
      Q: () => Fk,
      d: () => Bk,
      h: () => lk,
      k: () => Ck,
      m: () => Ek,
      q: () => Zk,
      r: () => zk,
      u: () => pk,
      y: () => dk
    });
    var rk = jk(11985),
      Yk = jk(11989),
      Qk = jk(11950),
      wk = jk(12001);
    const Tk = kk => {
        var Rk, jk;
        return null !== (Rk = null === (jk = rk.b.find((Rk => {
          let [jk] = Rk;
          return jk === kk
        }))) || void 0 === jk ? void 0 : jk[1]) && void 0 !== Rk ? Rk : kk
      },
      ck = (kk, Rk) => {
        var jk;
        const Yk = Tk(Rk);
        return null !== (jk = kk[Yk]) && void 0 !== jk ? jk : rk.f[Yk]
      },
      yk = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((kk => {
        let [Rk, jk] = kk;
        return [
          [Rk, jk],
          [jk, Rk]
        ]
      }))),
      Uk = (kk, Rk) => null !== kk && void 0 !== kk ? kk : "nintendo" === Rk,
      Ak = kk => Uk((0, Yk.j)().swapConfirmBack, (0, Yk.l)()) && yk.get(kk) || kk,
      Ck = kk => ck((0, Yk.j)().bindings, Ak(kk)),
      Ek = kk => rk.f[Tk(Ak(kk))],
      Gk = Object.keys(rk.f),
      Lk = kk => "gameplay" === (0, rk.o)(kk) ? ["gameplay"] : (0, rk.k)(kk),
      Dk = (kk, Rk) => {
        const jk = Lk(Rk);
        return Lk(kk).some((kk => jk.includes(kk)))
      },
      bk = (kk, Rk, jk) => {
        const Yk = ck(kk, Rk),
          wk = new Set((0, rk.s)(Rk)),
          yk = [...wk];
        for (let rk = yk.pop(); rk; rk = yk.pop())
          for (const Rk of Gk) {
            const Qk = ck(kk, Rk);
            wk.has(Rk) || Qk !== jk && Qk !== Yk || !Dk(rk, Rk) || (wk.add(Rk), yk.push(Rk))
          }
        const Uk = {
          ...kk
        };
        for (const Ak of wk) {
          const Rk = ck(kk, Ak) === Yk ? jk : Yk,
            wk = (0, rk.k)(Ak).some((kk => rk.g.has(kk)));
          if ((0, Qk.A)(Rk) && wk) return null;
          Uk[Tk(Ak)] = Rk
        }
        for (const Qk of Object.keys(Uk)) Uk[Qk] === rk.f[Qk] && delete Uk[Qk];
        return Uk
      },
      Bk = (kk, Rk) => null !== bk((0, Yk.j)().bindings, Ak(kk), Rk),
      Ik = (kk, Rk) => {
        if (Ck(kk) === Rk) return !0;
        const jk = bk((0, Yk.j)().bindings, Ak(kk), Rk);
        return !!jk && ((0, Yk.m)({
          bindings: jk
        }), !0)
      },
      dk = (kk, Rk) => {
        const jk = (0, rk.s)(Rk);
        return Gk.filter((Rk => Tk(Rk) === Rk && !jk.includes(Rk) && ck(kk, Ak(Rk)) !== Ck(Rk)))
      },
      lk = ["southpaw", "triggersSwapped"],
      Sk = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      qk = kk => Object.keys(Sk[kk]),
      nk = (kk, Rk) => "southpaw" === kk ? Rk.swapSticks : qk(kk).every((jk => ck(Rk.bindings, jk) === Sk[kk][jk])),
      Kk = (kk, Rk) => {
        const jk = (0, Yk.j)();
        let Qk = jk.bindings;
        for (const Yk of qk(kk)) {
          const jk = Rk ? Sk[kk][Yk] : rk.f[Yk];
          if (Qk = bk(Qk, Yk, jk), !Qk) return !1
        }
        return (0, Yk.m)({
          swapSticks: "southpaw" === kk ? Rk : jk.swapSticks,
          bindings: Qk
        }), !0
      },
      ak = () => {
        (0, Yk.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      pk = () => (0, Yk.j)().swapSticks ? "RightStick" : "LeftStick",
      zk = () => (0, Yk.j)().swapSticks ? "LeftStick" : "RightStick",
      Fk = kk => (0, Yk.j)().swapSticks && (0, Qk.A)(kk),
      Hk = kk => Fk(kk) ? pk() : zk(),
      Zk = kk => {
        if (rk.y.has(kk)) return pk();
        const Rk = rk.w[kk];
        return Rk && ("leaderboard" !== Rk || (0, wk.g)(kk, (0, wk.e)())) ? Ck(Rk) : null
      }
  },
  11943: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      ControllerCategory: () => BT,
      ControllerGlyph: () => dY,
      ControllerRoot: () => bw,
      PadLobbyShortcuts: () => Xw,
      PadSneakChip: () => nw,
      PadTooltip: () => aw,
      attachPressToContinue: () => sw,
      getBoundButton: () => Uk.k,
      getControllerSettings: () => Ck.j,
      getGlyphForNoaAction: () => Uk.q,
      getInventoryCursorState: () => dT,
      getMenuShortcutButton: () => Wj,
      getPadGlyphIconName: () => lw,
      getPadGlyphIconUrl: () => Sw,
      getPadRepeatTiming: () => Lk.f,
      handOverPadFocus: () => ST,
      hasActivePad: () => IT,
      isPadSteppingSlots: () => lT
    });
    const rk = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Yk = jk(1528),
      Qk = jk(1907),
      wk = jk(11946),
      Tk = jk(94),
      ck = jk(21),
      yk = jk(29),
      Uk = jk(11978),
      Ak = jk(12008),
      Ck = jk(11989),
      Ek = jk(12016),
      Gk = jk(11950),
      Lk = jk(12502),
      Dk = jk(12509),
      bk = jk(2293);
    const Bk = (kk, Rk, jk) => Math.max(Rk, Math.min(jk, kk)),
      Ik = kk => Math.min(kk.width, kk.height) / 720,
      dk = kk => Math.max(.15, kk);
    class lk {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(kk, Rk) {
        const jk = Math.hypot(kk.x, kk.y) >= (kk => Math.max(.3, kk))(Rk);
        return this.locked ? (this.locked = jk, !1) : jk
      }
    }
    const Sk = (kk, Rk) => {
        const jk = Bk(Rk.dtMs, 0, 100),
          rk = jk / 1e3,
          Yk = Ik(Rk.viewport) * (Rk.cursorSpeedPercent / 100),
          Qk = (0, Gk.f)(Rk.stick, dk(Rk.moveDeadzone)),
          wk = Math.hypot(Qk.x, Qk.y),
          Tk = ((kk, Rk, jk) => {
            if (Rk < .3) return 0;
            const rk = jk / 350;
            return Rk >= .85 ? Math.min(1, kk + rk) : Math.max(0, kk - rk)
          })(kk.speedRamp, wk, jk);
        let ck = kk.x,
          yk = kk.y;
        if (wk > 0) {
          const kk = .45 + .55 * Tk,
            jk = Rk.context.overInteractive ? .45 : 1,
            Uk = 1400 * (kk => {
              const Rk = Bk(kk, 0, 1);
              return .3 * Rk + .7 * Rk * Rk
            })(wk) * Yk * kk * jk;
          ck += Qk.x / wk * Uk * rk, yk += Qk.y / wk * Uk * rk
        }
        const Uk = Math.hypot(Rk.dpad.x, Rk.dpad.y);
        if (Uk > 0) {
          const kk = 500 * Yk;
          ck += Rk.dpad.x / Uk * kk * rk, yk += Rk.dpad.y / Uk * kk * rk
        }
        const Ak = Rk.context.magnetTarget;
        if (Ak && wk < .3 && 0 === Uk) {
          const kk = ((kk, Rk, jk, rk, Yk) => {
            const Qk = Rk.x - kk.x,
              wk = Rk.y - kk.y,
              Tk = Math.hypot(Qk, wk);
            if (0 === Tk) return {
              x: 0,
              y: 0
            };
            const ck = Math.min(Tk, Yk * (1 - rk / .3));
            let yk = Qk / Tk * ck,
              Uk = wk / Tk * ck;
            if (rk > 0) {
              const kk = jk.x / rk,
                Rk = jk.y / rk,
                Yk = yk * kk + Uk * Rk;
              Yk < 0 && (yk -= Yk * kk, Uk -= Yk * Rk)
            }
            return {
              x: yk,
              y: Uk
            }
          })({
            x: ck,
            y: yk
          }, Ak, Qk, wk, 120 * Ik(Rk.viewport) * rk);
          ck += kk.x, yk += kk.y
        }
        return {
          x: Bk(ck, 0, Math.max(0, Rk.viewport.width - 1)),
          y: Bk(yk, 0, Math.max(0, Rk.viewport.height - 1)),
          speedRamp: Tk
        }
      },
      qk = kk => {
        const Rk = (0, Gk.f)(kk, .2);
        return 0 !== Rk.x || 0 !== Rk.y
      },
      nk = (kk, Rk) => {
        const jk = (0, Gk.f)(kk, .2),
          rk = Math.hypot(jk.x, jk.y);
        if (0 === rk) return {
          x: 0,
          y: 0
        };
        const Yk = rk * rk * 1600,
          Qk = Bk(Rk, 0, 100) / 1e3;
        return {
          x: jk.x / rk * Yk * Qk,
          y: jk.y / rk * Yk * Qk
        }
      },
      Kk = (kk, Rk) => "y" === Rk ? kk.scrollHeight > kk.clientHeight + 1 : kk.scrollWidth > kk.clientWidth + 1,
      ak = (kk, Rk) => {
        if (!Kk(kk, Rk)) return !1;
        const jk = getComputedStyle(kk),
          rk = "y" === Rk ? jk.overflowY : jk.overflowX;
        return "auto" === rk || "scroll" === rk
      },
      pk = (kk, Rk, jk) => {
        for (let Qk = kk instanceof HTMLElement ? kk : null !== (rk = null === kk || void 0 === kk ? void 0 : kk.parentElement) && void 0 !== rk ? rk : null; Qk; Qk = Qk.parentElement) {
          var rk;
          if (ak(Qk, Rk)) return Qk;
          if (Qk === jk) return null
        }
        if (jk) return null;
        const Yk = document.scrollingElement;
        return Yk instanceof HTMLElement && Kk(Yk, Rk) ? Yk : null
      },
      zk = new WeakMap,
      Fk = (kk, Rk) => {
        const jk = performance.now(),
          rk = zk.get(kk);
        if (rk && rk.axis === Rk && jk - rk.atMs < 500 && (!rk.container || rk.container.isConnected)) return rk.container;
        const Yk = Hk(kk, Rk);
        return zk.set(kk, {
          axis: Rk,
          atMs: jk,
          container: Yk
        }), Yk
      },
      Hk = (kk, Rk) => {
        let jk = ak(kk, Rk) ? kk : null,
          rk = jk ? jk.clientWidth * jk.clientHeight : 0;
        for (const Yk of kk.querySelectorAll("*")) {
          const kk = Yk.clientWidth * Yk.clientHeight;
          kk > rk && ak(Yk, Rk) && (jk = Yk, rk = kk)
        }
        return jk
      },
      Zk = (kk, Rk, jk) => "y" === Rk ? jk < 0 ? kk.scrollTop > 0 : kk.scrollTop + kk.clientHeight < kk.scrollHeight - 1 : jk < 0 ? kk.scrollLeft > 0 : kk.scrollLeft + kk.clientWidth < kk.scrollWidth - 1,
      tk = (kk, Rk, jk) => {
        "y" === Rk ? kk.scrollBy({
          top: jk,
          behavior: "instant"
        }) : kk.scrollBy({
          left: jk,
          behavior: "instant"
        })
      },
      Xk = kk => {
        if (!kk || kk === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Rk = kk.getBoundingClientRect(),
          jk = Math.max(0, Rk.left),
          rk = Math.max(0, Rk.top);
        return new DOMRect(jk, rk, Math.min(window.innerWidth, Rk.right) - jk, Math.min(window.innerHeight, Rk.bottom) - rk)
      },
      xk = (kk, Rk) => kk.left < Rk.right && Rk.left < kk.right && kk.top < Rk.bottom && Rk.top < kk.bottom;
    var Jk = jk(76),
      Nk = jk(1383),
      vk = jk.n(Nk),
      fk = jk(1413);
    let ik = 0,
      Vk = !1;
    class sk {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(kk) {
        this.element = kk, this.shownKey = "", this.gap = null
      }
      show(kk) {
        const Rk = this.element;
        if (!Rk) return;
        const jk = kk ? this.keepOnScreen(Rk, kk) : null,
          rk = jk ? `${jk.left},${jk.top},${jk.width},${jk.height}` : "";
        if (rk === this.shownKey) return;
        const Yk = "" === this.shownKey;
        this.shownKey = rk, Rk.classList.toggle("Visible", null !== jk), jk && (Rk.classList.toggle("Snap", Yk), Rk.style.width = `${jk.width}px`, Rk.style.height = `${jk.height}px`, Rk.style.transform = `translate(${jk.left}px, ${jk.top}px)`, Yk && (Rk.offsetWidth, Rk.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(kk, Rk) {
        var jk;
        const rk = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Vk){Vk=!0;const kk=document.createElement("div");kk.setAttribute("aria-hidden","true"),kk.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(kk),new ResizeObserver((()=>{ik++})).observe(kk)}return String(ik)})()}`;
        (null === (jk = this.gap) || void 0 === jk ? void 0 : jk.key) !== rk && (this.gap = {
          px: parseFloat(getComputedStyle(kk).paddingLeft) || 0,
          key: rk
        });
        const Yk = this.gap.px + 2,
          Qk = Math.max(Rk.left, Yk),
          wk = Math.max(Rk.top, Yk),
          Tk = Math.min(Rk.left + Rk.width, window.innerWidth - Yk),
          ck = Math.min(Rk.top + Rk.height, window.innerHeight - Yk);
        return Tk <= Qk || ck <= wk ? Rk : {
          left: Qk,
          top: wk,
          width: Tk - Qk,
          height: ck - wk
        }
      }
    }
    const uk = kk => {
      let {
        placer: Rk,
        className: jk
      } = kk;
      const rk = (0, Jk.useCallback)((kk => {
        Rk.setElement(kk)
      }), [Rk]);
      return (0, fk.jsx)("div", {
        ref: rk,
        className: vk()("PadReticle", jk),
        "aria-hidden": !0
      })
    };
    var Pk = jk(12515);
    const mk = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const hk = new class {
      constructor() {
        this.state = mk, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(kk) {
        if (Rk = this.state, jk = kk, (Rk.visible || jk.visible) && (Rk.visible !== jk.visible || Rk.x !== jk.x || Rk.y !== jk.y || Rk.pressed !== jk.pressed)) {
          var Rk, jk;
          this.state = kk;
          for (const Rk of this.listeners) Rk(kk)
        }
      }
      hide() {
        this.set(mk)
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    };
    var gk = jk(12531);
    const ek = (kk, Rk) => {
        let {
          kind: jk,
          holding: rk,
          hasPress: Yk,
          hasBack: Qk,
          slotHasItem: wk
        } = Rk;
        switch (kk) {
          case "primary":
            return "slot" === jk ? "slotPrimary" : "recipe" === jk || "button" === jk ? Yk ? "pressPrimary" : "click" : "textField" === jk ? "openKeyboard" : null;
          case "secondary":
            return "slot" === jk ? "slotSecondary" : "button" !== jk && "recipe" !== jk || !Yk ? null : "pressSecondary";
          case "quickMove":
            return "slot" === jk && wk ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === jk && wk && !rk ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return rk ? "cancel" : Qk ? "pressBack" : "close"
        }
      },
      Wk = kk => {
        const Rk = [];
        if (kk.hotbarPicking) return Rk.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Rk.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Rk;
        if (kk.holding) "slot" === kk.kind ? (Rk.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Rk.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === kk.kind && Rk.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Rk.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Rk.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), kk.openButtonCloses && Rk.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var jk;
          "slot" === kk.kind && kk.slotHasItem ? (Rk.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Rk.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Rk.push({
            actions: ["inventoryQuickMove"],
            labelKey: kk.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Rk.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Rk.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== kk.kind && "recipe" !== kk.kind || !kk.pressHints ? "button" === kk.kind || "recipe" === kk.kind ? Rk.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === kk.kind && Rk.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (kk.pressHints.primary && Rk.push({
            actions: ["inventoryPrimary"],
            labelKey: kk.pressHints.primary
          }), kk.pressHints.secondary && Rk.push({
            actions: ["inventorySecondary"],
            labelKey: kk.pressHints.secondary
          }));
          const rk = null === (jk = kk.pressHints) || void 0 === jk ? void 0 : jk.back;
          rk && Rk.push({
            actions: ["inventoryClose"],
            labelKey: rk
          });
          const Yk = [];
          kk.openButtonCloses && Yk.push("inventory"), rk || Yk.push("inventoryClose"), Yk.length > 0 && Rk.push({
            actions: Yk,
            labelKey: "inventoryClose"
          })
        }
        return Rk.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), kk.hasCategories ? Rk.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : kk.hasList && Rk.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Rk
      };
    var Ok = jk(12533),
      Mk = jk(3168);
    class kR {
      constructor(kk) {
        this.probes = kk, this.byContainer = new Map, this.byParent = new Map
      }
      find(kk, Rk) {
        const jk = pk(kk, "y", Rk);
        if (!jk) return null;
        let rk = this.byContainer.get(jk);
        return rk || (this.probes.push({
          element: jk,
          rect: YR(jk.getBoundingClientRect())
        }), rk = {
          container: jk,
          box: Xk(jk),
          group: rR(jk)
        }, this.byContainer.set(jk, rk)), rk
      }
      findForParent(kk, Rk) {
        let jk = this.byParent.get(kk);
        return void 0 === jk && (jk = this.find(kk, Rk), this.byParent.set(kk, jk)), jk
      }
    }
    const RR = new WeakMap;
    let jR = 0;
    const rR = kk => {
        let Rk = RR.get(kk);
        return Rk || (Rk = "el:" + jR++, RR.set(kk, Rk)), Rk
      },
      YR = kk => ({
        left: kk.left,
        top: kk.top,
        width: kk.width,
        height: kk.height
      }),
      QR = kk => kk.width > 0 && kk.height > 0,
      wR = (kk, Rk) => QR(kk) && kk.left + kk.width > 0 && kk.top + kk.height > 0 && kk.left < Rk.width && kk.top < Rk.height,
      TR = (kk, Rk, jk) => {
        const rk = kk.top + kk.height / 2;
        return wR(kk, Rk) && (!jk || rk >= jk.top && rk <= jk.bottom)
      },
      cR = kk => ({
        x: kk.left + kk.width / 2,
        y: kk.top + kk.height / 2
      }),
      yR = (kk, Rk, jk) => kk < 0 ? jk >= 0 ? 0 : Rk - 1 : ((kk + jk) % Rk + Rk) % Rk,
      UR = kk => "Left" === kk || "Right" === kk,
      AR = (kk, Rk, jk) => {
        const rk = UR(jk),
          Yk = rk ? kk.top : kk.left,
          Qk = rk ? kk.height : kk.width,
          wk = rk ? Rk.top : Rk.left,
          Tk = rk ? Rk.height : Rk.width,
          ck = Math.max(0, Math.max(wk - (Yk + Qk), Yk - (wk + Tk)));
        return Qk > 1.5 * Tk ? {
          gap: ck,
          offset: Math.max(0, wk - Yk) + .1 * Math.max(0, Yk - wk)
        } : {
          gap: ck,
          offset: Math.abs(wk + Tk / 2 - (Yk + Qk / 2))
        }
      },
      CR = (kk, Rk, jk) => {
        const rk = ((kk, Rk, jk) => {
          const rk = cR(kk),
            Yk = cR(Rk),
            Qk = UR(jk) ? Math.min(kk.width, Rk.width) / 4 : Math.min(kk.height, Rk.height) / 4;
          switch (jk) {
            case "Right":
              return Yk.x - rk.x >= Qk ? Math.max(0, Rk.left - (kk.left + kk.width)) : null;
            case "Left":
              return rk.x - Yk.x >= Qk ? Math.max(0, kk.left - (Rk.left + Rk.width)) : null;
            case "Down":
              return Yk.y - rk.y >= Qk ? Math.max(0, Rk.top - (kk.top + kk.height)) : null;
            case "Up":
              return rk.y - Yk.y >= Qk ? Math.max(0, kk.top - (Rk.top + Rk.height)) : null
          }
        })(kk, Rk, jk);
        if (null === rk) return null;
        const Yk = AR(kk, Rk, jk);
        return rk + 3 * Yk.gap + .5 * Yk.offset
      },
      ER = (kk, Rk) => Rk.visible || null !== Rk.scrollGroup && Rk.scrollGroup === kk.scrollGroup,
      GR = (kk, Rk, jk, rk) => {
        let Yk = null,
          Qk = 1 / 0;
        for (const wk of Rk) {
          if (wk.key === kk.key || !ER(kk, wk) || !rk(wk)) continue;
          const Rk = CR(kk.rect, wk.rect, jk);
          null !== Rk && Rk < Qk && (Yk = wk, Qk = Rk)
        }
        return Yk
      },
      LR = (kk, Rk, jk) => {
        const rk = GR(kk, Rk, jk, (() => !0));
        if (!rk || UR(jk) || null === kk.scrollGroup || rk.scrollGroup === kk.scrollGroup) return rk;
        const Yk = GR(kk, Rk, jk, (Rk => 0 === AR(kk.rect, Rk.rect, jk).gap));
        return null !== Yk && void 0 !== Yk ? Yk : rk
      },
      DR = (kk, Rk, jk) => {
        let rk = null,
          Yk = 1 / 0;
        for (const Qk of Rk) {
          if (!Qk.visible || jk && !jk(Qk)) continue;
          const Rk = cR(Qk.rect),
            wk = Math.hypot(Rk.x - kk.x, Rk.y - kk.y);
          wk < Yk && (rk = Qk, Yk = wk)
        }
        return rk
      },
      bR = kk => {
        const {
          rect: Rk,
          clip: jk
        } = kk;
        if (!jk) return Rk;
        const rk = Math.max(Rk.left, jk.left),
          Yk = Math.max(Rk.top, jk.top);
        return {
          left: rk,
          top: Yk,
          width: Math.min(Rk.left + Rk.width, jk.left + jk.width) - rk,
          height: Math.min(Rk.top + Rk.height, jk.top + jk.height) - Yk
        }
      },
      BR = (kk, Rk) => Rk.x >= kk.left && Rk.x < kk.left + kk.width && Rk.y >= kk.top && Rk.y < kk.top + kk.height,
      IR = (kk, Rk) => {
        let jk = null,
          rk = 1 / 0;
        for (const Yk of Rk) {
          const Rk = bR(Yk);
          (Yk.visible || Yk.clip) && BR(Rk, kk) && (Rk.width * Rk.height < rk && (jk = Yk, rk = Rk.width * Rk.height))
        }
        return jk
      },
      dR = kk => {
        let Rk = null;
        for (const jk of kk) {
          if (!jk.visible) continue;
          if (!Rk) {
            Rk = jk;
            continue
          }
          const kk = Math.min(Rk.rect.height, jk.rect.height) / 2,
            rk = jk.rect.top - Rk.rect.top;
          (rk < -kk || Math.abs(rk) <= kk && jk.rect.left < Rk.rect.left) && (Rk = jk)
        }
        return Rk
      },
      lR = (kk, Rk, jk, rk, Yk) => {
        const Qk = Yk % Rk,
          wk = Math.floor(Yk / Rk);
        return {
          left: kk.left + Qk * jk,
          top: kk.top + wk * rk,
          width: kk.width,
          height: kk.height
        }
      },
      SR = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      qR = ".LazyLoadedItemWrapper",
      nR = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      KR = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      aR = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      pR = kk => kk.hasAttribute("data-inven-idx") ? "slot" : kk.hasAttribute("data-recipe-key") ? "recipe" : kk.hasAttribute("data-craft-ingredient") || (0, Mk.D)(kk) ? "info" : (0, Pk.Q)(kk) ? "textField" : "button",
      zR = (kk, Rk) => "slot" === Rk ? Number(kk.getAttribute("data-inven-idx")) : null,
      FR = kk => kk.matches(qR) ? kk.querySelector(nR) : kk,
      HR = kk => {
        var Rk, jk;
        return {
          element: kk,
          recipe: null !== (Rk = kk && (null === (jk = FR(kk)) || void 0 === jk ? void 0 : jk.getAttribute("data-recipe-key"))) && void 0 !== Rk ? Rk : null
        }
      },
      ZR = kk => {
        const Rk = FR(kk);
        if (!Rk) return {
          kind: "pending",
          idx: null
        };
        const jk = pR(Rk);
        return {
          kind: jk,
          idx: zR(Rk, jk)
        }
      },
      oR = kk => {
        const Rk = [];
        for (const [jk, rk] of KR) {
          kk.matches(rk) && Rk.push([jk, kk]);
          for (const Yk of kk.querySelectorAll(rk)) Rk.push([jk, Yk])
        }
        return Rk
      },
      tR = (kk, Rk) => {
        for (const [jk, rk] of kk)
          if (rk.contains(Rk)) return jk;
        return "other"
      },
      XR = (kk, Rk, jk, rk, Yk, Qk, wk, Tk) => {
        var ck;
        const yk = kk.children,
          Uk = YR(yk[0].getBoundingClientRect()),
          Ak = [{
            element: yk[0],
            rect: Uk
          }];
        if (Qk.push(Ak[0]), 0 === Uk.width || 0 === Uk.height) return;
        let Ck = 1;
        for (; Ck < yk.length && Math.abs(yk[Ck].getBoundingClientRect().top - Uk.top) < 1;) Ck++;
        const Ek = kk => {
            const Rk = {
              element: yk[kk],
              rect: YR(yk[kk].getBoundingClientRect())
            };
            return Qk.push(Rk), Ak.push(Rk), Rk.rect
          },
          Gk = Ck > 1 ? Ek(1).left - Uk.left : Uk.width,
          Lk = yk.length > Ck ? Ek(Ck).top - Uk.top : Uk.height,
          Dk = wk.find(kk, Rk);
        let bk = null;
        if (Dk) {
          var Bk;
          const {
            container: kk,
            box: Rk
          } = Dk;
          bk = null !== (Bk = Tk.get(kk)) && void 0 !== Bk ? Bk : null, bk || (bk = {
            top: kk.scrollTop,
            left: kk.scrollLeft,
            box: Rk,
            viewport: rk,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Tk.set(kk, bk)), bk.probes.push(...Ak)
        }
        const Ik = Yk.length;
        for (let qk = 0; qk < yk.length; qk++) {
          var dk, lk, Sk;
          const kk = yk[qk],
            Rk = lR(Uk, Ck, Gk, Lk, qk),
            Qk = kk.firstElementChild ? kk.querySelector(nR) : null,
            wk = Qk ? pR(Qk) : "pending";
          Yk.push({
            key: rR(kk),
            rect: Rk,
            panel: jk,
            scrollGroup: null !== (dk = null === Dk || void 0 === Dk ? void 0 : Dk.group) && void 0 !== dk ? dk : null,
            visible: TR(Rk, rk, null === Dk || void 0 === Dk ? void 0 : Dk.box),
            clip: null !== (lk = null === Dk || void 0 === Dk ? void 0 : Dk.box) && void 0 !== lk ? lk : null,
            element: kk,
            kind: wk,
            idx: Qk ? zR(Qk, wk) : null,
            scrollContainer: null !== (Sk = null === Dk || void 0 === Dk ? void 0 : Dk.container) && void 0 !== Sk ? Sk : null
          })
        }
        null === (ck = bk) || void 0 === ck || ck.targets.push(...Yk.slice(Ik))
      },
      xR = kk => kk instanceof Element && null !== kk.closest(qR),
      JR = kk => null !== kk.scrollContainer && xR(kk.element);
    class NR {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(kk, Rk, jk, rk) {
        this.latched = {
          source: kk,
          focusKey: Rk,
          sinceMs: jk,
          hold: {
            id: ++this.presses,
            holdMs: rk
          }
        }
      }
      update(kk, Rk, jk) {
        const rk = this.latched;
        return rk ? kk && Rk === rk.focusKey ? jk - rk.sinceMs < rk.hold.holdMs ? null : (this.latched = null, rk.source) : (this.latched = null, null) : null
      }
      getHold() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.latched) || void 0 === Rk ? void 0 : Rk.hold) && void 0 !== kk ? kk : null
      }
      reset() {
        this.latched = null
      }
    }
    var vR = jk(12536);
    const fR = {
        kind: "none"
      },
      iR = kk => ({
        x: kk.clientX,
        y: kk.clientY
      }),
      VR = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class sR {
      constructor() {
        this.hovered = fR, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(kk, Rk, jk, rk, Yk) {
        const Qk = null !== Rk ? {
            kind: "slot",
            idx: Rk
          } : jk ? {
            kind: "element",
            element: jk
          } : fR,
          wk = `${Yk}|${Math.round(rk.clientX)},${Math.round(rk.clientY)}`,
          Tk = (ck = this.hovered, yk = Qk, "slot" === ck.kind && "slot" === yk.kind ? ck.idx === yk.idx : "element" === ck.kind && "element" === yk.kind ? ck.element === yk.element : ck.kind === yk.kind);
        var ck, yk;
        if (Tk && wk === this.signature) return;
        const Uk = !Tk || Yk !== this.holding || "" === this.signature;
        this.signature = wk, this.holding = Yk, this.lastPoint = rk;
        const Ak = this.hovered;
        if (this.hovered = Qk, "slot" === Qk.kind) return this.leaveElement(Ak, null, rk), void(Uk ? kk.hover(Qk.idx, rk) : kk.moveTo(rk));
        if (Tk) return void("element" === Qk.kind ? (0, Pk.n)(Qk.element, Qk.element, iR(rk)) : kk.hover(null, rk));
        kk.hover(null, rk);
        const Ck = "element" === Qk.kind ? Qk.element : null;
        "element" === Ak.kind ? (0, Pk.n)(Ak.element, Ck, iR(rk)) : Ck && (0, Pk.n)(null, Ck, iR(rk))
      }
      invalidate() {
        this.signature = ""
      }
      clear(kk) {
        const Rk = this.hovered;
        this.hovered = fR, this.signature = "", "none" !== Rk.kind && (this.leaveElement(Rk, null, this.lastPoint), kk && "slot" === Rk.kind && kk.hover(null, this.lastPoint))
      }
      leaveElement(kk, Rk, jk) {
        "element" === kk.kind && (0, Pk.n)(kk.element, Rk, iR(jk))
      }
    }
    class uR {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(kk, Rk) {
        qk(kk) && (this.lastTiltedMs = Rk)
      }
      allowsClick(kk) {
        return kk - this.lastTiltedMs > 150
      }
    }
    class PR {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(kk) {
        return 0 !== (0, Gk.f)(kk, .2).y
      }
      step(kk, Rk, jk) {
        kk !== this.container && (this.container = kk, this.remainder = 0);
        const rk = nk(Rk, jk).y;
        if (0 === rk) return this.remainder = 0, !1;
        const Yk = this.remainder + rk,
          Qk = Math.trunc(Yk);
        if (this.remainder = Yk - Qk, 0 === Qk) return !1;
        const wk = kk.scrollTop;
        return kk.scrollTop = wk + Qk, kk.scrollTop !== wk
      }
      current() {
        var kk;
        return null !== (kk = this.container) && void 0 !== kk && kk.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var mR = jk(12538);
    const hR = "[data-pad-inventory-default]",
      gR = ".HotBarGameItemsContainer .InvenItem.Selected",
      eR = {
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
      WR = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      OR = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      MR = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      kj = [...OR, ...MR],
      Rj = () => {
        return kk = (0, Uk.k)("inventory"), !kj.map(Uk.k).includes(kk) && !(0, Gk.A)(kk);
        var kk
      },
      jj = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      rj = (kk, Rk) => {
        const jk = !(null === Rk || void 0 === Rk || !Rk.isHolding());
        return function(kk, Rk) {
          const jk = kk.find((kk => kk.visible && Rk(kk)));
          if (jk) return jk;
          for (var rk = arguments.length, Yk = new Array(rk > 2 ? rk - 2 : 0), Qk = 2; Qk < rk; Qk++) Yk[Qk - 2] = arguments[Qk];
          for (const wk of Yk) {
            const Rk = dR(kk.filter(wk));
            if (Rk) return Rk
          }
          return dR(kk)
        }(kk, (kk => {
          const {
            element: Rk
          } = kk;
          return Rk.matches(hR) || null !== Rk.querySelector(hR) || Rk.matches(gR)
        }), (kk => "slot" === kk.kind ? jk || null !== kk.idx && !(null === Rk || void 0 === Rk || !Rk.hasItemAt(kk.idx)) : "recipe" === kk.kind || "pending" === kk.kind), (kk => "slot" === kk.kind || "button" === kk.kind))
      };
    class Yj {
      constructor() {
        this.set = null, this.observer = new MutationObserver((kk => {
          kk.some((kk => !xR(kk.target))) && (this.set = null)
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
              Rk = [];
            let jk = !1;
            const rk = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Yk = new Map,
              Qk = new kR(Rk);
            for (const Ak of document.querySelectorAll(SR)) {
              const Uk = oR(Ak);
              jk ||= null !== Ak.querySelector(".CreativeCategoryTab");
              for (const jk of Ak.querySelectorAll(`${qR}:first-child`)) {
                const wk = jk.parentElement;
                XR(wk, Ak, tR(Uk, wk), rk, kk, Rk, Qk, Yk)
              }
              for (const jk of Ak.querySelectorAll(nR)) {
                var wk, Tk, ck, yk;
                if (jk.closest(qR) || jk.closest("[data-pad-ignore]")) continue;
                const Ck = null === (wk = jk.parentElement) || void 0 === wk ? void 0 : wk.closest(nR);
                if (Ck && Ak.contains(Ck)) continue;
                const Ek = pR(jk),
                  Gk = zR(jk, Ek);
                if (-1 === Gk) continue;
                const Lk = YR(jk.getBoundingClientRect());
                Rk.push({
                  element: jk,
                  rect: Lk
                });
                const Dk = Qk.findForParent(jk.parentElement, Ak),
                  bk = Dk && !Yk.has(Dk.container) ? Dk : null;
                (bk ? QR(Lk) : wR(Lk, rk)) && kk.push({
                  key: rR(jk),
                  rect: Lk,
                  panel: tR(Uk, jk),
                  scrollGroup: null !== (Tk = null === bk || void 0 === bk ? void 0 : bk.group) && void 0 !== Tk ? Tk : null,
                  visible: TR(Lk, rk, null === bk || void 0 === bk ? void 0 : bk.box),
                  clip: null !== (ck = null === bk || void 0 === bk ? void 0 : bk.box) && void 0 !== ck ? ck : null,
                  element: jk,
                  kind: Ek,
                  idx: Gk,
                  scrollContainer: null !== (yk = null === bk || void 0 === bk ? void 0 : bk.container) && void 0 !== yk ? yk : null
                })
              }
            }
            for (const [Ak, Ck] of Yk) Ck.holdsOthers = Rk.some((kk => kk.element !== Ak && Ak.contains(kk.element) && !kk.element.closest(qR)));
            const Uk = new Map;
            for (const Ak of kk) Uk.set(Ak.element, Ak);
            return {
              targets: kk,
              byElement: Uk,
              hasCategories: jk,
              probes: Rk,
              scrollers: Yk
            }
          })(), this.observer.disconnect();
          for (const kk of document.querySelectorAll(SR)) this.observer.observe(kk, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(kk) {
        !this.set || kk instanceof Element && ((kk, Rk) => {
          const jk = kk.scrollers.get(Rk);
          if (!jk || jk.holdsOthers || Rk.scrollLeft !== jk.left) return !1;
          const rk = Rk.scrollTop - jk.top;
          if (0 === rk) return !0;
          jk.top = Rk.scrollTop;
          for (const Yk of jk.probes) Yk.rect.top -= rk;
          for (const Yk of jk.targets) Yk.rect.top -= rk, Yk.visible = TR(Yk.rect, jk.viewport, jk.box);
          return !0
        })(this.set, kk) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((kk => {
          return Rk = kk.rect, jk = kk.element.getBoundingClientRect(), !(Rk.left === jk.left && Rk.top === jk.top && Rk.width === jk.width && Rk.height === jk.height);
          var Rk, jk
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Qj = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Gk.v.map((kk => [kk, (0, Lk.b)(Gk.x)]))), this.stickRepeat = new Gk.b((0, Lk.b)(Gk.bb)), this.pageUpTimer = (0, Lk.b)(Gk.W), this.pageDownTimer = (0, Lk.b)(Gk.W), this.stickGate = new lk, this.pointer = null, this.activePress = null, this.dropLatch = new NR, this.scroller = new PR, this.scrollStickClick = new uR, this.hover = new sR, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new sk, this.targets = new Yj, this.hasCategories = !1, this.wasShowing = !1, this.state = vR.d, this.isActive = () => (0, Ok.h)(), this.isShowing = () => "inventory" === Ak.b.getActiveConsumerName() && (0, Ek.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Ok.g)()), (0, Ok.h)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var kk;
            this.reopenSlotIdx = null !== (kk = this.focused ? ZR(this.focused).idx : null) && void 0 !== kk ? kk : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Ok.r)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = kk => {
            (0, Tk.unstable_batchedUpdates)((() => {
              this.frame(kk)
            }))
          }, this.shouldBlockRealPointer = kk => kk.isTrusted && !(0, bk.n)(kk) && this.isShowing(), this.noteRealPointer = kk => {
            kk instanceof MouseEvent && kk.isTrusted && !(0, bk.n)(kk) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = kk.clientX, this.lastRealPointer.y = kk.clientY)
          }, this.wakePressActs = kk => {
            var Rk;
            return kk === (0, Uk.k)("inventoryClose") ? !(null !== (Rk = (0, Ok.g)()) && void 0 !== Rk && Rk.isHolding()) : !(kk !== (0, Uk.k)("inventory") || !Rj()) || ((0, Gk.A)(kk) ? this.isNavButton(kk) : MR.some((Rk => (0, Uk.k)(Rk) === kk)))
          }
        }
        frame(kk) {
          var Rk, jk, rk, Yk, Qk;
          const wk = (0, Ok.g)();
          if (!(0, Ek.l)()) return void(this.wasShowing && (this.endInteraction(wk), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), kk.wokeDevice && this.focusWakePointer(!(null === wk || void 0 === wk || !wk.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Ck.j)().inventoryNavigation || this.pointer || this.engagePointer();
          const Tk = performance.now();
          this.handleNavigation(kk, Tk), this.handlePanels(kk), this.handlePaging(kk, Tk), this.handleScroll(kk), this.handleButtons(kk, Tk, wk), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const ck = this.ensureFocus(),
            yk = this.focusContext(wk);
          this.ring.show(ck);
          const Ak = "slot" === yk.kind ? yk.idx : null,
            Gk = null !== (Rk = null === (jk = yk.actionElement) || void 0 === jk ? void 0 : jk.querySelector(".DoCraftItem")) && void 0 !== Rk ? Rk : yk.actionElement;
          this.pointer ? (this.hover.sync(wk, Ak, Gk, ((kk, Rk) => {
            const jk = Rk ? VR() : 0;
            return {
              clientX: kk.x - jk,
              clientY: kk.y - jk
            }
          })(this.pointer, yk.holding), yk.holding), hk.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: kk.isHeld((0, Uk.k)("inventoryPrimary"))
          })) : ck && this.focused && this.hover.sync(wk, Ak, Gk, ((kk, Rk) => {
            if (!Rk) return {
              clientX: kk.left + kk.width - 10,
              clientY: kk.top + kk.height / 2 - 10
            };
            const jk = VR();
            return {
              clientX: kk.left + kk.width / 2 - jk,
              clientY: kk.top + kk.height / 2 - jk
            }
          })(ck, yk.holding), yk.holding), this.publishState({
            showing: !0,
            kind: yk.kind,
            holding: yk.holding,
            slotHasItem: yk.slotHasItem,
            pressHints: null !== (rk = null === (Yk = yk.press) || void 0 === Yk ? void 0 : Yk.hints) && void 0 !== rk ? rk : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && JR(this.focusTarget),
            openButtonCloses: Rj(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === yk.kind && !(null === (Qk = yk.actionElement) || void 0 === Qk || !Qk.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(kk) {
          var Rk;
          const jk = (0, Ek.c)();
          if (!jk) return;
          this.targets.revalidate();
          const rk = this.getTargets().targets;
          this.setFocus(null !== (Rk = IR(jk, rk)) && void 0 !== Rk ? Rk : kk ? DR(jk, rk, (kk => {
            let {
              rect: Rk
            } = kk;
            const rk = Math.max(Rk.left - jk.x, 0, jk.x - (Rk.left + Rk.width)),
              Yk = Math.max(Rk.top - jk.y, 0, jk.y - (Rk.top + Rk.height));
            return Math.hypot(rk, Yk) <= Math.min(Rk.width, Rk.height) / 2
          })) : null, !1), "cursor" === (0, Ck.j)().inventoryNavigation && (this.pointer = {
            x: jk.x,
            y: jk.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const kk = this.lastRealPointer;
          if (!kk || "keyboardMouse" !== ck.c.get("activeInputDevice")) return;
          const Rk = document.elementFromPoint(kk.x, kk.y);
          Rk && (0, Pk.n)(null, Rk, kk)
        }
        endInteraction(kk) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Rk of this.dpadTimers.values()) Rk.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(kk), this.ring.hide(), this.releasePointer(), this.publishState(vR.d)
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
          if (null === kk || void 0 === kk || !kk.isConnected || !kk.closest(SR)) return null;
          const Rk = kk.getBoundingClientRect();
          return Rk.width > 0 && Rk.height > 0 ? {
            left: Rk.left,
            top: Rk.top,
            width: Rk.width,
            height: Rk.height
          } : null
        }
        ensureFocus() {
          const kk = this.readFocusRect();
          if (kk || this.pointer) return kk;
          const {
            targets: Rk,
            byElement: jk
          } = this.getTargets();
          let rk = null,
            Yk = !1;
          if (this.lastRect) rk = DR(cR(this.lastRect), Rk);
          else {
            var Qk, wk;
            const kk = ((kk, Rk) => {
                const jk = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return jk ? rj(kk.filter((kk => jk.contains(kk.element))), Rk) : null
              })(Rk, (0, Ok.g)()),
              Tk = Rk.find((kk => null !== kk.idx && kk.idx === this.reopenSlotIdx)),
              ck = document.querySelector(gR);
            Yk = null !== kk || void 0 !== Tk, rk = null !== (Qk = null !== (wk = null !== kk && void 0 !== kk ? kk : Tk) && void 0 !== wk ? wk : ck && jk.get(ck)) && void 0 !== Qk ? Qk : dR(Rk)
          }
          return this.setFocus(rk, Yk), this.lastRect
        }
        setFocus(kk) {
          let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          kk && (this.focused = kk.element, this.focusTarget = kk, this.panelMemory.set(kk.panel, kk.element), Rk && kk.scrollContainer && ((kk, Rk) => {
            const jk = kk.getBoundingClientRect(),
              rk = Xk(Rk),
              Yk = Rk.scrollTop;
            return jk.top < rk.top ? Rk.scrollTop -= rk.top - jk.top : jk.bottom > rk.bottom && (Rk.scrollTop += jk.bottom - rk.bottom), Rk.scrollTop !== Yk
          })(kk.element, kk.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Ck.j)().inventoryNavigation) {
              if (this.lastRect) {
                const kk = cR(this.lastRect);
                this.pointer = {
                  x: kk.x,
                  y: kk.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const kk = this.lastRect ? cR(this.lastRect) : {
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
          const Rk = IR(this.pointer, this.getTargets().targets);
          this.focusTarget = Rk, (null === Rk || void 0 === Rk ? void 0 : Rk.element) !== this.focused && (this.focused = null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.element) && void 0 !== kk ? kk : null, Rk && (this.panelMemory.set(Rk.panel, Rk.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(kk, Rk) {
          const jk = this.focusTarget,
            rk = jk && (0, Ck.j)().cursorMagnetism ? cR(bR(jk)) : null;
          this.pointer = Sk(this.pointer, {
            stick: kk.leftStick,
            moveDeadzone: (0, Ck.j)().moveDeadzone,
            dpad: Rk,
            dtMs: kk.dtMs,
            cursorSpeedPercent: (0, Ck.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: rk
            }
          })
        }
        move(kk) {
          this.targets.revalidate();
          const Rk = this.currentTarget();
          Rk && this.setFocus(LR(Rk, this.getTargets().targets, kk))
        }
        step(kk) {
          const Rk = this.pointer;
          if (Rk && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((kk, Rk, jk) => {
            var rk;
            const Yk = {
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
            return null !== (rk = LR(Yk, Rk, jk)) && void 0 !== rk ? rk : DR(kk, Rk)
          })(Rk, this.getTargets().targets, kk));
          this.move(kk)
        }
        isNavButton(kk) {
          return !OR.some((Rk => (0, Uk.k)(Rk) === kk)) && !(kk === (0, Uk.k)("inventory") && Rj())
        }
        handleNavigation(kk, Rk) {
          const jk = (0, Ck.j)().inventoryNavigation,
            rk = {
              x: 0,
              y: 0
            };
          let Yk = null;
          for (const ck of Gk.v) {
            const Qk = this.isNavButton(ck) && kk.isHeld(ck);
            Qk && (rk.x += eR[ck].x, rk.y += eR[ck].y), this.dpadTimers.get(ck).update(Qk, Rk) && "cursor" !== jk && (Yk ??= ck)
          }
          const Qk = this.stickGate.update(kk.leftStick, (0, Ck.j)().moveDeadzone);
          if (Yk && (this.step(Yk), this.stickGate.lock()), "slot" !== jk) {
            const Rk = ((kk, Rk, jk, rk) => "hybrid" !== kk ? "cursor" === kk : !rk && (Rk || jk))(jk, null !== this.pointer, Qk, null !== Yk);
            return Rk && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(kk, "cursor" === jk ? rk : {
              x: 0,
              y: 0
            }))
          }
          const wk = (0, Gk.f)(kk.leftStick, (0, Ck.j)().moveDeadzone),
            Tk = this.stickRepeat.update(Qk ? (0, Gk.cb)(wk) : null, Rk);
          Tk && this.move(Tk)
        }
        applyCategoryPlace() {
          const kk = this.placeAfterCategory;
          if (!kk) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Rk = DR(cR(kk.rect), this.getTargets().targets, (Rk => Rk.scrollGroup === kk.scrollGroup));
          this.setFocus(Rk, !1)
        }
        applyFocusRequest() {
          const kk = (0, Ok.r)();
          kk && (this.targets.invalidate(), this.setFocus((0, Ok.d)(this.getTargets().targets, kk)))
        }
        handlePanels(kk) {
          var Rk, jk, rk;
          const Yk = kk.wasPressed((0, Uk.k)("inventoryPanelPrevious")),
            Qk = kk.wasPressed((0, Uk.k)("inventoryPanelNext"));
          if (!Yk && !Qk) return;
          const {
            targets: wk
          } = this.getTargets(), Tk = (ck = ((kk, Rk) => {
            const jk = [];
            for (const Yk of kk) Yk.visible && !jk.includes(Yk.panel) && jk.push(Yk.panel);
            const rk = kk => {
              const rk = Rk.indexOf(kk);
              return -1 === rk ? Rk.length + jk.indexOf(kk) : rk
            };
            return jk.sort(((kk, Rk) => rk(kk) - rk(Rk)))
          })(wk, aR), yk = null !== (Rk = null === (jk = this.focusTarget) || void 0 === jk ? void 0 : jk.panel) && void 0 !== Rk ? Rk : null, Ak = Qk ? 1 : -1, 0 === ck.length ? null : ck[yR(null === yk ? -1 : ck.indexOf(yk), ck.length, Ak)]);
          var ck, yk, Ak;
          if (null === Tk) return;
          const Ck = this.panelMemory.get(Tk),
            Ek = wk.filter((kk => kk.panel === Tk)),
            Gk = null !== (rk = Ek.find((kk => kk.element === Ck && kk.visible))) && void 0 !== rk ? rk : rj(Ek, (0, Ok.g)());
          this.setFocus(Gk)
        }
        handlePaging(kk, Rk) {
          const jk = (0, Uk.k)("menuPageUp"),
            rk = (0, Uk.k)("menuPageDown"),
            Yk = this.pageUpTimer.update(kk.isHeld(jk), Rk),
            Qk = this.pageDownTimer.update(kk.isHeld(rk), Rk);
          if (!Yk && !Qk) return;
          const wk = Qk ? 1 : -1;
          if (!kk.wasPressed(Qk ? rk : jk) && this.hasCategories) return;
          if ((kk => {
              const Rk = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Rk.length) return !1;
              const jk = Rk.findIndex((kk => kk.classList.contains("Selected"))),
                rk = Rk[yR(jk, Rk.length, kk)];
              return (0, Pk.k)(rk, (0, Pk.A)(rk)), !0
            })(wk)) {
            var Tk, ck;
            this.targets.invalidate();
            const kk = null !== (Tk = null === (ck = this.focusTarget) || void 0 === ck ? void 0 : ck.scrollGroup) && void 0 !== Tk ? Tk : null,
              Rk = this.readFocusRect();
            return void(this.placeAfterCategory = null !== kk && Rk && !this.pointer ? {
              rect: Rk,
              scrollGroup: kk
            } : null)
          }
          const {
            targets: yk
          } = this.getTargets(), Ak = this.currentTarget(), Ck = Ak && JR(Ak) ? Ak : yk.find((kk => JR(kk) && kk.visible));
          if (!Ck) return;
          const Ek = ((kk, Rk, jk, rk) => {
            if (null === kk.scrollGroup) return null;
            const Yk = cR(kk.rect),
              Qk = Yk.x,
              wk = Yk.y + ("Down" === jk ? rk : -rk);
            let Tk = null,
              ck = 1 / 0;
            for (const yk of Rk) {
              if (yk.scrollGroup !== kk.scrollGroup || yk.key === kk.key) continue;
              const Rk = cR(yk.rect);
              if ("Down" === jk ? Rk.y <= Yk.y : Rk.y >= Yk.y) continue;
              const rk = Math.hypot(Rk.x - Qk, Rk.y - wk);
              rk < ck && (Tk = yk, ck = rk)
            }
            return Tk
          })(Ck, yk, wk > 0 ? "Down" : "Up", Ck.scrollContainer.clientHeight);
          this.setFocus(null !== Ek && void 0 !== Ek ? Ek : Ck)
        }
        handleScroll(kk) {
          var Rk, jk, rk, Yk, Qk, wk;
          if (!this.scroller.isScrolling(kk.rightStick)) return void this.scroller.reset();
          const {
            targets: Tk
          } = this.getTargets(), ck = this.pointer, yk = !ck && this.focusTarget && JR(this.focusTarget) ? this.focusTarget.scrollContainer : null, Uk = ck && (null === (Rk = Tk.find((kk => kk.clip && BR(kk.clip, ck)))) || void 0 === Rk ? void 0 : Rk.scrollContainer), Ak = null !== (jk = null !== (rk = null !== (Yk = this.scroller.current()) && void 0 !== Yk ? Yk : Uk) && void 0 !== rk ? rk : yk) && void 0 !== jk ? jk : null === (Qk = Tk.find(JR)) || void 0 === Qk ? void 0 : Qk.scrollContainer;
          if (!Ak || !this.scroller.step(Ak, kk.rightStick, kk.dtMs)) return;
          this.targets.scrolled(Ak);
          const Ck = ck || (null === (wk = this.focusTarget) || void 0 === wk ? void 0 : wk.scrollContainer) !== Ak ? null : this.readFocusRect();
          if (!Ck) return;
          const Ek = Xk(Ak),
            Gk = cR(Ck);
          if (Gk.y < Ek.top || Gk.y > Ek.bottom) {
            const kk = this.focusTarget.scrollGroup,
              Rk = DR(Gk, this.getTargets().targets, (Rk => Rk.scrollGroup === kk));
            this.setFocus(Rk, !1)
          }
        }
        focusContext(kk) {
          const {
            kind: Rk,
            idx: jk
          } = this.focused ? ZR(this.focused) : {
            kind: null,
            idx: null
          }, rk = this.focused ? FR(this.focused) : null, Yk = rk ? (0, mR.e)(rk) : null;
          return {
            kind: Rk,
            idx: jk,
            actionElement: rk,
            press: Yk,
            hasPress: null !== Yk,
            hasBack: !(null === Yk || void 0 === Yk || !Yk.back),
            holding: kk.isHolding(),
            slotHasItem: null !== jk && kk.hasItemAt(jk)
          }
        }
        handleButtons(kk, Rk, jk) {
          var rk, Yk;
          if (!this.activePress || kk.isHeld(this.activePress.button) && (rk = this.activePress.target, Yk = this.focused, null !== rk.recipe ? HR(Yk).recipe === rk.recipe : Yk === rk.element) || this.releasePress(), this.scrollStickClick.update(kk.rightStick, Rk), !this.handleHotbarPick(kk, jk)) {
            for (const [rk, Yk] of WR) {
              const Qk = (0, Uk.k)(Yk);
              if (!kk.wasPressed(Qk) || "openButton" === rk && !Rj()) continue;
              if ("RS" === Qk && !this.scrollStickClick.allowsClick(Rk)) continue;
              const wk = this.focusContext(jk),
                Tk = ek(rk, wk);
              Tk && this.runIntent(Tk, wk, Qk, jk)
            }
            this.handleDrop(kk, Rk, jk)
          }
        }
        handleHotbarPick(kk, Rk) {
          const jk = this.hotbarPick;
          if (!jk) return !1;
          const rk = kk.wasPressed((0, Uk.k)("inventoryPrimary")) || kk.wasPressed((0, Uk.k)("inventoryHotbarSwap"));
          if (!rk && !kk.wasPressed((0, Uk.k)("inventoryClose")) && !Rk.isHolding()) return !(kk.wasPressed((0, Uk.k)("inventory")) && Rj());
          const Yk = this.focusTarget;
          rk && "hotbar" === (null === Yk || void 0 === Yk ? void 0 : Yk.panel) && null !== Yk.idx && Yk.idx !== jk.idx && (Rk.swapWithHotbar(Yk.idx, jk.idx), this.afterAction()), this.hotbarPick = null;
          const Qk = jk.element.isConnected ? this.getTargets().byElement.get(jk.element) : void 0;
          return Qk && this.setFocus(Qk), !0
        }
        startHotbarPick(kk) {
          var Rk;
          const {
            targets: jk,
            byElement: rk
          } = this.getTargets(), Yk = document.querySelector(gR), Qk = null !== (Rk = Yk && rk.get(Yk)) && void 0 !== Rk ? Rk : jk.find((kk => "hotbar" === kk.panel));
          Qk && this.focused && (this.hotbarPick = {
            idx: kk,
            element: this.focused
          }, this.setFocus(Qk))
        }
        focusKey() {
          return this.focused ? rR(this.focused) : null
        }
        handleDrop(kk, Rk, jk) {
          const rk = (0, Uk.k)("inventoryDrop");
          if (kk.wasPressed(rk)) {
            const kk = (Yk = this.focusContext(jk)).holding ? {
              kind: "held"
            } : "slot" === Yk.kind && Yk.slotHasItem && null !== Yk.idx ? {
              kind: "slot",
              idx: Yk.idx
            } : null;
            return void(kk && (this.dropFrom(kk, !1, jk), this.dropLatch.press(kk, this.focusKey(), Rk, Dk.b[(0, Ck.j)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Yk;
          const Qk = this.dropLatch.update(kk.isHeld(rk), this.focusKey(), Rk);
          Qk && ((kk, Rk, jk) => "held" === kk.kind ? Rk : !Rk && jk(kk.idx))(Qk, jk.isHolding(), jk.hasItemAt) && (this.dropFrom(Qk, !0, jk), this.afterAction())
        }
        dropFrom(kk, Rk, jk) {
          "held" === kk.kind ? jk.dropHeld(Rk, this.slotPoint()) : jk.dropSlot(kk.idx, Rk)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (kk => {
            const Rk = cR(kk);
            return {
              clientX: Rk.x,
              clientY: Rk.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(kk, Rk, jk, rk) {
          const Yk = Rk.idx,
            Qk = Rk.actionElement;
          switch (Qk && jj.has(kk) && (0, bk.s)(Qk), kk) {
            case "slotPrimary":
              rk.primary(Yk, this.slotPoint());
              break;
            case "slotSecondary":
              rk.secondary(Yk, this.slotPoint());
              break;
            case "slotQuickMove":
              rk.quickMove(Yk, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Yk);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Rk.press, "pressPrimary" === kk ? "primary" : "secondary", jk);
              break;
            case "click":
              (0, Pk.k)(Qk, (0, Pk.A)(Qk));
              break;
            case "openKeyboard":
              (0, Pk.Q)(Qk) && (0, Pk.M)(Qk);
              break;
            case "pressBack":
              Rk.press.back();
              break;
            case "cancel":
              rk.cancel();
              break;
            case "close":
              return this.releasePress(), void rk.close()
          }
          this.afterAction()
        }
        startPress(kk, Rk, jk) {
          this.releasePress(), kk.press(Rk) && (this.activePress = {
            handlers: kk,
            button: jk,
            target: HR(this.focused)
          })
        }
        releasePress() {
          var kk, Rk, jk;
          null === (kk = this.activePress) || void 0 === kk || null === (Rk = (jk = kk.handlers).release) || void 0 === Rk || Rk.call(jk), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(kk) {
          ((kk, Rk) => {
            var jk, rk, Yk, Qk, wk, Tk;
            return kk.showing === Rk.showing && kk.kind === Rk.kind && kk.holding === Rk.holding && kk.slotHasItem === Rk.slotHasItem && (null === (jk = kk.pressHints) || void 0 === jk ? void 0 : jk.primary) === (null === (rk = Rk.pressHints) || void 0 === rk ? void 0 : rk.primary) && (null === (Yk = kk.pressHints) || void 0 === Yk ? void 0 : Yk.secondary) === (null === (Qk = Rk.pressHints) || void 0 === Qk ? void 0 : Qk.secondary) && (null === (wk = kk.pressHints) || void 0 === wk ? void 0 : wk.back) === (null === (Tk = Rk.pressHints) || void 0 === Tk ? void 0 : Tk.back) && kk.hasCategories === Rk.hasCategories && kk.hasList === Rk.hasList && kk.openButtonCloses === Rk.openButtonCloses && kk.steppingSlots === Rk.steppingSlots && kk.hotbarPicking === Rk.hotbarPicking && kk.quickMoveToHotbar === Rk.quickMoveToHotbar && kk.dropStackHold === Rk.dropStackHold
          })(kk, this.state) || (this.state = kk, yk.l.EA(vR.g, kk))
        }
      },
      wj = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Tj = jk(12547),
      cj = jk(460),
      yj = jk(2194),
      Uj = jk(1386),
      Aj = jk(1397),
      Cj = jk(2633),
      Ej = jk(12554),
      Gj = jk(4343),
      Lj = jk(11985);
    const Dj = "[data-pad-secondary]",
      bj = kk => kk instanceof HTMLElement && (0, Mk.v)(kk) && !(0, Mk.D)(kk),
      Bj = kk => {
        const Rk = kk.querySelector(Dj);
        if (Rk && bj(Rk)) return Rk;
        for (const Yk of null !== (jk = null === (rk = kk.parentElement) || void 0 === rk ? void 0 : rk.children) && void 0 !== jk ? jk : []) {
          var jk, rk;
          if (Yk !== kk && Yk.matches(Dj) && bj(Yk)) return Yk
        }
        return null
      },
      Ij = (kk, Rk, jk, rk) => Math.max(0, Math.max(kk, jk) - Math.min(Rk, rk)),
      dj = (kk, Rk, jk, rk) => Math.max(0, Math.min(Rk, rk) - Math.max(kk, jk)),
      lj = (kk, Rk, jk) => {
        const rk = (kk.left + kk.right) / 2,
          Yk = (kk.top + kk.bottom) / 2,
          Qk = (Rk.left + Rk.right) / 2,
          wk = (Rk.top + Rk.bottom) / 2;
        if ("Left" === jk || "Right" === jk) {
          const Tk = "Right" === jk ? 1 : -1;
          return {
            forwardGap: "Right" === jk ? Rk.left - kk.right : kk.left - Rk.right,
            centreForward: (Qk - rk) * Tk,
            sidewaysGap: Ij(kk.top, kk.bottom, Rk.top, Rk.bottom),
            sidewaysOverlap: dj(kk.top, kk.bottom, Rk.top, Rk.bottom),
            centreSideways: Math.abs(wk - Yk),
            startSideways: Math.abs(Rk.top - kk.top),
            fromSidewaysSize: kk.bottom - kk.top,
            toSidewaysSize: Rk.bottom - Rk.top,
            toLength: Rk.right - Rk.left
          }
        }
        const Tk = "Down" === jk ? 1 : -1;
        return {
          forwardGap: "Down" === jk ? Rk.top - kk.bottom : kk.top - Rk.bottom,
          centreForward: (wk - Yk) * Tk,
          sidewaysGap: Ij(kk.left, kk.right, Rk.left, Rk.right),
          sidewaysOverlap: dj(kk.left, kk.right, Rk.left, Rk.right),
          centreSideways: Math.abs(Qk - rk),
          startSideways: Math.abs(Rk.left - kk.left),
          fromSidewaysSize: kk.right - kk.left,
          toSidewaysSize: Rk.right - Rk.left,
          toLength: Rk.bottom - Rk.top
        }
      },
      Sj = kk => kk.centreForward > .5 && kk.forwardGap >= -kk.toLength / 2,
      qj = kk => {
        const Rk = kk.sidewaysOverlap > 0 ? 0 : 2 * kk.fromSidewaysSize,
          jk = kk.fromSidewaysSize > 1.5 * kk.toSidewaysSize ? kk.startSideways : kk.centreSideways;
        return Math.max(0, kk.forwardGap) + 3 * kk.sidewaysGap + Rk + .1 * jk
      },
      nj = (kk, Rk) => dj(kk.top, kk.bottom, Rk.top, Rk.bottom) > 0 || Rk.bottom - Rk.top > Rk.right - Rk.left,
      Kj = (kk, Rk, jk, rk, Yk, Qk) => {
        const wk = Yk ? pj(kk, Rk, jk, Yk) : new Set,
          Tk = Fj(kk, Rk, jk, wk);
        return Tk < 0 && wk.size > 0 && Qk ? aj(kk, Rk, jk, Qk) : rk && Tk >= 0 ? zj(kk, Rk, jk, rk, Tk, wk) : Tk
      },
      aj = (kk, Rk, jk, rk) => {
        const Yk = new Set,
          Qk = Fj(kk, Rk, "Up", Yk) >= 0,
          wk = Fj(kk, Rk, "Down", Yk) >= 0,
          Tk = new Set;
        return Rk.forEach(((Rk, jk) => {
          const Yk = Rk.top + Rk.bottom < kk.top + kk.bottom;
          rk[jk] && !(Yk ? Qk : wk) || Tk.add(jk)
        })), Fj(kk, Rk, jk, Tk)
      },
      pj = (kk, Rk, jk, rk) => {
        const Yk = new Set;
        return "Left" !== jk && "Right" !== jk || Rk.forEach(((Rk, jk) => {
          rk[jk] && dj(kk.top, kk.bottom, Rk.top, Rk.bottom) <= 0 && Yk.add(jk)
        })), Yk
      },
      zj = (kk, Rk, jk, rk, Yk, Qk) => {
        const wk = lj(kk, Rk[Yk], jk).forwardGap;
        let Tk = Yk,
          ck = rk[Yk],
          yk = 1 / 0;
        return Rk.forEach(((Rk, Uk) => {
          const Ak = rk[Uk];
          if (Qk.has(Uk) || Ak < ck || Ak === ck && Tk === Yk) return;
          const Ck = lj(kk, Rk, jk);
          if (!Sj(Ck) || Ck.forwardGap < 0 || Ck.forwardGap >= wk) return;
          const Ek = qj(Ck);
          (Ak > ck || Ek < yk) && (Tk = Uk, ck = Ak, yk = Ek)
        })), Tk
      },
      Fj = (kk, Rk, jk, rk) => {
        let Yk = -1,
          Qk = 1 / 0;
        if (Rk.forEach(((Rk, wk) => {
            const Tk = ((kk, Rk, jk) => {
              const rk = lj(kk, Rk, jk);
              if (!Sj(rk)) return null;
              const Yk = Math.max(0, rk.forwardGap);
              return rk.sidewaysOverlap <= 0 && rk.sidewaysGap > 2 * (Yk + 1) ? null : qj(rk)
            })(kk, Rk, jk);
            null !== Tk && Tk < Qk && !rk.has(wk) && (Qk = Tk, Yk = wk)
          })), Yk < 0) return -1;
        const wk = Rk[Yk],
          Tk = lj(kk, wk, jk).forwardGap;
        let ck = Tk,
          yk = Yk;
        return Rk.forEach(((Rk, Qk) => {
          if (Qk === Yk || rk.has(Qk) || !((kk, Rk, jk) => {
              const rk = "Left" === jk || "Right" === jk,
                Yk = rk ? dj(kk.top, kk.bottom, Rk.top, Rk.bottom) : dj(kk.left, kk.right, Rk.left, Rk.right),
                Qk = rk ? Math.min(kk.bottom - kk.top, Rk.bottom - Rk.top) : Math.min(kk.right - kk.left, Rk.right - Rk.left);
              return Yk > 0 && Yk >= Qk / 2
            })(Rk, wk, jk)) return;
          const Uk = lj(kk, Rk, jk);
          Sj(Uk) && Uk.forwardGap + Uk.toLength <= Tk + 1 && Uk.forwardGap < ck && (ck = Uk.forwardGap, yk = Qk)
        })), yk
      },
      Hj = (kk, Rk) => {
        let jk = -1,
          rk = 1 / 0;
        return Rk.forEach(((Rk, Yk) => {
          const Qk = Math.max(Rk.left - kk.x, 0, kk.x - Rk.right),
            wk = Math.max(Rk.top - kk.y, 0, kk.y - Rk.bottom),
            Tk = Math.hypot(Qk, wk);
          Tk < rk && (rk = Tk, jk = Yk)
        })), jk
      },
      Zj = (kk, Rk) => {
        const jk = Math.min(kk.bottom - kk.top, Rk.bottom - Rk.top) / 2;
        return Math.abs(kk.top - Rk.top) > jk ? kk.top - Rk.top : kk.left - Rk.left
      },
      oj = kk => {
        let Rk = -1;
        for (let jk = 0; jk < kk.length; jk++)(Rk < 0 || Zj(kk[jk], kk[Rk]) < 0) && (Rk = jk);
        return Rk
      };
    var tj = jk(2310),
      Xj = jk(12561),
      xj = jk(12569);
    const Jj = kk => {
        if ("death" !== kk || "inGame" !== ck.c.get("gameState") || "off" === (0, Ck.j)().quickChat || null === (0, tj.d)()) return !1;
        const Rk = (0, Uk.k)("chat");
        return Rk !== (0, Uk.k)("menuConfirm") && Rk !== (0, Uk.k)("menuBack")
      },
      Nj = new Xj.c;
    var vj = jk(6651),
      fj = jk(12575),
      ij = jk(12577);
    const Vj = kk => {
        let Rk = null;
        for (const jk of kk.querySelectorAll("[data-pad-tabs]"))(0, Mk.v)(jk) && (!Rk || Number(jk.dataset.padTabs) < Number(Rk.dataset.padTabs)) && (Rk = jk);
        return Rk
      },
      sj = (kk, Rk, jk, rk) => {
        kk.focusWhenFound((() => {
          const Yk = kk.pickInitial(Rk);
          if (Yk && !jk.has(Yk) && (null === rk || void 0 === rk || !rk.contains(Yk))) return Yk;
          const Qk = ((kk, Rk) => {
              const jk = Rk => kk.getEnabledCandidates(Rk).filter((kk => !kk.closest("[data-pad-tabs]")));
              for (const rk of (0, Mk.j)(Rk)) {
                const kk = jk(rk);
                if (kk.length > 0) return kk
              }
              return jk(Rk)
            })(kk, Rk).filter((kk => !jk.has(kk))),
            wk = oj(Qk.map((kk => kk.getBoundingClientRect())));
          return wk >= 0 ? Qk[wk] : null
        }), 3e3)
      },
      uj = (kk, Rk, jk, rk) => {
        var Yk;
        const Qk = ((kk, Rk) => {
          if (0 === kk.length) return null;
          const jk = kk.findIndex((kk => "true" === kk.dataset.padSelected));
          return jk < 0 ? Rk > 0 ? kk[0] : kk[kk.length - 1] : kk[(jk + Rk + kk.length) % kk.length]
        })([...jk.querySelectorAll("[data-pad-tab]")].filter((kk => (0, Mk.v)(kk) && !(0, Mk.D)(kk))), rk);
        if (!Qk) return;
        const wk = null !== (Yk = null === kk || void 0 === kk ? void 0 : kk.getFocused()) && void 0 !== Yk ? Yk : null,
          Tk = !(null === wk || void 0 === wk || !wk.isConnected) && jk.contains(wk),
          ck = kk && !Tk ? new Set(kk.getEnabledCandidates(Rk)) : null;
        (0, Pk.c)(Qk), kk && (ck ? sj(kk, Rk, ck, jk) : kk.setFocus(Qk, {
          byUser: !0
        }))
      },
      Pj = kk => {
        var Rk;
        const jk = Xk(null !== (Rk = pk(kk, "x")) && void 0 !== Rk ? Rk : kk),
          rk = (0, Mk.h)(kk).filter((kk => !(0, Mk.D)(kk))),
          Yk = rk.filter((kk => xk(kk.getBoundingClientRect(), jk)));
        return (Yk.length > 0 ? Yk : rk).sort(((kk, Rk) => Zj(kk.getBoundingClientRect(), Rk.getBoundingClientRect())))
      },
      mj = (kk, Rk, jk) => {
        const rk = [...Rk.querySelectorAll("[data-pad-row]")].filter(Mk.v),
          Yk = kk.getFocused(),
          Qk = Yk ? rk.findIndex((kk => kk.contains(Yk))) : -1;
        let wk = 0,
          Tk = jk > 0 ? 0 : rk.length - 1;
        if (Qk >= 0 && Yk) wk = Math.max(0, Pj(rk[Qk]).indexOf(Yk)), Tk = Qk + jk;
        else if (Yk) {
          const kk = Yk.getBoundingClientRect(),
            Rk = rk.map((Rk => {
              const rk = Rk.getBoundingClientRect();
              return jk > 0 ? rk.top >= kk.top : rk.bottom <= kk.bottom
            }));
          Tk = jk > 0 ? Rk.indexOf(!0) : Rk.lastIndexOf(!0)
        }
        for (let ck = Tk; ck >= 0 && ck < rk.length; ck += jk) {
          const Rk = Pj(rk[ck]);
          if (Rk.length > 0) return void kk.setFocus(Rk[Math.min(wk, Rk.length - 1)], {
            byUser: !0
          })
        }
      },
      hj = (kk, Rk, jk) => {
        var rk, Yk;
        const Qk = null !== (rk = null === kk || void 0 === kk ? void 0 : kk.getFocused()) && void 0 !== rk ? rk : null,
          wk = null !== Qk && void 0 !== Qk && Qk.closest("[data-pad-row]") ? "x" : "y",
          Tk = null !== (Yk = Qk ? pk(Qk, wk, Rk) : null) && void 0 !== Yk ? Yk : Fk(Rk, wk);
        if (!Tk) return;
        const ck = Qk ? (0, Pk.A)(Qk) : null;
        if (tk(Tk, wk, jk * ("y" === wk ? Tk.clientHeight : Tk.clientWidth) * .85), !kk || !ck) return;
        const yk = Xk(Tk),
          Uk = kk.getEnabledCandidates(Rk).filter((kk => Tk.contains(kk) && xk(kk.getBoundingClientRect(), yk))),
          Ak = Hj(ck, Uk.map((kk => kk.getBoundingClientRect())));
        Ak >= 0 && kk.setFocus(Uk[Ak], {
          scroll: !1,
          byUser: !0
        })
      };
    let gj = null;
    const ej = (kk, Rk) => {
        var jk, rk;
        const Yk = Rk.querySelector("[data-pad-friends-column]"),
          Qk = kk.getFocused();
        if (!Yk || !Qk || !Yk.contains(Qk)) return !1;
        const wk = kk.getEnabledCandidates(Rk).filter((kk => !Yk.contains(kk))),
          Tk = Hj((0, Pk.A)(Qk), wk.map((kk => kk.getBoundingClientRect()))),
          ck = null === (jk = gj) || void 0 === jk ? void 0 : jk.deref();
        return kk.setFocus(null !== ck && void 0 !== ck && ck.isConnected ? ck : null !== (rk = wk[Tk]) && void 0 !== rk ? rk : null, {
          byUser: !0
        }), !0
      },
      Wj = kk => {
        const Rk = (0, Uk.k)(kk);
        return (0, Gk.A)(Rk) || Lj.t.some((kk => (0, Uk.k)(kk) === Rk)) ? null : Rk
      },
      Oj = (kk, Rk) => {
        const jk = Wj(Rk);
        return null !== jk && kk.wasPressed(jk)
      },
      Mj = () => ((0, Tj.e)(), (0, ij.e)("padMenuShortcut")),
      kr = () => (0, Ej.f)(ck.c.get("gameState"), {
        lobbyLeaderboardInfo: Cj.c.get("lobbyLeaderboardInfo"),
        lobbyManage: Cj.c.get("lobbyManage")
      }),
      Rr = kk => null !== kk.closest(".Dropdown-root") || null !== kk.querySelector(".Dropdown-root.is-open"),
      jr = kk => null !== (0, fj.d)() && "popup" !== kk.layer.kind && !Vj(kk.root) && !Rr(kk.root),
      rr = (0, Lk.b)(Gk.W),
      Yr = (0, Lk.b)(Gk.W),
      Qr = (kk, Rk, jk) => {
        if (((kk, Rk) => {
            const jk = (0, Uk.k)("chat");
            return Jj(Rk) && kk.isHeld(jk) ? "hold" === Nj.update(kk.wasPressed(jk), kk.isHeld(jk), performance.now(), Dk.b[(0, Ck.j)().tapHoldTime].wheelMs) && (Ak.b.consumeButton(jk), yk.l.EA(xj.l), !0) : (Nj.release(), !1)
          })(Rk, jk.layer.kind)) return !0;
        const rk = jk.root;
        for (const [wk, Tk] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Rk.wasPressed((0, Uk.k)(wk))) {
            const Rk = Rr(rk) ? null : Vj(rk);
            if (Rk) uj(kk, rk, Rk, Tk);
            else if (jr(jk)) {
              var Yk;
              const Rk = kk ? new Set(kk.getEnabledCandidates(rk)) : null;
              null !== (Yk = (0, fj.d)()) && void 0 !== Yk && Yk(Tk) && kk && Rk && sj(kk, rk, Rk, null)
            } else kk && mj(kk, rk, Tk);
            return !0
          } for (const [wk, Tk, ck] of [
            ["menuPageUp", -1, rr],
            ["menuPageDown", 1, Yr]
          ]) {
          const jk = (0, Uk.k)(wk);
          if (Rk.wasPressed(jk) && ck.reset(), ck.update(Rk.isHeld(jk), performance.now())) return hj(kk, rk, Tk), !0
        }
        const Qk = "popup" === jk.layer.kind;
        if (Oj(Rk, "pause")) return Qk || (0, yj.z)() && "menu" !== jk.layer.kind || (0, vj.e)(Mj()), !0;
        if (Oj(Rk, "leaderboard")) {
          if ("home" === jk.layer.kind)(kk => {
            const Rk = [...kk.querySelectorAll("[data-pad-notifications]")].find(Mk.v);
            Rk && (0, Pk.c)(Rk)
          })(rk);
          else if (!Qk) {
            const Rk = kr(),
              jk = Rk ? (0, Gj.v)() : null,
              Yk = kk && Rk && null === jk && (0, Aj.j)(Uj.g.stack()) ? new Set(kk.getEnabledCandidates(rk)) : null;
            (0, yj.bb)(Mj(), Rk, jk), kk && Yk && sj(kk, rk, Yk, null)
          }
          return !0
        }
        return !1
      },
      wr = (kk, Rk, jk) => {
        if (Qr(kk, Rk, jk)) return !0;
        const rk = "home" === jk.layer.kind;
        if (Rk.wasPressed((0, Uk.k)("menuSecondary"))) {
          const Rk = kk.getFocused(),
            Yk = Rk ? Bj(Rk) : null;
          if (Yk) return (0, Pk.c)(Yk), !0;
          if (rk) {
            const Rk = jk.root.querySelector("[data-pad-search] input");
            return Rk && (0, Mk.z)(Rk, jk.root) ? (kk.setFocus(Rk, {
              byUser: !0
            }), (0, Pk.c)(Rk)) : ck.c.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!rk || !Oj(Rk, "inventory")) && (((kk, Rk) => {
          var jk, rk;
          const Yk = Rk.querySelector("[data-pad-friends-column]");
          if (!Yk || !(0, Mk.v)(Yk)) return void(0, yj._)((0, ij.e)("padMenuShortcut"), cj.r.SOCIAL);
          if (ej(kk, Rk)) return;
          const Qk = null !== (jk = null === (rk = Yk.querySelector("[data-pad-friends-start]")) || void 0 === rk ? void 0 : rk.getBoundingClientRect().top) && void 0 !== jk ? jk : -1 / 0,
            wk = kk.getEnabledCandidates(Yk),
            Tk = wk.filter((kk => kk.getBoundingClientRect().top >= Qk)),
            ck = Tk.length > 0 ? Tk : wk,
            yk = oj(ck.map((kk => kk.getBoundingClientRect())));
          kk.setFocus(yk >= 0 ? ck[yk] : null, {
            byUser: !0
          })
        })(kk, jk.root), !0)
      },
      Tr = kk => {
        var Rk, jk, rk;
        const Yk = (0, Pk.D)(kk);
        if (null !== Yk) return Yk;
        const Qk = (null !== (Rk = null !== (jk = null !== (rk = kk.getAttribute("aria-label")) && void 0 !== rk ? rk : kk.getAttribute("title")) && void 0 !== jk ? jk : kk.textContent) && void 0 !== Rk ? Rk : "").replace(/\s+/g, " ").trim();
        return Qk ? `${kk.tagName}:${Qk.slice(0,100)}` : null
      };
    class cr {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(kk) {
        const Rk = this.history.indexOf(kk);
        if (Rk >= 0) {
          for (const kk of this.history.splice(Rk + 1)) this.remembered.delete(kk);
          return !0
        }
        return this.remembered.delete(kk), this.history.push(kk), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(kk) {
        this.remembered.delete(kk);
        const Rk = this.history.indexOf(kk);
        Rk >= 0 && this.history.splice(Rk, 1)
      }
      remember(kk, Rk, jk, rk) {
        const Yk = Tr(Rk),
          Qk = (0, Pk.D)(Rk),
          wk = null !== Qk && ((kk, Rk) => {
            let jk = 0;
            for (const rk of kk.querySelectorAll("[data-pad-key], [href]"))
              if ((rk.getAttribute("data-pad-key") === Rk || rk.getAttribute("href") === Rk) && (jk++, jk > 1)) return !0;
            return !1
          })(jk, Qk) ? Math.max(0, this.twins(rk(), Qk).indexOf(Rk)) : 0;
        this.remembered.set(kk, {
          element: new WeakRef(Rk),
          identity: Yk,
          ordinal: wk
        })
      }
      has(kk) {
        return this.remembered.has(kk)
      }
      recall(kk, Rk) {
        var jk, rk;
        const Yk = this.remembered.get(kk);
        if (!Yk) return null;
        const Qk = Yk.element.deref();
        if (Qk && Rk.includes(Qk)) return Qk;
        if (null === Yk.identity) return null;
        const wk = this.twins(Rk, Yk.identity);
        return null !== (jk = null !== (rk = wk[Yk.ordinal]) && void 0 !== rk ? rk : wk[0]) && void 0 !== jk ? jk : null
      }
      twins(kk, Rk) {
        return kk.filter((kk => Tr(kk) === Rk))
      }
    }
    var yr = jk(12584);
    const Ur = () => {
        var kk, Rk;
        return null !== (kk = null === (Rk = (0, yr.d)()) || void 0 === Rk ? void 0 : Rk.root) && void 0 !== kk ? kk : null
      },
      Ar = kk => kk ? {
        ...kk,
        root: Ur()
      } : null;
    let Cr = null,
      Er = null,
      Gr = (0, Ck.j)().menuNavigation,
      Lr = null;
    const Dr = new lk;
    let br = null;
    yk.l.subscribe(Ck.h, (() => {
      const kk = (0, Ck.j)().menuNavigation;
      kk !== Gr && (Gr = kk, Cr = null, Er = null)
    }));
    const Br = () => {
        var kk;
        return null !== (kk = Cr) && void 0 !== kk ? kk : (0, Ck.j)().menuNavigation
      },
      Ir = kk => {
        if (qr()) {
          if (Lr = Ar(kk), "hybrid" === Br()) return Dr.lock(), void(Er = Er ? null : Ur());
          Cr = "focus" === Br() ? "cursor" : "focus"
        }
      },
      dr = () => {
        const kk = Lr;
        return Lr = null, kk
      };
    let lr = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Sr = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const jk = lr.root === kk,
          rk = jk ? lr.firstSeenMs : Rk,
          Yk = lr.has || Rk - rk > 1e3;
        return (!jk || !Yk || Rk - lr.atMs > 250) && (lr = {
          root: kk,
          firstSeenMs: rk,
          atMs: Rk,
          has: (0, Mk.n)(kk)
        }), lr.has
      },
      qr = () => {
        const kk = Ur();
        return null !== kk && Sr(kk)
      },
      nr = () => {
        const kk = (0, yr.d)();
        return Er && (null === kk || void 0 === kk ? void 0 : kk.root) !== Er && (Er = null), (kk => {
          let {
            mode: Rk,
            hasLayer: jk,
            hasCandidates: rk,
            hybridCursorEngaged: Yk
          } = kk;
          return jk ? "cursor" !== Rk && rk() ? "hybrid" === Rk && Yk ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Br(),
          hasLayer: null !== kk,
          hasCandidates: () => null !== kk && Sr(kk.root),
          hybridCursorEngaged: null !== Er
        })
      },
      Kr = () => "hybrid" === Br() && qr(),
      ar = "pad-focused";
    var pr = jk(6994),
      zr = jk(10164);
    const Fr = "[data-pad-destructive]",
      Hr = `${Fr}, [data-pad-back]`,
      Zr = kk => ({
        rect: kk.getBoundingClientRect(),
        destructive: kk.matches(Fr),
        closes: null !== kk.closest("[data-pad-close-button]"),
        unavailable: kk.matches("[data-pad-unavailable]")
      }),
      or = kk => {
        let {
          destructive: Rk,
          closes: jk,
          unavailable: rk
        } = kk;
        return Rk ? jk ? 2 : 3 : rk ? 1 : 0
      },
      tr = kk => {
        let Rk = -1;
        for (let jk = 0; jk < kk.length; jk++) {
          if (Rk < 0) {
            Rk = jk;
            continue
          }
          const rk = kk[jk],
            Yk = kk[Rk];
          or(rk) === or(Yk) ? Zj(rk.rect, Yk.rect) < 0 && (Rk = jk) : or(rk) < or(Yk) && (Rk = jk)
        }
        return Rk
      },
      Xr = "[data-pad-tabs]",
      xr = "[data-pad-tab]",
      Jr = (kk, Rk) => {
        const jk = kk.querySelector(`${xr}[data-pad-selected='true']`);
        return jk && Rk.includes(jk) ? jk : null
      },
      Nr = (kk, Rk) => {
        for (let jk = kk.parentElement; jk && Rk.contains(jk); jk = jk.parentElement)
          for (const Rk of jk.querySelectorAll("[data-pad-tab-panel]"))
            if (!Rk.contains(kk)) return Rk;
        return null
      };
    class vr {
      constructor() {
        this.contentReturn = null
      }
      redirect(kk, Rk, jk, rk) {
        var Yk, Qk;
        const wk = kk.closest(Xr),
          Tk = Rk.closest(Xr);
        var ck;
        if (Tk && Tk !== wk) return wk || (this.contentReturn = new WeakRef(kk)), null !== (ck = Jr(Tk, jk)) && void 0 !== ck ? ck : Rk;
        const yk = wk && !Tk ? Nr(wk, rk) : null;
        if (null === yk || void 0 === yk || !yk.contains(Rk)) return Rk;
        const Uk = null === (Yk = this.contentReturn) || void 0 === Yk ? void 0 : Yk.deref();
        return Uk && yk.contains(Uk) && jk.includes(Uk) ? Uk : null !== (Qk = this.pickRegionStart(yk, pk(Rk, "y", rk), jk)) && void 0 !== Qk ? Qk : Rk
      }
      findTabContent(kk, Rk, jk) {
        const rk = kk.closest(Xr);
        if (!rk || !kk.matches(xr) || rk.contains(Rk)) return null;
        const Yk = Nr(rk, jk);
        return null !== Yk && void 0 !== Yk && Yk.contains(Rk) ? Yk : null
      }
      pickContentStart(kk, Rk, jk) {
        return this.contentReturn = null, this.pickRegionStart(kk, pk(kk, "y", jk), Rk)
      }
      backToStrip(kk, Rk, jk) {
        if (kk.closest(Xr)) return null;
        const rk = Vj(jk);
        for (const Qk of jk.querySelectorAll(Xr)) {
          var Yk;
          if (Number(Qk.dataset.padTabs) <= 1 || Qk === rk) continue;
          const wk = Jr(Qk, Rk);
          if (wk && null !== (Yk = Nr(Qk, jk)) && void 0 !== Yk && Yk.contains(kk)) return this.contentReturn = new WeakRef(kk), wk
        }
        return null
      }
      pickRegionStart(kk, Rk, jk) {
        const rk = Xk(Rk),
          Yk = kk => {
            const Rk = jk.filter((Rk => kk.contains(Rk) && !Rk.closest(Xr) && xk(Rk.getBoundingClientRect(), rk))),
              Yk = tr(Rk.map(Zr));
            return Yk >= 0 ? Rk[Yk] : null
          };
        for (const Qk of (0, Mk.j)(kk)) {
          const kk = Yk(Qk);
          if (kk) return kk
        }
        for (const Qk of kk.querySelectorAll(Xr)) {
          const kk = Jr(Qk, jk);
          if (kk) return kk
        }
        return Yk(kk)
      }
    }
    const fr = "[data-pad-default-focus], .Dropdown-option.is-selected",
      ir = ".Dropdown-root.is-open > .Dropdown-menu",
      Vr = "[data-pad-no-step-in]",
      sr = "[data-pad-tabs]",
      ur = "[data-pad-press-area]",
      Pr = kk => {
        let Rk = kk;
        for (let jk = 0; Rk && jk <= 4; jk++, Rk = Rk.parentElement) {
          const jk = Rk.querySelector(".CircleInfo");
          if (jk) return Rk === kk || Rk.querySelectorAll(Mk.e).length <= 1 ? jk : null;
          if (Rk !== kk && Rk.querySelectorAll(Mk.e).length > 1) return null
        }
        return null
      },
      mr = (kk, Rk, jk) => {
        (0, Pk.n)(kk, Rk, jk);
        const rk = null !== kk && void 0 !== kk && kk.isConnected ? Pr(kk) : null,
          Yk = Pr(Rk);
        rk !== Yk && (0, Pk.n)(rk, Yk, Yk ? (0, Pk.A)(Yk) : jk, {
          leaveBelow: kk,
          enterBelow: Rk
        })
      },
      hr = kk => kk.getBoundingClientRect(),
      gr = (kk, Rk, jk) => {
        const rk = new Set(jk);
        for (let Yk = kk; Yk; Yk = Yk === Rk ? null : Yk.parentElement)
          if (rk.has(Yk)) return Yk;
        return null
      },
      er = (kk, Rk) => !kk.root || kk.root === Rk || Rk.matches(ir) && kk.root.contains(Rk);
    const Wr = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new cr, this.tabStripNav = new vr, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Lk.b)(Gk.p), this.dpadRepeats = new Map(Gk.v.map((kk => [kk, (0, Lk.b)(Gk.x)]))), this.stickRepeat = new Gk.b((0, Lk.b)(Gk.bb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const kk = Ak.b.register({
            name: "focus",
            isActive: () => (0, Ek.l)() && "focus" === nr(),
            onFrame: kk => {
              this.onFrame(kk)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: kk => (0, Ak.e)(kk) || kk === (0, Uk.k)("menuConfirm") && (0, Pk.J)((0, Ek.c)())
          }),
          Rk = (0, yr.h)((kk => {
            const Rk = (0, yr.n)(kk);
            null === kk.memoryKey && this.memory.forget(Rk), Rk === this.layerKey && (this.layerKey = null)
          }));
        let jk = -1 / 0;
        const rk = wk.f.onFrame((kk => {
            (0, Ek.l)() || kk.timestampMs - jk < 100 || (jk = kk.timestampMs, (0, yr.d)())
          })),
          Yk = kk => {
            kk.isTrusted && kk.target instanceof Element && wk.f.getActivePad() && this.noteChosenStop(kk.target)
          };
        return document.addEventListener("click", Yk, !0), () => {
          kk(), Rk(), rk(), document.removeEventListener("click", Yk, !0), this.deactivate()
        }
      }
      noteChosenStop(kk) {
        var Rk, jk;
        const rk = (0, yr.d)();
        if (!rk || !rk.root.contains(kk)) return;
        const Yk = null !== (Rk = null === (jk = kk.closest(".Dropdown-root")) || void 0 === jk ? void 0 : jk.querySelector(".Dropdown-control")) && void 0 !== Rk ? Rk : kk,
          Qk = gr(Yk, rk.root, this.getEnabledCandidates(rk.root));
        if (!Qk) return;
        const wk = (0, yr.n)(rk.layer);
        wk === this.layerKey && rk.root === this.layerRoot || this.beginLayer(rk, wk), this.wasActive ? this.setFocus(Qk, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Qk, this.lastFocusedCentre = (0, Pk.A)(Qk), this.rememberFocus(Qk), this.notify())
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
          this.stickRepeat.reset(), null !== (kk = this.focused) && void 0 !== kk && kk.isConnected && mr(this.focused, null, (0, Pk.A)(this.focused)), this.notify()
        }
      }
      setFocus(kk) {
        var Rk;
        let {
          scroll: jk = !0,
          byUser: rk = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (rk && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), kk === this.focused) return;
        const Yk = null !== (Rk = this.focused) && void 0 !== Rk && Rk.isConnected ? this.focused : null;
        if (this.focused = kk, kk) {
          jk && (kk.classList.add(ar), kk.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), rk && ((kk, Rk) => {
            const jk = Rk.closest("[data-pad-friends-column]");
            jk && kk && !jk.contains(kk) && (gj = new WeakRef(kk))
          })(Yk, kk);
          const Rk = (0, Pk.A)(kk);
          this.lastFocusedCentre = Rk, this.movedInLayer && this.rememberFocus(kk), mr(Yk, kk, Rk), "false" === kk.getAttribute("aria-pressed") && kk.closest("[data-pad-select-on-focus]") && (0, Pk.c)(kk)
        } else Yk && mr(Yk, null, (0, Pk.A)(Yk));
        this.notify()
      }
      rememberFocus(kk) {
        const Rk = this.layerRoot;
        this.layerKey && Rk && this.memory.remember(this.layerKey, kk, Rk, (() => this.getEnabledCandidates(Rk)))
      }
      noteCursorActivation(kk) {
        const Rk = (0, yr.d)();
        if (!Rk || !Rk.root.contains(kk)) return;
        const jk = this.getEnabledCandidates(Rk.root),
          rk = new Set(jk);
        let Yk = kk;
        for (; Yk && !rk.has(Yk);) Yk = Yk === Rk.root ? null : Yk.parentElement;
        if (!(Yk instanceof HTMLElement)) return;
        const Qk = (0, yr.n)(Rk.layer);
        this.memory.enter(Qk), this.memory.remember(Qk, Yk, Rk.root, (() => jk))
      }
      notePageEnteredByCursor(kk) {
        return this.memory.enter(kk)
      }
      recallStop(kk, Rk) {
        return this.findRemembered(kk, Rk)
      }
      focusWhenFound(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: kk,
          untilMs: performance.now() + Rk,
          holdWhile: jk
        }
      }
      getEnabledCandidates(kk) {
        return (0, Mk.h)(kk).filter((kk => !(0, Mk.D)(kk)))
      }
      onFrame(kk) {
        var Rk;
        const jk = (0, yr.d)();
        if (!jk) return;
        const rk = null !== (Rk = this.findOpenDropdown(jk)) && void 0 !== Rk ? Rk : jk,
          Yk = performance.now(),
          Qk = (0, yr.n)(rk.layer);
        if (Qk !== this.layerKey || rk.root !== this.layerRoot) {
          const Rk = this.focused;
          if (null !== this.layerKey && rk.root === this.layerRoot && Rk && (0, Mk.z)(Rk, rk.root)) this.continueLayer(Qk, Rk), this.wasActive || this.resume(rk.root, Yk);
          else {
            const Rk = !this.wasActive && !kk.wokeDevice,
              wk = "death" === this.layerKind || Rk,
              Tk = this.enterLayer(rk, Qk);
            "popup" !== rk.layer.kind || rk !== jk || Tk ? "menu" === rk.layer.kind && wk && "inGame" === ck.c.get("gameState") && !(0, Tj.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Yk + pr.b) : (this.pressGuardExtends = Rk, this.pressGuardUntilMs = Yk + (Rk ? pr.b : wk ? 500 : 250))
          }
        } else this.wasActive || this.resume(rk.root, Yk);
        if (this.layerKind = rk.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), kk.wokeDevice && this.focusPointedStop(rk.root), this.validateFocus(rk, Yk), Yk < this.pressGuardUntilMs && this.pressGuardExtends && (kk.wasPressed((0, Uk.k)("menuConfirm")) || kk.wasPressed((0, Uk.k)("menuBack"))) && (this.pressGuardUntilMs = Yk + pr.b), Yk >= this.pressGuardUntilMs && this.handleButtons(kk, rk)) return;
        const wk = "hybrid" === Br();
        if (wk && (kk => {
            const Rk = Ur();
            return Rk !== br && (br = Rk, Dr.lock()), Dr.update(kk, (0, Ck.j)().moveDeadzone)
          })(kk.leftStick)) return Tk = this.getHandoff(), Lr = Ar(Tk), Er = Ur(), void Ak.b.handOffHeldInput();
        var Tk;
        this.handleDirections(kk, rk, Yk, !wk), this.handleScroll(kk, rk)
      }
      findOpenDropdown(kk) {
        const Rk = kk.root.querySelector(ir);
        if (!Rk || !(0, Mk.v)(Rk)) return null;
        let jk = this.dropdownLayers.get(Rk);
        return jk || (this.dropdownLayerCounter++, jk = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: kk.layer.kind,
          getRoot: () => Rk,
          close: () => {
            (0, Pk.i)(Rk)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Rk, jk)), {
          layer: jk,
          root: Rk,
          order: kk.order
        }
      }
      focusPointedStop(kk) {
        const Rk = (0, Ek.c)(),
          jk = Rk ? document.elementFromPoint(Rk.x, Rk.y) : null;
        if (!jk || !kk.contains(jk)) return;
        const rk = gr(jk, kk, this.getEnabledCandidates(kk));
        rk && this.setFocus(rk, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(kk, Rk) {
        const jk = this.beginLayer(kk, Rk),
          rk = dr();
        return rk && er(rk, kk.root) ? (this.takeOver(kk.root, rk, this.enteredLayerAtMs), jk) : (this.restoreLayerFocus(kk.root, jk), jk)
      }
      beginLayer(kk, Rk) {
        return this.layerKey = Rk, this.layerRoot = kk.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Rk)
      }
      restoreLayerFocus(kk, Rk) {
        const jk = Rk && this.layerKey ? this.findRemembered(kk, this.layerKey) : null;
        this.restoredFromMemory = null !== jk, this.setFocus(null !== jk && void 0 !== jk ? jk : this.pickInitial(kk, {
          waitForContent: !0
        }))
      }
      continueLayer(kk, Rk) {
        this.layerKey = kk;
        const jk = this.memory.enter(kk);
        this.restoreOnFocusLoss = jk, this.movedInLayer && !jk && this.rememberFocus(Rk)
      }
      resume(kk, Rk) {
        var jk;
        const rk = dr();
        rk && er(rk, kk) ? this.takeOver(kk, rk, Rk) : null !== (jk = this.focused) && void 0 !== jk && jk.isConnected && mr(null, this.focused, (0, Pk.A)(this.focused))
      }
      pickPreferred(kk) {
        var Rk;
        return null !== (Rk = this.layerKey ? this.findRemembered(kk, this.layerKey) : null) && void 0 !== Rk ? Rk : this.pickInitial(kk, {
          waitForContent: !0
        })
      }
      findRemembered(kk, Rk) {
        return this.memory.has(Rk) ? this.memory.recall(Rk, this.getEnabledCandidates(kk)) : null
      }
      getHandoff() {
        var kk, Rk, jk;
        const rk = null !== (kk = this.focused) && void 0 !== kk && kk.isConnected ? this.focused : null,
          Yk = null !== (Rk = this.layerRoot) && void 0 !== Rk && Rk.isConnected ? this.layerRoot : null;
        return {
          point: rk ? (0, Pk.A)(rk) : null !== (jk = this.lastFocusedCentre) && void 0 !== jk ? jk : this.getLayerStartPoint(Yk),
          element: rk,
          direction: null
        }
      }
      getLayerStartPoint(kk) {
        if (!kk) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Rk = this.pickInitial(kk, {
          includeDisabled: !0
        });
        return (0, Pk.A)(null !== Rk && void 0 !== Rk ? Rk : kk)
      }
      takeOver(kk, Rk, jk) {
        const {
          element: rk,
          direction: Yk,
          point: Qk
        } = Rk, wk = rk instanceof HTMLElement && (0, Mk.z)(rk, kk) ? rk : null;
        if (!Yk) {
          const Rk = this.focused;
          return wk ? this.setFocus(wk, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(kk, Qk), void(this.focused && this.focused === Rk && this.focused.isConnected && mr(null, this.focused, (0, Pk.A)(this.focused)))
        }
        if (this.dpadRepeats.get(Yk).update(!0, jk), wk) return this.setFocus(wk, {
          scroll: !1,
          byUser: !0
        }), void this.move(kk, Yk, jk, !0);
        const Tk = this.getEnabledCandidates(kk),
          ck = Tk.map(hr),
          yk = Kj(new DOMRect(Qk.x, Qk.y, 0, 0), ck, Yk),
          Uk = yk >= 0 ? yk : Hj(Qk, ck);
        this.setFocus(Uk >= 0 ? Tk[Uk] : this.pickInitial(kk), {
          byUser: !0
        })
      }
      focusNearest(kk, Rk) {
        const jk = this.getEnabledCandidates(kk),
          rk = Hj(Rk, jk.map(hr));
        this.setFocus(rk >= 0 ? jk[rk] : this.pickInitial(kk), {
          byUser: !0
        })
      }
      pickDefault(kk) {
        let {
          includeDisabled: Rk = !1,
          exclude: jk = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const rk = [...kk.querySelectorAll(fr)].filter((rk => (null === jk || void 0 === jk || !jk.has(rk)) && (Rk ? (0, Mk.F)(rk, kk) : (0, Mk.z)(rk, kk)))),
          Yk = tr(rk.map(Zr));
        return Yk >= 0 ? rk[Yk] : null
      }
      pickNewAreaStart(kk, Rk) {
        const jk = [...kk.querySelectorAll(ur)].filter(Mk.v);
        for (const rk of [...(0, Mk.j)(kk), ...jk]) {
          if (Rk.has(rk)) continue;
          const kk = this.getEnabledCandidates(rk),
            jk = tr(kk.map(Zr));
          if (jk >= 0) return kk[jk]
        }
        return null
      }
      pickInitial(kk) {
        let {
          includeDisabled: Rk = !1,
          waitForContent: jk = !1,
          enteredAtMs: rk = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Yk = this.pickDefault(kk, {
          includeDisabled: Rk
        });
        if (Yk) return Yk;
        const Qk = kk => Rk ? (0, Mk.h)(kk) : this.getEnabledCandidates(kk);
        let wk = [];
        for (const Ck of (0, Mk.j)(kk))
          if (wk = Qk(Ck), wk.length > 0) break;
        if (0 === wk.length) {
          if (jk && performance.now() - rk < 1e4 && (0, Mk.r)(kk)) return null;
          wk = Qk(kk)
        }
        const Tk = wk.map(hr),
          ck = Xk(null),
          yk = wk.filter(((kk, Rk) => xk(Tk[Rk], ck))),
          Uk = yk.length > 0 ? yk : wk,
          Ak = tr(Uk.map(Zr));
        return Ak >= 0 ? Uk[Ak] : null
      }
      validateFocus(kk, Rk) {
        if (this.pendingFocus) {
          var jk, rk;
          const Yk = this.pendingFocus.find();
          if (Yk && (0, Mk.z)(Yk, kk.root)) return this.pendingFocus = null, void this.setFocus(Yk, {
            byUser: !0
          });
          Rk > this.pendingFocus.untilMs && (null === (jk = (rk = this.pendingFocus).holdWhile) || void 0 === jk || !jk.call(rk)) && (this.pendingFocus = null)
        }
        const Yk = this.focused,
          Qk = !!Yk && (0, Mk.z)(Yk, kk.root);
        if (!(!Qk && Yk && Yk === this.lastActivated && Rk - this.lastActivatedAtMs < 5e3 && kk.root.contains(Yk) && (0, Mk.v)(Yk) && (0, Mk.D)(Yk))) {
          if (!Qk && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Rk, void this.restoreLayerFocus(kk.root, !0);
          if ((!Qk || !this.movedInLayer && !this.scrolledInLayer) && !(Rk - this.lastRefocusCheckMs < (Qk ? 200 : 50)))
            if (this.lastRefocusCheckMs = Rk, Qk) {
              const jk = Rk - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(kk.root) : null,
                rk = null !== jk && void 0 !== jk ? jk : this.restoredFromMemory ? null : this.pickDefault(kk.root);
              rk && rk !== Yk && this.setFocus(rk)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Rk = this.pendingFocus;
                return this.focusNearest(kk.root, this.lastFocusedCentre), void(this.pendingFocus = Rk)
              }
              this.setFocus(this.pickPreferred(kk.root))
            }
        }
      }
      handleButtons(kk, Rk) {
        if (kk.wasPressed((0, Uk.k)("menuToggleCursor"))) return Ir(this.getHandoff()), !0;
        if (kk.wasPressed((0, Uk.k)("menuBack"))) {
          const kk = (0, Pk.i)(Rk.root);
          return kk ? this.setFocus(kk, {
            byUser: !0
          }) : ej(this, Rk.root) || ((0, Pk.f)(Rk.root) ? this.returnToOpener(Rk.root) : this.backToStrip(Rk.root) || (0, yr.b)()), !0
        }
        const jk = (0, Uk.k)("menuConfirm");
        var rk, Yk, Qk;
        kk.wasPressed(jk) && (this.confirmPressedOn = null !== (rk = this.focused) && void 0 !== rk && rk.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Yk = null === (Qk = this.focused) || void 0 === Qk ? void 0 : Qk.getAttribute("data-pad-repeat")) && void 0 !== Yk ? Yk : null, this.confirmRepeated = kk.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (kk.wasReleased(jk)) {
          const kk = this.confirmPressedOn;
          if (this.confirmPressedOn = null, kk && !this.confirmRepeated && kk === this.focused && kk.isConnected && !(0, Mk.D)(kk)) {
            const jk = kk.matches("[data-pad-tab]") ? kk.closest(sr) : null;
            jk ? this.enterTab(kk, jk, Rk.root, performance.now()) : this.activate(kk)
          }
          return !0
        }
        return this.repeatConfirm(kk, jk), wr(this, kk, Rk)
      }
      repeatConfirm(kk, Rk) {
        const jk = this.confirmPressedOn;
        jk && null !== this.confirmRepeatKey && kk.isHeld(Rk) && (jk === this.focused && jk.isConnected && !(0, Mk.D)(jk) && jk.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? jk.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(jk)) : this.confirmRepeatKey = null)
      }
      backToStrip(kk) {
        const Rk = this.focused;
        if (!(0, Ck.j)().menuBackToCategories) return !1;
        const jk = null !== Rk && void 0 !== Rk && Rk.isConnected ? this.tabStripNav.backToStrip(Rk, this.getEnabledCandidates(kk), kk) : null;
        return jk && this.setFocus(jk, {
          byUser: !0
        }), null !== jk
      }
      returnToOpener(kk) {
        const Rk = this.lastActivatedKey;
        Rk && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var jk;
          return null !== (jk = this.getEnabledCandidates(kk).find((kk => (0, Pk.D)(kk) === Rk))) && void 0 !== jk ? jk : null
        })))
      }
      activate(kk) {
        var Rk;
        if ((0, zr.b)(kk) || (0, Pk.G)(kk)) return;
        this.lastActivatedKey = null !== (Rk = (0, Pk.D)(kk)) && void 0 !== Rk ? Rk : this.lastActivatedKey, this.lastActivated = kk, this.lastActivatedAtMs = performance.now(), this.rememberFocus(kk);
        const jk = this.layerRoot;
        if (jk) {
          const Rk = new Set(jk.querySelectorAll(fr)),
            rk = new Set(jk.querySelectorAll(`[data-pad-initial-area], ${ur}`)),
            Yk = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Yk;
            return (0, Mk.z)(kk, jk) ? null : null !== (Yk = this.pickDefault(jk, {
              exclude: Rk
            })) && void 0 !== Yk ? Yk : this.pickNewAreaStart(jk, rk)
          }), 5e3, (() => kk.isConnected && (0, Mk.D)(kk) && performance.now() - Yk < 6e4))
        }(0, Pk.c)(kk), (0, Pk.g)(kk)
      }
      handleDirections(kk, Rk, jk, rk) {
        const Yk = Jj(Rk.layer.kind) ? (0, Uk.k)("chat") : null;
        for (const Tk of Gk.v) {
          this.dpadRepeats.get(Tk).update(kk.isHeld(Tk), jk) && (Tk !== Yk || kk.wasPressed(Tk)) && this.move(Rk.root, Tk, jk, !0)
        }
        const Qk = rk ? (0, Gk.f)(kk.leftStick, (0, Ck.j)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          wk = this.stickRepeat.update((0, Gk.cb)(Qk), jk);
        if (wk && this.move(Rk.root, wk, jk, !0), this.retryMove && jk >= this.retryMove.atMs) {
          const {
            direction: kk
          } = this.retryMove;
          this.retryMove = null, this.move(Rk.root, kk, jk, !1)
        }
      }
      move(kk, Rk, jk, rk) {
        var Yk;
        let Qk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Yk = this.tabOpenWait) || void 0 === Yk ? void 0 : Yk.wait) && Rk === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const wk = this.focused;
        if (!wk || !wk.isConnected) {
          const Rk = this.pickInitial(kk);
          return void(Rk && this.setFocus(Rk, {
            byUser: !0
          }))
        }
        const Tk = "Left" === Rk || "Right" === Rk,
          ck = Tk ? (0, zr.b)(wk) : null;
        if (ck) return void ck.adjust("Left" === Rk ? -1 : 1);
        const yk = kk => null !== kk.closest("[data-pad-friends-column]"),
          Uk = yk(wk),
          Ak = hr(wk),
          Ck = Tk || wk.closest(sr) ? null : (kk => {
            const Rk = new Map;
            return jk => {
              const rk = jk.closest(sr);
              if (!rk) return !1;
              let Yk = Rk.get(rk);
              if (void 0 === Yk) {
                const jk = hr(rk);
                Yk = nj(kk, jk) && (jk.right <= kk.left || jk.left >= kk.right), Rk.set(rk, Yk)
              }
              return Yk
            }
          })(Ak),
          Ek = null !== wk.closest(Vr),
          Gk = this.getEnabledCandidates(kk).filter((kk => kk !== wk && (Tk || yk(kk) === Uk) && !(null !== Ck && void 0 !== Ck && Ck(kk)) && (Ek || !kk.closest(Vr)))),
          Lk = Gk.map(hr),
          Dk = pk(wk, "y", kk),
          bk = Xk(Dk);
        if (!Qk && !xk(Ak, bk)) {
          const kk = Gk.filter(((kk, Rk) => xk(Lk[Rk], bk)));
          if (kk.length > 0) {
            const Rk = {
              x: bk.left + bk.width / 2,
              y: bk.top + bk.height / 2
            };
            return void this.setFocus(kk[Hj(Rk, kk.map(hr))], {
              byUser: !0
            })
          }
        }
        const Bk = Tk ? ((kk, Rk, jk) => {
            const rk = hr(kk),
              Yk = kk.closest(sr),
              Qk = Yk ? hr(Yk) : null;
            return Rk.map(((Rk, wk) => {
              const Tk = jk[wk];
              if (Tk.bottom > rk.top && Tk.top < rk.bottom) return !0;
              const ck = Rk.closest(sr);
              if (Yk && Qk) return ck !== Yk && (null !== ck || Tk.bottom <= Qk.top || Tk.top >= Qk.bottom);
              if (ck) return !nj(rk, hr(ck));
              let yk = kk;
              for (let jk = kk.parentElement; jk && !jk.contains(Rk); jk = jk.parentElement) yk = jk;
              const Uk = hr(yk);
              return Tk.right > Uk.left && Tk.left < Uk.right
            }))
          })(wk, Gk, Lk) : void 0,
          Ik = Tk && !wk.closest(sr) ? (kk => kk.map((kk => !kk.closest(Hr))))(Gk) : void 0,
          dk = ((kk, Rk) => {
            const jk = [];
            for (let Yk = kk; Yk; Yk = Yk.parentElement) jk.push(Yk);
            const rk = new Map;
            return jk.forEach(((kk, Rk) => {
              rk.set(kk, jk.length - 1 - Rk)
            })), Rk.map((kk => {
              for (let Rk = kk; Rk; Rk = Rk.parentElement) {
                const kk = rk.get(Rk);
                if (void 0 !== kk) return kk
              }
              return -1
            }))
          })(wk, Gk),
          lk = Tk ? "x" : "y",
          Sk = pk(wk, lk, kk);
        let qk = Kj(Ak, Lk, Rk, dk, Bk, Ik);
        if (qk >= 0 && Sk && !Sk.contains(Gk[qk])) {
          const kk = Gk.flatMap(((kk, Rk) => Sk.contains(kk) ? [Rk] : [])),
            jk = Rk => Rk && kk.map((kk => Rk[kk])),
            rk = Kj(Ak, kk.map((kk => Lk[kk])), Rk, kk.map((kk => dk[kk])), jk(Bk), jk(Ik));
          qk = rk >= 0 ? kk[rk] : qk
        }
        if (qk >= 0) return void this.moveTo(wk, Gk[qk], Gk, kk, Rk, Qk);
        if (!rk) return;
        const nk = "Right" === Rk || "Down" === Rk ? 1 : -1;
        if (Sk && Zk(Sk, lk, nk)) {
          const kk = "y" === lk ? Sk.clientHeight : Sk.clientWidth;
          tk(Sk, lk, nk * kk * .5), this.retryMove = {
            direction: Rk,
            atMs: jk + 80
          }
        }
      }
      moveTo(kk, Rk, jk, rk, Yk, Qk) {
        const wk = this.tabStripNav.findTabContent(kk, Rk, rk);
        wk && "true" !== kk.dataset.padSelected ? this.openTab(kk, wk, rk, Yk) : Qk && !wk || this.setFocus(this.tabStripNav.redirect(kk, Rk, jk, rk), {
          byUser: !0
        })
      }
      openTab(kk, Rk, jk, rk) {
        (0, Pk.c)(kk), this.focusWhenFound((() => "true" !== kk.dataset.padSelected ? null : this.tabStripNav.pickContentStart(Rk, this.getEnabledCandidates(jk), jk)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: rk
        }
      }
      enterTab(kk, Rk, jk, rk) {
        this.move(jk, (kk => {
          const Rk = [...kk.querySelectorAll(xr)].filter((Rk => Rk.closest(Xr) === kk));
          if (Rk.length >= 2) {
            const kk = Rk[0].getBoundingClientRect(),
              jk = Rk[1].getBoundingClientRect();
            return Math.abs(jk.top - kk.top) > Math.abs(jk.left - kk.left) ? "Right" : "Down"
          }
          const jk = kk.getBoundingClientRect();
          return jk.height > jk.width ? "Right" : "Down"
        })(Rk), rk, !1, !0), this.focused !== kk || this.pendingFocus || this.activate(kk)
      }
      handleScroll(kk, Rk) {
        const jk = (0, Gk.f)(kk.rightStick, .2);
        if (0 === jk.x && 0 === jk.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const rk = kk.dtMs / 1e3;
        for (const Qk of ["x", "y"]) {
          var Yk;
          const kk = jk[Qk];
          if (0 === kk) continue;
          const wk = null !== (Yk = pk(this.focused, Qk, Rk.root)) && void 0 !== Yk ? Yk : Fk(Rk.root, Qk);
          if (!wk) continue;
          const Tk = Math.sign(kk) * kk * kk * 1500 * rk + this.scrollRemainder[Qk],
            ck = Math.trunc(Tk);
          this.scrollRemainder[Qk] = Tk - ck, 0 !== ck && (tk(wk, Qk, ck), this.scrolledInLayer = !0)
        }
      }
    };
    var Or = jk(12019);
    var Mr = jk(12591),
      kY = jk(12598);
    const RY = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      jY = {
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
          ...RY,
          minIntervalMs: 1e3
        },
        preview: {
          ...RY,
          minIntervalMs: 0
        }
      };
    const rY = new class {
        constructor(kk) {
          this.deps = kk, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = kk => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", kk))
          }
        }
        play(kk, Rk) {
          const jk = jY[kk];
          if (!this.deps.isVibrationOn() || jk.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const rk = this.lastPlayedMs[kk];
          if (void 0 !== rk && Rk - rk < jk.minIntervalMs) return !1;
          const Yk = this.deps.getActuator();
          if (!Yk) return !1;
          this.lastPlayedMs[kk] = Rk;
          const {
            duration: Qk,
            strongMagnitude: wk,
            weakMagnitude: Tk
          } = jk;
          try {
            Yk.playEffect("dual-rumble", {
              duration: Qk,
              strongMagnitude: wk,
              weakMagnitude: Tk
            }).catch(this.logFailure)
          } catch (ck) {
            this.logFailure(ck)
          }
          return !0
        }
      }({
        getActuator: () => (kk => {
          const Rk = null === kk || void 0 === kk ? void 0 : kk.vibrationActuator;
          return "function" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.playEffect) ? Rk : null
        })(wk.f.getActiveGamepad()),
        isVibrationOn: () => (0, Ck.j)().vibration,
        isPadInUse: Ek.l
      }),
      YY = kk => {
        rY.play(kk, performance.now())
      };
    var QY = jk(12028),
      wY = jk(5890),
      TY = jk(796),
      cY = jk(39),
      yY = jk(1245);
    class UY {
      constructor(kk) {
        this.deps = kk
      }
      check() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Rk = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Rk) return "skipped";
        const jk = kk ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === jk || this.deps.readReportedVisitId() === jk ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(jk), this.deps.lA(Rk, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const AY = "controllerUsageReportedVisit";
    var CY = jk(1828),
      EY = jk(2375),
      GY = jk(1963),
      LY = jk(1583);
    const DY = kk => ({
        translationKey: `controller:${kk}`
      }),
      bY = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: DY("padButtonView"),
        Menu: DY("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: DY("padButtonDpadUp"),
        Down: DY("padButtonDpadDown"),
        Left: DY("padButtonDpadLeft"),
        Right: DY("padButtonDpadRight"),
        Home: DY("padButtonHome"),
        LeftStick: DY("padButtonLeftStick"),
        RightStick: DY("padButtonRightStick")
      },
      BY = {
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
          View: DY("padButtonCreate"),
          Menu: DY("padButtonOptions")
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
      IY = (kk, Rk) => {
        var jk;
        const rk = null !== (jk = BY[kk][Rk]) && void 0 !== jk ? jk : bY[Rk];
        return "string" === typeof rk ? rk : (0, Yk.v)(LY.i.get().getCurrentLanguageCode(), rk.translationKey)
      },
      dY = kk => {
        let {
          glyph: Rk,
          family: jk,
          className: rk
        } = kk;
        const Yk = (0, Ek.C)(),
          Qk = null !== jk && void 0 !== jk ? jk : Yk,
          wk = (0, QY.e)(Qk, Rk);
        return (0, fk.jsx)("span", {
          className: vk()("ControllerGlyph", rk),
          role: "img",
          "aria-label": IY(Qk, Rk),
          style: {
            "--pad-glyph-mask": `url(${wk})`,
            "--pad-glyph-aspect": (0, QY.c)(Qk, Rk)
          }
        })
      };
    var lY = jk(2571);
    const SY = kk => {
      let {
        action: Rk
      } = kk;
      const {
        t: jk
      } = (0, Yk.D)();
      switch (Rk.kind) {
        case "reload":
          return (0, fk.jsx)("span", {
            children: jk("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, fk.jsx)(lY.e, {
            text: Rk.description ? [{
              icon: Rk.icon
            }, ` ${Rk.description}`] : [{
              icon: Rk.icon
            }]
          });
        case "touchButton":
          return (0, fk.jsx)(lY.e, {
            text: Rk.label
          })
      }
    };
    var qY = jk(12604);
    const nY = kk => {
      let {
        hold: Rk
      } = kk;
      return (0, fk.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Rk.holdMs}ms`
        },
        children: (0, fk.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Rk.id)
    };
    var KY = jk(12627),
      aY = jk(12632),
      pY = jk(12635),
      zY = jk(12621);
    const FY = () => {
        const {
          gameState: kk
        } = (0, ck.p)(["gameState"]), Rk = (0, Ek.z)(), [rk, Yk] = (0, Jk.useState)(!1), [Qk, wk] = (0, Jk.useState)(!1);
        return (0, Jk.useEffect)((() => {
          "inGame" === kk && Yk(!0)
        }), [kk]), (0, Jk.useEffect)((() => {
          if (!rk) return;
          let kk = null,
            Rk = !1;
          return Promise.all([jk.e(104), jk.e(125), jk.e(351), jk.e(352), jk.e(115), jk.e(323), jk.e(170)]).then((() => jk(43850))).then((kk => kk.startWasmPadGameplay)).then((jk => {
            Rk || (kk = jk())
          })).catch((kk => {
            console.error("Pad gameplay failed to load", kk), Rk || wk(!0)
          })), () => {
            var jk;
            Rk = !0, null === (jk = kk) || void 0 === jk || jk()
          }
        }), [rk]), (0, Jk.useEffect)((() => {
          Qk && Rk && (wk(!1), CY.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((kk => {
            !0 === kk && (0, EY.reloadBloxd)()
          })))
        }), [Qk, Rk]), (0, fk.jsxs)(fk.Fragment, {
          children: [(0, fk.jsx)(HY, {}), (0, fk.jsx)(ZY, {}), (0, fk.jsx)(oY, {})]
        })
      },
      HY = () => {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = (0, Ek.z)(), {
          gameState: jk,
          isUiHidden: rk
        } = (0, ck.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: Qk
        } = (0, Ck.p)(), wk = (0, qY.h)(), Tk = (0, qY.i)(), [yk, Ak] = (0, Jk.useState)(pY.d);
        return (0, GY.e)(zY.x, Ak), !Rk || Qk || rk || "inGame" !== jk || !wk && !yk ? null : (0, fk.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [wk && (0, fk.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, fk.jsx)(dY, {
              glyph: (0, Uk.k)("actionButton")
            }), (0, fk.jsx)(SY, {
              action: wk
            }), Tk && (0, fk.jsx)("span", {
              className: "PadActionHintMore",
              children: kk("controller:gameplayActionWheelHint")
            })]
          }), yk && (0, fk.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, fk.jsx)(dY, {
              glyph: (0, Uk.k)("pickBlock")
            }), (0, fk.jsx)("span", {
              children: kk("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      ZY = () => {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = (0, Ek.z)(), {
          gameState: jk,
          isUiHidden: rk
        } = (0, ck.p)(["gameState", "isUiHidden"]), [Qk, wk] = (0, Jk.useState)(KY.d);
        return (0, GY.e)(zY.t, wk), Rk && !rk && "inGame" === jk && Qk ? (0, fk.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, fk.jsx)("span", {
            children: kk("controller:gameplayDropStack")
          }), (0, fk.jsx)(nY, {
            hold: Qk
          })]
        }) : null
      },
      oY = () => {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = (0, Ek.z)(), {
          gameState: jk,
          isUiHidden: rk
        } = (0, ck.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: Qk
        } = (0, Ck.p)(), [wk, Tk] = (0, Jk.useState)(aY.d);
        return (0, GY.e)(zY.p, Tk), Rk && !rk && "inGame" === jk && wk ? (0, fk.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Qk && (0, fk.jsx)(dY, {
            glyph: (0, Uk.k)("attack")
          }), (0, fk.jsx)("span", {
            children: kk("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var tY = jk(12639),
      XY = jk(4311),
      xY = jk(12001);
    const JY = kk => kk && !(0, tY.b)(Cj.c.get("shopInfo")),
      NY = () => {
        const kk = "inGame" === (0, ck.p)(["gameState"]).gameState;
        return (0, XY.h)("shopInfo", (() => {
          (0, xY.j)(JY(kk))
        })), (0, Jk.useEffect)((() => {
          (0, xY.j)(JY(kk))
        }), [kk]), null
      },
      vY = () => {
        const {
          t: kk
        } = (0, Yk.D)(), {
          hideButtonHints: Rk
        } = (0, Ck.p)();
        (0, Ek.C)();
        const jk = (0, vR.m)();
        return (0, Jk.useEffect)((() => (() => {
          const kk = Ak.b.register({
              name: "inventory",
              isActive: Qj.isActive,
              onFrame: Qj.onFrame,
              onDeactivate: Qj.onDeactivate,
              wakePressActs: Qj.wakePressActs
            }),
            Rk = kk => {
              Qj.noteRealPointer(kk), Qj.shouldBlockRealPointer(kk) && kk.stopPropagation()
            };
          for (const wk of wj) window.addEventListener(wk, Rk, !0);
          const jk = (0, Ok.l)((() => {
              "inventory" !== Ak.b.getActiveConsumerName() && Qj.forgetSurface()
            })),
            rk = kk => {
              const Rk = kk.target;
              (0, Ek.l)() && (0, gk.d)(Rk) && Rk.closest(SR) && (0, Ok.h)() && (0, Ok.q)(Rk)
            };
          document.addEventListener("focusout", rk, !0);
          const {
            invalidate: Yk,
            onScroll: Qk
          } = Qj.targets;
          return document.addEventListener("scroll", Qk, !0), window.addEventListener("resize", Yk), () => {
            kk(), jk();
            for (const kk of wj) window.removeEventListener(kk, Rk, !0);
            document.removeEventListener("scroll", Qk, !0), document.removeEventListener("focusout", rk, !0), window.removeEventListener("resize", Yk), Qj.targets.disconnect()
          }
        })()), []), (0, fk.jsxs)(fk.Fragment, {
          children: [(0, fk.jsx)(uk, {
            placer: Qj.ring,
            className: "InventorySlotCursorRing"
          }), jk.showing && !Rk && (0, fk.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Wk(jk).map((Rk => {
              let {
                actions: rk,
                labelKey: Yk
              } = Rk;
              return (0, fk.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [rk.map((kk => (0, fk.jsx)(dY, {
                  glyph: (0, Uk.k)(kk)
                }, kk))), (0, fk.jsx)("span", {
                  children: kk(`controller:${Yk}`)
                }), "inventoryDrop" === Yk && jk.dropStackHold && (0, fk.jsx)(nY, {
                  hold: jk.dropStackHold
                })]
              }, Yk)
            }))
          })]
        })
      },
      fY = [{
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
      iY = kk => Array.from(kk).map((kk => ({
        type: "char",
        char: kk,
        width: 1
      }))),
      VY = function(kk) {
        return {
          type: "command",
          command: kk,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      sY = [VY("page", 2), VY("otherPage"), VY("caretLeft"), VY("space", 3), VY("caretRight"), VY("close", 1.5), VY("submit", 1.5)],
      uY = [VY("page", 2), VY("otherPage"), VY("caretLeft"), VY("space", 2), VY("caretRight"), VY("newline"), VY("close", 1.5), VY("submit", 1.5)],
      PY = [
        [...iY("1234567890"), VY("backspace")], iY("qwertyuiop/"), iY("asdfghjkl'?"), [VY("shift", 2), ...iY("zxcvbnm,.")]
      ],
      mY = [
        [...iY("1234567890"), VY("backspace")], iY("!@#$%^&*()/"), iY('-_=+[]{};:"'), iY("~`|\\<>'\u20ac\xa3,.")
      ],
      hY = {
        letters: PY,
        accents: [
          [...iY("1234567890"), VY("backspace")], iY("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), iY("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [VY("shift", 2), ...iY("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: mY
      },
      gY = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      eY = (kk, Rk) => "letters" === kk ? Rk ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === kk ? "symbols" : "accents"
      },
      WY = function(kk, Rk) {
        const jk = ((kk, Rk) => [...hY[kk], Rk ? uY : sY])(kk, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Rk) return jk;
        const rk = Math.min(2, OY(jk[0]) / Rk);
        return [Array.from({
          length: Rk
        }, ((kk, Rk) => ({
          type: "phrase",
          phraseIndex: Rk,
          width: rk
        }))), ...jk]
      },
      OY = kk => kk.reduce(((kk, Rk) => kk + Rk.width), 0),
      MY = kk => Math.max(...kk.map(OY)),
      kQ = (kk, Rk) => {
        const jk = kk[Rk.row];
        let rk = (MY(kk) - OY(jk)) / 2;
        for (let Yk = 0; Yk < Rk.col; Yk++) rk += jk[Yk].width;
        return rk + jk[Rk.col].width / 2
      },
      RQ = (kk, Rk, jk) => {
        let rk = 0,
          Yk = 1 / 0;
        for (let Qk = 0; Qk < kk[Rk].length; Qk++) {
          const wk = Math.abs(kQ(kk, {
            row: Rk,
            col: Qk
          }) - jk);
          wk < Yk - 1e-9 && (rk = Qk, Yk = wk)
        }
        return rk
      },
      jQ = (kk, Rk) => {
        const jk = Math.max(0, Math.min(kk.length - 1, Rk.row));
        return {
          row: jk,
          col: Math.max(0, Math.min(kk[jk].length - 1, Rk.col))
        }
      },
      rQ = (kk, Rk, jk) => "once" === kk && Rk - jk <= 400 ? "caps" : "off" === kk ? "once" : "off",
      YQ = (kk, Rk) => "once" === kk && (kk => kk.toLowerCase() !== kk.toUpperCase())(Rk) ? "off" : kk,
      QQ = (kk, Rk, jk) => {
        if ("symbols" === Rk || "off" === jk) return kk;
        const rk = kk.toUpperCase();
        return 1 === rk.length ? rk : kk
      };
    var wQ = jk(12496),
      TQ = jk(12654);
    const cQ = {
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
      yQ = ["YA", "nameTag"],
      UQ = kk => {
        const Rk = kk.target instanceof HTMLTextAreaElement && !yQ.includes(kk.kind);
        return WY(kk.page, "chat" === kk.kind ? TQ.i.length : 0, Rk)
      },
      AQ = kk => {
        const Rk = kk.getBoundingClientRect(),
          jk = window.innerHeight,
          rk = Rk.top + Rk.height / 2 < jk / 2 ? "bottom" : "top",
          Yk = "bottom" === rk ? jk - Rk.bottom - 6 : Rk.top - 6;
        return {
          placement: rk,
          maxHeightPx: Math.min(.46 * jk, Math.max(.3 * jk, Yk))
        }
      },
      CQ = kk => {
        (0, tj.j)(kk) ? (0, tj.d)().close(): (Wr.noteChosenStop(kk), kk.blur())
      };
    class EQ {
      constructor(kk) {
        this.host = kk, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(kk, Rk) {
        this.phraseTexts = kk, this.phrasesFill = Rk
      }
      pressKey(kk) {
        const Rk = this.host.getState(),
          jk = UQ(Rk),
          rk = jk[kk.row][kk.col];
        this.host.setState({
          ...Rk,
          focus: kk,
          preferredX: kQ(jk, kk)
        }), "char" === rk.type ? this.typeChar(rk.char) : "command" === rk.type ? this.runCommand(rk.command) : this.sendPhrase(rk.phraseIndex)
      }
      runCommand(kk) {
        const Rk = this.host.getState();
        switch (kk) {
          case "backspace":
            (0, gk.b)(Rk.target);
            break;
          case "space":
            (0, gk.c)(Rk.target, " ");
            break;
          case "newline":
            (0, gk.c)(Rk.target, "\n");
            break;
          case "caretLeft":
            (0, gk.g)(Rk.target, -1);
            break;
          case "caretRight":
            (0, gk.g)(Rk.target, 1);
            break;
          case "shift": {
            const kk = performance.now();
            this.host.setState({
              ...Rk,
              shift: rQ(Rk.shift, kk, this.lastShiftPressMs)
            }), this.lastShiftPressMs = kk;
            break
          }
          case "page":
          case "otherPage": {
            const jk = eY(Rk.page, Rk.accentsFirst)[kk];
            this.host.setState({
              ...Rk,
              page: jk,
              focus: jQ(UQ({
                ...Rk,
                page: jk
              }), Rk.focus)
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
            (0, tj.j)(Rk.target) && (0, tj.d)().selectNextChannel()
        }
      }
      submit() {
        var kk, Rk;
        const {
          target: jk
        } = this.host.getState();
        this.host.hide(), (0, tj.j)(jk) ? (0, tj.d)().submit() : (Wr.noteChosenStop(jk), null === (kk = (Rk = (0, tj.f)(jk)).submit) || void 0 === kk || kk.call(Rk), document.activeElement === jk && jk.blur())
      }
      close() {
        const {
          target: kk
        } = this.host.getState();
        this.host.hide(), CQ(kk)
      }
      typeChar(kk) {
        const {
          target: Rk,
          page: jk,
          shift: rk
        } = this.host.getState();
        (0, gk.c)(Rk, QQ(kk, jk, rk)), this.host.setState({
          ...this.host.getState(),
          shift: YQ(rk, kk)
        })
      }
      sendPhrase(kk) {
        if (this.phrasesFill) {
          const {
            target: Rk
          } = this.host.getState(), jk = this.phraseTexts[kk];
          jk && (Rk.setSelectionRange(0, Rk.value.length), (0, gk.c)(Rk, jk))
        } else TQ.l.claim(performance.now()) && (this.host.hide(), (0, tj.d)().sendLine(this.phraseTexts[kk]))
      }
    }
    var GQ = jk(12524);
    const LQ = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      DQ = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class bQ {
      constructor(kk, Rk) {
        this.host = kk, this.editor = Rk, this.lastDirection = null, this.navRepeat = new Gk.b((0, Lk.b)(LQ)), this.commandRepeats = new Map(fY.filter((kk => {
          let {
            repeats: Rk
          } = kk;
          return Rk
        })).map((kk => {
          let {
            command: Rk
          } = kk;
          return [Rk, (0, Lk.b)(DQ)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const kk of this.commandRepeats.values()) kk.reset()
      }
      onVisibleFrame(kk) {
        const Rk = performance.now();
        for (const {
            command: Yk,
            action: Qk
          }
          of fY) {
          const jk = (0, Uk.k)(Qk),
            rk = this.commandRepeats.get(Yk);
          if ((rk ? rk.update(kk.isHeld(jk), Rk) : kk.wasPressed(jk)) && (this.editor.runCommand(Yk), !this.host.getState().visible)) return
        }
        if (kk.wasPressed((0, Uk.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const jk = this.readNavDirection(kk);
        this.lastDirection = jk;
        const rk = this.navRepeat.update(jk, Rk);
        rk && this.navigate(rk)
      }
      onHiddenFrame(kk, Rk) {
        var jk;
        if (kk.wasPressed((0, Uk.k)("keyboardClose"))) return void CQ(Rk);
        const rk = (0, Uk.k)("keyboardType");
        if (kk.wasPressed(rk)) return Ak.b.consumeButton(rk), void this.host.open(Rk);
        const Yk = this.readNavDirection(kk),
          Qk = null !== Yk && Yk !== this.lastDirection;
        if (this.lastDirection = Yk, !Qk || (0, tj.j)(Rk)) return;
        const wk = (null === (jk = (0, yr.d)()) || void 0 === jk ? void 0 : jk.root.contains(Rk)) || null !== Rk.closest(".EntireInventoryWrapper");
        CQ(Rk), wk && Ak.b.handOffHeldInput()
      }
      navigate(kk) {
        const Rk = this.host.getState();
        if ("Up" === kk && 0 === Rk.focus.row && "chat" === Rk.kind) return (0, tj.d)().stepHistory(), void this.host.setState({
          ...Rk
        });
        const jk = ((kk, Rk, jk, rk) => {
          if ("Left" === jk || "Right" === jk) {
            const rk = kk[Rk.row].length,
              Yk = (Rk.col + ("Right" === jk ? 1 : -1) + rk) % rk,
              Qk = {
                row: Rk.row,
                col: Yk
              };
            return {
              pos: Qk,
              preferredX: kQ(kk, Qk)
            }
          }
          const Yk = (Rk.row + ("Down" === jk ? 1 : -1) + kk.length) % kk.length;
          return {
            pos: {
              row: Yk,
              col: RQ(kk, Yk, rk)
            },
            preferredX: rk
          }
        })(UQ(Rk), Rk.focus, kk, Rk.preferredX);
        this.host.setState({
          ...Rk,
          focus: jk.pos,
          preferredX: jk.preferredX
        })
      }
      readNavDirection(kk) {
        for (const Rk of Gk.v)
          if (kk.isHeld(Rk)) return Rk;
        return (0, Gk.cb)((0, Gk.f)(kk.leftStick, (0, Ck.j)().moveDeadzone))
      }
    }
    const BQ = ["Up", "Down", "Left", "Right"],
      IQ = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const dQ = new class {
      constructor() {
        this.state = cQ, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new EQ(this), this.padInput = new bQ(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(kk) {
        const Rk = kk.visible !== this.state.visible;
        this.state = kk;
        for (const jk of this.listeners) jk();
        Rk && yk.l.EA(GQ.e, kk.visible)
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      install() {
        const kk = Ak.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, gk.d)(document.activeElement),
            onFrame: kk => {
              this.onFrame(kk)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: kk => BQ.includes(kk) || !this.state.visible && kk === (0, Uk.k)("keyboardType")
          }),
          Rk = kk => {
            const Rk = kk.target;
            (0, gk.d)(Rk) && (Rk === this.pendingChatInput || (0, Ek.l)() ? this.open(Rk) : this.state.visible && Rk !== this.state.target && (this.ownedField = null, this.hide()))
          },
          jk = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          rk = kk => {
            kk.isTrusted && this.state.visible && (kk => !kk.repeat && !IQ.has(kk.key) && !(0, wQ.d)(kk.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(kk.key))(kk) && this.hide()
          },
          Yk = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...AQ(this.state.target)
            })
          };
        document.addEventListener("focusin", Rk, !0), document.addEventListener("focusout", jk, !0), window.addEventListener("keydown", rk, !0), window.addEventListener("resize", Yk);
        const Qk = yk.l.subscribe(zY.e, (() => {
            this.openChat()
          })),
          wk = yk.l.subscribe(GQ.i, (kk => {
            this.openForField(kk)
          }));
        return () => {
          kk(), document.removeEventListener("focusin", Rk, !0), document.removeEventListener("focusout", jk, !0), window.removeEventListener("keydown", rk, !0), window.removeEventListener("resize", Yk), yk.l.unsubscribe(Qk), yk.l.unsubscribe(wk), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const kk = (0, tj.d)();
        kk ? document.activeElement !== kk.input ? (this.clearPendingChat(), this.pendingChatInput = kk.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), kk.open()) : this.open(kk.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(kk) {
        (0, gk.d)(kk) ? (document.activeElement !== kk && kk.focus(), document.activeElement === kk && this.open(kk)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", kk)
      }
      open(kk) {
        var Rk;
        if (this.clearPendingChat(), this.ownedField = kk, this.state.visible && this.state.target === kk) return;
        this.restoreInputMode(), (0, gk.i)(kk), this.savedInputMode = kk.getAttribute("inputmode"), kk.setAttribute("inputmode", "none");
        const jk = {
          ...cQ,
          visible: !0,
          target: kk,
          kind: (0, tj.j)(kk) ? "chat" : null !== (Rk = (0, tj.f)(kk).kind) && void 0 !== Rk ? Rk : null,
          accentsFirst: (rk = LY.i.get().getCurrentLanguageCode(), gY.has(rk)),
          ...AQ(kk)
        };
        var rk;
        const Yk = UQ(jk),
          Qk = ((kk, Rk) => {
            for (let jk = 0; jk < kk.length; jk++) {
              const rk = kk[jk].findIndex((kk => "char" === kk.type && kk.char === Rk));
              if (-1 !== rk) return {
                row: jk,
                col: rk
              }
            }
            return null
          })(Yk, "q");
        this.padInput.reset(), this.setState({
          ...jk,
          focus: Qk,
          preferredX: kQ(Yk, Qk)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(cQ))
      }
      onFrame(kk) {
        if (this.releaseLostField()) return;
        const Rk = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(kk) : (0, gk.d)(Rk) && this.padInput.onHiddenFrame(kk, Rk)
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
    var lQ = jk(12663),
      SQ = jk(5554),
      qQ = jk(1606);
    const nQ = new Map(fY.map((kk => {
        let {
          command: Rk,
          action: jk
        } = kk;
        return [Rk, jk]
      }))),
      KQ = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      aQ = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        YA: "controller:keyboardTargetBookTitle"
      },
      pQ = kk => {
        const Rk = (() => {
          const [, kk] = (0, Jk.useReducer)((kk => kk + 1), 0);
          return kk
        })();
        (0, Jk.useEffect)((() => {
          if (!kk) return;
          const jk = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Yk of jk) kk.addEventListener(Yk, Rk);
          document.addEventListener("selectionchange", Rk);
          const rk = new MutationObserver(Rk);
          return rk.observe(kk, {
            attributeFilter: ["placeholder"]
          }), () => {
            rk.disconnect();
            for (const rk of jk) kk.removeEventListener(rk, Rk);
            document.removeEventListener("selectionchange", Rk)
          }
        }), [kk, Rk])
      },
      zQ = kk => {
        kk.preventDefault()
      },
      FQ = kk => {
        "mouse" !== kk.pointerType && kk.preventDefault()
      },
      HQ = () => {
        var kk;
        const {
          t: Rk
        } = (0, Yk.D)(), jk = (() => {
          const [kk, Rk] = (0, Jk.useState)(dQ.getState());
          return (0, Jk.useEffect)((() => dQ.subscribe((() => {
            Rk(dQ.getState())
          }))), []), kk
        })(), rk = (0, Ek.z)(), Qk = (0, Jk.useRef)(null);
        (0, Ck.p)(), (0, Ek.C)(), (0, Jk.useEffect)((() => {
          const kk = dQ.install(),
            Rk = null;
          return () => {
            kk(), null === Rk || void 0 === Rk || Rk()
          }
        }), []);
        const wk = (0, lQ.s)(),
          Tk = jk.visible && "chat" === jk.kind ? jk.target : null;
        pQ(Tk);
        const ck = null !== (kk = null === Tk || void 0 === Tk ? void 0 : Tk.value) && void 0 !== kk ? kk : "",
          yk = (0, TQ.e)(ck, ck.startsWith("/") ? (0, SQ.h)() : [], TQ.i.length),
          Ak = ck.startsWith("/"),
          Gk = Ak ? TQ.i.map(((kk, Rk) => {
            var jk;
            return null !== (jk = yk[Rk]) && void 0 !== jk ? jk : ""
          })) : wk;
        if ((0, Jk.useEffect)((() => {
            dQ.editor.setPhraseRow(Gk, Ak)
          })), (0, Jk.useEffect)((() => {
            const kk = Qk.current;
            if (kk) return kk.addEventListener("touchstart", zQ, {
              passive: !1
            }), () => {
              kk.removeEventListener("touchstart", zQ)
            }
          }), [jk.visible]), !jk.visible) return null;
        const Lk = UQ(jk),
          Dk = MY(Lk),
          bk = kk => "char" === kk.type ? QQ(kk.char, jk.page, jk.shift) : "phrase" === kk.type ? Gk[kk.phraseIndex] : (kk => {
            switch (kk) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === jk.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return KQ[eY(jk.page, jk.accentsFirst)[kk]];
              case "space":
                return Rk("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Rk("chat" === jk.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(kk.command),
          Bk = kk => {
            dQ.editor.pressKey(kk)
          };
        return (0, fk.jsxs)(qQ.b, {
          level: 3,
          ref: Qk,
          className: vk()(tj.m, "top" === jk.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: jk.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Lk.length,
            "--pad-keyboard-height": `${jk.maxHeightPx}px`
          },
          onPointerDown: FQ,
          onMouseDown: zQ,
          children: [(0, fk.jsx)(ZQ, {
            target: jk.target,
            label: jk.kind ? Rk(aQ[jk.kind]) : jk.target.placeholder || Rk("controller:keyboardTargetText")
          }), (0, fk.jsx)("div", {
            className: "PadKeyboardRows",
            children: Lk.map(((kk, Rk) => (0, fk.jsx)("div", {
              className: vk()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === kk[0].type
              }),
              children: kk.map(((kk, Yk) => {
                const Qk = rk && jk.focus.row === Rk && jk.focus.col === Yk,
                  wk = "command" === kk.type ? nQ.get(kk.command) : void 0;
                return (0, fk.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: kk.width / Dk * 100 + "%"
                  },
                  children: (0, fk.jsxs)(qQ.b, {
                    level: 2,
                    className: vk()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Qk,
                      PadKeyboardKeyCommand: "command" === kk.type,
                      PadKeyboardKeyPhrase: "phrase" === kk.type,
                      PadKeyboardKeyActive: "command" === kk.type && "shift" === kk.command && "off" !== jk.shift,
                      PadKeyboardKeySubmit: "command" === kk.type && "submit" === kk.command
                    }),
                    role: "button",
                    onClick: () => {
                      Bk({
                        row: Rk,
                        col: Yk
                      })
                    },
                    onTouchEnd: kk => {
                      var jk, rk;
                      kk.preventDefault(), jk = kk.changedTouches[0], rk = kk.currentTarget.getBoundingClientRect(), jk && jk.clientX >= rk.left && jk.clientX <= rk.right && jk.clientY >= rk.top && jk.clientY <= rk.bottom && Bk({
                        row: Rk,
                        col: Yk
                      })
                    },
                    children: [(0, fk.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: bk(kk)
                    }), rk && wk && (0, fk.jsx)(dY, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Uk.k)(wk)
                    })]
                  })
                }, Yk)
              }))
            }, Rk)))
          })]
        })
      },
      ZQ = kk => {
        let {
          target: Rk,
          label: jk
        } = kk;
        pQ(Rk);
        const rk = (0, Jk.useRef)(null),
          Yk = (0, Jk.useRef)(null),
          Qk = Rk instanceof HTMLTextAreaElement;
        (0, Jk.useLayoutEffect)((() => {
          const kk = rk.current,
            Rk = Yk.current;
          Qk ? kk.scrollTop = Rk.offsetTop - kk.clientHeight / 2 : kk.scrollLeft = Rk.offsetLeft - kk.clientWidth / 2
        }));
        const {
          value: wk,
          start: Tk,
          end: ck
        } = (0, gk.m)(Rk), yk = "password" === Rk.type ? "\u2022".repeat(wk.length) : wk;
        return (0, fk.jsxs)(qQ.b, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, fk.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: jk
          }), (0, fk.jsxs)("div", {
            ref: rk,
            className: vk()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Qk
            }),
            children: [(0, fk.jsx)("span", {
              children: yk.slice(0, Tk)
            }), (0, fk.jsx)("span", {
              ref: Yk,
              className: "PadKeyboardCaret"
            }), Tk !== ck && (0, fk.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: yk.slice(Tk, ck)
            }), (0, fk.jsx)("span", {
              children: yk.slice(ck)
            }), 0 === yk.length && Rk.placeholder && Rk.placeholder !== jk && (0, fk.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Rk.placeholder
            })]
          })]
        })
      };
    var oQ = jk(1888),
      tQ = jk(6433);
    const XQ = function() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        return Rk.map(Uk.k)
      },
      xQ = (kk, Rk) => {
        const jk = Wj(kk);
        return jk ? [{
          glyphs: [jk],
          labelKey: Rk
        }] : []
      },
      JQ = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      NQ = "--pad-hint-bar-clearance",
      vQ = "[data-pad-hint-bar-avoid]",
      fQ = kk => {
        const Rk = [];
        for (const jk of kk)(0, Mk.v)(jk) && Rk.push(jk.getBoundingClientRect());
        return Rk
      },
      iQ = kk => {
        if (!kk) return null;
        const Rk = (0, yr.d)(),
          jk = Rk ? fQ(((kk, Rk) => {
            const jk = kk.closest(vQ);
            return jk ? [jk] : ("popup" === Rk ? document : kk).querySelectorAll(vQ)
          })(Rk.root, Rk.layer.kind)) : [],
          rk = !Rk || Rk.root.hasAttribute("data-pad-shows-hud");
        if (((0, tQ.h)(null === Rk || void 0 === Rk ? void 0 : Rk.layer.kind, (0, tQ.i)()) || rk) && jk.push(...fQ(document.querySelectorAll(JQ.join(",")))), 0 === jk.length) return null;
        const {
          width: Yk,
          height: Qk
        } = kk.getBoundingClientRect(), wk = window.innerHeight - 8, Tk = (0, tQ.n)(wk, {
          width: Yk,
          height: Qk
        }, window.innerWidth / 2, jk, 8);
        return Tk === wk ? null : Math.round(window.innerHeight - Tk)
      },
      VQ = kk => {
        const Rk = document.documentElement.style,
          jk = kk ? `${Math.round(window.innerHeight-kk.getBoundingClientRect().top)}px` : "";
        Rk.getPropertyValue(NQ) !== jk && (jk ? Rk.setProperty(NQ, jk) : Rk.removeProperty(NQ))
      },
      sQ = () => {
        const {
          t: kk
        } = (0, Yk.D)(), {
          hideButtonHints: Rk
        } = (0, Ck.p)(), jk = (0, Ek.z)(), [rk, Qk] = (0, Jk.useState)(!1), [wk, yk] = (0, Jk.useState)([]), [Lk, Dk] = (0, Jk.useState)(null), bk = (0, Jk.useRef)(null), Bk = (0, Jk.useRef)(null);
        (0, GY.e)(GQ.e, (kk => {
          Qk(kk)
        })), (0, GY.e)(tQ.j, (() => {
          var kk;
          null === (kk = Bk.current) || void 0 === kk || kk.call(Bk)
        }));
        const Ik = jk && !Rk && !rk;
        return (0, Jk.useEffect)((() => {
          if (!Ik) return;
          let kk = null;
          const Rk = () => {
            const Rk = (() => {
                var kk;
                const Rk = Ak.b.getActiveConsumerName(),
                  jk = (0, tQ.g)();
                if (jk) {
                  const kk = (0, Uk.k)(jk),
                    Rk = "emoteWheel" === jk && "wheel" === (0, Ck.j)().emoteButton || !(0, Gk.E)(Ak.b.getLastFrame().values, kk) ? {
                      glyphs: XQ("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [kk],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Uk.B)(kk)],
                    labelKey: "controller:wheelChoose"
                  }, Rk, {
                    glyphs: XQ("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const rk = (0, yr.d)();
                if (!rk || "focus" !== Rk && "cursor" !== Rk) return (0, tQ.d)(Uk.k);
                const Yk = [],
                  Qk = {
                    glyphs: XQ("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  wk = (0, Pk.x)(rk.root),
                  Tk = wk ? !(0, Mk.D)(wk) : Boolean(rk.layer.close),
                  yk = !wk && rk.layer.closeLabelKey ? rk.layer.closeLabelKey : Qk.labelKey,
                  Ek = Tk ? [{
                    ...Qk,
                    labelKey: yk
                  }] : [],
                  Lk = Jj(rk.layer.kind) ? [{
                    glyphs: XQ("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Rk) return Yk.push({
                  glyphs: XQ("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Yk.push({
                  glyphs: XQ("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Yk.push(...Ek), Yk.push(...Lk), Yk.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), qr() && Yk.push({
                  glyphs: XQ("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Yk;
                const Dk = Wr.getFocused();
                Dk && (0, zr.b)(Dk) ? Yk.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Dk && (0, Pk.G)(Dk) ? Yk.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Yk.push({
                  glyphs: XQ("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const bk = Dk ? null === (kk = Bj(Dk)) || void 0 === kk ? void 0 : kk.dataset.padSecondary : void 0;
                bk && Yk.push({
                  glyphs: XQ("menuSecondary"),
                  labelKey: bk
                }), Yk.push(...null !== Dk && void 0 !== Dk && Dk.closest("[data-pad-friends-column]") ? [Qk] : Ek), Yk.push(...Lk);
                const Bk = "home" === rk.layer.kind;
                if (Rr(rk.root) || !Vj(rk.root) && !jr(rk) ? Bk && Yk.push({
                    glyphs: XQ("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : Yk.push({
                    glyphs: XQ("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), Bk && (Yk.push(...xQ("inventory", "controller:menusFriends")), bk || Yk.push({
                    glyphs: XQ("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), Yk.push(...xQ("pause", "general:menu")), Yk.push(...xQ("leaderboard", "controller:menusNotifications"))), "inGame" === ck.c.get("gameState") && "popup" !== rk.layer.kind && (0, yj.z)()) {
                  const kk = (0, Aj.j)(Uj.g.stack()) && kr();
                  Yk.push(...xQ("leaderboard", kk ? "controller:menusLobby" : "controller:menusClose"))
                }
                return Yk.push({
                  glyphs: XQ("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Yk
              })(),
              jk = iQ(bk.current),
              rk = ((kk, Rk) => `${kk.map((kk=>`${kk.glyphs.join("+")}:${kk.labelKey}`)).join("|")}@${Rk}`)(Rk, jk);
            rk !== kk && (kk = rk, (0, Tk.unstable_batchedUpdates)((() => {
              yk(Rk), Dk(jk)
            }))), VQ(bk.current)
          };
          Rk(), Bk.current = Rk;
          const jk = requestAnimationFrame(Rk),
            rk = setInterval(Rk, 150);
          return () => {
            Bk.current = null, cancelAnimationFrame(jk), clearInterval(rk), VQ(null)
          }
        }), [Ik]), (0, Jk.useLayoutEffect)((() => {
          if (!Ik) return;
          if (0 === wk.length) return void VQ(null);
          const kk = iQ(bk.current);
          kk === Lk ? VQ(bk.current) : Dk(kk)
        }), [Ik, wk, Lk]), Ik && 0 !== wk.length ? (0, fk.jsx)("div", {
          ref: bk,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Lk ? void 0 : {
            bottom: Lk
          },
          "aria-hidden": !0,
          children: wk.map((Rk => (0, fk.jsxs)("div", {
            className: "PadButtonHint",
            children: [Rk.glyphs.map((kk => (0, fk.jsx)(dY, {
              glyph: kk,
              className: "PadButtonHintGlyph"
            }, kk))), (0, fk.jsx)("span", {
              children: kk(Rk.labelKey)
            })]
          }, Rk.labelKey)))
        }) : null
      };
    var uQ = jk(2378);
    const PQ = [Mk.e, "label", "[data-pad-slider]"].join(","),
      mQ = "data-pad-cursor-probe",
      hQ = kk => {
        var Rk;
        const jk = (kk => {
          const Rk = [];
          for (let rk = kk; rk && rk !== document.body && rk !== document.documentElement && (Rk.push(rk), !(Rk.length > 8)); rk = rk.parentElement);
          const jk = document.documentElement.classList.contains(Ek.u) ? Rk[Rk.length - 1] : void 0;
          null === jk || void 0 === jk || jk.setAttribute(mQ, "");
          try {
            return Rk.map((kk => ({
              element: kk,
              cursor: getComputedStyle(kk).cursor
            })))
          } finally {
            null === jk || void 0 === jk || jk.removeAttribute(mQ)
          }
        })(kk);
        if ("pointer" !== (null === (Rk = jk[0]) || void 0 === Rk ? void 0 : Rk.cursor)) return null;
        let rk = 0;
        for (; rk + 1 < jk.length && "pointer" === jk[rk + 1].cursor;) rk++;
        return jk[rk].element
      },
      gQ = (kk, Rk, jk, rk) => {
        const Yk = rk.root.contains(kk) ? rk.root : null;
        for (let Qk = kk; Qk && Qk !== document.body && Qk !== document.documentElement; Qk = Qk.parentElement) {
          if (Qk instanceof HTMLElement && ak(Qk, Rk) && Zk(Qk, Rk, jk)) return Qk;
          if (Qk === Yk) break
        }
        return "home" === rk.layer.kind || "gamePage" === rk.layer.kind ? ((kk, Rk) => {
          const jk = document.scrollingElement;
          return jk instanceof HTMLElement && ![document.documentElement, document.body].some((Rk => {
            const jk = getComputedStyle(Rk),
              rk = "y" === kk ? jk.overflowY : jk.overflowX;
            return "hidden" === rk || "clip" === rk
          })) && Zk(jk, kk, Rk) ? jk : null
        })(Rk, jk) : null
      };
    const eQ = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Lk.b)(Gk.p), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const kk = Ak.b.register({
              name: "cursor",
              isActive: () => "cursor" === nr(),
              onFrame: kk => {
                this.onFrame(kk)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: kk => (0, Ak.e)(kk) || kk === (0, Uk.k)("menuConfirm") && (0, Pk.J)((0, Ek.c)())
            }),
            Rk = (0, yr.h)((kk => {
              const Rk = kk.getRoot();
              Rk && this.layerPoints.delete(Rk), Rk === this.layerRoot && (this.layerRoot = null)
            })),
            jk = yk.l.subscribe("appManagerUpdated|activeInputDevice", (kk => {
              "gamepad" !== kk && this.active && !this.hidden && this.hide()
            }));
          return () => {
            kk(), Rk(), yk.l.unsubscribe(jk), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Ek.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.EA()
        }
        activate(kk) {
          this.active = !0, this.hidden = !1;
          const Rk = dr();
          !Rk || Rk.root && Rk.root !== kk.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(kk), this.jumpTo(Rk.point))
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
          }, this.EA())
        }
        onFrame(kk) {
          const Rk = (0, yr.d)();
          if (!Rk) return;
          if (this.active || this.activate(Rk), this.followPage(Rk)) return;
          this.followLayer(Rk);
          const jk = kk.wokeDevice ? (0, Ek.c)() : null;
          if (jk && this.jumpTo(jk), !(0, Ek.l)()) return void this.hide();
          const rk = (0, Uk.k)("menuToggleCursor");
          if (kk.wasPressed(rk)) return Ak.b.consumeButton(rk), void Ir(this.getHandoff(null));
          if (this.handBackToFocus(kk)) return;
          const Yk = (0, Uk.k)("menuConfirm"),
            Qk = (0, Uk.k)("menuSecondary");
          if (kk.wasPressed((0, Uk.k)("menuBack"))) return (0, Pk.i)(Rk.root) || (0, Pk.f)(Rk.root) || (0, yr.b)(), void this.EA();
          if (Qr(null, kk, Rk)) return kk.wasReleased(Yk) && this.press && (this.updateHit(!1), this.updateConfirm(kk, Yk)), void this.EA();
          if (document.pointerLockElement) return void this.hide();
          const wk = Kr() ? {
              x: 0,
              y: 0
            } : (kk => {
              const Rk = (kk, Rk) => (kk ? 1 : 0) - (Rk ? 1 : 0);
              return {
                x: Rk(kk.isHeld("Right"), kk.isHeld("Left")),
                y: Rk(kk.isHeld("Down"), kk.isHeld("Up"))
              }
            })(kk),
            Tk = (0, Ck.j)().moveDeadzone,
            ck = ((kk, Rk) => {
              const jk = (0, Gk.f)(kk, dk(Rk));
              return Math.hypot(jk.x, jk.y)
            })(kk.leftStick, Tk) > 0 || 0 !== wk.x || 0 !== wk.y;
          if (this.hidden) {
            const Rk = kk.wasPressed(Yk),
              jk = kk.wasPressed(Qk);
            if (!ck && !qk(kk.rightStick) && !Rk && !jk && !kk.wokeDevice) return void this.EA();
            if (this.hidden = !1, this.updateHit(!1), Rk || jk) return Rk && (this.press = {
              kind: "ignored"
            }, kk.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.EA()
          }
          this.movePendingPageStart(ck);
          const yk = this.getPoint();
          this.state = Sk(this.state, {
            stick: kk.leftStick,
            moveDeadzone: Tk,
            dpad: wk,
            dtMs: kk.dtMs,
            cursorSpeedPercent: (0, Ck.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Lk = this.state.x !== yk.x || this.state.y !== yk.y,
            Dk = [Yk, Qk].some((Rk => kk.wasPressed(Rk) || kk.wasReleased(Rk)));
          (Lk || Dk || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Lk), this.updateConfirm(kk, Yk), this.updateSecondary(kk, Qk), this.updateScroll(kk, Rk), this.EA()
        }
        followPage(kk) {
          const Rk = "home" === kk.layer.kind || "gamePage" === kk.layer.kind,
            jk = this.page;
          if (this.page = Rk ? {
              key: (0, yr.n)(kk.layer),
              root: kk.root
            } : null, !this.page || !jk || jk.root !== kk.root || jk.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(kk), "hybrid" === Br()) return Lr = null, Er = null, Dr.lock(), !0;
          const {
            key: rk
          } = this.page;
          return this.pendingPageStart = {
            root: kk.root,
            key: rk,
            returning: Wr.notePageEnteredByCursor(rk),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(kk) {
          const Rk = this.pendingPageStart;
          if (!Rk) return;
          if (kk || Rk.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const jk = Rk.returning ? Wr.recallStop(Rk.root, Rk.key) : null;
          if (!jk && Rk.returning && performance.now() - Rk.enteredAtMs < 1e3) return;
          const rk = null !== jk && void 0 !== jk ? jk : Wr.pickInitial(Rk.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Rk.enteredAtMs
          });
          rk && (this.pendingPageStart = null, this.jumpTo((0, Pk.A)(rk)))
        }
        setLayer(kk) {
          this.layerRoot = kk.root, this.layerOrder = kk.order
        }
        followLayer(kk) {
          var Rk;
          if (kk.root === this.layerRoot) return;
          null !== (Rk = this.layerRoot) && void 0 !== Rk && Rk.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const jk = this.layerPoints.get(kk.root),
            rk = jk && kk.order <= this.layerOrder ? jk : Wr.getLayerStartPoint(kk.root);
          this.setLayer(kk), this.jumpTo(rk)
        }
        getHandoff(kk) {
          var Rk;
          return {
            point: this.getPoint(),
            element: null !== (Rk = this.interactive) && void 0 !== Rk ? Rk : this.findDraggedSliderNearby(),
            direction: kk
          }
        }
        findDraggedSliderNearby() {
          const kk = this.draggedSlider;
          if (null === kk || void 0 === kk || !kk.isConnected) return null;
          const Rk = kk.getBoundingClientRect(),
            {
              y: jk
            } = this.getPoint();
          return jk >= Rk.top - 40 && jk <= Rk.bottom + 40 ? kk : null
        }
        handBackToFocus(kk) {
          if (!Kr()) return !1;
          const Rk = Gk.v.find((Rk => kk.wasPressed(Rk)));
          return !!Rk && (jk = this.getHandoff(Rk), Lr = Ar(jk), Er = null, Dr.lock(), Ak.b.handOffHeldInput(), !0);
          var jk
        }
        getAssistContext() {
          const kk = this.interactive;
          if (null === kk || void 0 === kk || !kk.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Rk = kk.getBoundingClientRect();
          if (Rk.width > .4 * window.innerWidth || Rk.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const jk = (0, Ck.j)().cursorMagnetism && !(0, uQ.f)(kk) && !kk.closest("[data-pad-slider]"),
            rk = this.magnet && this.magnet !== kk && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Rk;
          return {
            overInteractive: !0,
            magnetTarget: jk ? {
              x: rk.left + rk.width / 2,
              y: rk.top + rk.height / 2
            } : null
          }
        }
        updateHit(kk) {
          this.lastHitTestMs = performance.now();
          const Rk = this.getPoint(),
            jk = document.elementFromPoint(Rk.x, Rk.y),
            rk = jk && !(0, bk.m)(jk) && (kk => {
              var Rk;
              const jk = (0, yr.d)();
              return !(jk && !jk.root.contains(kk) && !kk.closest(".tooltip-container")) || !(null !== (Rk = document.getElementById("root")) && void 0 !== Rk && Rk.contains(kk))
            })(jk) ? jk : null;
          if (rk !== this.hit) return (0, Pk.n)(this.hit, rk, Rk), this.hit = rk, void this.setInteractive(rk ? (kk => {
            const Rk = kk.closest(PQ);
            if (Rk) {
              var jk, rk;
              const kk = null !== (jk = null === (rk = Rk.parentElement) || void 0 === rk ? void 0 : rk.closest("[data-pad-focusable]")) && void 0 !== jk ? jk : Rk;
              return (0, Mk.D)(kk) ? {
                element: null,
                magnet: null
              } : {
                element: kk,
                magnet: Rk
              }
            }
            const Yk = hQ(kk);
            return {
              element: Yk,
              magnet: Yk
            }
          })(rk) : {
            element: null,
            magnet: null
          });
          kk && rk && (0, Pk.n)(rk, rk, Rk)
        }
        setInteractive(kk) {
          let {
            element: Rk,
            magnet: jk
          } = kk;
          this.interactive = Rk, this.magnet = jk
        }
        clearHover() {
          this.hit && (0, Pk.n)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const kk = this.hit;
          if (!kk || (0, Pk.G)(kk)) return {
            kind: "ignored"
          };
          const Rk = (0, zr.b)(kk),
            jk = kk.closest("[data-pad-slider]");
          return Rk && jk ? {
            kind: "slider",
            slider: jk,
            adjuster: Rk
          } : ((0, Pk.p)(kk, this.getPoint()), {
            kind: "pointer",
            target: kk
          })
        }
        applySliderFraction(kk) {
          var Rk;
          const jk = kk.slider.getBoundingClientRect(),
            rk = jk.height > jk.width,
            Yk = null === (Rk = kk.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Rk ? void 0 : Rk.getBoundingClientRect(),
            Qk = Yk ? rk ? Yk.height : Yk.width : 0,
            wk = (rk ? jk.height : jk.width) - Qk;
          if (wk <= 0) return;
          const Tk = rk ? jk.bottom - Qk / 2 - this.state.y : this.state.x - jk.left - Qk / 2;
          kk.adjuster.setFraction(Math.max(0, Math.min(1, Tk / wk)))
        }
        updateConfirm(kk, Rk) {
          kk.wasPressed(Rk) && (this.press = kk.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const jk = this.press;
          if (!jk) return;
          if (kk.isHeld(Rk)) return "slider" === jk.kind && this.applySliderFraction(jk), void this.updateRepeat();
          this.press = null;
          const rk = this.repeated;
          if (this.endRepeat(), !kk.wasReleased(Rk)) return void this.endPressWithoutClick(jk);
          const Yk = this.getPoint(),
            Qk = this.hit;
          if ("slider" === jk.kind && jk.adjuster.endDrag(), "pointer" === jk.kind) {
            const kk = null !== Qk && void 0 !== Qk ? Qk : jk.target.isConnected ? jk.target : null;
            kk && (0, Pk.t)(kk, Yk);
            const Rk = Qk && jk.target.isConnected && !rk ? ((kk, Rk) => {
              for (let jk = kk; jk; jk = jk.parentElement)
                if (jk.contains(Rk)) return jk;
              return null
            })(jk.target, Qk) : null;
            Rk && (Wr.noteCursorActivation(Rk), (0, bk.f)(Rk, new MouseEvent("click", (0, Pk.S)(Yk, 0, 0))), (0, Pk.g)(Rk), (0, Pk.Q)(Rk) && (0, Pk.M)(Rk))
          }
        }
        beginRepeat() {
          var kk, Rk, jk;
          const rk = null !== (kk = null === (Rk = this.hit) || void 0 === Rk ? void 0 : Rk.closest("[data-pad-repeat]")) && void 0 !== kk ? kk : null;
          this.repeatStop = rk, this.repeatKey = null !== (jk = null === rk || void 0 === rk ? void 0 : rk.getAttribute("data-pad-repeat")) && void 0 !== jk ? jk : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const kk = this.repeatStop;
          if (!kk) return;
          const Rk = this.hit;
          kk.isConnected && !(0, Mk.D)(kk) && kk.getAttribute("data-pad-repeat") === this.repeatKey && Rk && kk.contains(Rk) ? kk.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Wr.noteCursorActivation(kk), (0, bk.f)(kk, new MouseEvent("click", (0, Pk.S)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(kk) {
          "slider" === kk.kind && kk.adjuster.endDrag(), "pointer" === kk.kind && kk.target.isConnected && (0, Pk.t)(kk.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(kk, Rk) {
          kk.wasPressed(Rk) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !kk.isHeld(Rk) && (this.secondaryArmed = !1, kk.wasReleased(Rk) && this.hit && (0, Pk.k)(this.hit, this.getPoint(), 2))
        }
        updateScroll(kk, Rk) {
          const jk = nk(kk.rightStick, kk.dtMs);
          if (0 === jk.x && 0 === jk.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + jk.x,
            y: this.scrollRemainder.y + jk.y
          };
          const rk = Math.trunc(this.scrollRemainder.x),
            Yk = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - rk,
            y: this.scrollRemainder.y - Yk
          };
          const Qk = this.hit;
          if (!Qk) return;
          let wk = !1;
          if (0 !== Yk) {
            const kk = gQ(Qk, "y", Yk > 0 ? 1 : -1, Rk);
            kk && (kk.scrollBy({
              top: Yk,
              behavior: "instant"
            }), wk = !0)
          }
          if (0 !== rk) {
            const kk = gQ(Qk, "x", rk > 0 ? 1 : -1, Rk);
            kk && (kk.scrollBy({
              left: rk,
              behavior: "instant"
            }), wk = !0)
          }
          wk && (this.lastHitTestMs = -1 / 0)
        }
        EA() {
          hk.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      WQ = () => {
        const kk = (0, Jk.useMemo)((() => new sk), []),
          Rk = (0, Ek.z)();
        return (0, Jk.useEffect)((() => {
          if (!Rk) return;
          let jk = 0,
            rk = {
              of: null,
              atMs: 0,
              list: []
            };
          const Yk = document.getElementsByClassName(ar),
            Qk = kk => {
              for (const Rk of [...Yk]) Rk !== kk && Rk.classList.remove(ar)
            },
            wk = () => {
              var Rk;
              jk = requestAnimationFrame(wk);
              const Yk = (() => {
                const kk = Wr.getFocused();
                if (Wr.isActive() && null !== kk && void 0 !== kk && kk.isConnected) return kk;
                const Rk = eQ.getHighlighted();
                return null !== Rk && void 0 !== Rk && Rk.isConnected ? Rk : null
              })();
              Qk(Yk), Yk && !Yk.classList.contains(ar) && Yk.classList.add(ar);
              const Tk = null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.closest("[data-pad-reticle-box]")) && void 0 !== Rk ? Rk : Yk;
              kk.show(Tk ? ((kk, Rk) => {
                let jk = kk.left,
                  rk = kk.top,
                  Yk = kk.right,
                  Qk = kk.bottom;
                for (const wk of Rk) {
                  if (!wk) continue;
                  const kk = Xk(wk);
                  jk = Math.max(jk, kk.left), rk = Math.max(rk, kk.top), Yk = Math.min(Yk, kk.right), Qk = Math.min(Qk, kk.bottom)
                }
                return Yk <= jk || Qk <= rk ? null : {
                  left: jk,
                  top: rk,
                  width: Yk - jk,
                  height: Qk - rk
                }
              })(Tk.getBoundingClientRect(), (kk => {
                const Rk = performance.now();
                return (rk.of !== kk || Rk - rk.atMs > 500) && (rk = {
                  of: kk,
                  atMs: Rk,
                  list: [pk(kk, "y"), pk(kk, "x")]
                }), rk.list
              })(Tk)) : null)
            };
          return jk = requestAnimationFrame(wk), () => {
            cancelAnimationFrame(jk), Qk(null), kk.hide()
          }
        }), [Rk, kk]), (0, fk.jsx)(uk, {
          placer: kk,
          className: "PadFocusRing"
        })
      },
      OQ = (kk, Rk) => {
        kk.style.transform = `translate3d(${Rk.x}px, ${Rk.y}px, 0)`, kk.classList.toggle("Visible", Rk.visible), kk.classList.toggle("Pressed", Rk.pressed)
      },
      MQ = () => {
        const kk = (0, Jk.useRef)(null);
        return (0, Jk.useEffect)((() => {
          const Rk = hk.subscribe((Rk => {
            kk.current && OQ(kk.current, Rk)
          }));
          return kk.current && OQ(kk.current, hk.get()), Rk
        }), []), (0, fk.jsx)("div", {
          ref: kk,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, fk.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      kw = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Rw = "PadOverThirdParty",
      jw = new Set(kw.map((kk => kk.id))),
      rw = () => {
        const kk = kw.map((kk => {
            let {
              id: Rk,
              find: jk,
              startSelectors: rk
            } = kk;
            return (0, yr.j)({
              id: Rk,
              kind: "popup",
              getRoot: () => {
                const kk = jk(),
                  Rk = kk ? ((kk, Rk) => {
                    var jk;
                    for (const rk of Rk) {
                      const Rk = kk.querySelector(rk);
                      if (Rk) return Rk
                    }
                    return null !== (jk = [...kk.querySelectorAll("button")].find((kk => !kk.matches(".fc-cta-consent")))) && void 0 !== jk ? jk : null
                  })(kk, rk) : null;
                if (kk && Rk && !Rk.hasAttribute("data-pad-default-focus")) {
                  for (const Rk of kk.querySelectorAll("[data-pad-default-focus]")) Rk.removeAttribute("data-pad-default-focus");
                  for (const Rk of kk.querySelectorAll("[data-pad-hint-bar-avoid]")) Rk.removeAttribute("data-pad-hint-bar-avoid");
                  Rk.setAttribute("data-pad-default-focus", ""), ((kk, Rk) => {
                    let jk = kk;
                    for (let rk = kk.parentElement; rk && Rk.contains(rk) && !(rk.getBoundingClientRect().height >= window.innerHeight / 2); rk = rk.parentElement) jk = rk;
                    return jk
                  })(Rk, kk).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return kk
              },
              close: null,
              memoryKey: null
            })
          })),
          Rk = document.documentElement,
          jk = wk.f.onFrame((() => {
            const kk = (0, Ek.l)() ? (0, yr.d)() : null,
              jk = !!kk && (rk = kk.layer, jw.has(rk.id));
            var rk;
            Rk.classList.contains(Rw) !== jk && Rk.classList.toggle(Rw, jk)
          }));
        return () => {
          for (const Rk of kk) Rk();
          jk(), Rk.classList.remove(Rw)
        }
      },
      Yw = "PadLargePointer",
      Qw = () => {
        (0, Jk.useEffect)((() => {
          const kk = (0, bk.i)(document.body),
            Rk = Wr.install(),
            jk = eQ.install(),
            rk = rw();
          return () => {
            kk(), Rk(), jk(), rk()
          }
        }), []);
        const {
          largePointer: kk
        } = (0, Ck.p)(), Rk = (0, oQ.z)() && kk;
        return (0, Jk.useEffect)((() => {
          if (Rk) return document.documentElement.classList.add(Yw), () => {
            document.documentElement.classList.remove(Yw)
          }
        }), [Rk]), (0, Tk.createPortal)((0, fk.jsxs)(fk.Fragment, {
          children: [(0, fk.jsx)(sQ, {}), (0, fk.jsx)(WQ, {}), (0, fk.jsx)(MQ, {})]
        }), document.body)
      };
    var ww = jk(12669),
      Tw = jk(12697),
      yw = jk(12678);
    jk(12734);
    const Uw = (kk, Rk) => {
        const [jk, rk] = (0, Jk.useState)(!1), [Yk, Qk] = (0, Jk.useState)(null), wk = (0, Jk.useRef)(null), Tk = (0, Jk.useCallback)((kk => {
          wk.current = kk, Qk(kk)
        }), []), ck = (0, Jk.useCallback)((() => {
          rk(!1), Tk(null)
        }), [Tk]), Uk = (0, Jk.useCallback)((() => {
          rk(!0)
        }), []), Ak = (0, Jk.useCallback)(((kk, Rk) => {
          Tk((0, yw.E)(kk, Rk, wk.current))
        }), [Tk]);
        return (0, Jk.useLayoutEffect)((() => (Rk(jk), (0, tQ.v)(kk, jk), yk.l.EA(tQ.j), () => {
          Rk(!1), (0, tQ.v)(kk, !1), yk.l.EA(tQ.j)
        })), [jk, kk, Rk]), (0, GY.e)("appManagerUpdated|activeInputDevice", (kk => {
          "gamepad" !== kk && ck()
        })), (0, GY.e)("appManagerUpdated|gameState", (kk => {
          "inGame" !== kk && ck()
        })), (0, GY.e)("appManagerUpdated|menuStack", (() => {
          (0, yj.w)() && ck()
        })), {
          open: jk,
          picked: Yk,
          pickedRef: wk,
          show: Uk,
          aim: Ak,
          close: ck
        }
      },
      Aw = kk => {
        let {
          className: Rk,
          slotCount: jk,
          picked: rk,
          slotLabel: Yk,
          renderSlot: Qk,
          centre: wk,
          maskedSlot: Tk
        } = kk;
        const ck = Array.from({
          length: jk
        }, ((kk, Rk) => Rk));
        return (0, fk.jsx)("div", {
          className: vk()("EmoteWheelOverlay PadRadialWheel", Rk),
          children: (0, fk.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * yw.r + "rem",
              height: 2 * yw.r + "rem"
            },
            children: [(0, fk.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${yw.p} ${yw.p}`,
              children: [ck.map((kk => (0, fk.jsx)("path", {
                d: (0, yw.u)(kk, jk, yw.f, yw.j, yw.l),
                className: vk()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: kk === rk
                }),
                "aria-label": Yk(kk),
                "data-replay-mask-text": (null === Tk || void 0 === Tk ? void 0 : Tk(kk)) || void 0
              }, kk))), (0, fk.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: yw.f,
                cy: yw.f,
                r: yw.l
              }), (0, fk.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: yw.f,
                cy: yw.f,
                r: yw.j
              }), null !== rk && (0, fk.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, yw.u)(rk, jk, yw.f, yw.j, yw.l)
              })]
            }), ck.map((kk => {
              const Rk = (0, yw.B)(kk, jk);
              return (0, fk.jsx)("div", {
                className: vk()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: kk === rk
                }),
                style: {
                  left: `calc(50% + ${yw.e*Math.cos(Rk)}rem)`,
                  top: `calc(50% + ${yw.e*Math.sin(Rk)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === Tk || void 0 === Tk ? void 0 : Tk(kk)) || void 0,
                children: Qk(kk)
              }, kk)
            })), (0, fk.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: wk
            })]
          })
        })
      },
      Cw = TQ.i.length,
      Ew = () => {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = Uw("chat", xj.m), jk = (0, lQ.s)(), rk = (0, lQ.r)(), Qk = kk => void 0 !== rk[TQ.i[kk]];
        return (0, GY.e)(xj.l, (() => {
          Rk.open || (0, ww.f)() || (0, Tw.l)() || "inGame" !== ck.c.get("gameState") || (0, yj.w)() || !(0, tj.d)() || Rk.show()
        })), (0, GY.e)(xj.f, (kk => {
          Rk.open && Rk.aim(kk, Cw)
        })), (0, GY.e)(xj.k, (() => {
          var kk;
          if (!Rk.open) return;
          const rk = Rk.pickedRef.current;
          null !== rk ? TQ.l.claim(performance.now()) && (Rk.close(), null === (kk = (0, tj.d)()) || void 0 === kk || kk.sendLine(jk[rk])) : Rk.close()
        })), (0, GY.e)(xj.i, Rk.close), Rk.open ? (0, fk.jsx)(Aw, {
          className: "QuickChatWheel",
          slotCount: Cw,
          picked: Rk.picked,
          slotLabel: kk => jk[kk],
          renderSlot: kk => jk[kk],
          maskedSlot: Qk,
          centre: null === Rk.picked ? kk("controller:quickChatPick") : (0, fk.jsx)("span", {
            "data-replay-mask-text": Qk(Rk.picked) || void 0,
            children: jk[Rk.picked]
          })
        }) : null
      },
      Gw = () => {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = Uw("actionButton", Tw.o), [jk, rk] = (0, Jk.useState)([]);
        if ((0, GY.e)(Tw.g, (kk => {
            Rk.open || (0, ww.f)() || (0, xj.c)() || "inGame" !== ck.c.get("gameState") || (0, yj.w)() || (rk(kk), Rk.show())
          })), (0, GY.e)(Tw.c, (kk => {
            Rk.open && Rk.aim(kk, jk.length)
          })), (0, GY.e)(Tw.f, (() => {
            if (!Rk.open) return;
            const kk = Rk.pickedRef.current;
            Rk.close(), null !== kk && yk.l.EA(Tw.k, jk[kk])
          })), (0, GY.e)(Tw.e, Rk.close), !Rk.open) return null;
        const Qk = null !== Rk.picked ? jk[Rk.picked] : null;
        return (0, fk.jsx)(Aw, {
          className: "ActionWheel",
          slotCount: jk.length,
          picked: Rk.picked,
          slotLabel: Rk => {
            const rk = jk[Rk];
            return "reload" === rk.kind ? kk("controller:gameplayReload") : "customButton" === rk.kind ? rk.description || rk.icon : "touchButton" === rk.kind && "string" === typeof rk.label ? rk.label : ""
          },
          renderSlot: kk => (0, fk.jsx)(SY, {
            action: jk[kk]
          }),
          centre: Qk ? (0, fk.jsx)(SY, {
            action: Qk
          }) : kk("controller:actionWheelPick")
        })
      };
    var Lw = jk(117);
    const Dw = () => ((0, Jk.useEffect)((() => {
        var kk, Rk;
        const jk = (0, bk.i)(document.getElementById("root")),
          rk = (0, Ek.e)(),
          Yk = (() => {
            const kk = [yk.l.subscribe(kY.e, (() => {
                YY("blockBreak")
              })), yk.l.subscribe("damagedByOtherPlayer", (0, Mr.l)((() => {
                YY("damage")
              }))), yk.l.subscribe("yourAttackHit", (0, Mr.l)((kk => {
                let {
                  hitSelf: Rk
                } = kk;
                Rk || YY("hit")
              })))],
              Rk = wk.f.onActivePadChanged((kk => {
                kk && YY("connect")
              }));
            return () => {
              for (const Rk of kk) yk.l.unsubscribe(Rk);
              Rk()
            }
          })(),
          Qk = (() => {
            const kk = new UY({
              getVisitId: yY.getVisitSessionId,
              peekVisitId: yY.peekVisitSessionId,
              readReportedVisitId: () => {
                const kk = cY.m.getItem(AY);
                return "string" === typeof kk ? kk : null
              },
              writeReportedVisitId: kk => {
                cY.m.setItem(AY, kk)
              },
              isPadActive: Ek.l,
              getPadFamily: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = wk.f.getActivePad()) || void 0 === Rk ? void 0 : Rk.family) && void 0 !== kk ? kk : null
              },
              canReport: wY.isBloxdGa4Ready,
              getInputType: TY.b,
              lA: wY.logControllerUsedToGtag
            });
            let Rk = 0,
              jk = null;
            const rk = Yk => {
                null === jk && ("notReady" !== kk.check(Yk) || null !== jk || Rk >= 20 || (Rk++, jk = setTimeout((() => {
                  jk = null, rk(!1)
                }), 3e3)))
              },
              Yk = yk.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                rk(!0)
              })),
              Qk = (0, yY.onVisitStarted)((() => {
                Rk = 0, rk(!0)
              }));
            return () => {
              yk.l.unsubscribe(Yk), Qk(), null !== jk && clearTimeout(jk)
            }
          })(),
          Tk = wk.f.onFrame(((kk, Rk, jk) => {
            const rk = (0, Ek.t)(kk, jk);
            Ak.b.dispatch(kk, Rk, rk)
          }));
        let Uk = null !== (kk = null === (Rk = wk.f.getActivePad()) || void 0 === Rk ? void 0 : Rk.family) && void 0 !== kk ? kk : null;
        const Gk = wk.f.onActivePadChanged((kk => {
            var Rk, jk;
            (Ak.b.reset(), (0, Ek.v)(), yk.l.EA(wk.d, kk), (null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== Rk ? Rk : null) !== Uk) && (Uk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== jk ? jk : null, yk.l.EA(Ck.e, (0, Ck.j)()));
            !kk && (0, Ek.l)() && (0, Ek.y)(ck.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Lk = () => {
            "visible" !== document.visibilityState && Ak.b.clear()
          },
          Dk = () => {
            Ak.b.clear()
          };
        document.addEventListener("visibilitychange", Lk), window.addEventListener("blur", Dk), wk.f.start(), (0, QY.h)();
        const Bk = null;
        return () => {
          jk(), rk(), Yk(), Qk(), Tk(), Gk(), document.removeEventListener("visibilitychange", Lk), window.removeEventListener("blur", Dk), wk.f.stop(), null === Bk || void 0 === Bk || Bk()
        }
      }), []), (0, fk.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, fk.jsx)(FY, {}), (0, fk.jsx)(NY, {}), (0, fk.jsx)(vY, {}), (0, fk.jsx)(HQ, {}), (0, fk.jsx)(Qw, {}), (0, fk.jsx)(Ew, {}), (0, fk.jsx)(Gw, {})]
      })),
      bw = () => Lw.featureFlags.useControllerSupport ? (0, fk.jsx)(Dw, {}) : null;
    var Bw = jk(11991),
      Iw = jk(12741);
    const dw = new Set(QY.g),
      lw = kk => `${Iw.h}${(0,Ck.l)()}/${kk}`,
      Sw = kk => {
        if (!(0, Iw.e)(kk)) return null;
        const [Rk, jk] = kk.slice(Iw.h.length).split("/");
        return (0, Bw.d)(Rk) && dw.has(jk) ? (0, QY.e)(Rk, jk) : null
      };
    var qw = jk(12750);
    const nw = () => {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = (0, Ek.z)(), {
          gameState: jk,
          isUiHidden: rk
        } = (0, ck.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: Qk,
          sneakMode: wk
        } = (0, Ck.p)(), [Tk, yk] = (0, Jk.useState)(qw.c);
        return (0, GY.e)(zY.A, yk), Rk && !rk && "inGame" === jk && Tk ? (0, fk.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Qk && (0, fk.jsx)(dY, {
            glyph: (0, Uk.k)("toggle" === wk ? "sneak" : "sneakToggle")
          }), (0, fk.jsx)("span", {
            children: kk("controller:gameplaySneaking")
          })]
        }) : null
      },
      Kw = 12,
      aw = kk => {
        let {
          trigger: Rk,
          className: jk,
          children: rk
        } = kk;
        const Yk = (0, Jk.useRef)(null);
        return (0, Jk.useEffect)((() => {
          let kk = 0;
          const jk = pk(Rk, "y"),
            rk = () => {
              kk = requestAnimationFrame(rk);
              const Qk = Yk.current;
              if (!Qk || null === Rk || void 0 === Rk || !Rk.isConnected) return;
              const {
                left: wk,
                top: Tk
              } = function(kk, Rk, jk) {
                let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Qk = kk.left + kk.width / 2,
                  wk = Math.max(Kw, jk.width - Kw - Rk.width),
                  Tk = Math.min(Math.max(Qk - Rk.width / 2, Kw), wk),
                  ck = jk.height - rk;
                let yk = 0,
                  Uk = ck;
                if (Yk) {
                  const kk = Math.max(0, Yk.top),
                    rk = Math.min(ck, Yk.bottom);
                  rk - kk >= Math.max(jk.height / 2, Rk.height + 24) && (yk = kk, Uk = rk)
                }
                const Ak = kk.top + kk.height / 2 < (yk + Uk) / 2 ? Uk - Kw - Rk.height : yk + Kw;
                return {
                  left: Tk,
                  top: Math.max(Kw, Ak)
                }
              }(Rk.getBoundingClientRect(), {
                width: Qk.offsetWidth,
                height: Qk.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(NQ)) || 0, null !== jk && void 0 !== jk && jk.isConnected ? jk.getBoundingClientRect() : null);
              Qk.style.transform = `translate3d(${Math.round(wk)}px, ${Math.round(Tk)}px, 0)`, Qk.style.visibility = "visible"
            };
          return rk(), () => {
            cancelAnimationFrame(kk)
          }
        }), [Rk]), (0, fk.jsx)("div", {
          ref: Yk,
          className: jk,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: rk
        })
      };
    var pw = jk(1867),
      zw = jk(12758),
      Fw = jk(1970),
      Hw = jk(4357),
      Zw = jk(12762),
      ow = jk(12764);
    const tw = {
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
      Xw = () => {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = (0, Ek.z)(), jk = (0, zw.c)(), rk = (0, XY.i)("_tasks"), Qk = (0, XY.i)("_availableLeaderboards");
        if (!Rk) return null;
        const wk = (kk => {
          let {
            hasShop: Rk,
            hasTasksOrLeaderboards: jk,
            canInvite: rk
          } = kk;
          const Yk = [];
          return Rk && Yk.push("shop"), jk && Yk.push("tasks"), rk && Yk.push("invite"), Yk.push("leave"), Yk
        })({
          hasShop: jk,
          hasTasksOrLeaderboards: !(!rk && !Qk),
          canInvite: (0, Hw.c)()
        });
        return (0, fk.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: wk.map((Rk => {
            const {
              icon: jk,
              labelKey: rk
            } = tw[Rk], Yk = "leave" === Rk ? Fw.T : Fw.d;
            return (0, fk.jsx)(Yk, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (kk => {
                  switch (kk) {
                    case "shop":
                      return yk.l.EA(ow.i), void Uj.g.openPage(cj.r.SHOP);
                    case "tasks":
                      return void Uj.g.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Hw.f)();
                    case "leave":
                      (0, Zw.c)()
                  }
                })(Rk)
              },
              children: (0, fk.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, fk.jsx)(pw.e, {
                  name: jk
                }), (0, fk.jsx)("span", {
                  children: kk(rk)
                })]
              })
            }, Rk)
          }))
        })
      };
    var xw = jk(2584);
    const Jw = Gk.s,
      Nw = ["forward", "backward", "left", "right", "sprint"],
      vw = kk => kk.ctrlKey || kk.altKey || "Alt" === kk.key || "ArrowUp" === kk.key || "ArrowDown" === kk.key || "Tab" === kk.code || "/" === kk.key || "Slash" === kk.code;
    class fw {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Gk.Q).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(kk) {
        this.armed = kk
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Rk ? !kk.repeat && this.swallowedKeys.delete(kk.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(kk.code),
          continues: !1
        } : "Escape" === kk.key || kk.repeat && !this.swallowedKeys.has(kk.code) ? {
          swallow: !1,
          continues: !1
        } : jk ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(kk.code), {
          swallow: !0,
          continues: (0, Ek.i)(kk)
        })
      }
      onKeyUp(kk) {
        return this.swallowedKeys.delete(kk.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Yk = (0, Gk.l)(kk.values, this.previousHeld),
          Qk = null === jk ? -1 : (0, Gk.g)(jk),
          wk = Qk >= 0 && Yk[Qk] && !this.previousHeld[Qk],
          Tk = Yk.some(((kk, Rk) => kk && !this.previousHeld[Rk] && Rk !== Qk)),
          ck = Math.hypot(kk.leftStick.x, kk.leftStick.y) >= Jw,
          yk = Math.hypot(kk.rightStick.x, kk.rightStick.y) >= Jw,
          Uk = ck && !this.leftStickWasPressed || yk && !this.rightStickWasPressed;
        this.previousHeld = Yk, this.leftStickWasPressed = ck, this.rightStickWasPressed = yk;
        let Ak = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Ak = !0);
        const Ck = !Rk && wk && !rk,
          Ek = !Ck && this.armed && !Rk && (Tk || Uk);
        return (Ck || Ek) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Ek, Ak = !0), {
          continues: Ek,
          back: Ck,
          consumeHeld: Ak
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const iw = new Set([...xw.m, ...xw.C]),
      Vw = kk => ((kk, Rk, jk) => {
        const rk = Object.keys(Rk).filter((rk => !jk.has(rk) && Rk[rk].includes(kk)));
        return rk.length > 0 && rk.every((kk => Nw.includes(kk)))
      })(kk, xw.x, iw),
      sw = (kk, Rk, jk) => {
        const rk = new fw,
          Yk = kk => {
            if (!kk.isTrusted) return;
            const {
              swallow: jk,
              continues: Yk
            } = rk.onKeyDown(kk, !(0, Ek.G)(kk) || (0, Or.j)() || (0, yj.w)(), Vw(kk.code));
            jk && (kk.stopImmediatePropagation(), vw(kk) && kk.preventDefault()), Yk && ((0, Ek.y)("keyboardMouse"), Rk())
          },
          Qk = kk => {
            kk.isTrusted && rk.onKeyUp(kk) && (kk.stopImmediatePropagation(), vw(kk) && kk.preventDefault())
          },
          Tk = () => {
            rk.forgetKeys()
          };
        window.addEventListener("keydown", Yk, !0), window.addEventListener("keyup", Qk, !0), window.addEventListener("blur", Tk);
        const ck = wk.f.onFrame((kk => {
            const Yk = Ak.b.getActiveConsumerName(),
              Qk = jk(),
              wk = Qk ? (0, Uk.k)("menuBack") : null,
              Tk = null !== Yk && "gameplay" !== Yk,
              {
                continues: ck,
                back: yk,
                consumeHeld: Gk
              } = rk.onPadFrame(kk, Tk, wk, (0, Ek.p)(kk));
            if (Gk) {
              const kk = (0, Ck.j)().swapSticks ? "right" : "left";
              Ak.b.consumeAllHeld(rk.consumeLeavesMoveStick() ? kk : null)
            }
            yk ? null === Qk || void 0 === Qk || Qk() : ck && Rk()
          })),
          yk = (0, Or.n)(`pressToContinue:${kk}`, (() => rk.blocksGameplay()));
        return {
          setArmed: kk => {
            rk.setArmed(kk)
          },
          dispose: () => {
            window.removeEventListener("keydown", Yk, !0), window.removeEventListener("keyup", Qk, !0), window.removeEventListener("blur", Tk), ck(), yk()
          }
        }
      };
    var uw = jk(10170),
      Pw = jk(6442),
      mw = jk(5237),
      hw = jk(11994);
    const gw = kk => {
        let {
          text: Rk
        } = kk;
        return (0, fk.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Rk
        })
      },
      ew = kk => {
        let {
          label: Rk,
          hint: jk,
          options: rk,
          value: Qk,
          onChange: wk
        } = kk;
        const {
          t: Tk
        } = (0, Yk.D)();
        return (0, fk.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, fk.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, fk.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, fk.jsx)("div", {
                className: "SliderText",
                children: Rk
              }), jk && (0, fk.jsx)("div", {
                className: "ControllerSettingsHint",
                children: jk
              })]
            }), (0, fk.jsx)(mw.c, {
              options: rk.map((kk => ({
                label: "label" in kk ? kk.label : Tk(kk.labelKey),
                value: kk.value
              }))),
              value: Qk,
              onChange: kk => {
                wk(kk.value)
              }
            })]
          })
        })
      },
      Ww = kk => {
        let {
          settingKey: Rk,
          label: jk,
          range: rk,
          format: Yk
        } = kk;
        const Qk = (0, Ck.p)();
        return (0, fk.jsx)(uw.g, {
          name: jk,
          min: rk.min,
          max: rk.max,
          step: rk.step,
          padStep: rk.step,
          initValue: Qk[Rk],
          format: Yk,
          onChange: kk => {
            (0, Ck.m)({
              [Rk]: (0, hw.x)(kk, rk)
            })
          }
        })
      };
    var Ow = jk(12767),
      Mw = jk(12770);
    const kT = kk => kk instanceof DOMException && ("SecurityError" === kk.name || "NotAllowedError" === kk.name),
      RT = kk => {
        const [Rk] = [...kk.controllers].sort(((kk, Rk) => Mw.q[kk] - Mw.q[Rk]));
        return Mw.o[Rk]
      },
      jT = kk => {
        (0, Ow.e)().allowPhoneMotion().catch((Rk => {
          kk && kT(Rk) ? kk() : console.warn("Could not enable the motion sensor", Rk)
        }))
      },
      rT = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      YT = kk => {
        let {
          status: Rk
        } = kk;
        const {
          t: jk
        } = (0, Yk.D)(), [rk, Qk] = (0, Jk.useState)(null), wk = `${Rk.controllers.join(",")}|${Rk.phoneMotion}`;
        (0, Jk.useEffect)((() => {
          Qk(null)
        }), [wk]);
        const Tk = () => {
          (0, Ow.e)().connectController().then((kk => {
            Qk(kk > 0 ? "openFailed" : null)
          })).catch((kk => {
            kT(kk) ? Qk("needsClick") : console.warn("Could not connect motion controller", kk)
          }))
        };
        if (Rk.hidSupported) {
          let kk = jk("controller:settingsGyroConnectHint");
          return "needsClick" === rk ? kk = jk("controller:settingsGyroConnectNeedsClick") : "openFailed" === rk ? kk = jk("controller:settingsGyroOpenFailed") : Rk.controllers.length > 0 && (kk = jk("controller:settingsGyroConnected", {
            name: RT(Rk)
          })), (0, fk.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, fk.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, fk.jsx)("div", {
                className: "ControllerSettingsHint",
                children: kk
              }), (0, fk.jsx)(Fw.d, {
                onClick: Tk,
                children: jk("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Rk.phoneMotion) return (0, fk.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, fk.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === rk && (0, fk.jsx)("div", {
              className: "ControllerSettingsHint",
              children: jk("controller:settingsGyroAllowNeedsTap")
            }), (0, fk.jsx)(Fw.d, {
              onClick: () => {
                jT((() => {
                  Qk("needsTap")
                }))
              },
              children: jk("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const ck = rT[Rk.phoneMotion];
        return ck ? (0, fk.jsx)("div", {
          className: "ControllerSettingsHint",
          children: jk(ck)
        }) : null
      },
      QT = () => {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = (0, Ck.p)(), jk = (0, Ow.h)(), rk = (0, Ek.C)(), Qk = !jk.hidSupported && jk.phoneSupported && !jk.padConnected, wk = (jk.hidSupported || jk.phoneSupported) && !Qk, Tk = (0, Uk.k)("pause");
        return (0, fk.jsxs)(fk.Fragment, {
          children: [(0, fk.jsx)(gw, {
            text: kk("controller:settingsGyro")
          }), Qk && (0, fk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsGyroPhoneNeedsController")
          }), !wk && !Qk && (0, fk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk(jk.hidBlocked || jk.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), wk && (0, fk.jsx)(uw.d, {
            label: kk(jk.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Rk.gyroAiming,
            onClick: kk => {
              var Rk, jk;
              (0, Ck.m)({
                gyroAiming: kk
              });
              const rk = null === (Rk = null === (jk = navigator.userActivation) || void 0 === jk ? void 0 : jk.isActive) || void 0 === Rk || Rk;
              if (!kk || !rk) return;
              const Yk = (0, Ow.e)(),
                Qk = Yk.getStatus();
              Qk.hidSupported ? Yk.connectControllerIfNoneGranted().catch((kk => {
                console.warn("Motion controller picker unavailable", kk)
              })) : "needsPermission" === Qk.phoneMotion && jT()
            },
            circleInfoText: kk(jk.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), wk && jk.hidSupported && (0, fk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsGyroSteamHint")
          }), wk && Rk.gyroAiming && (0, fk.jsxs)(fk.Fragment, {
            children: [(0, fk.jsx)(YT, {
              status: jk
            }), (0, fk.jsx)(Ww, {
              settingKey: "gyroSensitivity",
              label: kk("controller:settingsGyroSensitivity"),
              range: hw.J,
              format: hw.F
            }), (0, fk.jsx)(ew, {
              label: kk("controller:settingsGyroActivation"),
              hint: "aiming" === Rk.gyroActivation && (0, fk.jsx)(Pw.e, {
                text: kk("controller:settingsGyroAimingHint", {
                  button: Pw.f
                }),
                glyph: (0, Uk.k)("use")
              }),
              options: hw.I,
              value: Rk.gyroActivation,
              onChange: kk => {
                (0, Ck.m)({
                  gyroActivation: kk
                })
              }
            }), "button" === Rk.gyroActivation && (0, fk.jsx)(ew, {
              label: kk("controller:settingsGyroButton"),
              hint: kk("controller:settingsGyroButtonHint"),
              options: hw.p.filter((kk => kk !== Tk || kk === Rk.gyroButton)).map((kk => ({
                label: IY(rk, kk),
                value: kk
              }))),
              value: Rk.gyroButton,
              onChange: kk => {
                (0, Ck.m)({
                  gyroButton: kk
                })
              }
            })]
          })]
        })
      };
    var wT = jk(2220);
    const TT = () => {
      const {
        t: kk
      } = (0, Yk.D)(), Rk = (0, Ck.p)(), jk = (0, Ek.C)();
      return (0, fk.jsxs)(fk.Fragment, {
        children: [(0, fk.jsx)(gw, {
          text: kk("controller:settingsAccessibility")
        }), (0, fk.jsx)(uw.d, {
          label: kk("controller:settingsSwapConfirmBack"),
          checked: (0, Uk.K)(Rk.swapConfirmBack, jk),
          onClick: kk => {
            (0, Ck.m)({
              swapConfirmBack: kk === (0, Uk.K)(null, jk) ? null : kk
            }), wT.e.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: kk("controller:settingsSwapConfirmBackInfo")
        }), (0, fk.jsx)(ew, {
          label: kk("controller:settingsButtonRepeat"),
          hint: kk("controller:settingsButtonRepeatHint"),
          options: hw.n,
          value: Rk.buttonRepeat,
          onChange: kk => {
            (0, Ck.m)({
              buttonRepeat: kk
            })
          }
        }), (0, fk.jsx)(ew, {
          label: kk("controller:settingsTapHoldTime"),
          hint: kk("controller:settingsTapHoldTimeHint"),
          options: hw.mb,
          value: Rk.tapHoldTime,
          onChange: kk => {
            (0, Ck.m)({
              tapHoldTime: kk
            })
          }
        }), (0, fk.jsx)(ew, {
          label: kk("controller:settingsEmoteButton"),
          hint: kk("wheel" === Rk.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: hw.A,
          value: Rk.emoteButton,
          onChange: kk => {
            (0, Ck.m)({
              emoteButton: kk
            })
          }
        }), (0, fk.jsx)(ew, {
          label: kk("controller:settingsAttackMode"),
          hint: kk("toggle" === Rk.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: hw.l,
          value: Rk.attackMode,
          onChange: kk => {
            (0, Ck.m)({
              attackMode: kk
            })
          }
        }), (0, fk.jsx)(uw.d, {
          label: kk("controller:settingsLargePointer"),
          checked: Rk.largePointer,
          onClick: kk => {
            (0, Ck.m)({
              largePointer: kk
            })
          },
          circleInfoText: kk("controller:settingsLargePointerInfo")
        })]
      })
    };
    var cT = jk(12772);
    const yT = new class {
        constructor(kk) {
          this.router = kk, this.current = null
        }
        claim(kk, Rk) {
          const jk = this.current;
          jk && (this.current = null, jk.release(), jk.onTakenOver());
          const rk = this.router.register({
              ...kk,
              name: "capture"
            }),
            Yk = {
              release: rk,
              onTakenOver: Rk
            };
          return this.current = Yk, () => {
            this.current === Yk && (this.current = null), rk()
          }
        }
      }(Ak.b),
      UT = kk => {
        (0, Jk.useEffect)((() => {
          if (!kk) return;
          const Rk = kk();
          let jk = !1;
          const rk = () => {
              jk || (jk = !0, Rk.onEnd())
            },
            Yk = yT.claim({
              isActive: () => !jk,
              onFrame: kk => {
                Rk.onFrame(kk, rk)
              }
            }, rk),
            Qk = void 0 === Rk.timeoutMs ? void 0 : window.setTimeout(rk, Rk.timeoutMs),
            wk = kk => {
              "Escape" === kk.key && (kk.preventDefault(), kk.stopPropagation(), rk())
            };
          return window.addEventListener("keydown", wk, !0), () => {
            jk = !0, Yk(), window.clearTimeout(Qk), window.removeEventListener("keydown", wk, !0)
          }
        }), [kk])
      },
      AT = kk => {
        let {
          row: Rk,
          capturing: jk,
          onCapture: rk,
          holdFillRef: Qk,
          onRebind: wk,
          swapped: Tk
        } = kk;
        const {
          t: ck
        } = (0, Yk.D)();
        if ("fixed" === Rk.kind) return (0, fk.jsx)(qQ.b, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, fk.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, fk.jsx)("div", {
              className: "ControlName",
              children: ck(Rk.labelKey)
            }), (0, fk.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, fk.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, fk.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, fk.jsx)(dY, {
                    glyph: "move" === Rk.stick ? (0, Uk.u)() : (0, Uk.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: yk
        } = Rk, Ak = (0, Uk.k)(yk), Ck = (0, Uk.m)(yk), Ek = Ak !== Ck && (0, Uk.d)(yk, Ck);
        return (0, fk.jsxs)(qQ.b, {
          level: 2,
          surface: "panel",
          className: vk()("ControlRow PadControlRow", {
            Capturing: jk
          }),
          children: [(0, fk.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, fk.jsx)("div", {
              className: "ControlName",
              children: ck(hw.g[yk])
            }), (0, fk.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!jk && (0, fk.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, fk.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    rk(yk)
                  },
                  children: (0, fk.jsx)(dY, {
                    glyph: Ak
                  })
                }), Ek && (0, fk.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: ck("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    wk(yk, Ck)
                  },
                  children: (0, fk.jsx)(pw.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), jk && (0, fk.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, fk.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, fk.jsx)("span", {
                    children: ck("controller:settingsCapturePrompt")
                  }), (0, fk.jsx)("div", {
                    ref: Qk,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, fk.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    rk(null)
                  },
                  children: "\xd7"
                })]
              }), jk && (0, fk.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, fk.jsx)(Pw.e, {
                  text: ck((0, Uk.d)(yk, (0, Uk.k)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Pw.f
                  }),
                  glyph: (0, Uk.k)("menuBack")
                })
              })]
            })]
          }), Tk.map((kk => (0, fk.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, fk.jsx)(Pw.e, {
              text: ck("controller:settingsSwapNotice", {
                action: ck(hw.g[kk]),
                button: Pw.f
              }),
              glyph: (0, Uk.k)(kk)
            })
          }, kk))), jk && (0, fk.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${hw.t}ms`
            }
          })]
        })
      },
      CT = [],
      ET = kk => {
        let {
          layoutSetting: Rk
        } = kk;
        const {
          t: jk
        } = (0, Yk.D)(), rk = (0, Ck.p)();
        (0, Ek.C)();
        const Qk = (0, Jk.useRef)(null),
          [wk, Tk] = (0, Jk.useState)(null),
          ck = (0, Jk.useCallback)(((kk, Rk) => {
            const jk = (0, Ck.j)().bindings;
            (0, Uk.H)(kk, Rk);
            const rk = (0, Uk.y)(jk, kk);
            Tk(rk.length > 0 ? {
              action: kk,
              swapped: rk
            } : null)
          }), []),
          [yk, Lk] = ((kk, Rk) => {
            const [jk, rk] = (0, Jk.useState)(null), Yk = (0, Jk.useMemo)((() => jk ? () => {
              const Yk = (0, Uk.k)("menuBack"),
                Qk = new hw.b(Yk, (0, Uk.k)("menuConfirm"), (kk => (0, Uk.d)(jk, kk)));
              return {
                onFrame: (rk, wk) => {
                  var Tk;
                  const ck = rk.frame.timestampMs,
                    yk = Qk.update({
                      ...rk,
                      isDown: kk => (0, Gk.E)(rk.frame.values, kk)
                    }, ck);
                  null === (Tk = kk.current) || void 0 === Tk || Tk.style.setProperty("width", 100 * Qk.getBindHoldProgress(ck) + "%"), yk && ("bind" === yk.kind ? (Ak.b.consumeButton(yk.button), Rk(jk, yk.button)) : Ak.b.consumeButton(Yk), wk())
                },
                onEnd: () => {
                  rk(null)
                },
                timeoutMs: hw.t
              }
            } : null), [jk, kk, Rk]);
            return UT(Yk), [jk, rk]
          })(Qk, ck),
          Dk = kk => {
            kk && Tk(null), Lk(kk)
          };
        (0, Jk.useEffect)((() => {
          if (!wk) return;
          const kk = window.setTimeout((() => {
            Tk(null)
          }), hw.lb);
          return () => {
            window.clearTimeout(kk)
          }
        }), [wk]);
        const bk = !rk.swapSticks && 0 === Object.keys(rk.bindings).length;
        return (0, fk.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, fk.jsx)("div", {
            className: "SliderText",
            children: jk("controller:settingsRemap")
          }), (0, fk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: jk("controller:settingsRemapHint")
          }), (0, fk.jsx)(Fw.T, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: bk,
            onClick: () => {
              Dk(null), Tk(null), (0, Uk.I)()
            },
            children: jk("controller:settingsResetAll")
          }), Rk, hw.db.map(((kk, Rk) => (0, fk.jsx)(cT.c, {
            title: jk(kk.titleKey),
            defaultOpen: 0 === Rk,
            children: kk.rows.map((kk => (0, fk.jsx)(AT, {
              row: kk,
              capturing: "action" === kk.kind && kk.action === yk,
              onCapture: Dk,
              holdFillRef: Qk,
              onRebind: ck,
              swapped: "action" === kk.kind && (null === wk || void 0 === wk ? void 0 : wk.action) === kk.action ? wk.swapped : CT
            }, "action" === kk.kind ? kk.action : kk.labelKey)))
          }, kk.titleKey)))]
        })
      },
      GT = kk => {
        let {
          deadzone: Rk,
          dotRef: jk,
          labelKey: rk
        } = kk;
        const {
          t: Qk
        } = (0, Yk.D)();
        return (0, fk.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, fk.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, fk.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Rk + "%",
                height: 100 * Rk + "%"
              }
            }), (0, fk.jsx)("div", {
              ref: jk,
              className: "ControllerTesterDot"
            })]
          }), (0, fk.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Qk(rk)
          })]
        })
      },
      LT = (kk, Rk, jk, rk) => {
        var Yk;
        kk && (kk.style.left = 50 + 50 * Math.max(-1, Math.min(1, Rk.x)) + "%", kk.style.top = 50 + 50 * Math.max(-1, Math.min(1, Rk.y)) + "%", null === (Yk = kk.parentElement) || void 0 === Yk || Yk.classList.toggle("Active", rk || Math.hypot(Rk.x, Rk.y) > jk))
      },
      DT = kk => {
        const Rk = {
            deadzone: kk.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          jk = {
            deadzone: kk.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return kk.swapSticks ? {
          left: jk,
          right: Rk
        } : {
          left: Rk,
          right: jk
        }
      },
      bT = () => {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = (() => {
          const [kk, Rk] = (0, Jk.useState)((() => wk.f.getActivePad()));
          return (0, GY.e)(wk.d, (() => {
            Rk(wk.f.getActivePad())
          })), kk
        })(), jk = DT((0, Ck.p)()), rk = (0, Jk.useRef)(null), Qk = (0, Jk.useRef)(null), Tk = (0, Jk.useRef)([]), ck = (0, Jk.useRef)(null), yk = (0, Jk.useRef)(null), [Ek, Lk] = (kk => {
          const [Rk, jk] = (0, Jk.useState)(!1), rk = (0, Jk.useMemo)((() => Rk ? () => {
            const Rk = (0, Uk.k)("menuBack"),
              rk = new hw.f;
            return {
              onFrame: (jk, Yk) => {
                var Qk;
                const wk = rk.update({
                  pressed: jk.wasPressed(Rk),
                  held: jk.isHeld(Rk)
                }, jk.frame.timestampMs);
                null === (Qk = kk.current) || void 0 === Qk || Qk.style.setProperty("width", 100 * wk + "%"), wk >= 1 && (Ak.b.consumeButton(Rk), Yk())
              },
              onEnd: () => {
                jk(!1)
              }
            }
          } : null), [Rk, kk]);
          return UT(rk), [Rk, jk]
        })(Qk);
        (0, Jk.useEffect)((() => {
          const kk = kk => {
            for (const jk of Gk.U) {
              const Rk = (0, Gk.g)(jk),
                rk = Tk.current[Rk];
              if (!rk) continue;
              const Yk = kk.values[Rk];
              rk.classList.toggle("Pressed", Yk >= Gk.s), (0, Gk.F)(Rk) && rk.style.setProperty("--trigger-fill", `${Math.round(100*Yk)}%`)
            }
            const Rk = DT((0, Ck.j)());
            LT(ck.current, kk.leftStick, Rk.left.deadzone, kk.values[(0, Gk.g)("LS")] >= Gk.s), LT(yk.current, kk.rightStick, Rk.right.deadzone, kk.values[(0, Gk.g)("RS")] >= Gk.s)
          };
          return Rk || kk((0, Gk.q)()), wk.f.onFrame(kk)
        }), [Rk]), (0, Jk.useEffect)((() => {
          Rk || Lk(!1)
        }), [Rk, Lk]), (0, Jk.useEffect)((() => {
          var kk;
          Ek && (null === (kk = rk.current) || void 0 === kk || kk.scrollIntoView({
            block: "nearest"
          }))
        }), [Ek]);
        const Dk = hw._.find((kk => kk.value === (null === Rk || void 0 === Rk ? void 0 : Rk.family)));
        return (0, fk.jsxs)("div", {
          ref: rk,
          className: vk()("SettingBox ControllerTester", {
            Testing: Ek
          }),
          children: [(0, fk.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, fk.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Rk && (0, fk.jsx)("div", {
                children: kk("controller:settingsTesterFamily", {
                  family: Dk ? kk(Dk.labelKey) : Rk.family
                })
              }), Rk && (0, fk.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Rk.id
              }), !Rk && (0, fk.jsx)("div", {
                children: kk("controller:settingsTesterNoPad")
              })]
            }), (Rk || Ek) && (0, fk.jsx)(Fw.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Lk(!Ek)
              },
              children: kk(Ek ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Rk && !Ek && (0, fk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsTesterHint")
          }), Ek && (0, fk.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, fk.jsx)(Pw.e, {
              text: kk("controller:settingsTesterTesting", {
                button: Pw.f
              }),
              glyph: (0, Uk.k)("menuBack")
            }), (0, fk.jsx)("div", {
              ref: Qk,
              className: "ControllerTesterExitFill"
            })]
          }), (0, fk.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, fk.jsx)(GT, {
              deadzone: jk.left.deadzone,
              dotRef: ck,
              labelKey: jk.left.labelKey
            }), (0, fk.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Gk.U.map((kk => {
                const jk = (0, Gk.g)(kk);
                return (0, fk.jsx)(qQ.b, {
                  level: 2,
                  ref: kk => {
                    Tk.current[jk] = kk
                  },
                  className: (0, Gk.F)(jk) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, fk.jsx)(dY, {
                    glyph: kk,
                    family: null === Rk || void 0 === Rk ? void 0 : Rk.family
                  })
                }, kk)
              }))
            }), (0, fk.jsx)(GT, {
              deadzone: jk.right.deadzone,
              dotRef: yk,
              labelKey: jk.right.labelKey
            })]
          })]
        })
      },
      BT = (0, Jk.memo)((function() {
        const {
          t: kk
        } = (0, Yk.D)(), Rk = (0, Ck.p)(), [jk, rk] = (0, Jk.useState)(!1);
        return (0, Jk.useEffect)((() => {
          if (!jk) return;
          const kk = window.setTimeout((() => {
            rk(!1)
          }), hw.lb);
          return () => {
            window.clearTimeout(kk)
          }
        }), [jk]), (0, fk.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, fk.jsx)(gw, {
            text: kk("controller:settingsLook")
          }), (0, fk.jsx)(Ww, {
            settingKey: "lookSensitivityX",
            label: kk("controller:settingsLookSensitivityX"),
            range: hw.fb,
            format: hw.H
          }), (0, fk.jsx)(Ww, {
            settingKey: "lookSensitivityY",
            label: kk("controller:settingsLookSensitivityY"),
            range: hw.fb,
            format: hw.H
          }), (0, fk.jsx)(Ww, {
            settingKey: "aimLookSensitivity",
            label: kk("controller:settingsAimLookSensitivity"),
            range: hw.i,
            format: hw.H
          }), (0, fk.jsx)(ew, {
            label: kk("controller:settingsLookCurve"),
            hint: kk("controller:settingsLookCurveHint"),
            options: hw.T,
            value: Rk.lookCurve,
            onChange: kk => {
              (0, Ck.m)({
                lookCurve: kk
              })
            }
          }), (0, fk.jsx)(uw.d, {
            label: kk("controller:settingsInvertLookX"),
            checked: Rk.invertLookX,
            onClick: kk => {
              (0, Ck.m)({
                invertLookX: kk
              })
            }
          }), (0, fk.jsx)(uw.d, {
            label: kk("controller:settingsInvertLookY"),
            checked: Rk.invertLookY,
            onClick: kk => {
              (0, Ck.m)({
                invertLookY: kk
              })
            }
          }), (0, fk.jsx)(Ww, {
            settingKey: "lookDeadzone",
            label: kk("controller:settingsLookDeadzone"),
            range: hw.z,
            format: hw.E
          }), (0, fk.jsx)(QT, {}), (0, fk.jsx)(gw, {
            text: kk("controller:settingsMovement")
          }), (0, fk.jsx)(Ww, {
            settingKey: "moveDeadzone",
            label: kk("controller:settingsMoveDeadzone"),
            range: hw.z,
            format: hw.E
          }), (0, fk.jsx)(uw.d, {
            label: kk("controller:settingsAutoSprint"),
            checked: Rk.autoSprint,
            onClick: kk => {
              (0, Ck.m)({
                autoSprint: kk
              })
            },
            circleInfoText: kk("controller:settingsAutoSprintInfo")
          }), (0, fk.jsx)(ew, {
            label: kk("controller:settingsSneak"),
            options: hw.jb,
            value: Rk.sneakMode,
            onChange: kk => {
              (0, Ck.m)({
                sneakMode: kk
              })
            }
          }), (0, fk.jsx)(gw, {
            text: kk("controller:settingsButtons")
          }), (0, fk.jsx)(ew, {
            label: kk("controller:settingsPromptFamily"),
            options: hw._,
            value: Rk.promptFamily,
            onChange: kk => {
              (0, Ck.m)({
                promptFamily: kk
              })
            }
          }), (0, fk.jsx)(uw.d, {
            label: kk("controller:settingsHideButtonHints"),
            checked: Rk.hideButtonHints,
            onClick: kk => {
              (0, Ck.m)({
                hideButtonHints: kk
              })
            }
          }), (0, fk.jsx)(uw.d, {
            label: kk("controller:settingsVibration"),
            checked: Rk.vibration,
            onClick: kk => {
              (0, Ck.m)({
                vibration: kk
              }), kk && YY("preview")
            }
          }), (0, fk.jsx)(Ww, {
            settingKey: "cursorSpeed",
            label: kk("controller:settingsCursorSpeed"),
            range: hw.y,
            format: hw.H
          }), (0, fk.jsx)(uw.d, {
            label: kk("controller:settingsCursorMagnetism"),
            checked: Rk.cursorMagnetism,
            onClick: kk => {
              (0, Ck.m)({
                cursorMagnetism: kk
              })
            }
          }), (0, fk.jsx)(uw.d, {
            label: kk("controller:settingsMenuBackToCategories"),
            checked: Rk.menuBackToCategories,
            onClick: kk => {
              (0, Ck.m)({
                menuBackToCategories: kk
              })
            }
          }), (0, fk.jsx)(ET, {
            layoutSetting: (0, fk.jsxs)(fk.Fragment, {
              children: [Uk.h.map((jk => (0, fk.jsx)(uw.d, {
                label: kk(hw.R[jk]),
                checked: (0, Uk.D)(jk, Rk),
                onClick: kk => {
                  rk(!(0, Uk.M)(jk, kk))
                }
              }, jk))), jk && (0, fk.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: kk("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, fk.jsx)(TT, {}), (0, fk.jsx)(gw, {
            text: kk("controller:settingsAlternatives")
          }), (0, fk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsAlternativesHint")
          }), (0, fk.jsx)(ew, {
            label: kk("controller:settingsMenuNavigation"),
            hint: kk("controller:settingsMenuNavigationHint"),
            options: hw.X,
            value: Rk.menuNavigation,
            onChange: kk => {
              (0, Ck.m)({
                menuNavigation: kk
              })
            }
          }), (0, fk.jsx)(ew, {
            label: kk("controller:settingsInventoryNavigation"),
            hint: kk("controller:settingsInventoryNavigationHint"),
            options: hw.N,
            value: Rk.inventoryNavigation,
            onChange: kk => {
              (0, Ck.m)({
                inventoryNavigation: kk
              })
            }
          }), (0, fk.jsx)(ew, {
            label: kk("controller:settingsQuickChat"),
            hint: kk("controller:settingsQuickChatHint"),
            options: hw.ab,
            value: Rk.quickChat,
            onChange: kk => {
              (0, Ck.m)({
                quickChat: kk
              })
            }
          }), (0, fk.jsx)(ew, {
            label: kk("controller:settingsLeaderboardButton"),
            hint: kk("controller:settingsLeaderboardButtonHint"),
            options: hw.S,
            value: Rk.leaderboardButton,
            onChange: kk => {
              (0, Ck.m)({
                leaderboardButton: kk
              })
            }
          }), (0, fk.jsx)(gw, {
            text: kk("controller:settingsTester")
          }), (0, fk.jsx)(bT, {})]
        })
      }));
    (0, Yk.b)(rk);
    for (const qT of (0, Qk.m)()) qT.connected ? wk.f.handleConnectionEvent(qT) : wk.f.handleDisconnectionEvent(qT);
    const IT = () => null !== wk.f.getActivePad(),
      dT = () => Qj.getState(),
      lT = () => Qj.isSteppingSlots(),
      ST = (kk, Rk) => {
        const jk = Wr.getFocused();
        Wr.isActive() && jk && kk.contains(jk) && Wr.setFocus(Rk, {
          scroll: !1
        })
      }
  },
  11953: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      d: () => yk
    });
    var rk = jk(1935),
      Yk = jk(1929);
    const Qk = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      wk = "28de",
      Tk = new Set(["1205"]),
      ck = (kk, Rk) => {
        const jk = (0, rk.d)(kk);
        if ((null === jk || void 0 === jk ? void 0 : jk.vendor) === wk) return Tk.has(jk.product) ? "steamdeck" : "xbox";
        if (jk && Qk[jk.vendor]) return Qk[jk.vendor];
        if ((0, Yk.c)(kk)) return "nintendo";
        const ck = `${kk} ${null!==Rk&&void 0!==Rk?Rk:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(ck) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(ck) ? "nintendo" : /steam deck/.test(ck) ? "steamdeck" : "xbox"
      },
      yk = kk => {
        var Rk;
        return (null === (Rk = (0, rk.d)(kk)) || void 0 === Rk ? void 0 : Rk.vendor) === wk
      }
  },
  12008: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => yk,
      e: () => Tk
    });
    var rk = jk(11950);
    const Yk = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Qk = new Set(["capture", "gameplay"]),
      wk = ["Up", "Down", "Left", "Right"],
      Tk = kk => wk.includes(kk),
      ck = .25;
    const yk = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(rk.Q).fill(!1), this.previousHeld = new Array(rk.Q).fill(!1), this.consumedButtons = new Array(rk.Q).fill(!1), this.suppressedReleases = new Array(rk.Q).fill(!1), this.wakeOwned = new Array(rk.Q).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, rk.q)()
      }
      register(kk) {
        return this.consumers.has(kk.name) && console.warn(`Controller consumer "${kk.name}" registered twice; the newer one replaces it.`), this.consumers.set(kk.name, kk), () => {
          var Rk;
          this.consumers.get(kk.name) === kk && (this.activeName === kk.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Rk = this.peek) || void 0 === Rk ? void 0 : Rk.over) === kk.name && (this.peek = null), this.consumers.delete(kk.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(kk) {
        return this.held[(0, rk.g)(kk)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(rk.Q).fill(!1), this.previousHeld = new Array(rk.Q).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, rk.q)()
      }
      dispatch(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = kk, this.previousHeld = this.held, this.held = (0, rk.l)(kk.values, this.previousHeld);
        for (let Qk = 0; Qk < rk.Q; Qk++) this.suppressedReleases[Qk] = !this.held[Qk] && this.consumedButtons[Qk], this.held[Qk] || (this.consumedButtons[Qk] = !1), this.wakeOwned[Qk] && (this.held[Qk] ? (this.consumedButtons[Qk] = !0, this.wakeOwned[Qk] = !1) : kk.values[Qk] < rk.M && (this.wakeOwned[Qk] = !1));
        Math.hypot(kk.leftStick.x, kk.leftStick.y) < ck && (this.leftStickConsumed = !1), Math.hypot(kk.rightStick.x, kk.rightStick.y) < ck && (this.rightStickConsumed = !1);
        const Yk = this.pickActive();
        if ((null === Yk || void 0 === Yk ? void 0 : Yk.name) !== this.activeName) {
          var wk, Tk, yk, Uk, Ak, Ck;
          const kk = this.activeName,
            Rk = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            jk = null !== (wk = null === Yk || void 0 === Yk || null === (Tk = Yk.peek) || void 0 === Tk ? void 0 : Tk.call(Yk)) && void 0 !== wk ? wk : null,
            Qk = null === kk && !!jk && !(null === (yk = this.consumers.get(jk.over)) || void 0 === yk || !yk.onPeekFrame),
            ck = jk && (jk.over === kk || Qk) ? jk : null,
            Ek = null !== this.peek && this.peek.over === (null === Yk || void 0 === Yk ? void 0 : Yk.name) ? this.peek : null;
          this.deactivateCurrent(null !== ck, null !== Ek), this.activeName = null !== (Uk = null === Yk || void 0 === Yk ? void 0 : Yk.name) && void 0 !== Uk ? Uk : null, null === kk || this.handOffPending || this.consumeAllHeld();
          const Gk = null === (Ak = null !== ck && void 0 !== ck ? ck : Ek) || void 0 === Ak ? void 0 : Ak.stick;
          "left" === Gk && Rk.left ? this.leftStickConsumed = !1 : "right" === Gk && Rk.right && (this.rightStickConsumed = !1), this.peek = ck, Yk || null === kk ? Yk && (null === (Ck = this.idleResume) || void 0 === Ck ? void 0 : Ck.name) === Yk.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: kk,
            left: Rk.left && this.leftStickConsumed,
            right: Rk.right && this.rightStickConsumed
          }, Yk && (this.idleResume = null);
          for (let Yk = 0; Yk < rk.Q; Yk++) this.previousHeld[Yk] && !this.held[Yk] && (this.suppressedReleases[Yk] = !0)
        }
        var Ek, Gk;
        (this.handOffPending = !1, Yk) && (jk && !Qk.has(Yk.name) && this.consumeWakePress(Yk), Yk.onFrame(this.buildInput(kk, Rk, jk)), this.peek && (null === (Ek = this.consumers.get(this.peek.over)) || void 0 === Ek || null === (Gk = Ek.onPeekFrame) || void 0 === Gk || Gk.call(Ek, this.buildInput(kk, Rk, !1, this.peek.stick))))
      }
      consumeWakePress(kk) {
        for (let Yk = 0; Yk < rk.Q; Yk++) {
          var Rk, jk;
          const Qk = rk.U[Yk];
          (null !== (Rk = null === (jk = kk.wakePressActs) || void 0 === jk ? void 0 : jk.call(kk, Qk)) && void 0 !== Rk ? Rk : wk.includes(Qk)) || (this.held[Yk] ? this.consumedButtons[Yk] = !0 : this.lastFrame.values[Yk] >= rk.L && (this.wakeOwned[Yk] = !0))
        }
      }
      pickActive() {
        for (const kk of Yk) {
          const Rk = this.consumers.get(kk);
          if (Rk && Rk.isActive()) return Rk
        }
        return null
      }
      deactivateCurrent() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var jk, rk, Yk, Qk;
        this.activeName && (null === (jk = this.consumers.get(this.activeName)) || void 0 === jk || null === (rk = jk.onDeactivate) || void 0 === rk || rk.call(jk, kk));
        this.peek && !Rk && (null === (Yk = this.consumers.get(this.peek.over)) || void 0 === Yk || null === (Qk = Yk.onDeactivate) || void 0 === Qk || Qk.call(Yk, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Yk = 0; Yk < rk.Q; Yk++) this.held[Yk] && (this.consumedButtons[Yk] = !0);
        const {
          leftStick: Rk,
          rightStick: jk
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== kk && (this.leftStickConsumed || Math.hypot(Rk.x, Rk.y) >= ck), this.rightStickConsumed = "right" !== kk && (this.rightStickConsumed || Math.hypot(jk.x, jk.y) >= ck)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(kk) {
        const Rk = (0, rk.g)(kk);
        this.held[Rk] && (this.consumedButtons[Rk] = !0)
      }
      buildInput(kk, Rk, jk, Yk) {
        const Qk = this.held,
          wk = this.previousHeld,
          Tk = Yk ? new Array(rk.Q).fill(!0) : [...this.consumedButtons],
          ck = Yk ? Tk : [...this.suppressedReleases],
          yk = !this.leftStickConsumed && (!Yk || "left" === Yk),
          Uk = !this.rightStickConsumed && (!Yk || "right" === Yk);
        return {
          frame: kk,
          dtMs: Rk,
          isHeld: kk => {
            const Rk = (0, rk.g)(kk);
            return Qk[Rk] && !Tk[Rk]
          },
          wasPressed: kk => {
            const Rk = (0, rk.g)(kk);
            return Qk[Rk] && !wk[Rk] && !Tk[Rk]
          },
          wasReleased: kk => {
            const Rk = (0, rk.g)(kk);
            return !Qk[Rk] && wk[Rk] && !ck[Rk]
          },
          value: Rk => {
            const jk = (0, rk.g)(Rk);
            return Tk[jk] ? 0 : kk.values[jk]
          },
          leftStick: yk ? kk.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Uk ? kk.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: jk
        }
      }
    }
  },
  11989: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ck.e,
      h: () => Ck.h,
      j: () => pk,
      l: () => zk,
      m: () => Fk,
      p: () => Hk
    });
    var rk = jk(76),
      Yk = jk(1094),
      Qk = jk(29),
      wk = jk(1963),
      Tk = jk(39),
      ck = jk(11991),
      yk = jk(11950),
      Uk = jk(11985),
      Ak = jk(11946),
      Ck = jk(2602),
      Ek = jk(11994);
    const Gk = {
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
      Lk = "controllerSettings",
      Dk = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      bk = ["auto", ...ck.b],
      Bk = kk => Rk => "number" === typeof Rk && Number.isFinite(Rk) ? (0, Ek.x)(Rk, kk) : void 0,
      Ik = kk => "boolean" === typeof kk ? kk : void 0,
      dk = kk => Rk => (0, Yk.g)(kk, Rk) ? Rk : void 0,
      lk = {
        lookSensitivityX: Bk(Ek.fb),
        lookSensitivityY: Bk(Ek.fb),
        aimLookSensitivity: Bk(Ek.i),
        invertLookX: Ik,
        invertLookY: Ik,
        lookCurve: dk(yk.J),
        lookDeadzone: Bk(Ek.z),
        moveDeadzone: Bk(Ek.z),
        swapSticks: Ik,
        autoSprint: Ik,
        sneakMode: dk(["toggle", "hold"]),
        tapHoldTime: dk(["short", "medium", "long"]),
        attackMode: dk(["hold", "toggle"]),
        promptFamily: dk(bk),
        hideButtonHints: Ik,
        vibration: Ik,
        cursorSpeed: Bk(Ek.y),
        cursorMagnetism: Ik,
        buttonRepeat: dk(yk.j),
        largePointer: Ik,
        menuBackToCategories: Ik,
        swapConfirmBack: Ik,
        menuNavigation: dk(["hybrid", "focus", "cursor"]),
        inventoryNavigation: dk(["hybrid", "slot", "cursor"]),
        quickChat: dk(["wheel", "off"]),
        leaderboardButton: dk(["shop", "leaderboard"]),
        gyroAiming: Ik,
        gyroSensitivity: Bk(Ek.J),
        gyroActivation: dk(["always", "aiming", "button"]),
        gyroButton: dk(yk.U),
        emoteButton: dk(["tapHold", "wheel"])
      },
      Sk = [{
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
      qk = kk => {
        const Rk = {};
        if ("object" !== typeof kk || null === kk) return Rk;
        for (const [jk, rk] of Object.entries(kk)) Object.prototype.hasOwnProperty.call(Uk.f, jk) && (0, Yk.g)(yk.U, rk) && (Rk[jk] = rk);
        return Rk
      },
      nk = kk => {
        const Rk = {};
        for (const jk of Object.keys(Gk))("bindings" === jk ? Object.keys(kk.bindings).length > 0 : kk[jk] !== Gk[jk]) && (Rk[jk] = kk[jk]);
        0 !== Object.keys(Rk).length ? Tk.k.setItem(Lk, Rk) : Tk.k.removeItem(Lk)
      };
    let Kk = (() => {
        const kk = Tk.k.getItem(Lk),
          Rk = (kk => {
            const Rk = "object" === typeof kk && null !== kk ? kk : {},
              jk = {
                ...Gk,
                bindings: qk(Rk.bindings)
              };
            for (const Yk of Object.keys(lk)) {
              const kk = lk[Yk](Rk[Yk]);
              void 0 !== kk && (jk[Yk] = kk)
            }
            const rk = Object.keys(Rk).filter((kk => !!Object.prototype.hasOwnProperty.call(Gk, kk) && ("bindings" === kk ? "object" !== typeof Rk.bindings || null === Rk.bindings || Object.keys(Rk.bindings).length !== Object.keys(jk.bindings).length : jk[kk] !== Rk[kk])));
            return rk.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${rk.join(", ")}`), jk
          })(kk);
        return null !== kk && void 0 !== kk && nk(Rk), Rk
      })(),
      ak = {
        ...Kk,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const kk = {},
            Rk = new URLSearchParams(window.location.search);
          for (const {
              param: jk,
              key: rk
            }
            of Sk) {
            const Yk = lk[rk](Rk.get(jk));
            void 0 !== Yk && (kk[rk] = Yk)
          }
          return kk
        })()
      };
    const pk = () => ak,
      zk = () => {
        var kk, Rk;
        const jk = pk().promptFamily;
        return "auto" !== jk ? jk : null !== (kk = null === (Rk = Ak.f.getActivePad()) || void 0 === Rk ? void 0 : Rk.family) && void 0 !== kk ? kk : "xbox"
      },
      Fk = kk => {
        const Rk = ak;
        Kk = {
          ...Kk,
          ...kk
        }, nk(Kk), ak = {
          ...ak,
          ...kk
        }, (kk => {
          Qk.l.EA(Ck.h, ak), Dk.some((Rk => kk[Rk] !== ak[Rk])) && Qk.l.EA(Ck.e, ak)
        })(Rk)
      },
      Hk = () => {
        const [kk, Rk] = (0, rk.useState)(ak);
        return (0, wk.e)(Ck.h, Rk), kk
      }
  },
  12496: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    const rk = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Yk = kk => rk.has(kk)
  },
  11946: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak.b,
      f: () => Lk
    });
    var rk = jk(11950),
      Yk = jk(11953),
      Qk = jk(11958),
      wk = jk(11967),
      Tk = jk(1916),
      ck = jk(1943),
      yk = jk(1929),
      Uk = jk(11973),
      Ak = jk(2602);
    const Ck = Qk.i.max,
      Ek = kk => {
        const Rk = new Array(rk.Q).fill(0);
        for (let jk = 0; jk < rk.Q && jk < kk.buttons.length; jk++) {
          const Yk = kk.buttons[jk];
          Rk[jk] = Yk.pressed && !(0, rk.F)(jk) ? Math.max(Yk.value, rk.s) : Yk.value
        }
        return Rk
      },
      Gk = (kk, Rk) => {
        var jk, rk;
        return {
          x: null !== (jk = kk.axes[Rk]) && void 0 !== jk ? jk : 0,
          y: null !== (rk = kk.axes[Rk + 1]) && void 0 !== rk ? rk : 0
        }
      };
    const Lk = new class {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wk.d;
        this.readGamepads = kk, this.requireTrustedPads = Rk, this.nativeReader = jk, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, Tk.e)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = kk => {
          kk.isTrusted && this.trustedIndices.add(kk.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = kk => {
          this.trustedIndices.delete(kk.gamepad.index)
        }, this.vA = kk => {
          if (this.rafId = 0, !this.running) return;
          const Rk = 0 === this.lastTimestampMs ? 16 : Math.min(100, kk - this.lastTimestampMs);
          this.lastTimestampMs = kk;
          try {
            this.poll(kk, Rk)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.vA))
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
          Rk = kk ? this.readPad(kk) : null;
        return Rk && Rk.id === this.activeInfo.id ? kk : null
      }
      poll(kk, Rk) {
        var jk, Yk;
        const wk = this.readPads();
        let Tk = null,
          ck = !1;
        const yk = [],
          Uk = Math.max(wk.length, this.slots.length);
        for (let Ik = 0; Ik < Uk; Ik++) {
          var Ak;
          const Rk = Ik < wk.length ? wk[Ik] : null,
            jk = Rk ? this.readPad(Rk) : null;
          if (!jk || !jk.connected || !this.isUsable(jk)) {
            this.slots[Ik] = null;
            continue
          }
          let Yk = this.slots[Ik];
          Yk && Yk.id === jk.id || (Yk = {
            id: jk.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new Qk.e,
            rightRest: new Qk.e
          }, this.slots[Ik] = Yk);
          const Uk = Gk(jk, 0),
            Lk = Gk(jk, 2),
            Dk = "standard" === jk.mapping ? 0 : Qk.l,
            bk = null === Yk.lastPollMs ? 0 : Math.min(Math.max(0, kk - Yk.lastPollMs), Qk.j);
          Yk.lastPollMs = kk, Yk.leftInBandMs = Math.hypot(Uk.x, Uk.y) < Ck ? null === Yk.leftInBandMs ? 0 : Yk.leftInBandMs + bk : null, Yk.rightInBandMs = Math.hypot(Lk.x, Lk.y) < Ck ? null === Yk.rightInBandMs ? 0 : Yk.rightInBandMs + bk : null, !Yk.leftSettled && null !== Yk.leftInBandMs && Yk.leftInBandMs >= Dk && (Yk.leftSettled = !0), !Yk.rightSettled && null !== Yk.rightInBandMs && Yk.rightInBandMs >= Dk && (Yk.rightSettled = !0), Yk.leftRest.observe(Uk, kk), Yk.rightRest.observe(Lk, kk);
          const Bk = Ek(jk),
            dk = (0, rk.l)(Bk, Yk.held),
            lk = Yk.held,
            Sk = dk.map(((kk, Rk) => kk && !lk[Rk]));
          Yk.held = dk;
          const qk = {
            pad: jk,
            slot: Yk,
            values: Bk
          };
          Ik === (null === (Ak = this.activeInfo) || void 0 === Ak ? void 0 : Ak.index) && jk.id === this.activeInfo.id ? (Tk = qk, ck = Sk.includes(!0)) : Sk.includes(!0) && yk.push({
            polled: qk,
            rose: Sk
          })
        }
        const Lk = this.slots.some((kk => null !== kk));
        if (Lk !== this.anyPadConnected) {
          this.anyPadConnected = Lk;
          for (const kk of this.connectedListeners) kk()
        }
        const Dk = null !== (jk = null === (Yk = Tk) || void 0 === Yk ? void 0 : Yk.slot.held) && void 0 !== jk ? jk : [],
          bk = ck ? void 0 : yk.find((kk => {
            let {
              rose: Rk
            } = kk;
            return Rk.some(((kk, Rk) => kk && !Dk[Rk]))
          }));
        if (bk ? (Tk = bk.polled, this.setActive(bk.polled.pad)) : this.activeInfo && !Tk && this.setActive(null), !Tk || !this.activeInfo) return;
        const Bk = ((kk, Rk) => {
          let {
            pad: jk,
            slot: Yk,
            values: Qk
          } = kk;
          const wk = (0, rk.q)(Rk);
          return wk.values = Qk, Yk.leftSettled && (wk.leftStick = Yk.leftRest.apply(Gk(jk, 0))), Yk.rightSettled && (wk.rightStick = Yk.rightRest.apply(Gk(jk, 2))), wk
        })(Tk, kk);
        for (const rk of this.frameListeners) rk(Bk, Rk, this.activeInfo)
      }
      readPad(kk) {
        const Rk = this.readSnapshot(kk);
        return Rk && (0, yk.g)(Rk) ? (0, Uk.d)(Rk) : Rk
      }
      readSnapshot(kk) {
        if (this.nativeReader) try {
          return this.nativeReader(kk)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, wk.k)(kk)
      }
      isUsable(kk) {
        if ((0, Tk.g)(kk.id)) return !1;
        const Rk = !this.requireTrustedPads || this.trustedIndices.has(kk.index);
        return (0, Tk.d)(kk, this.androidChromium) ? Rk : (this.warnedNonStandardIds.has(kk.id) || (this.warnedNonStandardIds.add(kk.id), console.warn(`Controller "${kk.id}" has no standard button mapping, so it is ignored.`)), Rk && (0, ck.d)(kk), !1)
      }
      setActive(kk) {
        this.activeInfo = kk ? {
          index: kk.index,
          id: kk.id,
          family: (0, Yk.c)(kk.id, kk.vendorName)
        } : null;
        for (const Rk of this.connectionListeners) Rk(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (kk) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", kk)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.vA))
      }
    }(wk.g, !0);
    Lk.listenForConnections()
  },
  12509: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk
    });
    const rk = {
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
  12632: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      h: () => Tk
    });
    var rk = jk(29),
      Yk = jk(12621);
    let Qk = !1;
    const wk = () => Qk,
      Tk = kk => {
        kk !== Qk && (Qk = kk, rk.l.EA(Yk.p, Qk))
      }
  },
  12627: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      f: () => ck
    });
    var rk = jk(29),
      Yk = jk(12621);
    let Qk = null,
      wk = 0;
    const Tk = () => Qk,
      ck = kk => {
        null === kk && null === Qk || (Qk = null === kk ? null : {
          id: ++wk,
          holdMs: kk
        }, rk.l.EA(Yk.t, Qk))
      }
  },
  12635: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      f: () => Tk
    });
    var rk = jk(29),
      Yk = jk(12621);
    let Qk = !1;
    const wk = () => Qk,
      Tk = kk => {
        kk !== Qk && (Qk = kk, rk.l.EA(Yk.x, Qk))
      }
  },
  12750: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Tk
    });
    var rk = jk(29),
      Yk = jk(12621);
    let Qk = !1;
    const wk = () => Qk,
      Tk = kk => {
        kk !== Qk && (Qk = kk, rk.l.EA(Yk.A, Qk))
      }
  },
  12561: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk
    });
    class rk {
      constructor() {
        this.downAtMs = null
      }
      update(kk, Rk, jk, rk) {
        if (kk) return this.downAtMs = jk, null;
        if (null === this.downAtMs) return null;
        const Yk = jk - this.downAtMs >= rk;
        return Rk ? Yk ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Yk ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12028: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      e: () => Ck,
      g: () => Tk,
      h: () => Ik,
      l: () => Bk
    });
    var rk = jk(39),
      Yk = jk(11991),
      Qk = jk(11950);
    const wk = (() => {
        try {
          return jk(12037)
        } catch {
          return null
        }
      })(),
      Tk = [...Qk.U, "LeftStick", "RightStick"],
      ck = new Map,
      yk = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Uk = (new Set(Object.values(yk)), {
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
      Ak = (kk, Rk) => {
        var jk, rk;
        return null !== (jk = null === (rk = Uk[yk[kk]]) || void 0 === rk ? void 0 : rk[Rk]) && void 0 !== jk ? jk : 1
      },
      Ck = (kk, Rk) => {
        const jk = `./${yk[kk]}/${Rk}.svg`;
        let rk = ck.get(jk);
        return void 0 === rk && (rk = wk ? wk(jk) : "", ck.set(jk, rk)), rk
      },
      Ek = new Set,
      Gk = [],
      Lk = kk => {
        if (!Ek.has(kk)) {
          Ek.add(kk);
          for (const Rk of Tk) {
            const jk = Ck(kk, Rk);
            if (jk) {
              const kk = new Image;
              kk.crossOrigin = "anonymous", kk.src = jk, Gk.push(kk)
            }
          }
        }
      },
      Dk = "controllerGlyphFamily";
    let bk = null;
    const Bk = kk => {
        kk !== bk && (bk = kk, rk.k.setItem(Dk, kk), Lk(kk))
      },
      Ik = () => {
        const kk = rk.k.getItem(Dk);
        (0, Yk.d)(kk) && kk !== bk && (bk = kk, Lk(kk))
      }
  },
  12767: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => vk,
      h: () => fk
    });
    var rk = jk(76),
      Yk = jk(29),
      Qk = jk(1963),
      wk = jk(11978),
      Tk = jk(11946),
      ck = jk(12008),
      yk = jk(11989);
    const Uk = {
        x: 0,
        y: 0,
        z: 0
      },
      Ak = Math.PI / 180,
      Ck = kk => Math.hypot(kk.x, kk.y, kk.z),
      Ek = (kk, Rk) => ({
        x: kk.x * Rk,
        y: kk.y * Rk,
        z: kk.z * Rk
      }),
      Gk = (kk, Rk) => ({
        x: kk.x + Rk.x,
        y: kk.y + Rk.y,
        z: kk.z + Rk.z
      }),
      Lk = (kk, Rk) => ({
        x: kk.x - Rk.x,
        y: kk.y - Rk.y,
        z: kk.z - Rk.z
      }),
      Dk = kk => {
        const Rk = Ck(kk);
        return 0 === Rk ? Uk : Ek(kk, 1 / Rk)
      },
      bk = kk => ({
        min: {
          ...kk
        },
        max: {
          ...kk
        }
      }),
      Bk = (kk, Rk) => ({
        min: {
          x: Math.min(kk.min.x, Rk.x),
          y: Math.min(kk.min.y, Rk.y),
          z: Math.min(kk.min.z, Rk.z)
        },
        max: {
          x: Math.max(kk.max.x, Rk.x),
          y: Math.max(kk.max.y, Rk.y),
          z: Math.max(kk.max.z, Rk.z)
        }
      }),
      Ik = (kk, Rk) => kk.max.x - kk.min.x <= Rk && kk.max.y - kk.min.y <= Rk && kk.max.z - kk.min.z <= Rk;
    class dk {
      constructor() {
        this.bias = Uk, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Uk, this.windowSec = 0
      }
      update(kk) {
        const Rk = this.gyroRange ? Bk(this.gyroRange, kk.gyro) : bk(kk.gyro),
          jk = kk.accel ? this.accelRange ? Bk(this.accelRange, kk.accel) : bk(kk.accel) : null;
        if (!Ik(Rk, 1) || jk && !Ik(jk, .01)) return void this.restartWindow(kk);
        if (this.gyroRange = Rk, this.accelRange = jk, this.sum = Gk(this.sum, Ek(kk.gyro, kk.dtSec)), this.windowSec += kk.dtSec, this.windowSec < 1) return;
        const rk = Ek(this.sum, 1 / this.windowSec);
        if (Ck(rk) > 5) return;
        const Yk = Lk(rk, this.bias);
        let Qk = 0;
        !this.calibrated || this.windowSec >= 3 ? Qk = 1 : Ck(Yk) <= 1 && (Qk = Math.min(1, kk.dtSec / 1)), this.bias = Gk(this.bias, Ek(Yk, Qk)), this.calibrated = this.calibrated || Qk > 0
      }
      correct(kk) {
        return Lk(kk, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Uk, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Uk, this.windowSec = 0
      }
      restartWindow(kk) {
        this.gyroRange = bk(kk.gyro), this.accelRange = kk.accel ? bk(kk.accel) : null, this.sum = Uk, this.windowSec = 0
      }
    }
    class lk {
      constructor() {
        this.down = null
      }
      update(kk, Rk, jk) {
        const rk = Dk(Ek(Rk, -1));
        if (!this.down) return this.down = rk, rk;
        const Yk = Ek(kk, Ak * jk),
          Qk = this.down,
          wk = {
            x: Qk.x - (Yk.y * Qk.z - Yk.z * Qk.y),
            y: Qk.y - (Yk.z * Qk.x - Yk.x * Qk.z),
            z: Qk.z - (Yk.x * Qk.y - Yk.y * Qk.x)
          },
          Tk = 0 === Ck(rk) ? 0 : Math.min(1, jk / .25);
        var ck, yk;
        return this.down = Dk((yk = Tk, Gk(ck = wk, Ek(Lk(rk, ck), yk)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Sk {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(kk, Rk, jk) {
        const rk = Math.hypot(kk, Rk),
          Yk = Math.max(0, Math.min(1, (rk - 2) / 2)),
          Qk = {
            yaw: kk * (1 - Yk),
            pitch: Rk * (1 - Yk),
            dtSec: jk
          };
        for (this.entries.push(Qk), this.windowSec += jk; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let wk = 0,
          Tk = 0;
        for (const yk of this.entries) wk += yk.yaw * yk.dtSec, Tk += yk.pitch * yk.dtSec;
        const ck = this.windowSec > 0 ? {
          yaw: wk / this.windowSec,
          pitch: Tk / this.windowSec
        } : {
          yaw: Qk.yaw,
          pitch: Qk.pitch
        };
        return {
          yaw: kk * Yk + ck.yaw,
          pitch: Rk * Yk + ck.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class qk {
      constructor() {
        this.calibrator = new dk, this.gravity = new lk, this.smoother = new Sk
      }
      process(kk, Rk, jk) {
        const rk = Math.max(0, Math.min(.05, Rk));
        this.calibrator.update({
          ...kk,
          dtSec: rk
        });
        const Yk = this.calibrator.correct(kk.gyro);
        let Qk = Yk.y;
        "player" === jk && kk.accel && (Qk = ((kk, Rk) => {
          const jk = kk.y * Rk.y + kk.z * Rk.z;
          return -Math.sign(jk) * Math.min(1.41 * Math.abs(jk), Math.hypot(kk.y, kk.z))
        })(Yk, this.gravity.update(Yk, kk.accel, rk)));
        const wk = this.smoother.apply(Qk, Yk.x, rk),
          Tk = ((kk, Rk) => {
            const jk = Math.hypot(kk, Rk);
            if (jk >= 1) return {
              yaw: kk,
              pitch: Rk
            };
            const rk = jk / 1;
            return {
              yaw: kk * rk,
              pitch: Rk * rk
            }
          })(wk.yaw, wk.pitch);
        return {
          yawDeg: Tk.yaw * rk,
          pitchDeg: Tk.pitch * rk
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
    const nk = (kk, Rk) => {
      var jk, rk, Yk;
      const Qk = Rk * Ak,
        wk = null !== (jk = kk.beta) && void 0 !== jk ? jk : 0,
        Tk = null !== (rk = kk.gamma) && void 0 !== rk ? rk : 0;
      return {
        x: wk * Math.cos(Qk) - Tk * Math.sin(Qk),
        y: wk * Math.sin(Qk) + Tk * Math.cos(Qk),
        z: null !== (Yk = kk.alpha) && void 0 !== Yk ? Yk : 0
      }
    };
    var Kk = jk(12770);
    class ak {
      constructor(kk, Rk, jk) {
        this.hid = kk, this.sink = Rk, this.onControllersChanged = jk, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = kk => {
          this.openController(kk.device).catch((kk => {
            console.warn("Could not open motion controller", kk)
          }))
        }, this.onDisconnect = kk => {
          this.opening.has(kk.device) && this.disconnectedWhileOpening.add(kk.device);
          const Rk = this.controllers.get(kk.device);
          Rk && (this.forget(Rk), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const kk = await this.hid.getDevices();
        for (const Rk of kk) await this.openController(Rk).catch((kk => {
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
          filters: Kk.m
        });
        let Rk = 0;
        for (const jk of kk) await this.openController(jk).catch((kk => {
          console.warn("Could not open motion controller", kk), Rk++
        }));
        return Rk
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((kk => null !== (0, Kk.f)(kk.vendorId, kk.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((kk => kk.kind))
      }
      forget(kk) {
        kk.device.removeEventListener("inputreport", kk.onReport), this.controllers.get(kk.device) === kk && this.controllers.delete(kk.device)
      }
      async openController(kk) {
        const Rk = (0, Kk.f)(kk.vendorId, kk.productId);
        if (!Rk || !this.running || this.controllers.has(kk) || this.opening.has(kk)) return;
        this.opening.add(kk);
        let jk = !1;
        try {
          kk.opened || await kk.open()
        } finally {
          this.opening.delete(kk), jk = this.disconnectedWhileOpening.delete(kk)
        }
        if (jk) return void kk.close().catch((kk => {
          console.debug("Could not close an unplugged motion controller", kk)
        }));
        if (!this.running) return;
        const rk = {
          device: kk,
          kind: Rk,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: kk => {
            this.onReport(rk, kk)
          }
        };
        this.controllers.set(kk, rk), kk.addEventListener("inputreport", rk.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(rk)
        } catch (Yk) {
          console.warn(`Could not turn on motion for ${Rk}`, Yk), this.controllers.get(kk) === rk && (this.forget(rk), this.onControllersChanged())
        }
      }
      async enableMotion(kk) {
        let {
          device: Rk,
          kind: jk
        } = kk;
        if ((0, Kk.i)(jk))
          for (const rk of Kk.x[jk]) await Rk.receiveFeatureReport(rk).catch((kk => {
            console.debug(`Motion controller feature report ${rk} unavailable`, kk)
          }));
        else
          for (let rk = 0; rk < 2; rk++)
            for (const {
                subcommand: kk,
                args: jk
              }
              of Kk.B) await Rk.sendReport(Kk.D, (0, Kk.e)(this.switchPacketCounter++, kk, jk)), await new Promise((kk => {
              setTimeout(kk, 60)
            }))
      }
      onReport(kk, Rk) {
        const jk = (0, Kk.u)(kk.kind, Rk.reportId, Rk.data, kk.device.productId);
        if (!jk) return;
        const rk = null === kk.lastEventMs ? 0 : (Rk.timeStamp - kk.lastEventMs) / 1e3;
        kk.lastEventMs = Rk.timeStamp;
        let Yk = jk.dtSec;
        if (null !== Yk && rk > 0 && (Yk = Math.max(.001, Math.min(.017, rk / jk.readings.length))), null === Yk && null !== jk.sensorClock && (0, Kk.i)(kk.kind)) {
          const Rk = (0, Kk.w)(kk.kind, kk.lastClock, jk.sensorClock);
          kk.lastClock = jk.sensorClock, Yk = 0 === Rk ? null : Rk
        }
        if (kk.lastReadingMs = Rk.timeStamp, this.isPreferred(kk, Rk.timeStamp))
          for (const wk of jk.readings) {
            var Qk;
            this.sink(wk, null !== (Qk = Yk) && void 0 !== Qk ? Qk : rk, `hid${kk.openedOrder}`)
          }
      }
      isPreferred(kk, Rk) {
        const jk = kk => 1e6 * Kk.q[kk.kind] + kk.openedOrder;
        for (const rk of this.controllers.values())
          if (rk !== kk && Rk - rk.lastReadingMs < 500 && jk(rk) < jk(kk)) return !1;
        return !0
      }
    }
    var pk = jk(117);
    const zk = () => DeviceMotionEvent,
      Fk = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, pk.isMobile)(),
      Hk = () => {
        var kk;
        const Rk = null === (kk = window.screen.orientation) || void 0 === kk ? void 0 : kk.angle;
        return "number" === typeof Rk ? Rk : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Zk {
      constructor(kk, Rk) {
        this.sink = kk, this.onStateChanged = Rk, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((kk => {
            console.warn("Could not enable the motion sensor", kk)
          }))
        }, this.onMotion = kk => {
          const Rk = kk.rotationRate;
          if (!Rk || null === Rk.alpha && null === Rk.beta && null === Rk.gamma) return;
          const jk = null === this.lastEventMs ? 0 : (kk.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = kk.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: nk(Rk, Hk()),
            accel: null
          }, jk, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof zk().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const kk = zk().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof kk) return void this.listen();
        let Rk;
        this.disarmGestureRequest();
        try {
          Rk = await kk.call(DeviceMotionEvent)
        } catch (jk) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), jk
        }
        this.wanted && ("granted" === Rk ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
    const tk = "controllerGyroStatusChanged",
      Xk = {
        KJ: 0,
        HJ: 0
      },
      xk = kk => {
        var Rk, jk;
        return "undefined" === typeof document || (null === (Rk = null === (jk = document.featurePolicy) || void 0 === jk ? void 0 : jk.allowsFeature(kk)) || void 0 === Rk || Rk)
      };
    class Jk {
      constructor() {
        this.processor = new qk, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = kk => {
          const Rk = kk.gyroAiming && Tk.f.hasConnectedPad();
          var jk, rk;
          Rk !== this.phoneRunning && (this.phoneRunning = Rk, Rk ? null === (jk = this.phone) || void 0 === jk || jk.start() : null === (rk = this.phone) || void 0 === rk || rk.stop());
          if (kk.gyroAiming !== this.running) {
            var Yk, Qk;
            if (this.running = kk.gyroAiming, this.running) null === (Yk = this.hid) || void 0 === Yk || Yk.start().catch((kk => {
              console.warn("Could not open motion controllers", kk)
            }));
            else null === (Qk = this.hid) || void 0 === Qk || Qk.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Yk.l.EA(tk, this.getStatus())
        };
        const kk = (() => {
            var kk;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (kk = navigator.hid) && void 0 !== kk ? kk : null
          })(),
          Rk = xk("hid");
        this.hidBlocked = null !== kk && !Rk, this.hid = kk && Rk ? new ak(kk, ((kk, Rk, jk) => {
          this.lastHidReadingMs = performance.now(), this.feed(kk, Rk, "player", jk)
        }), this.publishStatus) : null;
        const jk = xk("accelerometer") && xk("gyroscope");
        this.phoneBlocked = Fk() && !jk, this.phone = Fk() && jk ? new Zk(((kk, Rk, jk) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(kk, Rk, "local", jk)
        }), this.publishStatus) : null, Yk.l.subscribe(yk.h, this.syncWithSettings), Tk.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, yk.j)()), this.publishStatus()
        })), this.syncWithSettings((0, yk.j)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var kk, Rk, jk, rk;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (kk = null === (Rk = this.hid) || void 0 === Rk ? void 0 : Rk.getConnectedKinds()) && void 0 !== kk ? kk : [],
          phoneMotion: null !== (jk = null === (rk = this.phone) || void 0 === rk ? void 0 : rk.getState()) && void 0 !== jk ? jk : "off",
          padConnected: Tk.f.hasConnectedPad()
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
        const Rk = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const jk = (0, yk.j)();
        return jk.gyroAiming && (kk => {
          let {
            activation: Rk,
            isHeld: jk,
            useButton: rk,
            gyroButton: Yk
          } = kk;
          return "always" === Rk || jk("aiming" === Rk ? rk : Yk)
        })({
          activation: jk.gyroActivation,
          isHeld: kk => ck.b.isButtonHeld(kk),
          useButton: (0, wk.k)("use"),
          gyroButton: jk.gyroButton
        }) ? ((kk, Rk) => ({
          KJ: -kk.yawDeg * Rk * Ak,
          HJ: -kk.pitchDeg * Rk * Ak
        }))(Rk, jk.gyroSensitivity) : Xk
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(kk, Rk) {
        this.feed(kk, Rk, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(kk, Rk, jk, rk) {
        this.source !== rk && (this.processor.reset(), this.source = rk);
        const Yk = this.processor.process(kk, Rk, jk);
        this.pendingYawDeg += Yk.yawDeg, this.pendingPitchDeg += Yk.pitchDeg
      }
    }
    let Nk = null;
    const vk = () => (Nk || (Nk = new Jk), Nk),
      fk = () => {
        const [kk, Rk] = (0, rk.useState)((() => vk().getStatus()));
        return (0, Qk.e)(tk, Rk), (0, rk.useEffect)((() => {
          Rk(vk().getStatus())
        }), []), kk
      }
  },
  12770: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Sk,
      D: () => Ik,
      e: () => lk,
      f: () => ck,
      i: () => rk,
      m: () => Tk,
      o: () => yk,
      q: () => Uk,
      u: () => Bk,
      w: () => Dk,
      x: () => qk
    });
    const rk = kk => "dualShock4" === kk || "dualSense" === kk,
      Yk = 1356,
      Qk = 1406,
      wk = [{
        vendorId: Yk,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Yk,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Yk,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Yk,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Yk,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Qk,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Qk,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Qk,
        productId: 8199,
        kind: "joyConRight"
      }],
      Tk = wk.map((kk => {
        let {
          vendorId: Rk,
          productId: jk
        } = kk;
        return {
          vendorId: Rk,
          productId: jk
        }
      })),
      ck = (kk, Rk) => {
        var jk, rk;
        return null !== (jk = null === (rk = wk.find((jk => jk.vendorId === kk && jk.productId === Rk))) || void 0 === rk ? void 0 : rk.kind) && void 0 !== jk ? jk : null
      },
      yk = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Uk = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Ak = 2e3 / 32767,
      Ck = 1 / 8192,
      Ek = 936 / 13371,
      Gk = (kk, Rk, jk) => ({
        x: kk.getInt16(Rk, !0) * jk,
        y: kk.getInt16(Rk + 2, !0) * jk,
        z: kk.getInt16(Rk + 4, !0) * jk
      }),
      Lk = kk => 0 === kk.x && 0 === kk.y && 0 === kk.z,
      Dk = (kk, Rk, jk) => null === Rk ? null : "dualShock4" === kk ? 16 * (jk - Rk & 65535) / 3 / 1e6 : (jk - Rk >>> 0) / 3 / 1e6,
      bk = (kk, Rk) => "joyConRight" === Rk ? {
        x: kk.y,
        y: -kk.z,
        z: -kk.x
      } : {
        x: -kk.y,
        y: kk.z,
        z: -kk.x
      },
      Bk = (kk, Rk, jk, Yk) => rk(kk) ? ((kk, Rk, jk, rk) => {
        const Yk = ((kk, Rk, jk) => "dualShock4" === kk ? 1 === Rk && jk >= 63 ? 0 : 17 === Rk && jk >= 65 ? 2 : null : 1 === Rk && jk >= 62 ? 0 : 49 === Rk && jk >= 63 ? 1 : null)(kk, Rk, jk.byteLength);
        if (null === Yk) return null;
        if (2976 === rk && 1 === Rk && 0 !== (4 & jk.getUint8(30))) return null;
        const Qk = Yk + ("dualShock4" === kk ? 12 : 15),
          wk = Gk(jk, Qk, Ak),
          Tk = Gk(jk, Qk + 6, Ck);
        return Lk(wk) && Lk(Tk) ? null : {
          readings: [{
            gyro: wk,
            accel: Tk
          }],
          dtSec: null,
          sensorClock: "dualShock4" === kk ? jk.getUint16(Yk + 9, !0) : jk.getUint32(Yk + 27, !0)
        }
      })(kk, Rk, jk, Yk) : ((kk, Rk, jk) => {
        if (48 !== Rk && 49 !== Rk || jk.byteLength < 48) return null;
        const rk = [];
        for (let Yk = 0; Yk < 3; Yk++) {
          const Rk = Gk(jk, 12 + 12 * Yk, 244e-6),
            Qk = Gk(jk, 18 + 12 * Yk, Ek);
          if (Lk(Qk) && Lk(Rk)) return null;
          rk.push({
            gyro: bk(Qk, kk),
            accel: bk(Rk, kk)
          })
        }
        return {
          readings: rk,
          dtSec: .005,
          sensorClock: null
        }
      })(kk, Rk, jk),
      Ik = 1,
      dk = [0, 1, 64, 64, 0, 1, 64, 64],
      lk = (kk, Rk, jk) => new Uint8Array([15 & kk, ...dk, Rk, ...jk]),
      Sk = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      qk = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12016: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Jk,
      e: () => uk,
      i: () => Sk,
      l: () => Ek.l,
      p: () => fk,
      t: () => vk,
      u: () => qk,
      v: () => ik,
      y: () => Ek.t,
      z: () => Ek.z,
      C: () => Pk,
      G: () => Ek.H,
      K: () => Zk
    });
    var rk = jk(76),
      Yk = jk(21),
      Qk = jk(29),
      wk = jk(1963),
      Tk = jk(1650),
      ck = jk(11989),
      yk = jk(12019),
      Uk = jk(11953),
      Ak = jk(11946),
      Ck = jk(12028),
      Ek = jk(1888),
      Gk = jk(11950),
      Lk = jk(12496),
      Dk = jk(6829),
      bk = jk(796);
    class Bk {
      constructor(kk) {
        this.deps = kk, this.pads = new Map
      }
      observe(kk, Rk, jk) {
        if (!this.deps.touchOnly) return;
        const rk = this.pads.get(Rk.id);
        "proven" !== rk && jk ? (this.pads.set(Rk.id, "proven"), void 0 !== rk && this.deps.onReleased(Rk, kk, kk.timestampMs - rk)) : void 0 === rk && (this.pads.set(Rk.id, kk.timestampMs), this.deps.onHeld(Rk, kk)), this.deps.setMayHide("proven" === this.pads.get(Rk.id))
      }
    }
    const Ik = kk => kk.values.flatMap(((kk, Rk) => kk >= Gk.L ? [String(Rk)] : [])).join(",") || "none",
      dk = (kk, Rk, rk, Yk, Qk) => {
        const wk = (0, Ek.f)(),
          Tk = document.visibilityState,
          ck = document.hasFocus(),
          yk = "held" === kk ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => jk(5890))), Promise.resolve().then((() => jk(1671))), Promise.resolve().then((() => jk(835)))]).then((jk => {
          let [{
            logControllerHudHoldToGtag: Uk
          }, {
            logClientLineFromEveryPage: Ak
          }, {
            siteUsed: Ck
          }] = jk;
          Uk(kk, Rk.family, null === Qk ? void 0 : Math.round(Qk / 1e3)), Ak(yk, lk(Rk, rk, Yk, Qk, wk, Tk, ck, Ck))
        }), (() => {}))
      },
      lk = (kk, Rk, jk, rk, Yk, Qk, wk, Tk) => {
        var ck;
        const yk = {
          pad_id: kk.id.slice(0, 120),
          pad_family: kk.family,
          pad_mapping: null !== (ck = null === jk || void 0 === jk ? void 0 : jk.mapping) && void 0 !== ck ? ck : "unread",
          pad_axes: jk ? String(jk.axes.length) : "unread",
          pad_buttons: jk ? String(jk.buttons.length) : "unread",
          pressed: Ik(Rk),
          ms_since_touch: null === Yk ? "none" : String(Math.round(Rk.timestampMs - Yk)),
          visibility: Qk,
          focused: String(wk),
          site: Tk
        };
        return null !== rk && (yk.held_ms = String(Math.round(rk))), yk
      };
    const Sk = kk => !kk.repeat && !(0, Lk.d)(kk.key),
      qk = "PadHidesCursor";
    let nk = !1;
    const Kk = kk => {
        kk !== nk && (nk = kk, document.documentElement.classList.toggle(qk, kk))
      },
      ak = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(kk) {
          let Rk = !1,
            jk = !1;
          kk.values.forEach(((kk, rk) => {
            const Yk = kk >= (this.buttonsDown[rk] ? Gk.M : Gk.L);
            Yk && !this.buttonsDown[rk] && (Rk = !0, jk = !0), this.buttonsDown[rk] = Yk
          }));
          return [kk.leftStick, kk.rightStick].forEach(((kk, rk) => {
            const Yk = this.stickAnchors[rk];
            Math.hypot(kk.x, kk.y) < (Yk ? Gk.M : .3) ? this.stickAnchors[rk] = null : (!Yk || Math.hypot(kk.x - Yk.x, kk.y - Yk.y) >= .3) && (this.stickAnchors[rk] = {
              x: kk.x,
              y: kk.y
            }, Rk = !0, jk ||= !Yk)
          })), Rk && (this.lastActivityMs = kk.timestampMs), this.onlyMovedOn = Rk && !jk, Rk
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
      pk = (zk = () => Ak.f.getActiveGamepad(), new Bk({
        touchOnly: "touchOnly" === (0, bk.b)(),
        setMayHide: Ek.v,
        onHeld: (kk, Rk) => {
          dk("held", kk, Rk, zk(), null)
        },
        onReleased: (kk, Rk, jk) => {
          dk("released", kk, Rk, zk(), jk)
        }
      }));
    var zk;
    let Fk = null,
      Hk = !1;
    const Zk = () => Hk;
    let tk = null,
      Xk = !1,
      xk = null;
    const Jk = () => xk;
    let Nk = !1;
    const vk = (kk, Rk) => {
        if (!ak.observe(kk)) return !1;
        if (pk.observe(kk, Rk, ak.isStickOffRest()), Nk && ak.wasOnlyMoveOn() && !(0, Ek.l)()) return !1;
        Nk = !1, Hk = !1;
        const jk = !(0, Ek.l)();
        return jk && (Fk = kk, xk = !nk && Xk && tk ? {
          ...tk
        } : null), Xk = !1, (0, Ek.t)("gamepad"), Kk(!0), (0, Ck.l)((0, ck.l)()), jk
      },
      fk = kk => !(0, Ek.l)() || kk === Fk,
      ik = () => {
        ak.reset()
      },
      Vk = () => {
        const kk = Yk.c.get("activeInputDevice"),
          Rk = "gamepad" === kk ? Ak.f.getActivePad() : null;
        return {
          device: kk,
          inGame: (0, Tk.A)(),
          padMovesMouse: null !== Rk && (0, Uk.d)(Rk.id)
        }
      },
      sk = kk => {
        document.pointerLockElement ? tk = null : (tk ??= {
          x: 0,
          y: 0
        }, tk.x = kk.clientX, tk.y = kk.clientY)
      },
      uk = () => {
        const kk = new Dk.e,
          Rk = Rk => {
            kk.reset(), Nk = !1, (0, Ek.t)(Rk)
          },
          jk = kk => {
            if (kk.isTrusted) {
              if (kk instanceof KeyboardEvent) {
                if ((0, Ek.p)(kk), !Sk(kk)) return;
                Hk = !0
              }
              if (kk instanceof PointerEvent && "touch" === kk.pointerType) return tk = null, void Rk("touch");
              kk instanceof PointerEvent && (sk(kk), Xk = !0), ("pointerdown" !== kk.type || (kk => {
                let {
                  device: Rk,
                  inGame: jk,
                  padMovesMouse: rk
                } = kk;
                return !("gamepad" === Rk && rk && jk)
              })(Vk())) && Rk("keyboardMouse")
            }
          },
          rk = kk => {
            kk.isTrusted && (tk = null, Rk("touch"))
          },
          wk = kk => {
            kk.isTrusted && "touch" !== kk.pointerType && !kk.relatedTarget && (tk = null)
          },
          Tk = jk => {
            if (!jk.isTrusted || "touch" === jk.pointerType) return;
            sk(jk);
            const rk = jk.movementX || 0,
              Qk = jk.movementY || 0;
            if (0 === rk && 0 === Qk) return;
            if (Xk = !0, Kk(!1), "keyboardMouse" === Yk.c.get("activeInputDevice")) return;
            const wk = ak.isHolding(jk.timeStamp),
              Tk = Vk(),
              ck = (kk => {
                let {
                  device: Rk,
                  inGame: jk,
                  padMovesMouse: rk,
                  padHolding: Yk
                } = kk;
                return ("gamepad" !== Rk || !rk) && "keyboardMouse" !== Rk && (jk || !Yk)
              })({
                ...Tk,
                inGame: Tk.inGame && (0, yk.f)(),
                padHolding: wk
              });
            ck && kk.add(rk, Qk, jk.timeStamp) && (Rk("keyboardMouse"), Nk = ak.isStickOffRest())
          },
          ck = kk => {
            Kk("gamepad" === kk)
          },
          Uk = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", jk, Uk), window.addEventListener("pointerdown", jk, Uk), window.addEventListener("wheel", jk, Uk), window.addEventListener("touchstart", rk, Uk), window.addEventListener("pointermove", Tk, Uk), window.addEventListener("pointerout", wk, Uk);
        const Ak = Qk.l.subscribe("appManagerUpdated|activeInputDevice", ck);
        return ck(Yk.c.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", jk, Uk), window.removeEventListener("pointerdown", jk, Uk), window.removeEventListener("wheel", jk, Uk), window.removeEventListener("touchstart", rk, Uk), window.removeEventListener("pointermove", Tk, Uk), window.removeEventListener("pointerout", wk, Uk), tk = null, Qk.l.unsubscribe(Ak), Kk(!1)
        }
      },
      Pk = () => {
        const [kk, Rk] = (0, rk.useState)(ck.l);
        return (0, wk.e)(ck.e, (() => {
          Rk((0, ck.l)())
        })), (0, wk.e)(Ak.d, (() => {
          Rk((0, ck.l)())
        })), kk
      }
  },
  11991: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      d: () => Yk
    });
    const rk = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Yk = kk => rk.includes(kk)
  },
  12019: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk,
      f: () => Uk,
      j: () => ck,
      n: () => Tk
    });
    var rk = jk(21),
      Yk = jk(2194),
      Qk = jk(2378);
    const wk = new Map,
      Tk = (kk, Rk) => (wk.has(kk) && console.warn(`Gameplay blocker "${kk}" registered twice; the newer one replaces it.`), wk.set(kk, Rk), () => {
        wk.get(kk) === Rk && wk.delete(kk)
      }),
      ck = () => (0, Qk.f)(document.activeElement),
      yk = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Rk, jk] of wk)
          if (!kk.includes(Rk) && jk()) return Rk;
        return null
      },
      Uk = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === rk.c.get("gameState") && (!(0, Yk.w)() && (!ck() && null === yk(kk)))
      }
  },
  12762: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck
    });
    var rk = jk(21),
      Yk = jk(3027),
      Qk = jk(1828),
      wk = jk(1888),
      Tk = jk(6688);
    const ck = async () => {
      if ((0, wk.l)()) {
        if (!0 !== await Qk.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== rk.c.get("gameState")) return
      }
      const kk = await (0, Tk.c)();
      "stay" !== kk && "inGame" === rk.c.get("gameState") && ("save" === kk && (0, Tk.g)(), (0, Yk.f)())
    }
  },
  11950: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => dk,
      E: () => bk,
      F: () => Dk,
      J: () => yk,
      L: () => Ck,
      M: () => Ek,
      Q: () => Yk,
      U: () => rk,
      W: () => Sk,
      Z: () => pk,
      b: () => Zk,
      bb: () => Hk,
      c: () => zk,
      cb: () => lk,
      e: () => Uk,
      f: () => ck,
      g: () => Tk,
      j: () => nk,
      l: () => Bk,
      p: () => qk,
      q: () => Qk,
      s: () => Ak,
      v: () => Ik,
      x: () => Fk
    });
    const rk = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Yk = rk.length,
      Qk = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Yk).fill(0),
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
      wk = Object.fromEntries(rk.map(((kk, Rk) => [kk, Rk]))),
      Tk = kk => wk[kk],
      ck = function(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const rk = Math.hypot(kk.x, kk.y);
        if (rk <= Rk) return {
          x: 0,
          y: 0
        };
        const Yk = Math.min(1, (rk - Rk) / Math.max(1e-4, jk - Rk));
        return {
          x: kk.x / rk * Yk,
          y: kk.y / rk * Yk
        }
      },
      yk = ["exponential", "linear", "boost"],
      Uk = (kk, Rk) => {
        const jk = Math.hypot(kk.x, kk.y);
        if (0 === jk) return {
          x: 0,
          y: 0
        };
        const rk = ((kk, Rk) => {
          const jk = Math.max(0, Math.min(1, kk));
          return "linear" === Rk ? jk : jk * jk
        })(jk, Rk);
        return {
          x: kk.x / jk * rk,
          y: kk.y / jk * rk
        }
      },
      Ak = .5,
      Ck = .3,
      Ek = .2,
      Gk = Tk("LT"),
      Lk = Tk("RT"),
      Dk = kk => kk === Gk || kk === Lk,
      bk = (kk, Rk) => {
        const jk = Tk(Rk);
        return Dk(jk) ? kk[jk] > .35 : kk[jk] >= Ak
      },
      Bk = (kk, Rk) => kk.map(((kk, jk) => Dk(jk) ? Rk[jk] ? kk > .35 : kk >= .55 : kk >= Ak)),
      Ik = ["Up", "Down", "Left", "Right"],
      dk = kk => Ik.includes(kk),
      lk = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(kk.x, kk.y) < Rk ? null : Math.abs(kk.x) > Math.abs(kk.y) ? kk.x > 0 ? "Right" : "Left" : kk.y > 0 ? "Down" : "Up"
      },
      Sk = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      qk = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      nk = ["default", "slow", "off"],
      Kk = 800,
      ak = 250,
      pk = (kk, Rk) => "off" === Rk ? null : "slow" === Rk ? {
        initialDelayMs: Math.max(kk.initialDelayMs, Kk),
        intervalMs: Math.max(kk.intervalMs, ak)
      } : kk;
    class zk {
      constructor(kk) {
        this.readTiming = kk, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(kk, Rk) {
        return kk ? this.held ? !!(this.timing && Rk >= this.nextFireMs) && (this.nextFireMs = Rk + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Rk + (null !== (jk = null === (rk = this.timing) || void 0 === rk ? void 0 : rk.initialDelayMs) && void 0 !== jk ? jk : 0), !0) : (this.held = !1, !1);
        var jk, rk
      }
      reset() {
        this.held = !1
      }
    }
    const Fk = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Hk = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Zk {
      constructor(kk) {
        this.timer = kk, this.direction = null
      }
      update(kk, Rk) {
        return kk !== this.direction && (this.timer.reset(), this.direction = kk), this.timer.update(null !== kk, Rk) ? kk : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12547: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      h: () => Qk
    });
    let rk = -1 / 0;
    const Yk = () => {
        rk = performance.now()
      },
      Qk = kk => performance.now() - rk < kk
  },
  12502: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      f: () => Qk
    });
    var rk = jk(11989),
      Yk = jk(11950);
    const Qk = kk => (0, Yk.Z)(kk, (0, rk.j)().buttonRepeat),
      wk = kk => new Yk.c((() => Qk(kk)))
  },
  12001: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      g: () => Qk,
      j: () => Tk
    });
    var rk = jk(29),
      Yk = jk(11989);
    const Qk = (kk, Rk) => "OpenShop" === kk ? "shop" === Rk : "OpenLobbyLeaderboard" !== kk || "leaderboard" === Rk;
    let wk = !1;
    const Tk = kk => {
        kk !== wk && (wk = kk, rk.l.EA(Yk.e, (0, Yk.j)()))
      },
      ck = () => ((kk, Rk) => "shop" === kk && Rk ? "shop" : "leaderboard")((0, Yk.j)().leaderboardButton, wk)
  },
  11994: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => lk,
      E: () => Ck,
      F: () => Ek,
      H: () => Ak,
      I: () => dk,
      J: () => yk,
      N: () => bk,
      R: () => ak,
      S: () => Ik,
      T: () => Lk,
      X: () => Dk,
      _: () => Gk,
      ab: () => Bk,
      b: () => Xk,
      db: () => Hk,
      f: () => Jk,
      fb: () => Qk,
      g: () => pk,
      i: () => wk,
      jb: () => Sk,
      l: () => Kk,
      lb: () => xk,
      mb: () => nk,
      n: () => qk,
      p: () => Zk,
      t: () => tk,
      x: () => Uk,
      y: () => ck,
      z: () => Tk
    });
    var rk = jk(11985),
      Yk = jk(11950);
    const Qk = {
        min: 25,
        max: 500,
        step: 5
      },
      wk = {
        min: 25,
        max: 100,
        step: 5
      },
      Tk = {
        min: 0,
        max: .4,
        step: .01
      },
      ck = {
        min: 25,
        max: 300,
        step: 5
      },
      yk = {
        min: .5,
        max: 6,
        step: .1
      },
      Uk = (kk, Rk) => {
        if (!Number.isFinite(kk)) return Rk.min;
        const jk = Rk.min + Math.round((kk - Rk.min) / Rk.step) * Rk.step,
          rk = Math.min(Rk.max, Math.max(Rk.min, jk));
        return Math.round(1e3 * rk) / 1e3
      },
      Ak = kk => `${Math.round(kk)}%`,
      Ck = kk => Ak(100 * kk),
      Ek = kk => `${kk.toFixed(1)}\xd7`,
      Gk = [{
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
      Lk = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Dk = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      bk = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Bk = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Ik = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      dk = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      lk = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Sk = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      qk = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      nk = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Kk = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      ak = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      pk = {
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
      zk = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Fk = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Hk = rk.c.map((kk => {
        let {
          group: Rk,
          actions: jk
        } = kk;
        const rk = jk.map((kk => ({
          kind: "action",
          action: kk
        })));
        return {
          titleKey: zk[Rk],
          rows: "gameplay" === Rk ? [...Fk, ...rk] : rk
        }
      })),
      Zk = Yk.U.filter((kk => "Home" !== kk)),
      tk = 1e4;
    class Xk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = kk, this.openButton = Rk, this.accepts = jk, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(kk, Rk) {
        var jk;
        this.updateIgnored(kk, Rk);
        const rk = Rk - (null !== (jk = this.startMs) && void 0 !== jk ? jk : Rk) >= 250;
        for (const Yk of Zk)
          if (Yk !== this.cancelButton && rk && !this.ignoredUntilMs.has(Yk) && kk.wasPressed(Yk) && this.accepts(Yk)) return {
            kind: "bind",
            button: Yk
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (kk.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Rk
        }
        return null === this.cancelDownAtMs ? null : kk.isHeld(this.cancelButton) && Rk - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : kk.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(kk) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (kk - this.cancelDownAtMs) / 700)
      }
      updateIgnored(kk, Rk) {
        if (null === this.startMs) {
          this.startMs = Rk;
          for (const Rk of Zk) kk.isDown(Rk) && this.ignoredUntilMs.set(Rk, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Rk + 250)
        }
        for (const [jk, rk] of this.ignoredUntilMs) {
          const Yk = kk.isDown(jk);
          rk === 1 / 0 ? Yk || jk !== this.openButton ? Yk || this.ignoredUntilMs.delete(jk) : this.ignoredUntilMs.set(jk, Rk + 250) : Rk >= rk ? this.ignoredUntilMs.delete(jk) : Yk && this.ignoredUntilMs.set(jk, 1 / 0)
        }
      }
    }
    const xk = 6e3;
    class Jk {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(kk, Rk) {
        let {
          pressed: jk,
          held: rk
        } = kk;
        if (jk) {
          const kk = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== kk && Rk - kk < 1500 ? [...this.pressesAtMs, Rk] : [Rk], this.pressesAtMs.length >= 3) return 1
        }
        return rk ? (this.downAtMs ??= Rk, Math.min(1, (Rk - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12584: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ek,
      d: () => Ck,
      h: () => Yk.o,
      j: () => Yk.r,
      n: () => Yk.u,
      r: () => Yk.y
    });
    var rk = jk(3168),
      Yk = jk(1618);
    const Qk = kk => {
        const Rk = [];
        let jk = kk;
        for (; jk && jk !== document.body;) {
          const kk = getComputedStyle(jk).zIndex;
          "auto" !== kk && Rk.push(Number(kk) || 0), jk = jk.parentElement
        }
        return Rk.reverse()
      },
      wk = (kk, Rk) => {
        const jk = ((kk, Rk) => {
          const jk = Math.max(kk.length, Rk.length);
          for (let Qk = 0; Qk < jk; Qk++) {
            var rk, Yk;
            const jk = (null !== (rk = kk[Qk]) && void 0 !== rk ? rk : 0) - (null !== (Yk = Rk[Qk]) && void 0 !== Yk ? Yk : 0);
            if (0 !== jk) return jk
          }
          return 0
        })(Qk(kk), Qk(Rk));
        if (0 !== jk) return jk > 0;
        if (kk.contains(Rk)) return !1;
        if (Rk.contains(kk)) return !0;
        const rk = kk.compareDocumentPosition(Rk);
        return !!(rk & Node.DOCUMENT_POSITION_PRECEDING) || !(rk & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Tk = (kk, Rk) => {
        var jk;
        return null !== (jk = wk(kk.root, Rk.root)) && void 0 !== jk ? jk : kk.order > Rk.order
      },
      ck = (kk, Rk) => Rk.some((Rk => !Rk.contains(kk) && !kk.contains(Rk) && !0 === wk(Rk, kk)));
    let yk = null,
      Uk = null,
      Ak = -1;
    const Ck = () => {
        var kk;
        const Rk = null === (kk = document.timeline) || void 0 === kk ? void 0 : kk.currentTime,
          jk = "number" === typeof Rk ? Rk : null;
        if (null !== jk && jk === Uk && Ak === (0, Yk.e)()) return yk;
        let Qk = null;
        const wk = [],
          Ck = [...document.querySelectorAll("[data-pad-covers]")].filter(rk.v);
        for (const yk of (0, Yk.i)()) {
          const kk = yk.getRoot(),
            Rk = !!kk && (0, rk.v)(kk) && !ck(kk, Ck);
          if (yk.shown && !Rk && wk.push(yk), yk.shown = Rk, !kk || !Rk) continue;
          const jk = {
            layer: yk,
            root: kk,
            order: yk.order
          };
          Qk && !Tk(jk, Qk) || (Qk = jk)
        }
        yk = Qk, Uk = jk, Ak = (0, Yk.e)();
        for (const rk of wk)(0, Yk.l)(rk);
        return yk
      },
      Ek = () => {
        const kk = Ck();
        return !(null === kk || void 0 === kk || !kk.layer.close) && (kk.layer.close(), Uk = null, !0)
      }
  },
  12726: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(Rk * kk.length))]
    }

    function Yk(kk) {
      return kk.toFixed(1)
    }
    jk.d(Rk, {
      c: () => Yk,
      d: () => rk
    })
  },
  12598: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      e: () => Yk
    });
    var rk = jk(29);
    const Yk = "localBlockBroken";

    function Qk() {
      return {
        onPlayerChangeBlock(kk, Rk, jk, Qk, wk, Tk) {
          "Air" === Tk && rk.l.EA(Yk)
        }
      }
    }
  },
  12577: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(1586);

    function Yk(kk, Rk) {
      var jk, Yk;
      try {
        const jk = (0, rk.e)();
        if ("function" === typeof jk) {
          const rk = new jk(kk, Rk);
          if (rk.type === kk) return rk
        }
      } catch {}
      const Qk = document.createEvent("Event");
      return Qk.initEvent(kk, null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.bubbles) && void 0 !== jk && jk, null !== (Yk = null === Rk || void 0 === Rk ? void 0 : Rk.cancelable) && void 0 !== Yk && Yk), Qk
    }
  },
  12784: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      e: () => wk,
      g: () => Tk,
      h: () => ck
    });
    var rk = jk(29);
    const Yk = "touchSprintChanged";
    let Qk = !0;

    function wk() {
      return Qk
    }

    function Tk(kk) {
      kk !== Qk && (Qk = kk, rk.l.EA(Yk, kk))
    }

    function ck(kk, Rk) {
      return null !== kk && null !== Rk && kk > Rk
    }
  },
  12037: (kk, Rk, jk) => {
    var rk = {
      "./nintendo/A.svg": 12042,
      "./nintendo/B.svg": 12044,
      "./nintendo/Down.svg": 12049,
      "./nintendo/Home.svg": 12054,
      "./nintendo/LB.svg": 12060,
      "./nintendo/LS.svg": 12069,
      "./nintendo/LT.svg": 12078,
      "./nintendo/Left.svg": 12082,
      "./nintendo/LeftStick.svg": 12088,
      "./nintendo/Menu.svg": 12092,
      "./nintendo/RB.svg": 12094,
      "./nintendo/RS.svg": 12099,
      "./nintendo/RT.svg": 12103,
      "./nintendo/Right.svg": 12110,
      "./nintendo/RightStick.svg": 12116,
      "./nintendo/Up.svg": 12125,
      "./nintendo/View.svg": 12127,
      "./nintendo/X.svg": 12130,
      "./nintendo/Y.svg": 12134,
      "./playstation/A.svg": 12142,
      "./playstation/B.svg": 12146,
      "./playstation/Down.svg": 12153,
      "./playstation/Home.svg": 12160,
      "./playstation/LB.svg": 12169,
      "./playstation/LS.svg": 12174,
      "./playstation/LT.svg": 12182,
      "./playstation/Left.svg": 12190,
      "./playstation/LeftStick.svg": 12199,
      "./playstation/Menu.svg": 12208,
      "./playstation/RB.svg": 12214,
      "./playstation/RS.svg": 12223,
      "./playstation/RT.svg": 12229,
      "./playstation/Right.svg": 12234,
      "./playstation/RightStick.svg": 12238,
      "./playstation/Up.svg": 12245,
      "./playstation/View.svg": 12253,
      "./playstation/X.svg": 12257,
      "./playstation/Y.svg": 12259,
      "./steamdeck/A.svg": 12262,
      "./steamdeck/B.svg": 12270,
      "./steamdeck/Down.svg": 12277,
      "./steamdeck/Home.svg": 12279,
      "./steamdeck/LB.svg": 12286,
      "./steamdeck/LS.svg": 12293,
      "./steamdeck/LT.svg": 12300,
      "./steamdeck/Left.svg": 12308,
      "./steamdeck/LeftStick.svg": 12316,
      "./steamdeck/Menu.svg": 12322,
      "./steamdeck/RB.svg": 12326,
      "./steamdeck/RS.svg": 12332,
      "./steamdeck/RT.svg": 12335,
      "./steamdeck/Right.svg": 12343,
      "./steamdeck/RightStick.svg": 12351,
      "./steamdeck/Up.svg": 12356,
      "./steamdeck/View.svg": 12364,
      "./steamdeck/X.svg": 12367,
      "./steamdeck/Y.svg": 12370,
      "./xbox/A.svg": 12379,
      "./xbox/B.svg": 12385,
      "./xbox/Down.svg": 12392,
      "./xbox/Home.svg": 12400,
      "./xbox/LB.svg": 12404,
      "./xbox/LS.svg": 12407,
      "./xbox/LT.svg": 12415,
      "./xbox/Left.svg": 12421,
      "./xbox/LeftStick.svg": 12426,
      "./xbox/Menu.svg": 12435,
      "./xbox/RB.svg": 12442,
      "./xbox/RS.svg": 12447,
      "./xbox/RT.svg": 12454,
      "./xbox/Right.svg": 12463,
      "./xbox/RightStick.svg": 12469,
      "./xbox/Up.svg": 12472,
      "./xbox/View.svg": 12480,
      "./xbox/X.svg": 12483,
      "./xbox/Y.svg": 12491
    };

    function Yk(kk) {
      var Rk = Qk(kk);
      return jk(Rk)
    }

    function Qk(kk) {
      if (!jk.o(rk, kk)) {
        var Rk = new Error("Cannot find module '" + kk + "'");
        throw Rk.code = "MODULE_NOT_FOUND", Rk
      }
      return rk[kk]
    }
    Yk.keys = function() {
      return Object.keys(rk)
    }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 12037
  },
  12042: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12044: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12049: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12054: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12060: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12069: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12078: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12082: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12088: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12092: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12094: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12099: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12103: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12110: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12116: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12125: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12127: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12130: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12134: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12142: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12146: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12153: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12160: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12169: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12174: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12182: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12190: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12199: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12208: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12214: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12223: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12229: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12234: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12238: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12245: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12253: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12257: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12259: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12262: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12270: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12277: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12279: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12286: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12293: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12300: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12308: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12316: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12322: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12326: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12332: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12335: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12343: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12351: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12356: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12364: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12367: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12370: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12379: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12385: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12392: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12400: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12404: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12407: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12415: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12421: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12426: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12435: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12442: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12447: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12454: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12463: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12469: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12472: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12480: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12483: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12491: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);