export const id = 38;
export const ids = [38];
export const modules = {
  11835: (YY, QY, bY) => {
    function lY(YY) {
      return !(!YY.lobbyLeaderboardInfo && !YY.lobbyManage)
    }
    bY.d(QY, {
      c: () => lY
    })
  },
  11855: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      f: () => vY,
      h: () => qY,
      l: () => VY
    });
    var lY = bY(2569);

    function HY() {
      var YY, QY;
      return null !== (YY = null === (QY = lY.c.get("_spectatorHud")) || void 0 === QY ? void 0 : QY.watchingId) && void 0 !== YY ? YY : null
    }

    function vY() {
      return null !== HY()
    }

    function qY(YY) {
      return function() {
        vY() || YY(...arguments)
      }
    }

    function BY(YY, QY) {
      if (null === YY || void 0 === YY) return !1;
      const bY = HY();
      return null === bY ? QY(YY) : `${YY}` === `${bY}`
    }

    function VY(YY) {
      let QY = HY();
      return lY.c.subscribe("_spectatorHud", (() => {
        const bY = HY();
        bY !== QY && (QY = bY, YY(bY))
      }))
    }
  },
  11278: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      e: () => HY,
      g: () => vY,
      i: () => fY,
      m: () => ZY,
      n: () => yY,
      q: () => BY,
      t: () => lY,
      v: () => CY,
      y: () => oY
    });
    const lY = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      HY = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: lY
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      vY = {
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
      qY = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      BY = YY => {
        var QY;
        return null !== (QY = qY.find((QY => QY.includes(YY)))) && void 0 !== QY ? QY : [YY]
      },
      VY = Object.fromEntries(HY.flatMap((YY => {
        let {
          group: QY,
          actions: bY
        } = YY;
        return bY.map((YY => [YY, QY]))
      }))),
      yY = YY => VY[YY],
      pY = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      ZY = YY => {
        var QY;
        return [yY(YY), ...null !== (QY = pY[YY]) && void 0 !== QY ? QY : []]
      },
      fY = new Set(["menu", "inventory", "keyboard"]),
      CY = {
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
      oY = new Set(["forward", "backward", "left", "right"])
  },
  11272: (YY, QY, bY) => {
    bY.d(QY, {
      C: () => DY,
      E: () => jY,
      G: () => pY,
      J: () => rY,
      M: () => wY,
      b: () => eY,
      d: () => AY,
      h: () => fY,
      j: () => CY,
      k: () => gY,
      o: () => hY,
      q: () => cY,
      t: () => GY,
      w: () => dY,
      z: () => PY
    });
    var lY = bY(11278),
      HY = bY(11282),
      vY = bY(11243),
      qY = bY(11303);
    const BY = YY => {
        var QY, bY;
        return null !== (QY = null === (bY = lY.b.find((QY => {
          let [bY] = QY;
          return bY === YY
        }))) || void 0 === bY ? void 0 : bY[1]) && void 0 !== QY ? QY : YY
      },
      VY = (YY, QY) => {
        var bY;
        const HY = BY(QY);
        return null !== (bY = YY[HY]) && void 0 !== bY ? bY : lY.g[HY]
      },
      yY = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((YY => {
        let [QY, bY] = YY;
        return [
          [QY, bY],
          [bY, QY]
        ]
      }))),
      pY = (YY, QY) => null !== YY && void 0 !== YY ? YY : "nintendo" === QY,
      ZY = YY => pY((0, HY.j)().swapConfirmBack, (0, HY.l)()) && yY.get(YY) || YY,
      fY = YY => VY((0, HY.j)().bindings, ZY(YY)),
      CY = YY => lY.g[BY(ZY(YY))],
      oY = Object.keys(lY.g),
      FY = YY => "gameplay" === (0, lY.n)(YY) ? ["gameplay"] : (0, lY.m)(YY),
      xY = (YY, QY) => {
        const bY = FY(QY);
        return FY(YY).some((YY => bY.includes(YY)))
      },
      KY = (YY, QY, bY) => {
        const HY = VY(YY, QY),
          qY = new Set((0, lY.q)(QY)),
          yY = [...qY];
        for (let lY = yY.pop(); lY; lY = yY.pop())
          for (const QY of oY) {
            const vY = VY(YY, QY);
            qY.has(QY) || vY !== bY && vY !== HY || !xY(lY, QY) || (qY.add(QY), yY.push(QY))
          }
        const pY = {
          ...YY
        };
        for (const ZY of qY) {
          const QY = VY(YY, ZY) === HY ? bY : HY,
            qY = (0, lY.m)(ZY).some((YY => lY.i.has(YY)));
          if ((0, vY.G)(QY) && qY) return null;
          pY[BY(ZY)] = QY
        }
        for (const vY of Object.keys(pY)) pY[vY] === lY.g[vY] && delete pY[vY];
        return pY
      },
      eY = (YY, QY) => null !== KY((0, HY.j)().bindings, ZY(YY), QY),
      DY = (YY, QY) => {
        if (fY(YY) === QY) return !0;
        const bY = KY((0, HY.j)().bindings, ZY(YY), QY);
        return !!bY && ((0, HY.n)({
          bindings: bY
        }), !0)
      },
      GY = (YY, QY) => {
        const bY = (0, lY.q)(QY);
        return oY.filter((QY => BY(QY) === QY && !bY.includes(QY) && VY(YY, ZY(QY)) !== fY(QY)))
      },
      AY = ["southpaw", "triggersSwapped"],
      LY = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      mY = YY => Object.keys(LY[YY]),
      PY = (YY, QY) => "southpaw" === YY ? QY.swapSticks : mY(YY).every((bY => VY(QY.bindings, bY) === LY[YY][bY])),
      rY = (YY, QY) => {
        const bY = (0, HY.j)();
        let vY = bY.bindings;
        for (const HY of mY(YY)) {
          const bY = QY ? LY[YY][HY] : lY.g[HY];
          if (vY = KY(vY, HY, bY), !vY) return !1
        }
        return (0, HY.n)({
          swapSticks: "southpaw" === YY ? QY : bY.swapSticks,
          bindings: vY
        }), !0
      },
      jY = () => {
        (0, HY.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      cY = () => (0, HY.j)().swapSticks ? "RightStick" : "LeftStick",
      hY = () => (0, HY.j)().swapSticks ? "LeftStick" : "RightStick",
      wY = YY => (0, HY.j)().swapSticks && (0, vY.G)(YY),
      dY = YY => wY(YY) ? cY() : hY(),
      gY = YY => {
        if (lY.y.has(YY)) return cY();
        const QY = lY.v[YY];
        return QY && ("leaderboard" !== QY || (0, qY.e)(YY, (0, qY.d)())) ? fY(QY) : null
      }
  },
  11228: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      ControllerCategory: () => DB,
      ControllerGlyph: () => AH,
      ControllerRoot: () => eq,
      PadLobbyShortcuts: () => Oq,
      PadSneakChip: () => rq,
      PadTooltip: () => cq,
      attachPressToContinue: () => nq,
      getBoundButton: () => pY.h,
      getControllerSettings: () => fY.j,
      getGlyphForNoaAction: () => pY.k,
      getInventoryCursorState: () => AB,
      getMenuShortcutButton: () => Jb,
      getPadGlyphIconName: () => Lq,
      getPadGlyphIconUrl: () => mq,
      getPadRepeatTiming: () => FY.g,
      handOverPadFocus: () => mB,
      hasActivePad: () => GB,
      isPadSteppingSlots: () => LB
    });
    const lY = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var HY = bY(1517),
      vY = bY(1853),
      qY = bY(11236),
      BY = bY(84),
      VY = bY(16),
      yY = bY(18),
      pY = bY(11272),
      ZY = bY(11308),
      fY = bY(11282),
      CY = bY(11317),
      oY = bY(11243),
      FY = bY(11797),
      xY = bY(11800),
      KY = bY(2193);
    const eY = (YY, QY, bY) => Math.max(QY, Math.min(bY, YY)),
      DY = YY => Math.min(YY.width, YY.height) / 720,
      GY = YY => Math.max(.15, YY);
    class AY {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(YY, QY) {
        const bY = Math.hypot(YY.x, YY.y) >= (YY => Math.max(.3, YY))(QY);
        return this.locked ? (this.locked = bY, !1) : bY
      }
    }
    const LY = (YY, QY) => {
        const bY = eY(QY.dtMs, 0, 100),
          lY = bY / 1e3,
          HY = DY(QY.viewport) * (QY.cursorSpeedPercent / 100),
          vY = (0, oY.l)(QY.stick, GY(QY.moveDeadzone)),
          qY = Math.hypot(vY.x, vY.y),
          BY = ((YY, QY, bY) => {
            if (QY < .3) return 0;
            const lY = bY / 350;
            return QY >= .85 ? Math.min(1, YY + lY) : Math.max(0, YY - lY)
          })(YY.speedRamp, qY, bY);
        let VY = YY.x,
          yY = YY.y;
        if (qY > 0) {
          const YY = .45 + .55 * BY,
            bY = QY.context.overInteractive ? .45 : 1,
            pY = 1400 * (YY => {
              const QY = eY(YY, 0, 1);
              return .3 * QY + .7 * QY * QY
            })(qY) * HY * YY * bY;
          VY += vY.x / qY * pY * lY, yY += vY.y / qY * pY * lY
        }
        const pY = Math.hypot(QY.dpad.x, QY.dpad.y);
        if (pY > 0) {
          const YY = 500 * HY;
          VY += QY.dpad.x / pY * YY * lY, yY += QY.dpad.y / pY * YY * lY
        }
        const ZY = QY.context.magnetTarget;
        if (ZY && qY < .3 && 0 === pY) {
          const YY = ((YY, QY, bY, lY, HY) => {
            const vY = QY.x - YY.x,
              qY = QY.y - YY.y,
              BY = Math.hypot(vY, qY);
            if (0 === BY) return {
              x: 0,
              y: 0
            };
            const VY = Math.min(BY, HY * (1 - lY / .3));
            let yY = vY / BY * VY,
              pY = qY / BY * VY;
            if (lY > 0) {
              const YY = bY.x / lY,
                QY = bY.y / lY,
                HY = yY * YY + pY * QY;
              HY < 0 && (yY -= HY * YY, pY -= HY * QY)
            }
            return {
              x: yY,
              y: pY
            }
          })({
            x: VY,
            y: yY
          }, ZY, vY, qY, 120 * DY(QY.viewport) * lY);
          VY += YY.x, yY += YY.y
        }
        return {
          x: eY(VY, 0, Math.max(0, QY.viewport.width - 1)),
          y: eY(yY, 0, Math.max(0, QY.viewport.height - 1)),
          speedRamp: BY
        }
      },
      mY = YY => {
        const QY = (0, oY.l)(YY, .2);
        return 0 !== QY.x || 0 !== QY.y
      },
      PY = (YY, QY) => {
        const bY = (0, oY.l)(YY, .2),
          lY = Math.hypot(bY.x, bY.y);
        if (0 === lY) return {
          x: 0,
          y: 0
        };
        const HY = lY * lY * 1600,
          vY = eY(QY, 0, 100) / 1e3;
        return {
          x: bY.x / lY * HY * vY,
          y: bY.y / lY * HY * vY
        }
      },
      rY = (YY, QY) => "y" === QY ? YY.scrollHeight > YY.clientHeight + 1 : YY.scrollWidth > YY.clientWidth + 1,
      jY = (YY, QY) => {
        if (!rY(YY, QY)) return !1;
        const bY = getComputedStyle(YY),
          lY = "y" === QY ? bY.overflowY : bY.overflowX;
        return "auto" === lY || "scroll" === lY
      },
      cY = (YY, QY, bY) => {
        for (let vY = YY instanceof HTMLElement ? YY : null !== (lY = null === YY || void 0 === YY ? void 0 : YY.parentElement) && void 0 !== lY ? lY : null; vY; vY = vY.parentElement) {
          var lY;
          if (jY(vY, QY)) return vY;
          if (vY === bY) return null
        }
        if (bY) return null;
        const HY = document.scrollingElement;
        return HY instanceof HTMLElement && rY(HY, QY) ? HY : null
      },
      hY = new WeakMap,
      wY = (YY, QY) => {
        const bY = performance.now(),
          lY = hY.get(YY);
        if (lY && lY.axis === QY && bY - lY.atMs < 500 && (!lY.container || lY.container.isConnected)) return lY.container;
        const HY = dY(YY, QY);
        return hY.set(YY, {
          axis: QY,
          atMs: bY,
          container: HY
        }), HY
      },
      dY = (YY, QY) => {
        let bY = jY(YY, QY) ? YY : null,
          lY = bY ? bY.clientWidth * bY.clientHeight : 0;
        for (const HY of YY.querySelectorAll("*")) {
          const YY = HY.clientWidth * HY.clientHeight;
          YY > lY && jY(HY, QY) && (bY = HY, lY = YY)
        }
        return bY
      },
      gY = (YY, QY, bY) => "y" === QY ? bY < 0 ? YY.scrollTop > 0 : YY.scrollTop + YY.clientHeight < YY.scrollHeight - 1 : bY < 0 ? YY.scrollLeft > 0 : YY.scrollLeft + YY.clientWidth < YY.scrollWidth - 1,
      zY = (YY, QY, bY) => {
        "y" === QY ? YY.scrollBy({
          top: bY,
          behavior: "instant"
        }) : YY.scrollBy({
          left: bY,
          behavior: "instant"
        })
      },
      iY = YY => {
        if (!YY || YY === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const QY = YY.getBoundingClientRect(),
          bY = Math.max(0, QY.left),
          lY = Math.max(0, QY.top);
        return new DOMRect(bY, lY, Math.min(window.innerWidth, QY.right) - bY, Math.min(window.innerHeight, QY.bottom) - lY)
      },
      uY = (YY, QY) => YY.left < QY.right && QY.left < YY.right && YY.top < QY.bottom && QY.top < YY.bottom;
    var OY = bY(64),
      WY = bY(1391),
      tY = bY.n(WY),
      EY = bY(1418);
    let UY = 0,
      NY = !1;
    class IY {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(YY) {
        this.element = YY, this.shownKey = "", this.gap = null
      }
      show(YY) {
        const QY = this.element;
        if (!QY) return;
        const bY = YY ? this.keepOnScreen(QY, YY) : null,
          lY = bY ? `${bY.left},${bY.top},${bY.width},${bY.height}` : "";
        if (lY === this.shownKey) return;
        const HY = "" === this.shownKey;
        this.shownKey = lY, QY.classList.toggle("Visible", null !== bY), bY && (QY.classList.toggle("Snap", HY), QY.style.width = `${bY.width}px`, QY.style.height = `${bY.height}px`, QY.style.transform = `translate(${bY.left}px, ${bY.top}px)`, HY && (QY.offsetWidth, QY.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(YY, QY) {
        var bY;
        const lY = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!NY){NY=!0;const YY=document.createElement("div");YY.setAttribute("aria-hidden","true"),YY.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(YY),new ResizeObserver((()=>{UY++})).observe(YY)}return String(UY)})()}`;
        (null === (bY = this.gap) || void 0 === bY ? void 0 : bY.key) !== lY && (this.gap = {
          px: parseFloat(getComputedStyle(YY).paddingLeft) || 0,
          key: lY
        });
        const HY = this.gap.px + 2,
          vY = Math.max(QY.left, HY),
          qY = Math.max(QY.top, HY),
          BY = Math.min(QY.left + QY.width, window.innerWidth - HY),
          VY = Math.min(QY.top + QY.height, window.innerHeight - HY);
        return BY <= vY || VY <= qY ? QY : {
          left: vY,
          top: qY,
          width: BY - vY,
          height: VY - qY
        }
      }
    }
    const sY = YY => {
      let {
        placer: QY,
        className: bY
      } = YY;
      const lY = (0, OY.useCallback)((YY => {
        QY.setElement(YY)
      }), [QY]);
      return (0, EY.jsx)("div", {
        ref: lY,
        className: tY()("PadReticle", bY),
        "aria-hidden": !0
      })
    };
    var nY = bY(11803);
    const MY = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const aY = new class {
      constructor() {
        this.state = MY, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(YY) {
        if (QY = this.state, bY = YY, (QY.visible || bY.visible) && (QY.visible !== bY.visible || QY.x !== bY.x || QY.y !== bY.y || QY.pressed !== bY.pressed)) {
          var QY, bY;
          this.state = YY;
          for (const QY of this.listeners) QY(YY)
        }
      }
      hide() {
        this.set(MY)
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    };
    var XY = bY(11811);
    const TY = (YY, QY) => {
        let {
          kind: bY,
          holding: lY,
          hasPress: HY,
          hasBack: vY,
          slotHasItem: qY
        } = QY;
        switch (YY) {
          case "primary":
            return "slot" === bY ? "slotPrimary" : "recipe" === bY || "button" === bY ? HY ? "pressPrimary" : "click" : "textField" === bY ? "openKeyboard" : null;
          case "secondary":
            return "slot" === bY ? "slotSecondary" : "button" !== bY && "recipe" !== bY || !HY ? null : "pressSecondary";
          case "quickMove":
            return "slot" === bY && qY ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === bY && qY && !lY ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return lY ? "cancel" : vY ? "pressBack" : "close"
        }
      },
      RY = YY => {
        const QY = [];
        if (YY.hotbarPicking) return QY.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), QY.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), QY;
        if (YY.holding) "slot" === YY.kind ? (QY.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), QY.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === YY.kind && QY.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), QY.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), QY.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), YY.openButtonCloses && QY.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var bY;
          "slot" === YY.kind && YY.slotHasItem ? (QY.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), QY.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), QY.push({
            actions: ["inventoryQuickMove"],
            labelKey: YY.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), QY.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), QY.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== YY.kind && "recipe" !== YY.kind || !YY.pressHints ? "button" === YY.kind || "recipe" === YY.kind ? QY.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === YY.kind && QY.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (YY.pressHints.primary && QY.push({
            actions: ["inventoryPrimary"],
            labelKey: YY.pressHints.primary
          }), YY.pressHints.secondary && QY.push({
            actions: ["inventorySecondary"],
            labelKey: YY.pressHints.secondary
          }));
          const lY = null === (bY = YY.pressHints) || void 0 === bY ? void 0 : bY.back;
          lY && QY.push({
            actions: ["inventoryClose"],
            labelKey: lY
          });
          const HY = [];
          YY.openButtonCloses && HY.push("inventory"), lY || HY.push("inventoryClose"), HY.length > 0 && QY.push({
            actions: HY,
            labelKey: "inventoryClose"
          })
        }
        return QY.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), YY.hasCategories ? QY.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : YY.hasList && QY.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), QY
      };
    var SY = bY(11813),
      JY = bY(3017);
    class kY {
      constructor(YY) {
        this.probes = YY, this.byContainer = new Map, this.byParent = new Map
      }
      find(YY, QY) {
        const bY = cY(YY, "y", QY);
        if (!bY) return null;
        let lY = this.byContainer.get(bY);
        return lY || (this.probes.push({
          element: bY,
          rect: lQ(bY.getBoundingClientRect())
        }), lY = {
          container: bY,
          box: iY(bY),
          group: bQ(bY)
        }, this.byContainer.set(bY, lY)), lY
      }
      findForParent(YY, QY) {
        let bY = this.byParent.get(YY);
        return void 0 === bY && (bY = this.find(YY, QY), this.byParent.set(YY, bY)), bY
      }
    }
    const YQ = new WeakMap;
    let QQ = 0;
    const bQ = YY => {
        let QY = YQ.get(YY);
        return QY || (QY = "el:" + QQ++, YQ.set(YY, QY)), QY
      },
      lQ = YY => ({
        left: YY.left,
        top: YY.top,
        width: YY.width,
        height: YY.height
      }),
      HQ = YY => YY.width > 0 && YY.height > 0,
      vQ = (YY, QY) => HQ(YY) && YY.left + YY.width > 0 && YY.top + YY.height > 0 && YY.left < QY.width && YY.top < QY.height,
      qQ = (YY, QY, bY) => {
        const lY = YY.top + YY.height / 2;
        return vQ(YY, QY) && (!bY || lY >= bY.top && lY <= bY.bottom)
      },
      BQ = YY => ({
        x: YY.left + YY.width / 2,
        y: YY.top + YY.height / 2
      }),
      VQ = (YY, QY, bY) => YY < 0 ? bY >= 0 ? 0 : QY - 1 : ((YY + bY) % QY + QY) % QY,
      yQ = YY => "Left" === YY || "Right" === YY,
      pQ = (YY, QY, bY) => {
        const lY = yQ(bY),
          HY = lY ? YY.top : YY.left,
          vY = lY ? YY.height : YY.width,
          qY = lY ? QY.top : QY.left,
          BY = lY ? QY.height : QY.width,
          VY = Math.max(0, Math.max(qY - (HY + vY), HY - (qY + BY)));
        return vY > 1.5 * BY ? {
          gap: VY,
          offset: Math.max(0, qY - HY) + .1 * Math.max(0, HY - qY)
        } : {
          gap: VY,
          offset: Math.abs(qY + BY / 2 - (HY + vY / 2))
        }
      },
      ZQ = (YY, QY, bY) => {
        const lY = ((YY, QY, bY) => {
          const lY = BQ(YY),
            HY = BQ(QY),
            vY = yQ(bY) ? Math.min(YY.width, QY.width) / 4 : Math.min(YY.height, QY.height) / 4;
          switch (bY) {
            case "Right":
              return HY.x - lY.x >= vY ? Math.max(0, QY.left - (YY.left + YY.width)) : null;
            case "Left":
              return lY.x - HY.x >= vY ? Math.max(0, YY.left - (QY.left + QY.width)) : null;
            case "Down":
              return HY.y - lY.y >= vY ? Math.max(0, QY.top - (YY.top + YY.height)) : null;
            case "Up":
              return lY.y - HY.y >= vY ? Math.max(0, YY.top - (QY.top + QY.height)) : null
          }
        })(YY, QY, bY);
        if (null === lY) return null;
        const HY = pQ(YY, QY, bY);
        return lY + 3 * HY.gap + .5 * HY.offset
      },
      fQ = (YY, QY) => QY.visible || null !== QY.scrollGroup && QY.scrollGroup === YY.scrollGroup,
      CQ = (YY, QY, bY, lY) => {
        let HY = null,
          vY = 1 / 0;
        for (const qY of QY) {
          if (qY.key === YY.key || !fQ(YY, qY) || !lY(qY)) continue;
          const QY = ZQ(YY.rect, qY.rect, bY);
          null !== QY && QY < vY && (HY = qY, vY = QY)
        }
        return HY
      },
      oQ = (YY, QY, bY) => {
        const lY = CQ(YY, QY, bY, (() => !0));
        if (!lY || yQ(bY) || null === YY.scrollGroup || lY.scrollGroup === YY.scrollGroup) return lY;
        const HY = CQ(YY, QY, bY, (QY => 0 === pQ(YY.rect, QY.rect, bY).gap));
        return null !== HY && void 0 !== HY ? HY : lY
      },
      FQ = (YY, QY, bY) => {
        let lY = null,
          HY = 1 / 0;
        for (const vY of QY) {
          if (!vY.visible || bY && !bY(vY)) continue;
          const QY = BQ(vY.rect),
            qY = Math.hypot(QY.x - YY.x, QY.y - YY.y);
          qY < HY && (lY = vY, HY = qY)
        }
        return lY
      },
      xQ = YY => {
        const {
          rect: QY,
          clip: bY
        } = YY;
        if (!bY) return QY;
        const lY = Math.max(QY.left, bY.left),
          HY = Math.max(QY.top, bY.top);
        return {
          left: lY,
          top: HY,
          width: Math.min(QY.left + QY.width, bY.left + bY.width) - lY,
          height: Math.min(QY.top + QY.height, bY.top + bY.height) - HY
        }
      },
      KQ = (YY, QY) => QY.x >= YY.left && QY.x < YY.left + YY.width && QY.y >= YY.top && QY.y < YY.top + YY.height,
      eQ = (YY, QY) => {
        let bY = null,
          lY = 1 / 0;
        for (const HY of QY) {
          const QY = xQ(HY);
          (HY.visible || HY.clip) && KQ(QY, YY) && (QY.width * QY.height < lY && (bY = HY, lY = QY.width * QY.height))
        }
        return bY
      },
      DQ = YY => {
        let QY = null;
        for (const bY of YY) {
          if (!bY.visible) continue;
          if (!QY) {
            QY = bY;
            continue
          }
          const YY = Math.min(QY.rect.height, bY.rect.height) / 2,
            lY = bY.rect.top - QY.rect.top;
          (lY < -YY || Math.abs(lY) <= YY && bY.rect.left < QY.rect.left) && (QY = bY)
        }
        return QY
      },
      GQ = (YY, QY, bY, lY, HY) => {
        const vY = HY % QY,
          qY = Math.floor(HY / QY);
        return {
          left: YY.left + vY * bY,
          top: YY.top + qY * lY,
          width: YY.width,
          height: YY.height
        }
      },
      AQ = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      LQ = ".LazyLoadedItemWrapper",
      mQ = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      PQ = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      rQ = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      jQ = YY => YY.hasAttribute("data-inven-idx") ? "slot" : YY.hasAttribute("data-recipe-key") ? "recipe" : YY.hasAttribute("data-craft-ingredient") || (0, JY.p)(YY) ? "info" : (0, nY.V)(YY) ? "textField" : "button",
      cQ = (YY, QY) => "slot" === QY ? Number(YY.getAttribute("data-inven-idx")) : null,
      hQ = YY => YY.matches(LQ) ? YY.querySelector(mQ) : YY,
      wQ = YY => {
        var QY, bY;
        return {
          element: YY,
          recipe: null !== (QY = YY && (null === (bY = hQ(YY)) || void 0 === bY ? void 0 : bY.getAttribute("data-recipe-key"))) && void 0 !== QY ? QY : null
        }
      },
      dQ = YY => {
        const QY = hQ(YY);
        if (!QY) return {
          kind: "pending",
          idx: null
        };
        const bY = jQ(QY);
        return {
          kind: bY,
          idx: cQ(QY, bY)
        }
      },
      gQ = YY => {
        const QY = [];
        for (const [bY, lY] of PQ) {
          YY.matches(lY) && QY.push([bY, YY]);
          for (const HY of YY.querySelectorAll(lY)) QY.push([bY, HY])
        }
        return QY
      },
      zQ = (YY, QY) => {
        for (const [bY, lY] of YY)
          if (lY.contains(QY)) return bY;
        return "other"
      },
      iQ = (YY, QY, bY, lY, HY, vY, qY, BY) => {
        var VY;
        const yY = YY.children,
          pY = lQ(yY[0].getBoundingClientRect()),
          ZY = [{
            element: yY[0],
            rect: pY
          }];
        if (vY.push(ZY[0]), 0 === pY.width || 0 === pY.height) return;
        let fY = 1;
        for (; fY < yY.length && Math.abs(yY[fY].getBoundingClientRect().top - pY.top) < 1;) fY++;
        const CY = YY => {
            const QY = {
              element: yY[YY],
              rect: lQ(yY[YY].getBoundingClientRect())
            };
            return vY.push(QY), ZY.push(QY), QY.rect
          },
          oY = fY > 1 ? CY(1).left - pY.left : pY.width,
          FY = yY.length > fY ? CY(fY).top - pY.top : pY.height,
          xY = qY.find(YY, QY);
        let KY = null;
        if (xY) {
          var eY;
          const {
            container: YY,
            box: QY
          } = xY;
          KY = null !== (eY = BY.get(YY)) && void 0 !== eY ? eY : null, KY || (KY = {
            top: YY.scrollTop,
            left: YY.scrollLeft,
            box: QY,
            viewport: lY,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, BY.set(YY, KY)), KY.probes.push(...ZY)
        }
        const DY = HY.length;
        for (let mY = 0; mY < yY.length; mY++) {
          var GY, AY, LY;
          const YY = yY[mY],
            QY = GQ(pY, fY, oY, FY, mY),
            vY = YY.firstElementChild ? YY.querySelector(mQ) : null,
            qY = vY ? jQ(vY) : "pending";
          HY.push({
            key: bQ(YY),
            rect: QY,
            panel: bY,
            scrollGroup: null !== (GY = null === xY || void 0 === xY ? void 0 : xY.group) && void 0 !== GY ? GY : null,
            visible: qQ(QY, lY, null === xY || void 0 === xY ? void 0 : xY.box),
            clip: null !== (AY = null === xY || void 0 === xY ? void 0 : xY.box) && void 0 !== AY ? AY : null,
            element: YY,
            kind: qY,
            idx: vY ? cQ(vY, qY) : null,
            scrollContainer: null !== (LY = null === xY || void 0 === xY ? void 0 : xY.container) && void 0 !== LY ? LY : null
          })
        }
        null === (VY = KY) || void 0 === VY || VY.targets.push(...HY.slice(DY))
      },
      uQ = YY => YY instanceof Element && null !== YY.closest(LQ),
      OQ = YY => null !== YY.scrollContainer && uQ(YY.element);
    class WQ {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(YY, QY, bY, lY) {
        this.latched = {
          source: YY,
          focusKey: QY,
          sinceMs: bY,
          hold: {
            id: ++this.presses,
            holdMs: lY
          }
        }
      }
      update(YY, QY, bY) {
        const lY = this.latched;
        return lY ? YY && QY === lY.focusKey ? bY - lY.sinceMs < lY.hold.holdMs ? null : (this.latched = null, lY.source) : (this.latched = null, null) : null
      }
      getHold() {
        var YY, QY;
        return null !== (YY = null === (QY = this.latched) || void 0 === QY ? void 0 : QY.hold) && void 0 !== YY ? YY : null
      }
      reset() {
        this.latched = null
      }
    }
    var tQ = bY(11818);
    const EQ = {
        kind: "none"
      },
      UQ = YY => ({
        x: YY.clientX,
        y: YY.clientY
      }),
      NQ = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class IQ {
      constructor() {
        this.hovered = EQ, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(YY, QY, bY, lY, HY) {
        const vY = null !== QY ? {
            kind: "slot",
            idx: QY
          } : bY ? {
            kind: "element",
            element: bY
          } : EQ,
          qY = `${HY}|${Math.round(lY.clientX)},${Math.round(lY.clientY)}`,
          BY = (VY = this.hovered, yY = vY, "slot" === VY.kind && "slot" === yY.kind ? VY.idx === yY.idx : "element" === VY.kind && "element" === yY.kind ? VY.element === yY.element : VY.kind === yY.kind);
        var VY, yY;
        if (BY && qY === this.signature) return;
        const pY = !BY || HY !== this.holding || "" === this.signature;
        this.signature = qY, this.holding = HY, this.lastPoint = lY;
        const ZY = this.hovered;
        if (this.hovered = vY, "slot" === vY.kind) return this.leaveElement(ZY, null, lY), void(pY ? YY.hover(vY.idx, lY) : YY.moveTo(lY));
        if (BY) return void("element" === vY.kind ? (0, nY.t)(vY.element, vY.element, UQ(lY)) : YY.hover(null, lY));
        YY.hover(null, lY);
        const fY = "element" === vY.kind ? vY.element : null;
        "element" === ZY.kind ? (0, nY.t)(ZY.element, fY, UQ(lY)) : fY && (0, nY.t)(null, fY, UQ(lY))
      }
      invalidate() {
        this.signature = ""
      }
      clear(YY) {
        const QY = this.hovered;
        this.hovered = EQ, this.signature = "", "none" !== QY.kind && (this.leaveElement(QY, null, this.lastPoint), YY && "slot" === QY.kind && YY.hover(null, this.lastPoint))
      }
      leaveElement(YY, QY, bY) {
        "element" === YY.kind && (0, nY.t)(YY.element, QY, UQ(bY))
      }
    }
    class sQ {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(YY, QY) {
        mY(YY) && (this.lastTiltedMs = QY)
      }
      allowsClick(YY) {
        return YY - this.lastTiltedMs > 150
      }
    }
    class nQ {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(YY) {
        return 0 !== (0, oY.l)(YY, .2).y
      }
      step(YY, QY, bY) {
        YY !== this.container && (this.container = YY, this.remainder = 0);
        const lY = PY(QY, bY).y;
        if (0 === lY) return this.remainder = 0, !1;
        const HY = this.remainder + lY,
          vY = Math.trunc(HY);
        if (this.remainder = HY - vY, 0 === vY) return !1;
        const qY = YY.scrollTop;
        return YY.scrollTop = qY + vY, YY.scrollTop !== qY
      }
      current() {
        var YY;
        return null !== (YY = this.container) && void 0 !== YY && YY.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var MQ = bY(11822);
    const aQ = "[data-pad-inventory-default]",
      XQ = ".HotBarGameItemsContainer .InvenItem.Selected",
      TQ = {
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
      RQ = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      SQ = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      JQ = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      kQ = [...SQ, ...JQ],
      Yb = () => {
        return YY = (0, pY.h)("inventory"), !kQ.map(pY.h).includes(YY) && !(0, oY.G)(YY);
        var YY
      },
      Qb = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      bb = (YY, QY) => {
        const bY = !(null === QY || void 0 === QY || !QY.isHolding());
        return function(YY, QY) {
          const bY = YY.find((YY => YY.visible && QY(YY)));
          if (bY) return bY;
          for (var lY = arguments.length, HY = new Array(lY > 2 ? lY - 2 : 0), vY = 2; vY < lY; vY++) HY[vY - 2] = arguments[vY];
          for (const qY of HY) {
            const QY = DQ(YY.filter(qY));
            if (QY) return QY
          }
          return DQ(YY)
        }(YY, (YY => {
          const {
            element: QY
          } = YY;
          return QY.matches(aQ) || null !== QY.querySelector(aQ) || QY.matches(XQ)
        }), (YY => "slot" === YY.kind ? bY || null !== YY.idx && !(null === QY || void 0 === QY || !QY.hasItemAt(YY.idx)) : "recipe" === YY.kind || "pending" === YY.kind), (YY => "slot" === YY.kind || "button" === YY.kind))
      };
    class lb {
      constructor() {
        this.set = null, this.observer = new MutationObserver((YY => {
          YY.some((YY => !uQ(YY.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = YY => {
          this.scrolled(YY.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const YY = [],
              QY = [];
            let bY = !1;
            const lY = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              HY = new Map,
              vY = new kY(QY);
            for (const ZY of document.querySelectorAll(AQ)) {
              const pY = gQ(ZY);
              bY ||= null !== ZY.querySelector(".CreativeCategoryTab");
              for (const bY of ZY.querySelectorAll(`${LQ}:first-child`)) {
                const qY = bY.parentElement;
                iQ(qY, ZY, zQ(pY, qY), lY, YY, QY, vY, HY)
              }
              for (const bY of ZY.querySelectorAll(mQ)) {
                var qY, BY, VY, yY;
                if (bY.closest(LQ) || bY.closest("[data-pad-ignore]")) continue;
                const fY = null === (qY = bY.parentElement) || void 0 === qY ? void 0 : qY.closest(mQ);
                if (fY && ZY.contains(fY)) continue;
                const CY = jQ(bY),
                  oY = cQ(bY, CY);
                if (-1 === oY) continue;
                const FY = lQ(bY.getBoundingClientRect());
                QY.push({
                  element: bY,
                  rect: FY
                });
                const xY = vY.findForParent(bY.parentElement, ZY),
                  KY = xY && !HY.has(xY.container) ? xY : null;
                (KY ? HQ(FY) : vQ(FY, lY)) && YY.push({
                  key: bQ(bY),
                  rect: FY,
                  panel: zQ(pY, bY),
                  scrollGroup: null !== (BY = null === KY || void 0 === KY ? void 0 : KY.group) && void 0 !== BY ? BY : null,
                  visible: qQ(FY, lY, null === KY || void 0 === KY ? void 0 : KY.box),
                  clip: null !== (VY = null === KY || void 0 === KY ? void 0 : KY.box) && void 0 !== VY ? VY : null,
                  element: bY,
                  kind: CY,
                  idx: oY,
                  scrollContainer: null !== (yY = null === KY || void 0 === KY ? void 0 : KY.container) && void 0 !== yY ? yY : null
                })
              }
            }
            for (const [ZY, fY] of HY) fY.holdsOthers = QY.some((YY => YY.element !== ZY && ZY.contains(YY.element) && !YY.element.closest(LQ)));
            const pY = new Map;
            for (const ZY of YY) pY.set(ZY.element, ZY);
            return {
              targets: YY,
              byElement: pY,
              hasCategories: bY,
              probes: QY,
              scrollers: HY
            }
          })(), this.observer.disconnect();
          for (const YY of document.querySelectorAll(AQ)) this.observer.observe(YY, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(YY) {
        !this.set || YY instanceof Element && ((YY, QY) => {
          const bY = YY.scrollers.get(QY);
          if (!bY || bY.holdsOthers || QY.scrollLeft !== bY.left) return !1;
          const lY = QY.scrollTop - bY.top;
          if (0 === lY) return !0;
          bY.top = QY.scrollTop;
          for (const HY of bY.probes) HY.rect.top -= lY;
          for (const HY of bY.targets) HY.rect.top -= lY, HY.visible = qQ(HY.rect, bY.viewport, bY.box);
          return !0
        })(this.set, YY) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((YY => {
          return QY = YY.rect, bY = YY.element.getBoundingClientRect(), !(QY.left === bY.left && QY.top === bY.top && QY.width === bY.width && QY.height === bY.height);
          var QY, bY
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Hb = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(oY.E.map((YY => [YY, (0, FY.c)(oY.F)]))), this.stickRepeat = new oY.d((0, FY.c)(oY.gb)), this.pageUpTimer = (0, FY.c)(oY.$), this.pageDownTimer = (0, FY.c)(oY.$), this.stickGate = new AY, this.pointer = null, this.activePress = null, this.dropLatch = new WQ, this.scroller = new nQ, this.scrollStickClick = new sQ, this.hover = new IQ, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new IY, this.targets = new lb, this.hasCategories = !1, this.wasShowing = !1, this.state = tQ.e, this.isActive = () => (0, SY.f)(), this.isShowing = () => "inventory" === ZY.e.getActiveConsumerName() && (0, CY.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, SY.d)()), (0, SY.f)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var YY;
            this.reopenSlotIdx = null !== (YY = this.focused ? dQ(this.focused).idx : null) && void 0 !== YY ? YY : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, SY.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = YY => {
            (0, BY.unstable_batchedUpdates)((() => {
              this.frame(YY)
            }))
          }, this.shouldBlockRealPointer = YY => YY.isTrusted && !(0, KY.k)(YY) && this.isShowing(), this.noteRealPointer = YY => {
            YY instanceof MouseEvent && YY.isTrusted && !(0, KY.k)(YY) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = YY.clientX, this.lastRealPointer.y = YY.clientY)
          }, this.wakePressActs = YY => {
            var QY;
            return YY === (0, pY.h)("inventoryClose") ? !(null !== (QY = (0, SY.d)()) && void 0 !== QY && QY.isHolding()) : !(YY !== (0, pY.h)("inventory") || !Yb()) || ((0, oY.G)(YY) ? this.isNavButton(YY) : JQ.some((QY => (0, pY.h)(QY) === YY)))
          }
        }
        frame(YY) {
          var QY, bY, lY, HY, vY;
          const qY = (0, SY.d)();
          if (!(0, CY.l)()) return void(this.wasShowing && (this.endInteraction(qY), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), YY.wokeDevice && this.focusWakePointer(!(null === qY || void 0 === qY || !qY.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, fY.j)().inventoryNavigation || this.pointer || this.engagePointer();
          const BY = performance.now();
          this.handleNavigation(YY, BY), this.handlePanels(YY), this.handlePaging(YY, BY), this.handleScroll(YY), this.handleButtons(YY, BY, qY), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const VY = this.ensureFocus(),
            yY = this.focusContext(qY);
          this.ring.show(VY);
          const ZY = "slot" === yY.kind ? yY.idx : null,
            oY = null !== (QY = null === (bY = yY.actionElement) || void 0 === bY ? void 0 : bY.querySelector(".DoCraftItem")) && void 0 !== QY ? QY : yY.actionElement;
          this.pointer ? (this.hover.sync(qY, ZY, oY, ((YY, QY) => {
            const bY = QY ? NQ() : 0;
            return {
              clientX: YY.x - bY,
              clientY: YY.y - bY
            }
          })(this.pointer, yY.holding), yY.holding), aY.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: YY.isHeld((0, pY.h)("inventoryPrimary"))
          })) : VY && this.focused && this.hover.sync(qY, ZY, oY, ((YY, QY) => {
            if (!QY) return {
              clientX: YY.left + YY.width - 10,
              clientY: YY.top + YY.height / 2 - 10
            };
            const bY = NQ();
            return {
              clientX: YY.left + YY.width / 2 - bY,
              clientY: YY.top + YY.height / 2 - bY
            }
          })(VY, yY.holding), yY.holding), this.publishState({
            showing: !0,
            kind: yY.kind,
            holding: yY.holding,
            slotHasItem: yY.slotHasItem,
            pressHints: null !== (lY = null === (HY = yY.press) || void 0 === HY ? void 0 : HY.hints) && void 0 !== lY ? lY : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && OQ(this.focusTarget),
            openButtonCloses: Yb(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === yY.kind && !(null === (vY = yY.actionElement) || void 0 === vY || !vY.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(YY) {
          var QY;
          const bY = (0, CY.d)();
          if (!bY) return;
          this.targets.revalidate();
          const lY = this.getTargets().targets;
          this.setFocus(null !== (QY = eQ(bY, lY)) && void 0 !== QY ? QY : YY ? FQ(bY, lY, (YY => {
            let {
              rect: QY
            } = YY;
            const lY = Math.max(QY.left - bY.x, 0, bY.x - (QY.left + QY.width)),
              HY = Math.max(QY.top - bY.y, 0, bY.y - (QY.top + QY.height));
            return Math.hypot(lY, HY) <= Math.min(QY.width, QY.height) / 2
          })) : null, !1), "cursor" === (0, fY.j)().inventoryNavigation && (this.pointer = {
            x: bY.x,
            y: bY.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const YY = this.lastRealPointer;
          if (!YY || "keyboardMouse" !== VY.d.get("activeInputDevice")) return;
          const QY = document.elementFromPoint(YY.x, YY.y);
          QY && (0, nY.t)(null, QY, YY)
        }
        endInteraction(YY) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const QY of this.dpadTimers.values()) QY.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(YY), this.ring.hide(), this.releasePointer(), this.publishState(tQ.e)
        }
        getTargets() {
          const YY = this.targets.get();
          return this.hasCategories = YY.hasCategories, YY
        }
        currentTarget() {
          var YY;
          return this.focused && null !== (YY = this.getTargets().byElement.get(this.focused)) && void 0 !== YY ? YY : null
        }
        readFocusRect() {
          const YY = this.focused;
          if (null === YY || void 0 === YY || !YY.isConnected || !YY.closest(AQ)) return null;
          const QY = YY.getBoundingClientRect();
          return QY.width > 0 && QY.height > 0 ? {
            left: QY.left,
            top: QY.top,
            width: QY.width,
            height: QY.height
          } : null
        }
        ensureFocus() {
          const YY = this.readFocusRect();
          if (YY || this.pointer) return YY;
          const {
            targets: QY,
            byElement: bY
          } = this.getTargets();
          let lY = null,
            HY = !1;
          if (this.lastRect) lY = FQ(BQ(this.lastRect), QY);
          else {
            var vY, qY;
            const YY = ((YY, QY) => {
                const bY = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return bY ? bb(YY.filter((YY => bY.contains(YY.element))), QY) : null
              })(QY, (0, SY.d)()),
              BY = QY.find((YY => null !== YY.idx && YY.idx === this.reopenSlotIdx)),
              VY = document.querySelector(XQ);
            HY = null !== YY || void 0 !== BY, lY = null !== (vY = null !== (qY = null !== YY && void 0 !== YY ? YY : BY) && void 0 !== qY ? qY : VY && bY.get(VY)) && void 0 !== vY ? vY : DQ(QY)
          }
          return this.setFocus(lY, HY), this.lastRect
        }
        setFocus(YY) {
          let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          YY && (this.focused = YY.element, this.focusTarget = YY, this.panelMemory.set(YY.panel, YY.element), QY && YY.scrollContainer && ((YY, QY) => {
            const bY = YY.getBoundingClientRect(),
              lY = iY(QY),
              HY = QY.scrollTop;
            return bY.top < lY.top ? QY.scrollTop -= lY.top - bY.top : bY.bottom > lY.bottom && (QY.scrollTop += bY.bottom - lY.bottom), QY.scrollTop !== HY
          })(YY.element, YY.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, fY.j)().inventoryNavigation) {
              if (this.lastRect) {
                const YY = BQ(this.lastRect);
                this.pointer = {
                  x: YY.x,
                  y: YY.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const YY = this.lastRect ? BQ(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: YY.x,
            y: YY.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, aY.hide()
        }
        hoverAtPointer() {
          var YY;
          const QY = eQ(this.pointer, this.getTargets().targets);
          this.focusTarget = QY, (null === QY || void 0 === QY ? void 0 : QY.element) !== this.focused && (this.focused = null !== (YY = null === QY || void 0 === QY ? void 0 : QY.element) && void 0 !== YY ? YY : null, QY && (this.panelMemory.set(QY.panel, QY.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(YY, QY) {
          const bY = this.focusTarget,
            lY = bY && (0, fY.j)().cursorMagnetism ? BQ(xQ(bY)) : null;
          this.pointer = LY(this.pointer, {
            stick: YY.leftStick,
            moveDeadzone: (0, fY.j)().moveDeadzone,
            dpad: QY,
            dtMs: YY.dtMs,
            cursorSpeedPercent: (0, fY.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: lY
            }
          })
        }
        move(YY) {
          this.targets.revalidate();
          const QY = this.currentTarget();
          QY && this.setFocus(oQ(QY, this.getTargets().targets, YY))
        }
        step(YY) {
          const QY = this.pointer;
          if (QY && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((YY, QY, bY) => {
            var lY;
            const HY = {
              key: "",
              rect: {
                left: YY.x,
                top: YY.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (lY = oQ(HY, QY, bY)) && void 0 !== lY ? lY : FQ(YY, QY)
          })(QY, this.getTargets().targets, YY));
          this.move(YY)
        }
        isNavButton(YY) {
          return !SQ.some((QY => (0, pY.h)(QY) === YY)) && !(YY === (0, pY.h)("inventory") && Yb())
        }
        handleNavigation(YY, QY) {
          const bY = (0, fY.j)().inventoryNavigation,
            lY = {
              x: 0,
              y: 0
            };
          let HY = null;
          for (const VY of oY.E) {
            const vY = this.isNavButton(VY) && YY.isHeld(VY);
            vY && (lY.x += TQ[VY].x, lY.y += TQ[VY].y), this.dpadTimers.get(VY).update(vY, QY) && "cursor" !== bY && (HY ??= VY)
          }
          const vY = this.stickGate.update(YY.leftStick, (0, fY.j)().moveDeadzone);
          if (HY && (this.step(HY), this.stickGate.lock()), "slot" !== bY) {
            const QY = ((YY, QY, bY, lY) => "hybrid" !== YY ? "cursor" === YY : !lY && (QY || bY))(bY, null !== this.pointer, vY, null !== HY);
            return QY && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(YY, "cursor" === bY ? lY : {
              x: 0,
              y: 0
            }))
          }
          const qY = (0, oY.l)(YY.leftStick, (0, fY.j)().moveDeadzone),
            BY = this.stickRepeat.update(vY ? (0, oY.ib)(qY) : null, QY);
          BY && this.move(BY)
        }
        applyCategoryPlace() {
          const YY = this.placeAfterCategory;
          if (!YY) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const QY = FQ(BQ(YY.rect), this.getTargets().targets, (QY => QY.scrollGroup === YY.scrollGroup));
          this.setFocus(QY, !1)
        }
        applyFocusRequest() {
          const YY = (0, SY.t)();
          YY && (this.targets.invalidate(), this.setFocus((0, SY.c)(this.getTargets().targets, YY)))
        }
        handlePanels(YY) {
          var QY, bY, lY;
          const HY = YY.wasPressed((0, pY.h)("inventoryPanelPrevious")),
            vY = YY.wasPressed((0, pY.h)("inventoryPanelNext"));
          if (!HY && !vY) return;
          const {
            targets: qY
          } = this.getTargets(), BY = (VY = ((YY, QY) => {
            const bY = [];
            for (const HY of YY) HY.visible && !bY.includes(HY.panel) && bY.push(HY.panel);
            const lY = YY => {
              const lY = QY.indexOf(YY);
              return -1 === lY ? QY.length + bY.indexOf(YY) : lY
            };
            return bY.sort(((YY, QY) => lY(YY) - lY(QY)))
          })(qY, rQ), yY = null !== (QY = null === (bY = this.focusTarget) || void 0 === bY ? void 0 : bY.panel) && void 0 !== QY ? QY : null, ZY = vY ? 1 : -1, 0 === VY.length ? null : VY[VQ(null === yY ? -1 : VY.indexOf(yY), VY.length, ZY)]);
          var VY, yY, ZY;
          if (null === BY) return;
          const fY = this.panelMemory.get(BY),
            CY = qY.filter((YY => YY.panel === BY)),
            oY = null !== (lY = CY.find((YY => YY.element === fY && YY.visible))) && void 0 !== lY ? lY : bb(CY, (0, SY.d)());
          this.setFocus(oY)
        }
        handlePaging(YY, QY) {
          const bY = (0, pY.h)("menuPageUp"),
            lY = (0, pY.h)("menuPageDown"),
            HY = this.pageUpTimer.update(YY.isHeld(bY), QY),
            vY = this.pageDownTimer.update(YY.isHeld(lY), QY);
          if (!HY && !vY) return;
          const qY = vY ? 1 : -1;
          if (!YY.wasPressed(vY ? lY : bY) && this.hasCategories) return;
          if ((YY => {
              const QY = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === QY.length) return !1;
              const bY = QY.findIndex((YY => YY.classList.contains("Selected"))),
                lY = QY[VQ(bY, QY.length, YY)];
              return (0, nY.p)(lY, (0, nY.G)(lY)), !0
            })(qY)) {
            var BY, VY;
            this.targets.invalidate();
            const YY = null !== (BY = null === (VY = this.focusTarget) || void 0 === VY ? void 0 : VY.scrollGroup) && void 0 !== BY ? BY : null,
              QY = this.readFocusRect();
            return void(this.placeAfterCategory = null !== YY && QY && !this.pointer ? {
              rect: QY,
              scrollGroup: YY
            } : null)
          }
          const {
            targets: yY
          } = this.getTargets(), ZY = this.currentTarget(), fY = ZY && OQ(ZY) ? ZY : yY.find((YY => OQ(YY) && YY.visible));
          if (!fY) return;
          const CY = ((YY, QY, bY, lY) => {
            if (null === YY.scrollGroup) return null;
            const HY = BQ(YY.rect),
              vY = HY.x,
              qY = HY.y + ("Down" === bY ? lY : -lY);
            let BY = null,
              VY = 1 / 0;
            for (const yY of QY) {
              if (yY.scrollGroup !== YY.scrollGroup || yY.key === YY.key) continue;
              const QY = BQ(yY.rect);
              if ("Down" === bY ? QY.y <= HY.y : QY.y >= HY.y) continue;
              const lY = Math.hypot(QY.x - vY, QY.y - qY);
              lY < VY && (BY = yY, VY = lY)
            }
            return BY
          })(fY, yY, qY > 0 ? "Down" : "Up", fY.scrollContainer.clientHeight);
          this.setFocus(null !== CY && void 0 !== CY ? CY : fY)
        }
        handleScroll(YY) {
          var QY, bY, lY, HY, vY, qY;
          if (!this.scroller.isScrolling(YY.rightStick)) return void this.scroller.reset();
          const {
            targets: BY
          } = this.getTargets(), VY = this.pointer, yY = !VY && this.focusTarget && OQ(this.focusTarget) ? this.focusTarget.scrollContainer : null, pY = VY && (null === (QY = BY.find((YY => YY.clip && KQ(YY.clip, VY)))) || void 0 === QY ? void 0 : QY.scrollContainer), ZY = null !== (bY = null !== (lY = null !== (HY = this.scroller.current()) && void 0 !== HY ? HY : pY) && void 0 !== lY ? lY : yY) && void 0 !== bY ? bY : null === (vY = BY.find(OQ)) || void 0 === vY ? void 0 : vY.scrollContainer;
          if (!ZY || !this.scroller.step(ZY, YY.rightStick, YY.dtMs)) return;
          this.targets.scrolled(ZY);
          const fY = VY || (null === (qY = this.focusTarget) || void 0 === qY ? void 0 : qY.scrollContainer) !== ZY ? null : this.readFocusRect();
          if (!fY) return;
          const CY = iY(ZY),
            oY = BQ(fY);
          if (oY.y < CY.top || oY.y > CY.bottom) {
            const YY = this.focusTarget.scrollGroup,
              QY = FQ(oY, this.getTargets().targets, (QY => QY.scrollGroup === YY));
            this.setFocus(QY, !1)
          }
        }
        focusContext(YY) {
          const {
            kind: QY,
            idx: bY
          } = this.focused ? dQ(this.focused) : {
            kind: null,
            idx: null
          }, lY = this.focused ? hQ(this.focused) : null, HY = lY ? (0, MQ.c)(lY) : null;
          return {
            kind: QY,
            idx: bY,
            actionElement: lY,
            press: HY,
            hasPress: null !== HY,
            hasBack: !(null === HY || void 0 === HY || !HY.back),
            holding: YY.isHolding(),
            slotHasItem: null !== bY && YY.hasItemAt(bY)
          }
        }
        handleButtons(YY, QY, bY) {
          var lY, HY;
          if (!this.activePress || YY.isHeld(this.activePress.button) && (lY = this.activePress.target, HY = this.focused, null !== lY.recipe ? wQ(HY).recipe === lY.recipe : HY === lY.element) || this.releasePress(), this.scrollStickClick.update(YY.rightStick, QY), !this.handleHotbarPick(YY, bY)) {
            for (const [lY, HY] of RQ) {
              const vY = (0, pY.h)(HY);
              if (!YY.wasPressed(vY) || "openButton" === lY && !Yb()) continue;
              if ("RS" === vY && !this.scrollStickClick.allowsClick(QY)) continue;
              const qY = this.focusContext(bY),
                BY = TY(lY, qY);
              BY && this.runIntent(BY, qY, vY, bY)
            }
            this.handleDrop(YY, QY, bY)
          }
        }
        handleHotbarPick(YY, QY) {
          const bY = this.hotbarPick;
          if (!bY) return !1;
          const lY = YY.wasPressed((0, pY.h)("inventoryPrimary")) || YY.wasPressed((0, pY.h)("inventoryHotbarSwap"));
          if (!lY && !YY.wasPressed((0, pY.h)("inventoryClose")) && !QY.isHolding()) return !(YY.wasPressed((0, pY.h)("inventory")) && Yb());
          const HY = this.focusTarget;
          lY && "hotbar" === (null === HY || void 0 === HY ? void 0 : HY.panel) && null !== HY.idx && HY.idx !== bY.idx && (QY.swapWithHotbar(HY.idx, bY.idx), this.afterAction()), this.hotbarPick = null;
          const vY = bY.element.isConnected ? this.getTargets().byElement.get(bY.element) : void 0;
          return vY && this.setFocus(vY), !0
        }
        startHotbarPick(YY) {
          var QY;
          const {
            targets: bY,
            byElement: lY
          } = this.getTargets(), HY = document.querySelector(XQ), vY = null !== (QY = HY && lY.get(HY)) && void 0 !== QY ? QY : bY.find((YY => "hotbar" === YY.panel));
          vY && this.focused && (this.hotbarPick = {
            idx: YY,
            element: this.focused
          }, this.setFocus(vY))
        }
        focusKey() {
          return this.focused ? bQ(this.focused) : null
        }
        handleDrop(YY, QY, bY) {
          const lY = (0, pY.h)("inventoryDrop");
          if (YY.wasPressed(lY)) {
            const YY = (HY = this.focusContext(bY)).holding ? {
              kind: "held"
            } : "slot" === HY.kind && HY.slotHasItem && null !== HY.idx ? {
              kind: "slot",
              idx: HY.idx
            } : null;
            return void(YY && (this.dropFrom(YY, !1, bY), this.dropLatch.press(YY, this.focusKey(), QY, xY.e[(0, fY.j)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var HY;
          const vY = this.dropLatch.update(YY.isHeld(lY), this.focusKey(), QY);
          vY && ((YY, QY, bY) => "held" === YY.kind ? QY : !QY && bY(YY.idx))(vY, bY.isHolding(), bY.hasItemAt) && (this.dropFrom(vY, !0, bY), this.afterAction())
        }
        dropFrom(YY, QY, bY) {
          "held" === YY.kind ? bY.dropHeld(QY, this.slotPoint()) : bY.dropSlot(YY.idx, QY)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (YY => {
            const QY = BQ(YY);
            return {
              clientX: QY.x,
              clientY: QY.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(YY, QY, bY, lY) {
          const HY = QY.idx,
            vY = QY.actionElement;
          switch (vY && Qb.has(YY) && (0, KY.n)(vY), YY) {
            case "slotPrimary":
              lY.primary(HY, this.slotPoint());
              break;
            case "slotSecondary":
              lY.secondary(HY, this.slotPoint());
              break;
            case "slotQuickMove":
              lY.quickMove(HY, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(HY);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(QY.press, "pressPrimary" === YY ? "primary" : "secondary", bY);
              break;
            case "click":
              (0, nY.p)(vY, (0, nY.G)(vY));
              break;
            case "openKeyboard":
              (0, nY.V)(vY) && (0, nY.T)(vY);
              break;
            case "pressBack":
              QY.press.back();
              break;
            case "cancel":
              lY.cancel();
              break;
            case "close":
              return this.releasePress(), void lY.close()
          }
          this.afterAction()
        }
        startPress(YY, QY, bY) {
          this.releasePress(), YY.press(QY) && (this.activePress = {
            handlers: YY,
            button: bY,
            target: wQ(this.focused)
          })
        }
        releasePress() {
          var YY, QY, bY;
          null === (YY = this.activePress) || void 0 === YY || null === (QY = (bY = YY.handlers).release) || void 0 === QY || QY.call(bY), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(YY) {
          ((YY, QY) => {
            var bY, lY, HY, vY, qY, BY;
            return YY.showing === QY.showing && YY.kind === QY.kind && YY.holding === QY.holding && YY.slotHasItem === QY.slotHasItem && (null === (bY = YY.pressHints) || void 0 === bY ? void 0 : bY.primary) === (null === (lY = QY.pressHints) || void 0 === lY ? void 0 : lY.primary) && (null === (HY = YY.pressHints) || void 0 === HY ? void 0 : HY.secondary) === (null === (vY = QY.pressHints) || void 0 === vY ? void 0 : vY.secondary) && (null === (qY = YY.pressHints) || void 0 === qY ? void 0 : qY.back) === (null === (BY = QY.pressHints) || void 0 === BY ? void 0 : BY.back) && YY.hasCategories === QY.hasCategories && YY.hasList === QY.hasList && YY.openButtonCloses === QY.openButtonCloses && YY.steppingSlots === QY.steppingSlots && YY.hotbarPicking === QY.hotbarPicking && YY.quickMoveToHotbar === QY.quickMoveToHotbar && YY.dropStackHold === QY.dropStackHold
          })(YY, this.state) || (this.state = YY, yY.n.Rp(tQ.h, YY))
        }
      },
      vb = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var qb = bY(11827),
      Bb = bY(438),
      Vb = bY(2092),
      yb = bY(1393),
      pb = bY(1406),
      Zb = bY(1400),
      fb = bY(2569),
      Cb = bY(11835),
      ob = bY(4196),
      Fb = bY(11278);
    const xb = "[data-pad-secondary]",
      Kb = YY => YY instanceof HTMLElement && (0, JY.j)(YY) && !(0, JY.p)(YY),
      eb = YY => {
        const QY = YY.querySelector(xb);
        if (QY && Kb(QY)) return QY;
        for (const HY of null !== (bY = null === (lY = YY.parentElement) || void 0 === lY ? void 0 : lY.children) && void 0 !== bY ? bY : []) {
          var bY, lY;
          if (HY !== YY && HY.matches(xb) && Kb(HY)) return HY
        }
        return null
      },
      Db = (YY, QY, bY, lY) => Math.max(0, Math.max(YY, bY) - Math.min(QY, lY)),
      Gb = (YY, QY, bY, lY) => Math.max(0, Math.min(QY, lY) - Math.max(YY, bY)),
      Ab = (YY, QY, bY) => {
        const lY = (YY.left + YY.right) / 2,
          HY = (YY.top + YY.bottom) / 2,
          vY = (QY.left + QY.right) / 2,
          qY = (QY.top + QY.bottom) / 2;
        if ("Left" === bY || "Right" === bY) {
          const BY = "Right" === bY ? 1 : -1;
          return {
            forwardGap: "Right" === bY ? QY.left - YY.right : YY.left - QY.right,
            centreForward: (vY - lY) * BY,
            sidewaysGap: Db(YY.top, YY.bottom, QY.top, QY.bottom),
            sidewaysOverlap: Gb(YY.top, YY.bottom, QY.top, QY.bottom),
            centreSideways: Math.abs(qY - HY),
            startSideways: Math.abs(QY.top - YY.top),
            fromSidewaysSize: YY.bottom - YY.top,
            toSidewaysSize: QY.bottom - QY.top,
            toLength: QY.right - QY.left
          }
        }
        const BY = "Down" === bY ? 1 : -1;
        return {
          forwardGap: "Down" === bY ? QY.top - YY.bottom : YY.top - QY.bottom,
          centreForward: (qY - HY) * BY,
          sidewaysGap: Db(YY.left, YY.right, QY.left, QY.right),
          sidewaysOverlap: Gb(YY.left, YY.right, QY.left, QY.right),
          centreSideways: Math.abs(vY - lY),
          startSideways: Math.abs(QY.left - YY.left),
          fromSidewaysSize: YY.right - YY.left,
          toSidewaysSize: QY.right - QY.left,
          toLength: QY.bottom - QY.top
        }
      },
      Lb = YY => YY.centreForward > .5 && YY.forwardGap >= -YY.toLength / 2,
      mb = YY => {
        const QY = YY.sidewaysOverlap > 0 ? 0 : 2 * YY.fromSidewaysSize,
          bY = YY.fromSidewaysSize > 1.5 * YY.toSidewaysSize ? YY.startSideways : YY.centreSideways;
        return Math.max(0, YY.forwardGap) + 3 * YY.sidewaysGap + QY + .1 * bY
      },
      Pb = (YY, QY) => Gb(YY.top, YY.bottom, QY.top, QY.bottom) > 0 || QY.bottom - QY.top > QY.right - QY.left,
      rb = (YY, QY, bY, lY, HY, vY) => {
        const qY = HY ? cb(YY, QY, bY, HY) : new Set,
          BY = wb(YY, QY, bY, qY);
        return BY < 0 && qY.size > 0 && vY ? jb(YY, QY, bY, vY) : lY && BY >= 0 ? hb(YY, QY, bY, lY, BY, qY) : BY
      },
      jb = (YY, QY, bY, lY) => {
        const HY = new Set,
          vY = wb(YY, QY, "Up", HY) >= 0,
          qY = wb(YY, QY, "Down", HY) >= 0,
          BY = new Set;
        return QY.forEach(((QY, bY) => {
          const HY = QY.top + QY.bottom < YY.top + YY.bottom;
          lY[bY] && !(HY ? vY : qY) || BY.add(bY)
        })), wb(YY, QY, bY, BY)
      },
      cb = (YY, QY, bY, lY) => {
        const HY = new Set;
        return "Left" !== bY && "Right" !== bY || QY.forEach(((QY, bY) => {
          lY[bY] && Gb(YY.top, YY.bottom, QY.top, QY.bottom) <= 0 && HY.add(bY)
        })), HY
      },
      hb = (YY, QY, bY, lY, HY, vY) => {
        const qY = Ab(YY, QY[HY], bY).forwardGap;
        let BY = HY,
          VY = lY[HY],
          yY = 1 / 0;
        return QY.forEach(((QY, pY) => {
          const ZY = lY[pY];
          if (vY.has(pY) || ZY < VY || ZY === VY && BY === HY) return;
          const fY = Ab(YY, QY, bY);
          if (!Lb(fY) || fY.forwardGap < 0 || fY.forwardGap >= qY) return;
          const CY = mb(fY);
          (ZY > VY || CY < yY) && (BY = pY, VY = ZY, yY = CY)
        })), BY
      },
      wb = (YY, QY, bY, lY) => {
        let HY = -1,
          vY = 1 / 0;
        if (QY.forEach(((QY, qY) => {
            const BY = ((YY, QY, bY) => {
              const lY = Ab(YY, QY, bY);
              if (!Lb(lY)) return null;
              const HY = Math.max(0, lY.forwardGap);
              return lY.sidewaysOverlap <= 0 && lY.sidewaysGap > 2 * (HY + 1) ? null : mb(lY)
            })(YY, QY, bY);
            null !== BY && BY < vY && !lY.has(qY) && (vY = BY, HY = qY)
          })), HY < 0) return -1;
        const qY = QY[HY],
          BY = Ab(YY, qY, bY).forwardGap;
        let VY = BY,
          yY = HY;
        return QY.forEach(((QY, vY) => {
          if (vY === HY || lY.has(vY) || !((YY, QY, bY) => {
              const lY = "Left" === bY || "Right" === bY,
                HY = lY ? Gb(YY.top, YY.bottom, QY.top, QY.bottom) : Gb(YY.left, YY.right, QY.left, QY.right),
                vY = lY ? Math.min(YY.bottom - YY.top, QY.bottom - QY.top) : Math.min(YY.right - YY.left, QY.right - QY.left);
              return HY > 0 && HY >= vY / 2
            })(QY, qY, bY)) return;
          const pY = Ab(YY, QY, bY);
          Lb(pY) && pY.forwardGap + pY.toLength <= BY + 1 && pY.forwardGap < VY && (VY = pY.forwardGap, yY = vY)
        })), yY
      },
      db = (YY, QY) => {
        let bY = -1,
          lY = 1 / 0;
        return QY.forEach(((QY, HY) => {
          const vY = Math.max(QY.left - YY.x, 0, YY.x - QY.right),
            qY = Math.max(QY.top - YY.y, 0, YY.y - QY.bottom),
            BY = Math.hypot(vY, qY);
          BY < lY && (lY = BY, bY = HY)
        })), bY
      },
      gb = (YY, QY) => {
        const bY = Math.min(YY.bottom - YY.top, QY.bottom - QY.top) / 2;
        return Math.abs(YY.top - QY.top) > bY ? YY.top - QY.top : YY.left - QY.left
      },
      zb = YY => {
        let QY = -1;
        for (let bY = 0; bY < YY.length; bY++)(QY < 0 || gb(YY[bY], YY[QY]) < 0) && (QY = bY);
        return QY
      };
    var ib = bY(2220),
      ub = bY(11837),
      Ob = bY(11839);
    const Wb = YY => {
        if ("death" !== YY || "inGame" !== VY.d.get("gameState") || "off" === (0, fY.j)().quickChat || null === (0, ib.d)()) return !1;
        const QY = (0, pY.h)("chat");
        return QY !== (0, pY.h)("menuConfirm") && QY !== (0, pY.h)("menuBack")
      },
      tb = new ub.c;
    var Eb = bY(6330);
    const Ub = (YY, QY, bY, lY, HY) => {
      var vY, qY;
      const BY = null !== (vY = null === (qY = sb(QY)) || void 0 === qY ? void 0 : qY.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== vY ? vY : null,
        VY = YY && BY ? new Set(YY.getEnabledCandidates(QY)) : null;
      lY === Bb.n.SETTINGS && (0, pb.h)((0, pb.w)(yb.c.stack())) ? yb.c.openPage(lY) : (0, Vb.O)(bY, lY, HY), YY && VY && BY && nb(YY, QY, VY, BY.closest("[data-pad-tabs]"))
    };
    var Nb = bY(11844),
      Ib = bY(11846);
    const sb = YY => {
        let QY = null;
        for (const bY of YY.querySelectorAll("[data-pad-tabs]"))(0, JY.j)(bY) && (!QY || Number(bY.dataset.padTabs) < Number(QY.dataset.padTabs)) && (QY = bY);
        return QY
      },
      nb = (YY, QY, bY, lY) => {
        YY.focusWhenFound((() => {
          const HY = YY.pickInitial(QY);
          if (HY && !bY.has(HY) && (null === lY || void 0 === lY || !lY.contains(HY))) return HY;
          const vY = ((YY, QY) => {
              const bY = QY => YY.getEnabledCandidates(QY).filter((YY => !YY.closest("[data-pad-tabs]")));
              for (const lY of (0, JY.d)(QY)) {
                const YY = bY(lY);
                if (YY.length > 0) return YY
              }
              return bY(QY)
            })(YY, QY).filter((YY => !bY.has(YY))),
            qY = zb(vY.map((YY => YY.getBoundingClientRect())));
          return qY >= 0 ? vY[qY] : null
        }), 3e3)
      },
      Mb = (YY, QY, bY, lY) => {
        var HY;
        const vY = ((YY, QY) => {
          if (0 === YY.length) return null;
          const bY = YY.findIndex((YY => "true" === YY.dataset.padSelected));
          return bY < 0 ? QY > 0 ? YY[0] : YY[YY.length - 1] : YY[(bY + QY + YY.length) % YY.length]
        })([...bY.querySelectorAll("[data-pad-tab]")].filter((YY => (0, JY.j)(YY) && !(0, JY.p)(YY))), lY);
        if (!vY) return;
        const qY = null !== (HY = null === YY || void 0 === YY ? void 0 : YY.getFocused()) && void 0 !== HY ? HY : null,
          BY = !(null === qY || void 0 === qY || !qY.isConnected) && bY.contains(qY),
          VY = YY && !BY ? new Set(YY.getEnabledCandidates(QY)) : null;
        (0, nY.e)(vY), YY && (VY ? nb(YY, QY, VY, bY) : YY.setFocus(vY, {
          byUser: !0
        }))
      },
      ab = YY => {
        var QY;
        const bY = iY(null !== (QY = cY(YY, "x")) && void 0 !== QY ? QY : YY),
          lY = (0, JY.c)(YY).filter((YY => !(0, JY.p)(YY))),
          HY = lY.filter((YY => uY(YY.getBoundingClientRect(), bY)));
        return (HY.length > 0 ? HY : lY).sort(((YY, QY) => gb(YY.getBoundingClientRect(), QY.getBoundingClientRect())))
      },
      Xb = (YY, QY, bY) => {
        const lY = [...QY.querySelectorAll("[data-pad-row]")].filter(JY.j),
          HY = YY.getFocused(),
          vY = HY ? lY.findIndex((YY => YY.contains(HY))) : -1;
        let qY = 0,
          BY = bY > 0 ? 0 : lY.length - 1;
        if (vY >= 0 && HY) qY = Math.max(0, ab(lY[vY]).indexOf(HY)), BY = vY + bY;
        else if (HY) {
          const YY = HY.getBoundingClientRect(),
            QY = lY.map((QY => {
              const lY = QY.getBoundingClientRect();
              return bY > 0 ? lY.top >= YY.top : lY.bottom <= YY.bottom
            }));
          BY = bY > 0 ? QY.indexOf(!0) : QY.lastIndexOf(!0)
        }
        for (let VY = BY; VY >= 0 && VY < lY.length; VY += bY) {
          const QY = ab(lY[VY]);
          if (QY.length > 0) return void YY.setFocus(QY[Math.min(qY, QY.length - 1)], {
            byUser: !0
          })
        }
      },
      Tb = (YY, QY, bY) => {
        var lY, HY;
        const vY = null !== (lY = null === YY || void 0 === YY ? void 0 : YY.getFocused()) && void 0 !== lY ? lY : null,
          qY = null !== vY && void 0 !== vY && vY.closest("[data-pad-row]") ? "x" : "y",
          BY = null !== (HY = vY ? cY(vY, qY, QY) : null) && void 0 !== HY ? HY : wY(QY, qY);
        if (!BY) return;
        const VY = vY ? (0, nY.G)(vY) : null;
        if (zY(BY, qY, bY * ("y" === qY ? BY.clientHeight : BY.clientWidth) * .85), !YY || !VY) return;
        const yY = iY(BY),
          pY = YY.getEnabledCandidates(QY).filter((YY => BY.contains(YY) && uY(YY.getBoundingClientRect(), yY))),
          ZY = db(VY, pY.map((YY => YY.getBoundingClientRect())));
        ZY >= 0 && YY.setFocus(pY[ZY], {
          scroll: !1,
          byUser: !0
        })
      };
    let Rb = null;
    const Sb = (YY, QY) => {
        var bY, lY;
        const HY = QY.querySelector("[data-pad-friends-column]"),
          vY = YY.getFocused();
        if (!HY || !vY || !HY.contains(vY)) return !1;
        const qY = YY.getEnabledCandidates(QY).filter((YY => !HY.contains(YY))),
          BY = db((0, nY.G)(vY), qY.map((YY => YY.getBoundingClientRect()))),
          VY = null === (bY = Rb) || void 0 === bY ? void 0 : bY.deref();
        return YY.setFocus(null !== VY && void 0 !== VY && VY.isConnected ? VY : null !== (lY = qY[BY]) && void 0 !== lY ? lY : null, {
          byUser: !0
        }), !0
      },
      Jb = YY => {
        const QY = (0, pY.h)(YY);
        return (0, oY.G)(QY) || Fb.t.some((YY => (0, pY.h)(YY) === QY)) ? null : QY
      },
      kb = (YY, QY) => {
        const bY = Jb(QY);
        return null !== bY && YY.wasPressed(bY)
      },
      Yl = () => ((0, qb.b)(), (0, Ib.b)("padMenuShortcut")),
      Ql = () => "inGame" === VY.d.get("gameState") && (0, Cb.c)({
        lobbyLeaderboardInfo: fb.c.get("lobbyLeaderboardInfo"),
        lobbyManage: fb.c.get("lobbyManage")
      }),
      bl = YY => null !== YY.closest(".Dropdown-root") || null !== YY.querySelector(".Dropdown-root.is-open"),
      ll = YY => null !== (0, Nb.d)() && "popup" !== YY.layer.kind && !sb(YY.root) && !bl(YY.root),
      Hl = (0, FY.c)(oY.$),
      vl = (0, FY.c)(oY.$),
      ql = (YY, QY, bY) => {
        if (((YY, QY) => {
            const bY = (0, pY.h)("chat");
            return Wb(QY) && YY.isHeld(bY) ? "hold" === tb.update(YY.wasPressed(bY), YY.isHeld(bY), performance.now(), xY.e[(0, fY.j)().tapHoldTime].wheelMs) && (ZY.e.consumeButton(bY), yY.n.Rp(Ob.m), !0) : (tb.release(), !1)
          })(QY, bY.layer.kind)) return !0;
        const lY = bY.root;
        for (const [qY, BY] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (QY.wasPressed((0, pY.h)(qY))) {
            const QY = bl(lY) ? null : sb(lY);
            if (QY) Mb(YY, lY, QY, BY);
            else if (ll(bY)) {
              var HY;
              const QY = YY ? new Set(YY.getEnabledCandidates(lY)) : null;
              null !== (HY = (0, Nb.d)()) && void 0 !== HY && HY(BY) && YY && QY && nb(YY, lY, QY, null)
            } else YY && Xb(YY, lY, BY);
            return !0
          } for (const [qY, BY, VY] of [
            ["menuPageUp", -1, Hl],
            ["menuPageDown", 1, vl]
          ]) {
          const bY = (0, pY.h)(qY);
          if (QY.wasPressed(bY) && VY.reset(), VY.update(QY.isHeld(bY), performance.now())) return Tb(YY, lY, BY), !0
        }
        const vY = "popup" === bY.layer.kind;
        if (kb(QY, "pause")) return vY || (0, Vb.x)() && "menu" !== bY.layer.kind || (Zb.b ? (0, Eb.i)(Yl()) : ((YY, QY, bY) => {
          Ub(YY, QY, bY, (0, Vb.x)() ? Bb.n.SETTINGS : (0, Eb.e)(), !0)
        })(YY, lY, Yl())), !0;
        if (kb(QY, "leaderboard")) {
          if ("home" === bY.layer.kind)(YY => {
            const QY = [...YY.querySelectorAll("[data-pad-notifications]")].find(JY.j);
            QY && (0, nY.e)(QY)
          })(lY);
          else if (vY || Zb.b) {
            if (!vY) {
              const QY = Ql(),
                bY = QY ? (0, ob.z)() : null,
                HY = YY && QY && null === bY && (0, pb.l)(yb.c.stack()) ? new Set(YY.getEnabledCandidates(lY)) : null;
              (0, Vb.Q)(Yl(), QY, bY), YY && HY && nb(YY, lY, HY, null)
            }
          } else((YY, QY, bY) => {
            Ub(YY, QY, bY, Bb.n.LOBBY_LEADERBOARD, "inGame" === VY.d.get("gameState"))
          })(YY, lY, Yl());
          return !0
        }
        return !1
      },
      Bl = (YY, QY, bY) => {
        if (ql(YY, QY, bY)) return !0;
        const lY = "home" === bY.layer.kind;
        if (QY.wasPressed((0, pY.h)("menuSecondary"))) {
          const QY = YY.getFocused(),
            HY = QY ? eb(QY) : null;
          if (HY) return (0, nY.e)(HY), !0;
          if (lY) {
            const QY = bY.root.querySelector("[data-pad-search] input");
            return QY && (0, JY.l)(QY, bY.root) ? (YY.setFocus(QY, {
              byUser: !0
            }), (0, nY.e)(QY)) : VY.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!lY || !kb(QY, "inventory")) && (((YY, QY) => {
          var bY, lY;
          const HY = QY.querySelector("[data-pad-friends-column]");
          if (!HY || !(0, JY.j)(HY)) return void(0, Vb.O)((0, Ib.b)("padMenuShortcut"), Bb.n.SOCIAL);
          if (Sb(YY, QY)) return;
          const vY = null !== (bY = null === (lY = HY.querySelector("[data-pad-friends-start]")) || void 0 === lY ? void 0 : lY.getBoundingClientRect().top) && void 0 !== bY ? bY : -1 / 0,
            qY = YY.getEnabledCandidates(HY),
            BY = qY.filter((YY => YY.getBoundingClientRect().top >= vY)),
            VY = BY.length > 0 ? BY : qY,
            yY = zb(VY.map((YY => YY.getBoundingClientRect())));
          YY.setFocus(yY >= 0 ? VY[yY] : null, {
            byUser: !0
          })
        })(YY, bY.root), !0)
      },
      Vl = YY => {
        var QY, bY, lY;
        const HY = (0, nY.J)(YY);
        if (null !== HY) return HY;
        const vY = (null !== (QY = null !== (bY = null !== (lY = YY.getAttribute("aria-label")) && void 0 !== lY ? lY : YY.getAttribute("title")) && void 0 !== bY ? bY : YY.textContent) && void 0 !== QY ? QY : "").replace(/\s+/g, " ").trim();
        return vY ? `${YY.tagName}:${vY.slice(0,100)}` : null
      };
    class yl {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(YY) {
        const QY = this.history.indexOf(YY);
        if (QY >= 0) {
          for (const YY of this.history.splice(QY + 1)) this.remembered.delete(YY);
          return !0
        }
        return this.remembered.delete(YY), this.history.push(YY), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(YY) {
        this.remembered.delete(YY);
        const QY = this.history.indexOf(YY);
        QY >= 0 && this.history.splice(QY, 1)
      }
      remember(YY, QY, bY, lY) {
        const HY = Vl(QY),
          vY = (0, nY.J)(QY),
          qY = null !== vY && ((YY, QY) => {
            let bY = 0;
            for (const lY of YY.querySelectorAll("[data-pad-key], [href]"))
              if ((lY.getAttribute("data-pad-key") === QY || lY.getAttribute("href") === QY) && (bY++, bY > 1)) return !0;
            return !1
          })(bY, vY) ? Math.max(0, this.twins(lY(), vY).indexOf(QY)) : 0;
        this.remembered.set(YY, {
          element: new WeakRef(QY),
          identity: HY,
          ordinal: qY
        })
      }
      has(YY) {
        return this.remembered.has(YY)
      }
      recall(YY, QY) {
        var bY, lY;
        const HY = this.remembered.get(YY);
        if (!HY) return null;
        const vY = HY.element.deref();
        if (vY && QY.includes(vY)) return vY;
        if (null === HY.identity) return null;
        const qY = this.twins(QY, HY.identity);
        return null !== (bY = null !== (lY = qY[HY.ordinal]) && void 0 !== lY ? lY : qY[0]) && void 0 !== bY ? bY : null
      }
      twins(YY, QY) {
        return YY.filter((YY => Vl(YY) === QY))
      }
    }
    var pl = bY(11848);
    const Zl = () => {
        var YY, QY;
        return null !== (YY = null === (QY = (0, pl.g)()) || void 0 === QY ? void 0 : QY.root) && void 0 !== YY ? YY : null
      },
      fl = YY => YY ? {
        ...YY,
        root: Zl()
      } : null;
    let Cl = null,
      ol = null,
      Fl = (0, fY.j)().menuNavigation,
      xl = null;
    const Kl = new AY;
    let el = null;
    yY.n.subscribe(fY.g, (() => {
      const YY = (0, fY.j)().menuNavigation;
      YY !== Fl && (Fl = YY, Cl = null, ol = null)
    }));
    const Dl = () => {
        var YY;
        return null !== (YY = Cl) && void 0 !== YY ? YY : (0, fY.j)().menuNavigation
      },
      Gl = YY => {
        if (Pl()) {
          if (xl = fl(YY), "hybrid" === Dl()) return Kl.lock(), void(ol = ol ? null : Zl());
          Cl = "focus" === Dl() ? "cursor" : "focus"
        }
      },
      Al = () => {
        const YY = xl;
        return xl = null, YY
      };
    let Ll = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const ml = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const bY = Ll.root === YY,
          lY = bY ? Ll.firstSeenMs : QY,
          HY = Ll.has || QY - lY > 1e3;
        return (!bY || !HY || QY - Ll.atMs > 250) && (Ll = {
          root: YY,
          firstSeenMs: lY,
          atMs: QY,
          has: (0, JY.g)(YY)
        }), Ll.has
      },
      Pl = () => {
        const YY = Zl();
        return null !== YY && ml(YY)
      },
      rl = () => {
        const YY = (0, pl.g)();
        return ol && (null === YY || void 0 === YY ? void 0 : YY.root) !== ol && (ol = null), (YY => {
          let {
            mode: QY,
            hasLayer: bY,
            hasCandidates: lY,
            hybridCursorEngaged: HY
          } = YY;
          return bY ? "cursor" !== QY && lY() ? "hybrid" === QY && HY ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Dl(),
          hasLayer: null !== YY,
          hasCandidates: () => null !== YY && ml(YY.root),
          hybridCursorEngaged: null !== ol
        })
      },
      jl = () => "hybrid" === Dl() && Pl(),
      cl = "pad-focused";
    var hl = bY(6693),
      wl = bY(9484);
    const dl = "[data-pad-destructive]",
      gl = `${dl}, [data-pad-back]`,
      zl = YY => ({
        rect: YY.getBoundingClientRect(),
        destructive: YY.matches(dl),
        closes: null !== YY.closest("[data-pad-close-button]"),
        unavailable: YY.matches("[data-pad-unavailable]")
      }),
      il = YY => {
        let {
          destructive: QY,
          closes: bY,
          unavailable: lY
        } = YY;
        return QY ? bY ? 2 : 3 : lY ? 1 : 0
      },
      ul = YY => {
        let QY = -1;
        for (let bY = 0; bY < YY.length; bY++) {
          if (QY < 0) {
            QY = bY;
            continue
          }
          const lY = YY[bY],
            HY = YY[QY];
          il(lY) === il(HY) ? gb(lY.rect, HY.rect) < 0 && (QY = bY) : il(lY) < il(HY) && (QY = bY)
        }
        return QY
      },
      Ol = "[data-pad-tabs]",
      Wl = "[data-pad-tab]",
      tl = (YY, QY) => {
        const bY = YY.querySelector(`${Wl}[data-pad-selected='true']`);
        return bY && QY.includes(bY) ? bY : null
      },
      El = (YY, QY) => {
        let bY = QY;
        for (let lY = QY.parentElement; lY && !lY.contains(YY); lY = lY.parentElement) bY = lY;
        return bY
      };
    class Ul {
      constructor() {
        this.contentReturn = null
      }
      redirect(YY, QY, bY, lY) {
        var HY, vY;
        const qY = YY.closest(Ol),
          BY = QY.closest(Ol);
        var VY;
        if (BY && BY !== qY) return qY || (this.contentReturn = new WeakRef(YY)), null !== (VY = tl(BY, bY)) && void 0 !== VY ? VY : QY;
        if (!qY || BY) return QY;
        const yY = El(YY, QY),
          pY = null === (HY = this.contentReturn) || void 0 === HY ? void 0 : HY.deref();
        return pY && yY.contains(pY) && bY.includes(pY) ? pY : null !== (vY = this.pickRegionStart(yY, cY(QY, "y", lY), bY)) && void 0 !== vY ? vY : QY
      }
      findTabContent(YY, QY, bY) {
        const lY = YY.closest(Ol);
        if (!lY || !YY.matches(Wl) || lY.contains(QY)) return null;
        const HY = QY.closest(Ol);
        if (HY && Number(HY.dataset.padTabs) <= Number(lY.dataset.padTabs)) return null;
        const vY = El(YY, QY);
        return bY.some((YY => vY.contains(YY) && !YY.closest(gl))) || !QY.closest(gl) ? vY : null
      }
      pickContentStart(YY, QY, bY) {
        return this.contentReturn = null, this.pickRegionStart(YY, cY(YY, "y", bY), QY)
      }
      pickReplacedContentStart(YY, QY, bY, lY) {
        if (!QY.contains(YY)) return null;
        const HY = El(QY, YY),
          vY = bY.filter((YY => QY.contains(YY) && !HY.contains(YY) && !YY.closest(gl)));
        return 0 === vY.length ? null : (this.contentReturn = null, this.pickRegionStart(QY, cY(vY[0], "y", lY), vY))
      }
      backToStrip(YY, QY, bY) {
        if (YY.closest(Ol)) return null;
        const lY = sb(bY);
        for (const HY of bY.querySelectorAll(Ol)) {
          if (Number(HY.dataset.padTabs) <= 1 || HY === lY) continue;
          const vY = tl(HY, QY),
            qY = vY ? El(YY, HY).parentElement : null;
          if (vY && qY && qY !== bY && bY.contains(qY)) return this.contentReturn = new WeakRef(YY), vY
        }
        return null
      }
      pickRegionStart(YY, QY, bY) {
        const lY = iY(QY),
          HY = YY => {
            const QY = bY.filter((QY => YY.contains(QY) && !QY.closest(Ol) && uY(QY.getBoundingClientRect(), lY))),
              HY = ul(QY.map(zl));
            return HY >= 0 ? QY[HY] : null
          };
        for (const vY of (0, JY.d)(YY)) {
          const YY = HY(vY);
          if (YY) return YY
        }
        for (const vY of YY.querySelectorAll(Ol)) {
          const YY = tl(vY, bY);
          if (YY) return YY
        }
        return HY(YY)
      }
    }
    const Nl = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Il = ".Dropdown-root.is-open > .Dropdown-menu",
      sl = "[data-pad-no-step-in]",
      nl = "[data-pad-tabs]",
      Ml = "[data-pad-press-area]",
      al = YY => {
        let QY = YY;
        for (let bY = 0; QY && bY <= 4; bY++, QY = QY.parentElement) {
          const bY = QY.querySelector(".CircleInfo");
          if (bY) return QY === YY || QY.querySelectorAll(JY.b).length <= 1 ? bY : null;
          if (QY !== YY && QY.querySelectorAll(JY.b).length > 1) return null
        }
        return null
      },
      Xl = (YY, QY, bY) => {
        (0, nY.t)(YY, QY, bY);
        const lY = null !== YY && void 0 !== YY && YY.isConnected ? al(YY) : null,
          HY = al(QY);
        lY !== HY && (0, nY.t)(lY, HY, HY ? (0, nY.G)(HY) : bY, {
          leaveBelow: YY,
          enterBelow: QY
        })
      },
      Tl = YY => YY.getBoundingClientRect(),
      Rl = (YY, QY, bY) => {
        const lY = new Set(bY);
        for (let HY = YY; HY; HY = HY === QY ? null : HY.parentElement)
          if (lY.has(HY)) return HY;
        return null
      },
      Sl = (YY, QY) => !YY.root || YY.root === QY || QY.matches(Il) && YY.root.contains(QY);
    const Jl = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new yl, this.tabStripNav = new Ul, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, FY.c)(oY.x), this.dpadRepeats = new Map(oY.E.map((YY => [YY, (0, FY.c)(oY.F)]))), this.stickRepeat = new oY.d((0, FY.c)(oY.gb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const YY = ZY.e.register({
            name: "focus",
            isActive: () => (0, CY.l)() && "focus" === rl(),
            onFrame: YY => {
              this.onFrame(YY)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: YY => (0, ZY.g)(YY) || YY === (0, pY.h)("menuConfirm") && (0, nY.Q)((0, CY.d)())
          }),
          QY = (0, pl.i)((YY => {
            const QY = (0, pl.m)(YY);
            null === YY.memoryKey && this.memory.forget(QY), QY === this.layerKey && (this.layerKey = null)
          }));
        let bY = -1 / 0;
        const lY = qY.d.onFrame((YY => {
            (0, CY.l)() || YY.timestampMs - bY < 100 || (bY = YY.timestampMs, (0, pl.g)())
          })),
          HY = YY => {
            YY.isTrusted && YY.target instanceof Element && qY.d.getActivePad() && this.noteChosenStop(YY.target)
          };
        return document.addEventListener("click", HY, !0), () => {
          YY(), QY(), lY(), document.removeEventListener("click", HY, !0), this.deactivate()
        }
      }
      noteChosenStop(YY) {
        var QY, bY;
        const lY = (0, pl.g)();
        if (!lY || !lY.root.contains(YY)) return;
        const HY = null !== (QY = null === (bY = YY.closest(".Dropdown-root")) || void 0 === bY ? void 0 : bY.querySelector(".Dropdown-control")) && void 0 !== QY ? QY : YY,
          vY = Rl(HY, lY.root, this.getEnabledCandidates(lY.root));
        if (!vY) return;
        const qY = (0, pl.m)(lY.layer);
        qY === this.layerKey && lY.root === this.layerRoot || this.beginLayer(lY, qY), this.wasActive ? this.setFocus(vY, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = vY, this.lastFocusedCentre = (0, nY.G)(vY), this.rememberFocus(vY), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      notify() {
        for (const YY of this.listeners) YY()
      }
      deactivate() {
        var YY;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const YY of this.dpadRepeats.values()) YY.reset();
          this.stickRepeat.reset(), null !== (YY = this.focused) && void 0 !== YY && YY.isConnected && Xl(this.focused, null, (0, nY.G)(this.focused)), this.notify()
        }
      }
      setFocus(YY) {
        var QY;
        let {
          scroll: bY = !0,
          byUser: lY = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (lY && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), YY === this.focused) return;
        const HY = null !== (QY = this.focused) && void 0 !== QY && QY.isConnected ? this.focused : null;
        if (this.focused = YY, YY) {
          bY && (YY.classList.add(cl), YY.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), lY && ((YY, QY) => {
            const bY = QY.closest("[data-pad-friends-column]");
            bY && YY && !bY.contains(YY) && (Rb = new WeakRef(YY))
          })(HY, YY);
          const QY = (0, nY.G)(YY);
          this.lastFocusedCentre = QY, this.movedInLayer && this.rememberFocus(YY), Xl(HY, YY, QY), "false" === YY.getAttribute("aria-pressed") && YY.closest("[data-pad-select-on-focus]") && (0, nY.e)(YY)
        } else HY && Xl(HY, null, (0, nY.G)(HY));
        this.notify()
      }
      rememberFocus(YY) {
        const QY = this.layerRoot;
        this.layerKey && QY && this.memory.remember(this.layerKey, YY, QY, (() => this.getEnabledCandidates(QY)))
      }
      noteCursorActivation(YY) {
        const QY = (0, pl.g)();
        if (!QY || !QY.root.contains(YY)) return;
        const bY = this.getEnabledCandidates(QY.root),
          lY = new Set(bY);
        let HY = YY;
        for (; HY && !lY.has(HY);) HY = HY === QY.root ? null : HY.parentElement;
        if (!(HY instanceof HTMLElement)) return;
        const vY = (0, pl.m)(QY.layer);
        this.memory.enter(vY), this.memory.remember(vY, HY, QY.root, (() => bY))
      }
      notePageEnteredByCursor(YY) {
        return this.memory.enter(YY)
      }
      recallStop(YY, QY) {
        return this.findRemembered(YY, QY)
      }
      focusWhenFound(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: YY,
          untilMs: performance.now() + QY,
          holdWhile: bY
        }
      }
      getEnabledCandidates(YY) {
        return (0, JY.c)(YY).filter((YY => !(0, JY.p)(YY)))
      }
      onFrame(YY) {
        var QY;
        const bY = (0, pl.g)();
        if (!bY) return;
        const lY = null !== (QY = this.findOpenDropdown(bY)) && void 0 !== QY ? QY : bY,
          HY = performance.now(),
          vY = (0, pl.m)(lY.layer);
        if (vY !== this.layerKey || lY.root !== this.layerRoot) {
          const QY = this.focused;
          if (null !== this.layerKey && lY.root === this.layerRoot && QY && (0, JY.l)(QY, lY.root)) this.continueLayer(vY, QY), this.wasActive || this.resume(lY.root, HY);
          else {
            const QY = !this.wasActive && !YY.wokeDevice,
              qY = "death" === this.layerKind || QY,
              BY = this.enterLayer(lY, vY);
            "popup" !== lY.layer.kind || lY !== bY || BY ? "menu" === lY.layer.kind && qY && "inGame" === VY.d.get("gameState") && !(0, qb.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = HY + hl.e) : (this.pressGuardExtends = QY, this.pressGuardUntilMs = HY + (QY ? hl.e : qY ? 500 : 250))
          }
        } else this.wasActive || this.resume(lY.root, HY);
        if (this.layerKind = lY.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), YY.wokeDevice && this.focusPointedStop(lY.root), this.validateFocus(lY, HY), HY < this.pressGuardUntilMs && this.pressGuardExtends && (YY.wasPressed((0, pY.h)("menuConfirm")) || YY.wasPressed((0, pY.h)("menuBack"))) && (this.pressGuardUntilMs = HY + hl.e), HY >= this.pressGuardUntilMs && this.handleButtons(YY, lY)) return;
        const qY = "hybrid" === Dl();
        if (qY && (YY => {
            const QY = Zl();
            return QY !== el && (el = QY, Kl.lock()), Kl.update(YY, (0, fY.j)().moveDeadzone)
          })(YY.leftStick)) return BY = this.getHandoff(), xl = fl(BY), ol = Zl(), void ZY.e.handOffHeldInput();
        var BY;
        this.handleDirections(YY, lY, HY, !qY), this.handleScroll(YY, lY)
      }
      findOpenDropdown(YY) {
        const QY = YY.root.querySelector(Il);
        if (!QY || !(0, JY.j)(QY)) return null;
        let bY = this.dropdownLayers.get(QY);
        return bY || (this.dropdownLayerCounter++, bY = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: YY.layer.kind,
          getRoot: () => QY,
          close: () => {
            (0, nY.m)(QY)
          },
          memoryKey: null
        }, this.dropdownLayers.set(QY, bY)), {
          layer: bY,
          root: QY,
          order: YY.order
        }
      }
      focusPointedStop(YY) {
        const QY = (0, CY.d)(),
          bY = QY ? document.elementFromPoint(QY.x, QY.y) : null;
        if (!bY || !YY.contains(bY)) return;
        const lY = Rl(bY, YY, this.getEnabledCandidates(YY));
        lY && this.setFocus(lY, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(YY, QY) {
        const bY = this.beginLayer(YY, QY),
          lY = Al();
        return lY && Sl(lY, YY.root) ? (this.takeOver(YY.root, lY, this.enteredLayerAtMs), bY) : (this.restoreLayerFocus(YY.root, bY), bY)
      }
      beginLayer(YY, QY) {
        return this.layerKey = QY, this.layerRoot = YY.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(QY)
      }
      restoreLayerFocus(YY, QY) {
        const bY = QY && this.layerKey ? this.findRemembered(YY, this.layerKey) : null;
        this.restoredFromMemory = null !== bY, this.setFocus(null !== bY && void 0 !== bY ? bY : this.pickInitial(YY, {
          waitForContent: !0
        }))
      }
      continueLayer(YY, QY) {
        this.layerKey = YY;
        const bY = this.memory.enter(YY);
        this.restoreOnFocusLoss = bY, this.movedInLayer && !bY && this.rememberFocus(QY)
      }
      resume(YY, QY) {
        var bY;
        const lY = Al();
        lY && Sl(lY, YY) ? this.takeOver(YY, lY, QY) : null !== (bY = this.focused) && void 0 !== bY && bY.isConnected && Xl(null, this.focused, (0, nY.G)(this.focused))
      }
      pickPreferred(YY) {
        var QY;
        return null !== (QY = this.layerKey ? this.findRemembered(YY, this.layerKey) : null) && void 0 !== QY ? QY : this.pickInitial(YY, {
          waitForContent: !0
        })
      }
      findRemembered(YY, QY) {
        return this.memory.has(QY) ? this.memory.recall(QY, this.getEnabledCandidates(YY)) : null
      }
      getHandoff() {
        var YY, QY, bY;
        const lY = null !== (YY = this.focused) && void 0 !== YY && YY.isConnected ? this.focused : null,
          HY = null !== (QY = this.layerRoot) && void 0 !== QY && QY.isConnected ? this.layerRoot : null;
        return {
          point: lY ? (0, nY.G)(lY) : null !== (bY = this.lastFocusedCentre) && void 0 !== bY ? bY : this.getLayerStartPoint(HY),
          element: lY,
          direction: null
        }
      }
      getLayerStartPoint(YY) {
        if (!YY) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const QY = this.pickInitial(YY, {
          includeDisabled: !0
        });
        return (0, nY.G)(null !== QY && void 0 !== QY ? QY : YY)
      }
      takeOver(YY, QY, bY) {
        const {
          element: lY,
          direction: HY,
          point: vY
        } = QY, qY = lY instanceof HTMLElement && (0, JY.l)(lY, YY) ? lY : null;
        if (!HY) {
          const QY = this.focused;
          return qY ? this.setFocus(qY, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(YY, vY), void(this.focused && this.focused === QY && this.focused.isConnected && Xl(null, this.focused, (0, nY.G)(this.focused)))
        }
        if (this.dpadRepeats.get(HY).update(!0, bY), qY) return this.setFocus(qY, {
          scroll: !1,
          byUser: !0
        }), void this.move(YY, HY, bY, !0);
        const BY = this.getEnabledCandidates(YY),
          VY = BY.map(Tl),
          yY = rb(new DOMRect(vY.x, vY.y, 0, 0), VY, HY),
          pY = yY >= 0 ? yY : db(vY, VY);
        this.setFocus(pY >= 0 ? BY[pY] : this.pickInitial(YY), {
          byUser: !0
        })
      }
      focusNearest(YY, QY) {
        const bY = this.getEnabledCandidates(YY),
          lY = db(QY, bY.map(Tl));
        this.setFocus(lY >= 0 ? bY[lY] : this.pickInitial(YY), {
          byUser: !0
        })
      }
      pickDefault(YY) {
        let {
          includeDisabled: QY = !1,
          exclude: bY = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const lY = [...YY.querySelectorAll(Nl)].filter((lY => (null === bY || void 0 === bY || !bY.has(lY)) && (QY ? (0, JY.r)(lY, YY) : (0, JY.l)(lY, YY)))),
          HY = ul(lY.map(zl));
        return HY >= 0 ? lY[HY] : null
      }
      pickNewAreaStart(YY, QY) {
        const bY = [...YY.querySelectorAll(Ml)].filter(JY.j);
        for (const lY of [...(0, JY.d)(YY), ...bY]) {
          if (QY.has(lY)) continue;
          const YY = this.getEnabledCandidates(lY),
            bY = ul(YY.map(zl));
          if (bY >= 0) return YY[bY]
        }
        return null
      }
      pickInitial(YY) {
        let {
          includeDisabled: QY = !1,
          waitForContent: bY = !1,
          enteredAtMs: lY = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const HY = this.pickDefault(YY, {
          includeDisabled: QY
        });
        if (HY) return HY;
        const vY = YY => QY ? (0, JY.c)(YY) : this.getEnabledCandidates(YY);
        let qY = [];
        for (const fY of (0, JY.d)(YY))
          if (qY = vY(fY), qY.length > 0) break;
        if (0 === qY.length) {
          if (bY && performance.now() - lY < 1e4 && (0, JY.i)(YY)) return null;
          qY = vY(YY)
        }
        const BY = qY.map(Tl),
          VY = iY(null),
          yY = qY.filter(((YY, QY) => uY(BY[QY], VY))),
          pY = yY.length > 0 ? yY : qY,
          ZY = ul(pY.map(zl));
        return ZY >= 0 ? pY[ZY] : null
      }
      validateFocus(YY, QY) {
        if (this.pendingFocus) {
          var bY, lY;
          const HY = this.pendingFocus.find();
          if (HY && (0, JY.l)(HY, YY.root)) return this.pendingFocus = null, void this.setFocus(HY, {
            byUser: !0
          });
          QY > this.pendingFocus.untilMs && (null === (bY = (lY = this.pendingFocus).holdWhile) || void 0 === bY || !bY.call(lY)) && (this.pendingFocus = null)
        }
        const HY = this.focused,
          vY = !!HY && (0, JY.l)(HY, YY.root);
        if (!(!vY && HY && HY === this.lastActivated && QY - this.lastActivatedAtMs < 5e3 && YY.root.contains(HY) && (0, JY.j)(HY) && (0, JY.p)(HY))) {
          if (!vY && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = QY, void this.restoreLayerFocus(YY.root, !0);
          if ((!vY || !this.movedInLayer && !this.scrolledInLayer) && !(QY - this.lastRefocusCheckMs < (vY ? 200 : 50)))
            if (this.lastRefocusCheckMs = QY, vY) {
              const bY = QY - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(YY.root) : null,
                lY = null !== bY && void 0 !== bY ? bY : this.restoredFromMemory ? null : this.pickDefault(YY.root);
              lY && lY !== HY && this.setFocus(lY)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const QY = this.pendingFocus;
                return this.focusNearest(YY.root, this.lastFocusedCentre), void(this.pendingFocus = QY)
              }
              this.setFocus(this.pickPreferred(YY.root))
            }
        }
      }
      handleButtons(YY, QY) {
        if (YY.wasPressed((0, pY.h)("menuToggleCursor"))) return Gl(this.getHandoff()), !0;
        if (YY.wasPressed((0, pY.h)("menuBack"))) {
          const YY = (0, nY.m)(QY.root);
          return YY ? this.setFocus(YY, {
            byUser: !0
          }) : Sb(this, QY.root) || ((0, nY.i)(QY.root) ? this.returnToOpener(QY.root) : this.backToStrip(QY.root) || (0, pl.e)()), !0
        }
        const bY = (0, pY.h)("menuConfirm");
        var lY, HY;
        YY.wasPressed(bY) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (lY = null === (HY = this.focused) || void 0 === HY ? void 0 : HY.getAttribute("data-pad-repeat")) && void 0 !== lY ? lY : null, this.confirmRepeated = YY.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (YY.wasReleased(bY)) {
          const YY = this.confirmPressedOn;
          if (this.confirmPressedOn = null, YY && !this.confirmRepeated && YY === this.focused && YY.isConnected && !(0, JY.p)(YY)) {
            const bY = YY.matches("[data-pad-tab]") ? YY.closest(nl) : null;
            bY ? this.enterTab(YY, bY, QY.root, performance.now()) : this.activate(YY)
          }
          return !0
        }
        return this.repeatConfirm(YY, bY), Bl(this, YY, QY)
      }
      repeatConfirm(YY, QY) {
        const bY = this.confirmPressedOn;
        bY && null !== this.confirmRepeatKey && YY.isHeld(QY) && (bY === this.focused && bY.isConnected && !(0, JY.p)(bY) && bY.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? bY.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(bY)) : this.confirmRepeatKey = null)
      }
      backToStrip(YY) {
        const QY = this.focused;
        if (!(0, fY.j)().menuBackToCategories) return !1;
        const bY = null !== QY && void 0 !== QY && QY.isConnected ? this.tabStripNav.backToStrip(QY, this.getEnabledCandidates(YY), YY) : null;
        return bY && this.setFocus(bY, {
          byUser: !0
        }), null !== bY
      }
      returnToOpener(YY) {
        const QY = this.lastActivatedKey;
        QY && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var bY;
          return null !== (bY = this.getEnabledCandidates(YY).find((YY => (0, nY.J)(YY) === QY))) && void 0 !== bY ? bY : null
        })))
      }
      activate(YY) {
        var QY;
        if ((0, wl.d)(YY) || (0, nY.N)(YY)) return;
        this.lastActivatedKey = null !== (QY = (0, nY.J)(YY)) && void 0 !== QY ? QY : this.lastActivatedKey, this.lastActivated = YY, this.lastActivatedAtMs = performance.now(), this.rememberFocus(YY);
        const bY = this.layerRoot;
        if (bY) {
          const QY = new Set(bY.querySelectorAll(Nl)),
            lY = new Set(bY.querySelectorAll(`[data-pad-initial-area], ${Ml}`)),
            HY = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var HY;
            return (0, JY.l)(YY, bY) ? null : null !== (HY = this.pickDefault(bY, {
              exclude: QY
            })) && void 0 !== HY ? HY : this.pickNewAreaStart(bY, lY)
          }), 5e3, (() => YY.isConnected && (0, JY.p)(YY) && performance.now() - HY < 6e4))
        }(0, nY.e)(YY), (0, nY.k)(YY)
      }
      handleDirections(YY, QY, bY, lY) {
        const HY = Wb(QY.layer.kind) ? (0, pY.h)("chat") : null;
        for (const BY of oY.E) {
          this.dpadRepeats.get(BY).update(YY.isHeld(BY), bY) && (BY !== HY || YY.wasPressed(BY)) && this.move(QY.root, BY, bY, !0)
        }
        const vY = lY ? (0, oY.l)(YY.leftStick, (0, fY.j)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          qY = this.stickRepeat.update((0, oY.ib)(vY), bY);
        if (qY && this.move(QY.root, qY, bY, !0), this.retryMove && bY >= this.retryMove.atMs) {
          const {
            direction: YY
          } = this.retryMove;
          this.retryMove = null, this.move(QY.root, YY, bY, !1)
        }
      }
      move(YY, QY, bY, lY) {
        var HY;
        let vY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (HY = this.tabOpenWait) || void 0 === HY ? void 0 : HY.wait) && QY === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const qY = this.focused;
        if (!qY || !qY.isConnected) {
          const QY = this.pickInitial(YY);
          return void(QY && this.setFocus(QY, {
            byUser: !0
          }))
        }
        const BY = "Left" === QY || "Right" === QY,
          VY = BY ? (0, wl.d)(qY) : null;
        if (VY) return void VY.adjust("Left" === QY ? -1 : 1);
        const yY = YY => null !== YY.closest("[data-pad-friends-column]"),
          pY = yY(qY),
          ZY = Tl(qY),
          fY = BY || qY.closest(nl) ? null : (YY => {
            const QY = new Map;
            return bY => {
              const lY = bY.closest(nl);
              if (!lY) return !1;
              let HY = QY.get(lY);
              if (void 0 === HY) {
                const bY = Tl(lY);
                HY = Pb(YY, bY) && (bY.right <= YY.left || bY.left >= YY.right), QY.set(lY, HY)
              }
              return HY
            }
          })(ZY),
          CY = null !== qY.closest(sl),
          oY = this.getEnabledCandidates(YY).filter((YY => YY !== qY && (BY || yY(YY) === pY) && !(null !== fY && void 0 !== fY && fY(YY)) && (CY || !YY.closest(sl)))),
          FY = oY.map(Tl),
          xY = cY(qY, "y", YY),
          KY = iY(xY);
        if (!vY && !uY(ZY, KY)) {
          const YY = oY.filter(((YY, QY) => uY(FY[QY], KY)));
          if (YY.length > 0) {
            const QY = {
              x: KY.left + KY.width / 2,
              y: KY.top + KY.height / 2
            };
            return void this.setFocus(YY[db(QY, YY.map(Tl))], {
              byUser: !0
            })
          }
        }
        const eY = BY ? ((YY, QY, bY) => {
            const lY = Tl(YY),
              HY = YY.closest(nl),
              vY = HY ? Tl(HY) : null;
            return QY.map(((QY, qY) => {
              const BY = bY[qY];
              if (BY.bottom > lY.top && BY.top < lY.bottom) return !0;
              const VY = QY.closest(nl);
              if (HY && vY) return VY !== HY && (null !== VY || BY.bottom <= vY.top || BY.top >= vY.bottom);
              if (VY) return !Pb(lY, Tl(VY));
              let yY = YY;
              for (let bY = YY.parentElement; bY && !bY.contains(QY); bY = bY.parentElement) yY = bY;
              const pY = Tl(yY);
              return BY.right > pY.left && BY.left < pY.right
            }))
          })(qY, oY, FY) : void 0,
          DY = BY && !qY.closest(nl) ? (YY => YY.map((YY => !YY.closest(gl))))(oY) : void 0,
          GY = ((YY, QY) => {
            const bY = [];
            for (let HY = YY; HY; HY = HY.parentElement) bY.push(HY);
            const lY = new Map;
            return bY.forEach(((YY, QY) => {
              lY.set(YY, bY.length - 1 - QY)
            })), QY.map((YY => {
              for (let QY = YY; QY; QY = QY.parentElement) {
                const YY = lY.get(QY);
                if (void 0 !== YY) return YY
              }
              return -1
            }))
          })(qY, oY),
          AY = BY ? "x" : "y",
          LY = cY(qY, AY, YY);
        let mY = rb(ZY, FY, QY, GY, eY, DY);
        if (mY >= 0 && LY && !LY.contains(oY[mY])) {
          const YY = oY.flatMap(((YY, QY) => LY.contains(YY) ? [QY] : [])),
            bY = QY => QY && YY.map((YY => QY[YY])),
            lY = rb(ZY, YY.map((YY => FY[YY])), QY, YY.map((YY => GY[YY])), bY(eY), bY(DY));
          mY = lY >= 0 ? YY[lY] : mY
        }
        if (mY >= 0) return void this.moveTo(qY, oY[mY], oY, YY, QY, vY);
        if (!lY) return;
        const PY = "Right" === QY || "Down" === QY ? 1 : -1;
        if (LY && gY(LY, AY, PY)) {
          const YY = "y" === AY ? LY.clientHeight : LY.clientWidth;
          zY(LY, AY, PY * YY * .5), this.retryMove = {
            direction: QY,
            atMs: bY + 80
          }
        }
      }
      moveTo(YY, QY, bY, lY, HY, vY) {
        const qY = this.tabStripNav.findTabContent(YY, QY, bY);
        qY && "true" !== YY.dataset.padSelected ? this.openTab(YY, qY, lY, HY) : vY && !qY || this.setFocus(this.tabStripNav.redirect(YY, QY, bY, lY), {
          byUser: !0
        })
      }
      openTab(YY, QY, bY, lY) {
        const HY = QY.parentElement;
        (0, nY.e)(YY), this.focusWhenFound((() => "true" !== YY.dataset.padSelected ? null : QY.isConnected ? this.tabStripNav.pickContentStart(QY, this.getEnabledCandidates(bY), bY) : HY ? this.tabStripNav.pickReplacedContentStart(YY, HY, this.getEnabledCandidates(bY), bY) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: lY
        }
      }
      enterTab(YY, QY, bY, lY) {
        this.move(bY, (YY => {
          const QY = [...YY.querySelectorAll(Wl)].filter((QY => QY.closest(Ol) === YY));
          if (QY.length >= 2) {
            const YY = QY[0].getBoundingClientRect(),
              bY = QY[1].getBoundingClientRect();
            return Math.abs(bY.top - YY.top) > Math.abs(bY.left - YY.left) ? "Right" : "Down"
          }
          const bY = YY.getBoundingClientRect();
          return bY.height > bY.width ? "Right" : "Down"
        })(QY), lY, !1, !0), this.focused !== YY || this.pendingFocus || this.activate(YY)
      }
      handleScroll(YY, QY) {
        const bY = (0, oY.l)(YY.rightStick, .2);
        if (0 === bY.x && 0 === bY.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const lY = YY.dtMs / 1e3;
        for (const vY of ["x", "y"]) {
          var HY;
          const YY = bY[vY];
          if (0 === YY) continue;
          const qY = null !== (HY = cY(this.focused, vY, QY.root)) && void 0 !== HY ? HY : wY(QY.root, vY);
          if (!qY) continue;
          const BY = Math.sign(YY) * YY * YY * 1500 * lY + this.scrollRemainder[vY],
            VY = Math.trunc(BY);
          this.scrollRemainder[vY] = BY - VY, 0 !== VY && (zY(qY, vY, VY), this.scrolledInLayer = !0)
        }
      }
    };
    var kl = bY(11326);
    var YH = bY(11855),
      QH = bY(11861);
    const bH = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      lH = {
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
          ...bH,
          minIntervalMs: 1e3
        },
        preview: {
          ...bH,
          minIntervalMs: 0
        }
      };
    const HH = new class {
        constructor(YY) {
          this.deps = YY, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = YY => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", YY))
          }
        }
        play(YY, QY) {
          const bY = lH[YY];
          if (!this.deps.isVibrationOn() || bY.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const lY = this.lastPlayedMs[YY];
          if (void 0 !== lY && QY - lY < bY.minIntervalMs) return !1;
          const HY = this.deps.getActuator();
          if (!HY) return !1;
          this.lastPlayedMs[YY] = QY;
          const {
            duration: vY,
            strongMagnitude: qY,
            weakMagnitude: BY
          } = bY;
          try {
            HY.playEffect("dual-rumble", {
              duration: vY,
              strongMagnitude: qY,
              weakMagnitude: BY
            }).catch(this.logFailure)
          } catch (VY) {
            this.logFailure(VY)
          }
          return !0
        }
      }({
        getActuator: () => (YY => {
          const QY = null === YY || void 0 === YY ? void 0 : YY.vibrationActuator;
          return "function" === typeof(null === QY || void 0 === QY ? void 0 : QY.playEffect) ? QY : null
        })(qY.d.getActiveGamepad()),
        isVibrationOn: () => (0, fY.j)().vibration,
        isPadInUse: CY.l
      }),
      vH = YY => {
        HH.play(YY, performance.now())
      };
    var qH = bY(11331),
      BH = bY(5628),
      VH = bY(781),
      yH = bY(29),
      pH = bY(1263);
    class ZH {
      constructor(YY) {
        this.deps = YY
      }
      check() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const QY = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!QY) return "skipped";
        const bY = YY ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === bY || this.deps.readReportedVisitId() === bY ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(bY), this.deps.HZ(QY, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const fH = "controllerUsageReportedVisit";
    var CH = bY(1776),
      oH = bY(2297),
      FH = bY(1897),
      xH = bY(1561);
    const KH = YY => ({
        translationKey: `controller:${YY}`
      }),
      eH = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: KH("padButtonView"),
        Menu: KH("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: KH("padButtonDpadUp"),
        Down: KH("padButtonDpadDown"),
        Left: KH("padButtonDpadLeft"),
        Right: KH("padButtonDpadRight"),
        Home: KH("padButtonHome"),
        LeftStick: KH("padButtonLeftStick"),
        RightStick: KH("padButtonRightStick")
      },
      DH = {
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
          View: KH("padButtonCreate"),
          Menu: KH("padButtonOptions")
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
      GH = (YY, QY) => {
        var bY;
        const lY = null !== (bY = DH[YY][QY]) && void 0 !== bY ? bY : eH[QY];
        return "string" === typeof lY ? lY : (0, HY.w)(xH.g.get().getCurrentLanguageCode(), lY.translationKey)
      },
      AH = YY => {
        let {
          glyph: QY,
          family: bY,
          className: lY
        } = YY;
        const HY = (0, CY.x)(),
          vY = null !== bY && void 0 !== bY ? bY : HY,
          qY = (0, qH.e)(vY, QY);
        return (0, EY.jsx)("span", {
          className: tY()("ControllerGlyph", lY),
          role: "img",
          "aria-label": GH(vY, QY),
          style: {
            "--pad-glyph-mask": `url(${qY})`,
            "--pad-glyph-aspect": (0, qH.b)(vY, QY)
          }
        })
      };
    var LH = bY(2503);
    const mH = YY => {
      let {
        action: QY
      } = YY;
      const {
        t: bY
      } = (0, HY.B)();
      switch (QY.kind) {
        case "reload":
          return (0, EY.jsx)("span", {
            children: bY("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, EY.jsx)(LH.b, {
            text: QY.description ? [{
              icon: QY.icon
            }, ` ${QY.description}`] : [{
              icon: QY.icon
            }]
          });
        case "touchButton":
          return (0, EY.jsx)(LH.b, {
            text: QY.label
          })
      }
    };
    var PH = bY(11866);
    const rH = YY => {
      let {
        hold: QY
      } = YY;
      return (0, EY.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${QY.holdMs}ms`
        },
        children: (0, EY.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, QY.id)
    };
    var jH = bY(11886),
      cH = bY(11888),
      hH = bY(11890),
      wH = bY(11884);
    const dH = () => {
        const {
          gameState: YY
        } = (0, VY.o)(["gameState"]), QY = (0, CY.v)(), [lY, HY] = (0, OY.useState)(!1), [vY, qY] = (0, OY.useState)(!1);
        return (0, OY.useEffect)((() => {
          "inGame" === YY && HY(!0)
        }), [YY]), (0, OY.useEffect)((() => {
          if (!lY) return;
          let YY = null,
            QY = !1;
          return Promise.all([bY.e(97), bY.e(119), bY.e(329), bY.e(330), bY.e(118), bY.e(300), bY.e(156)]).then((() => bY(43142))).then((YY => YY.startWasmPadGameplay)).then((bY => {
            QY || (YY = bY())
          })).catch((YY => {
            console.error("Pad gameplay failed to load", YY), QY || qY(!0)
          })), () => {
            var bY;
            QY = !0, null === (bY = YY) || void 0 === bY || bY()
          }
        }), [lY]), (0, OY.useEffect)((() => {
          vY && QY && (qY(!1), CH.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((YY => {
            !0 === YY && (0, oH.reloadBloxd)()
          })))
        }), [vY, QY]), (0, EY.jsxs)(EY.Fragment, {
          children: [(0, EY.jsx)(gH, {}), (0, EY.jsx)(zH, {}), (0, EY.jsx)(iH, {})]
        })
      },
      gH = () => {
        const {
          t: YY
        } = (0, HY.B)(), QY = (0, CY.v)(), {
          gameState: bY,
          isUiHidden: lY
        } = (0, VY.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: vY
        } = (0, fY.r)(), qY = (0, PH.k)(), BY = (0, PH.n)(), [yY, ZY] = (0, OY.useState)(hH.d);
        return (0, FH.e)(wH.q, ZY), !QY || vY || lY || "inGame" !== bY || !qY && !yY ? null : (0, EY.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [qY && (0, EY.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, EY.jsx)(AH, {
              glyph: (0, pY.h)("actionButton")
            }), (0, EY.jsx)(mH, {
              action: qY
            }), BY && (0, EY.jsx)("span", {
              className: "PadActionHintMore",
              children: YY("controller:gameplayActionWheelHint")
            })]
          }), yY && (0, EY.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, EY.jsx)(AH, {
              glyph: (0, pY.h)("pickBlock")
            }), (0, EY.jsx)("span", {
              children: YY("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      zH = () => {
        const {
          t: YY
        } = (0, HY.B)(), QY = (0, CY.v)(), {
          gameState: bY,
          isUiHidden: lY
        } = (0, VY.o)(["gameState", "isUiHidden"]), [vY, qY] = (0, OY.useState)(jH.c);
        return (0, FH.e)(wH.m, qY), QY && !lY && "inGame" === bY && vY ? (0, EY.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, EY.jsx)("span", {
            children: YY("controller:gameplayDropStack")
          }), (0, EY.jsx)(rH, {
            hold: vY
          })]
        }) : null
      },
      iH = () => {
        const {
          t: YY
        } = (0, HY.B)(), QY = (0, CY.v)(), {
          gameState: bY,
          isUiHidden: lY
        } = (0, VY.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: vY
        } = (0, fY.r)(), [qY, BY] = (0, OY.useState)(cH.e);
        return (0, FH.e)(wH.j, BY), QY && !lY && "inGame" === bY && qY ? (0, EY.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!vY && (0, EY.jsx)(AH, {
            glyph: (0, pY.h)("attack")
          }), (0, EY.jsx)("span", {
            children: YY("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var uH = bY(11894),
      OH = bY(4158),
      WH = bY(11303);
    const tH = YY => YY && !(0, uH.e)(fb.c.get("shopInfo")),
      EH = () => {
        const YY = "inGame" === (0, VY.o)(["gameState"]).gameState;
        return (0, OH.h)("shopInfo", (() => {
          (0, WH.i)(tH(YY))
        })), (0, OY.useEffect)((() => {
          (0, WH.i)(tH(YY))
        }), [YY]), null
      },
      UH = () => {
        const {
          t: YY
        } = (0, HY.B)(), {
          hideButtonHints: QY
        } = (0, fY.r)();
        (0, CY.x)();
        const bY = (0, tQ.o)();
        return (0, OY.useEffect)((() => (() => {
          const YY = ZY.e.register({
              name: "inventory",
              isActive: Hb.isActive,
              onFrame: Hb.onFrame,
              onDeactivate: Hb.onDeactivate,
              wakePressActs: Hb.wakePressActs
            }),
            QY = YY => {
              Hb.noteRealPointer(YY), Hb.shouldBlockRealPointer(YY) && YY.stopPropagation()
            };
          for (const qY of vb) window.addEventListener(qY, QY, !0);
          const bY = (0, SY.i)((() => {
              "inventory" !== ZY.e.getActiveConsumerName() && Hb.forgetSurface()
            })),
            lY = YY => {
              const QY = YY.target;
              (0, CY.l)() && (0, XY.i)(QY) && QY.closest(AQ) && (0, SY.f)() && (0, SY.p)(QY)
            };
          document.addEventListener("focusout", lY, !0);
          const {
            invalidate: HY,
            onScroll: vY
          } = Hb.targets;
          return document.addEventListener("scroll", vY, !0), window.addEventListener("resize", HY), () => {
            YY(), bY();
            for (const YY of vb) window.removeEventListener(YY, QY, !0);
            document.removeEventListener("scroll", vY, !0), document.removeEventListener("focusout", lY, !0), window.removeEventListener("resize", HY), Hb.targets.disconnect()
          }
        })()), []), (0, EY.jsxs)(EY.Fragment, {
          children: [(0, EY.jsx)(sY, {
            placer: Hb.ring,
            className: "InventorySlotCursorRing"
          }), bY.showing && !QY && (0, EY.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: RY(bY).map((QY => {
              let {
                actions: lY,
                labelKey: HY
              } = QY;
              return (0, EY.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [lY.map((YY => (0, EY.jsx)(AH, {
                  glyph: (0, pY.h)(YY)
                }, YY))), (0, EY.jsx)("span", {
                  children: YY(`controller:${HY}`)
                }), "inventoryDrop" === HY && bY.dropStackHold && (0, EY.jsx)(rH, {
                  hold: bY.dropStackHold
                })]
              }, HY)
            }))
          })]
        })
      },
      NH = [{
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
      IH = YY => Array.from(YY).map((YY => ({
        type: "char",
        char: YY,
        width: 1
      }))),
      sH = function(YY) {
        return {
          type: "command",
          command: YY,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      nH = [sH("page", 2), sH("otherPage"), sH("caretLeft"), sH("space", 3), sH("caretRight"), sH("close", 1.5), sH("submit", 1.5)],
      MH = [sH("page", 2), sH("otherPage"), sH("caretLeft"), sH("space", 2), sH("caretRight"), sH("newline"), sH("close", 1.5), sH("submit", 1.5)],
      aH = [
        [...IH("1234567890"), sH("backspace")], IH("qwertyuiop/"), IH("asdfghjkl'?"), [sH("shift", 2), ...IH("zxcvbnm,.")]
      ],
      XH = [
        [...IH("1234567890"), sH("backspace")], IH("!@#$%^&*()/"), IH('-_=+[]{};:"'), IH("~`|\\<>'\u20ac\xa3,.")
      ],
      TH = {
        letters: aH,
        accents: [
          [...IH("1234567890"), sH("backspace")], IH("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), IH("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [sH("shift", 2), ...IH("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: XH
      },
      RH = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      SH = (YY, QY) => "letters" === YY ? QY ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === YY ? "symbols" : "accents"
      },
      JH = function(YY, QY) {
        const bY = ((YY, QY) => [...TH[YY], QY ? MH : nH])(YY, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === QY) return bY;
        const lY = Math.min(2, kH(bY[0]) / QY);
        return [Array.from({
          length: QY
        }, ((YY, QY) => ({
          type: "phrase",
          phraseIndex: QY,
          width: lY
        }))), ...bY]
      },
      kH = YY => YY.reduce(((YY, QY) => YY + QY.width), 0),
      Yv = YY => Math.max(...YY.map(kH)),
      Qv = (YY, QY) => {
        const bY = YY[QY.row];
        let lY = (Yv(YY) - kH(bY)) / 2;
        for (let HY = 0; HY < QY.col; HY++) lY += bY[HY].width;
        return lY + bY[QY.col].width / 2
      },
      bv = (YY, QY, bY) => {
        let lY = 0,
          HY = 1 / 0;
        for (let vY = 0; vY < YY[QY].length; vY++) {
          const qY = Math.abs(Qv(YY, {
            row: QY,
            col: vY
          }) - bY);
          qY < HY - 1e-9 && (lY = vY, HY = qY)
        }
        return lY
      },
      lv = (YY, QY) => {
        const bY = Math.max(0, Math.min(YY.length - 1, QY.row));
        return {
          row: bY,
          col: Math.max(0, Math.min(YY[bY].length - 1, QY.col))
        }
      },
      Hv = (YY, QY, bY) => "once" === YY && QY - bY <= 400 ? "caps" : "off" === YY ? "once" : "off",
      vv = (YY, QY) => "once" === YY && (YY => YY.toLowerCase() !== YY.toUpperCase())(QY) ? "off" : YY,
      qv = (YY, QY, bY) => {
        if ("symbols" === QY || "off" === bY) return YY;
        const lY = YY.toUpperCase();
        return 1 === lY.length ? lY : YY
      };
    var Bv = bY(11794),
      Vv = bY(11903);
    const yv = {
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
      pv = ["NV", "nameTag"],
      Zv = YY => {
        const QY = YY.target instanceof HTMLTextAreaElement && !pv.includes(YY.kind);
        return JH(YY.page, "chat" === YY.kind ? Vv.e.length : 0, QY)
      },
      fv = YY => {
        const QY = YY.getBoundingClientRect(),
          bY = window.innerHeight,
          lY = QY.top + QY.height / 2 < bY / 2 ? "bottom" : "top",
          HY = "bottom" === lY ? bY - QY.bottom - 6 : QY.top - 6;
        return {
          placement: lY,
          maxHeightPx: Math.min(.46 * bY, Math.max(.3 * bY, HY))
        }
      },
      Cv = YY => {
        (0, ib.k)(YY) ? (0, ib.d)().close(): (Jl.noteChosenStop(YY), YY.blur())
      };
    class ov {
      constructor(YY) {
        this.host = YY, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(YY, QY) {
        this.phraseTexts = YY, this.phrasesFill = QY
      }
      pressKey(YY) {
        const QY = this.host.getState(),
          bY = Zv(QY),
          lY = bY[YY.row][YY.col];
        this.host.setState({
          ...QY,
          focus: YY,
          preferredX: Qv(bY, YY)
        }), "char" === lY.type ? this.typeChar(lY.char) : "command" === lY.type ? this.runCommand(lY.command) : this.sendPhrase(lY.phraseIndex)
      }
      runCommand(YY) {
        const QY = this.host.getState();
        switch (YY) {
          case "backspace":
            (0, XY.e)(QY.target);
            break;
          case "space":
            (0, XY.g)(QY.target, " ");
            break;
          case "newline":
            (0, XY.g)(QY.target, "\n");
            break;
          case "caretLeft":
            (0, XY.k)(QY.target, -1);
            break;
          case "caretRight":
            (0, XY.k)(QY.target, 1);
            break;
          case "shift": {
            const YY = performance.now();
            this.host.setState({
              ...QY,
              shift: Hv(QY.shift, YY, this.lastShiftPressMs)
            }), this.lastShiftPressMs = YY;
            break
          }
          case "page":
          case "otherPage": {
            const bY = SH(QY.page, QY.accentsFirst)[YY];
            this.host.setState({
              ...QY,
              page: bY,
              focus: lv(Zv({
                ...QY,
                page: bY
              }), QY.focus)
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
            (0, ib.k)(QY.target) && (0, ib.d)().selectNextChannel()
        }
      }
      submit() {
        var YY, QY;
        const {
          target: bY
        } = this.host.getState();
        this.host.hide(), (0, ib.k)(bY) ? (0, ib.d)().submit() : (Jl.noteChosenStop(bY), null === (YY = (QY = (0, ib.h)(bY)).submit) || void 0 === YY || YY.call(QY), document.activeElement === bY && bY.blur())
      }
      close() {
        const {
          target: YY
        } = this.host.getState();
        this.host.hide(), Cv(YY)
      }
      typeChar(YY) {
        const {
          target: QY,
          page: bY,
          shift: lY
        } = this.host.getState();
        (0, XY.g)(QY, qv(YY, bY, lY)), this.host.setState({
          ...this.host.getState(),
          shift: vv(lY, YY)
        })
      }
      sendPhrase(YY) {
        if (this.phrasesFill) {
          const {
            target: QY
          } = this.host.getState(), bY = this.phraseTexts[YY];
          bY && (QY.setSelectionRange(0, QY.value.length), (0, XY.g)(QY, bY))
        } else Vv.f.claim(performance.now()) && (this.host.hide(), (0, ib.d)().sendLine(this.phraseTexts[YY]))
      }
    }
    var Fv = bY(11806);
    const xv = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Kv = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class ev {
      constructor(YY, QY) {
        this.host = YY, this.editor = QY, this.lastDirection = null, this.navRepeat = new oY.d((0, FY.c)(xv)), this.commandRepeats = new Map(NH.filter((YY => {
          let {
            repeats: QY
          } = YY;
          return QY
        })).map((YY => {
          let {
            command: QY
          } = YY;
          return [QY, (0, FY.c)(Kv)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const YY of this.commandRepeats.values()) YY.reset()
      }
      onVisibleFrame(YY) {
        const QY = performance.now();
        for (const {
            command: HY,
            action: vY
          }
          of NH) {
          const bY = (0, pY.h)(vY),
            lY = this.commandRepeats.get(HY);
          if ((lY ? lY.update(YY.isHeld(bY), QY) : YY.wasPressed(bY)) && (this.editor.runCommand(HY), !this.host.getState().visible)) return
        }
        if (YY.wasPressed((0, pY.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const bY = this.readNavDirection(YY);
        this.lastDirection = bY;
        const lY = this.navRepeat.update(bY, QY);
        lY && this.navigate(lY)
      }
      onHiddenFrame(YY, QY) {
        var bY;
        if (YY.wasPressed((0, pY.h)("keyboardClose"))) return void Cv(QY);
        const lY = (0, pY.h)("keyboardType");
        if (YY.wasPressed(lY)) return ZY.e.consumeButton(lY), void this.host.open(QY);
        const HY = this.readNavDirection(YY),
          vY = null !== HY && HY !== this.lastDirection;
        if (this.lastDirection = HY, !vY || (0, ib.k)(QY)) return;
        const qY = (null === (bY = (0, pl.g)()) || void 0 === bY ? void 0 : bY.root.contains(QY)) || null !== QY.closest(".EntireInventoryWrapper");
        Cv(QY), qY && ZY.e.handOffHeldInput()
      }
      navigate(YY) {
        const QY = this.host.getState();
        if ("Up" === YY && 0 === QY.focus.row && "chat" === QY.kind) return (0, ib.d)().stepHistory(), void this.host.setState({
          ...QY
        });
        const bY = ((YY, QY, bY, lY) => {
          if ("Left" === bY || "Right" === bY) {
            const lY = YY[QY.row].length,
              HY = (QY.col + ("Right" === bY ? 1 : -1) + lY) % lY,
              vY = {
                row: QY.row,
                col: HY
              };
            return {
              pos: vY,
              preferredX: Qv(YY, vY)
            }
          }
          const HY = (QY.row + ("Down" === bY ? 1 : -1) + YY.length) % YY.length;
          return {
            pos: {
              row: HY,
              col: bv(YY, HY, lY)
            },
            preferredX: lY
          }
        })(Zv(QY), QY.focus, YY, QY.preferredX);
        this.host.setState({
          ...QY,
          focus: bY.pos,
          preferredX: bY.preferredX
        })
      }
      readNavDirection(YY) {
        for (const QY of oY.E)
          if (YY.isHeld(QY)) return QY;
        return (0, oY.ib)((0, oY.l)(YY.leftStick, (0, fY.j)().moveDeadzone))
      }
    }
    const Dv = ["Up", "Down", "Left", "Right"],
      Gv = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Av = new class {
      constructor() {
        this.state = yv, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new ov(this), this.padInput = new ev(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(YY) {
        const QY = YY.visible !== this.state.visible;
        this.state = YY;
        for (const bY of this.listeners) bY();
        QY && yY.n.Rp(Fv.e, YY.visible)
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      install() {
        const YY = ZY.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, XY.i)(document.activeElement),
            onFrame: YY => {
              this.onFrame(YY)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: YY => Dv.includes(YY) || !this.state.visible && YY === (0, pY.h)("keyboardType")
          }),
          QY = YY => {
            const QY = YY.target;
            (0, XY.i)(QY) && (QY === this.pendingChatInput || (0, CY.l)() ? this.open(QY) : this.state.visible && QY !== this.state.target && (this.ownedField = null, this.hide()))
          },
          bY = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          lY = YY => {
            YY.isTrusted && this.state.visible && (YY => !YY.repeat && !Gv.has(YY.key) && !(0, Bv.e)(YY.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(YY.key))(YY) && this.hide()
          },
          HY = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...fv(this.state.target)
            })
          };
        document.addEventListener("focusin", QY, !0), document.addEventListener("focusout", bY, !0), window.addEventListener("keydown", lY, !0), window.addEventListener("resize", HY);
        const vY = yY.n.subscribe(wH.d, (() => {
            this.openChat()
          })),
          qY = yY.n.subscribe(Fv.f, (YY => {
            this.openForField(YY)
          }));
        return () => {
          YY(), document.removeEventListener("focusin", QY, !0), document.removeEventListener("focusout", bY, !0), window.removeEventListener("keydown", lY, !0), window.removeEventListener("resize", HY), yY.n.unsubscribe(vY), yY.n.unsubscribe(qY), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const YY = (0, ib.d)();
        YY ? document.activeElement !== YY.input ? (this.clearPendingChat(), this.pendingChatInput = YY.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), YY.open()) : this.open(YY.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(YY) {
        (0, XY.i)(YY) ? (document.activeElement !== YY && YY.focus(), document.activeElement === YY && this.open(YY)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", YY)
      }
      open(YY) {
        var QY;
        if (this.clearPendingChat(), this.ownedField = YY, this.state.visible && this.state.target === YY) return;
        this.restoreInputMode(), (0, XY.o)(YY), this.savedInputMode = YY.getAttribute("inputmode"), YY.setAttribute("inputmode", "none");
        const bY = {
          ...yv,
          visible: !0,
          target: YY,
          kind: (0, ib.k)(YY) ? "chat" : null !== (QY = (0, ib.h)(YY).kind) && void 0 !== QY ? QY : null,
          accentsFirst: (lY = xH.g.get().getCurrentLanguageCode(), RH.has(lY)),
          ...fv(YY)
        };
        var lY;
        const HY = Zv(bY),
          vY = ((YY, QY) => {
            for (let bY = 0; bY < YY.length; bY++) {
              const lY = YY[bY].findIndex((YY => "char" === YY.type && YY.char === QY));
              if (-1 !== lY) return {
                row: bY,
                col: lY
              }
            }
            return null
          })(HY, "q");
        this.padInput.reset(), this.setState({
          ...bY,
          focus: vY,
          preferredX: Qv(HY, vY)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(yv))
      }
      onFrame(YY) {
        if (this.releaseLostField()) return;
        const QY = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(YY) : (0, XY.i)(QY) && this.padInput.onHiddenFrame(YY, QY)
      }
      releaseLostField() {
        const YY = this.ownedField;
        return !(null === YY || YY.isConnected && document.activeElement === YY) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: YY
        } = this.state;
        YY && (null === this.savedInputMode ? YY.removeAttribute("inputmode") : YY.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Lv = bY(11905),
      mv = bY(5345),
      Pv = bY(1587);
    const rv = new Map(NH.map((YY => {
        let {
          command: QY,
          action: bY
        } = YY;
        return [QY, bY]
      }))),
      jv = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      cv = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        NV: "controller:keyboardTargetBookTitle"
      },
      hv = YY => {
        const QY = (() => {
          const [, YY] = (0, OY.useReducer)((YY => YY + 1), 0);
          return YY
        })();
        (0, OY.useEffect)((() => {
          if (!YY) return;
          const bY = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const HY of bY) YY.addEventListener(HY, QY);
          document.addEventListener("selectionchange", QY);
          const lY = new MutationObserver(QY);
          return lY.observe(YY, {
            attributeFilter: ["placeholder"]
          }), () => {
            lY.disconnect();
            for (const lY of bY) YY.removeEventListener(lY, QY);
            document.removeEventListener("selectionchange", QY)
          }
        }), [YY, QY])
      },
      wv = YY => {
        YY.preventDefault()
      },
      dv = YY => {
        "mouse" !== YY.pointerType && YY.preventDefault()
      },
      gv = () => {
        var YY;
        const {
          t: QY
        } = (0, HY.B)(), bY = (() => {
          const [YY, QY] = (0, OY.useState)(Av.getState());
          return (0, OY.useEffect)((() => Av.subscribe((() => {
            QY(Av.getState())
          }))), []), YY
        })(), lY = (0, CY.v)(), vY = (0, OY.useRef)(null);
        (0, fY.r)(), (0, CY.x)(), (0, OY.useEffect)((() => {
          const YY = Av.install(),
            QY = null;
          return () => {
            YY(), null === QY || void 0 === QY || QY()
          }
        }), []);
        const qY = (0, Lv.n)(),
          BY = bY.visible && "chat" === bY.kind ? bY.target : null;
        hv(BY);
        const VY = null !== (YY = null === BY || void 0 === BY ? void 0 : BY.value) && void 0 !== YY ? YY : "",
          yY = (0, Vv.c)(VY, VY.startsWith("/") ? (0, mv.h)() : [], Vv.e.length),
          ZY = VY.startsWith("/"),
          oY = ZY ? Vv.e.map(((YY, QY) => {
            var bY;
            return null !== (bY = yY[QY]) && void 0 !== bY ? bY : ""
          })) : qY;
        if ((0, OY.useEffect)((() => {
            Av.editor.setPhraseRow(oY, ZY)
          })), (0, OY.useEffect)((() => {
            const YY = vY.current;
            if (YY) return YY.addEventListener("touchstart", wv, {
              passive: !1
            }), () => {
              YY.removeEventListener("touchstart", wv)
            }
          }), [bY.visible]), !bY.visible) return null;
        const FY = Zv(bY),
          xY = Yv(FY),
          KY = YY => "char" === YY.type ? qv(YY.char, bY.page, bY.shift) : "phrase" === YY.type ? oY[YY.phraseIndex] : (YY => {
            switch (YY) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === bY.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return jv[SH(bY.page, bY.accentsFirst)[YY]];
              case "space":
                return QY("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return QY("chat" === bY.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(YY.command),
          eY = YY => {
            Av.editor.pressKey(YY)
          };
        return (0, EY.jsxs)(Pv.c, {
          level: 3,
          ref: vY,
          className: tY()(ib.s, "top" === bY.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: bY.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": FY.length,
            "--pad-keyboard-height": `${bY.maxHeightPx}px`
          },
          onPointerDown: dv,
          onMouseDown: wv,
          children: [(0, EY.jsx)(zv, {
            target: bY.target,
            label: bY.kind ? QY(cv[bY.kind]) : bY.target.placeholder || QY("controller:keyboardTargetText")
          }), (0, EY.jsx)("div", {
            className: "PadKeyboardRows",
            children: FY.map(((YY, QY) => (0, EY.jsx)("div", {
              className: tY()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === YY[0].type
              }),
              children: YY.map(((YY, HY) => {
                const vY = lY && bY.focus.row === QY && bY.focus.col === HY,
                  qY = "command" === YY.type ? rv.get(YY.command) : void 0;
                return (0, EY.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: YY.width / xY * 100 + "%"
                  },
                  children: (0, EY.jsxs)(Pv.c, {
                    level: 2,
                    className: tY()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: vY,
                      PadKeyboardKeyCommand: "command" === YY.type,
                      PadKeyboardKeyPhrase: "phrase" === YY.type,
                      PadKeyboardKeyActive: "command" === YY.type && "shift" === YY.command && "off" !== bY.shift,
                      PadKeyboardKeySubmit: "command" === YY.type && "submit" === YY.command
                    }),
                    role: "button",
                    onClick: () => {
                      eY({
                        row: QY,
                        col: HY
                      })
                    },
                    onTouchEnd: YY => {
                      var bY, lY;
                      YY.preventDefault(), bY = YY.changedTouches[0], lY = YY.currentTarget.getBoundingClientRect(), bY && bY.clientX >= lY.left && bY.clientX <= lY.right && bY.clientY >= lY.top && bY.clientY <= lY.bottom && eY({
                        row: QY,
                        col: HY
                      })
                    },
                    children: [(0, EY.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: KY(YY)
                    }), lY && qY && (0, EY.jsx)(AH, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, pY.h)(qY)
                    })]
                  })
                }, HY)
              }))
            }, QY)))
          })]
        })
      },
      zv = YY => {
        let {
          target: QY,
          label: bY
        } = YY;
        hv(QY);
        const lY = (0, OY.useRef)(null),
          HY = (0, OY.useRef)(null),
          vY = QY instanceof HTMLTextAreaElement;
        (0, OY.useLayoutEffect)((() => {
          const YY = lY.current,
            QY = HY.current;
          vY ? YY.scrollTop = QY.offsetTop - YY.clientHeight / 2 : YY.scrollLeft = QY.offsetLeft - YY.clientWidth / 2
        }));
        const {
          value: qY,
          start: BY,
          end: VY
        } = (0, XY.s)(QY), yY = "password" === QY.type ? "\u2022".repeat(qY.length) : qY;
        return (0, EY.jsxs)(Pv.c, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, EY.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: bY
          }), (0, EY.jsxs)("div", {
            ref: lY,
            className: tY()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: vY
            }),
            children: [(0, EY.jsx)("span", {
              children: yY.slice(0, BY)
            }), (0, EY.jsx)("span", {
              ref: HY,
              className: "PadKeyboardCaret"
            }), BY !== VY && (0, EY.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: yY.slice(BY, VY)
            }), (0, EY.jsx)("span", {
              children: yY.slice(VY)
            }), 0 === yY.length && QY.placeholder && QY.placeholder !== bY && (0, EY.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: QY.placeholder
            })]
          })]
        })
      };
    var iv = bY(1843),
      uv = bY(6059);
    const Ov = function() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        return QY.map(pY.h)
      },
      Wv = (YY, QY) => {
        const bY = Jb(YY);
        return bY ? [{
          glyphs: [bY],
          labelKey: QY
        }] : []
      },
      tv = () => {
        const YY = yb.c.stack();
        if (Zb.b) return Wv("leaderboard", (0, pb.l)(YY) && Ql() ? "controller:menusLobby" : "controller:menusClose");
        const QY = (0, pb.w)(YY);
        return (0, pb.h)(QY) ? Wv("leaderboard", "controller:menusClose") : QY === Bb.n.LOBBY_LEADERBOARD ? [] : Wv("leaderboard", "controller:menusLobby")
      },
      Ev = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Uv = "--pad-hint-bar-clearance",
      Nv = "[data-pad-hint-bar-avoid]",
      Iv = YY => {
        const QY = [];
        for (const bY of YY)(0, JY.j)(bY) && QY.push(bY.getBoundingClientRect());
        return QY
      },
      sv = YY => {
        if (!YY) return null;
        const QY = (0, pl.g)(),
          bY = QY ? Iv(((YY, QY) => {
            const bY = YY.closest(Nv);
            return bY ? [bY] : ("popup" === QY ? document : YY).querySelectorAll(Nv)
          })(QY.root, QY.layer.kind)) : [],
          lY = !QY || QY.root.hasAttribute("data-pad-shows-hud");
        if (((0, uv.f)(null === QY || void 0 === QY ? void 0 : QY.layer.kind, (0, uv.i)()) || lY) && bY.push(...Iv(document.querySelectorAll(Ev.join(",")))), 0 === bY.length) return null;
        const {
          width: HY,
          height: vY
        } = YY.getBoundingClientRect(), qY = window.innerHeight - 8, BY = (0, uv.n)(qY, {
          width: HY,
          height: vY
        }, window.innerWidth / 2, bY, 8);
        return BY === qY ? null : Math.round(window.innerHeight - BY)
      },
      nv = YY => {
        const QY = document.documentElement.style,
          bY = YY ? `${Math.round(window.innerHeight-YY.getBoundingClientRect().top)}px` : "";
        QY.getPropertyValue(Uv) !== bY && (bY ? QY.setProperty(Uv, bY) : QY.removeProperty(Uv))
      },
      Mv = () => {
        const {
          t: YY
        } = (0, HY.B)(), {
          hideButtonHints: QY
        } = (0, fY.r)(), bY = (0, CY.v)(), [lY, vY] = (0, OY.useState)(!1), [qY, yY] = (0, OY.useState)([]), [FY, xY] = (0, OY.useState)(null), KY = (0, OY.useRef)(null), eY = (0, OY.useRef)(null);
        (0, FH.e)(Fv.e, (YY => {
          vY(YY)
        })), (0, FH.e)(uv.l, (() => {
          var YY;
          null === (YY = eY.current) || void 0 === YY || YY.call(eY)
        }));
        const DY = bY && !QY && !lY;
        return (0, OY.useEffect)((() => {
          if (!DY) return;
          let YY = null;
          const QY = () => {
            const QY = (() => {
                var YY;
                const QY = ZY.e.getActiveConsumerName(),
                  bY = (0, uv.d)();
                if (bY) {
                  const YY = (0, pY.h)(bY),
                    QY = "emoteWheel" === bY && "wheel" === (0, fY.j)().emoteButton || !(0, oY.K)(ZY.e.getLastFrame().values, YY) ? {
                      glyphs: Ov("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [YY],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, pY.w)(YY)],
                    labelKey: "controller:wheelChoose"
                  }, QY, {
                    glyphs: Ov("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const lY = (0, pl.g)();
                if (!lY || "focus" !== QY && "cursor" !== QY) return (0, uv.c)(pY.h);
                const HY = [],
                  vY = {
                    glyphs: Ov("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  qY = (0, nY.C)(lY.root),
                  BY = qY ? !(0, JY.p)(qY) : Boolean(lY.layer.close),
                  yY = !qY && lY.layer.closeLabelKey ? lY.layer.closeLabelKey : vY.labelKey,
                  CY = BY ? [{
                    ...vY,
                    labelKey: yY
                  }] : [],
                  FY = Wb(lY.layer.kind) ? [{
                    glyphs: Ov("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === QY) return HY.push({
                  glyphs: Ov("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), HY.push({
                  glyphs: Ov("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), HY.push(...CY), HY.push(...FY), HY.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Pl() && HY.push({
                  glyphs: Ov("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), HY;
                const xY = Jl.getFocused();
                xY && (0, wl.d)(xY) ? HY.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : xY && (0, nY.N)(xY) ? HY.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : HY.push({
                  glyphs: Ov("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const KY = xY ? null === (YY = eb(xY)) || void 0 === YY ? void 0 : YY.dataset.padSecondary : void 0;
                KY && HY.push({
                  glyphs: Ov("menuSecondary"),
                  labelKey: KY
                }), HY.push(...null !== xY && void 0 !== xY && xY.closest("[data-pad-friends-column]") ? [vY] : CY), HY.push(...FY);
                const eY = "home" === lY.layer.kind;
                return bl(lY.root) || !sb(lY.root) && !ll(lY) ? eY && HY.push({
                  glyphs: Ov("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : HY.push({
                  glyphs: Ov("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), eY && (HY.push(...Wv("inventory", "controller:menusFriends")), KY || HY.push({
                  glyphs: Ov("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), HY.push(...Wv("pause", Zb.b ? "general:menu" : "controller:menusSettings")), HY.push(...Wv("leaderboard", "controller:menusNotifications"))), "inGame" === VY.d.get("gameState") && "popup" !== lY.layer.kind && (0, Vb.x)() && HY.push(...tv()), HY.push({
                  glyphs: Ov("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), HY
              })(),
              bY = sv(KY.current),
              lY = ((YY, QY) => `${YY.map((YY=>`${YY.glyphs.join("+")}:${YY.labelKey}`)).join("|")}@${QY}`)(QY, bY);
            lY !== YY && (YY = lY, (0, BY.unstable_batchedUpdates)((() => {
              yY(QY), xY(bY)
            }))), nv(KY.current)
          };
          QY(), eY.current = QY;
          const bY = requestAnimationFrame(QY),
            lY = setInterval(QY, 150);
          return () => {
            eY.current = null, cancelAnimationFrame(bY), clearInterval(lY), nv(null)
          }
        }), [DY]), (0, OY.useLayoutEffect)((() => {
          if (!DY) return;
          if (0 === qY.length) return void nv(null);
          const YY = sv(KY.current);
          YY === FY ? nv(KY.current) : xY(YY)
        }), [DY, qY, FY]), DY && 0 !== qY.length ? (0, EY.jsx)("div", {
          ref: KY,
          className: "PadButtonHintBar SmallTextBold",
          style: null === FY ? void 0 : {
            bottom: FY
          },
          "aria-hidden": !0,
          children: qY.map((QY => (0, EY.jsxs)("div", {
            className: "PadButtonHint",
            children: [QY.glyphs.map((YY => (0, EY.jsx)(AH, {
              glyph: YY,
              className: "PadButtonHintGlyph"
            }, YY))), (0, EY.jsx)("span", {
              children: YY(QY.labelKey)
            })]
          }, QY.labelKey)))
        }) : null
      };
    var av = bY(2305);
    const Xv = [JY.b, "label", "[data-pad-slider]"].join(","),
      Tv = "data-pad-cursor-probe",
      Rv = YY => {
        var QY;
        const bY = (YY => {
          const QY = [];
          for (let lY = YY; lY && lY !== document.body && lY !== document.documentElement && (QY.push(lY), !(QY.length > 8)); lY = lY.parentElement);
          const bY = document.documentElement.classList.contains(CY.p) ? QY[QY.length - 1] : void 0;
          null === bY || void 0 === bY || bY.setAttribute(Tv, "");
          try {
            return QY.map((YY => ({
              element: YY,
              cursor: getComputedStyle(YY).cursor
            })))
          } finally {
            null === bY || void 0 === bY || bY.removeAttribute(Tv)
          }
        })(YY);
        if ("pointer" !== (null === (QY = bY[0]) || void 0 === QY ? void 0 : QY.cursor)) return null;
        let lY = 0;
        for (; lY + 1 < bY.length && "pointer" === bY[lY + 1].cursor;) lY++;
        return bY[lY].element
      },
      Sv = (YY, QY, bY, lY) => {
        const HY = lY.root.contains(YY) ? lY.root : null;
        for (let vY = YY; vY && vY !== document.body && vY !== document.documentElement; vY = vY.parentElement) {
          if (vY instanceof HTMLElement && jY(vY, QY) && gY(vY, QY, bY)) return vY;
          if (vY === HY) break
        }
        return "home" === lY.layer.kind || "gamePage" === lY.layer.kind ? ((YY, QY) => {
          const bY = document.scrollingElement;
          return bY instanceof HTMLElement && ![document.documentElement, document.body].some((QY => {
            const bY = getComputedStyle(QY),
              lY = "y" === YY ? bY.overflowY : bY.overflowX;
            return "hidden" === lY || "clip" === lY
          })) && gY(bY, YY, QY) ? bY : null
        })(QY, bY) : null
      };
    const Jv = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, FY.c)(oY.x), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const YY = ZY.e.register({
              name: "cursor",
              isActive: () => "cursor" === rl(),
              onFrame: YY => {
                this.onFrame(YY)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: YY => (0, ZY.g)(YY) || YY === (0, pY.h)("menuConfirm") && (0, nY.Q)((0, CY.d)())
            }),
            QY = (0, pl.i)((YY => {
              const QY = YY.getRoot();
              QY && this.layerPoints.delete(QY), QY === this.layerRoot && (this.layerRoot = null)
            })),
            bY = yY.n.subscribe("appManagerUpdated|activeInputDevice", (YY => {
              "gamepad" !== YY && this.active && !this.hidden && this.hide()
            }));
          return () => {
            YY(), QY(), yY.n.unsubscribe(bY), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, CY.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Rp()
        }
        activate(YY) {
          this.active = !0, this.hidden = !1;
          const QY = Al();
          !QY || QY.root && QY.root !== YY.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(YY), this.jumpTo(QY.point))
        }
        jumpTo(YY) {
          this.state = {
            x: YY.x,
            y: YY.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Rp())
        }
        onFrame(YY) {
          const QY = (0, pl.g)();
          if (!QY) return;
          if (this.active || this.activate(QY), this.followPage(QY)) return;
          this.followLayer(QY);
          const bY = YY.wokeDevice ? (0, CY.d)() : null;
          if (bY && this.jumpTo(bY), !(0, CY.l)()) return void this.hide();
          const lY = (0, pY.h)("menuToggleCursor");
          if (YY.wasPressed(lY)) return ZY.e.consumeButton(lY), void Gl(this.getHandoff(null));
          if (this.handBackToFocus(YY)) return;
          const HY = (0, pY.h)("menuConfirm"),
            vY = (0, pY.h)("menuSecondary");
          if (YY.wasPressed((0, pY.h)("menuBack"))) return (0, nY.m)(QY.root) || (0, nY.i)(QY.root) || (0, pl.e)(), void this.Rp();
          if (ql(null, YY, QY)) return YY.wasReleased(HY) && this.press && (this.updateHit(!1), this.updateConfirm(YY, HY)), void this.Rp();
          if (document.pointerLockElement) return void this.hide();
          const qY = jl() ? {
              x: 0,
              y: 0
            } : (YY => {
              const QY = (YY, QY) => (YY ? 1 : 0) - (QY ? 1 : 0);
              return {
                x: QY(YY.isHeld("Right"), YY.isHeld("Left")),
                y: QY(YY.isHeld("Down"), YY.isHeld("Up"))
              }
            })(YY),
            BY = (0, fY.j)().moveDeadzone,
            VY = ((YY, QY) => {
              const bY = (0, oY.l)(YY, GY(QY));
              return Math.hypot(bY.x, bY.y)
            })(YY.leftStick, BY) > 0 || 0 !== qY.x || 0 !== qY.y;
          if (this.hidden) {
            const QY = YY.wasPressed(HY),
              bY = YY.wasPressed(vY);
            if (!VY && !mY(YY.rightStick) && !QY && !bY && !YY.wokeDevice) return void this.Rp();
            if (this.hidden = !1, this.updateHit(!1), QY || bY) return QY && (this.press = {
              kind: "ignored"
            }, YY.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Rp()
          }
          this.movePendingPageStart(VY);
          const yY = this.getPoint();
          this.state = LY(this.state, {
            stick: YY.leftStick,
            moveDeadzone: BY,
            dpad: qY,
            dtMs: YY.dtMs,
            cursorSpeedPercent: (0, fY.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const FY = this.state.x !== yY.x || this.state.y !== yY.y,
            xY = [HY, vY].some((QY => YY.wasPressed(QY) || YY.wasReleased(QY)));
          (FY || xY || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(FY), this.updateConfirm(YY, HY), this.updateSecondary(YY, vY), this.updateScroll(YY, QY), this.Rp()
        }
        followPage(YY) {
          const QY = "home" === YY.layer.kind || "gamePage" === YY.layer.kind,
            bY = this.page;
          if (this.page = QY ? {
              key: (0, pl.m)(YY.layer),
              root: YY.root
            } : null, !this.page || !bY || bY.root !== YY.root || bY.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(YY), "hybrid" === Dl()) return xl = null, ol = null, Kl.lock(), !0;
          const {
            key: lY
          } = this.page;
          return this.pendingPageStart = {
            root: YY.root,
            key: lY,
            returning: Jl.notePageEnteredByCursor(lY),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(YY) {
          const QY = this.pendingPageStart;
          if (!QY) return;
          if (YY || QY.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const bY = QY.returning ? Jl.recallStop(QY.root, QY.key) : null;
          if (!bY && QY.returning && performance.now() - QY.enteredAtMs < 1e3) return;
          const lY = null !== bY && void 0 !== bY ? bY : Jl.pickInitial(QY.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: QY.enteredAtMs
          });
          lY && (this.pendingPageStart = null, this.jumpTo((0, nY.G)(lY)))
        }
        setLayer(YY) {
          this.layerRoot = YY.root, this.layerOrder = YY.order
        }
        followLayer(YY) {
          var QY;
          if (YY.root === this.layerRoot) return;
          null !== (QY = this.layerRoot) && void 0 !== QY && QY.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const bY = this.layerPoints.get(YY.root),
            lY = bY && YY.order <= this.layerOrder ? bY : Jl.getLayerStartPoint(YY.root);
          this.setLayer(YY), this.jumpTo(lY)
        }
        getHandoff(YY) {
          var QY;
          return {
            point: this.getPoint(),
            element: null !== (QY = this.interactive) && void 0 !== QY ? QY : this.findDraggedSliderNearby(),
            direction: YY
          }
        }
        findDraggedSliderNearby() {
          const YY = this.draggedSlider;
          if (null === YY || void 0 === YY || !YY.isConnected) return null;
          const QY = YY.getBoundingClientRect(),
            {
              y: bY
            } = this.getPoint();
          return bY >= QY.top - 40 && bY <= QY.bottom + 40 ? YY : null
        }
        handBackToFocus(YY) {
          if (!jl()) return !1;
          const QY = oY.E.find((QY => YY.wasPressed(QY)));
          return !!QY && (bY = this.getHandoff(QY), xl = fl(bY), ol = null, Kl.lock(), ZY.e.handOffHeldInput(), !0);
          var bY
        }
        getAssistContext() {
          const YY = this.interactive;
          if (null === YY || void 0 === YY || !YY.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const QY = YY.getBoundingClientRect();
          if (QY.width > .4 * window.innerWidth || QY.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const bY = (0, fY.j)().cursorMagnetism && !(0, av.i)(YY) && !YY.closest("[data-pad-slider]"),
            lY = this.magnet && this.magnet !== YY && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : QY;
          return {
            overInteractive: !0,
            magnetTarget: bY ? {
              x: lY.left + lY.width / 2,
              y: lY.top + lY.height / 2
            } : null
          }
        }
        updateHit(YY) {
          this.lastHitTestMs = performance.now();
          const QY = this.getPoint(),
            bY = document.elementFromPoint(QY.x, QY.y),
            lY = bY && !(0, KY.i)(bY) && (YY => {
              var QY;
              const bY = (0, pl.g)();
              return !(bY && !bY.root.contains(YY) && !YY.closest(".tooltip-container")) || !(null !== (QY = document.getElementById("root")) && void 0 !== QY && QY.contains(YY))
            })(bY) ? bY : null;
          if (lY !== this.hit) return (0, nY.t)(this.hit, lY, QY), this.hit = lY, void this.setInteractive(lY ? (YY => {
            const QY = YY.closest(Xv);
            if (QY) {
              var bY, lY;
              const YY = null !== (bY = null === (lY = QY.parentElement) || void 0 === lY ? void 0 : lY.closest("[data-pad-focusable]")) && void 0 !== bY ? bY : QY;
              return (0, JY.p)(YY) ? {
                element: null,
                magnet: null
              } : {
                element: YY,
                magnet: QY
              }
            }
            const HY = Rv(YY);
            return {
              element: HY,
              magnet: HY
            }
          })(lY) : {
            element: null,
            magnet: null
          });
          YY && lY && (0, nY.t)(lY, lY, QY)
        }
        setInteractive(YY) {
          let {
            element: QY,
            magnet: bY
          } = YY;
          this.interactive = QY, this.magnet = bY
        }
        clearHover() {
          this.hit && (0, nY.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const YY = this.hit;
          if (!YY || (0, nY.N)(YY)) return {
            kind: "ignored"
          };
          const QY = (0, wl.d)(YY),
            bY = YY.closest("[data-pad-slider]");
          return QY && bY ? {
            kind: "slider",
            slider: bY,
            adjuster: QY
          } : ((0, nY.w)(YY, this.getPoint()), {
            kind: "pointer",
            target: YY
          })
        }
        applySliderFraction(YY) {
          var QY;
          const bY = YY.slider.getBoundingClientRect(),
            lY = bY.height > bY.width,
            HY = null === (QY = YY.slider.querySelector("[data-pad-slider-handle]")) || void 0 === QY ? void 0 : QY.getBoundingClientRect(),
            vY = HY ? lY ? HY.height : HY.width : 0,
            qY = (lY ? bY.height : bY.width) - vY;
          if (qY <= 0) return;
          const BY = lY ? bY.bottom - vY / 2 - this.state.y : this.state.x - bY.left - vY / 2;
          YY.adjuster.setFraction(Math.max(0, Math.min(1, BY / qY)))
        }
        updateConfirm(YY, QY) {
          YY.wasPressed(QY) && (this.press = YY.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const bY = this.press;
          if (!bY) return;
          if (YY.isHeld(QY)) return "slider" === bY.kind && this.applySliderFraction(bY), void this.updateRepeat();
          this.press = null;
          const lY = this.repeated;
          if (this.endRepeat(), !YY.wasReleased(QY)) return void this.endPressWithoutClick(bY);
          const HY = this.getPoint(),
            vY = this.hit;
          if ("slider" === bY.kind && bY.adjuster.endDrag(), "pointer" === bY.kind) {
            const YY = null !== vY && void 0 !== vY ? vY : bY.target.isConnected ? bY.target : null;
            YY && (0, nY.A)(YY, HY);
            const QY = vY && bY.target.isConnected && !lY ? ((YY, QY) => {
              for (let bY = YY; bY; bY = bY.parentElement)
                if (bY.contains(QY)) return bY;
              return null
            })(bY.target, vY) : null;
            QY && (Jl.noteCursorActivation(QY), (0, KY.c)(QY, new MouseEvent("click", (0, nY.Y)(HY, 0, 0))), (0, nY.k)(QY), (0, nY.V)(QY) && (0, nY.T)(QY))
          }
        }
        beginRepeat() {
          var YY, QY, bY;
          const lY = null !== (YY = null === (QY = this.hit) || void 0 === QY ? void 0 : QY.closest("[data-pad-repeat]")) && void 0 !== YY ? YY : null;
          this.repeatStop = lY, this.repeatKey = null !== (bY = null === lY || void 0 === lY ? void 0 : lY.getAttribute("data-pad-repeat")) && void 0 !== bY ? bY : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const YY = this.repeatStop;
          if (!YY) return;
          const QY = this.hit;
          YY.isConnected && !(0, JY.p)(YY) && YY.getAttribute("data-pad-repeat") === this.repeatKey && QY && YY.contains(QY) ? YY.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Jl.noteCursorActivation(YY), (0, KY.c)(YY, new MouseEvent("click", (0, nY.Y)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(YY) {
          "slider" === YY.kind && YY.adjuster.endDrag(), "pointer" === YY.kind && YY.target.isConnected && (0, nY.A)(YY.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(YY, QY) {
          YY.wasPressed(QY) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !YY.isHeld(QY) && (this.secondaryArmed = !1, YY.wasReleased(QY) && this.hit && (0, nY.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(YY, QY) {
          const bY = PY(YY.rightStick, YY.dtMs);
          if (0 === bY.x && 0 === bY.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + bY.x,
            y: this.scrollRemainder.y + bY.y
          };
          const lY = Math.trunc(this.scrollRemainder.x),
            HY = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - lY,
            y: this.scrollRemainder.y - HY
          };
          const vY = this.hit;
          if (!vY) return;
          let qY = !1;
          if (0 !== HY) {
            const YY = Sv(vY, "y", HY > 0 ? 1 : -1, QY);
            YY && (YY.scrollBy({
              top: HY,
              behavior: "instant"
            }), qY = !0)
          }
          if (0 !== lY) {
            const YY = Sv(vY, "x", lY > 0 ? 1 : -1, QY);
            YY && (YY.scrollBy({
              left: lY,
              behavior: "instant"
            }), qY = !0)
          }
          qY && (this.lastHitTestMs = -1 / 0)
        }
        Rp() {
          aY.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      kv = () => {
        const YY = (0, OY.useMemo)((() => new IY), []),
          QY = (0, CY.v)();
        return (0, OY.useEffect)((() => {
          if (!QY) return;
          let bY = 0,
            lY = {
              of: null,
              atMs: 0,
              list: []
            };
          const HY = document.getElementsByClassName(cl),
            vY = YY => {
              for (const QY of [...HY]) QY !== YY && QY.classList.remove(cl)
            },
            qY = () => {
              var QY;
              bY = requestAnimationFrame(qY);
              const HY = (() => {
                const YY = Jl.getFocused();
                if (Jl.isActive() && null !== YY && void 0 !== YY && YY.isConnected) return YY;
                const QY = Jv.getHighlighted();
                return null !== QY && void 0 !== QY && QY.isConnected ? QY : null
              })();
              vY(HY), HY && !HY.classList.contains(cl) && HY.classList.add(cl);
              const BY = null !== (QY = null === HY || void 0 === HY ? void 0 : HY.closest("[data-pad-reticle-box]")) && void 0 !== QY ? QY : HY;
              YY.show(BY ? ((YY, QY) => {
                let bY = YY.left,
                  lY = YY.top,
                  HY = YY.right,
                  vY = YY.bottom;
                for (const qY of QY) {
                  if (!qY) continue;
                  const YY = iY(qY);
                  bY = Math.max(bY, YY.left), lY = Math.max(lY, YY.top), HY = Math.min(HY, YY.right), vY = Math.min(vY, YY.bottom)
                }
                return HY <= bY || vY <= lY ? null : {
                  left: bY,
                  top: lY,
                  width: HY - bY,
                  height: vY - lY
                }
              })(BY.getBoundingClientRect(), (YY => {
                const QY = performance.now();
                return (lY.of !== YY || QY - lY.atMs > 500) && (lY = {
                  of: YY,
                  atMs: QY,
                  list: [cY(YY, "y"), cY(YY, "x")]
                }), lY.list
              })(BY)) : null)
            };
          return bY = requestAnimationFrame(qY), () => {
            cancelAnimationFrame(bY), vY(null), YY.hide()
          }
        }), [QY, YY]), (0, EY.jsx)(sY, {
          placer: YY,
          className: "PadFocusRing"
        })
      },
      Yq = (YY, QY) => {
        YY.style.transform = `translate3d(${QY.x}px, ${QY.y}px, 0)`, YY.classList.toggle("Visible", QY.visible), YY.classList.toggle("Pressed", QY.pressed)
      },
      Qq = () => {
        const YY = (0, OY.useRef)(null);
        return (0, OY.useEffect)((() => {
          const QY = aY.subscribe((QY => {
            YY.current && Yq(YY.current, QY)
          }));
          return YY.current && Yq(YY.current, aY.get()), QY
        }), []), (0, EY.jsx)("div", {
          ref: YY,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, EY.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      bq = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      lq = "PadOverThirdParty",
      Hq = new Set(bq.map((YY => YY.id))),
      vq = () => {
        const YY = bq.map((YY => {
            let {
              id: QY,
              find: bY,
              startSelectors: lY
            } = YY;
            return (0, pl.j)({
              id: QY,
              kind: "popup",
              getRoot: () => {
                const YY = bY(),
                  QY = YY ? ((YY, QY) => {
                    var bY;
                    for (const lY of QY) {
                      const QY = YY.querySelector(lY);
                      if (QY) return QY
                    }
                    return null !== (bY = [...YY.querySelectorAll("button")].find((YY => !YY.matches(".fc-cta-consent")))) && void 0 !== bY ? bY : null
                  })(YY, lY) : null;
                if (YY && QY && !QY.hasAttribute("data-pad-default-focus")) {
                  for (const QY of YY.querySelectorAll("[data-pad-default-focus]")) QY.removeAttribute("data-pad-default-focus");
                  for (const QY of YY.querySelectorAll("[data-pad-hint-bar-avoid]")) QY.removeAttribute("data-pad-hint-bar-avoid");
                  QY.setAttribute("data-pad-default-focus", ""), ((YY, QY) => {
                    let bY = YY;
                    for (let lY = YY.parentElement; lY && QY.contains(lY) && !(lY.getBoundingClientRect().height >= window.innerHeight / 2); lY = lY.parentElement) bY = lY;
                    return bY
                  })(QY, YY).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return YY
              },
              close: null,
              memoryKey: null
            })
          })),
          QY = document.documentElement,
          bY = qY.d.onFrame((() => {
            const YY = (0, CY.l)() ? (0, pl.g)() : null,
              bY = !!YY && (lY = YY.layer, Hq.has(lY.id));
            var lY;
            QY.classList.contains(lq) !== bY && QY.classList.toggle(lq, bY)
          }));
        return () => {
          for (const QY of YY) QY();
          bY(), QY.classList.remove(lq)
        }
      },
      qq = "PadLargePointer",
      Bq = () => {
        (0, OY.useEffect)((() => {
          const YY = (0, KY.g)(document.body),
            QY = Jl.install(),
            bY = Jv.install(),
            lY = vq();
          return () => {
            YY(), QY(), bY(), lY()
          }
        }), []);
        const {
          largePointer: YY
        } = (0, fY.r)(), QY = (0, iv.y)() && YY;
        return (0, OY.useEffect)((() => {
          if (QY) return document.documentElement.classList.add(qq), () => {
            document.documentElement.classList.remove(qq)
          }
        }), [QY]), (0, BY.createPortal)((0, EY.jsxs)(EY.Fragment, {
          children: [(0, EY.jsx)(Mv, {}), (0, EY.jsx)(kv, {}), (0, EY.jsx)(Qq, {})]
        }), document.body)
      };
    var Vq = bY(11907),
      yq = bY(11938),
      pq = bY(11920);
    bY(11976);
    const Zq = (YY, QY) => {
        const [bY, lY] = (0, OY.useState)(!1), [HY, vY] = (0, OY.useState)(null), qY = (0, OY.useRef)(null), BY = (0, OY.useCallback)((YY => {
          qY.current = YY, vY(YY)
        }), []), VY = (0, OY.useCallback)((() => {
          lY(!1), BY(null)
        }), [BY]), pY = (0, OY.useCallback)((() => {
          lY(!0)
        }), []), ZY = (0, OY.useCallback)(((YY, QY) => {
          BY((0, pq.x)(YY, QY, qY.current))
        }), [BY]);
        return (0, OY.useLayoutEffect)((() => (QY(bY), (0, uv.r)(YY, bY), yY.n.Rp(uv.l), () => {
          QY(!1), (0, uv.r)(YY, !1), yY.n.Rp(uv.l)
        })), [bY, YY, QY]), (0, FH.e)("appManagerUpdated|activeInputDevice", (YY => {
          "gamepad" !== YY && VY()
        })), (0, FH.e)("appManagerUpdated|gameState", (YY => {
          "inGame" !== YY && VY()
        })), (0, FH.e)("appManagerUpdated|menuStack", (() => {
          (0, Vb.w)() && VY()
        })), {
          open: bY,
          picked: HY,
          pickedRef: qY,
          show: pY,
          aim: ZY,
          close: VY
        }
      },
      fq = YY => {
        let {
          className: QY,
          slotCount: bY,
          picked: lY,
          slotLabel: HY,
          renderSlot: vY,
          centre: qY
        } = YY;
        const BY = Array.from({
          length: bY
        }, ((YY, QY) => QY));
        return (0, EY.jsx)("div", {
          className: tY()("EmoteWheelOverlay PadRadialWheel", QY),
          children: (0, EY.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * pq.o + "rem",
              height: 2 * pq.o + "rem"
            },
            children: [(0, EY.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${pq.h} ${pq.h}`,
              children: [BY.map((YY => (0, EY.jsx)("path", {
                d: (0, pq.p)(YY, bY, pq.c, pq.d, pq.e),
                className: tY()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: YY === lY
                }),
                "aria-label": HY(YY)
              }, YY))), (0, EY.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: pq.c,
                cy: pq.c,
                r: pq.e
              }), (0, EY.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: pq.c,
                cy: pq.c,
                r: pq.d
              }), null !== lY && (0, EY.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, pq.p)(lY, bY, pq.c, pq.d, pq.e)
              })]
            }), BY.map((YY => {
              const QY = (0, pq.s)(YY, bY);
              return (0, EY.jsx)("div", {
                className: tY()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: YY === lY
                }),
                style: {
                  left: `calc(50% + ${pq.b*Math.cos(QY)}rem)`,
                  top: `calc(50% + ${pq.b*Math.sin(QY)}rem)`
                },
                "aria-hidden": !0,
                children: vY(YY)
              }, YY)
            })), (0, EY.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: qY
            })]
          })
        })
      },
      Cq = Vv.e.length,
      oq = () => {
        const {
          t: YY
        } = (0, HY.B)(), QY = Zq("chat", Ob.p), bY = (0, Lv.n)();
        return (0, FH.e)(Ob.m, (() => {
          QY.open || (0, Vq.g)() || (0, yq.o)() || "inGame" !== VY.d.get("gameState") || (0, Vb.w)() || !(0, ib.d)() || QY.show()
        })), (0, FH.e)(Ob.f, (YY => {
          QY.open && QY.aim(YY, Cq)
        })), (0, FH.e)(Ob.i, (() => {
          var YY;
          if (!QY.open) return;
          const lY = QY.pickedRef.current;
          null !== lY ? Vv.f.claim(performance.now()) && (QY.close(), null === (YY = (0, ib.d)()) || void 0 === YY || YY.sendLine(bY[lY])) : QY.close()
        })), (0, FH.e)(Ob.g, QY.close), QY.open ? (0, EY.jsx)(fq, {
          className: "QuickChatWheel",
          slotCount: Cq,
          picked: QY.picked,
          slotLabel: YY => bY[YY],
          renderSlot: YY => bY[YY],
          centre: null !== QY.picked ? bY[QY.picked] : YY("controller:quickChatPick")
        }) : null
      },
      Fq = () => {
        const {
          t: YY
        } = (0, HY.B)(), QY = Zq("actionButton", yq.q), [bY, lY] = (0, OY.useState)([]);
        if ((0, FH.e)(yq.k, (YY => {
            QY.open || (0, Vq.g)() || (0, Ob.c)() || "inGame" !== VY.d.get("gameState") || (0, Vb.w)() || (lY(YY), QY.show())
          })), (0, FH.e)(yq.d, (YY => {
            QY.open && QY.aim(YY, bY.length)
          })), (0, FH.e)(yq.g, (() => {
            if (!QY.open) return;
            const YY = QY.pickedRef.current;
            QY.close(), null !== YY && yY.n.Rp(yq.n, bY[YY])
          })), (0, FH.e)(yq.e, QY.close), !QY.open) return null;
        const vY = null !== QY.picked ? bY[QY.picked] : null;
        return (0, EY.jsx)(fq, {
          className: "ActionWheel",
          slotCount: bY.length,
          picked: QY.picked,
          slotLabel: QY => {
            const lY = bY[QY];
            return "reload" === lY.kind ? YY("controller:gameplayReload") : "customButton" === lY.kind ? lY.description || lY.icon : "touchButton" === lY.kind && "string" === typeof lY.label ? lY.label : ""
          },
          renderSlot: YY => (0, EY.jsx)(mH, {
            action: bY[YY]
          }),
          centre: vY ? (0, EY.jsx)(mH, {
            action: vY
          }) : YY("controller:actionWheelPick")
        })
      };
    var xq = bY(105);
    const Kq = () => ((0, OY.useEffect)((() => {
        var YY, QY;
        const bY = (0, KY.g)(document.getElementById("root")),
          lY = (0, CY.g)(),
          HY = (() => {
            const YY = [yY.n.subscribe(QH.f, (() => {
                vH("blockBreak")
              })), yY.n.subscribe("damagedByOtherPlayer", (0, YH.h)((() => {
                vH("damage")
              }))), yY.n.subscribe("yourAttackHit", (0, YH.h)((YY => {
                let {
                  hitSelf: QY
                } = YY;
                QY || vH("hit")
              })))],
              QY = qY.d.onActivePadChanged((YY => {
                YY && vH("connect")
              }));
            return () => {
              for (const QY of YY) yY.n.unsubscribe(QY);
              QY()
            }
          })(),
          vY = (() => {
            const YY = new ZH({
              getVisitId: pH.getVisitSessionId,
              peekVisitId: pH.peekVisitSessionId,
              readReportedVisitId: () => {
                const YY = yH.m.getItem(fH);
                return "string" === typeof YY ? YY : null
              },
              writeReportedVisitId: YY => {
                yH.m.setItem(fH, YY)
              },
              isPadActive: CY.l,
              getPadFamily: () => {
                var YY, QY;
                return null !== (YY = null === (QY = qY.d.getActivePad()) || void 0 === QY ? void 0 : QY.family) && void 0 !== YY ? YY : null
              },
              canReport: BH.isBloxdGa4Ready,
              getInputType: VH.c,
              HZ: BH.logControllerUsedToGtag
            });
            let QY = 0,
              bY = null;
            const lY = HY => {
                null === bY && ("notReady" !== YY.check(HY) || null !== bY || QY >= 20 || (QY++, bY = setTimeout((() => {
                  bY = null, lY(!1)
                }), 3e3)))
              },
              HY = yY.n.subscribe("appManagerUpdated|activeInputDevice", (() => {
                lY(!0)
              })),
              vY = (0, pH.onVisitStarted)((() => {
                QY = 0, lY(!0)
              }));
            return () => {
              yY.n.unsubscribe(HY), vY(), null !== bY && clearTimeout(bY)
            }
          })(),
          BY = qY.d.onFrame(((YY, QY, bY) => {
            const lY = (0, CY.n)(YY, bY);
            ZY.e.dispatch(YY, QY, lY)
          }));
        let pY = null !== (YY = null === (QY = qY.d.getActivePad()) || void 0 === QY ? void 0 : QY.family) && void 0 !== YY ? YY : null;
        const oY = qY.d.onActivePadChanged((YY => {
            var QY, bY;
            (ZY.e.reset(), (0, CY.q)(), yY.n.Rp(qY.c, YY), (null !== (QY = null === YY || void 0 === YY ? void 0 : YY.family) && void 0 !== QY ? QY : null) !== pY) && (pY = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.family) && void 0 !== bY ? bY : null, yY.n.Rp(fY.c, (0, fY.j)()));
            !YY && (0, CY.l)() && (0, CY.t)(VY.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          FY = () => {
            "visible" !== document.visibilityState && ZY.e.clear()
          },
          xY = () => {
            ZY.e.clear()
          };
        document.addEventListener("visibilitychange", FY), window.addEventListener("blur", xY), qY.d.start(), (0, qH.j)();
        const eY = null;
        return () => {
          bY(), lY(), HY(), vY(), BY(), oY(), document.removeEventListener("visibilitychange", FY), window.removeEventListener("blur", xY), qY.d.stop(), null === eY || void 0 === eY || eY()
        }
      }), []), (0, EY.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, EY.jsx)(dH, {}), (0, EY.jsx)(EH, {}), (0, EY.jsx)(UH, {}), (0, EY.jsx)(gv, {}), (0, EY.jsx)(Bq, {}), (0, EY.jsx)(oq, {}), (0, EY.jsx)(Fq, {})]
      })),
      eq = () => xq.featureFlags.useControllerSupport ? (0, EY.jsx)(Kq, {}) : null;
    var Dq = bY(11291),
      Gq = bY(11978);
    const Aq = new Set(qH.i),
      Lq = YY => `${Gq.f}${(0,fY.l)()}/${YY}`,
      mq = YY => {
        if (!(0, Gq.e)(YY)) return null;
        const [QY, bY] = YY.slice(Gq.f.length).split("/");
        return (0, Dq.f)(QY) && Aq.has(bY) ? (0, qH.e)(QY, bY) : null
      };
    var Pq = bY(11987);
    const rq = () => {
        const {
          t: YY
        } = (0, HY.B)(), QY = (0, CY.v)(), {
          gameState: bY,
          isUiHidden: lY
        } = (0, VY.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: vY,
          sneakMode: qY
        } = (0, fY.r)(), [BY, yY] = (0, OY.useState)(Pq.d);
        return (0, FH.e)(wH.r, yY), QY && !lY && "inGame" === bY && BY ? (0, EY.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!vY && (0, EY.jsx)(AH, {
            glyph: (0, pY.h)("toggle" === qY ? "sneak" : "sneakToggle")
          }), (0, EY.jsx)("span", {
            children: YY("controller:gameplaySneaking")
          })]
        }) : null
      },
      jq = 12,
      cq = YY => {
        let {
          trigger: QY,
          className: bY,
          children: lY
        } = YY;
        const HY = (0, OY.useRef)(null);
        return (0, OY.useEffect)((() => {
          let YY = 0;
          const bY = cY(QY, "y"),
            lY = () => {
              YY = requestAnimationFrame(lY);
              const vY = HY.current;
              if (!vY || null === QY || void 0 === QY || !QY.isConnected) return;
              const {
                left: qY,
                top: BY
              } = function(YY, QY, bY) {
                let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const vY = YY.left + YY.width / 2,
                  qY = Math.max(jq, bY.width - jq - QY.width),
                  BY = Math.min(Math.max(vY - QY.width / 2, jq), qY),
                  VY = bY.height - lY;
                let yY = 0,
                  pY = VY;
                if (HY) {
                  const YY = Math.max(0, HY.top),
                    lY = Math.min(VY, HY.bottom);
                  lY - YY >= Math.max(bY.height / 2, QY.height + 24) && (yY = YY, pY = lY)
                }
                const ZY = YY.top + YY.height / 2 < (yY + pY) / 2 ? pY - jq - QY.height : yY + jq;
                return {
                  left: BY,
                  top: Math.max(jq, ZY)
                }
              }(QY.getBoundingClientRect(), {
                width: vY.offsetWidth,
                height: vY.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Uv)) || 0, null !== bY && void 0 !== bY && bY.isConnected ? bY.getBoundingClientRect() : null);
              vY.style.transform = `translate3d(${Math.round(qY)}px, ${Math.round(BY)}px, 0)`, vY.style.visibility = "visible"
            };
          return lY(), () => {
            cancelAnimationFrame(YY)
          }
        }), [QY]), (0, EY.jsx)("div", {
          ref: HY,
          className: bY,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: lY
        })
      };
    var hq = bY(1813),
      wq = bY(11995),
      dq = bY(1900),
      gq = bY(4210),
      zq = bY(12001),
      iq = bY(12006);
    const uq = {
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
      Oq = () => {
        const {
          t: YY
        } = (0, HY.B)(), QY = (0, CY.v)(), bY = (0, wq.d)(), lY = (0, OH.k)("_tasks"), vY = (0, OH.k)("_availableLeaderboards");
        if (!QY) return null;
        const qY = (YY => {
          let {
            hasShop: QY,
            hasTasksOrLeaderboards: bY,
            canInvite: lY
          } = YY;
          const HY = [];
          return QY && HY.push("shop"), bY && HY.push("tasks"), lY && HY.push("invite"), HY.push("leave"), HY
        })({
          hasShop: bY,
          hasTasksOrLeaderboards: !(!lY && !vY),
          canInvite: (0, gq.e)()
        });
        return (0, EY.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: qY.map((QY => {
            const {
              icon: bY,
              labelKey: lY
            } = uq[QY], HY = "leave" === QY ? dq.R : dq.e;
            return (0, EY.jsx)(HY, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (YY => {
                  switch (YY) {
                    case "shop":
                      return yY.n.Rp(iq.j), void yb.c.openPage(Bb.n.SHOP);
                    case "tasks":
                      return void yb.c.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, gq.h)();
                    case "leave":
                      (0, zq.e)()
                  }
                })(QY)
              },
              children: (0, EY.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, EY.jsx)(hq.e, {
                  name: bY
                }), (0, EY.jsx)("span", {
                  children: YY(lY)
                })]
              })
            }, QY)
          }))
        })
      };
    var Wq = bY(2520);
    const tq = oY.A,
      Eq = ["forward", "backward", "left", "right", "sprint"],
      Uq = YY => YY.ctrlKey || YY.altKey || "Alt" === YY.key || "ArrowUp" === YY.key || "ArrowDown" === YY.key || "Tab" === YY.code || "/" === YY.key || "Slash" === YY.code;
    class Nq {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(oY.Y).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(YY) {
        this.armed = YY
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || QY ? !YY.repeat && this.swallowedKeys.delete(YY.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(YY.code),
          continues: !1
        } : "Escape" === YY.key || YY.repeat && !this.swallowedKeys.has(YY.code) ? {
          swallow: !1,
          continues: !1
        } : bY ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(YY.code), {
          swallow: !0,
          continues: (0, CY.i)(YY)
        })
      }
      onKeyUp(YY) {
        return this.swallowedKeys.delete(YY.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const HY = (0, oY.v)(YY.values, this.previousHeld),
          vY = null === bY ? -1 : (0, oY.o)(bY),
          qY = vY >= 0 && HY[vY] && !this.previousHeld[vY],
          BY = HY.some(((YY, QY) => YY && !this.previousHeld[QY] && QY !== vY)),
          VY = Math.hypot(YY.leftStick.x, YY.leftStick.y) >= tq,
          yY = Math.hypot(YY.rightStick.x, YY.rightStick.y) >= tq,
          pY = VY && !this.leftStickWasPressed || yY && !this.rightStickWasPressed;
        this.previousHeld = HY, this.leftStickWasPressed = VY, this.rightStickWasPressed = yY;
        let ZY = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, ZY = !0);
        const fY = !QY && qY && !lY,
          CY = !fY && this.armed && !QY && (BY || pY);
        return (fY || CY) && (this.consumeNextFrame = !0, this.consumeAfterContinue = CY, ZY = !0), {
          continues: CY,
          back: fY,
          consumeHeld: ZY
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Iq = new Set([...Wq.j, ...Wq.F]),
      sq = YY => ((YY, QY, bY) => {
        const lY = Object.keys(QY).filter((lY => !bY.has(lY) && QY[lY].includes(YY)));
        return lY.length > 0 && lY.every((YY => Eq.includes(YY)))
      })(YY, Wq.v, Iq),
      nq = (YY, QY, bY) => {
        const lY = new Nq,
          HY = YY => {
            if (!YY.isTrusted) return;
            const {
              swallow: bY,
              continues: HY
            } = lY.onKeyDown(YY, !(0, CY.z)(YY) || (0, kl.j)() || (0, Vb.w)(), sq(YY.code));
            bY && (YY.stopImmediatePropagation(), Uq(YY) && YY.preventDefault()), HY && ((0, CY.t)("keyboardMouse"), QY())
          },
          vY = YY => {
            YY.isTrusted && lY.onKeyUp(YY) && (YY.stopImmediatePropagation(), Uq(YY) && YY.preventDefault())
          },
          BY = () => {
            lY.forgetKeys()
          };
        window.addEventListener("keydown", HY, !0), window.addEventListener("keyup", vY, !0), window.addEventListener("blur", BY);
        const VY = qY.d.onFrame((YY => {
            const HY = ZY.e.getActiveConsumerName(),
              vY = bY(),
              qY = vY ? (0, pY.h)("menuBack") : null,
              BY = null !== HY && "gameplay" !== HY,
              {
                continues: VY,
                back: yY,
                consumeHeld: oY
              } = lY.onPadFrame(YY, BY, qY, (0, CY.m)(YY));
            if (oY) {
              const YY = (0, fY.j)().swapSticks ? "right" : "left";
              ZY.e.consumeAllHeld(lY.consumeLeavesMoveStick() ? YY : null)
            }
            yY ? null === vY || void 0 === vY || vY() : VY && QY()
          })),
          yY = (0, kl.m)(`pressToContinue:${YY}`, (() => lY.blocksGameplay()));
        return {
          setArmed: YY => {
            lY.setArmed(YY)
          },
          dispose: () => {
            window.removeEventListener("keydown", HY, !0), window.removeEventListener("keyup", vY, !0), window.removeEventListener("blur", BY), VY(), yY()
          }
        }
      };
    var Mq = bY(9493),
      aq = bY(6066),
      Xq = bY(5223),
      Tq = bY(11297);
    const Rq = YY => {
        let {
          text: QY
        } = YY;
        return (0, EY.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: QY
        })
      },
      Sq = YY => {
        let {
          label: QY,
          hint: bY,
          options: lY,
          value: vY,
          onChange: qY
        } = YY;
        const {
          t: BY
        } = (0, HY.B)();
        return (0, EY.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, EY.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, EY.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, EY.jsx)("div", {
                className: "SliderText",
                children: QY
              }), bY && (0, EY.jsx)("div", {
                className: "ControllerSettingsHint",
                children: bY
              })]
            }), (0, EY.jsx)(Xq.d, {
              options: lY.map((YY => ({
                label: "label" in YY ? YY.label : BY(YY.labelKey),
                value: YY.value
              }))),
              value: vY,
              onChange: YY => {
                qY(YY.value)
              }
            })]
          })
        })
      },
      Jq = YY => {
        let {
          settingKey: QY,
          label: bY,
          range: lY,
          format: HY
        } = YY;
        const vY = (0, fY.r)();
        return (0, EY.jsx)(Mq.k, {
          name: bY,
          min: lY.min,
          max: lY.max,
          step: lY.step,
          padStep: lY.step,
          initValue: vY[QY],
          format: HY,
          onChange: YY => {
            (0, fY.n)({
              [QY]: (0, Tq.y)(YY, lY)
            })
          }
        })
      };
    var kq = bY(12011),
      YB = bY(12020);
    const QB = YY => YY instanceof DOMException && ("SecurityError" === YY.name || "NotAllowedError" === YY.name),
      bB = YY => {
        const [QY] = [...YY.controllers].sort(((YY, QY) => YB.p[YY] - YB.p[QY]));
        return YB.m[QY]
      },
      lB = YY => {
        (0, kq.e)().allowPhoneMotion().catch((QY => {
          YY && QB(QY) ? YY() : console.warn("Could not enable the motion sensor", QY)
        }))
      },
      HB = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      vB = YY => {
        let {
          status: QY
        } = YY;
        const {
          t: bY
        } = (0, HY.B)(), [lY, vY] = (0, OY.useState)(null), qY = `${QY.controllers.join(",")}|${QY.phoneMotion}`;
        (0, OY.useEffect)((() => {
          vY(null)
        }), [qY]);
        const BY = () => {
          (0, kq.e)().connectController().then((YY => {
            vY(YY > 0 ? "openFailed" : null)
          })).catch((YY => {
            QB(YY) ? vY("needsClick") : console.warn("Could not connect motion controller", YY)
          }))
        };
        if (QY.hidSupported) {
          let YY = bY("controller:settingsGyroConnectHint");
          return "needsClick" === lY ? YY = bY("controller:settingsGyroConnectNeedsClick") : "openFailed" === lY ? YY = bY("controller:settingsGyroOpenFailed") : QY.controllers.length > 0 && (YY = bY("controller:settingsGyroConnected", {
            name: bB(QY)
          })), (0, EY.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, EY.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, EY.jsx)("div", {
                className: "ControllerSettingsHint",
                children: YY
              }), (0, EY.jsx)(dq.e, {
                onClick: BY,
                children: bY("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === QY.phoneMotion) return (0, EY.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, EY.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === lY && (0, EY.jsx)("div", {
              className: "ControllerSettingsHint",
              children: bY("controller:settingsGyroAllowNeedsTap")
            }), (0, EY.jsx)(dq.e, {
              onClick: () => {
                lB((() => {
                  vY("needsTap")
                }))
              },
              children: bY("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const VY = HB[QY.phoneMotion];
        return VY ? (0, EY.jsx)("div", {
          className: "ControllerSettingsHint",
          children: bY(VY)
        }) : null
      },
      qB = () => {
        const {
          t: YY
        } = (0, HY.B)(), QY = (0, fY.r)(), bY = (0, kq.h)(), lY = (0, CY.x)(), vY = !bY.hidSupported && bY.phoneSupported && !bY.padConnected, qY = (bY.hidSupported || bY.phoneSupported) && !vY, BY = (0, pY.h)("pause");
        return (0, EY.jsxs)(EY.Fragment, {
          children: [(0, EY.jsx)(Rq, {
            text: YY("controller:settingsGyro")
          }), vY && (0, EY.jsx)("div", {
            className: "ControllerSettingsHint",
            children: YY("controller:settingsGyroPhoneNeedsController")
          }), !qY && !vY && (0, EY.jsx)("div", {
            className: "ControllerSettingsHint",
            children: YY(bY.hidBlocked || bY.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), qY && (0, EY.jsx)(Mq.c, {
            label: YY(bY.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: QY.gyroAiming,
            onClick: YY => {
              var QY, bY;
              (0, fY.n)({
                gyroAiming: YY
              });
              const lY = null === (QY = null === (bY = navigator.userActivation) || void 0 === bY ? void 0 : bY.isActive) || void 0 === QY || QY;
              if (!YY || !lY) return;
              const HY = (0, kq.e)(),
                vY = HY.getStatus();
              vY.hidSupported ? HY.connectControllerIfNoneGranted().catch((YY => {
                console.warn("Motion controller picker unavailable", YY)
              })) : "needsPermission" === vY.phoneMotion && lB()
            },
            circleInfoText: YY(bY.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), qY && bY.hidSupported && (0, EY.jsx)("div", {
            className: "ControllerSettingsHint",
            children: YY("controller:settingsGyroSteamHint")
          }), qY && QY.gyroAiming && (0, EY.jsxs)(EY.Fragment, {
            children: [(0, EY.jsx)(vB, {
              status: bY
            }), (0, EY.jsx)(Jq, {
              settingKey: "gyroSensitivity",
              label: YY("controller:settingsGyroSensitivity"),
              range: Tq.T,
              format: Tq.N
            }), (0, EY.jsx)(Sq, {
              label: YY("controller:settingsGyroActivation"),
              hint: "aiming" === QY.gyroActivation && (0, EY.jsx)(aq.c, {
                text: YY("controller:settingsGyroAimingHint", {
                  button: aq.f
                }),
                glyph: (0, pY.h)("use")
              }),
              options: Tq.P,
              value: QY.gyroActivation,
              onChange: YY => {
                (0, fY.n)({
                  gyroActivation: YY
                })
              }
            }), "button" === QY.gyroActivation && (0, EY.jsx)(Sq, {
              label: YY("controller:settingsGyroButton"),
              hint: YY("controller:settingsGyroButtonHint"),
              options: Tq.t.filter((YY => YY !== BY || YY === QY.gyroButton)).map((YY => ({
                label: GH(lY, YY),
                value: YY
              }))),
              value: QY.gyroButton,
              onChange: YY => {
                (0, fY.n)({
                  gyroButton: YY
                })
              }
            })]
          })]
        })
      };
    var BB = bY(2116);
    const VB = () => {
      const {
        t: YY
      } = (0, HY.B)(), QY = (0, fY.r)(), bY = (0, CY.x)();
      return (0, EY.jsxs)(EY.Fragment, {
        children: [(0, EY.jsx)(Rq, {
          text: YY("controller:settingsAccessibility")
        }), (0, EY.jsx)(Mq.c, {
          label: YY("controller:settingsSwapConfirmBack"),
          checked: (0, pY.G)(QY.swapConfirmBack, bY),
          onClick: YY => {
            (0, fY.n)({
              swapConfirmBack: YY === (0, pY.G)(null, bY) ? null : YY
            }), BB.j.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: YY("controller:settingsSwapConfirmBackInfo")
        }), (0, EY.jsx)(Sq, {
          label: YY("controller:settingsButtonRepeat"),
          hint: YY("controller:settingsButtonRepeatHint"),
          options: Tq.q,
          value: QY.buttonRepeat,
          onChange: YY => {
            (0, fY.n)({
              buttonRepeat: YY
            })
          }
        }), (0, EY.jsx)(Sq, {
          label: YY("controller:settingsTapHoldTime"),
          hint: YY("controller:settingsTapHoldTimeHint"),
          options: Tq.wb,
          value: QY.tapHoldTime,
          onChange: YY => {
            (0, fY.n)({
              tapHoldTime: YY
            })
          }
        }), (0, EY.jsx)(Sq, {
          label: YY("controller:settingsEmoteButton"),
          hint: YY("wheel" === QY.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Tq.I,
          value: QY.emoteButton,
          onChange: YY => {
            (0, fY.n)({
              emoteButton: YY
            })
          }
        }), (0, EY.jsx)(Sq, {
          label: YY("controller:settingsAttackMode"),
          hint: YY("toggle" === QY.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Tq.p,
          value: QY.attackMode,
          onChange: YY => {
            (0, fY.n)({
              attackMode: YY
            })
          }
        }), (0, EY.jsx)(Mq.c, {
          label: YY("controller:settingsLargePointer"),
          checked: QY.largePointer,
          onClick: YY => {
            (0, fY.n)({
              largePointer: YY
            })
          },
          circleInfoText: YY("controller:settingsLargePointerInfo")
        })]
      })
    };
    var yB = bY(12027);
    const pB = new class {
        constructor(YY) {
          this.router = YY, this.current = null
        }
        claim(YY, QY) {
          const bY = this.current;
          bY && (this.current = null, bY.release(), bY.onTakenOver());
          const lY = this.router.register({
              ...YY,
              name: "capture"
            }),
            HY = {
              release: lY,
              onTakenOver: QY
            };
          return this.current = HY, () => {
            this.current === HY && (this.current = null), lY()
          }
        }
      }(ZY.e),
      ZB = YY => {
        (0, OY.useEffect)((() => {
          if (!YY) return;
          const QY = YY();
          let bY = !1;
          const lY = () => {
              bY || (bY = !0, QY.onEnd())
            },
            HY = pB.claim({
              isActive: () => !bY,
              onFrame: YY => {
                QY.onFrame(YY, lY)
              }
            }, lY),
            vY = void 0 === QY.timeoutMs ? void 0 : window.setTimeout(lY, QY.timeoutMs),
            qY = YY => {
              "Escape" === YY.key && (YY.preventDefault(), YY.stopPropagation(), lY())
            };
          return window.addEventListener("keydown", qY, !0), () => {
            bY = !0, HY(), window.clearTimeout(vY), window.removeEventListener("keydown", qY, !0)
          }
        }), [YY])
      },
      fB = YY => {
        let {
          row: QY,
          capturing: bY,
          onCapture: lY,
          holdFillRef: vY,
          onRebind: qY,
          swapped: BY
        } = YY;
        const {
          t: VY
        } = (0, HY.B)();
        if ("fixed" === QY.kind) return (0, EY.jsx)(Pv.c, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, EY.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, EY.jsx)("div", {
              className: "ControlName",
              children: VY(QY.labelKey)
            }), (0, EY.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, EY.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, EY.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, EY.jsx)(AH, {
                    glyph: "move" === QY.stick ? (0, pY.q)() : (0, pY.o)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: yY
        } = QY, ZY = (0, pY.h)(yY), fY = (0, pY.j)(yY), CY = ZY !== fY && (0, pY.b)(yY, fY);
        return (0, EY.jsxs)(Pv.c, {
          level: 2,
          surface: "panel",
          className: tY()("ControlRow PadControlRow", {
            Capturing: bY
          }),
          children: [(0, EY.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, EY.jsx)("div", {
              className: "ControlName",
              children: VY(Tq.i[yY])
            }), (0, EY.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!bY && (0, EY.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, EY.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    lY(yY)
                  },
                  children: (0, EY.jsx)(AH, {
                    glyph: ZY
                  })
                }), CY && (0, EY.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: VY("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    qY(yY, fY)
                  },
                  children: (0, EY.jsx)(hq.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), bY && (0, EY.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, EY.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, EY.jsx)("span", {
                    children: VY("controller:settingsCapturePrompt")
                  }), (0, EY.jsx)("div", {
                    ref: vY,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, EY.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    lY(null)
                  },
                  children: "\xd7"
                })]
              }), bY && (0, EY.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, EY.jsx)(aq.c, {
                  text: VY((0, pY.b)(yY, (0, pY.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: aq.f
                  }),
                  glyph: (0, pY.h)("menuBack")
                })
              })]
            })]
          }), BY.map((YY => (0, EY.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, EY.jsx)(aq.c, {
              text: VY("controller:settingsSwapNotice", {
                action: VY(Tq.i[YY]),
                button: aq.f
              }),
              glyph: (0, pY.h)(YY)
            })
          }, YY))), bY && (0, EY.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Tq.u}ms`
            }
          })]
        })
      },
      CB = [],
      oB = YY => {
        let {
          layoutSetting: QY
        } = YY;
        const {
          t: bY
        } = (0, HY.B)(), lY = (0, fY.r)();
        (0, CY.x)();
        const vY = (0, OY.useRef)(null),
          [qY, BY] = (0, OY.useState)(null),
          VY = (0, OY.useCallback)(((YY, QY) => {
            const bY = (0, fY.j)().bindings;
            (0, pY.C)(YY, QY);
            const lY = (0, pY.t)(bY, YY);
            BY(lY.length > 0 ? {
              action: YY,
              swapped: lY
            } : null)
          }), []),
          [yY, FY] = ((YY, QY) => {
            const [bY, lY] = (0, OY.useState)(null), HY = (0, OY.useMemo)((() => bY ? () => {
              const HY = (0, pY.h)("menuBack"),
                vY = new Tq.d(HY, (0, pY.h)("menuConfirm"), (YY => (0, pY.b)(bY, YY)));
              return {
                onFrame: (lY, qY) => {
                  var BY;
                  const VY = lY.frame.timestampMs,
                    yY = vY.update({
                      ...lY,
                      isDown: YY => (0, oY.K)(lY.frame.values, YY)
                    }, VY);
                  null === (BY = YY.current) || void 0 === BY || BY.style.setProperty("width", 100 * vY.getBindHoldProgress(VY) + "%"), yY && ("bind" === yY.kind ? (ZY.e.consumeButton(yY.button), QY(bY, yY.button)) : ZY.e.consumeButton(HY), qY())
                },
                onEnd: () => {
                  lY(null)
                },
                timeoutMs: Tq.u
              }
            } : null), [bY, YY, QY]);
            return ZB(HY), [bY, lY]
          })(vY, VY),
          xY = YY => {
            YY && BY(null), FY(YY)
          };
        (0, OY.useEffect)((() => {
          if (!qY) return;
          const YY = window.setTimeout((() => {
            BY(null)
          }), Tq.sb);
          return () => {
            window.clearTimeout(YY)
          }
        }), [qY]);
        const KY = !lY.swapSticks && 0 === Object.keys(lY.bindings).length;
        return (0, EY.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, EY.jsx)("div", {
            className: "SliderText",
            children: bY("controller:settingsRemap")
          }), (0, EY.jsx)("div", {
            className: "ControllerSettingsHint",
            children: bY("controller:settingsRemapHint")
          }), (0, EY.jsx)(dq.R, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: KY,
            onClick: () => {
              xY(null), BY(null), (0, pY.E)()
            },
            children: bY("controller:settingsResetAll")
          }), QY, Tq.mb.map(((YY, QY) => (0, EY.jsx)(yB.d, {
            title: bY(YY.titleKey),
            defaultOpen: 0 === QY,
            children: YY.rows.map((YY => (0, EY.jsx)(fB, {
              row: YY,
              capturing: "action" === YY.kind && YY.action === yY,
              onCapture: xY,
              holdFillRef: vY,
              onRebind: VY,
              swapped: "action" === YY.kind && (null === qY || void 0 === qY ? void 0 : qY.action) === YY.action ? qY.swapped : CB
            }, "action" === YY.kind ? YY.action : YY.labelKey)))
          }, YY.titleKey)))]
        })
      },
      FB = YY => {
        let {
          deadzone: QY,
          dotRef: bY,
          labelKey: lY
        } = YY;
        const {
          t: vY
        } = (0, HY.B)();
        return (0, EY.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, EY.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, EY.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * QY + "%",
                height: 100 * QY + "%"
              }
            }), (0, EY.jsx)("div", {
              ref: bY,
              className: "ControllerTesterDot"
            })]
          }), (0, EY.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: vY(lY)
          })]
        })
      },
      xB = (YY, QY, bY, lY) => {
        var HY;
        YY && (YY.style.left = 50 + 50 * Math.max(-1, Math.min(1, QY.x)) + "%", YY.style.top = 50 + 50 * Math.max(-1, Math.min(1, QY.y)) + "%", null === (HY = YY.parentElement) || void 0 === HY || HY.classList.toggle("Active", lY || Math.hypot(QY.x, QY.y) > bY))
      },
      KB = YY => {
        const QY = {
            deadzone: YY.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          bY = {
            deadzone: YY.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return YY.swapSticks ? {
          left: bY,
          right: QY
        } : {
          left: QY,
          right: bY
        }
      },
      eB = () => {
        const {
          t: YY
        } = (0, HY.B)(), QY = (() => {
          const [YY, QY] = (0, OY.useState)((() => qY.d.getActivePad()));
          return (0, FH.e)(qY.c, (() => {
            QY(qY.d.getActivePad())
          })), YY
        })(), bY = KB((0, fY.r)()), lY = (0, OY.useRef)(null), vY = (0, OY.useRef)(null), BY = (0, OY.useRef)([]), VY = (0, OY.useRef)(null), yY = (0, OY.useRef)(null), [CY, FY] = (YY => {
          const [QY, bY] = (0, OY.useState)(!1), lY = (0, OY.useMemo)((() => QY ? () => {
            const QY = (0, pY.h)("menuBack"),
              lY = new Tq.f;
            return {
              onFrame: (bY, HY) => {
                var vY;
                const qY = lY.update({
                  pressed: bY.wasPressed(QY),
                  held: bY.isHeld(QY)
                }, bY.frame.timestampMs);
                null === (vY = YY.current) || void 0 === vY || vY.style.setProperty("width", 100 * qY + "%"), qY >= 1 && (ZY.e.consumeButton(QY), HY())
              },
              onEnd: () => {
                bY(!1)
              }
            }
          } : null), [QY, YY]);
          return ZB(lY), [QY, bY]
        })(vY);
        (0, OY.useEffect)((() => {
          const YY = YY => {
            for (const bY of oY.Z) {
              const QY = (0, oY.o)(bY),
                lY = BY.current[QY];
              if (!lY) continue;
              const HY = YY.values[QY];
              lY.classList.toggle("Pressed", HY >= oY.A), (0, oY.O)(QY) && lY.style.setProperty("--trigger-fill", `${Math.round(100*HY)}%`)
            }
            const QY = KB((0, fY.j)());
            xB(VY.current, YY.leftStick, QY.left.deadzone, YY.values[(0, oY.o)("LS")] >= oY.A), xB(yY.current, YY.rightStick, QY.right.deadzone, YY.values[(0, oY.o)("RS")] >= oY.A)
          };
          return QY || YY((0, oY.y)()), qY.d.onFrame(YY)
        }), [QY]), (0, OY.useEffect)((() => {
          QY || FY(!1)
        }), [QY, FY]), (0, OY.useEffect)((() => {
          var YY;
          CY && (null === (YY = lY.current) || void 0 === YY || YY.scrollIntoView({
            block: "nearest"
          }))
        }), [CY]);
        const xY = Tq.jb.find((YY => YY.value === (null === QY || void 0 === QY ? void 0 : QY.family)));
        return (0, EY.jsxs)("div", {
          ref: lY,
          className: tY()("SettingBox ControllerTester", {
            Testing: CY
          }),
          children: [(0, EY.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, EY.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [QY && (0, EY.jsx)("div", {
                children: YY("controller:settingsTesterFamily", {
                  family: xY ? YY(xY.labelKey) : QY.family
                })
              }), QY && (0, EY.jsx)("div", {
                className: "ControllerTesterPadId",
                children: QY.id
              }), !QY && (0, EY.jsx)("div", {
                children: YY("controller:settingsTesterNoPad")
              })]
            }), (QY || CY) && (0, EY.jsx)(dq.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                FY(!CY)
              },
              children: YY(CY ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), QY && !CY && (0, EY.jsx)("div", {
            className: "ControllerSettingsHint",
            children: YY("controller:settingsTesterHint")
          }), CY && (0, EY.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, EY.jsx)(aq.c, {
              text: YY("controller:settingsTesterTesting", {
                button: aq.f
              }),
              glyph: (0, pY.h)("menuBack")
            }), (0, EY.jsx)("div", {
              ref: vY,
              className: "ControllerTesterExitFill"
            })]
          }), (0, EY.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, EY.jsx)(FB, {
              deadzone: bY.left.deadzone,
              dotRef: VY,
              labelKey: bY.left.labelKey
            }), (0, EY.jsx)("div", {
              className: "ControllerTesterButtons",
              children: oY.Z.map((YY => {
                const bY = (0, oY.o)(YY);
                return (0, EY.jsx)(Pv.c, {
                  level: 2,
                  ref: YY => {
                    BY.current[bY] = YY
                  },
                  className: (0, oY.O)(bY) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, EY.jsx)(AH, {
                    glyph: YY,
                    family: null === QY || void 0 === QY ? void 0 : QY.family
                  })
                }, YY)
              }))
            }), (0, EY.jsx)(FB, {
              deadzone: bY.right.deadzone,
              dotRef: yY,
              labelKey: bY.right.labelKey
            })]
          })]
        })
      },
      DB = (0, OY.memo)((function() {
        const {
          t: YY
        } = (0, HY.B)(), QY = (0, fY.r)(), [bY, lY] = (0, OY.useState)(!1);
        return (0, OY.useEffect)((() => {
          if (!bY) return;
          const YY = window.setTimeout((() => {
            lY(!1)
          }), Tq.sb);
          return () => {
            window.clearTimeout(YY)
          }
        }), [bY]), (0, EY.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, EY.jsx)(Rq, {
            text: YY("controller:settingsLook")
          }), (0, EY.jsx)(Jq, {
            settingKey: "lookSensitivityX",
            label: YY("controller:settingsLookSensitivityX"),
            range: Tq.pb,
            format: Tq.O
          }), (0, EY.jsx)(Jq, {
            settingKey: "lookSensitivityY",
            label: YY("controller:settingsLookSensitivityY"),
            range: Tq.pb,
            format: Tq.O
          }), (0, EY.jsx)(Jq, {
            settingKey: "aimLookSensitivity",
            label: YY("controller:settingsAimLookSensitivity"),
            range: Tq.l,
            format: Tq.O
          }), (0, EY.jsx)(Sq, {
            label: YY("controller:settingsLookCurve"),
            hint: YY("controller:settingsLookCurveHint"),
            options: Tq.eb,
            value: QY.lookCurve,
            onChange: YY => {
              (0, fY.n)({
                lookCurve: YY
              })
            }
          }), (0, EY.jsx)(Mq.c, {
            label: YY("controller:settingsInvertLookX"),
            checked: QY.invertLookX,
            onClick: YY => {
              (0, fY.n)({
                invertLookX: YY
              })
            }
          }), (0, EY.jsx)(Mq.c, {
            label: YY("controller:settingsInvertLookY"),
            checked: QY.invertLookY,
            onClick: YY => {
              (0, fY.n)({
                invertLookY: YY
              })
            }
          }), (0, EY.jsx)(Jq, {
            settingKey: "lookDeadzone",
            label: YY("controller:settingsLookDeadzone"),
            range: Tq.E,
            format: Tq.L
          }), (0, EY.jsx)(qB, {}), (0, EY.jsx)(Rq, {
            text: YY("controller:settingsMovement")
          }), (0, EY.jsx)(Jq, {
            settingKey: "moveDeadzone",
            label: YY("controller:settingsMoveDeadzone"),
            range: Tq.E,
            format: Tq.L
          }), (0, EY.jsx)(Mq.c, {
            label: YY("controller:settingsAutoSprint"),
            checked: QY.autoSprint,
            onClick: YY => {
              (0, fY.n)({
                autoSprint: YY
              })
            },
            circleInfoText: YY("controller:settingsAutoSprintInfo")
          }), (0, EY.jsx)(Sq, {
            label: YY("controller:settingsSneak"),
            options: Tq.rb,
            value: QY.sneakMode,
            onChange: YY => {
              (0, fY.n)({
                sneakMode: YY
              })
            }
          }), (0, EY.jsx)(Rq, {
            text: YY("controller:settingsButtons")
          }), (0, EY.jsx)(Sq, {
            label: YY("controller:settingsPromptFamily"),
            options: Tq.jb,
            value: QY.promptFamily,
            onChange: YY => {
              (0, fY.n)({
                promptFamily: YY
              })
            }
          }), (0, EY.jsx)(Mq.c, {
            label: YY("controller:settingsHideButtonHints"),
            checked: QY.hideButtonHints,
            onClick: YY => {
              (0, fY.n)({
                hideButtonHints: YY
              })
            }
          }), (0, EY.jsx)(Mq.c, {
            label: YY("controller:settingsVibration"),
            checked: QY.vibration,
            onClick: YY => {
              (0, fY.n)({
                vibration: YY
              }), YY && vH("preview")
            }
          }), (0, EY.jsx)(Jq, {
            settingKey: "cursorSpeed",
            label: YY("controller:settingsCursorSpeed"),
            range: Tq.C,
            format: Tq.O
          }), (0, EY.jsx)(Mq.c, {
            label: YY("controller:settingsCursorMagnetism"),
            checked: QY.cursorMagnetism,
            onClick: YY => {
              (0, fY.n)({
                cursorMagnetism: YY
              })
            }
          }), (0, EY.jsx)(Mq.c, {
            label: YY("controller:settingsMenuBackToCategories"),
            checked: QY.menuBackToCategories,
            onClick: YY => {
              (0, fY.n)({
                menuBackToCategories: YY
              })
            }
          }), (0, EY.jsx)(oB, {
            layoutSetting: (0, EY.jsxs)(EY.Fragment, {
              children: [pY.d.map((bY => (0, EY.jsx)(Mq.c, {
                label: YY(Tq.Y[bY]),
                checked: (0, pY.z)(bY, QY),
                onClick: YY => {
                  lY(!(0, pY.J)(bY, YY))
                }
              }, bY))), bY && (0, EY.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: YY("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, EY.jsx)(VB, {}), (0, EY.jsx)(Rq, {
            text: YY("controller:settingsAlternatives")
          }), (0, EY.jsx)("div", {
            className: "ControllerSettingsHint",
            children: YY("controller:settingsAlternativesHint")
          }), (0, EY.jsx)(Sq, {
            label: YY("controller:settingsMenuNavigation"),
            hint: YY("controller:settingsMenuNavigationHint"),
            options: Tq.fb,
            value: QY.menuNavigation,
            onChange: YY => {
              (0, fY.n)({
                menuNavigation: YY
              })
            }
          }), (0, EY.jsx)(Sq, {
            label: YY("controller:settingsInventoryNavigation"),
            hint: YY("controller:settingsInventoryNavigationHint"),
            options: Tq.V,
            value: QY.inventoryNavigation,
            onChange: YY => {
              (0, fY.n)({
                inventoryNavigation: YY
              })
            }
          }), (0, EY.jsx)(Sq, {
            label: YY("controller:settingsQuickChat"),
            hint: YY("controller:settingsQuickChatHint"),
            options: Tq.kb,
            value: QY.quickChat,
            onChange: YY => {
              (0, fY.n)({
                quickChat: YY
              })
            }
          }), (0, EY.jsx)(Sq, {
            label: YY("controller:settingsLeaderboardButton"),
            hint: YY("controller:settingsLeaderboardButtonHint"),
            options: Tq.ab,
            value: QY.leaderboardButton,
            onChange: YY => {
              (0, fY.n)({
                leaderboardButton: YY
              })
            }
          }), (0, EY.jsx)(Rq, {
            text: YY("controller:settingsTester")
          }), (0, EY.jsx)(eB, {})]
        })
      }));
    (0, HY.b)(lY);
    for (const PB of (0, vY.n)()) PB.connected ? qY.d.handleConnectionEvent(PB) : qY.d.handleDisconnectionEvent(PB);
    const GB = () => null !== qY.d.getActivePad(),
      AB = () => Hb.getState(),
      LB = () => Hb.isSteppingSlots(),
      mB = (YY, QY) => {
        const bY = Jl.getFocused();
        Jl.isActive() && bY && YY.contains(bY) && Jl.setFocus(QY, {
          scroll: !1
        })
      }
  },
  11249: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY,
      e: () => yY
    });
    var lY = bY(1872),
      HY = bY(1867);
    const vY = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      qY = "28de",
      BY = new Set(["1205"]),
      VY = (YY, QY) => {
        const bY = (0, lY.c)(YY);
        if ((null === bY || void 0 === bY ? void 0 : bY.vendor) === qY) return BY.has(bY.product) ? "steamdeck" : "xbox";
        if (bY && vY[bY.vendor]) return vY[bY.vendor];
        if ((0, HY.b)(YY)) return "nintendo";
        const VY = `${YY} ${null!==QY&&void 0!==QY?QY:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(VY) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(VY) ? "nintendo" : /steam deck/.test(VY) ? "steamdeck" : "xbox"
      },
      yY = YY => {
        var QY;
        return (null === (QY = (0, lY.c)(YY)) || void 0 === QY ? void 0 : QY.vendor) === qY
      }
  },
  11308: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => yY,
      g: () => BY
    });
    var lY = bY(11243);
    const HY = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      vY = new Set(["capture", "gameplay"]),
      qY = ["Up", "Down", "Left", "Right"],
      BY = YY => qY.includes(YY),
      VY = .25;
    const yY = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(lY.Y).fill(!1), this.previousHeld = new Array(lY.Y).fill(!1), this.consumedButtons = new Array(lY.Y).fill(!1), this.suppressedReleases = new Array(lY.Y).fill(!1), this.wakeOwned = new Array(lY.Y).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, lY.y)()
      }
      register(YY) {
        return this.consumers.has(YY.name) && console.warn(`Controller consumer "${YY.name}" registered twice; the newer one replaces it.`), this.consumers.set(YY.name, YY), () => {
          var QY;
          this.consumers.get(YY.name) === YY && (this.activeName === YY.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (QY = this.peek) || void 0 === QY ? void 0 : QY.over) === YY.name && (this.peek = null), this.consumers.delete(YY.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(YY) {
        return this.held[(0, lY.o)(YY)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(lY.Y).fill(!1), this.previousHeld = new Array(lY.Y).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, lY.y)()
      }
      dispatch(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = YY, this.previousHeld = this.held, this.held = (0, lY.v)(YY.values, this.previousHeld);
        for (let vY = 0; vY < lY.Y; vY++) this.suppressedReleases[vY] = !this.held[vY] && this.consumedButtons[vY], this.held[vY] || (this.consumedButtons[vY] = !1), this.wakeOwned[vY] && (this.held[vY] ? (this.consumedButtons[vY] = !0, this.wakeOwned[vY] = !1) : YY.values[vY] < lY.V && (this.wakeOwned[vY] = !1));
        Math.hypot(YY.leftStick.x, YY.leftStick.y) < VY && (this.leftStickConsumed = !1), Math.hypot(YY.rightStick.x, YY.rightStick.y) < VY && (this.rightStickConsumed = !1);
        const HY = this.pickActive();
        if ((null === HY || void 0 === HY ? void 0 : HY.name) !== this.activeName) {
          var qY, BY, yY, pY, ZY, fY;
          const YY = this.activeName,
            QY = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            bY = null !== (qY = null === HY || void 0 === HY || null === (BY = HY.peek) || void 0 === BY ? void 0 : BY.call(HY)) && void 0 !== qY ? qY : null,
            vY = null === YY && !!bY && !(null === (yY = this.consumers.get(bY.over)) || void 0 === yY || !yY.onPeekFrame),
            VY = bY && (bY.over === YY || vY) ? bY : null,
            CY = null !== this.peek && this.peek.over === (null === HY || void 0 === HY ? void 0 : HY.name) ? this.peek : null;
          this.deactivateCurrent(null !== VY, null !== CY), this.activeName = null !== (pY = null === HY || void 0 === HY ? void 0 : HY.name) && void 0 !== pY ? pY : null, null === YY || this.handOffPending || this.consumeAllHeld();
          const oY = null === (ZY = null !== VY && void 0 !== VY ? VY : CY) || void 0 === ZY ? void 0 : ZY.stick;
          "left" === oY && QY.left ? this.leftStickConsumed = !1 : "right" === oY && QY.right && (this.rightStickConsumed = !1), this.peek = VY, HY || null === YY ? HY && (null === (fY = this.idleResume) || void 0 === fY ? void 0 : fY.name) === HY.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: YY,
            left: QY.left && this.leftStickConsumed,
            right: QY.right && this.rightStickConsumed
          }, HY && (this.idleResume = null);
          for (let HY = 0; HY < lY.Y; HY++) this.previousHeld[HY] && !this.held[HY] && (this.suppressedReleases[HY] = !0)
        }
        var CY, oY;
        (this.handOffPending = !1, HY) && (bY && !vY.has(HY.name) && this.consumeWakePress(HY), HY.onFrame(this.buildInput(YY, QY, bY)), this.peek && (null === (CY = this.consumers.get(this.peek.over)) || void 0 === CY || null === (oY = CY.onPeekFrame) || void 0 === oY || oY.call(CY, this.buildInput(YY, QY, !1, this.peek.stick))))
      }
      consumeWakePress(YY) {
        for (let HY = 0; HY < lY.Y; HY++) {
          var QY, bY;
          const vY = lY.Z[HY];
          (null !== (QY = null === (bY = YY.wakePressActs) || void 0 === bY ? void 0 : bY.call(YY, vY)) && void 0 !== QY ? QY : qY.includes(vY)) || (this.held[HY] ? this.consumedButtons[HY] = !0 : this.lastFrame.values[HY] >= lY.U && (this.wakeOwned[HY] = !0))
        }
      }
      pickActive() {
        for (const YY of HY) {
          const QY = this.consumers.get(YY);
          if (QY && QY.isActive()) return QY
        }
        return null
      }
      deactivateCurrent() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var bY, lY, HY, vY;
        this.activeName && (null === (bY = this.consumers.get(this.activeName)) || void 0 === bY || null === (lY = bY.onDeactivate) || void 0 === lY || lY.call(bY, YY));
        this.peek && !QY && (null === (HY = this.consumers.get(this.peek.over)) || void 0 === HY || null === (vY = HY.onDeactivate) || void 0 === vY || vY.call(HY, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let HY = 0; HY < lY.Y; HY++) this.held[HY] && (this.consumedButtons[HY] = !0);
        const {
          leftStick: QY,
          rightStick: bY
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== YY && (this.leftStickConsumed || Math.hypot(QY.x, QY.y) >= VY), this.rightStickConsumed = "right" !== YY && (this.rightStickConsumed || Math.hypot(bY.x, bY.y) >= VY)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(YY) {
        const QY = (0, lY.o)(YY);
        this.held[QY] && (this.consumedButtons[QY] = !0)
      }
      buildInput(YY, QY, bY, HY) {
        const vY = this.held,
          qY = this.previousHeld,
          BY = HY ? new Array(lY.Y).fill(!0) : [...this.consumedButtons],
          VY = HY ? BY : [...this.suppressedReleases],
          yY = !this.leftStickConsumed && (!HY || "left" === HY),
          pY = !this.rightStickConsumed && (!HY || "right" === HY);
        return {
          frame: YY,
          dtMs: QY,
          isHeld: YY => {
            const QY = (0, lY.o)(YY);
            return vY[QY] && !BY[QY]
          },
          wasPressed: YY => {
            const QY = (0, lY.o)(YY);
            return vY[QY] && !qY[QY] && !BY[QY]
          },
          wasReleased: YY => {
            const QY = (0, lY.o)(YY);
            return !vY[QY] && qY[QY] && !VY[QY]
          },
          value: QY => {
            const bY = (0, lY.o)(QY);
            return BY[bY] ? 0 : YY.values[bY]
          },
          leftStick: yY ? YY.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: pY ? YY.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: bY
        }
      }
    }
  },
  11282: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY.f,
      g: () => fY.j,
      j: () => cY,
      l: () => hY,
      n: () => wY,
      r: () => dY
    });
    var lY = bY(64),
      HY = bY(1110),
      vY = bY(18),
      qY = bY(1897),
      BY = bY(29),
      VY = bY(11291),
      yY = bY(11243),
      pY = bY(11278),
      ZY = bY(11236),
      fY = bY(2540),
      CY = bY(11297);
    const oY = {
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
      FY = "controllerSettings",
      xY = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      KY = ["auto", ...VY.b],
      eY = YY => QY => "number" === typeof QY && Number.isFinite(QY) ? (0, CY.y)(QY, YY) : void 0,
      DY = YY => "boolean" === typeof YY ? YY : void 0,
      GY = YY => QY => (0, HY.j)(YY, QY) ? QY : void 0,
      AY = {
        lookSensitivityX: eY(CY.pb),
        lookSensitivityY: eY(CY.pb),
        aimLookSensitivity: eY(CY.l),
        invertLookX: DY,
        invertLookY: DY,
        lookCurve: GY(yY.Q),
        lookDeadzone: eY(CY.E),
        moveDeadzone: eY(CY.E),
        swapSticks: DY,
        autoSprint: DY,
        sneakMode: GY(["toggle", "hold"]),
        tapHoldTime: GY(["short", "medium", "long"]),
        attackMode: GY(["hold", "toggle"]),
        promptFamily: GY(KY),
        hideButtonHints: DY,
        vibration: DY,
        cursorSpeed: eY(CY.C),
        cursorMagnetism: DY,
        buttonRepeat: GY(yY.r),
        largePointer: DY,
        menuBackToCategories: DY,
        swapConfirmBack: DY,
        menuNavigation: GY(["hybrid", "focus", "cursor"]),
        inventoryNavigation: GY(["hybrid", "slot", "cursor"]),
        quickChat: GY(["wheel", "off"]),
        leaderboardButton: GY(["shop", "leaderboard"]),
        gyroAiming: DY,
        gyroSensitivity: eY(CY.T),
        gyroActivation: GY(["always", "aiming", "button"]),
        gyroButton: GY(yY.Z),
        emoteButton: GY(["tapHold", "wheel"])
      },
      LY = [{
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
      mY = YY => {
        const QY = {};
        if ("object" !== typeof YY || null === YY) return QY;
        for (const [bY, lY] of Object.entries(YY)) Object.prototype.hasOwnProperty.call(pY.g, bY) && (0, HY.j)(yY.Z, lY) && (QY[bY] = lY);
        return QY
      },
      PY = YY => {
        const QY = {};
        for (const bY of Object.keys(oY))("bindings" === bY ? Object.keys(YY.bindings).length > 0 : YY[bY] !== oY[bY]) && (QY[bY] = YY[bY]);
        0 !== Object.keys(QY).length ? BY.k.setItem(FY, QY) : BY.k.removeItem(FY)
      };
    let rY = (() => {
        const YY = BY.k.getItem(FY),
          QY = (YY => {
            const QY = "object" === typeof YY && null !== YY ? YY : {},
              bY = {
                ...oY,
                bindings: mY(QY.bindings)
              };
            for (const HY of Object.keys(AY)) {
              const YY = AY[HY](QY[HY]);
              void 0 !== YY && (bY[HY] = YY)
            }
            const lY = Object.keys(QY).filter((YY => !!Object.prototype.hasOwnProperty.call(oY, YY) && ("bindings" === YY ? "object" !== typeof QY.bindings || null === QY.bindings || Object.keys(QY.bindings).length !== Object.keys(bY.bindings).length : bY[YY] !== QY[YY])));
            return lY.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${lY.join(", ")}`), bY
          })(YY);
        return null !== YY && void 0 !== YY && PY(QY), QY
      })(),
      jY = {
        ...rY,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const YY = {},
            QY = new URLSearchParams(window.location.search);
          for (const {
              param: bY,
              key: lY
            }
            of LY) {
            const HY = AY[lY](QY.get(bY));
            void 0 !== HY && (YY[lY] = HY)
          }
          return YY
        })()
      };
    const cY = () => jY,
      hY = () => {
        var YY, QY;
        const bY = cY().promptFamily;
        return "auto" !== bY ? bY : null !== (YY = null === (QY = ZY.d.getActivePad()) || void 0 === QY ? void 0 : QY.family) && void 0 !== YY ? YY : "xbox"
      },
      wY = YY => {
        const QY = jY;
        rY = {
          ...rY,
          ...YY
        }, PY(rY), jY = {
          ...jY,
          ...YY
        }, (YY => {
          vY.n.Rp(fY.j, jY), xY.some((QY => YY[QY] !== jY[QY])) && vY.n.Rp(fY.f, jY)
        })(QY)
      },
      dY = () => {
        const [YY, QY] = (0, lY.useState)(jY);
        return (0, qY.e)(fY.j, QY), YY
      }
  },
  11794: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    const lY = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      HY = YY => lY.has(YY)
  },
  11236: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY.d,
      d: () => xY
    });
    var lY = bY(11243),
      HY = bY(11249);
    const vY = .1,
      qY = .3;
    class BY {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(YY, QY) {
        const bY = null === this.lastMs ? 0 : Math.min(Math.max(0, QY - this.lastMs), 100);
        this.lastMs = QY;
        const lY = Math.hypot(YY.x, YY.y);
        if (lY >= qY) return this.anchor = null, void(this.returning = !0);
        lY >= vY || (this.returning = !1);
        const HY = this.anchor;
        if (!HY || Math.hypot(YY.x - HY.x, YY.y - HY.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: YY.x,
          y: YY.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += bY, this.steadyMs < 1e3) return;
        const BY = Math.max(lY, Math.hypot(HY.x, HY.y));
        BY < vY ? this.deadzone = 0 : this.returning && (this.deadzone = BY + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(YY) {
        return Math.hypot(YY.x, YY.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : YY
      }
    }
    var VY = bY(11256),
      yY = bY(1859),
      pY = bY(1867),
      ZY = bY(11265),
      fY = bY(2540);
    const CY = qY,
      oY = YY => {
        const QY = new Array(lY.Y).fill(0);
        for (let bY = 0; bY < lY.Y && bY < YY.buttons.length; bY++) {
          const HY = YY.buttons[bY];
          QY[bY] = HY.pressed && !(0, lY.O)(bY) ? Math.max(HY.value, lY.A) : HY.value
        }
        return QY
      },
      FY = (YY, QY) => {
        var bY, lY;
        return {
          x: null !== (bY = YY.axes[QY]) && void 0 !== bY ? bY : 0,
          y: null !== (lY = YY.axes[QY + 1]) && void 0 !== lY ? lY : 0
        }
      };
    const xY = new class {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VY.e;
        this.readGamepads = YY, this.requireTrustedPads = QY, this.nativeReader = bY, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = YY => {
          YY.isTrusted && this.trustedIndices.add(YY.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = YY => {
          this.trustedIndices.delete(YY.gamepad.index)
        }, this.AZ = YY => {
          if (this.rafId = 0, !this.running) return;
          const QY = 0 === this.lastTimestampMs ? 16 : Math.min(100, YY - this.lastTimestampMs);
          this.lastTimestampMs = YY;
          try {
            this.poll(YY, QY)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.AZ))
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
      onFrame(YY) {
        return this.frameListeners.add(YY), () => {
          this.frameListeners.delete(YY)
        }
      }
      onActivePadChanged(YY) {
        return this.connectionListeners.add(YY), () => {
          this.connectionListeners.delete(YY)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(YY) {
        return this.connectedListeners.add(YY), () => {
          this.connectedListeners.delete(YY)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const YY = this.readPads()[this.activeInfo.index],
          QY = YY ? this.readPad(YY) : null;
        return QY && QY.id === this.activeInfo.id ? YY : null
      }
      poll(YY, QY) {
        var bY, HY;
        const vY = this.readPads();
        let qY = null,
          VY = !1;
        const yY = [],
          pY = Math.max(vY.length, this.slots.length);
        for (let DY = 0; DY < pY; DY++) {
          var ZY;
          const QY = DY < vY.length ? vY[DY] : null,
            bY = QY ? this.readPad(QY) : null;
          if (!bY || !bY.connected || !this.isUsable(bY)) {
            this.slots[DY] = null;
            continue
          }
          let HY = this.slots[DY];
          HY && HY.id === bY.id || (HY = {
            id: bY.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new BY,
            rightRest: new BY
          }, this.slots[DY] = HY);
          const pY = FY(bY, 0),
            fY = FY(bY, 2);
          !HY.leftSettled && Math.hypot(pY.x, pY.y) < CY && (HY.leftSettled = !0), !HY.rightSettled && Math.hypot(fY.x, fY.y) < CY && (HY.rightSettled = !0), HY.leftRest.observe(pY, YY), HY.rightRest.observe(fY, YY);
          const xY = oY(bY),
            KY = (0, lY.v)(xY, HY.held),
            eY = HY.held,
            GY = KY.map(((YY, QY) => YY && !eY[QY]));
          HY.held = KY;
          const AY = {
            pad: bY,
            slot: HY,
            values: xY
          };
          DY === (null === (ZY = this.activeInfo) || void 0 === ZY ? void 0 : ZY.index) && bY.id === this.activeInfo.id ? (qY = AY, VY = GY.includes(!0)) : GY.includes(!0) && yY.push({
            polled: AY,
            rose: GY
          })
        }
        const fY = this.slots.some((YY => null !== YY));
        if (fY !== this.anyPadConnected) {
          this.anyPadConnected = fY;
          for (const YY of this.connectedListeners) YY()
        }
        const xY = null !== (bY = null === (HY = qY) || void 0 === HY ? void 0 : HY.slot.held) && void 0 !== bY ? bY : [],
          KY = VY ? void 0 : yY.find((YY => {
            let {
              rose: QY
            } = YY;
            return QY.some(((YY, QY) => YY && !xY[QY]))
          }));
        if (KY ? (qY = KY.polled, this.setActive(KY.polled.pad)) : this.activeInfo && !qY && this.setActive(null), !qY || !this.activeInfo) return;
        const eY = ((YY, QY) => {
          let {
            pad: bY,
            slot: HY,
            values: vY
          } = YY;
          const qY = (0, lY.y)(QY);
          return qY.values = vY, HY.leftSettled && (qY.leftStick = HY.leftRest.apply(FY(bY, 0))), HY.rightSettled && (qY.rightStick = HY.rightRest.apply(FY(bY, 2))), qY
        })(qY, YY);
        for (const lY of this.frameListeners) lY(eY, QY, this.activeInfo)
      }
      readPad(YY) {
        const QY = this.readSnapshot(YY);
        return QY && (0, pY.c)(QY) ? (0, ZY.b)(QY) : QY
      }
      readSnapshot(YY) {
        if (this.nativeReader) try {
          return this.nativeReader(YY)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, VY.l)(YY)
      }
      isUsable(YY) {
        return !(0, yY.e)(YY.id) && ("standard" !== YY.mapping ? (this.warnedNonStandardIds.has(YY.id) || (this.warnedNonStandardIds.add(YY.id), console.warn(`Controller "${YY.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(YY.index))
      }
      setActive(YY) {
        this.activeInfo = YY ? {
          index: YY.index,
          id: YY.id,
          family: (0, HY.d)(YY.id, YY.vendorName)
        } : null;
        for (const QY of this.connectionListeners) QY(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (YY) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", YY)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.AZ))
      }
    }(VY.i, !0);
    xY.listenForConnections()
  },
  11800: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY
    });
    const lY = {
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
  11888: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => BY
    });
    var lY = bY(18),
      HY = bY(11884);
    let vY = !1;
    const qY = () => vY,
      BY = YY => {
        YY !== vY && (vY = YY, lY.n.Rp(HY.j, vY))
      }
  },
  11886: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      e: () => VY
    });
    var lY = bY(18),
      HY = bY(11884);
    let vY = null,
      qY = 0;
    const BY = () => vY,
      VY = YY => {
        null === YY && null === vY || (vY = null === YY ? null : {
          id: ++qY,
          holdMs: YY
        }, lY.n.Rp(HY.m, vY))
      }
  },
  11890: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      g: () => BY
    });
    var lY = bY(18),
      HY = bY(11884);
    let vY = !1;
    const qY = () => vY,
      BY = YY => {
        YY !== vY && (vY = YY, lY.n.Rp(HY.q, vY))
      }
  },
  11987: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      e: () => BY
    });
    var lY = bY(18),
      HY = bY(11884);
    let vY = !1;
    const qY = () => vY,
      BY = YY => {
        YY !== vY && (vY = YY, lY.n.Rp(HY.r, vY))
      }
  },
  11837: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY
    });
    class lY {
      constructor() {
        this.downAtMs = null
      }
      update(YY, QY, bY, lY) {
        if (YY) return this.downAtMs = bY, null;
        if (null === this.downAtMs) return null;
        const HY = bY - this.downAtMs >= lY;
        return QY ? HY ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, HY ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  11331: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => ZY,
      e: () => fY,
      i: () => BY,
      j: () => DY,
      l: () => eY
    });
    var lY = bY(29),
      HY = bY(11291),
      vY = bY(11243);
    const qY = (() => {
        try {
          return bY(11335)
        } catch {
          return null
        }
      })(),
      BY = [...vY.Z, "LeftStick", "RightStick"],
      VY = new Map,
      yY = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      pY = (new Set(Object.values(yY)), {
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
      ZY = (YY, QY) => {
        var bY, lY;
        return null !== (bY = null === (lY = pY[yY[YY]]) || void 0 === lY ? void 0 : lY[QY]) && void 0 !== bY ? bY : 1
      },
      fY = (YY, QY) => {
        const bY = `./${yY[YY]}/${QY}.svg`;
        let lY = VY.get(bY);
        return void 0 === lY && (lY = qY ? qY(bY) : "", VY.set(bY, lY)), lY
      },
      CY = new Set,
      oY = [],
      FY = YY => {
        if (!CY.has(YY)) {
          CY.add(YY);
          for (const QY of BY) {
            const bY = fY(YY, QY);
            if (bY) {
              const YY = new Image;
              YY.crossOrigin = "anonymous", YY.src = bY, oY.push(YY)
            }
          }
        }
      },
      xY = "controllerGlyphFamily";
    let KY = null;
    const eY = YY => {
        YY !== KY && (KY = YY, lY.k.setItem(xY, YY), FY(YY))
      },
      DY = () => {
        const YY = lY.k.getItem(xY);
        (0, HY.f)(YY) && YY !== KY && (KY = YY, FY(YY))
      }
  },
  12011: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => tY,
      h: () => EY
    });
    var lY = bY(64),
      HY = bY(18),
      vY = bY(1897),
      qY = bY(11272),
      BY = bY(11236),
      VY = bY(11308),
      yY = bY(11282);
    const pY = {
        x: 0,
        y: 0,
        z: 0
      },
      ZY = Math.PI / 180,
      fY = YY => Math.hypot(YY.x, YY.y, YY.z),
      CY = (YY, QY) => ({
        x: YY.x * QY,
        y: YY.y * QY,
        z: YY.z * QY
      }),
      oY = (YY, QY) => ({
        x: YY.x + QY.x,
        y: YY.y + QY.y,
        z: YY.z + QY.z
      }),
      FY = (YY, QY) => ({
        x: YY.x - QY.x,
        y: YY.y - QY.y,
        z: YY.z - QY.z
      }),
      xY = YY => {
        const QY = fY(YY);
        return 0 === QY ? pY : CY(YY, 1 / QY)
      },
      KY = YY => ({
        min: {
          ...YY
        },
        max: {
          ...YY
        }
      }),
      eY = (YY, QY) => ({
        min: {
          x: Math.min(YY.min.x, QY.x),
          y: Math.min(YY.min.y, QY.y),
          z: Math.min(YY.min.z, QY.z)
        },
        max: {
          x: Math.max(YY.max.x, QY.x),
          y: Math.max(YY.max.y, QY.y),
          z: Math.max(YY.max.z, QY.z)
        }
      }),
      DY = (YY, QY) => YY.max.x - YY.min.x <= QY && YY.max.y - YY.min.y <= QY && YY.max.z - YY.min.z <= QY;
    class GY {
      constructor() {
        this.bias = pY, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = pY, this.windowSec = 0
      }
      update(YY) {
        const QY = this.gyroRange ? eY(this.gyroRange, YY.gyro) : KY(YY.gyro),
          bY = YY.accel ? this.accelRange ? eY(this.accelRange, YY.accel) : KY(YY.accel) : null;
        if (!DY(QY, 1) || bY && !DY(bY, .01)) return void this.restartWindow(YY);
        if (this.gyroRange = QY, this.accelRange = bY, this.sum = oY(this.sum, CY(YY.gyro, YY.dtSec)), this.windowSec += YY.dtSec, this.windowSec < 1) return;
        const lY = CY(this.sum, 1 / this.windowSec);
        if (fY(lY) > 5) return;
        const HY = FY(lY, this.bias);
        let vY = 0;
        !this.calibrated || this.windowSec >= 3 ? vY = 1 : fY(HY) <= 1 && (vY = Math.min(1, YY.dtSec / 1)), this.bias = oY(this.bias, CY(HY, vY)), this.calibrated = this.calibrated || vY > 0
      }
      correct(YY) {
        return FY(YY, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = pY, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = pY, this.windowSec = 0
      }
      restartWindow(YY) {
        this.gyroRange = KY(YY.gyro), this.accelRange = YY.accel ? KY(YY.accel) : null, this.sum = pY, this.windowSec = 0
      }
    }
    class AY {
      constructor() {
        this.down = null
      }
      update(YY, QY, bY) {
        const lY = xY(CY(QY, -1));
        if (!this.down) return this.down = lY, lY;
        const HY = CY(YY, ZY * bY),
          vY = this.down,
          qY = {
            x: vY.x - (HY.y * vY.z - HY.z * vY.y),
            y: vY.y - (HY.z * vY.x - HY.x * vY.z),
            z: vY.z - (HY.x * vY.y - HY.y * vY.x)
          },
          BY = 0 === fY(lY) ? 0 : Math.min(1, bY / .25);
        var VY, yY;
        return this.down = xY((yY = BY, oY(VY = qY, CY(FY(lY, VY), yY)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class LY {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(YY, QY, bY) {
        const lY = Math.hypot(YY, QY),
          HY = Math.max(0, Math.min(1, (lY - 2) / 2)),
          vY = {
            yaw: YY * (1 - HY),
            pitch: QY * (1 - HY),
            dtSec: bY
          };
        for (this.entries.push(vY), this.windowSec += bY; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let qY = 0,
          BY = 0;
        for (const yY of this.entries) qY += yY.yaw * yY.dtSec, BY += yY.pitch * yY.dtSec;
        const VY = this.windowSec > 0 ? {
          yaw: qY / this.windowSec,
          pitch: BY / this.windowSec
        } : {
          yaw: vY.yaw,
          pitch: vY.pitch
        };
        return {
          yaw: YY * HY + VY.yaw,
          pitch: QY * HY + VY.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class mY {
      constructor() {
        this.calibrator = new GY, this.gravity = new AY, this.smoother = new LY
      }
      process(YY, QY, bY) {
        const lY = Math.max(0, Math.min(.05, QY));
        this.calibrator.update({
          ...YY,
          dtSec: lY
        });
        const HY = this.calibrator.correct(YY.gyro);
        let vY = HY.y;
        "player" === bY && YY.accel && (vY = ((YY, QY) => {
          const bY = YY.y * QY.y + YY.z * QY.z;
          return -Math.sign(bY) * Math.min(1.41 * Math.abs(bY), Math.hypot(YY.y, YY.z))
        })(HY, this.gravity.update(HY, YY.accel, lY)));
        const qY = this.smoother.apply(vY, HY.x, lY),
          BY = ((YY, QY) => {
            const bY = Math.hypot(YY, QY);
            if (bY >= 1) return {
              yaw: YY,
              pitch: QY
            };
            const lY = bY / 1;
            return {
              yaw: YY * lY,
              pitch: QY * lY
            }
          })(qY.yaw, qY.pitch);
        return {
          yawDeg: BY.yaw * lY,
          pitchDeg: BY.pitch * lY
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
    const PY = (YY, QY) => {
      var bY, lY, HY;
      const vY = QY * ZY,
        qY = null !== (bY = YY.beta) && void 0 !== bY ? bY : 0,
        BY = null !== (lY = YY.gamma) && void 0 !== lY ? lY : 0;
      return {
        x: qY * Math.cos(vY) - BY * Math.sin(vY),
        y: qY * Math.sin(vY) + BY * Math.cos(vY),
        z: null !== (HY = YY.alpha) && void 0 !== HY ? HY : 0
      }
    };
    var rY = bY(12020);
    class jY {
      constructor(YY, QY, bY) {
        this.hid = YY, this.sink = QY, this.onControllersChanged = bY, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = YY => {
          this.openController(YY.device).catch((YY => {
            console.warn("Could not open motion controller", YY)
          }))
        }, this.onDisconnect = YY => {
          this.opening.has(YY.device) && this.disconnectedWhileOpening.add(YY.device);
          const QY = this.controllers.get(YY.device);
          QY && (this.forget(QY), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const YY = await this.hid.getDevices();
        for (const QY of YY) await this.openController(QY).catch((YY => {
          console.warn("Could not open motion controller", YY)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const YY of [...this.controllers.values()]) this.forget(YY);
        this.onControllersChanged()
      }
      async request() {
        const YY = await this.hid.requestDevice({
          filters: rY.j
        });
        let QY = 0;
        for (const bY of YY) await this.openController(bY).catch((YY => {
          console.warn("Could not open motion controller", YY), QY++
        }));
        return QY
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((YY => null !== (0, rY.d)(YY.vendorId, YY.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((YY => YY.kind))
      }
      forget(YY) {
        YY.device.removeEventListener("inputreport", YY.onReport), this.controllers.get(YY.device) === YY && this.controllers.delete(YY.device)
      }
      async openController(YY) {
        const QY = (0, rY.d)(YY.vendorId, YY.productId);
        if (!QY || !this.running || this.controllers.has(YY) || this.opening.has(YY)) return;
        this.opening.add(YY);
        let bY = !1;
        try {
          YY.opened || await YY.open()
        } finally {
          this.opening.delete(YY), bY = this.disconnectedWhileOpening.delete(YY)
        }
        if (bY) return void YY.close().catch((YY => {
          console.debug("Could not close an unplugged motion controller", YY)
        }));
        if (!this.running) return;
        const lY = {
          device: YY,
          kind: QY,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: YY => {
            this.onReport(lY, YY)
          }
        };
        this.controllers.set(YY, lY), YY.addEventListener("inputreport", lY.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(lY)
        } catch (HY) {
          console.warn(`Could not turn on motion for ${QY}`, HY), this.controllers.get(YY) === lY && (this.forget(lY), this.onControllersChanged())
        }
      }
      async enableMotion(YY) {
        let {
          device: QY,
          kind: bY
        } = YY;
        if ((0, rY.g)(bY))
          for (const lY of rY.A[bY]) await QY.receiveFeatureReport(lY).catch((YY => {
            console.debug(`Motion controller feature report ${lY} unavailable`, YY)
          }));
        else
          for (let lY = 0; lY < 2; lY++)
            for (const {
                subcommand: YY,
                args: bY
              }
              of rY.C) await QY.sendReport(rY.D, (0, rY.b)(this.switchPacketCounter++, YY, bY)), await new Promise((YY => {
              setTimeout(YY, 60)
            }))
      }
      onReport(YY, QY) {
        const bY = (0, rY.t)(YY.kind, QY.reportId, QY.data, YY.device.productId);
        if (!bY) return;
        const lY = null === YY.lastEventMs ? 0 : (QY.timeStamp - YY.lastEventMs) / 1e3;
        YY.lastEventMs = QY.timeStamp;
        let HY = bY.dtSec;
        if (null !== HY && lY > 0 && (HY = Math.max(.001, Math.min(.017, lY / bY.readings.length))), null === HY && null !== bY.sensorClock && (0, rY.g)(YY.kind)) {
          const QY = (0, rY.w)(YY.kind, YY.lastClock, bY.sensorClock);
          YY.lastClock = bY.sensorClock, HY = 0 === QY ? null : QY
        }
        if (YY.lastReadingMs = QY.timeStamp, this.isPreferred(YY, QY.timeStamp))
          for (const qY of bY.readings) {
            var vY;
            this.sink(qY, null !== (vY = HY) && void 0 !== vY ? vY : lY, `hid${YY.openedOrder}`)
          }
      }
      isPreferred(YY, QY) {
        const bY = YY => 1e6 * rY.p[YY.kind] + YY.openedOrder;
        for (const lY of this.controllers.values())
          if (lY !== YY && QY - lY.lastReadingMs < 500 && bY(lY) < bY(YY)) return !1;
        return !0
      }
    }
    var cY = bY(105);
    const hY = () => DeviceMotionEvent,
      wY = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, cY.isMobile)(),
      dY = () => {
        var YY;
        const QY = null === (YY = window.screen.orientation) || void 0 === YY ? void 0 : YY.angle;
        return "number" === typeof QY ? QY : "number" === typeof window.orientation ? window.orientation : 0
      };
    class gY {
      constructor(YY, QY) {
        this.sink = YY, this.onStateChanged = QY, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((YY => {
            console.warn("Could not enable the motion sensor", YY)
          }))
        }, this.onMotion = YY => {
          const QY = YY.rotationRate;
          if (!QY || null === QY.alpha && null === QY.beta && null === QY.gamma) return;
          const bY = null === this.lastEventMs ? 0 : (YY.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = YY.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: PY(QY, dY()),
            accel: null
          }, bY, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof hY().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const YY = hY().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof YY) return void this.listen();
        let QY;
        this.disarmGestureRequest();
        try {
          QY = await YY.call(DeviceMotionEvent)
        } catch (bY) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), bY
        }
        this.wanted && ("granted" === QY ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(YY) {
        this.state !== YY && (this.state = YY, this.onStateChanged())
      }
    }
    const zY = "controllerGyroStatusChanged",
      iY = {
        iN: 0,
        JN: 0
      },
      uY = YY => {
        var QY, bY;
        return "undefined" === typeof document || (null === (QY = null === (bY = document.featurePolicy) || void 0 === bY ? void 0 : bY.allowsFeature(YY)) || void 0 === QY || QY)
      };
    class OY {
      constructor() {
        this.processor = new mY, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = YY => {
          const QY = YY.gyroAiming && BY.d.hasConnectedPad();
          var bY, lY;
          QY !== this.phoneRunning && (this.phoneRunning = QY, QY ? null === (bY = this.phone) || void 0 === bY || bY.start() : null === (lY = this.phone) || void 0 === lY || lY.stop());
          if (YY.gyroAiming !== this.running) {
            var HY, vY;
            if (this.running = YY.gyroAiming, this.running) null === (HY = this.hid) || void 0 === HY || HY.start().catch((YY => {
              console.warn("Could not open motion controllers", YY)
            }));
            else null === (vY = this.hid) || void 0 === vY || vY.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          HY.n.Rp(zY, this.getStatus())
        };
        const YY = (() => {
            var YY;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (YY = navigator.hid) && void 0 !== YY ? YY : null
          })(),
          QY = uY("hid");
        this.hidBlocked = null !== YY && !QY, this.hid = YY && QY ? new jY(YY, ((YY, QY, bY) => {
          this.lastHidReadingMs = performance.now(), this.feed(YY, QY, "player", bY)
        }), this.publishStatus) : null;
        const bY = uY("accelerometer") && uY("gyroscope");
        this.phoneBlocked = wY() && !bY, this.phone = wY() && bY ? new gY(((YY, QY, bY) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(YY, QY, "local", bY)
        }), this.publishStatus) : null, HY.n.subscribe(yY.g, this.syncWithSettings), BY.d.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, yY.j)()), this.publishStatus()
        })), this.syncWithSettings((0, yY.j)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var YY, QY, bY, lY;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (YY = null === (QY = this.hid) || void 0 === QY ? void 0 : QY.getConnectedKinds()) && void 0 !== YY ? YY : [],
          phoneMotion: null !== (bY = null === (lY = this.phone) || void 0 === lY ? void 0 : lY.getState()) && void 0 !== bY ? bY : "off",
          padConnected: BY.d.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var YY;
        await (null === (YY = this.phone) || void 0 === YY ? void 0 : YY.requestPermission())
      }
      drainLookDelta() {
        const YY = performance.now();
        YY - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = YY;
        const QY = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const bY = (0, yY.j)();
        return bY.gyroAiming && (YY => {
          let {
            activation: QY,
            isHeld: bY,
            useButton: lY,
            gyroButton: HY
          } = YY;
          return "always" === QY || bY("aiming" === QY ? lY : HY)
        })({
          activation: bY.gyroActivation,
          isHeld: YY => VY.e.isButtonHeld(YY),
          useButton: (0, qY.h)("use"),
          gyroButton: bY.gyroButton
        }) ? ((YY, QY) => ({
          iN: -YY.yawDeg * QY * ZY,
          JN: -YY.pitchDeg * QY * ZY
        }))(QY, bY.gyroSensitivity) : iY
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(YY, QY) {
        this.feed(YY, QY, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(YY, QY, bY, lY) {
        this.source !== lY && (this.processor.reset(), this.source = lY);
        const HY = this.processor.process(YY, QY, bY);
        this.pendingYawDeg += HY.yawDeg, this.pendingPitchDeg += HY.pitchDeg
      }
    }
    let WY = null;
    const tY = () => (WY || (WY = new OY), WY),
      EY = () => {
        const [YY, QY] = (0, lY.useState)((() => tY().getStatus()));
        return (0, vY.e)(zY, QY), (0, lY.useEffect)((() => {
          QY(tY().getStatus())
        }), []), YY
      }
  },
  12020: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => mY,
      C: () => LY,
      D: () => DY,
      b: () => AY,
      d: () => VY,
      g: () => lY,
      j: () => BY,
      m: () => yY,
      p: () => pY,
      t: () => eY,
      w: () => xY
    });
    const lY = YY => "dualShock4" === YY || "dualSense" === YY,
      HY = 1356,
      vY = 1406,
      qY = [{
        vendorId: HY,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: HY,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: HY,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: HY,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: HY,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: vY,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: vY,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: vY,
        productId: 8199,
        kind: "joyConRight"
      }],
      BY = qY.map((YY => {
        let {
          vendorId: QY,
          productId: bY
        } = YY;
        return {
          vendorId: QY,
          productId: bY
        }
      })),
      VY = (YY, QY) => {
        var bY, lY;
        return null !== (bY = null === (lY = qY.find((bY => bY.vendorId === YY && bY.productId === QY))) || void 0 === lY ? void 0 : lY.kind) && void 0 !== bY ? bY : null
      },
      yY = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      pY = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      ZY = 2e3 / 32767,
      fY = 1 / 8192,
      CY = 936 / 13371,
      oY = (YY, QY, bY) => ({
        x: YY.getInt16(QY, !0) * bY,
        y: YY.getInt16(QY + 2, !0) * bY,
        z: YY.getInt16(QY + 4, !0) * bY
      }),
      FY = YY => 0 === YY.x && 0 === YY.y && 0 === YY.z,
      xY = (YY, QY, bY) => null === QY ? null : "dualShock4" === YY ? 16 * (bY - QY & 65535) / 3 / 1e6 : (bY - QY >>> 0) / 3 / 1e6,
      KY = (YY, QY) => "joyConRight" === QY ? {
        x: YY.y,
        y: -YY.z,
        z: -YY.x
      } : {
        x: -YY.y,
        y: YY.z,
        z: -YY.x
      },
      eY = (YY, QY, bY, HY) => lY(YY) ? ((YY, QY, bY, lY) => {
        const HY = ((YY, QY, bY) => "dualShock4" === YY ? 1 === QY && bY >= 63 ? 0 : 17 === QY && bY >= 65 ? 2 : null : 1 === QY && bY >= 62 ? 0 : 49 === QY && bY >= 63 ? 1 : null)(YY, QY, bY.byteLength);
        if (null === HY) return null;
        if (2976 === lY && 1 === QY && 0 !== (4 & bY.getUint8(30))) return null;
        const vY = HY + ("dualShock4" === YY ? 12 : 15),
          qY = oY(bY, vY, ZY),
          BY = oY(bY, vY + 6, fY);
        return FY(qY) && FY(BY) ? null : {
          readings: [{
            gyro: qY,
            accel: BY
          }],
          dtSec: null,
          sensorClock: "dualShock4" === YY ? bY.getUint16(HY + 9, !0) : bY.getUint32(HY + 27, !0)
        }
      })(YY, QY, bY, HY) : ((YY, QY, bY) => {
        if (48 !== QY && 49 !== QY || bY.byteLength < 48) return null;
        const lY = [];
        for (let HY = 0; HY < 3; HY++) {
          const QY = oY(bY, 12 + 12 * HY, 244e-6),
            vY = oY(bY, 18 + 12 * HY, CY);
          if (FY(vY) && FY(QY)) return null;
          lY.push({
            gyro: KY(vY, YY),
            accel: KY(QY, YY)
          })
        }
        return {
          readings: lY,
          dtSec: .005,
          sensorClock: null
        }
      })(YY, QY, bY),
      DY = 1,
      GY = [0, 1, 64, 64, 0, 1, 64, 64],
      AY = (YY, QY, bY) => new Uint8Array([15 & YY, ...GY, QY, ...bY]),
      LY = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      mY = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  11317: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => OY,
      g: () => sY,
      i: () => LY,
      l: () => CY.k,
      m: () => EY,
      n: () => tY,
      p: () => mY,
      q: () => UY,
      t: () => CY.s,
      v: () => CY.y,
      x: () => nY,
      z: () => CY.B,
      B: () => gY
    });
    var lY = bY(64),
      HY = bY(16),
      vY = bY(18),
      qY = bY(1897),
      BY = bY(1626),
      VY = bY(11282),
      yY = bY(11326),
      pY = bY(11249),
      ZY = bY(11236),
      fY = bY(11331),
      CY = bY(1843),
      oY = bY(11243),
      FY = bY(11794),
      xY = bY(6503),
      KY = bY(781);
    class eY {
      constructor(YY) {
        this.deps = YY, this.pads = new Map
      }
      observe(YY, QY, bY) {
        if (!this.deps.touchOnly) return;
        const lY = this.pads.get(QY.id);
        "proven" !== lY && bY ? (this.pads.set(QY.id, "proven"), void 0 !== lY && this.deps.onReleased(QY, YY, YY.timestampMs - lY)) : void 0 === lY && (this.pads.set(QY.id, YY.timestampMs), this.deps.onHeld(QY, YY)), this.deps.setMayHide("proven" === this.pads.get(QY.id))
      }
    }
    const DY = YY => YY.values.flatMap(((YY, QY) => YY >= oY.U ? [String(QY)] : [])).join(",") || "none",
      GY = (YY, QY, lY, HY, vY) => {
        const qY = (0, CY.f)(),
          BY = document.visibilityState,
          VY = document.hasFocus(),
          yY = "held" === YY ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => bY(5628))), Promise.resolve().then((() => bY(1644))), Promise.resolve().then((() => bY(802)))]).then((bY => {
          let [{
            logControllerHudHoldToGtag: pY
          }, {
            logClientLineFromEveryPage: ZY
          }, {
            siteUsed: fY
          }] = bY;
          pY(YY, QY.family, null === vY ? void 0 : Math.round(vY / 1e3)), ZY(yY, AY(QY, lY, HY, vY, qY, BY, VY, fY))
        }), (() => {}))
      },
      AY = (YY, QY, bY, lY, HY, vY, qY, BY) => {
        var VY;
        const yY = {
          pad_id: YY.id.slice(0, 120),
          pad_family: YY.family,
          pad_mapping: null !== (VY = null === bY || void 0 === bY ? void 0 : bY.mapping) && void 0 !== VY ? VY : "unread",
          pad_axes: bY ? String(bY.axes.length) : "unread",
          pad_buttons: bY ? String(bY.buttons.length) : "unread",
          pressed: DY(QY),
          ms_since_touch: null === HY ? "none" : String(Math.round(QY.timestampMs - HY)),
          visibility: vY,
          focused: String(qY),
          site: BY
        };
        return null !== lY && (yY.held_ms = String(Math.round(lY))), yY
      };
    const LY = YY => !YY.repeat && !(0, FY.e)(YY.key),
      mY = "PadHidesCursor";
    let PY = !1;
    const rY = YY => {
        YY !== PY && (PY = YY, document.documentElement.classList.toggle(mY, YY))
      },
      jY = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(YY) {
          let QY = !1,
            bY = !1;
          YY.values.forEach(((YY, lY) => {
            const HY = YY >= (this.buttonsDown[lY] ? oY.V : oY.U);
            HY && !this.buttonsDown[lY] && (QY = !0, bY = !0), this.buttonsDown[lY] = HY
          }));
          return [YY.leftStick, YY.rightStick].forEach(((YY, lY) => {
            const HY = this.stickAnchors[lY];
            Math.hypot(YY.x, YY.y) < (HY ? oY.V : .3) ? this.stickAnchors[lY] = null : (!HY || Math.hypot(YY.x - HY.x, YY.y - HY.y) >= .3) && (this.stickAnchors[lY] = {
              x: YY.x,
              y: YY.y
            }, QY = !0, bY ||= !HY)
          })), QY && (this.lastActivityMs = YY.timestampMs), this.onlyMovedOn = QY && !bY, QY
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(YY) {
          return !(YY - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((YY => YY)) || this.stickAnchors.some((YY => null !== YY)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((YY => null !== YY))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      cY = (hY = () => ZY.d.getActiveGamepad(), new eY({
        touchOnly: "touchOnly" === (0, KY.c)(),
        setMayHide: CY.v,
        onHeld: (YY, QY) => {
          GY("held", YY, QY, hY(), null)
        },
        onReleased: (YY, QY, bY) => {
          GY("released", YY, QY, hY(), bY)
        }
      }));
    var hY;
    let wY = null,
      dY = !1;
    const gY = () => dY;
    let zY = null,
      iY = !1,
      uY = null;
    const OY = () => uY;
    let WY = !1;
    const tY = (YY, QY) => {
        if (!jY.observe(YY)) return !1;
        if (cY.observe(YY, QY, jY.isStickOffRest()), WY && jY.wasOnlyMoveOn() && !(0, CY.k)()) return !1;
        WY = !1, dY = !1;
        const bY = !(0, CY.k)();
        return bY && (wY = YY, uY = !PY && iY && zY ? {
          ...zY
        } : null), iY = !1, (0, CY.s)("gamepad"), rY(!0), (0, fY.l)((0, VY.l)()), bY
      },
      EY = YY => !(0, CY.k)() || YY === wY,
      UY = () => {
        jY.reset()
      },
      NY = () => {
        const YY = HY.d.get("activeInputDevice"),
          QY = "gamepad" === YY ? ZY.d.getActivePad() : null;
        return {
          device: YY,
          inGame: (0, BY.x)(),
          padMovesMouse: null !== QY && (0, pY.e)(QY.id)
        }
      },
      IY = YY => {
        document.pointerLockElement ? zY = null : (zY ??= {
          x: 0,
          y: 0
        }, zY.x = YY.clientX, zY.y = YY.clientY)
      },
      sY = () => {
        const YY = new xY.e,
          QY = QY => {
            YY.reset(), WY = !1, (0, CY.s)(QY)
          },
          bY = YY => {
            if (YY.isTrusted) {
              if (YY instanceof KeyboardEvent) {
                if ((0, CY.q)(YY), !LY(YY)) return;
                dY = !0
              }
              if (YY instanceof PointerEvent && "touch" === YY.pointerType) return zY = null, void QY("touch");
              YY instanceof PointerEvent && (IY(YY), iY = !0), ("pointerdown" !== YY.type || (YY => {
                let {
                  device: QY,
                  inGame: bY,
                  padMovesMouse: lY
                } = YY;
                return !("gamepad" === QY && lY && bY)
              })(NY())) && QY("keyboardMouse")
            }
          },
          lY = YY => {
            YY.isTrusted && (zY = null, QY("touch"))
          },
          qY = YY => {
            YY.isTrusted && "touch" !== YY.pointerType && !YY.relatedTarget && (zY = null)
          },
          BY = bY => {
            if (!bY.isTrusted || "touch" === bY.pointerType) return;
            IY(bY);
            const lY = bY.movementX || 0,
              vY = bY.movementY || 0;
            if (0 === lY && 0 === vY) return;
            if (iY = !0, rY(!1), "keyboardMouse" === HY.d.get("activeInputDevice")) return;
            const qY = jY.isHolding(bY.timeStamp),
              BY = NY(),
              VY = (YY => {
                let {
                  device: QY,
                  inGame: bY,
                  padMovesMouse: lY,
                  padHolding: HY
                } = YY;
                return ("gamepad" !== QY || !lY) && "keyboardMouse" !== QY && (bY || !HY)
              })({
                ...BY,
                inGame: BY.inGame && (0, yY.f)(),
                padHolding: qY
              });
            VY && YY.add(lY, vY, bY.timeStamp) && (QY("keyboardMouse"), WY = jY.isStickOffRest())
          },
          VY = YY => {
            rY("gamepad" === YY)
          },
          pY = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", bY, pY), window.addEventListener("pointerdown", bY, pY), window.addEventListener("wheel", bY, pY), window.addEventListener("touchstart", lY, pY), window.addEventListener("pointermove", BY, pY), window.addEventListener("pointerout", qY, pY);
        const ZY = vY.n.subscribe("appManagerUpdated|activeInputDevice", VY);
        return VY(HY.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", bY, pY), window.removeEventListener("pointerdown", bY, pY), window.removeEventListener("wheel", bY, pY), window.removeEventListener("touchstart", lY, pY), window.removeEventListener("pointermove", BY, pY), window.removeEventListener("pointerout", qY, pY), zY = null, vY.n.unsubscribe(ZY), rY(!1)
        }
      },
      nY = () => {
        const [YY, QY] = (0, lY.useState)(VY.l);
        return (0, qY.e)(VY.c, (() => {
          QY((0, VY.l)())
        })), (0, qY.e)(ZY.c, (() => {
          QY((0, VY.l)())
        })), YY
      }
  },
  11291: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      f: () => HY
    });
    const lY = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      HY = YY => lY.includes(YY)
  },
  11326: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY,
      f: () => pY,
      j: () => VY,
      m: () => BY
    });
    var lY = bY(16),
      HY = bY(2092),
      vY = bY(2305);
    const qY = new Map,
      BY = (YY, QY) => (qY.has(YY) && console.warn(`Gameplay blocker "${YY}" registered twice; the newer one replaces it.`), qY.set(YY, QY), () => {
        qY.get(YY) === QY && qY.delete(YY)
      }),
      VY = () => (0, vY.i)(document.activeElement),
      yY = function() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [QY, bY] of qY)
          if (!YY.includes(QY) && bY()) return QY;
        return null
      },
      pY = function() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === lY.d.get("gameState") && (!(0, HY.w)() && (!VY() && null === yY(YY)))
      }
  },
  11243: (YY, QY, bY) => {
    bY.d(QY, {
      $: () => LY,
      A: () => ZY,
      E: () => DY,
      F: () => wY,
      G: () => GY,
      K: () => KY,
      O: () => xY,
      Q: () => yY,
      U: () => fY,
      V: () => CY,
      Y: () => HY,
      Z: () => lY,
      d: () => gY,
      db: () => cY,
      g: () => hY,
      gb: () => dY,
      h: () => pY,
      ib: () => AY,
      l: () => VY,
      o: () => BY,
      r: () => PY,
      v: () => eY,
      x: () => mY,
      y: () => vY
    });
    const lY = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      HY = lY.length,
      vY = function() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(HY).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: YY
        }
      },
      qY = Object.fromEntries(lY.map(((YY, QY) => [YY, QY]))),
      BY = YY => qY[YY],
      VY = function(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const lY = Math.hypot(YY.x, YY.y);
        if (lY <= QY) return {
          x: 0,
          y: 0
        };
        const HY = Math.min(1, (lY - QY) / Math.max(1e-4, bY - QY));
        return {
          x: YY.x / lY * HY,
          y: YY.y / lY * HY
        }
      },
      yY = ["exponential", "linear", "boost"],
      pY = (YY, QY) => {
        const bY = Math.hypot(YY.x, YY.y);
        if (0 === bY) return {
          x: 0,
          y: 0
        };
        const lY = ((YY, QY) => {
          const bY = Math.max(0, Math.min(1, YY));
          return "linear" === QY ? bY : bY * bY
        })(bY, QY);
        return {
          x: YY.x / bY * lY,
          y: YY.y / bY * lY
        }
      },
      ZY = .5,
      fY = .3,
      CY = .2,
      oY = BY("LT"),
      FY = BY("RT"),
      xY = YY => YY === oY || YY === FY,
      KY = (YY, QY) => {
        const bY = BY(QY);
        return xY(bY) ? YY[bY] > .35 : YY[bY] >= ZY
      },
      eY = (YY, QY) => YY.map(((YY, bY) => xY(bY) ? QY[bY] ? YY > .35 : YY >= .55 : YY >= ZY)),
      DY = ["Up", "Down", "Left", "Right"],
      GY = YY => DY.includes(YY),
      AY = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(YY.x, YY.y) < QY ? null : Math.abs(YY.x) > Math.abs(YY.y) ? YY.x > 0 ? "Right" : "Left" : YY.y > 0 ? "Down" : "Up"
      },
      LY = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      mY = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      PY = ["default", "slow", "off"],
      rY = 800,
      jY = 250,
      cY = (YY, QY) => "off" === QY ? null : "slow" === QY ? {
        initialDelayMs: Math.max(YY.initialDelayMs, rY),
        intervalMs: Math.max(YY.intervalMs, jY)
      } : YY;
    class hY {
      constructor(YY) {
        this.readTiming = YY, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(YY, QY) {
        return YY ? this.held ? !!(this.timing && QY >= this.nextFireMs) && (this.nextFireMs = QY + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = QY + (null !== (bY = null === (lY = this.timing) || void 0 === lY ? void 0 : lY.initialDelayMs) && void 0 !== bY ? bY : 0), !0) : (this.held = !1, !1);
        var bY, lY
      }
      reset() {
        this.held = !1
      }
    }
    const wY = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      dY = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class gY {
      constructor(YY) {
        this.timer = YY, this.direction = null
      }
      update(YY, QY) {
        return YY !== this.direction && (this.timer.reset(), this.direction = YY), this.timer.update(null !== YY, QY) ? YY : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11827: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY,
      f: () => vY
    });
    let lY = -1 / 0;
    const HY = () => {
        lY = performance.now()
      },
      vY = YY => performance.now() - lY < YY
  },
  11797: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      g: () => vY
    });
    var lY = bY(11282),
      HY = bY(11243);
    const vY = YY => (0, HY.db)(YY, (0, lY.j)().buttonRepeat),
      qY = YY => new HY.g((() => vY(YY)))
  },
  11303: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY,
      e: () => vY,
      i: () => BY
    });
    var lY = bY(18),
      HY = bY(11282);
    const vY = (YY, QY) => "OpenShop" === YY ? "shop" === QY : "OpenLobbyLeaderboard" !== YY || "leaderboard" === QY;
    let qY = !1;
    const BY = YY => {
        YY !== qY && (qY = YY, lY.n.Rp(HY.c, (0, HY.j)()))
      },
      VY = () => ((YY, QY) => "shop" === YY && QY ? "shop" : "leaderboard")((0, HY.j)().leaderboardButton, qY)
  },
  11297: (YY, QY, bY) => {
    bY.d(QY, {
      C: () => VY,
      E: () => BY,
      I: () => AY,
      L: () => fY,
      N: () => CY,
      O: () => ZY,
      P: () => GY,
      T: () => yY,
      V: () => KY,
      Y: () => jY,
      ab: () => DY,
      d: () => iY,
      eb: () => FY,
      f: () => OY,
      fb: () => xY,
      i: () => cY,
      jb: () => oY,
      kb: () => eY,
      l: () => qY,
      mb: () => dY,
      p: () => rY,
      pb: () => vY,
      q: () => mY,
      rb: () => LY,
      sb: () => uY,
      t: () => gY,
      u: () => zY,
      wb: () => PY,
      y: () => pY
    });
    var lY = bY(11278),
      HY = bY(11243);
    const vY = {
        min: 25,
        max: 500,
        step: 5
      },
      qY = {
        min: 25,
        max: 100,
        step: 5
      },
      BY = {
        min: 0,
        max: .4,
        step: .01
      },
      VY = {
        min: 25,
        max: 300,
        step: 5
      },
      yY = {
        min: .5,
        max: 6,
        step: .1
      },
      pY = (YY, QY) => {
        if (!Number.isFinite(YY)) return QY.min;
        const bY = QY.min + Math.round((YY - QY.min) / QY.step) * QY.step,
          lY = Math.min(QY.max, Math.max(QY.min, bY));
        return Math.round(1e3 * lY) / 1e3
      },
      ZY = YY => `${Math.round(YY)}%`,
      fY = YY => ZY(100 * YY),
      CY = YY => `${YY.toFixed(1)}\xd7`,
      oY = [{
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
      FY = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      xY = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      KY = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      eY = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      DY = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      GY = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      AY = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      LY = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      mY = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      PY = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      rY = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      jY = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      cY = {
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
      hY = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      wY = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      dY = lY.e.map((YY => {
        let {
          group: QY,
          actions: bY
        } = YY;
        const lY = bY.map((YY => ({
          kind: "action",
          action: YY
        })));
        return {
          titleKey: hY[QY],
          rows: "gameplay" === QY ? [...wY, ...lY] : lY
        }
      })),
      gY = HY.Z.filter((YY => "Home" !== YY)),
      zY = 1e4;
    class iY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = YY, this.openButton = QY, this.accepts = bY, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(YY, QY) {
        var bY;
        this.updateIgnored(YY, QY);
        const lY = QY - (null !== (bY = this.startMs) && void 0 !== bY ? bY : QY) >= 250;
        for (const HY of gY)
          if (HY !== this.cancelButton && lY && !this.ignoredUntilMs.has(HY) && YY.wasPressed(HY) && this.accepts(HY)) return {
            kind: "bind",
            button: HY
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (YY.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = QY
        }
        return null === this.cancelDownAtMs ? null : YY.isHeld(this.cancelButton) && QY - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : YY.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(YY) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (YY - this.cancelDownAtMs) / 700)
      }
      updateIgnored(YY, QY) {
        if (null === this.startMs) {
          this.startMs = QY;
          for (const QY of gY) YY.isDown(QY) && this.ignoredUntilMs.set(QY, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, QY + 250)
        }
        for (const [bY, lY] of this.ignoredUntilMs) {
          const HY = YY.isDown(bY);
          lY === 1 / 0 ? HY || bY !== this.openButton ? HY || this.ignoredUntilMs.delete(bY) : this.ignoredUntilMs.set(bY, QY + 250) : QY >= lY ? this.ignoredUntilMs.delete(bY) : HY && this.ignoredUntilMs.set(bY, 1 / 0)
        }
      }
    }
    const uY = 6e3;
    class OY {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(YY, QY) {
        let {
          pressed: bY,
          held: lY
        } = YY;
        if (bY) {
          const YY = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== YY && QY - YY < 1500 ? [...this.pressesAtMs, QY] : [QY], this.pressesAtMs.length >= 3) return 1
        }
        return lY ? (this.downAtMs ??= QY, Math.min(1, (QY - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11848: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => CY,
      g: () => fY,
      i: () => HY.l,
      j: () => HY.m,
      m: () => HY.o,
      o: () => HY.s
    });
    var lY = bY(3017),
      HY = bY(1598);
    const vY = YY => {
        const QY = [];
        let bY = YY;
        for (; bY && bY !== document.body;) {
          const YY = getComputedStyle(bY).zIndex;
          "auto" !== YY && QY.push(Number(YY) || 0), bY = bY.parentElement
        }
        return QY.reverse()
      },
      qY = (YY, QY) => {
        const bY = ((YY, QY) => {
          const bY = Math.max(YY.length, QY.length);
          for (let vY = 0; vY < bY; vY++) {
            var lY, HY;
            const bY = (null !== (lY = YY[vY]) && void 0 !== lY ? lY : 0) - (null !== (HY = QY[vY]) && void 0 !== HY ? HY : 0);
            if (0 !== bY) return bY
          }
          return 0
        })(vY(YY), vY(QY));
        if (0 !== bY) return bY > 0;
        if (YY.contains(QY)) return !1;
        if (QY.contains(YY)) return !0;
        const lY = YY.compareDocumentPosition(QY);
        return !!(lY & Node.DOCUMENT_POSITION_PRECEDING) || !(lY & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      BY = (YY, QY) => {
        var bY;
        return null !== (bY = qY(YY.root, QY.root)) && void 0 !== bY ? bY : YY.order > QY.order
      },
      VY = (YY, QY) => QY.some((QY => !QY.contains(YY) && !YY.contains(QY) && !0 === qY(QY, YY)));
    let yY = null,
      pY = null,
      ZY = -1;
    const fY = () => {
        var YY;
        const QY = null === (YY = document.timeline) || void 0 === YY ? void 0 : YY.currentTime,
          bY = "number" === typeof QY ? QY : null;
        if (null !== bY && bY === pY && ZY === (0, HY.e)()) return yY;
        let vY = null;
        const qY = [],
          fY = [...document.querySelectorAll("[data-pad-covers]")].filter(lY.j);
        for (const yY of (0, HY.g)()) {
          const YY = yY.getRoot(),
            QY = !!YY && (0, lY.j)(YY) && !VY(YY, fY);
          if (yY.shown && !QY && qY.push(yY), yY.shown = QY, !YY || !QY) continue;
          const bY = {
            layer: yY,
            root: YY,
            order: yY.order
          };
          vY && !BY(bY, vY) || (vY = bY)
        }
        yY = vY, pY = bY, ZY = (0, HY.e)();
        for (const lY of qY)(0, HY.h)(lY);
        return yY
      },
      CY = () => {
        const YY = fY();
        return !(null === YY || void 0 === YY || !YY.layer.close) && (YY.layer.close(), pY = null, !0)
      }
  },
  11968: (YY, QY, bY) => {
    function lY(YY, QY) {
      return 0 === YY.length ? 0 : YY[Math.min(YY.length - 1, Math.floor(QY * YY.length))]
    }

    function HY(YY) {
      return YY.toFixed(1)
    }
    bY.d(QY, {
      d: () => HY,
      e: () => lY
    })
  },
  11861: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => HY
    });
    var lY = bY(18);
    const HY = "localBlockBroken";

    function vY() {
      return {
        onPlayerChangeBlock(YY, QY, bY, vY, qY, BY) {
          "Air" === BY && lY.n.Rp(HY)
        }
      }
    }
  },
  11846: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY
    });
    var lY = bY(1566);

    function HY(YY, QY) {
      var bY, HY;
      try {
        const bY = (0, lY.b)();
        if ("function" === typeof bY) {
          const lY = new bY(YY, QY);
          if (lY.type === YY) return lY
        }
      } catch {}
      const vY = document.createEvent("Event");
      return vY.initEvent(YY, null !== (bY = null === QY || void 0 === QY ? void 0 : QY.bubbles) && void 0 !== bY && bY, null !== (HY = null === QY || void 0 === QY ? void 0 : QY.cancelable) && void 0 !== HY && HY), vY
    }
  },
  11335: (YY, QY, bY) => {
    var lY = {
      "./nintendo/A.svg": 11344,
      "./nintendo/B.svg": 11349,
      "./nintendo/Down.svg": 11357,
      "./nintendo/Home.svg": 11359,
      "./nintendo/LB.svg": 11368,
      "./nintendo/LS.svg": 11375,
      "./nintendo/LT.svg": 11377,
      "./nintendo/Left.svg": 11380,
      "./nintendo/LeftStick.svg": 11385,
      "./nintendo/Menu.svg": 11393,
      "./nintendo/RB.svg": 11398,
      "./nintendo/RS.svg": 11407,
      "./nintendo/RT.svg": 11410,
      "./nintendo/Right.svg": 11417,
      "./nintendo/RightStick.svg": 11421,
      "./nintendo/Up.svg": 11424,
      "./nintendo/View.svg": 11427,
      "./nintendo/X.svg": 11431,
      "./nintendo/Y.svg": 11439,
      "./playstation/A.svg": 11445,
      "./playstation/B.svg": 11449,
      "./playstation/Down.svg": 11458,
      "./playstation/Home.svg": 11465,
      "./playstation/LB.svg": 11470,
      "./playstation/LS.svg": 11478,
      "./playstation/LT.svg": 11485,
      "./playstation/Left.svg": 11489,
      "./playstation/LeftStick.svg": 11497,
      "./playstation/Menu.svg": 11501,
      "./playstation/RB.svg": 11504,
      "./playstation/RS.svg": 11512,
      "./playstation/RT.svg": 11519,
      "./playstation/Right.svg": 11527,
      "./playstation/RightStick.svg": 11532,
      "./playstation/Up.svg": 11541,
      "./playstation/View.svg": 11549,
      "./playstation/X.svg": 11552,
      "./playstation/Y.svg": 11561,
      "./steamdeck/A.svg": 11565,
      "./steamdeck/B.svg": 11574,
      "./steamdeck/Down.svg": 11579,
      "./steamdeck/Home.svg": 11583,
      "./steamdeck/LB.svg": 11585,
      "./steamdeck/LS.svg": 11592,
      "./steamdeck/LT.svg": 11597,
      "./steamdeck/Left.svg": 11600,
      "./steamdeck/LeftStick.svg": 11608,
      "./steamdeck/Menu.svg": 11617,
      "./steamdeck/RB.svg": 11625,
      "./steamdeck/RS.svg": 11633,
      "./steamdeck/RT.svg": 11635,
      "./steamdeck/Right.svg": 11644,
      "./steamdeck/RightStick.svg": 11650,
      "./steamdeck/Up.svg": 11659,
      "./steamdeck/View.svg": 11663,
      "./steamdeck/X.svg": 11670,
      "./steamdeck/Y.svg": 11678,
      "./xbox/A.svg": 11685,
      "./xbox/B.svg": 11687,
      "./xbox/Down.svg": 11694,
      "./xbox/Home.svg": 11701,
      "./xbox/LB.svg": 11704,
      "./xbox/LS.svg": 11709,
      "./xbox/LT.svg": 11718,
      "./xbox/Left.svg": 11726,
      "./xbox/LeftStick.svg": 11734,
      "./xbox/Menu.svg": 11738,
      "./xbox/RB.svg": 11744,
      "./xbox/RS.svg": 11748,
      "./xbox/RT.svg": 11753,
      "./xbox/Right.svg": 11761,
      "./xbox/RightStick.svg": 11767,
      "./xbox/Up.svg": 11775,
      "./xbox/View.svg": 11781,
      "./xbox/X.svg": 11789,
      "./xbox/Y.svg": 11791
    };

    function HY(YY) {
      var QY = vY(YY);
      return bY(QY)
    }

    function vY(YY) {
      if (!bY.o(lY, YY)) {
        var QY = new Error("Cannot find module '" + YY + "'");
        throw QY.code = "MODULE_NOT_FOUND", QY
      }
      return lY[YY]
    }
    HY.keys = function() {
      return Object.keys(lY)
    }, HY.resolve = vY, YY.exports = HY, HY.id = 11335
  },
  11344: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  11349: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  11357: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11359: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11368: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  11375: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11377: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  11380: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11385: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11393: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  11398: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  11407: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11410: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  11417: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11421: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11424: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11427: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  11431: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  11439: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  11445: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  11449: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  11458: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  11465: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11470: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  11478: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  11485: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  11489: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  11497: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11501: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11504: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11512: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11519: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11527: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11532: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11541: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11549: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11552: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11561: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11565: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11574: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11579: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11583: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11585: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11592: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11597: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  11600: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11608: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11617: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11625: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11633: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11635: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11644: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11650: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11659: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11663: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11670: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11678: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11685: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11687: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11694: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11701: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11704: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11709: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11718: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11726: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11734: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11738: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11744: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11748: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11753: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11761: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11767: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11775: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11781: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11789: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11791: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);