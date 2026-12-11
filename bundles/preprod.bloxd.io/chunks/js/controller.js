export const id = 38;
export const ids = [38];
export const modules = {
  10901: (xx, Ex, Hx) => {
    var Kx = {
      "./nintendo/A.svg": 10904,
      "./nintendo/B.svg": 10909,
      "./nintendo/Down.svg": 10911,
      "./nintendo/Home.svg": 10915,
      "./nintendo/LB.svg": 10919,
      "./nintendo/LS.svg": 10928,
      "./nintendo/LT.svg": 10930,
      "./nintendo/Left.svg": 10932,
      "./nintendo/LeftStick.svg": 10935,
      "./nintendo/Menu.svg": 10944,
      "./nintendo/RB.svg": 10950,
      "./nintendo/RS.svg": 10955,
      "./nintendo/RT.svg": 10963,
      "./nintendo/Right.svg": 10969,
      "./nintendo/RightStick.svg": 10973,
      "./nintendo/Up.svg": 10975,
      "./nintendo/View.svg": 10981,
      "./nintendo/X.svg": 10984,
      "./nintendo/Y.svg": 10990,
      "./playstation/A.svg": 10998,
      "./playstation/B.svg": 11002,
      "./playstation/Down.svg": 11008,
      "./playstation/Home.svg": 11015,
      "./playstation/LB.svg": 11021,
      "./playstation/LS.svg": 11024,
      "./playstation/LT.svg": 11029,
      "./playstation/Left.svg": 11035,
      "./playstation/LeftStick.svg": 11037,
      "./playstation/Menu.svg": 11043,
      "./playstation/RB.svg": 11048,
      "./playstation/RS.svg": 11054,
      "./playstation/RT.svg": 11057,
      "./playstation/Right.svg": 11060,
      "./playstation/RightStick.svg": 11062,
      "./playstation/Up.svg": 11064,
      "./playstation/View.svg": 11066,
      "./playstation/X.svg": 11073,
      "./playstation/Y.svg": 11079,
      "./steamdeck/A.svg": 11084,
      "./steamdeck/B.svg": 11091,
      "./steamdeck/Down.svg": 11094,
      "./steamdeck/Home.svg": 11102,
      "./steamdeck/LB.svg": 11106,
      "./steamdeck/LS.svg": 11109,
      "./steamdeck/LT.svg": 11114,
      "./steamdeck/Left.svg": 11121,
      "./steamdeck/LeftStick.svg": 11129,
      "./steamdeck/Menu.svg": 11137,
      "./steamdeck/RB.svg": 11143,
      "./steamdeck/RS.svg": 11145,
      "./steamdeck/RT.svg": 11149,
      "./steamdeck/Right.svg": 11151,
      "./steamdeck/RightStick.svg": 11159,
      "./steamdeck/Up.svg": 11165,
      "./steamdeck/View.svg": 11169,
      "./steamdeck/X.svg": 11177,
      "./steamdeck/Y.svg": 11183,
      "./xbox/A.svg": 11189,
      "./xbox/B.svg": 11197,
      "./xbox/Down.svg": 11204,
      "./xbox/Home.svg": 11213,
      "./xbox/LB.svg": 11217,
      "./xbox/LS.svg": 11219,
      "./xbox/LT.svg": 11228,
      "./xbox/Left.svg": 11232,
      "./xbox/LeftStick.svg": 11234,
      "./xbox/Menu.svg": 11242,
      "./xbox/RB.svg": 11251,
      "./xbox/RS.svg": 11258,
      "./xbox/RT.svg": 11263,
      "./xbox/Right.svg": 11267,
      "./xbox/RightStick.svg": 11269,
      "./xbox/Up.svg": 11275,
      "./xbox/View.svg": 11279,
      "./xbox/X.svg": 11286,
      "./xbox/Y.svg": 11294
    };

    function rx(xx) {
      var Ex = vx(xx);
      return Hx(Ex)
    }

    function vx(xx) {
      if (!Hx.o(Kx, xx)) {
        var Ex = new Error("Cannot find module '" + xx + "'");
        throw Ex.code = "MODULE_NOT_FOUND", Ex
      }
      return Kx[xx]
    }
    rx.keys = function() {
      return Object.keys(Kx)
    }, rx.resolve = vx, xx.exports = rx, rx.id = 10901
  },
  11394: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      d: () => vx,
      f: () => Bx,
      j: () => fx
    });
    var Kx = Hx(2460);

    function rx() {
      var xx, Ex;
      return null !== (xx = null === (Ex = Kx.d.get("_spectatorHud")) || void 0 === Ex ? void 0 : Ex.watchingId) && void 0 !== xx ? xx : null
    }

    function vx() {
      return null !== rx()
    }

    function Bx(xx) {
      return function() {
        vx() || xx(...arguments)
      }
    }

    function ox(xx, Ex) {
      if (null === xx || void 0 === xx) return !1;
      const Hx = rx();
      return null === Hx ? Ex(xx) : `${xx}` === `${Hx}`
    }

    function fx(xx) {
      let Ex = rx();
      return Kx.d.subscribe("_spectatorHud", (() => {
        const Hx = rx();
        Hx !== Ex && (Ex = Hx, xx(Hx))
      }))
    }
  },
  10854: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      g: () => rx,
      i: () => vx,
      j: () => hx,
      m: () => px,
      q: () => cx,
      u: () => ox,
      v: () => Kx,
      x: () => Px,
      z: () => Zx
    });
    const Kx = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      rx = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Kx
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      vx = {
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
      Bx = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      ox = xx => {
        var Ex;
        return null !== (Ex = Bx.find((Ex => Ex.includes(xx)))) && void 0 !== Ex ? Ex : [xx]
      },
      fx = Object.fromEntries(rx.flatMap((xx => {
        let {
          group: Ex,
          actions: Hx
        } = xx;
        return Hx.map((xx => [xx, Ex]))
      }))),
      cx = xx => fx[xx],
      Tx = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      px = xx => {
        var Ex;
        return [cx(xx), ...null !== (Ex = Tx[xx]) && void 0 !== Ex ? Ex : []]
      },
      hx = new Set(["menu", "inventory", "keyboard"]),
      Px = {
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
      Zx = new Set(["forward", "backward", "left", "right"])
  },
  10850: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => Tx,
      D: () => bx,
      H: () => Dx,
      b: () => dx,
      f: () => ax,
      j: () => hx,
      k: () => Px,
      l: () => Xx,
      m: () => wx,
      n: () => nx,
      o: () => ux,
      q: () => Fx,
      r: () => Ax,
      v: () => Gx,
      y: () => Qx
    });
    var Kx = Hx(10854),
      rx = Hx(10859),
      vx = Hx(10825),
      Bx = Hx(10873);
    const ox = xx => {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = Kx.e.find((Ex => {
          let [Hx] = Ex;
          return Hx === xx
        }))) || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Ex ? Ex : xx
      },
      fx = (xx, Ex) => {
        var Hx;
        const rx = ox(Ex);
        return null !== (Hx = xx[rx]) && void 0 !== Hx ? Hx : Kx.i[rx]
      },
      cx = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((xx => {
        let [Ex, Hx] = xx;
        return [
          [Ex, Hx],
          [Hx, Ex]
        ]
      }))),
      Tx = (xx, Ex) => null !== xx && void 0 !== xx ? xx : "nintendo" === Ex,
      px = xx => Tx((0, rx.g)().swapConfirmBack, (0, rx.i)()) && cx.get(xx) || xx,
      hx = xx => fx((0, rx.g)().bindings, px(xx)),
      Px = xx => Kx.i[ox(px(xx))],
      Zx = Object.keys(Kx.i),
      jx = xx => "gameplay" === (0, Kx.q)(xx) ? ["gameplay"] : (0, Kx.m)(xx),
      Yx = (xx, Ex) => {
        const Hx = jx(Ex);
        return jx(xx).some((xx => Hx.includes(xx)))
      },
      Sx = (xx, Ex, Hx) => {
        const rx = fx(xx, Ex),
          Bx = new Set((0, Kx.u)(Ex)),
          cx = [...Bx];
        for (let Kx = cx.pop(); Kx; Kx = cx.pop())
          for (const Ex of Zx) {
            const vx = fx(xx, Ex);
            Bx.has(Ex) || vx !== Hx && vx !== rx || !Yx(Kx, Ex) || (Bx.add(Ex), cx.push(Ex))
          }
        const Tx = {
          ...xx
        };
        for (const px of Bx) {
          const Ex = fx(xx, px) === rx ? Hx : rx,
            Bx = (0, Kx.m)(px).some((xx => Kx.j.has(xx)));
          if ((0, vx.D)(Ex) && Bx) return null;
          Tx[ox(px)] = Ex
        }
        for (const vx of Object.keys(Tx)) Tx[vx] === Kx.i[vx] && delete Tx[vx];
        return Tx
      },
      dx = (xx, Ex) => null !== Sx((0, rx.g)().bindings, px(xx), Ex),
      Gx = (xx, Ex) => {
        if (hx(xx) === Ex) return !0;
        const Hx = Sx((0, rx.g)().bindings, px(xx), Ex);
        return !!Hx && ((0, rx.l)({
          bindings: Hx
        }), !0)
      },
      ux = (xx, Ex) => {
        const Hx = (0, Kx.u)(Ex);
        return Zx.filter((Ex => ox(Ex) === Ex && !Hx.includes(Ex) && fx(xx, px(Ex)) !== hx(Ex)))
      },
      ax = ["southpaw", "triggersSwapped"],
      Rx = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      tx = xx => Object.keys(Rx[xx]),
      Ax = (xx, Ex) => "southpaw" === xx ? Ex.swapSticks : tx(xx).every((Hx => fx(Ex.bindings, Hx) === Rx[xx][Hx])),
      bx = (xx, Ex) => {
        const Hx = (0, rx.g)();
        let vx = Hx.bindings;
        for (const rx of tx(xx)) {
          const Hx = Ex ? Rx[xx][rx] : Kx.i[rx];
          if (vx = Sx(vx, rx, Hx), !vx) return !1
        }
        return (0, rx.l)({
          swapSticks: "southpaw" === xx ? Ex : Hx.swapSticks,
          bindings: vx
        }), !0
      },
      Qx = () => {
        (0, rx.l)({
          swapSticks: !1,
          bindings: {}
        })
      },
      nx = () => (0, rx.g)().swapSticks ? "RightStick" : "LeftStick",
      wx = () => (0, rx.g)().swapSticks ? "LeftStick" : "RightStick",
      Dx = xx => (0, rx.g)().swapSticks && (0, vx.D)(xx),
      Fx = xx => Dx(xx) ? nx() : wx(),
      Xx = xx => {
        if (Kx.z.has(xx)) return nx();
        const Ex = Kx.x[xx];
        return Ex && ("leaderboard" !== Ex || (0, Bx.d)(xx, (0, Bx.b)())) ? hx(Ex) : null
      }
  },
  10808: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      ControllerCategory: () => po,
      ControllerGlyph: () => Pr,
      ControllerRoot: () => TB,
      PadLobbyShortcuts: () => nB,
      PadSneakChip: () => SB,
      PadTooltip: () => GB,
      attachPressToContinue: () => IB,
      getBoundButton: () => Tx.j,
      getControllerSettings: () => hx.g,
      getGlyphForNoaAction: () => Tx.l,
      getInventoryCursorState: () => Po,
      getMenuShortcutButton: () => mH,
      getPadGlyphIconName: () => ZB,
      getPadGlyphIconUrl: () => jB,
      getPadRepeatTiming: () => jx.f,
      handOverPadFocus: () => jo,
      hasActivePad: () => ho,
      isPadSteppingSlots: () => Zo
    });
    const Kx = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var rx = Hx(1391),
      vx = Hx(1729),
      Bx = Hx(10817),
      ox = Hx(89),
      fx = Hx(25),
      cx = Hx(30),
      Tx = Hx(10850),
      px = Hx(10876),
      hx = Hx(10859),
      Px = Hx(10879),
      Zx = Hx(10825),
      jx = Hx(11310),
      Yx = Hx(11319),
      Sx = Hx(2090);
    const dx = (xx, Ex, Hx) => Math.max(Ex, Math.min(Hx, xx)),
      Gx = xx => Math.min(xx.width, xx.height) / 720,
      ux = xx => Math.max(.15, xx);
    class ax {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(xx, Ex) {
        const Hx = Math.hypot(xx.x, xx.y) >= (xx => Math.max(.3, xx))(Ex);
        return this.locked ? (this.locked = Hx, !1) : Hx
      }
    }
    const Rx = (xx, Ex) => {
        const Hx = dx(Ex.dtMs, 0, 100),
          Kx = Hx / 1e3,
          rx = Gx(Ex.viewport) * (Ex.cursorSpeedPercent / 100),
          vx = (0, Zx.k)(Ex.stick, ux(Ex.moveDeadzone)),
          Bx = Math.hypot(vx.x, vx.y),
          ox = ((xx, Ex, Hx) => {
            if (Ex < .3) return 0;
            const Kx = Hx / 350;
            return Ex >= .85 ? Math.min(1, xx + Kx) : Math.max(0, xx - Kx)
          })(xx.speedRamp, Bx, Hx);
        let fx = xx.x,
          cx = xx.y;
        if (Bx > 0) {
          const xx = .45 + .55 * ox,
            Hx = Ex.context.overInteractive ? .45 : 1,
            Tx = 1400 * (xx => {
              const Ex = dx(xx, 0, 1);
              return .3 * Ex + .7 * Ex * Ex
            })(Bx) * rx * xx * Hx;
          fx += vx.x / Bx * Tx * Kx, cx += vx.y / Bx * Tx * Kx
        }
        const Tx = Math.hypot(Ex.dpad.x, Ex.dpad.y);
        if (Tx > 0) {
          const xx = 500 * rx;
          fx += Ex.dpad.x / Tx * xx * Kx, cx += Ex.dpad.y / Tx * xx * Kx
        }
        const px = Ex.context.magnetTarget;
        if (px && Bx < .3 && 0 === Tx) {
          const xx = ((xx, Ex, Hx, Kx, rx) => {
            const vx = Ex.x - xx.x,
              Bx = Ex.y - xx.y,
              ox = Math.hypot(vx, Bx);
            if (0 === ox) return {
              x: 0,
              y: 0
            };
            const fx = Math.min(ox, rx * (1 - Kx / .3));
            let cx = vx / ox * fx,
              Tx = Bx / ox * fx;
            if (Kx > 0) {
              const xx = Hx.x / Kx,
                Ex = Hx.y / Kx,
                rx = cx * xx + Tx * Ex;
              rx < 0 && (cx -= rx * xx, Tx -= rx * Ex)
            }
            return {
              x: cx,
              y: Tx
            }
          })({
            x: fx,
            y: cx
          }, px, vx, Bx, 120 * Gx(Ex.viewport) * Kx);
          fx += xx.x, cx += xx.y
        }
        return {
          x: dx(fx, 0, Math.max(0, Ex.viewport.width - 1)),
          y: dx(cx, 0, Math.max(0, Ex.viewport.height - 1)),
          speedRamp: ox
        }
      },
      tx = xx => {
        const Ex = (0, Zx.k)(xx, .2);
        return 0 !== Ex.x || 0 !== Ex.y
      },
      Ax = (xx, Ex) => {
        const Hx = (0, Zx.k)(xx, .2),
          Kx = Math.hypot(Hx.x, Hx.y);
        if (0 === Kx) return {
          x: 0,
          y: 0
        };
        const rx = Kx * Kx * 1600,
          vx = dx(Ex, 0, 100) / 1e3;
        return {
          x: Hx.x / Kx * rx * vx,
          y: Hx.y / Kx * rx * vx
        }
      },
      bx = (xx, Ex) => "y" === Ex ? xx.scrollHeight > xx.clientHeight + 1 : xx.scrollWidth > xx.clientWidth + 1,
      Qx = (xx, Ex) => {
        if (!bx(xx, Ex)) return !1;
        const Hx = getComputedStyle(xx),
          Kx = "y" === Ex ? Hx.overflowY : Hx.overflowX;
        return "auto" === Kx || "scroll" === Kx
      },
      nx = (xx, Ex, Hx) => {
        for (let vx = xx instanceof HTMLElement ? xx : null !== (Kx = null === xx || void 0 === xx ? void 0 : xx.parentElement) && void 0 !== Kx ? Kx : null; vx; vx = vx.parentElement) {
          var Kx;
          if (Qx(vx, Ex)) return vx;
          if (vx === Hx) return null
        }
        if (Hx) return null;
        const rx = document.scrollingElement;
        return rx instanceof HTMLElement && bx(rx, Ex) ? rx : null
      },
      wx = new WeakMap,
      Dx = (xx, Ex) => {
        const Hx = performance.now(),
          Kx = wx.get(xx);
        if (Kx && Kx.axis === Ex && Hx - Kx.atMs < 500 && (!Kx.container || Kx.container.isConnected)) return Kx.container;
        const rx = Fx(xx, Ex);
        return wx.set(xx, {
          axis: Ex,
          atMs: Hx,
          container: rx
        }), rx
      },
      Fx = (xx, Ex) => {
        let Hx = Qx(xx, Ex) ? xx : null,
          Kx = Hx ? Hx.clientWidth * Hx.clientHeight : 0;
        for (const rx of xx.querySelectorAll("*")) {
          const xx = rx.clientWidth * rx.clientHeight;
          xx > Kx && Qx(rx, Ex) && (Hx = rx, Kx = xx)
        }
        return Hx
      },
      Xx = (xx, Ex, Hx) => "y" === Ex ? Hx < 0 ? xx.scrollTop > 0 : xx.scrollTop + xx.clientHeight < xx.scrollHeight - 1 : Hx < 0 ? xx.scrollLeft > 0 : xx.scrollLeft + xx.clientWidth < xx.scrollWidth - 1,
      qx = (xx, Ex, Hx) => {
        "y" === Ex ? xx.scrollBy({
          top: Hx,
          behavior: "instant"
        }) : xx.scrollBy({
          left: Hx,
          behavior: "instant"
        })
      },
      gx = xx => {
        if (!xx || xx === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Ex = xx.getBoundingClientRect(),
          Hx = Math.max(0, Ex.left),
          Kx = Math.max(0, Ex.top);
        return new DOMRect(Hx, Kx, Math.min(window.innerWidth, Ex.right) - Hx, Math.min(window.innerHeight, Ex.bottom) - Kx)
      },
      Vx = (xx, Ex) => xx.left < Ex.right && Ex.left < xx.right && xx.top < Ex.bottom && Ex.top < xx.bottom;
    var Ix = Hx(76),
      lx = Hx(1311),
      yx = Hx.n(lx),
      Ux = Hx(1482);
    let kx = 0,
      Mx = !1;
    class Jx {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(xx) {
        this.element = xx, this.shownKey = "", this.gap = null
      }
      show(xx) {
        const Ex = this.element;
        if (!Ex) return;
        const Hx = xx ? this.keepOnScreen(Ex, xx) : null,
          Kx = Hx ? `${Hx.left},${Hx.top},${Hx.width},${Hx.height}` : "";
        if (Kx === this.shownKey) return;
        const rx = "" === this.shownKey;
        this.shownKey = Kx, Ex.classList.toggle("Visible", null !== Hx), Hx && (Ex.classList.toggle("Snap", rx), Ex.style.width = `${Hx.width}px`, Ex.style.height = `${Hx.height}px`, Ex.style.transform = `translate(${Hx.left}px, ${Hx.top}px)`, rx && (Ex.offsetWidth, Ex.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(xx, Ex) {
        var Hx;
        const Kx = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Mx){Mx=!0;const xx=document.createElement("div");xx.setAttribute("aria-hidden","true"),xx.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(xx),new ResizeObserver((()=>{kx++})).observe(xx)}return String(kx)})()}`;
        (null === (Hx = this.gap) || void 0 === Hx ? void 0 : Hx.key) !== Kx && (this.gap = {
          px: parseFloat(getComputedStyle(xx).paddingLeft) || 0,
          key: Kx
        });
        const rx = this.gap.px + 2,
          vx = Math.max(Ex.left, rx),
          Bx = Math.max(Ex.top, rx),
          ox = Math.min(Ex.left + Ex.width, window.innerWidth - rx),
          fx = Math.min(Ex.top + Ex.height, window.innerHeight - rx);
        return ox <= vx || fx <= Bx ? Ex : {
          left: vx,
          top: Bx,
          width: ox - vx,
          height: fx - Bx
        }
      }
    }
    const ex = xx => {
      let {
        placer: Ex,
        className: Hx
      } = xx;
      const Kx = (0, Ix.useCallback)((xx => {
        Ex.setElement(xx)
      }), [Ex]);
      return (0, Ux.jsx)("div", {
        ref: Kx,
        className: yx()("PadReticle", Hx),
        "aria-hidden": !0
      })
    };
    var mx = Hx(11321);
    const Lx = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Ox = new class {
      constructor() {
        this.state = Lx, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(xx) {
        if (Ex = this.state, Hx = xx, (Ex.visible || Hx.visible) && (Ex.visible !== Hx.visible || Ex.x !== Hx.x || Ex.y !== Hx.y || Ex.pressed !== Hx.pressed)) {
          var Ex, Hx;
          this.state = xx;
          for (const Ex of this.listeners) Ex(xx)
        }
      }
      hide() {
        this.set(Lx)
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    };
    var Wx = Hx(11333);
    const ix = (xx, Ex) => {
        let {
          kind: Hx,
          holding: Kx,
          hasPress: rx,
          hasBack: vx,
          slotHasItem: Bx
        } = Ex;
        switch (xx) {
          case "primary":
            return "slot" === Hx ? "slotPrimary" : "recipe" === Hx || "button" === Hx ? rx ? "pressPrimary" : "click" : "textField" === Hx ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Hx ? "slotSecondary" : "button" !== Hx && "recipe" !== Hx || !rx ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Hx && Bx ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Hx && Bx && !Kx ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Kx ? "cancel" : vx ? "pressBack" : "close"
        }
      },
      zx = xx => {
        const Ex = [];
        if (xx.hotbarPicking) return Ex.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Ex.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Ex;
        if (xx.holding) "slot" === xx.kind ? (Ex.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Ex.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === xx.kind && Ex.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Ex.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Ex.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), xx.openButtonCloses && Ex.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Hx;
          "slot" === xx.kind && xx.slotHasItem ? (Ex.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Ex.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Ex.push({
            actions: ["inventoryQuickMove"],
            labelKey: xx.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Ex.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Ex.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== xx.kind && "recipe" !== xx.kind || !xx.pressHints ? "button" === xx.kind || "recipe" === xx.kind ? Ex.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === xx.kind && Ex.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (xx.pressHints.primary && Ex.push({
            actions: ["inventoryPrimary"],
            labelKey: xx.pressHints.primary
          }), xx.pressHints.secondary && Ex.push({
            actions: ["inventorySecondary"],
            labelKey: xx.pressHints.secondary
          }));
          const Kx = null === (Hx = xx.pressHints) || void 0 === Hx ? void 0 : Hx.back;
          Kx && Ex.push({
            actions: ["inventoryClose"],
            labelKey: Kx
          });
          const rx = [];
          xx.openButtonCloses && rx.push("inventory"), Kx || rx.push("inventoryClose"), rx.length > 0 && Ex.push({
            actions: rx,
            labelKey: "inventoryClose"
          })
        }
        return Ex.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), xx.hasCategories ? Ex.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : xx.hasList && Ex.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Ex
      };
    var Nx = Hx(11342),
      Cx = Hx(2922);
    class sx {
      constructor(xx) {
        this.probes = xx, this.byContainer = new Map, this.byParent = new Map
      }
      find(xx, Ex) {
        const Hx = nx(xx, "y", Ex);
        if (!Hx) return null;
        let Kx = this.byContainer.get(Hx);
        return Kx || (this.probes.push({
          element: Hx,
          rect: KE(Hx.getBoundingClientRect())
        }), Kx = {
          container: Hx,
          box: gx(Hx),
          group: HE(Hx)
        }, this.byContainer.set(Hx, Kx)), Kx
      }
      findForParent(xx, Ex) {
        let Hx = this.byParent.get(xx);
        return void 0 === Hx && (Hx = this.find(xx, Ex), this.byParent.set(xx, Hx)), Hx
      }
    }
    const xE = new WeakMap;
    let EE = 0;
    const HE = xx => {
        let Ex = xE.get(xx);
        return Ex || (Ex = "el:" + EE++, xE.set(xx, Ex)), Ex
      },
      KE = xx => ({
        left: xx.left,
        top: xx.top,
        width: xx.width,
        height: xx.height
      }),
      rE = xx => xx.width > 0 && xx.height > 0,
      vE = (xx, Ex) => rE(xx) && xx.left + xx.width > 0 && xx.top + xx.height > 0 && xx.left < Ex.width && xx.top < Ex.height,
      BE = (xx, Ex, Hx) => {
        const Kx = xx.top + xx.height / 2;
        return vE(xx, Ex) && (!Hx || Kx >= Hx.top && Kx <= Hx.bottom)
      },
      oE = xx => ({
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2
      }),
      fE = (xx, Ex, Hx) => xx < 0 ? Hx >= 0 ? 0 : Ex - 1 : ((xx + Hx) % Ex + Ex) % Ex,
      cE = xx => "Left" === xx || "Right" === xx,
      TE = (xx, Ex, Hx) => {
        const Kx = cE(Hx),
          rx = Kx ? xx.top : xx.left,
          vx = Kx ? xx.height : xx.width,
          Bx = Kx ? Ex.top : Ex.left,
          ox = Kx ? Ex.height : Ex.width,
          fx = Math.max(0, Math.max(Bx - (rx + vx), rx - (Bx + ox)));
        return vx > 1.5 * ox ? {
          gap: fx,
          offset: Math.max(0, Bx - rx) + .1 * Math.max(0, rx - Bx)
        } : {
          gap: fx,
          offset: Math.abs(Bx + ox / 2 - (rx + vx / 2))
        }
      },
      pE = (xx, Ex, Hx) => {
        const Kx = ((xx, Ex, Hx) => {
          const Kx = oE(xx),
            rx = oE(Ex),
            vx = cE(Hx) ? Math.min(xx.width, Ex.width) / 4 : Math.min(xx.height, Ex.height) / 4;
          switch (Hx) {
            case "Right":
              return rx.x - Kx.x >= vx ? Math.max(0, Ex.left - (xx.left + xx.width)) : null;
            case "Left":
              return Kx.x - rx.x >= vx ? Math.max(0, xx.left - (Ex.left + Ex.width)) : null;
            case "Down":
              return rx.y - Kx.y >= vx ? Math.max(0, Ex.top - (xx.top + xx.height)) : null;
            case "Up":
              return Kx.y - rx.y >= vx ? Math.max(0, xx.top - (Ex.top + Ex.height)) : null
          }
        })(xx, Ex, Hx);
        if (null === Kx) return null;
        const rx = TE(xx, Ex, Hx);
        return Kx + 3 * rx.gap + .5 * rx.offset
      },
      hE = (xx, Ex) => Ex.visible || null !== Ex.scrollGroup && Ex.scrollGroup === xx.scrollGroup,
      PE = (xx, Ex, Hx, Kx) => {
        let rx = null,
          vx = 1 / 0;
        for (const Bx of Ex) {
          if (Bx.key === xx.key || !hE(xx, Bx) || !Kx(Bx)) continue;
          const Ex = pE(xx.rect, Bx.rect, Hx);
          null !== Ex && Ex < vx && (rx = Bx, vx = Ex)
        }
        return rx
      },
      ZE = (xx, Ex, Hx) => {
        const Kx = PE(xx, Ex, Hx, (() => !0));
        if (!Kx || cE(Hx) || null === xx.scrollGroup || Kx.scrollGroup === xx.scrollGroup) return Kx;
        const rx = PE(xx, Ex, Hx, (Ex => 0 === TE(xx.rect, Ex.rect, Hx).gap));
        return null !== rx && void 0 !== rx ? rx : Kx
      },
      jE = (xx, Ex, Hx) => {
        let Kx = null,
          rx = 1 / 0;
        for (const vx of Ex) {
          if (!vx.visible || Hx && !Hx(vx)) continue;
          const Ex = oE(vx.rect),
            Bx = Math.hypot(Ex.x - xx.x, Ex.y - xx.y);
          Bx < rx && (Kx = vx, rx = Bx)
        }
        return Kx
      },
      YE = xx => {
        const {
          rect: Ex,
          clip: Hx
        } = xx;
        if (!Hx) return Ex;
        const Kx = Math.max(Ex.left, Hx.left),
          rx = Math.max(Ex.top, Hx.top);
        return {
          left: Kx,
          top: rx,
          width: Math.min(Ex.left + Ex.width, Hx.left + Hx.width) - Kx,
          height: Math.min(Ex.top + Ex.height, Hx.top + Hx.height) - rx
        }
      },
      SE = (xx, Ex) => Ex.x >= xx.left && Ex.x < xx.left + xx.width && Ex.y >= xx.top && Ex.y < xx.top + xx.height,
      dE = (xx, Ex) => {
        let Hx = null,
          Kx = 1 / 0;
        for (const rx of Ex) {
          const Ex = YE(rx);
          (rx.visible || rx.clip) && SE(Ex, xx) && (Ex.width * Ex.height < Kx && (Hx = rx, Kx = Ex.width * Ex.height))
        }
        return Hx
      },
      GE = xx => {
        let Ex = null;
        for (const Hx of xx) {
          if (!Hx.visible) continue;
          if (!Ex) {
            Ex = Hx;
            continue
          }
          const xx = Math.min(Ex.rect.height, Hx.rect.height) / 2,
            Kx = Hx.rect.top - Ex.rect.top;
          (Kx < -xx || Math.abs(Kx) <= xx && Hx.rect.left < Ex.rect.left) && (Ex = Hx)
        }
        return Ex
      },
      uE = (xx, Ex, Hx, Kx, rx) => {
        const vx = rx % Ex,
          Bx = Math.floor(rx / Ex);
        return {
          left: xx.left + vx * Hx,
          top: xx.top + Bx * Kx,
          width: xx.width,
          height: xx.height
        }
      },
      aE = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      RE = ".LazyLoadedItemWrapper",
      tE = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      AE = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      bE = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      QE = xx => xx.hasAttribute("data-inven-idx") ? "slot" : xx.hasAttribute("data-recipe-key") ? "recipe" : xx.hasAttribute("data-craft-ingredient") || (0, Cx.x)(xx) ? "info" : (0, mx.M)(xx) ? "textField" : "button",
      nE = (xx, Ex) => "slot" === Ex ? Number(xx.getAttribute("data-inven-idx")) : null,
      wE = xx => xx.matches(RE) ? xx.querySelector(tE) : xx,
      DE = xx => {
        var Ex, Hx;
        return {
          element: xx,
          recipe: null !== (Ex = xx && (null === (Hx = wE(xx)) || void 0 === Hx ? void 0 : Hx.getAttribute("data-recipe-key"))) && void 0 !== Ex ? Ex : null
        }
      },
      FE = xx => {
        const Ex = wE(xx);
        if (!Ex) return {
          kind: "pending",
          idx: null
        };
        const Hx = QE(Ex);
        return {
          kind: Hx,
          idx: nE(Ex, Hx)
        }
      },
      XE = xx => {
        const Ex = [];
        for (const [Hx, Kx] of AE) {
          xx.matches(Kx) && Ex.push([Hx, xx]);
          for (const rx of xx.querySelectorAll(Kx)) Ex.push([Hx, rx])
        }
        return Ex
      },
      qE = (xx, Ex) => {
        for (const [Hx, Kx] of xx)
          if (Kx.contains(Ex)) return Hx;
        return "other"
      },
      gE = (xx, Ex, Hx, Kx, rx, vx, Bx, ox) => {
        var fx;
        const cx = xx.children,
          Tx = KE(cx[0].getBoundingClientRect()),
          px = [{
            element: cx[0],
            rect: Tx
          }];
        if (vx.push(px[0]), 0 === Tx.width || 0 === Tx.height) return;
        let hx = 1;
        for (; hx < cx.length && Math.abs(cx[hx].getBoundingClientRect().top - Tx.top) < 1;) hx++;
        const Px = xx => {
            const Ex = {
              element: cx[xx],
              rect: KE(cx[xx].getBoundingClientRect())
            };
            return vx.push(Ex), px.push(Ex), Ex.rect
          },
          Zx = hx > 1 ? Px(1).left - Tx.left : Tx.width,
          jx = cx.length > hx ? Px(hx).top - Tx.top : Tx.height,
          Yx = Bx.find(xx, Ex);
        let Sx = null;
        if (Yx) {
          var dx;
          const {
            container: xx,
            box: Ex
          } = Yx;
          Sx = null !== (dx = ox.get(xx)) && void 0 !== dx ? dx : null, Sx || (Sx = {
            top: xx.scrollTop,
            left: xx.scrollLeft,
            box: Ex,
            viewport: Kx,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, ox.set(xx, Sx)), Sx.probes.push(...px)
        }
        const Gx = rx.length;
        for (let tx = 0; tx < cx.length; tx++) {
          var ux, ax, Rx;
          const xx = cx[tx],
            Ex = uE(Tx, hx, Zx, jx, tx),
            vx = xx.firstElementChild ? xx.querySelector(tE) : null,
            Bx = vx ? QE(vx) : "pending";
          rx.push({
            key: HE(xx),
            rect: Ex,
            panel: Hx,
            scrollGroup: null !== (ux = null === Yx || void 0 === Yx ? void 0 : Yx.group) && void 0 !== ux ? ux : null,
            visible: BE(Ex, Kx, null === Yx || void 0 === Yx ? void 0 : Yx.box),
            clip: null !== (ax = null === Yx || void 0 === Yx ? void 0 : Yx.box) && void 0 !== ax ? ax : null,
            element: xx,
            kind: Bx,
            idx: vx ? nE(vx, Bx) : null,
            scrollContainer: null !== (Rx = null === Yx || void 0 === Yx ? void 0 : Yx.container) && void 0 !== Rx ? Rx : null
          })
        }
        null === (fx = Sx) || void 0 === fx || fx.targets.push(...rx.slice(Gx))
      },
      VE = xx => xx instanceof Element && null !== xx.closest(RE),
      IE = xx => null !== xx.scrollContainer && VE(xx.element);
    class lE {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(xx, Ex, Hx, Kx) {
        this.latched = {
          source: xx,
          focusKey: Ex,
          sinceMs: Hx,
          hold: {
            id: ++this.presses,
            holdMs: Kx
          }
        }
      }
      update(xx, Ex, Hx) {
        const Kx = this.latched;
        return Kx ? xx && Ex === Kx.focusKey ? Hx - Kx.sinceMs < Kx.hold.holdMs ? null : (this.latched = null, Kx.source) : (this.latched = null, null) : null
      }
      getHold() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.latched) || void 0 === Ex ? void 0 : Ex.hold) && void 0 !== xx ? xx : null
      }
      reset() {
        this.latched = null
      }
    }
    var yE = Hx(11349);
    const UE = {
        kind: "none"
      },
      kE = xx => ({
        x: xx.clientX,
        y: xx.clientY
      }),
      ME = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class JE {
      constructor() {
        this.hovered = UE, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(xx, Ex, Hx, Kx, rx) {
        const vx = null !== Ex ? {
            kind: "slot",
            idx: Ex
          } : Hx ? {
            kind: "element",
            element: Hx
          } : UE,
          Bx = `${rx}|${Math.round(Kx.clientX)},${Math.round(Kx.clientY)}`,
          ox = (fx = this.hovered, cx = vx, "slot" === fx.kind && "slot" === cx.kind ? fx.idx === cx.idx : "element" === fx.kind && "element" === cx.kind ? fx.element === cx.element : fx.kind === cx.kind);
        var fx, cx;
        if (ox && Bx === this.signature) return;
        const Tx = !ox || rx !== this.holding || "" === this.signature;
        this.signature = Bx, this.holding = rx, this.lastPoint = Kx;
        const px = this.hovered;
        if (this.hovered = vx, "slot" === vx.kind) return this.leaveElement(px, null, Kx), void(Tx ? xx.hover(vx.idx, Kx) : xx.moveTo(Kx));
        if (ox) return void("element" === vx.kind ? (0, mx.o)(vx.element, vx.element, kE(Kx)) : xx.hover(null, Kx));
        xx.hover(null, Kx);
        const hx = "element" === vx.kind ? vx.element : null;
        "element" === px.kind ? (0, mx.o)(px.element, hx, kE(Kx)) : hx && (0, mx.o)(null, hx, kE(Kx))
      }
      invalidate() {
        this.signature = ""
      }
      clear(xx) {
        const Ex = this.hovered;
        this.hovered = UE, this.signature = "", "none" !== Ex.kind && (this.leaveElement(Ex, null, this.lastPoint), xx && "slot" === Ex.kind && xx.hover(null, this.lastPoint))
      }
      leaveElement(xx, Ex, Hx) {
        "element" === xx.kind && (0, mx.o)(xx.element, Ex, kE(Hx))
      }
    }
    class eE {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(xx, Ex) {
        tx(xx) && (this.lastTiltedMs = Ex)
      }
      allowsClick(xx) {
        return xx - this.lastTiltedMs > 150
      }
    }
    class mE {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(xx) {
        return 0 !== (0, Zx.k)(xx, .2).y
      }
      step(xx, Ex, Hx) {
        xx !== this.container && (this.container = xx, this.remainder = 0);
        const Kx = Ax(Ex, Hx).y;
        if (0 === Kx) return this.remainder = 0, !1;
        const rx = this.remainder + Kx,
          vx = Math.trunc(rx);
        if (this.remainder = rx - vx, 0 === vx) return !1;
        const Bx = xx.scrollTop;
        return xx.scrollTop = Bx + vx, xx.scrollTop !== Bx
      }
      current() {
        var xx;
        return null !== (xx = this.container) && void 0 !== xx && xx.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var LE = Hx(11352);
    const OE = "[data-pad-inventory-default]",
      WE = ".HotBarGameItemsContainer .InvenItem.Selected",
      iE = {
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
      zE = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      NE = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      CE = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      sE = [...NE, ...CE],
      xH = () => {
        return xx = (0, Tx.j)("inventory"), !sE.map(Tx.j).includes(xx) && !(0, Zx.D)(xx);
        var xx
      },
      EH = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      HH = (xx, Ex) => {
        const Hx = !(null === Ex || void 0 === Ex || !Ex.isHolding());
        return function(xx, Ex) {
          const Hx = xx.find((xx => xx.visible && Ex(xx)));
          if (Hx) return Hx;
          for (var Kx = arguments.length, rx = new Array(Kx > 2 ? Kx - 2 : 0), vx = 2; vx < Kx; vx++) rx[vx - 2] = arguments[vx];
          for (const Bx of rx) {
            const Ex = GE(xx.filter(Bx));
            if (Ex) return Ex
          }
          return GE(xx)
        }(xx, (xx => {
          const {
            element: Ex
          } = xx;
          return Ex.matches(OE) || null !== Ex.querySelector(OE) || Ex.matches(WE)
        }), (xx => "slot" === xx.kind ? Hx || null !== xx.idx && !(null === Ex || void 0 === Ex || !Ex.hasItemAt(xx.idx)) : "recipe" === xx.kind || "pending" === xx.kind), (xx => "slot" === xx.kind || "button" === xx.kind))
      };
    class KH {
      constructor() {
        this.set = null, this.observer = new MutationObserver((xx => {
          xx.some((xx => !VE(xx.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = xx => {
          this.scrolled(xx.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const xx = [],
              Ex = [];
            let Hx = !1;
            const Kx = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              rx = new Map,
              vx = new sx(Ex);
            for (const px of document.querySelectorAll(aE)) {
              const Tx = XE(px);
              Hx ||= null !== px.querySelector(".CreativeCategoryTab");
              for (const Hx of px.querySelectorAll(`${RE}:first-child`)) {
                const Bx = Hx.parentElement;
                gE(Bx, px, qE(Tx, Bx), Kx, xx, Ex, vx, rx)
              }
              for (const Hx of px.querySelectorAll(tE)) {
                var Bx, ox, fx, cx;
                if (Hx.closest(RE) || Hx.closest("[data-pad-ignore]")) continue;
                const hx = null === (Bx = Hx.parentElement) || void 0 === Bx ? void 0 : Bx.closest(tE);
                if (hx && px.contains(hx)) continue;
                const Px = QE(Hx),
                  Zx = nE(Hx, Px);
                if (-1 === Zx) continue;
                const jx = KE(Hx.getBoundingClientRect());
                Ex.push({
                  element: Hx,
                  rect: jx
                });
                const Yx = vx.findForParent(Hx.parentElement, px),
                  Sx = Yx && !rx.has(Yx.container) ? Yx : null;
                (Sx ? rE(jx) : vE(jx, Kx)) && xx.push({
                  key: HE(Hx),
                  rect: jx,
                  panel: qE(Tx, Hx),
                  scrollGroup: null !== (ox = null === Sx || void 0 === Sx ? void 0 : Sx.group) && void 0 !== ox ? ox : null,
                  visible: BE(jx, Kx, null === Sx || void 0 === Sx ? void 0 : Sx.box),
                  clip: null !== (fx = null === Sx || void 0 === Sx ? void 0 : Sx.box) && void 0 !== fx ? fx : null,
                  element: Hx,
                  kind: Px,
                  idx: Zx,
                  scrollContainer: null !== (cx = null === Sx || void 0 === Sx ? void 0 : Sx.container) && void 0 !== cx ? cx : null
                })
              }
            }
            for (const [px, hx] of rx) hx.holdsOthers = Ex.some((xx => xx.element !== px && px.contains(xx.element) && !xx.element.closest(RE)));
            const Tx = new Map;
            for (const px of xx) Tx.set(px.element, px);
            return {
              targets: xx,
              byElement: Tx,
              hasCategories: Hx,
              probes: Ex,
              scrollers: rx
            }
          })(), this.observer.disconnect();
          for (const xx of document.querySelectorAll(aE)) this.observer.observe(xx, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(xx) {
        !this.set || xx instanceof Element && ((xx, Ex) => {
          const Hx = xx.scrollers.get(Ex);
          if (!Hx || Hx.holdsOthers || Ex.scrollLeft !== Hx.left) return !1;
          const Kx = Ex.scrollTop - Hx.top;
          if (0 === Kx) return !0;
          Hx.top = Ex.scrollTop;
          for (const rx of Hx.probes) rx.rect.top -= Kx;
          for (const rx of Hx.targets) rx.rect.top -= Kx, rx.visible = BE(rx.rect, Hx.viewport, Hx.box);
          return !0
        })(this.set, xx) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((xx => {
          return Ex = xx.rect, Hx = xx.element.getBoundingClientRect(), !(Ex.left === Hx.left && Ex.top === Hx.top && Ex.width === Hx.width && Ex.height === Hx.height);
          var Ex, Hx
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const rH = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Zx.x.map((xx => [xx, (0, jx.e)(Zx.B)]))), this.stickRepeat = new Zx.c((0, jx.e)(Zx.eb)), this.pageUpTimer = (0, jx.e)(Zx.Z), this.pageDownTimer = (0, jx.e)(Zx.Z), this.stickGate = new ax, this.pointer = null, this.activePress = null, this.dropLatch = new lE, this.scroller = new mE, this.scrollStickClick = new eE, this.hover = new JE, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Jx, this.targets = new KH, this.hasCategories = !1, this.wasShowing = !1, this.state = yE.d, this.isActive = () => (0, Nx.j)(), this.isShowing = () => "inventory" === px.e.getActiveConsumerName() && (0, Px.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Nx.g)()), (0, Nx.j)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var xx;
            this.reopenSlotIdx = null !== (xx = this.focused ? FE(this.focused).idx : null) && void 0 !== xx ? xx : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Nx.u)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = xx => {
            (0, ox.unstable_batchedUpdates)((() => {
              this.frame(xx)
            }))
          }, this.shouldBlockRealPointer = xx => xx.isTrusted && !(0, Sx.q)(xx) && this.isShowing(), this.noteRealPointer = xx => {
            xx instanceof MouseEvent && xx.isTrusted && !(0, Sx.q)(xx) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = xx.clientX, this.lastRealPointer.y = xx.clientY)
          }, this.wakePressActs = xx => {
            var Ex;
            return xx === (0, Tx.j)("inventoryClose") ? !(null !== (Ex = (0, Nx.g)()) && void 0 !== Ex && Ex.isHolding()) : !(xx !== (0, Tx.j)("inventory") || !xH()) || ((0, Zx.D)(xx) ? this.isNavButton(xx) : CE.some((Ex => (0, Tx.j)(Ex) === xx)))
          }
        }
        frame(xx) {
          var Ex, Hx, Kx, rx, vx;
          const Bx = (0, Nx.g)();
          if (!(0, Px.l)()) return void(this.wasShowing && (this.endInteraction(Bx), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), xx.wokeDevice && this.focusWakePointer(!(null === Bx || void 0 === Bx || !Bx.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, hx.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const ox = performance.now();
          this.handleNavigation(xx, ox), this.handlePanels(xx), this.handlePaging(xx, ox), this.handleScroll(xx), this.handleButtons(xx, ox, Bx), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const fx = this.ensureFocus(),
            cx = this.focusContext(Bx);
          this.ring.show(fx);
          const px = "slot" === cx.kind ? cx.idx : null,
            Zx = null !== (Ex = null === (Hx = cx.actionElement) || void 0 === Hx ? void 0 : Hx.querySelector(".DoCraftItem")) && void 0 !== Ex ? Ex : cx.actionElement;
          this.pointer ? (this.hover.sync(Bx, px, Zx, ((xx, Ex) => {
            const Hx = Ex ? ME() : 0;
            return {
              clientX: xx.x - Hx,
              clientY: xx.y - Hx
            }
          })(this.pointer, cx.holding), cx.holding), Ox.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: xx.isHeld((0, Tx.j)("inventoryPrimary"))
          })) : fx && this.focused && this.hover.sync(Bx, px, Zx, ((xx, Ex) => {
            if (!Ex) return {
              clientX: xx.left + xx.width - 10,
              clientY: xx.top + xx.height / 2 - 10
            };
            const Hx = ME();
            return {
              clientX: xx.left + xx.width / 2 - Hx,
              clientY: xx.top + xx.height / 2 - Hx
            }
          })(fx, cx.holding), cx.holding), this.publishState({
            showing: !0,
            kind: cx.kind,
            holding: cx.holding,
            slotHasItem: cx.slotHasItem,
            pressHints: null !== (Kx = null === (rx = cx.press) || void 0 === rx ? void 0 : rx.hints) && void 0 !== Kx ? Kx : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && IE(this.focusTarget),
            openButtonCloses: xH(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === cx.kind && !(null === (vx = cx.actionElement) || void 0 === vx || !vx.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(xx) {
          var Ex;
          const Hx = (0, Px.c)();
          if (!Hx) return;
          this.targets.revalidate();
          const Kx = this.getTargets().targets;
          this.setFocus(null !== (Ex = dE(Hx, Kx)) && void 0 !== Ex ? Ex : xx ? jE(Hx, Kx, (xx => {
            let {
              rect: Ex
            } = xx;
            const Kx = Math.max(Ex.left - Hx.x, 0, Hx.x - (Ex.left + Ex.width)),
              rx = Math.max(Ex.top - Hx.y, 0, Hx.y - (Ex.top + Ex.height));
            return Math.hypot(Kx, rx) <= Math.min(Ex.width, Ex.height) / 2
          })) : null, !1), "cursor" === (0, hx.g)().inventoryNavigation && (this.pointer = {
            x: Hx.x,
            y: Hx.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const xx = this.lastRealPointer;
          if (!xx || "keyboardMouse" !== fx.d.get("activeInputDevice")) return;
          const Ex = document.elementFromPoint(xx.x, xx.y);
          Ex && (0, mx.o)(null, Ex, xx)
        }
        endInteraction(xx) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Ex of this.dpadTimers.values()) Ex.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(xx), this.ring.hide(), this.releasePointer(), this.publishState(yE.d)
        }
        getTargets() {
          const xx = this.targets.get();
          return this.hasCategories = xx.hasCategories, xx
        }
        currentTarget() {
          var xx;
          return this.focused && null !== (xx = this.getTargets().byElement.get(this.focused)) && void 0 !== xx ? xx : null
        }
        readFocusRect() {
          const xx = this.focused;
          if (null === xx || void 0 === xx || !xx.isConnected || !xx.closest(aE)) return null;
          const Ex = xx.getBoundingClientRect();
          return Ex.width > 0 && Ex.height > 0 ? {
            left: Ex.left,
            top: Ex.top,
            width: Ex.width,
            height: Ex.height
          } : null
        }
        ensureFocus() {
          const xx = this.readFocusRect();
          if (xx || this.pointer) return xx;
          const {
            targets: Ex,
            byElement: Hx
          } = this.getTargets();
          let Kx = null,
            rx = !1;
          if (this.lastRect) Kx = jE(oE(this.lastRect), Ex);
          else {
            var vx, Bx;
            const xx = ((xx, Ex) => {
                const Hx = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Hx ? HH(xx.filter((xx => Hx.contains(xx.element))), Ex) : null
              })(Ex, (0, Nx.g)()),
              ox = Ex.find((xx => null !== xx.idx && xx.idx === this.reopenSlotIdx)),
              fx = document.querySelector(WE);
            rx = null !== xx || void 0 !== ox, Kx = null !== (vx = null !== (Bx = null !== xx && void 0 !== xx ? xx : ox) && void 0 !== Bx ? Bx : fx && Hx.get(fx)) && void 0 !== vx ? vx : GE(Ex)
          }
          return this.setFocus(Kx, rx), this.lastRect
        }
        setFocus(xx) {
          let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          xx && (this.focused = xx.element, this.focusTarget = xx, this.panelMemory.set(xx.panel, xx.element), Ex && xx.scrollContainer && ((xx, Ex) => {
            const Hx = xx.getBoundingClientRect(),
              Kx = gx(Ex),
              rx = Ex.scrollTop;
            return Hx.top < Kx.top ? Ex.scrollTop -= Kx.top - Hx.top : Hx.bottom > Kx.bottom && (Ex.scrollTop += Hx.bottom - Kx.bottom), Ex.scrollTop !== rx
          })(xx.element, xx.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, hx.g)().inventoryNavigation) {
              if (this.lastRect) {
                const xx = oE(this.lastRect);
                this.pointer = {
                  x: xx.x,
                  y: xx.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const xx = this.lastRect ? oE(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: xx.x,
            y: xx.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Ox.hide()
        }
        hoverAtPointer() {
          var xx;
          const Ex = dE(this.pointer, this.getTargets().targets);
          this.focusTarget = Ex, (null === Ex || void 0 === Ex ? void 0 : Ex.element) !== this.focused && (this.focused = null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.element) && void 0 !== xx ? xx : null, Ex && (this.panelMemory.set(Ex.panel, Ex.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(xx, Ex) {
          const Hx = this.focusTarget,
            Kx = Hx && (0, hx.g)().cursorMagnetism ? oE(YE(Hx)) : null;
          this.pointer = Rx(this.pointer, {
            stick: xx.leftStick,
            moveDeadzone: (0, hx.g)().moveDeadzone,
            dpad: Ex,
            dtMs: xx.dtMs,
            cursorSpeedPercent: (0, hx.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Kx
            }
          })
        }
        move(xx) {
          this.targets.revalidate();
          const Ex = this.currentTarget();
          Ex && this.setFocus(ZE(Ex, this.getTargets().targets, xx))
        }
        step(xx) {
          const Ex = this.pointer;
          if (Ex && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((xx, Ex, Hx) => {
            var Kx;
            const rx = {
              key: "",
              rect: {
                left: xx.x,
                top: xx.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (Kx = ZE(rx, Ex, Hx)) && void 0 !== Kx ? Kx : jE(xx, Ex)
          })(Ex, this.getTargets().targets, xx));
          this.move(xx)
        }
        isNavButton(xx) {
          return !NE.some((Ex => (0, Tx.j)(Ex) === xx)) && !(xx === (0, Tx.j)("inventory") && xH())
        }
        handleNavigation(xx, Ex) {
          const Hx = (0, hx.g)().inventoryNavigation,
            Kx = {
              x: 0,
              y: 0
            };
          let rx = null;
          for (const fx of Zx.x) {
            const vx = this.isNavButton(fx) && xx.isHeld(fx);
            vx && (Kx.x += iE[fx].x, Kx.y += iE[fx].y), this.dpadTimers.get(fx).update(vx, Ex) && "cursor" !== Hx && (rx ??= fx)
          }
          const vx = this.stickGate.update(xx.leftStick, (0, hx.g)().moveDeadzone);
          if (rx && (this.step(rx), this.stickGate.lock()), "slot" !== Hx) {
            const Ex = ((xx, Ex, Hx, Kx) => "hybrid" !== xx ? "cursor" === xx : !Kx && (Ex || Hx))(Hx, null !== this.pointer, vx, null !== rx);
            return Ex && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(xx, "cursor" === Hx ? Kx : {
              x: 0,
              y: 0
            }))
          }
          const Bx = (0, Zx.k)(xx.leftStick, (0, hx.g)().moveDeadzone),
            ox = this.stickRepeat.update(vx ? (0, Zx.ib)(Bx) : null, Ex);
          ox && this.move(ox)
        }
        applyCategoryPlace() {
          const xx = this.placeAfterCategory;
          if (!xx) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Ex = jE(oE(xx.rect), this.getTargets().targets, (Ex => Ex.scrollGroup === xx.scrollGroup));
          this.setFocus(Ex, !1)
        }
        applyFocusRequest() {
          const xx = (0, Nx.u)();
          xx && (this.targets.invalidate(), this.setFocus((0, Nx.d)(this.getTargets().targets, xx)))
        }
        handlePanels(xx) {
          var Ex, Hx, Kx;
          const rx = xx.wasPressed((0, Tx.j)("inventoryPanelPrevious")),
            vx = xx.wasPressed((0, Tx.j)("inventoryPanelNext"));
          if (!rx && !vx) return;
          const {
            targets: Bx
          } = this.getTargets(), ox = (fx = ((xx, Ex) => {
            const Hx = [];
            for (const rx of xx) rx.visible && !Hx.includes(rx.panel) && Hx.push(rx.panel);
            const Kx = xx => {
              const Kx = Ex.indexOf(xx);
              return -1 === Kx ? Ex.length + Hx.indexOf(xx) : Kx
            };
            return Hx.sort(((xx, Ex) => Kx(xx) - Kx(Ex)))
          })(Bx, bE), cx = null !== (Ex = null === (Hx = this.focusTarget) || void 0 === Hx ? void 0 : Hx.panel) && void 0 !== Ex ? Ex : null, px = vx ? 1 : -1, 0 === fx.length ? null : fx[fE(null === cx ? -1 : fx.indexOf(cx), fx.length, px)]);
          var fx, cx, px;
          if (null === ox) return;
          const hx = this.panelMemory.get(ox),
            Px = Bx.filter((xx => xx.panel === ox)),
            Zx = null !== (Kx = Px.find((xx => xx.element === hx && xx.visible))) && void 0 !== Kx ? Kx : HH(Px, (0, Nx.g)());
          this.setFocus(Zx)
        }
        handlePaging(xx, Ex) {
          const Hx = (0, Tx.j)("menuPageUp"),
            Kx = (0, Tx.j)("menuPageDown"),
            rx = this.pageUpTimer.update(xx.isHeld(Hx), Ex),
            vx = this.pageDownTimer.update(xx.isHeld(Kx), Ex);
          if (!rx && !vx) return;
          const Bx = vx ? 1 : -1;
          if (!xx.wasPressed(vx ? Kx : Hx) && this.hasCategories) return;
          if ((xx => {
              const Ex = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Ex.length) return !1;
              const Hx = Ex.findIndex((xx => xx.classList.contains("Selected"))),
                Kx = Ex[fE(Hx, Ex.length, xx)];
              return (0, mx.l)(Kx, (0, mx.A)(Kx)), !0
            })(Bx)) {
            var ox, fx;
            this.targets.invalidate();
            const xx = null !== (ox = null === (fx = this.focusTarget) || void 0 === fx ? void 0 : fx.scrollGroup) && void 0 !== ox ? ox : null,
              Ex = this.readFocusRect();
            return void(this.placeAfterCategory = null !== xx && Ex && !this.pointer ? {
              rect: Ex,
              scrollGroup: xx
            } : null)
          }
          const {
            targets: cx
          } = this.getTargets(), px = this.currentTarget(), hx = px && IE(px) ? px : cx.find((xx => IE(xx) && xx.visible));
          if (!hx) return;
          const Px = ((xx, Ex, Hx, Kx) => {
            if (null === xx.scrollGroup) return null;
            const rx = oE(xx.rect),
              vx = rx.x,
              Bx = rx.y + ("Down" === Hx ? Kx : -Kx);
            let ox = null,
              fx = 1 / 0;
            for (const cx of Ex) {
              if (cx.scrollGroup !== xx.scrollGroup || cx.key === xx.key) continue;
              const Ex = oE(cx.rect);
              if ("Down" === Hx ? Ex.y <= rx.y : Ex.y >= rx.y) continue;
              const Kx = Math.hypot(Ex.x - vx, Ex.y - Bx);
              Kx < fx && (ox = cx, fx = Kx)
            }
            return ox
          })(hx, cx, Bx > 0 ? "Down" : "Up", hx.scrollContainer.clientHeight);
          this.setFocus(null !== Px && void 0 !== Px ? Px : hx)
        }
        handleScroll(xx) {
          var Ex, Hx, Kx, rx, vx, Bx;
          if (!this.scroller.isScrolling(xx.rightStick)) return void this.scroller.reset();
          const {
            targets: ox
          } = this.getTargets(), fx = this.pointer, cx = !fx && this.focusTarget && IE(this.focusTarget) ? this.focusTarget.scrollContainer : null, Tx = fx && (null === (Ex = ox.find((xx => xx.clip && SE(xx.clip, fx)))) || void 0 === Ex ? void 0 : Ex.scrollContainer), px = null !== (Hx = null !== (Kx = null !== (rx = this.scroller.current()) && void 0 !== rx ? rx : Tx) && void 0 !== Kx ? Kx : cx) && void 0 !== Hx ? Hx : null === (vx = ox.find(IE)) || void 0 === vx ? void 0 : vx.scrollContainer;
          if (!px || !this.scroller.step(px, xx.rightStick, xx.dtMs)) return;
          this.targets.scrolled(px);
          const hx = fx || (null === (Bx = this.focusTarget) || void 0 === Bx ? void 0 : Bx.scrollContainer) !== px ? null : this.readFocusRect();
          if (!hx) return;
          const Px = gx(px),
            Zx = oE(hx);
          if (Zx.y < Px.top || Zx.y > Px.bottom) {
            const xx = this.focusTarget.scrollGroup,
              Ex = jE(Zx, this.getTargets().targets, (Ex => Ex.scrollGroup === xx));
            this.setFocus(Ex, !1)
          }
        }
        focusContext(xx) {
          const {
            kind: Ex,
            idx: Hx
          } = this.focused ? FE(this.focused) : {
            kind: null,
            idx: null
          }, Kx = this.focused ? wE(this.focused) : null, rx = Kx ? (0, LE.c)(Kx) : null;
          return {
            kind: Ex,
            idx: Hx,
            actionElement: Kx,
            press: rx,
            hasPress: null !== rx,
            hasBack: !(null === rx || void 0 === rx || !rx.back),
            holding: xx.isHolding(),
            slotHasItem: null !== Hx && xx.hasItemAt(Hx)
          }
        }
        handleButtons(xx, Ex, Hx) {
          var Kx, rx;
          if (!this.activePress || xx.isHeld(this.activePress.button) && (Kx = this.activePress.target, rx = this.focused, null !== Kx.recipe ? DE(rx).recipe === Kx.recipe : rx === Kx.element) || this.releasePress(), this.scrollStickClick.update(xx.rightStick, Ex), !this.handleHotbarPick(xx, Hx)) {
            for (const [Kx, rx] of zE) {
              const vx = (0, Tx.j)(rx);
              if (!xx.wasPressed(vx) || "openButton" === Kx && !xH()) continue;
              if ("RS" === vx && !this.scrollStickClick.allowsClick(Ex)) continue;
              const Bx = this.focusContext(Hx),
                ox = ix(Kx, Bx);
              ox && this.runIntent(ox, Bx, vx, Hx)
            }
            this.handleDrop(xx, Ex, Hx)
          }
        }
        handleHotbarPick(xx, Ex) {
          const Hx = this.hotbarPick;
          if (!Hx) return !1;
          const Kx = xx.wasPressed((0, Tx.j)("inventoryPrimary")) || xx.wasPressed((0, Tx.j)("inventoryHotbarSwap"));
          if (!Kx && !xx.wasPressed((0, Tx.j)("inventoryClose")) && !Ex.isHolding()) return !(xx.wasPressed((0, Tx.j)("inventory")) && xH());
          const rx = this.focusTarget;
          Kx && "hotbar" === (null === rx || void 0 === rx ? void 0 : rx.panel) && null !== rx.idx && rx.idx !== Hx.idx && (Ex.swapWithHotbar(rx.idx, Hx.idx), this.afterAction()), this.hotbarPick = null;
          const vx = Hx.element.isConnected ? this.getTargets().byElement.get(Hx.element) : void 0;
          return vx && this.setFocus(vx), !0
        }
        startHotbarPick(xx) {
          var Ex;
          const {
            targets: Hx,
            byElement: Kx
          } = this.getTargets(), rx = document.querySelector(WE), vx = null !== (Ex = rx && Kx.get(rx)) && void 0 !== Ex ? Ex : Hx.find((xx => "hotbar" === xx.panel));
          vx && this.focused && (this.hotbarPick = {
            idx: xx,
            element: this.focused
          }, this.setFocus(vx))
        }
        focusKey() {
          return this.focused ? HE(this.focused) : null
        }
        handleDrop(xx, Ex, Hx) {
          const Kx = (0, Tx.j)("inventoryDrop");
          if (xx.wasPressed(Kx)) {
            const xx = (rx = this.focusContext(Hx)).holding ? {
              kind: "held"
            } : "slot" === rx.kind && rx.slotHasItem && null !== rx.idx ? {
              kind: "slot",
              idx: rx.idx
            } : null;
            return void(xx && (this.dropFrom(xx, !1, Hx), this.dropLatch.press(xx, this.focusKey(), Ex, Yx.b[(0, hx.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var rx;
          const vx = this.dropLatch.update(xx.isHeld(Kx), this.focusKey(), Ex);
          vx && ((xx, Ex, Hx) => "held" === xx.kind ? Ex : !Ex && Hx(xx.idx))(vx, Hx.isHolding(), Hx.hasItemAt) && (this.dropFrom(vx, !0, Hx), this.afterAction())
        }
        dropFrom(xx, Ex, Hx) {
          "held" === xx.kind ? Hx.dropHeld(Ex, this.slotPoint()) : Hx.dropSlot(xx.idx, Ex)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (xx => {
            const Ex = oE(xx);
            return {
              clientX: Ex.x,
              clientY: Ex.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(xx, Ex, Hx, Kx) {
          const rx = Ex.idx,
            vx = Ex.actionElement;
          switch (vx && EH.has(xx) && (0, Sx.s)(vx), xx) {
            case "slotPrimary":
              Kx.primary(rx, this.slotPoint());
              break;
            case "slotSecondary":
              Kx.secondary(rx, this.slotPoint());
              break;
            case "slotQuickMove":
              Kx.quickMove(rx, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(rx);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Ex.press, "pressPrimary" === xx ? "primary" : "secondary", Hx);
              break;
            case "click":
              (0, mx.l)(vx, (0, mx.A)(vx));
              break;
            case "openKeyboard":
              (0, mx.M)(vx) && (0, mx.J)(vx);
              break;
            case "pressBack":
              Ex.press.back();
              break;
            case "cancel":
              Kx.cancel();
              break;
            case "close":
              return this.releasePress(), void Kx.close()
          }
          this.afterAction()
        }
        startPress(xx, Ex, Hx) {
          this.releasePress(), xx.press(Ex) && (this.activePress = {
            handlers: xx,
            button: Hx,
            target: DE(this.focused)
          })
        }
        releasePress() {
          var xx, Ex, Hx;
          null === (xx = this.activePress) || void 0 === xx || null === (Ex = (Hx = xx.handlers).release) || void 0 === Ex || Ex.call(Hx), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(xx) {
          ((xx, Ex) => {
            var Hx, Kx, rx, vx, Bx, ox;
            return xx.showing === Ex.showing && xx.kind === Ex.kind && xx.holding === Ex.holding && xx.slotHasItem === Ex.slotHasItem && (null === (Hx = xx.pressHints) || void 0 === Hx ? void 0 : Hx.primary) === (null === (Kx = Ex.pressHints) || void 0 === Kx ? void 0 : Kx.primary) && (null === (rx = xx.pressHints) || void 0 === rx ? void 0 : rx.secondary) === (null === (vx = Ex.pressHints) || void 0 === vx ? void 0 : vx.secondary) && (null === (Bx = xx.pressHints) || void 0 === Bx ? void 0 : Bx.back) === (null === (ox = Ex.pressHints) || void 0 === ox ? void 0 : ox.back) && xx.hasCategories === Ex.hasCategories && xx.hasList === Ex.hasList && xx.openButtonCloses === Ex.openButtonCloses && xx.steppingSlots === Ex.steppingSlots && xx.hotbarPicking === Ex.hotbarPicking && xx.quickMoveToHotbar === Ex.quickMoveToHotbar && xx.dropStackHold === Ex.dropStackHold
          })(xx, this.state) || (this.state = xx, cx.l.ap(yE.h, xx))
        }
      },
      vH = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var BH = Hx(11360),
      oH = Hx(452),
      fH = Hx(1987),
      cH = Hx(10854);
    const TH = "[data-pad-secondary]",
      pH = xx => xx instanceof HTMLElement && (0, Cx.r)(xx) && !(0, Cx.x)(xx),
      hH = xx => {
        const Ex = xx.querySelector(TH);
        if (Ex && pH(Ex)) return Ex;
        for (const rx of null !== (Hx = null === (Kx = xx.parentElement) || void 0 === Kx ? void 0 : Kx.children) && void 0 !== Hx ? Hx : []) {
          var Hx, Kx;
          if (rx !== xx && rx.matches(TH) && pH(rx)) return rx
        }
        return null
      },
      PH = (xx, Ex, Hx, Kx) => Math.max(0, Math.max(xx, Hx) - Math.min(Ex, Kx)),
      ZH = (xx, Ex, Hx, Kx) => Math.max(0, Math.min(Ex, Kx) - Math.max(xx, Hx)),
      jH = (xx, Ex, Hx) => {
        const Kx = (xx.left + xx.right) / 2,
          rx = (xx.top + xx.bottom) / 2,
          vx = (Ex.left + Ex.right) / 2,
          Bx = (Ex.top + Ex.bottom) / 2;
        if ("Left" === Hx || "Right" === Hx) {
          const ox = "Right" === Hx ? 1 : -1;
          return {
            forwardGap: "Right" === Hx ? Ex.left - xx.right : xx.left - Ex.right,
            centreForward: (vx - Kx) * ox,
            sidewaysGap: PH(xx.top, xx.bottom, Ex.top, Ex.bottom),
            sidewaysOverlap: ZH(xx.top, xx.bottom, Ex.top, Ex.bottom),
            centreSideways: Math.abs(Bx - rx),
            startSideways: Math.abs(Ex.top - xx.top),
            fromSidewaysSize: xx.bottom - xx.top,
            toSidewaysSize: Ex.bottom - Ex.top,
            toLength: Ex.right - Ex.left
          }
        }
        const ox = "Down" === Hx ? 1 : -1;
        return {
          forwardGap: "Down" === Hx ? Ex.top - xx.bottom : xx.top - Ex.bottom,
          centreForward: (Bx - rx) * ox,
          sidewaysGap: PH(xx.left, xx.right, Ex.left, Ex.right),
          sidewaysOverlap: ZH(xx.left, xx.right, Ex.left, Ex.right),
          centreSideways: Math.abs(vx - Kx),
          startSideways: Math.abs(Ex.left - xx.left),
          fromSidewaysSize: xx.right - xx.left,
          toSidewaysSize: Ex.right - Ex.left,
          toLength: Ex.bottom - Ex.top
        }
      },
      YH = xx => xx.centreForward > .5 && xx.forwardGap >= -xx.toLength / 2,
      SH = xx => {
        const Ex = xx.sidewaysOverlap > 0 ? 0 : 2 * xx.fromSidewaysSize,
          Hx = xx.fromSidewaysSize > 1.5 * xx.toSidewaysSize ? xx.startSideways : xx.centreSideways;
        return Math.max(0, xx.forwardGap) + 3 * xx.sidewaysGap + Ex + .1 * Hx
      },
      dH = (xx, Ex) => ZH(xx.top, xx.bottom, Ex.top, Ex.bottom) > 0 || Ex.bottom - Ex.top > Ex.right - Ex.left,
      GH = (xx, Ex, Hx, Kx, rx, vx) => {
        const Bx = rx ? aH(xx, Ex, Hx, rx) : new Set,
          ox = tH(xx, Ex, Hx, Bx);
        return ox < 0 && Bx.size > 0 && vx ? uH(xx, Ex, Hx, vx) : Kx && ox >= 0 ? RH(xx, Ex, Hx, Kx, ox, Bx) : ox
      },
      uH = (xx, Ex, Hx, Kx) => {
        const rx = new Set,
          vx = tH(xx, Ex, "Up", rx) >= 0,
          Bx = tH(xx, Ex, "Down", rx) >= 0,
          ox = new Set;
        return Ex.forEach(((Ex, Hx) => {
          const rx = Ex.top + Ex.bottom < xx.top + xx.bottom;
          Kx[Hx] && !(rx ? vx : Bx) || ox.add(Hx)
        })), tH(xx, Ex, Hx, ox)
      },
      aH = (xx, Ex, Hx, Kx) => {
        const rx = new Set;
        return "Left" !== Hx && "Right" !== Hx || Ex.forEach(((Ex, Hx) => {
          Kx[Hx] && ZH(xx.top, xx.bottom, Ex.top, Ex.bottom) <= 0 && rx.add(Hx)
        })), rx
      },
      RH = (xx, Ex, Hx, Kx, rx, vx) => {
        const Bx = jH(xx, Ex[rx], Hx).forwardGap;
        let ox = rx,
          fx = Kx[rx],
          cx = 1 / 0;
        return Ex.forEach(((Ex, Tx) => {
          const px = Kx[Tx];
          if (vx.has(Tx) || px < fx || px === fx && ox === rx) return;
          const hx = jH(xx, Ex, Hx);
          if (!YH(hx) || hx.forwardGap < 0 || hx.forwardGap >= Bx) return;
          const Px = SH(hx);
          (px > fx || Px < cx) && (ox = Tx, fx = px, cx = Px)
        })), ox
      },
      tH = (xx, Ex, Hx, Kx) => {
        let rx = -1,
          vx = 1 / 0;
        if (Ex.forEach(((Ex, Bx) => {
            const ox = ((xx, Ex, Hx) => {
              const Kx = jH(xx, Ex, Hx);
              if (!YH(Kx)) return null;
              const rx = Math.max(0, Kx.forwardGap);
              return Kx.sidewaysOverlap <= 0 && Kx.sidewaysGap > 2 * (rx + 1) ? null : SH(Kx)
            })(xx, Ex, Hx);
            null !== ox && ox < vx && !Kx.has(Bx) && (vx = ox, rx = Bx)
          })), rx < 0) return -1;
        const Bx = Ex[rx],
          ox = jH(xx, Bx, Hx).forwardGap;
        let fx = ox,
          cx = rx;
        return Ex.forEach(((Ex, vx) => {
          if (vx === rx || Kx.has(vx) || !((xx, Ex, Hx) => {
              const Kx = "Left" === Hx || "Right" === Hx,
                rx = Kx ? ZH(xx.top, xx.bottom, Ex.top, Ex.bottom) : ZH(xx.left, xx.right, Ex.left, Ex.right),
                vx = Kx ? Math.min(xx.bottom - xx.top, Ex.bottom - Ex.top) : Math.min(xx.right - xx.left, Ex.right - Ex.left);
              return rx > 0 && rx >= vx / 2
            })(Ex, Bx, Hx)) return;
          const Tx = jH(xx, Ex, Hx);
          YH(Tx) && Tx.forwardGap + Tx.toLength <= ox + 1 && Tx.forwardGap < fx && (fx = Tx.forwardGap, cx = vx)
        })), cx
      },
      AH = (xx, Ex) => {
        let Hx = -1,
          Kx = 1 / 0;
        return Ex.forEach(((Ex, rx) => {
          const vx = Math.max(Ex.left - xx.x, 0, xx.x - Ex.right),
            Bx = Math.max(Ex.top - xx.y, 0, xx.y - Ex.bottom),
            ox = Math.hypot(vx, Bx);
          ox < Kx && (Kx = ox, Hx = rx)
        })), Hx
      },
      bH = (xx, Ex) => {
        const Hx = Math.min(xx.bottom - xx.top, Ex.bottom - Ex.top) / 2;
        return Math.abs(xx.top - Ex.top) > Hx ? xx.top - Ex.top : xx.left - Ex.left
      },
      QH = xx => {
        let Ex = -1;
        for (let Hx = 0; Hx < xx.length; Hx++)(Ex < 0 || bH(xx[Hx], xx[Ex]) < 0) && (Ex = Hx);
        return Ex
      };
    var nH = Hx(2111),
      wH = Hx(11363),
      DH = Hx(11370);
    const FH = xx => {
        if ("death" !== xx || "inGame" !== fx.d.get("gameState") || "off" === (0, hx.g)().quickChat || null === (0, nH.d)()) return !1;
        const Ex = (0, Tx.j)("chat");
        return Ex !== (0, Tx.j)("menuConfirm") && Ex !== (0, Tx.j)("menuBack")
      },
      XH = new wH.d;
    var qH = Hx(6111),
      gH = Hx(11376),
      VH = Hx(11380);
    const IH = xx => {
        let Ex = null;
        for (const Hx of xx.querySelectorAll("[data-pad-tabs]"))(0, Cx.r)(Hx) && (!Ex || Number(Hx.dataset.padTabs) < Number(Ex.dataset.padTabs)) && (Ex = Hx);
        return Ex
      },
      lH = (xx, Ex, Hx, Kx) => {
        xx.focusWhenFound((() => {
          const rx = xx.pickInitial(Ex);
          if (rx && !Hx.has(rx) && (null === Kx || void 0 === Kx || !Kx.contains(rx))) return rx;
          const vx = ((xx, Ex) => {
              const Hx = Ex => xx.getEnabledCandidates(Ex).filter((xx => !xx.closest("[data-pad-tabs]")));
              for (const Kx of (0, Cx.g)(Ex)) {
                const xx = Hx(Kx);
                if (xx.length > 0) return xx
              }
              return Hx(Ex)
            })(xx, Ex).filter((xx => !Hx.has(xx))),
            Bx = QH(vx.map((xx => xx.getBoundingClientRect())));
          return Bx >= 0 ? vx[Bx] : null
        }), 3e3)
      },
      yH = (xx, Ex, Hx, Kx) => {
        var rx;
        const vx = ((xx, Ex) => {
          if (0 === xx.length) return null;
          const Hx = xx.findIndex((xx => "true" === xx.dataset.padSelected));
          return Hx < 0 ? Ex > 0 ? xx[0] : xx[xx.length - 1] : xx[(Hx + Ex + xx.length) % xx.length]
        })([...Hx.querySelectorAll("[data-pad-tab]")].filter((xx => (0, Cx.r)(xx) && !(0, Cx.x)(xx))), Kx);
        if (!vx) return;
        const Bx = null !== (rx = null === xx || void 0 === xx ? void 0 : xx.getFocused()) && void 0 !== rx ? rx : null,
          ox = !(null === Bx || void 0 === Bx || !Bx.isConnected) && Hx.contains(Bx),
          fx = xx && !ox ? new Set(xx.getEnabledCandidates(Ex)) : null;
        (0, mx.b)(vx), xx && (fx ? lH(xx, Ex, fx, Hx) : xx.setFocus(vx, {
          byUser: !0
        }))
      },
      UH = xx => {
        var Ex;
        const Hx = gx(null !== (Ex = nx(xx, "x")) && void 0 !== Ex ? Ex : xx),
          Kx = (0, Cx.f)(xx).filter((xx => !(0, Cx.x)(xx))),
          rx = Kx.filter((xx => Vx(xx.getBoundingClientRect(), Hx)));
        return (rx.length > 0 ? rx : Kx).sort(((xx, Ex) => bH(xx.getBoundingClientRect(), Ex.getBoundingClientRect())))
      },
      kH = (xx, Ex, Hx) => {
        const Kx = [...Ex.querySelectorAll("[data-pad-row]")].filter(Cx.r),
          rx = xx.getFocused(),
          vx = rx ? Kx.findIndex((xx => xx.contains(rx))) : -1;
        let Bx = 0,
          ox = Hx > 0 ? 0 : Kx.length - 1;
        if (vx >= 0 && rx) Bx = Math.max(0, UH(Kx[vx]).indexOf(rx)), ox = vx + Hx;
        else if (rx) {
          const xx = rx.getBoundingClientRect(),
            Ex = Kx.map((Ex => {
              const Kx = Ex.getBoundingClientRect();
              return Hx > 0 ? Kx.top >= xx.top : Kx.bottom <= xx.bottom
            }));
          ox = Hx > 0 ? Ex.indexOf(!0) : Ex.lastIndexOf(!0)
        }
        for (let fx = ox; fx >= 0 && fx < Kx.length; fx += Hx) {
          const Ex = UH(Kx[fx]);
          if (Ex.length > 0) return void xx.setFocus(Ex[Math.min(Bx, Ex.length - 1)], {
            byUser: !0
          })
        }
      },
      MH = (xx, Ex, Hx) => {
        var Kx, rx;
        const vx = null !== (Kx = null === xx || void 0 === xx ? void 0 : xx.getFocused()) && void 0 !== Kx ? Kx : null,
          Bx = null !== vx && void 0 !== vx && vx.closest("[data-pad-row]") ? "x" : "y",
          ox = null !== (rx = vx ? nx(vx, Bx, Ex) : null) && void 0 !== rx ? rx : Dx(Ex, Bx);
        if (!ox) return;
        const fx = vx ? (0, mx.A)(vx) : null;
        if (qx(ox, Bx, Hx * ("y" === Bx ? ox.clientHeight : ox.clientWidth) * .85), !xx || !fx) return;
        const cx = gx(ox),
          Tx = xx.getEnabledCandidates(Ex).filter((xx => ox.contains(xx) && Vx(xx.getBoundingClientRect(), cx))),
          px = AH(fx, Tx.map((xx => xx.getBoundingClientRect())));
        px >= 0 && xx.setFocus(Tx[px], {
          scroll: !1,
          byUser: !0
        })
      };
    let JH = null;
    const eH = (xx, Ex) => {
        var Hx, Kx;
        const rx = Ex.querySelector("[data-pad-friends-column]"),
          vx = xx.getFocused();
        if (!rx || !vx || !rx.contains(vx)) return !1;
        const Bx = xx.getEnabledCandidates(Ex).filter((xx => !rx.contains(xx))),
          ox = AH((0, mx.A)(vx), Bx.map((xx => xx.getBoundingClientRect()))),
          fx = null === (Hx = JH) || void 0 === Hx ? void 0 : Hx.deref();
        return xx.setFocus(null !== fx && void 0 !== fx && fx.isConnected ? fx : null !== (Kx = Bx[ox]) && void 0 !== Kx ? Kx : null, {
          byUser: !0
        }), !0
      },
      mH = xx => {
        const Ex = (0, Tx.j)(xx);
        return (0, Zx.D)(Ex) || cH.v.some((xx => (0, Tx.j)(xx) === Ex)) ? null : Ex
      },
      LH = (xx, Ex) => {
        const Hx = mH(Ex);
        return null !== Hx && xx.wasPressed(Hx)
      },
      OH = function(xx, Ex, Hx) {
        let Kx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const rx = (xx => {
            var Ex, Hx;
            return null !== (Ex = null === (Hx = IH(xx)) || void 0 === Hx ? void 0 : Hx.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Ex ? Ex : null
          })(Ex),
          vx = xx && rx ? new Set(xx.getEnabledCandidates(Ex)) : null;
        (0, BH.b)(), Hx === oH.l.SETTINGS && (0, fH.p)(fx.d.get("openEverythingMenuName")) ? fx.d.set({
          openEverythingMenuName: Hx
        }) : (0, fH.M)((0, VH.b)("padMenuShortcut"), Hx, Kx), xx && vx && rx && lH(xx, Ex, vx, rx.closest("[data-pad-tabs]"))
      },
      WH = xx => null !== xx.closest(".Dropdown-root") || null !== xx.querySelector(".Dropdown-root.is-open"),
      iH = xx => null !== (0, gH.b)() && "popup" !== xx.layer.kind && !IH(xx.root) && !WH(xx.root),
      zH = (0, jx.e)(Zx.Z),
      NH = (0, jx.e)(Zx.Z),
      CH = (xx, Ex, Hx) => {
        if (((xx, Ex) => {
            const Hx = (0, Tx.j)("chat");
            return FH(Ex) && xx.isHeld(Hx) ? "hold" === XH.update(xx.wasPressed(Hx), xx.isHeld(Hx), performance.now(), Yx.b[(0, hx.g)().tapHoldTime].wheelMs) && (px.e.consumeButton(Hx), cx.l.ap(DH.k), !0) : (XH.release(), !1)
          })(Ex, Hx.layer.kind)) return !0;
        const Kx = Hx.root;
        for (const [Bx, ox] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Ex.wasPressed((0, Tx.j)(Bx))) {
            const Ex = WH(Kx) ? null : IH(Kx);
            if (Ex) yH(xx, Kx, Ex, ox);
            else if (iH(Hx)) {
              var rx;
              const Ex = xx ? new Set(xx.getEnabledCandidates(Kx)) : null;
              null !== (rx = (0, gH.b)()) && void 0 !== rx && rx(ox) && xx && Ex && lH(xx, Kx, Ex, null)
            } else xx && kH(xx, Kx, ox);
            return !0
          } for (const [Bx, ox, fx] of [
            ["menuPageUp", -1, zH],
            ["menuPageDown", 1, NH]
          ]) {
          const Hx = (0, Tx.j)(Bx);
          if (Ex.wasPressed(Hx) && fx.reset(), fx.update(Ex.isHeld(Hx), performance.now())) return MH(xx, Kx, ox), !0
        }
        const vx = "popup" === Hx.layer.kind;
        return LH(Ex, "pause") ? (vx || (0, fH.u)() && "menu" !== Hx.layer.kind || OH(xx, Kx, (0, fH.u)() ? oH.l.SETTINGS : (0, qH.d)()), !0) : !!LH(Ex, "leaderboard") && ("home" === Hx.layer.kind ? (xx => {
          const Ex = [...xx.querySelectorAll("[data-pad-notifications]")].find(Cx.r);
          Ex && (0, mx.b)(Ex)
        })(Kx) : vx || OH(xx, Kx, oH.l.LOBBY_LEADERBOARD, "inGame" === fx.d.get("gameState")), !0)
      },
      sH = (xx, Ex, Hx) => {
        if (CH(xx, Ex, Hx)) return !0;
        const Kx = "home" === Hx.layer.kind;
        if (Ex.wasPressed((0, Tx.j)("menuSecondary"))) {
          const Ex = xx.getFocused(),
            rx = Ex ? hH(Ex) : null;
          if (rx) return (0, mx.b)(rx), !0;
          if (Kx) {
            const Ex = Hx.root.querySelector("[data-pad-search] input");
            return Ex && (0, Cx.t)(Ex, Hx.root) ? (xx.setFocus(Ex, {
              byUser: !0
            }), (0, mx.b)(Ex)) : fx.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Kx || !LH(Ex, "inventory")) && (((xx, Ex) => {
          var Hx, Kx;
          const rx = Ex.querySelector("[data-pad-friends-column]");
          if (!rx || !(0, Cx.r)(rx)) return void(0, fH.M)((0, VH.b)("padMenuShortcut"), oH.l.SOCIAL);
          if (eH(xx, Ex)) return;
          const vx = null !== (Hx = null === (Kx = rx.querySelector("[data-pad-friends-start]")) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : -1 / 0,
            Bx = xx.getEnabledCandidates(rx),
            ox = Bx.filter((xx => xx.getBoundingClientRect().top >= vx)),
            fx = ox.length > 0 ? ox : Bx,
            cx = QH(fx.map((xx => xx.getBoundingClientRect())));
          xx.setFocus(cx >= 0 ? fx[cx] : null, {
            byUser: !0
          })
        })(xx, Hx.root), !0)
      },
      xK = xx => {
        var Ex, Hx, Kx;
        const rx = (0, mx.E)(xx);
        if (null !== rx) return rx;
        const vx = (null !== (Ex = null !== (Hx = null !== (Kx = xx.getAttribute("aria-label")) && void 0 !== Kx ? Kx : xx.getAttribute("title")) && void 0 !== Hx ? Hx : xx.textContent) && void 0 !== Ex ? Ex : "").replace(/\s+/g, " ").trim();
        return vx ? `${xx.tagName}:${vx.slice(0,100)}` : null
      };
    class EK {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(xx) {
        const Ex = this.history.indexOf(xx);
        if (Ex >= 0) {
          for (const xx of this.history.splice(Ex + 1)) this.remembered.delete(xx);
          return !0
        }
        return this.remembered.delete(xx), this.history.push(xx), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(xx) {
        this.remembered.delete(xx);
        const Ex = this.history.indexOf(xx);
        Ex >= 0 && this.history.splice(Ex, 1)
      }
      remember(xx, Ex, Hx, Kx) {
        const rx = xK(Ex),
          vx = (0, mx.E)(Ex),
          Bx = null !== vx && ((xx, Ex) => {
            let Hx = 0;
            for (const Kx of xx.querySelectorAll("[data-pad-key], [href]"))
              if ((Kx.getAttribute("data-pad-key") === Ex || Kx.getAttribute("href") === Ex) && (Hx++, Hx > 1)) return !0;
            return !1
          })(Hx, vx) ? Math.max(0, this.twins(Kx(), vx).indexOf(Ex)) : 0;
        this.remembered.set(xx, {
          element: new WeakRef(Ex),
          identity: rx,
          ordinal: Bx
        })
      }
      has(xx) {
        return this.remembered.has(xx)
      }
      recall(xx, Ex) {
        var Hx, Kx;
        const rx = this.remembered.get(xx);
        if (!rx) return null;
        const vx = rx.element.deref();
        if (vx && Ex.includes(vx)) return vx;
        if (null === rx.identity) return null;
        const Bx = this.twins(Ex, rx.identity);
        return null !== (Hx = null !== (Kx = Bx[rx.ordinal]) && void 0 !== Kx ? Kx : Bx[0]) && void 0 !== Hx ? Hx : null
      }
      twins(xx, Ex) {
        return xx.filter((xx => xK(xx) === Ex))
      }
    }
    var HK = Hx(11386);
    const KK = () => {
        var xx, Ex;
        return null !== (xx = null === (Ex = (0, HK.f)()) || void 0 === Ex ? void 0 : Ex.root) && void 0 !== xx ? xx : null
      },
      rK = xx => xx ? {
        ...xx,
        root: KK()
      } : null;
    let vK = null,
      BK = null,
      oK = (0, hx.g)().menuNavigation,
      fK = null;
    const cK = new ax;
    let TK = null;
    cx.l.subscribe(hx.f, (() => {
      const xx = (0, hx.g)().menuNavigation;
      xx !== oK && (oK = xx, vK = null, BK = null)
    }));
    const pK = () => {
        var xx;
        return null !== (xx = vK) && void 0 !== xx ? xx : (0, hx.g)().menuNavigation
      },
      hK = xx => {
        if (YK()) {
          if (fK = rK(xx), "hybrid" === pK()) return cK.lock(), void(BK = BK ? null : KK());
          vK = "focus" === pK() ? "cursor" : "focus"
        }
      },
      PK = () => {
        const xx = fK;
        return fK = null, xx
      };
    let ZK = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const jK = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Hx = ZK.root === xx,
          Kx = Hx ? ZK.firstSeenMs : Ex,
          rx = ZK.has || Ex - Kx > 1e3;
        return (!Hx || !rx || Ex - ZK.atMs > 250) && (ZK = {
          root: xx,
          firstSeenMs: Kx,
          atMs: Ex,
          has: (0, Cx.k)(xx)
        }), ZK.has
      },
      YK = () => {
        const xx = KK();
        return null !== xx && jK(xx)
      },
      SK = () => {
        const xx = (0, HK.f)();
        return BK && (null === xx || void 0 === xx ? void 0 : xx.root) !== BK && (BK = null), (xx => {
          let {
            mode: Ex,
            hasLayer: Hx,
            hasCandidates: Kx,
            hybridCursorEngaged: rx
          } = xx;
          return Hx ? "cursor" !== Ex && Kx() ? "hybrid" === Ex && rx ? "cursor" : "focus" : "cursor" : null
        })({
          mode: pK(),
          hasLayer: null !== xx,
          hasCandidates: () => null !== xx && jK(xx.root),
          hybridCursorEngaged: null !== BK
        })
      },
      dK = () => "hybrid" === pK() && YK(),
      GK = "pad-focused";
    var uK = Hx(6423),
      aK = Hx(9095);
    const RK = "[data-pad-destructive]",
      tK = `${RK}, [data-pad-back]`,
      AK = xx => ({
        rect: xx.getBoundingClientRect(),
        destructive: xx.matches(RK),
        closes: null !== xx.closest("[data-pad-close-button]"),
        unavailable: xx.matches("[data-pad-unavailable]")
      }),
      bK = xx => {
        let {
          destructive: Ex,
          closes: Hx,
          unavailable: Kx
        } = xx;
        return Ex ? Hx ? 2 : 3 : Kx ? 1 : 0
      },
      QK = xx => {
        let Ex = -1;
        for (let Hx = 0; Hx < xx.length; Hx++) {
          if (Ex < 0) {
            Ex = Hx;
            continue
          }
          const Kx = xx[Hx],
            rx = xx[Ex];
          bK(Kx) === bK(rx) ? bH(Kx.rect, rx.rect) < 0 && (Ex = Hx) : bK(Kx) < bK(rx) && (Ex = Hx)
        }
        return Ex
      },
      nK = "[data-pad-tabs]",
      wK = "[data-pad-tab]",
      DK = (xx, Ex) => {
        const Hx = xx.querySelector(`${wK}[data-pad-selected='true']`);
        return Hx && Ex.includes(Hx) ? Hx : null
      },
      FK = (xx, Ex) => {
        let Hx = Ex;
        for (let Kx = Ex.parentElement; Kx && !Kx.contains(xx); Kx = Kx.parentElement) Hx = Kx;
        return Hx
      };
    class XK {
      constructor() {
        this.contentReturn = null
      }
      redirect(xx, Ex, Hx, Kx) {
        var rx, vx;
        const Bx = xx.closest(nK),
          ox = Ex.closest(nK);
        var fx;
        if (ox && ox !== Bx) return Bx || (this.contentReturn = new WeakRef(xx)), null !== (fx = DK(ox, Hx)) && void 0 !== fx ? fx : Ex;
        if (!Bx || ox) return Ex;
        const cx = FK(xx, Ex),
          Tx = null === (rx = this.contentReturn) || void 0 === rx ? void 0 : rx.deref();
        return Tx && cx.contains(Tx) && Hx.includes(Tx) ? Tx : null !== (vx = this.pickRegionStart(cx, nx(Ex, "y", Kx), Hx)) && void 0 !== vx ? vx : Ex
      }
      findTabContent(xx, Ex, Hx) {
        const Kx = xx.closest(nK);
        if (!Kx || !xx.matches(wK) || Kx.contains(Ex)) return null;
        const rx = Ex.closest(nK);
        if (rx && Number(rx.dataset.padTabs) <= Number(Kx.dataset.padTabs)) return null;
        const vx = FK(xx, Ex);
        return Hx.some((xx => vx.contains(xx) && !xx.closest(tK))) || !Ex.closest(tK) ? vx : null
      }
      pickContentStart(xx, Ex, Hx) {
        return this.contentReturn = null, this.pickRegionStart(xx, nx(xx, "y", Hx), Ex)
      }
      pickReplacedContentStart(xx, Ex, Hx, Kx) {
        if (!Ex.contains(xx)) return null;
        const rx = FK(Ex, xx),
          vx = Hx.filter((xx => Ex.contains(xx) && !rx.contains(xx) && !xx.closest(tK)));
        return 0 === vx.length ? null : (this.contentReturn = null, this.pickRegionStart(Ex, nx(vx[0], "y", Kx), vx))
      }
      backToStrip(xx, Ex, Hx) {
        if (xx.closest(nK)) return null;
        const Kx = IH(Hx);
        for (const rx of Hx.querySelectorAll(nK)) {
          if (Number(rx.dataset.padTabs) <= 1 || rx === Kx) continue;
          const vx = DK(rx, Ex),
            Bx = vx ? FK(xx, rx).parentElement : null;
          if (vx && Bx && Bx !== Hx && Hx.contains(Bx)) return this.contentReturn = new WeakRef(xx), vx
        }
        return null
      }
      pickRegionStart(xx, Ex, Hx) {
        const Kx = gx(Ex),
          rx = xx => {
            const Ex = Hx.filter((Ex => xx.contains(Ex) && !Ex.closest(nK) && Vx(Ex.getBoundingClientRect(), Kx))),
              rx = QK(Ex.map(AK));
            return rx >= 0 ? Ex[rx] : null
          };
        for (const vx of (0, Cx.g)(xx)) {
          const xx = rx(vx);
          if (xx) return xx
        }
        for (const vx of xx.querySelectorAll(nK)) {
          const xx = DK(vx, Hx);
          if (xx) return xx
        }
        return rx(xx)
      }
    }
    const qK = "[data-pad-default-focus], .Dropdown-option.is-selected",
      gK = ".Dropdown-root.is-open > .Dropdown-menu",
      VK = "[data-pad-no-step-in]",
      IK = "[data-pad-tabs]",
      lK = "[data-pad-press-area]",
      yK = xx => {
        let Ex = xx;
        for (let Hx = 0; Ex && Hx <= 4; Hx++, Ex = Ex.parentElement) {
          const Hx = Ex.querySelector(".CircleInfo");
          if (Hx) return Ex === xx || Ex.querySelectorAll(Cx.d).length <= 1 ? Hx : null;
          if (Ex !== xx && Ex.querySelectorAll(Cx.d).length > 1) return null
        }
        return null
      },
      UK = (xx, Ex, Hx) => {
        (0, mx.o)(xx, Ex, Hx);
        const Kx = null !== xx && void 0 !== xx && xx.isConnected ? yK(xx) : null,
          rx = yK(Ex);
        Kx !== rx && (0, mx.o)(Kx, rx, rx ? (0, mx.A)(rx) : Hx, {
          leaveBelow: xx,
          enterBelow: Ex
        })
      },
      kK = xx => xx.getBoundingClientRect(),
      MK = (xx, Ex, Hx) => {
        const Kx = new Set(Hx);
        for (let rx = xx; rx; rx = rx === Ex ? null : rx.parentElement)
          if (Kx.has(rx)) return rx;
        return null
      },
      JK = (xx, Ex) => !xx.root || xx.root === Ex || Ex.matches(gK) && xx.root.contains(Ex);
    const eK = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new EK, this.tabStripNav = new XK, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, jx.e)(Zx.p), this.dpadRepeats = new Map(Zx.x.map((xx => [xx, (0, jx.e)(Zx.B)]))), this.stickRepeat = new Zx.c((0, jx.e)(Zx.eb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const xx = px.e.register({
            name: "focus",
            isActive: () => (0, Px.l)() && "focus" === SK(),
            onFrame: xx => {
              this.onFrame(xx)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: xx => (0, px.i)(xx) || xx === (0, Tx.j)("menuConfirm") && (0, mx.H)((0, Px.c)())
          }),
          Ex = (0, HK.i)((xx => {
            const Ex = (0, HK.p)(xx);
            null === xx.memoryKey && this.memory.forget(Ex), Ex === this.layerKey && (this.layerKey = null)
          }));
        let Hx = -1 / 0;
        const Kx = Bx.g.onFrame((xx => {
            (0, Px.l)() || xx.timestampMs - Hx < 100 || (Hx = xx.timestampMs, (0, HK.f)())
          })),
          rx = xx => {
            xx.isTrusted && xx.target instanceof Element && Bx.g.getActivePad() && this.noteChosenStop(xx.target)
          };
        return document.addEventListener("click", rx, !0), () => {
          xx(), Ex(), Kx(), document.removeEventListener("click", rx, !0), this.deactivate()
        }
      }
      noteChosenStop(xx) {
        var Ex, Hx;
        const Kx = (0, HK.f)();
        if (!Kx || !Kx.root.contains(xx)) return;
        const rx = null !== (Ex = null === (Hx = xx.closest(".Dropdown-root")) || void 0 === Hx ? void 0 : Hx.querySelector(".Dropdown-control")) && void 0 !== Ex ? Ex : xx,
          vx = MK(rx, Kx.root, this.getEnabledCandidates(Kx.root));
        if (!vx) return;
        const Bx = (0, HK.p)(Kx.layer);
        Bx === this.layerKey && Kx.root === this.layerRoot || this.beginLayer(Kx, Bx), this.wasActive ? this.setFocus(vx, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = vx, this.lastFocusedCentre = (0, mx.A)(vx), this.rememberFocus(vx), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
      deactivate() {
        var xx;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const xx of this.dpadRepeats.values()) xx.reset();
          this.stickRepeat.reset(), null !== (xx = this.focused) && void 0 !== xx && xx.isConnected && UK(this.focused, null, (0, mx.A)(this.focused)), this.notify()
        }
      }
      setFocus(xx) {
        var Ex;
        let {
          scroll: Hx = !0,
          byUser: Kx = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Kx && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), xx === this.focused) return;
        const rx = null !== (Ex = this.focused) && void 0 !== Ex && Ex.isConnected ? this.focused : null;
        if (this.focused = xx, xx) {
          Hx && (xx.classList.add(GK), xx.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Kx && ((xx, Ex) => {
            const Hx = Ex.closest("[data-pad-friends-column]");
            Hx && xx && !Hx.contains(xx) && (JH = new WeakRef(xx))
          })(rx, xx);
          const Ex = (0, mx.A)(xx);
          this.lastFocusedCentre = Ex, this.movedInLayer && this.rememberFocus(xx), UK(rx, xx, Ex), "false" === xx.getAttribute("aria-pressed") && xx.closest("[data-pad-select-on-focus]") && (0, mx.b)(xx)
        } else rx && UK(rx, null, (0, mx.A)(rx));
        this.notify()
      }
      rememberFocus(xx) {
        const Ex = this.layerRoot;
        this.layerKey && Ex && this.memory.remember(this.layerKey, xx, Ex, (() => this.getEnabledCandidates(Ex)))
      }
      noteCursorActivation(xx) {
        const Ex = (0, HK.f)();
        if (!Ex || !Ex.root.contains(xx)) return;
        const Hx = this.getEnabledCandidates(Ex.root),
          Kx = new Set(Hx);
        let rx = xx;
        for (; rx && !Kx.has(rx);) rx = rx === Ex.root ? null : rx.parentElement;
        if (!(rx instanceof HTMLElement)) return;
        const vx = (0, HK.p)(Ex.layer);
        this.memory.enter(vx), this.memory.remember(vx, rx, Ex.root, (() => Hx))
      }
      notePageEnteredByCursor(xx) {
        return this.memory.enter(xx)
      }
      recallStop(xx, Ex) {
        return this.findRemembered(xx, Ex)
      }
      focusWhenFound(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: xx,
          untilMs: performance.now() + Ex,
          holdWhile: Hx
        }
      }
      getEnabledCandidates(xx) {
        return (0, Cx.f)(xx).filter((xx => !(0, Cx.x)(xx)))
      }
      onFrame(xx) {
        var Ex;
        const Hx = (0, HK.f)();
        if (!Hx) return;
        const Kx = null !== (Ex = this.findOpenDropdown(Hx)) && void 0 !== Ex ? Ex : Hx,
          rx = performance.now(),
          vx = (0, HK.p)(Kx.layer);
        if (vx !== this.layerKey || Kx.root !== this.layerRoot) {
          const Ex = this.focused;
          if (null !== this.layerKey && Kx.root === this.layerRoot && Ex && (0, Cx.t)(Ex, Kx.root)) this.continueLayer(vx, Ex), this.wasActive || this.resume(Kx.root, rx);
          else {
            const Ex = !this.wasActive && !xx.wokeDevice,
              Bx = "death" === this.layerKind || Ex,
              ox = this.enterLayer(Kx, vx);
            "popup" !== Kx.layer.kind || Kx !== Hx || ox ? "menu" === Kx.layer.kind && Bx && "inGame" === fx.d.get("gameState") && !(0, BH.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = rx + uK.b) : (this.pressGuardExtends = Ex, this.pressGuardUntilMs = rx + (Ex ? uK.b : Bx ? 500 : 250))
          }
        } else this.wasActive || this.resume(Kx.root, rx);
        if (this.layerKind = Kx.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), xx.wokeDevice && this.focusPointedStop(Kx.root), this.validateFocus(Kx, rx), rx < this.pressGuardUntilMs && this.pressGuardExtends && (xx.wasPressed((0, Tx.j)("menuConfirm")) || xx.wasPressed((0, Tx.j)("menuBack"))) && (this.pressGuardUntilMs = rx + uK.b), rx >= this.pressGuardUntilMs && this.handleButtons(xx, Kx)) return;
        const Bx = "hybrid" === pK();
        if (Bx && (xx => {
            const Ex = KK();
            return Ex !== TK && (TK = Ex, cK.lock()), cK.update(xx, (0, hx.g)().moveDeadzone)
          })(xx.leftStick)) return ox = this.getHandoff(), fK = rK(ox), BK = KK(), void px.e.handOffHeldInput();
        var ox;
        this.handleDirections(xx, Kx, rx, !Bx), this.handleScroll(xx, Kx)
      }
      findOpenDropdown(xx) {
        const Ex = xx.root.querySelector(gK);
        if (!Ex || !(0, Cx.r)(Ex)) return null;
        let Hx = this.dropdownLayers.get(Ex);
        return Hx || (this.dropdownLayerCounter++, Hx = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: xx.layer.kind,
          getRoot: () => Ex,
          close: () => {
            (0, mx.j)(Ex)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Ex, Hx)), {
          layer: Hx,
          root: Ex,
          order: xx.order
        }
      }
      focusPointedStop(xx) {
        const Ex = (0, Px.c)(),
          Hx = Ex ? document.elementFromPoint(Ex.x, Ex.y) : null;
        if (!Hx || !xx.contains(Hx)) return;
        const Kx = MK(Hx, xx, this.getEnabledCandidates(xx));
        Kx && this.setFocus(Kx, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(xx, Ex) {
        const Hx = this.beginLayer(xx, Ex),
          Kx = PK();
        return Kx && JK(Kx, xx.root) ? (this.takeOver(xx.root, Kx, this.enteredLayerAtMs), Hx) : (this.restoreLayerFocus(xx.root, Hx), Hx)
      }
      beginLayer(xx, Ex) {
        return this.layerKey = Ex, this.layerRoot = xx.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Ex)
      }
      restoreLayerFocus(xx, Ex) {
        const Hx = Ex && this.layerKey ? this.findRemembered(xx, this.layerKey) : null;
        this.restoredFromMemory = null !== Hx, this.setFocus(null !== Hx && void 0 !== Hx ? Hx : this.pickInitial(xx, {
          waitForContent: !0
        }))
      }
      continueLayer(xx, Ex) {
        this.layerKey = xx;
        const Hx = this.memory.enter(xx);
        this.restoreOnFocusLoss = Hx, this.movedInLayer && !Hx && this.rememberFocus(Ex)
      }
      resume(xx, Ex) {
        var Hx;
        const Kx = PK();
        Kx && JK(Kx, xx) ? this.takeOver(xx, Kx, Ex) : null !== (Hx = this.focused) && void 0 !== Hx && Hx.isConnected && UK(null, this.focused, (0, mx.A)(this.focused))
      }
      pickPreferred(xx) {
        var Ex;
        return null !== (Ex = this.layerKey ? this.findRemembered(xx, this.layerKey) : null) && void 0 !== Ex ? Ex : this.pickInitial(xx, {
          waitForContent: !0
        })
      }
      findRemembered(xx, Ex) {
        return this.memory.has(Ex) ? this.memory.recall(Ex, this.getEnabledCandidates(xx)) : null
      }
      getHandoff() {
        var xx, Ex, Hx;
        const Kx = null !== (xx = this.focused) && void 0 !== xx && xx.isConnected ? this.focused : null,
          rx = null !== (Ex = this.layerRoot) && void 0 !== Ex && Ex.isConnected ? this.layerRoot : null;
        return {
          point: Kx ? (0, mx.A)(Kx) : null !== (Hx = this.lastFocusedCentre) && void 0 !== Hx ? Hx : this.getLayerStartPoint(rx),
          element: Kx,
          direction: null
        }
      }
      getLayerStartPoint(xx) {
        if (!xx) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Ex = this.pickInitial(xx, {
          includeDisabled: !0
        });
        return (0, mx.A)(null !== Ex && void 0 !== Ex ? Ex : xx)
      }
      takeOver(xx, Ex, Hx) {
        const {
          element: Kx,
          direction: rx,
          point: vx
        } = Ex, Bx = Kx instanceof HTMLElement && (0, Cx.t)(Kx, xx) ? Kx : null;
        if (!rx) {
          const Ex = this.focused;
          return Bx ? this.setFocus(Bx, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(xx, vx), void(this.focused && this.focused === Ex && this.focused.isConnected && UK(null, this.focused, (0, mx.A)(this.focused)))
        }
        if (this.dpadRepeats.get(rx).update(!0, Hx), Bx) return this.setFocus(Bx, {
          scroll: !1,
          byUser: !0
        }), void this.move(xx, rx, Hx, !0);
        const ox = this.getEnabledCandidates(xx),
          fx = ox.map(kK),
          cx = GH(new DOMRect(vx.x, vx.y, 0, 0), fx, rx),
          Tx = cx >= 0 ? cx : AH(vx, fx);
        this.setFocus(Tx >= 0 ? ox[Tx] : this.pickInitial(xx), {
          byUser: !0
        })
      }
      focusNearest(xx, Ex) {
        const Hx = this.getEnabledCandidates(xx),
          Kx = AH(Ex, Hx.map(kK));
        this.setFocus(Kx >= 0 ? Hx[Kx] : this.pickInitial(xx), {
          byUser: !0
        })
      }
      pickDefault(xx) {
        let {
          includeDisabled: Ex = !1,
          exclude: Hx = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Kx = [...xx.querySelectorAll(qK)].filter((Kx => (null === Hx || void 0 === Hx || !Hx.has(Kx)) && (Ex ? (0, Cx.B)(Kx, xx) : (0, Cx.t)(Kx, xx)))),
          rx = QK(Kx.map(AK));
        return rx >= 0 ? Kx[rx] : null
      }
      pickNewAreaStart(xx, Ex) {
        const Hx = [...xx.querySelectorAll(lK)].filter(Cx.r);
        for (const Kx of [...(0, Cx.g)(xx), ...Hx]) {
          if (Ex.has(Kx)) continue;
          const xx = this.getEnabledCandidates(Kx),
            Hx = QK(xx.map(AK));
          if (Hx >= 0) return xx[Hx]
        }
        return null
      }
      pickInitial(xx) {
        let {
          includeDisabled: Ex = !1,
          waitForContent: Hx = !1,
          enteredAtMs: Kx = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const rx = this.pickDefault(xx, {
          includeDisabled: Ex
        });
        if (rx) return rx;
        const vx = xx => Ex ? (0, Cx.f)(xx) : this.getEnabledCandidates(xx);
        let Bx = [];
        for (const hx of (0, Cx.g)(xx))
          if (Bx = vx(hx), Bx.length > 0) break;
        if (0 === Bx.length) {
          if (Hx && performance.now() - Kx < 1e4 && (0, Cx.o)(xx)) return null;
          Bx = vx(xx)
        }
        const ox = Bx.map(kK),
          fx = gx(null),
          cx = Bx.filter(((xx, Ex) => Vx(ox[Ex], fx))),
          Tx = cx.length > 0 ? cx : Bx,
          px = QK(Tx.map(AK));
        return px >= 0 ? Tx[px] : null
      }
      validateFocus(xx, Ex) {
        if (this.pendingFocus) {
          var Hx, Kx;
          const rx = this.pendingFocus.find();
          if (rx && (0, Cx.t)(rx, xx.root)) return this.pendingFocus = null, void this.setFocus(rx, {
            byUser: !0
          });
          Ex > this.pendingFocus.untilMs && (null === (Hx = (Kx = this.pendingFocus).holdWhile) || void 0 === Hx || !Hx.call(Kx)) && (this.pendingFocus = null)
        }
        const rx = this.focused,
          vx = !!rx && (0, Cx.t)(rx, xx.root);
        if (!(!vx && rx && rx === this.lastActivated && Ex - this.lastActivatedAtMs < 5e3 && xx.root.contains(rx) && (0, Cx.r)(rx) && (0, Cx.x)(rx))) {
          if (!vx && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Ex, void this.restoreLayerFocus(xx.root, !0);
          if ((!vx || !this.movedInLayer && !this.scrolledInLayer) && !(Ex - this.lastRefocusCheckMs < (vx ? 200 : 50)))
            if (this.lastRefocusCheckMs = Ex, vx) {
              const Hx = Ex - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(xx.root) : null,
                Kx = null !== Hx && void 0 !== Hx ? Hx : this.restoredFromMemory ? null : this.pickDefault(xx.root);
              Kx && Kx !== rx && this.setFocus(Kx)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Ex = this.pendingFocus;
                return this.focusNearest(xx.root, this.lastFocusedCentre), void(this.pendingFocus = Ex)
              }
              this.setFocus(this.pickPreferred(xx.root))
            }
        }
      }
      handleButtons(xx, Ex) {
        if (xx.wasPressed((0, Tx.j)("menuToggleCursor"))) return hK(this.getHandoff()), !0;
        if (xx.wasPressed((0, Tx.j)("menuBack"))) {
          const xx = (0, mx.j)(Ex.root);
          return xx ? this.setFocus(xx, {
            byUser: !0
          }) : eH(this, Ex.root) || ((0, mx.d)(Ex.root) ? this.returnToOpener(Ex.root) : this.backToStrip(Ex.root) || (0, HK.d)()), !0
        }
        const Hx = (0, Tx.j)("menuConfirm");
        var Kx, rx;
        xx.wasPressed(Hx) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Kx = null === (rx = this.focused) || void 0 === rx ? void 0 : rx.getAttribute("data-pad-repeat")) && void 0 !== Kx ? Kx : null, this.confirmRepeated = xx.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (xx.wasReleased(Hx)) {
          const xx = this.confirmPressedOn;
          if (this.confirmPressedOn = null, xx && !this.confirmRepeated && xx === this.focused && xx.isConnected && !(0, Cx.x)(xx)) {
            const Hx = xx.matches("[data-pad-tab]") ? xx.closest(IK) : null;
            Hx ? this.enterTab(xx, Hx, Ex.root, performance.now()) : this.activate(xx)
          }
          return !0
        }
        return this.repeatConfirm(xx, Hx), sH(this, xx, Ex)
      }
      repeatConfirm(xx, Ex) {
        const Hx = this.confirmPressedOn;
        Hx && null !== this.confirmRepeatKey && xx.isHeld(Ex) && (Hx === this.focused && Hx.isConnected && !(0, Cx.x)(Hx) && Hx.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Hx.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Hx)) : this.confirmRepeatKey = null)
      }
      backToStrip(xx) {
        const Ex = this.focused;
        if (!(0, hx.g)().menuBackToCategories) return !1;
        const Hx = null !== Ex && void 0 !== Ex && Ex.isConnected ? this.tabStripNav.backToStrip(Ex, this.getEnabledCandidates(xx), xx) : null;
        return Hx && this.setFocus(Hx, {
          byUser: !0
        }), null !== Hx
      }
      returnToOpener(xx) {
        const Ex = this.lastActivatedKey;
        Ex && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Hx;
          return null !== (Hx = this.getEnabledCandidates(xx).find((xx => (0, mx.E)(xx) === Ex))) && void 0 !== Hx ? Hx : null
        })))
      }
      activate(xx) {
        var Ex;
        if ((0, aK.e)(xx) || (0, mx.F)(xx)) return;
        this.lastActivatedKey = null !== (Ex = (0, mx.E)(xx)) && void 0 !== Ex ? Ex : this.lastActivatedKey, this.lastActivated = xx, this.lastActivatedAtMs = performance.now(), this.rememberFocus(xx);
        const Hx = this.layerRoot;
        if (Hx) {
          const Ex = new Set(Hx.querySelectorAll(qK)),
            Kx = new Set(Hx.querySelectorAll(`[data-pad-initial-area], ${lK}`)),
            rx = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var rx;
            return (0, Cx.t)(xx, Hx) ? null : null !== (rx = this.pickDefault(Hx, {
              exclude: Ex
            })) && void 0 !== rx ? rx : this.pickNewAreaStart(Hx, Kx)
          }), 5e3, (() => xx.isConnected && (0, Cx.x)(xx) && performance.now() - rx < 6e4))
        }(0, mx.b)(xx), (0, mx.f)(xx)
      }
      handleDirections(xx, Ex, Hx, Kx) {
        const rx = FH(Ex.layer.kind) ? (0, Tx.j)("chat") : null;
        for (const ox of Zx.x) {
          this.dpadRepeats.get(ox).update(xx.isHeld(ox), Hx) && (ox !== rx || xx.wasPressed(ox)) && this.move(Ex.root, ox, Hx, !0)
        }
        const vx = Kx ? (0, Zx.k)(xx.leftStick, (0, hx.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Bx = this.stickRepeat.update((0, Zx.ib)(vx), Hx);
        if (Bx && this.move(Ex.root, Bx, Hx, !0), this.retryMove && Hx >= this.retryMove.atMs) {
          const {
            direction: xx
          } = this.retryMove;
          this.retryMove = null, this.move(Ex.root, xx, Hx, !1)
        }
      }
      move(xx, Ex, Hx, Kx) {
        var rx;
        let vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (rx = this.tabOpenWait) || void 0 === rx ? void 0 : rx.wait) && Ex === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Bx = this.focused;
        if (!Bx || !Bx.isConnected) {
          const Ex = this.pickInitial(xx);
          return void(Ex && this.setFocus(Ex, {
            byUser: !0
          }))
        }
        const ox = "Left" === Ex || "Right" === Ex,
          fx = ox ? (0, aK.e)(Bx) : null;
        if (fx) return void fx.adjust("Left" === Ex ? -1 : 1);
        const cx = xx => null !== xx.closest("[data-pad-friends-column]"),
          Tx = cx(Bx),
          px = kK(Bx),
          hx = ox || Bx.closest(IK) ? null : (xx => {
            const Ex = new Map;
            return Hx => {
              const Kx = Hx.closest(IK);
              if (!Kx) return !1;
              let rx = Ex.get(Kx);
              if (void 0 === rx) {
                const Hx = kK(Kx);
                rx = dH(xx, Hx) && (Hx.right <= xx.left || Hx.left >= xx.right), Ex.set(Kx, rx)
              }
              return rx
            }
          })(px),
          Px = null !== Bx.closest(VK),
          Zx = this.getEnabledCandidates(xx).filter((xx => xx !== Bx && (ox || cx(xx) === Tx) && !(null !== hx && void 0 !== hx && hx(xx)) && (Px || !xx.closest(VK)))),
          jx = Zx.map(kK),
          Yx = nx(Bx, "y", xx),
          Sx = gx(Yx);
        if (!vx && !Vx(px, Sx)) {
          const xx = Zx.filter(((xx, Ex) => Vx(jx[Ex], Sx)));
          if (xx.length > 0) {
            const Ex = {
              x: Sx.left + Sx.width / 2,
              y: Sx.top + Sx.height / 2
            };
            return void this.setFocus(xx[AH(Ex, xx.map(kK))], {
              byUser: !0
            })
          }
        }
        const dx = ox ? ((xx, Ex, Hx) => {
            const Kx = kK(xx),
              rx = xx.closest(IK),
              vx = rx ? kK(rx) : null;
            return Ex.map(((Ex, Bx) => {
              const ox = Hx[Bx];
              if (ox.bottom > Kx.top && ox.top < Kx.bottom) return !0;
              const fx = Ex.closest(IK);
              if (rx && vx) return fx !== rx && (null !== fx || ox.bottom <= vx.top || ox.top >= vx.bottom);
              if (fx) return !dH(Kx, kK(fx));
              let cx = xx;
              for (let Hx = xx.parentElement; Hx && !Hx.contains(Ex); Hx = Hx.parentElement) cx = Hx;
              const Tx = kK(cx);
              return ox.right > Tx.left && ox.left < Tx.right
            }))
          })(Bx, Zx, jx) : void 0,
          Gx = ox && !Bx.closest(IK) ? (xx => xx.map((xx => !xx.closest(tK))))(Zx) : void 0,
          ux = ((xx, Ex) => {
            const Hx = [];
            for (let rx = xx; rx; rx = rx.parentElement) Hx.push(rx);
            const Kx = new Map;
            return Hx.forEach(((xx, Ex) => {
              Kx.set(xx, Hx.length - 1 - Ex)
            })), Ex.map((xx => {
              for (let Ex = xx; Ex; Ex = Ex.parentElement) {
                const xx = Kx.get(Ex);
                if (void 0 !== xx) return xx
              }
              return -1
            }))
          })(Bx, Zx),
          ax = ox ? "x" : "y",
          Rx = nx(Bx, ax, xx);
        let tx = GH(px, jx, Ex, ux, dx, Gx);
        if (tx >= 0 && Rx && !Rx.contains(Zx[tx])) {
          const xx = Zx.flatMap(((xx, Ex) => Rx.contains(xx) ? [Ex] : [])),
            Hx = Ex => Ex && xx.map((xx => Ex[xx])),
            Kx = GH(px, xx.map((xx => jx[xx])), Ex, xx.map((xx => ux[xx])), Hx(dx), Hx(Gx));
          tx = Kx >= 0 ? xx[Kx] : tx
        }
        if (tx >= 0) return void this.moveTo(Bx, Zx[tx], Zx, xx, Ex, vx);
        if (!Kx) return;
        const Ax = "Right" === Ex || "Down" === Ex ? 1 : -1;
        if (Rx && Xx(Rx, ax, Ax)) {
          const xx = "y" === ax ? Rx.clientHeight : Rx.clientWidth;
          qx(Rx, ax, Ax * xx * .5), this.retryMove = {
            direction: Ex,
            atMs: Hx + 80
          }
        }
      }
      moveTo(xx, Ex, Hx, Kx, rx, vx) {
        const Bx = this.tabStripNav.findTabContent(xx, Ex, Hx);
        Bx && "true" !== xx.dataset.padSelected ? this.openTab(xx, Bx, Kx, rx) : vx && !Bx || this.setFocus(this.tabStripNav.redirect(xx, Ex, Hx, Kx), {
          byUser: !0
        })
      }
      openTab(xx, Ex, Hx, Kx) {
        const rx = Ex.parentElement;
        (0, mx.b)(xx), this.focusWhenFound((() => "true" !== xx.dataset.padSelected ? null : Ex.isConnected ? this.tabStripNav.pickContentStart(Ex, this.getEnabledCandidates(Hx), Hx) : rx ? this.tabStripNav.pickReplacedContentStart(xx, rx, this.getEnabledCandidates(Hx), Hx) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Kx
        }
      }
      enterTab(xx, Ex, Hx, Kx) {
        this.move(Hx, (xx => {
          const Ex = [...xx.querySelectorAll(wK)].filter((Ex => Ex.closest(nK) === xx));
          if (Ex.length >= 2) {
            const xx = Ex[0].getBoundingClientRect(),
              Hx = Ex[1].getBoundingClientRect();
            return Math.abs(Hx.top - xx.top) > Math.abs(Hx.left - xx.left) ? "Right" : "Down"
          }
          const Hx = xx.getBoundingClientRect();
          return Hx.height > Hx.width ? "Right" : "Down"
        })(Ex), Kx, !1, !0), this.focused !== xx || this.pendingFocus || this.activate(xx)
      }
      handleScroll(xx, Ex) {
        const Hx = (0, Zx.k)(xx.rightStick, .2);
        if (0 === Hx.x && 0 === Hx.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Kx = xx.dtMs / 1e3;
        for (const vx of ["x", "y"]) {
          var rx;
          const xx = Hx[vx];
          if (0 === xx) continue;
          const Bx = null !== (rx = nx(this.focused, vx, Ex.root)) && void 0 !== rx ? rx : Dx(Ex.root, vx);
          if (!Bx) continue;
          const ox = Math.sign(xx) * xx * xx * 1500 * Kx + this.scrollRemainder[vx],
            fx = Math.trunc(ox);
          this.scrollRemainder[vx] = ox - fx, 0 !== fx && (qx(Bx, vx, fx), this.scrolledInLayer = !0)
        }
      }
    };
    var mK = Hx(10887);
    var LK = Hx(11394),
      OK = Hx(11399);
    const WK = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      iK = {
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
          ...WK,
          minIntervalMs: 1e3
        },
        preview: {
          ...WK,
          minIntervalMs: 0
        }
      };
    const zK = new class {
        constructor(xx) {
          this.deps = xx, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = xx => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", xx))
          }
        }
        play(xx, Ex) {
          const Hx = iK[xx];
          if (!this.deps.isVibrationOn() || Hx.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Kx = this.lastPlayedMs[xx];
          if (void 0 !== Kx && Ex - Kx < Hx.minIntervalMs) return !1;
          const rx = this.deps.getActuator();
          if (!rx) return !1;
          this.lastPlayedMs[xx] = Ex;
          const {
            duration: vx,
            strongMagnitude: Bx,
            weakMagnitude: ox
          } = Hx;
          try {
            rx.playEffect("dual-rumble", {
              duration: vx,
              strongMagnitude: Bx,
              weakMagnitude: ox
            }).catch(this.logFailure)
          } catch (fx) {
            this.logFailure(fx)
          }
          return !0
        }
      }({
        getActuator: () => (xx => {
          const Ex = null === xx || void 0 === xx ? void 0 : xx.vibrationActuator;
          return "function" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.playEffect) ? Ex : null
        })(Bx.g.getActiveGamepad()),
        isVibrationOn: () => (0, hx.g)().vibration,
        isPadInUse: Px.l
      }),
      NK = xx => {
        zK.play(xx, performance.now())
      };
    var CK = Hx(10895),
      sK = Hx(5417),
      xr = Hx(771),
      Er = Hx(42),
      Hr = Hx(1171);
    class Kr {
      constructor(xx) {
        this.deps = xx
      }
      check() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Ex = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Ex) return "skipped";
        const Hx = xx ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Hx || this.deps.readReportedVisitId() === Hx ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Hx), this.deps.Dp(Ex, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const rr = "controllerUsageReportedVisit";
    var vr = Hx(1662),
      Br = Hx(2185),
      or = Hx(1766),
      fr = Hx(1435);
    const cr = xx => ({
        translationKey: `controller:${xx}`
      }),
      Tr = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: cr("padButtonView"),
        Menu: cr("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: cr("padButtonDpadUp"),
        Down: cr("padButtonDpadDown"),
        Left: cr("padButtonDpadLeft"),
        Right: cr("padButtonDpadRight"),
        Home: cr("padButtonHome"),
        LeftStick: cr("padButtonLeftStick"),
        RightStick: cr("padButtonRightStick")
      },
      pr = {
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
          View: cr("padButtonCreate"),
          Menu: cr("padButtonOptions")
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
      hr = (xx, Ex) => {
        var Hx;
        const Kx = null !== (Hx = pr[xx][Ex]) && void 0 !== Hx ? Hx : Tr[Ex];
        return "string" === typeof Kx ? Kx : (0, rx.E)(fr.c.get().getCurrentLanguageCode(), Kx.translationKey)
      },
      Pr = xx => {
        let {
          glyph: Ex,
          family: Hx,
          className: Kx
        } = xx;
        const rx = (0, Px.z)(),
          vx = null !== Hx && void 0 !== Hx ? Hx : rx,
          Bx = (0, CK.h)(vx, Ex);
        return (0, Ux.jsx)("span", {
          className: yx()("ControllerGlyph", Kx),
          role: "img",
          "aria-label": hr(vx, Ex),
          style: {
            "--pad-glyph-mask": `url(${Bx})`,
            "--pad-glyph-aspect": (0, CK.d)(vx, Ex)
          }
        })
      };
    var Zr = Hx(2395);
    const jr = xx => {
      let {
        action: Ex
      } = xx;
      const {
        t: Hx
      } = (0, rx.J)();
      switch (Ex.kind) {
        case "reload":
          return (0, Ux.jsx)("span", {
            children: Hx("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Ux.jsx)(Zr.c, {
            text: Ex.description ? [{
              icon: Ex.icon
            }, ` ${Ex.description}`] : [{
              icon: Ex.icon
            }]
          });
        case "touchButton":
          return (0, Ux.jsx)(Zr.c, {
            text: Ex.label
          })
      }
    };
    var Yr = Hx(11406);
    const Sr = xx => {
      let {
        hold: Ex
      } = xx;
      return (0, Ux.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Ex.holdMs}ms`
        },
        children: (0, Ux.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Ex.id)
    };
    var dr = Hx(11434),
      Gr = Hx(11437),
      ur = Hx(11446),
      ar = Hx(11428);
    const Rr = () => {
        const {
          gameState: xx
        } = (0, fx.j)(["gameState"]), Ex = (0, Px.x)(), [Kx, rx] = (0, Ix.useState)(!1), [vx, Bx] = (0, Ix.useState)(!1);
        return (0, Ix.useEffect)((() => {
          "inGame" === xx && rx(!0)
        }), [xx]), (0, Ix.useEffect)((() => {
          if (!Kx) return;
          let xx = null,
            Ex = !1;
          return Promise.all([Hx.e(97), Hx.e(119), Hx.e(313), Hx.e(314), Hx.e(118), Hx.e(285), Hx.e(155)]).then((() => Hx(42058))).then((xx => xx.startWasmPadGameplay)).then((Hx => {
            Ex || (xx = Hx())
          })).catch((xx => {
            console.error("Pad gameplay failed to load", xx), Ex || Bx(!0)
          })), () => {
            var Hx;
            Ex = !0, null === (Hx = xx) || void 0 === Hx || Hx()
          }
        }), [Kx]), (0, Ix.useEffect)((() => {
          vx && Ex && (Bx(!1), vr.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((xx => {
            !0 === xx && (0, Br.reloadBloxd)()
          })))
        }), [vx, Ex]), (0, Ux.jsxs)(Ux.Fragment, {
          children: [(0, Ux.jsx)(tr, {}), (0, Ux.jsx)(Ar, {}), (0, Ux.jsx)(br, {})]
        })
      },
      tr = () => {
        const {
          t: xx
        } = (0, rx.J)(), Ex = (0, Px.x)(), {
          gameState: Hx,
          isUiHidden: Kx
        } = (0, fx.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: vx
        } = (0, hx.m)(), Bx = (0, Yr.j)(), ox = (0, Yr.n)(), [cx, px] = (0, Ix.useState)(ur.b);
        return (0, or.g)(ar.k, px), !Ex || vx || Kx || "inGame" !== Hx || !Bx && !cx ? null : (0, Ux.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Bx && (0, Ux.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ux.jsx)(Pr, {
              glyph: (0, Tx.j)("actionButton")
            }), (0, Ux.jsx)(jr, {
              action: Bx
            }), ox && (0, Ux.jsx)("span", {
              className: "PadActionHintMore",
              children: xx("controller:gameplayActionWheelHint")
            })]
          }), cx && (0, Ux.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ux.jsx)(Pr, {
              glyph: (0, Tx.j)("pickBlock")
            }), (0, Ux.jsx)("span", {
              children: xx("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Ar = () => {
        const {
          t: xx
        } = (0, rx.J)(), Ex = (0, Px.x)(), {
          gameState: Hx,
          isUiHidden: Kx
        } = (0, fx.j)(["gameState", "isUiHidden"]), [vx, Bx] = (0, Ix.useState)(dr.b);
        return (0, or.g)(ar.i, Bx), Ex && !Kx && "inGame" === Hx && vx ? (0, Ux.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Ux.jsx)("span", {
            children: xx("controller:gameplayDropStack")
          }), (0, Ux.jsx)(Sr, {
            hold: vx
          })]
        }) : null
      },
      br = () => {
        const {
          t: xx
        } = (0, rx.J)(), Ex = (0, Px.x)(), {
          gameState: Hx,
          isUiHidden: Kx
        } = (0, fx.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: vx
        } = (0, hx.m)(), [Bx, ox] = (0, Ix.useState)(Gr.b);
        return (0, or.g)(ar.h, ox), Ex && !Kx && "inGame" === Hx && Bx ? (0, Ux.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!vx && (0, Ux.jsx)(Pr, {
            glyph: (0, Tx.j)("attack")
          }), (0, Ux.jsx)("span", {
            children: xx("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Qr = Hx(11451),
      nr = Hx(2460),
      wr = Hx(4028),
      Dr = Hx(10873);
    const Fr = xx => xx && !(0, Qr.e)(nr.d.get("shopInfo")),
      Xr = () => {
        const xx = "inGame" === (0, fx.j)(["gameState"]).gameState;
        return (0, wr.i)("shopInfo", (() => {
          (0, Dr.f)(Fr(xx))
        })), (0, Ix.useEffect)((() => {
          (0, Dr.f)(Fr(xx))
        }), [xx]), null
      },
      qr = () => {
        const {
          t: xx
        } = (0, rx.J)(), {
          hideButtonHints: Ex
        } = (0, hx.m)();
        (0, Px.z)();
        const Hx = (0, yE.j)();
        return (0, Ix.useEffect)((() => (() => {
          const xx = px.e.register({
              name: "inventory",
              isActive: rH.isActive,
              onFrame: rH.onFrame,
              onDeactivate: rH.onDeactivate,
              wakePressActs: rH.wakePressActs
            }),
            Ex = xx => {
              rH.noteRealPointer(xx), rH.shouldBlockRealPointer(xx) && xx.stopPropagation()
            };
          for (const Bx of vH) window.addEventListener(Bx, Ex, !0);
          const Hx = (0, Nx.k)((() => {
              "inventory" !== px.e.getActiveConsumerName() && rH.forgetSurface()
            })),
            Kx = xx => {
              const Ex = xx.target;
              (0, Px.l)() && (0, Wx.k)(Ex) && Ex.closest(aE) && (0, Nx.j)() && (0, Nx.r)(Ex)
            };
          document.addEventListener("focusout", Kx, !0);
          const {
            invalidate: rx,
            onScroll: vx
          } = rH.targets;
          return document.addEventListener("scroll", vx, !0), window.addEventListener("resize", rx), () => {
            xx(), Hx();
            for (const xx of vH) window.removeEventListener(xx, Ex, !0);
            document.removeEventListener("scroll", vx, !0), document.removeEventListener("focusout", Kx, !0), window.removeEventListener("resize", rx), rH.targets.disconnect()
          }
        })()), []), (0, Ux.jsxs)(Ux.Fragment, {
          children: [(0, Ux.jsx)(ex, {
            placer: rH.ring,
            className: "InventorySlotCursorRing"
          }), Hx.showing && !Ex && (0, Ux.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: zx(Hx).map((Ex => {
              let {
                actions: Kx,
                labelKey: rx
              } = Ex;
              return (0, Ux.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Kx.map((xx => (0, Ux.jsx)(Pr, {
                  glyph: (0, Tx.j)(xx)
                }, xx))), (0, Ux.jsx)("span", {
                  children: xx(`controller:${rx}`)
                }), "inventoryDrop" === rx && Hx.dropStackHold && (0, Ux.jsx)(Sr, {
                  hold: Hx.dropStackHold
                })]
              }, rx)
            }))
          })]
        })
      },
      gr = [{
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
      Vr = xx => Array.from(xx).map((xx => ({
        type: "char",
        char: xx,
        width: 1
      }))),
      Ir = function(xx) {
        return {
          type: "command",
          command: xx,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      lr = [Ir("page", 2), Ir("otherPage"), Ir("caretLeft"), Ir("space", 3), Ir("caretRight"), Ir("close", 1.5), Ir("submit", 1.5)],
      yr = [Ir("page", 2), Ir("otherPage"), Ir("caretLeft"), Ir("space", 2), Ir("caretRight"), Ir("newline"), Ir("close", 1.5), Ir("submit", 1.5)],
      Ur = [
        [...Vr("1234567890"), Ir("backspace")], Vr("qwertyuiop/"), Vr("asdfghjkl'?"), [Ir("shift", 2), ...Vr("zxcvbnm,.")]
      ],
      kr = [
        [...Vr("1234567890"), Ir("backspace")], Vr("!@#$%^&*()/"), Vr('-_=+[]{};:"'), Vr("~`|\\<>'\u20ac\xa3,.")
      ],
      Mr = {
        letters: Ur,
        accents: [
          [...Vr("1234567890"), Ir("backspace")], Vr("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Vr("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Ir("shift", 2), ...Vr("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: kr
      },
      Jr = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      er = (xx, Ex) => "letters" === xx ? Ex ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === xx ? "symbols" : "accents"
      },
      mr = function(xx, Ex) {
        const Hx = ((xx, Ex) => [...Mr[xx], Ex ? yr : lr])(xx, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Ex) return Hx;
        const Kx = Math.min(2, Lr(Hx[0]) / Ex);
        return [Array.from({
          length: Ex
        }, ((xx, Ex) => ({
          type: "phrase",
          phraseIndex: Ex,
          width: Kx
        }))), ...Hx]
      },
      Lr = xx => xx.reduce(((xx, Ex) => xx + Ex.width), 0),
      Or = xx => Math.max(...xx.map(Lr)),
      Wr = (xx, Ex) => {
        const Hx = xx[Ex.row];
        let Kx = (Or(xx) - Lr(Hx)) / 2;
        for (let rx = 0; rx < Ex.col; rx++) Kx += Hx[rx].width;
        return Kx + Hx[Ex.col].width / 2
      },
      ir = (xx, Ex, Hx) => {
        let Kx = 0,
          rx = 1 / 0;
        for (let vx = 0; vx < xx[Ex].length; vx++) {
          const Bx = Math.abs(Wr(xx, {
            row: Ex,
            col: vx
          }) - Hx);
          Bx < rx - 1e-9 && (Kx = vx, rx = Bx)
        }
        return Kx
      },
      zr = (xx, Ex) => {
        const Hx = Math.max(0, Math.min(xx.length - 1, Ex.row));
        return {
          row: Hx,
          col: Math.max(0, Math.min(xx[Hx].length - 1, Ex.col))
        }
      },
      Nr = (xx, Ex, Hx) => "once" === xx && Ex - Hx <= 400 ? "caps" : "off" === xx ? "once" : "off",
      Cr = (xx, Ex) => "once" === xx && (xx => xx.toLowerCase() !== xx.toUpperCase())(Ex) ? "off" : xx,
      sr = (xx, Ex, Hx) => {
        if ("symbols" === Ex || "off" === Hx) return xx;
        const Kx = xx.toUpperCase();
        return 1 === Kx.length ? Kx : xx
      };
    var xv = Hx(11303),
      Ev = Hx(11460);
    const Hv = {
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
      Kv = ["iB", "nameTag"],
      rv = xx => {
        const Ex = xx.target instanceof HTMLTextAreaElement && !Kv.includes(xx.kind);
        return mr(xx.page, "chat" === xx.kind ? Ev.d.length : 0, Ex)
      },
      vv = xx => {
        const Ex = xx.getBoundingClientRect(),
          Hx = window.innerHeight,
          Kx = Ex.top + Ex.height / 2 < Hx / 2 ? "bottom" : "top",
          rx = "bottom" === Kx ? Hx - Ex.bottom - 6 : Ex.top - 6;
        return {
          placement: Kx,
          maxHeightPx: Math.min(.46 * Hx, Math.max(.3 * Hx, rx))
        }
      },
      Bv = xx => {
        (0, nH.h)(xx) ? (0, nH.d)().close(): (eK.noteChosenStop(xx), xx.blur())
      };
    class ov {
      constructor(xx) {
        this.host = xx, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(xx, Ex) {
        this.phraseTexts = xx, this.phrasesFill = Ex
      }
      pressKey(xx) {
        const Ex = this.host.getState(),
          Hx = rv(Ex),
          Kx = Hx[xx.row][xx.col];
        this.host.setState({
          ...Ex,
          focus: xx,
          preferredX: Wr(Hx, xx)
        }), "char" === Kx.type ? this.typeChar(Kx.char) : "command" === Kx.type ? this.runCommand(Kx.command) : this.sendPhrase(Kx.phraseIndex)
      }
      runCommand(xx) {
        const Ex = this.host.getState();
        switch (xx) {
          case "backspace":
            (0, Wx.d)(Ex.target);
            break;
          case "space":
            (0, Wx.g)(Ex.target, " ");
            break;
          case "newline":
            (0, Wx.g)(Ex.target, "\n");
            break;
          case "caretLeft":
            (0, Wx.n)(Ex.target, -1);
            break;
          case "caretRight":
            (0, Wx.n)(Ex.target, 1);
            break;
          case "shift": {
            const xx = performance.now();
            this.host.setState({
              ...Ex,
              shift: Nr(Ex.shift, xx, this.lastShiftPressMs)
            }), this.lastShiftPressMs = xx;
            break
          }
          case "page":
          case "otherPage": {
            const Hx = er(Ex.page, Ex.accentsFirst)[xx];
            this.host.setState({
              ...Ex,
              page: Hx,
              focus: zr(rv({
                ...Ex,
                page: Hx
              }), Ex.focus)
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
            (0, nH.h)(Ex.target) && (0, nH.d)().selectNextChannel()
        }
      }
      submit() {
        var xx, Ex;
        const {
          target: Hx
        } = this.host.getState();
        this.host.hide(), (0, nH.h)(Hx) ? (0, nH.d)().submit() : (eK.noteChosenStop(Hx), null === (xx = (Ex = (0, nH.f)(Hx)).submit) || void 0 === xx || xx.call(Ex), document.activeElement === Hx && Hx.blur())
      }
      close() {
        const {
          target: xx
        } = this.host.getState();
        this.host.hide(), Bv(xx)
      }
      typeChar(xx) {
        const {
          target: Ex,
          page: Hx,
          shift: Kx
        } = this.host.getState();
        (0, Wx.g)(Ex, sr(xx, Hx, Kx)), this.host.setState({
          ...this.host.getState(),
          shift: Cr(Kx, xx)
        })
      }
      sendPhrase(xx) {
        if (this.phrasesFill) {
          const {
            target: Ex
          } = this.host.getState(), Hx = this.phraseTexts[xx];
          Hx && (Ex.setSelectionRange(0, Ex.value.length), (0, Wx.g)(Ex, Hx))
        } else Ev.g.claim(performance.now()) && (this.host.hide(), (0, nH.d)().sendLine(this.phraseTexts[xx]))
      }
    }
    var fv = Hx(11324);
    const cv = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Tv = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class pv {
      constructor(xx, Ex) {
        this.host = xx, this.editor = Ex, this.lastDirection = null, this.navRepeat = new Zx.c((0, jx.e)(cv)), this.commandRepeats = new Map(gr.filter((xx => {
          let {
            repeats: Ex
          } = xx;
          return Ex
        })).map((xx => {
          let {
            command: Ex
          } = xx;
          return [Ex, (0, jx.e)(Tv)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const xx of this.commandRepeats.values()) xx.reset()
      }
      onVisibleFrame(xx) {
        const Ex = performance.now();
        for (const {
            command: rx,
            action: vx
          }
          of gr) {
          const Hx = (0, Tx.j)(vx),
            Kx = this.commandRepeats.get(rx);
          if ((Kx ? Kx.update(xx.isHeld(Hx), Ex) : xx.wasPressed(Hx)) && (this.editor.runCommand(rx), !this.host.getState().visible)) return
        }
        if (xx.wasPressed((0, Tx.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Hx = this.readNavDirection(xx);
        this.lastDirection = Hx;
        const Kx = this.navRepeat.update(Hx, Ex);
        Kx && this.navigate(Kx)
      }
      onHiddenFrame(xx, Ex) {
        var Hx;
        if (xx.wasPressed((0, Tx.j)("keyboardClose"))) return void Bv(Ex);
        const Kx = (0, Tx.j)("keyboardType");
        if (xx.wasPressed(Kx)) return px.e.consumeButton(Kx), void this.host.open(Ex);
        const rx = this.readNavDirection(xx),
          vx = null !== rx && rx !== this.lastDirection;
        if (this.lastDirection = rx, !vx || (0, nH.h)(Ex)) return;
        const Bx = (null === (Hx = (0, HK.f)()) || void 0 === Hx ? void 0 : Hx.root.contains(Ex)) || null !== Ex.closest(".EntireInventoryWrapper");
        Bv(Ex), Bx && px.e.handOffHeldInput()
      }
      navigate(xx) {
        const Ex = this.host.getState();
        if ("Up" === xx && 0 === Ex.focus.row && "chat" === Ex.kind) return (0, nH.d)().stepHistory(), void this.host.setState({
          ...Ex
        });
        const Hx = ((xx, Ex, Hx, Kx) => {
          if ("Left" === Hx || "Right" === Hx) {
            const Kx = xx[Ex.row].length,
              rx = (Ex.col + ("Right" === Hx ? 1 : -1) + Kx) % Kx,
              vx = {
                row: Ex.row,
                col: rx
              };
            return {
              pos: vx,
              preferredX: Wr(xx, vx)
            }
          }
          const rx = (Ex.row + ("Down" === Hx ? 1 : -1) + xx.length) % xx.length;
          return {
            pos: {
              row: rx,
              col: ir(xx, rx, Kx)
            },
            preferredX: Kx
          }
        })(rv(Ex), Ex.focus, xx, Ex.preferredX);
        this.host.setState({
          ...Ex,
          focus: Hx.pos,
          preferredX: Hx.preferredX
        })
      }
      readNavDirection(xx) {
        for (const Ex of Zx.x)
          if (xx.isHeld(Ex)) return Ex;
        return (0, Zx.ib)((0, Zx.k)(xx.leftStick, (0, hx.g)().moveDeadzone))
      }
    }
    const hv = ["Up", "Down", "Left", "Right"],
      Pv = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Zv = new class {
      constructor() {
        this.state = Hv, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new ov(this), this.padInput = new pv(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(xx) {
        const Ex = xx.visible !== this.state.visible;
        this.state = xx;
        for (const Hx of this.listeners) Hx();
        Ex && cx.l.ap(fv.e, xx.visible)
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      install() {
        const xx = px.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Wx.k)(document.activeElement),
            onFrame: xx => {
              this.onFrame(xx)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: xx => hv.includes(xx) || !this.state.visible && xx === (0, Tx.j)("keyboardType")
          }),
          Ex = xx => {
            const Ex = xx.target;
            (0, Wx.k)(Ex) && (Ex === this.pendingChatInput || (0, Px.l)() ? this.open(Ex) : this.state.visible && Ex !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Hx = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Kx = xx => {
            xx.isTrusted && this.state.visible && (xx => !xx.repeat && !Pv.has(xx.key) && !(0, xv.c)(xx.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(xx.key))(xx) && this.hide()
          },
          rx = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...vv(this.state.target)
            })
          };
        document.addEventListener("focusin", Ex, !0), document.addEventListener("focusout", Hx, !0), window.addEventListener("keydown", Kx, !0), window.addEventListener("resize", rx);
        const vx = cx.l.subscribe(ar.d, (() => {
            this.openChat()
          })),
          Bx = cx.l.subscribe(fv.h, (xx => {
            this.openForField(xx)
          }));
        return () => {
          xx(), document.removeEventListener("focusin", Ex, !0), document.removeEventListener("focusout", Hx, !0), window.removeEventListener("keydown", Kx, !0), window.removeEventListener("resize", rx), cx.l.unsubscribe(vx), cx.l.unsubscribe(Bx), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const xx = (0, nH.d)();
        xx ? document.activeElement !== xx.input ? (this.clearPendingChat(), this.pendingChatInput = xx.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), xx.open()) : this.open(xx.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(xx) {
        (0, Wx.k)(xx) ? (document.activeElement !== xx && xx.focus(), document.activeElement === xx && this.open(xx)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", xx)
      }
      open(xx) {
        var Ex;
        if (this.clearPendingChat(), this.ownedField = xx, this.state.visible && this.state.target === xx) return;
        this.restoreInputMode(), (0, Wx.p)(xx), this.savedInputMode = xx.getAttribute("inputmode"), xx.setAttribute("inputmode", "none");
        const Hx = {
          ...Hv,
          visible: !0,
          target: xx,
          kind: (0, nH.h)(xx) ? "chat" : null !== (Ex = (0, nH.f)(xx).kind) && void 0 !== Ex ? Ex : null,
          accentsFirst: (Kx = fr.c.get().getCurrentLanguageCode(), Jr.has(Kx)),
          ...vv(xx)
        };
        var Kx;
        const rx = rv(Hx),
          vx = ((xx, Ex) => {
            for (let Hx = 0; Hx < xx.length; Hx++) {
              const Kx = xx[Hx].findIndex((xx => "char" === xx.type && xx.char === Ex));
              if (-1 !== Kx) return {
                row: Hx,
                col: Kx
              }
            }
            return null
          })(rx, "q");
        this.padInput.reset(), this.setState({
          ...Hx,
          focus: vx,
          preferredX: Wr(rx, vx)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Hv))
      }
      onFrame(xx) {
        if (this.releaseLostField()) return;
        const Ex = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(xx) : (0, Wx.k)(Ex) && this.padInput.onHiddenFrame(xx, Ex)
      }
      releaseLostField() {
        const xx = this.ownedField;
        return !(null === xx || xx.isConnected && document.activeElement === xx) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: xx
        } = this.state;
        xx && (null === this.savedInputMode ? xx.removeAttribute("inputmode") : xx.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var jv = Hx(11464),
      Yv = Hx(5161),
      Sv = Hx(1475);
    const dv = new Map(gr.map((xx => {
        let {
          command: Ex,
          action: Hx
        } = xx;
        return [Ex, Hx]
      }))),
      Gv = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      uv = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        iB: "controller:keyboardTargetBookTitle"
      },
      av = xx => {
        const Ex = (() => {
          const [, xx] = (0, Ix.useReducer)((xx => xx + 1), 0);
          return xx
        })();
        (0, Ix.useEffect)((() => {
          if (!xx) return;
          const Hx = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const rx of Hx) xx.addEventListener(rx, Ex);
          document.addEventListener("selectionchange", Ex);
          const Kx = new MutationObserver(Ex);
          return Kx.observe(xx, {
            attributeFilter: ["placeholder"]
          }), () => {
            Kx.disconnect();
            for (const Kx of Hx) xx.removeEventListener(Kx, Ex);
            document.removeEventListener("selectionchange", Ex)
          }
        }), [xx, Ex])
      },
      Rv = xx => {
        xx.preventDefault()
      },
      tv = xx => {
        "mouse" !== xx.pointerType && xx.preventDefault()
      },
      Av = () => {
        var xx;
        const {
          t: Ex
        } = (0, rx.J)(), Hx = (() => {
          const [xx, Ex] = (0, Ix.useState)(Zv.getState());
          return (0, Ix.useEffect)((() => Zv.subscribe((() => {
            Ex(Zv.getState())
          }))), []), xx
        })(), Kx = (0, Px.x)(), vx = (0, Ix.useRef)(null);
        (0, hx.m)(), (0, Px.z)(), (0, Ix.useEffect)((() => {
          const xx = Zv.install(),
            Ex = null;
          return () => {
            xx(), null === Ex || void 0 === Ex || Ex()
          }
        }), []);
        const Bx = (0, jv.u)(),
          ox = Hx.visible && "chat" === Hx.kind ? Hx.target : null;
        av(ox);
        const fx = null !== (xx = null === ox || void 0 === ox ? void 0 : ox.value) && void 0 !== xx ? xx : "",
          cx = (0, Ev.c)(fx, fx.startsWith("/") ? (0, Yv.d)() : [], Ev.d.length),
          px = fx.startsWith("/"),
          Zx = px ? Ev.d.map(((xx, Ex) => {
            var Hx;
            return null !== (Hx = cx[Ex]) && void 0 !== Hx ? Hx : ""
          })) : Bx;
        if ((0, Ix.useEffect)((() => {
            Zv.editor.setPhraseRow(Zx, px)
          })), (0, Ix.useEffect)((() => {
            const xx = vx.current;
            if (xx) return xx.addEventListener("touchstart", Rv, {
              passive: !1
            }), () => {
              xx.removeEventListener("touchstart", Rv)
            }
          }), [Hx.visible]), !Hx.visible) return null;
        const jx = rv(Hx),
          Yx = Or(jx),
          Sx = xx => "char" === xx.type ? sr(xx.char, Hx.page, Hx.shift) : "phrase" === xx.type ? Zx[xx.phraseIndex] : (xx => {
            switch (xx) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Hx.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Gv[er(Hx.page, Hx.accentsFirst)[xx]];
              case "space":
                return Ex("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Ex("chat" === Hx.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(xx.command),
          dx = xx => {
            Zv.editor.pressKey(xx)
          };
        return (0, Ux.jsxs)(Sv.b, {
          level: 3,
          ref: vx,
          className: yx()(nH.o, "top" === Hx.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Hx.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": jx.length,
            "--pad-keyboard-height": `${Hx.maxHeightPx}px`
          },
          onPointerDown: tv,
          onMouseDown: Rv,
          children: [(0, Ux.jsx)(bv, {
            target: Hx.target,
            label: Hx.kind ? Ex(uv[Hx.kind]) : Hx.target.placeholder || Ex("controller:keyboardTargetText")
          }), (0, Ux.jsx)("div", {
            className: "PadKeyboardRows",
            children: jx.map(((xx, Ex) => (0, Ux.jsx)("div", {
              className: yx()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === xx[0].type
              }),
              children: xx.map(((xx, rx) => {
                const vx = Kx && Hx.focus.row === Ex && Hx.focus.col === rx,
                  Bx = "command" === xx.type ? dv.get(xx.command) : void 0;
                return (0, Ux.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: xx.width / Yx * 100 + "%"
                  },
                  children: (0, Ux.jsxs)(Sv.b, {
                    level: 2,
                    className: yx()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: vx,
                      PadKeyboardKeyCommand: "command" === xx.type,
                      PadKeyboardKeyPhrase: "phrase" === xx.type,
                      PadKeyboardKeyActive: "command" === xx.type && "shift" === xx.command && "off" !== Hx.shift,
                      PadKeyboardKeySubmit: "command" === xx.type && "submit" === xx.command
                    }),
                    role: "button",
                    onClick: () => {
                      dx({
                        row: Ex,
                        col: rx
                      })
                    },
                    onTouchEnd: xx => {
                      var Hx, Kx;
                      xx.preventDefault(), Hx = xx.changedTouches[0], Kx = xx.currentTarget.getBoundingClientRect(), Hx && Hx.clientX >= Kx.left && Hx.clientX <= Kx.right && Hx.clientY >= Kx.top && Hx.clientY <= Kx.bottom && dx({
                        row: Ex,
                        col: rx
                      })
                    },
                    children: [(0, Ux.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Sx(xx)
                    }), Kx && Bx && (0, Ux.jsx)(Pr, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Tx.j)(Bx)
                    })]
                  })
                }, rx)
              }))
            }, Ex)))
          })]
        })
      },
      bv = xx => {
        let {
          target: Ex,
          label: Hx
        } = xx;
        av(Ex);
        const Kx = (0, Ix.useRef)(null),
          rx = (0, Ix.useRef)(null),
          vx = Ex instanceof HTMLTextAreaElement;
        (0, Ix.useLayoutEffect)((() => {
          const xx = Kx.current,
            Ex = rx.current;
          vx ? xx.scrollTop = Ex.offsetTop - xx.clientHeight / 2 : xx.scrollLeft = Ex.offsetLeft - xx.clientWidth / 2
        }));
        const {
          value: Bx,
          start: ox,
          end: fx
        } = (0, Wx.r)(Ex), cx = "password" === Ex.type ? "\u2022".repeat(Bx.length) : Bx;
        return (0, Ux.jsxs)(Sv.b, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, Ux.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Hx
          }), (0, Ux.jsxs)("div", {
            ref: Kx,
            className: yx()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: vx
            }),
            children: [(0, Ux.jsx)("span", {
              children: cx.slice(0, ox)
            }), (0, Ux.jsx)("span", {
              ref: rx,
              className: "PadKeyboardCaret"
            }), ox !== fx && (0, Ux.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: cx.slice(ox, fx)
            }), (0, Ux.jsx)("span", {
              children: cx.slice(fx)
            }), 0 === cx.length && Ex.placeholder && Ex.placeholder !== Hx && (0, Ux.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Ex.placeholder
            })]
          })]
        })
      };
    var Qv = Hx(1722),
      nv = Hx(5884);
    const wv = function() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        return Ex.map(Tx.j)
      },
      Dv = (xx, Ex) => {
        const Hx = mH(xx);
        return Hx ? [{
          glyphs: [Hx],
          labelKey: Ex
        }] : []
      },
      Fv = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Xv = "--pad-hint-bar-clearance",
      qv = "[data-pad-hint-bar-avoid]",
      gv = xx => {
        const Ex = [];
        for (const Hx of xx)(0, Cx.r)(Hx) && Ex.push(Hx.getBoundingClientRect());
        return Ex
      },
      Vv = xx => {
        if (!xx) return null;
        const Ex = (0, HK.f)(),
          Hx = Ex ? gv(((xx, Ex) => {
            const Hx = xx.closest(qv);
            return Hx ? [Hx] : ("popup" === Ex ? document : xx).querySelectorAll(qv)
          })(Ex.root, Ex.layer.kind)) : [],
          Kx = !Ex || Ex.root.hasAttribute("data-pad-shows-hud");
        if (((0, nv.h)(null === Ex || void 0 === Ex ? void 0 : Ex.layer.kind, (0, nv.j)()) || Kx) && Hx.push(...gv(document.querySelectorAll(Fv.join(",")))), 0 === Hx.length) return null;
        const {
          width: rx,
          height: vx
        } = xx.getBoundingClientRect(), Bx = window.innerHeight - 8, ox = (0, nv.m)(Bx, {
          width: rx,
          height: vx
        }, window.innerWidth / 2, Hx, 8);
        return ox === Bx ? null : Math.round(window.innerHeight - ox)
      },
      Iv = xx => {
        const Ex = document.documentElement.style,
          Hx = xx ? `${Math.round(window.innerHeight-xx.getBoundingClientRect().top)}px` : "";
        Ex.getPropertyValue(Xv) !== Hx && (Hx ? Ex.setProperty(Xv, Hx) : Ex.removeProperty(Xv))
      },
      lv = () => {
        const {
          t: xx
        } = (0, rx.J)(), {
          hideButtonHints: Ex
        } = (0, hx.m)(), Hx = (0, Px.x)(), [Kx, vx] = (0, Ix.useState)(!1), [Bx, cx] = (0, Ix.useState)([]), [jx, Yx] = (0, Ix.useState)(null), Sx = (0, Ix.useRef)(null), dx = (0, Ix.useRef)(null);
        (0, or.g)(fv.e, (xx => {
          vx(xx)
        })), (0, or.g)(nv.k, (() => {
          var xx;
          null === (xx = dx.current) || void 0 === xx || xx.call(dx)
        }));
        const Gx = Hx && !Ex && !Kx;
        return (0, Ix.useEffect)((() => {
          if (!Gx) return;
          let xx = null;
          const Ex = () => {
            const Ex = (() => {
                var xx;
                const Ex = px.e.getActiveConsumerName(),
                  Hx = (0, nv.d)();
                if (Hx) {
                  const xx = (0, Tx.j)(Hx),
                    Ex = "emoteWheel" === Hx && "wheel" === (0, hx.g)().emoteButton || !(0, Zx.E)(px.e.getLastFrame().values, xx) ? {
                      glyphs: wv("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [xx],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Tx.q)(xx)],
                    labelKey: "controller:wheelChoose"
                  }, Ex, {
                    glyphs: wv("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Kx = (0, HK.f)();
                if (!Kx || "focus" !== Ex && "cursor" !== Ex) return (0, nv.c)(Tx.j);
                const rx = [],
                  vx = {
                    glyphs: wv("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Bx = (0, mx.w)(Kx.root),
                  ox = Bx ? !(0, Cx.x)(Bx) : Boolean(Kx.layer.close),
                  cx = !Bx && Kx.layer.closeLabelKey ? Kx.layer.closeLabelKey : vx.labelKey,
                  Px = ox ? [{
                    ...vx,
                    labelKey: cx
                  }] : [],
                  jx = FH(Kx.layer.kind) ? [{
                    glyphs: wv("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Ex) return rx.push({
                  glyphs: wv("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), rx.push({
                  glyphs: wv("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), rx.push(...Px), rx.push(...jx), rx.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), YK() && rx.push({
                  glyphs: wv("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), rx;
                const Yx = eK.getFocused();
                Yx && (0, aK.e)(Yx) ? rx.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Yx && (0, mx.F)(Yx) ? rx.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : rx.push({
                  glyphs: wv("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Sx = Yx ? null === (xx = hH(Yx)) || void 0 === xx ? void 0 : xx.dataset.padSecondary : void 0;
                Sx && rx.push({
                  glyphs: wv("menuSecondary"),
                  labelKey: Sx
                }), rx.push(...null !== Yx && void 0 !== Yx && Yx.closest("[data-pad-friends-column]") ? [vx] : Px), rx.push(...jx);
                const dx = "home" === Kx.layer.kind;
                WH(Kx.root) || !IH(Kx.root) && !iH(Kx) ? dx && rx.push({
                  glyphs: wv("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : rx.push({
                  glyphs: wv("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), dx && (rx.push(...Dv("inventory", "controller:menusFriends")), Sx || rx.push({
                  glyphs: wv("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), rx.push(...Dv("pause", "controller:menusSettings")), rx.push(...Dv("leaderboard", "controller:menusNotifications")));
                const Gx = fx.d.get("openEverythingMenuName");
                return "inGame" === fx.d.get("gameState") && "popup" !== Kx.layer.kind && null !== Gx && ((0, fH.p)(Gx) ? rx.push(...Dv("leaderboard", "controller:menusClose")) : Gx !== oH.l.LOBBY_LEADERBOARD && rx.push(...Dv("leaderboard", "controller:menusLobby"))), rx.push({
                  glyphs: wv("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), rx
              })(),
              Hx = Vv(Sx.current),
              Kx = ((xx, Ex) => `${xx.map((xx=>`${xx.glyphs.join("+")}:${xx.labelKey}`)).join("|")}@${Ex}`)(Ex, Hx);
            Kx !== xx && (xx = Kx, (0, ox.unstable_batchedUpdates)((() => {
              cx(Ex), Yx(Hx)
            }))), Iv(Sx.current)
          };
          Ex(), dx.current = Ex;
          const Hx = requestAnimationFrame(Ex),
            Kx = setInterval(Ex, 150);
          return () => {
            dx.current = null, cancelAnimationFrame(Hx), clearInterval(Kx), Iv(null)
          }
        }), [Gx]), (0, Ix.useLayoutEffect)((() => {
          if (!Gx) return;
          if (0 === Bx.length) return void Iv(null);
          const xx = Vv(Sx.current);
          xx === jx ? Iv(Sx.current) : Yx(xx)
        }), [Gx, Bx, jx]), Gx && 0 !== Bx.length ? (0, Ux.jsx)("div", {
          ref: Sx,
          className: "PadButtonHintBar SmallTextBold",
          style: null === jx ? void 0 : {
            bottom: jx
          },
          "aria-hidden": !0,
          children: Bx.map((Ex => (0, Ux.jsxs)("div", {
            className: "PadButtonHint",
            children: [Ex.glyphs.map((xx => (0, Ux.jsx)(Pr, {
              glyph: xx,
              className: "PadButtonHintGlyph"
            }, xx))), (0, Ux.jsx)("span", {
              children: xx(Ex.labelKey)
            })]
          }, Ex.labelKey)))
        }) : null
      };
    var yv = Hx(2192);
    const Uv = [Cx.d, "label", "[data-pad-slider]"].join(","),
      kv = "data-pad-cursor-probe",
      Mv = xx => {
        var Ex;
        const Hx = (xx => {
          const Ex = [];
          for (let Kx = xx; Kx && Kx !== document.body && Kx !== document.documentElement && (Ex.push(Kx), !(Ex.length > 8)); Kx = Kx.parentElement);
          const Hx = document.documentElement.classList.contains(Px.o) ? Ex[Ex.length - 1] : void 0;
          null === Hx || void 0 === Hx || Hx.setAttribute(kv, "");
          try {
            return Ex.map((xx => ({
              element: xx,
              cursor: getComputedStyle(xx).cursor
            })))
          } finally {
            null === Hx || void 0 === Hx || Hx.removeAttribute(kv)
          }
        })(xx);
        if ("pointer" !== (null === (Ex = Hx[0]) || void 0 === Ex ? void 0 : Ex.cursor)) return null;
        let Kx = 0;
        for (; Kx + 1 < Hx.length && "pointer" === Hx[Kx + 1].cursor;) Kx++;
        return Hx[Kx].element
      },
      Jv = (xx, Ex, Hx, Kx) => {
        const rx = Kx.root.contains(xx) ? Kx.root : null;
        for (let vx = xx; vx && vx !== document.body && vx !== document.documentElement; vx = vx.parentElement) {
          if (vx instanceof HTMLElement && Qx(vx, Ex) && Xx(vx, Ex, Hx)) return vx;
          if (vx === rx) break
        }
        return "home" === Kx.layer.kind || "gamePage" === Kx.layer.kind ? ((xx, Ex) => {
          const Hx = document.scrollingElement;
          return Hx instanceof HTMLElement && ![document.documentElement, document.body].some((Ex => {
            const Hx = getComputedStyle(Ex),
              Kx = "y" === xx ? Hx.overflowY : Hx.overflowX;
            return "hidden" === Kx || "clip" === Kx
          })) && Xx(Hx, xx, Ex) ? Hx : null
        })(Ex, Hx) : null
      };
    const ev = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, jx.e)(Zx.p), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const xx = px.e.register({
              name: "cursor",
              isActive: () => "cursor" === SK(),
              onFrame: xx => {
                this.onFrame(xx)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: xx => (0, px.i)(xx) || xx === (0, Tx.j)("menuConfirm") && (0, mx.H)((0, Px.c)())
            }),
            Ex = (0, HK.i)((xx => {
              const Ex = xx.getRoot();
              Ex && this.layerPoints.delete(Ex), Ex === this.layerRoot && (this.layerRoot = null)
            })),
            Hx = cx.l.subscribe("appManagerUpdated|activeInputDevice", (xx => {
              "gamepad" !== xx && this.active && !this.hidden && this.hide()
            }));
          return () => {
            xx(), Ex(), cx.l.unsubscribe(Hx), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Px.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.ap()
        }
        activate(xx) {
          this.active = !0, this.hidden = !1;
          const Ex = PK();
          !Ex || Ex.root && Ex.root !== xx.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(xx), this.jumpTo(Ex.point))
        }
        jumpTo(xx) {
          this.state = {
            x: xx.x,
            y: xx.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.ap())
        }
        onFrame(xx) {
          const Ex = (0, HK.f)();
          if (!Ex) return;
          if (this.active || this.activate(Ex), this.followPage(Ex)) return;
          this.followLayer(Ex);
          const Hx = xx.wokeDevice ? (0, Px.c)() : null;
          if (Hx && this.jumpTo(Hx), !(0, Px.l)()) return void this.hide();
          const Kx = (0, Tx.j)("menuToggleCursor");
          if (xx.wasPressed(Kx)) return px.e.consumeButton(Kx), void hK(this.getHandoff(null));
          if (this.handBackToFocus(xx)) return;
          const rx = (0, Tx.j)("menuConfirm"),
            vx = (0, Tx.j)("menuSecondary");
          if (xx.wasPressed((0, Tx.j)("menuBack"))) return (0, mx.j)(Ex.root) || (0, mx.d)(Ex.root) || (0, HK.d)(), void this.ap();
          if (CH(null, xx, Ex)) return xx.wasReleased(rx) && this.press && (this.updateHit(!1), this.updateConfirm(xx, rx)), void this.ap();
          if (document.pointerLockElement) return void this.hide();
          const Bx = dK() ? {
              x: 0,
              y: 0
            } : (xx => {
              const Ex = (xx, Ex) => (xx ? 1 : 0) - (Ex ? 1 : 0);
              return {
                x: Ex(xx.isHeld("Right"), xx.isHeld("Left")),
                y: Ex(xx.isHeld("Down"), xx.isHeld("Up"))
              }
            })(xx),
            ox = (0, hx.g)().moveDeadzone,
            fx = ((xx, Ex) => {
              const Hx = (0, Zx.k)(xx, ux(Ex));
              return Math.hypot(Hx.x, Hx.y)
            })(xx.leftStick, ox) > 0 || 0 !== Bx.x || 0 !== Bx.y;
          if (this.hidden) {
            const Ex = xx.wasPressed(rx),
              Hx = xx.wasPressed(vx);
            if (!fx && !tx(xx.rightStick) && !Ex && !Hx && !xx.wokeDevice) return void this.ap();
            if (this.hidden = !1, this.updateHit(!1), Ex || Hx) return Ex && (this.press = {
              kind: "ignored"
            }, xx.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.ap()
          }
          this.movePendingPageStart(fx);
          const cx = this.getPoint();
          this.state = Rx(this.state, {
            stick: xx.leftStick,
            moveDeadzone: ox,
            dpad: Bx,
            dtMs: xx.dtMs,
            cursorSpeedPercent: (0, hx.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const jx = this.state.x !== cx.x || this.state.y !== cx.y,
            Yx = [rx, vx].some((Ex => xx.wasPressed(Ex) || xx.wasReleased(Ex)));
          (jx || Yx || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(jx), this.updateConfirm(xx, rx), this.updateSecondary(xx, vx), this.updateScroll(xx, Ex), this.ap()
        }
        followPage(xx) {
          const Ex = "home" === xx.layer.kind || "gamePage" === xx.layer.kind,
            Hx = this.page;
          if (this.page = Ex ? {
              key: (0, HK.p)(xx.layer),
              root: xx.root
            } : null, !this.page || !Hx || Hx.root !== xx.root || Hx.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(xx), "hybrid" === pK()) return fK = null, BK = null, cK.lock(), !0;
          const {
            key: Kx
          } = this.page;
          return this.pendingPageStart = {
            root: xx.root,
            key: Kx,
            returning: eK.notePageEnteredByCursor(Kx),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(xx) {
          const Ex = this.pendingPageStart;
          if (!Ex) return;
          if (xx || Ex.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Hx = Ex.returning ? eK.recallStop(Ex.root, Ex.key) : null;
          if (!Hx && Ex.returning && performance.now() - Ex.enteredAtMs < 1e3) return;
          const Kx = null !== Hx && void 0 !== Hx ? Hx : eK.pickInitial(Ex.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Ex.enteredAtMs
          });
          Kx && (this.pendingPageStart = null, this.jumpTo((0, mx.A)(Kx)))
        }
        setLayer(xx) {
          this.layerRoot = xx.root, this.layerOrder = xx.order
        }
        followLayer(xx) {
          var Ex;
          if (xx.root === this.layerRoot) return;
          null !== (Ex = this.layerRoot) && void 0 !== Ex && Ex.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Hx = this.layerPoints.get(xx.root),
            Kx = Hx && xx.order <= this.layerOrder ? Hx : eK.getLayerStartPoint(xx.root);
          this.setLayer(xx), this.jumpTo(Kx)
        }
        getHandoff(xx) {
          var Ex;
          return {
            point: this.getPoint(),
            element: null !== (Ex = this.interactive) && void 0 !== Ex ? Ex : this.findDraggedSliderNearby(),
            direction: xx
          }
        }
        findDraggedSliderNearby() {
          const xx = this.draggedSlider;
          if (null === xx || void 0 === xx || !xx.isConnected) return null;
          const Ex = xx.getBoundingClientRect(),
            {
              y: Hx
            } = this.getPoint();
          return Hx >= Ex.top - 40 && Hx <= Ex.bottom + 40 ? xx : null
        }
        handBackToFocus(xx) {
          if (!dK()) return !1;
          const Ex = Zx.x.find((Ex => xx.wasPressed(Ex)));
          return !!Ex && (Hx = this.getHandoff(Ex), fK = rK(Hx), BK = null, cK.lock(), px.e.handOffHeldInput(), !0);
          var Hx
        }
        getAssistContext() {
          const xx = this.interactive;
          if (null === xx || void 0 === xx || !xx.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Ex = xx.getBoundingClientRect();
          if (Ex.width > .4 * window.innerWidth || Ex.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Hx = (0, hx.g)().cursorMagnetism && !(0, yv.d)(xx) && !xx.closest("[data-pad-slider]"),
            Kx = this.magnet && this.magnet !== xx && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Ex;
          return {
            overInteractive: !0,
            magnetTarget: Hx ? {
              x: Kx.left + Kx.width / 2,
              y: Kx.top + Kx.height / 2
            } : null
          }
        }
        updateHit(xx) {
          this.lastHitTestMs = performance.now();
          const Ex = this.getPoint(),
            Hx = document.elementFromPoint(Ex.x, Ex.y),
            Kx = Hx && !(0, Sx.o)(Hx) && (xx => {
              var Ex;
              const Hx = (0, HK.f)();
              return !(Hx && !Hx.root.contains(xx) && !xx.closest(".tooltip-container")) || !(null !== (Ex = document.getElementById("root")) && void 0 !== Ex && Ex.contains(xx))
            })(Hx) ? Hx : null;
          if (Kx !== this.hit) return (0, mx.o)(this.hit, Kx, Ex), this.hit = Kx, void this.setInteractive(Kx ? (xx => {
            const Ex = xx.closest(Uv);
            if (Ex) {
              var Hx, Kx;
              const xx = null !== (Hx = null === (Kx = Ex.parentElement) || void 0 === Kx ? void 0 : Kx.closest("[data-pad-focusable]")) && void 0 !== Hx ? Hx : Ex;
              return (0, Cx.x)(xx) ? {
                element: null,
                magnet: null
              } : {
                element: xx,
                magnet: Ex
              }
            }
            const rx = Mv(xx);
            return {
              element: rx,
              magnet: rx
            }
          })(Kx) : {
            element: null,
            magnet: null
          });
          xx && Kx && (0, mx.o)(Kx, Kx, Ex)
        }
        setInteractive(xx) {
          let {
            element: Ex,
            magnet: Hx
          } = xx;
          this.interactive = Ex, this.magnet = Hx
        }
        clearHover() {
          this.hit && (0, mx.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const xx = this.hit;
          if (!xx || (0, mx.F)(xx)) return {
            kind: "ignored"
          };
          const Ex = (0, aK.e)(xx),
            Hx = xx.closest("[data-pad-slider]");
          return Ex && Hx ? {
            kind: "slider",
            slider: Hx,
            adjuster: Ex
          } : ((0, mx.q)(xx, this.getPoint()), {
            kind: "pointer",
            target: xx
          })
        }
        applySliderFraction(xx) {
          var Ex;
          const Hx = xx.slider.getBoundingClientRect(),
            Kx = Hx.height > Hx.width,
            rx = null === (Ex = xx.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Ex ? void 0 : Ex.getBoundingClientRect(),
            vx = rx ? Kx ? rx.height : rx.width : 0,
            Bx = (Kx ? Hx.height : Hx.width) - vx;
          if (Bx <= 0) return;
          const ox = Kx ? Hx.bottom - vx / 2 - this.state.y : this.state.x - Hx.left - vx / 2;
          xx.adjuster.setFraction(Math.max(0, Math.min(1, ox / Bx)))
        }
        updateConfirm(xx, Ex) {
          xx.wasPressed(Ex) && (this.press = xx.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Hx = this.press;
          if (!Hx) return;
          if (xx.isHeld(Ex)) return "slider" === Hx.kind && this.applySliderFraction(Hx), void this.updateRepeat();
          this.press = null;
          const Kx = this.repeated;
          if (this.endRepeat(), !xx.wasReleased(Ex)) return void this.endPressWithoutClick(Hx);
          const rx = this.getPoint(),
            vx = this.hit;
          if ("slider" === Hx.kind && Hx.adjuster.endDrag(), "pointer" === Hx.kind) {
            const xx = null !== vx && void 0 !== vx ? vx : Hx.target.isConnected ? Hx.target : null;
            xx && (0, mx.s)(xx, rx);
            const Ex = vx && Hx.target.isConnected && !Kx ? ((xx, Ex) => {
              for (let Hx = xx; Hx; Hx = Hx.parentElement)
                if (Hx.contains(Ex)) return Hx;
              return null
            })(Hx.target, vx) : null;
            Ex && (eK.noteCursorActivation(Ex), (0, Sx.e)(Ex, new MouseEvent("click", (0, mx.P)(rx, 0, 0))), (0, mx.f)(Ex), (0, mx.M)(Ex) && (0, mx.J)(Ex))
          }
        }
        beginRepeat() {
          var xx, Ex, Hx;
          const Kx = null !== (xx = null === (Ex = this.hit) || void 0 === Ex ? void 0 : Ex.closest("[data-pad-repeat]")) && void 0 !== xx ? xx : null;
          this.repeatStop = Kx, this.repeatKey = null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.getAttribute("data-pad-repeat")) && void 0 !== Hx ? Hx : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const xx = this.repeatStop;
          if (!xx) return;
          const Ex = this.hit;
          xx.isConnected && !(0, Cx.x)(xx) && xx.getAttribute("data-pad-repeat") === this.repeatKey && Ex && xx.contains(Ex) ? xx.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, eK.noteCursorActivation(xx), (0, Sx.e)(xx, new MouseEvent("click", (0, mx.P)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(xx) {
          "slider" === xx.kind && xx.adjuster.endDrag(), "pointer" === xx.kind && xx.target.isConnected && (0, mx.s)(xx.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(xx, Ex) {
          xx.wasPressed(Ex) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !xx.isHeld(Ex) && (this.secondaryArmed = !1, xx.wasReleased(Ex) && this.hit && (0, mx.l)(this.hit, this.getPoint(), 2))
        }
        updateScroll(xx, Ex) {
          const Hx = Ax(xx.rightStick, xx.dtMs);
          if (0 === Hx.x && 0 === Hx.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Hx.x,
            y: this.scrollRemainder.y + Hx.y
          };
          const Kx = Math.trunc(this.scrollRemainder.x),
            rx = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Kx,
            y: this.scrollRemainder.y - rx
          };
          const vx = this.hit;
          if (!vx) return;
          let Bx = !1;
          if (0 !== rx) {
            const xx = Jv(vx, "y", rx > 0 ? 1 : -1, Ex);
            xx && (xx.scrollBy({
              top: rx,
              behavior: "instant"
            }), Bx = !0)
          }
          if (0 !== Kx) {
            const xx = Jv(vx, "x", Kx > 0 ? 1 : -1, Ex);
            xx && (xx.scrollBy({
              left: Kx,
              behavior: "instant"
            }), Bx = !0)
          }
          Bx && (this.lastHitTestMs = -1 / 0)
        }
        ap() {
          Ox.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      mv = () => {
        const xx = (0, Ix.useMemo)((() => new Jx), []),
          Ex = (0, Px.x)();
        return (0, Ix.useEffect)((() => {
          if (!Ex) return;
          let Hx = 0,
            Kx = {
              of: null,
              atMs: 0,
              list: []
            };
          const rx = document.getElementsByClassName(GK),
            vx = xx => {
              for (const Ex of [...rx]) Ex !== xx && Ex.classList.remove(GK)
            },
            Bx = () => {
              var Ex;
              Hx = requestAnimationFrame(Bx);
              const rx = (() => {
                const xx = eK.getFocused();
                if (eK.isActive() && null !== xx && void 0 !== xx && xx.isConnected) return xx;
                const Ex = ev.getHighlighted();
                return null !== Ex && void 0 !== Ex && Ex.isConnected ? Ex : null
              })();
              vx(rx), rx && !rx.classList.contains(GK) && rx.classList.add(GK);
              const ox = null !== (Ex = null === rx || void 0 === rx ? void 0 : rx.closest("[data-pad-reticle-box]")) && void 0 !== Ex ? Ex : rx;
              xx.show(ox ? ((xx, Ex) => {
                let Hx = xx.left,
                  Kx = xx.top,
                  rx = xx.right,
                  vx = xx.bottom;
                for (const Bx of Ex) {
                  if (!Bx) continue;
                  const xx = gx(Bx);
                  Hx = Math.max(Hx, xx.left), Kx = Math.max(Kx, xx.top), rx = Math.min(rx, xx.right), vx = Math.min(vx, xx.bottom)
                }
                return rx <= Hx || vx <= Kx ? null : {
                  left: Hx,
                  top: Kx,
                  width: rx - Hx,
                  height: vx - Kx
                }
              })(ox.getBoundingClientRect(), (xx => {
                const Ex = performance.now();
                return (Kx.of !== xx || Ex - Kx.atMs > 500) && (Kx = {
                  of: xx,
                  atMs: Ex,
                  list: [nx(xx, "y"), nx(xx, "x")]
                }), Kx.list
              })(ox)) : null)
            };
          return Hx = requestAnimationFrame(Bx), () => {
            cancelAnimationFrame(Hx), vx(null), xx.hide()
          }
        }), [Ex, xx]), (0, Ux.jsx)(ex, {
          placer: xx,
          className: "PadFocusRing"
        })
      },
      Lv = (xx, Ex) => {
        xx.style.transform = `translate3d(${Ex.x}px, ${Ex.y}px, 0)`, xx.classList.toggle("Visible", Ex.visible), xx.classList.toggle("Pressed", Ex.pressed)
      },
      Ov = () => {
        const xx = (0, Ix.useRef)(null);
        return (0, Ix.useEffect)((() => {
          const Ex = Ox.subscribe((Ex => {
            xx.current && Lv(xx.current, Ex)
          }));
          return xx.current && Lv(xx.current, Ox.get()), Ex
        }), []), (0, Ux.jsx)("div", {
          ref: xx,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Ux.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Wv = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      iv = "PadOverThirdParty",
      zv = new Set(Wv.map((xx => xx.id))),
      Nv = () => {
        const xx = Wv.map((xx => {
            let {
              id: Ex,
              find: Hx,
              startSelectors: Kx
            } = xx;
            return (0, HK.m)({
              id: Ex,
              kind: "popup",
              getRoot: () => {
                const xx = Hx(),
                  Ex = xx ? ((xx, Ex) => {
                    var Hx;
                    for (const Kx of Ex) {
                      const Ex = xx.querySelector(Kx);
                      if (Ex) return Ex
                    }
                    return null !== (Hx = [...xx.querySelectorAll("button")].find((xx => !xx.matches(".fc-cta-consent")))) && void 0 !== Hx ? Hx : null
                  })(xx, Kx) : null;
                if (xx && Ex && !Ex.hasAttribute("data-pad-default-focus")) {
                  for (const Ex of xx.querySelectorAll("[data-pad-default-focus]")) Ex.removeAttribute("data-pad-default-focus");
                  for (const Ex of xx.querySelectorAll("[data-pad-hint-bar-avoid]")) Ex.removeAttribute("data-pad-hint-bar-avoid");
                  Ex.setAttribute("data-pad-default-focus", ""), ((xx, Ex) => {
                    let Hx = xx;
                    for (let Kx = xx.parentElement; Kx && Ex.contains(Kx) && !(Kx.getBoundingClientRect().height >= window.innerHeight / 2); Kx = Kx.parentElement) Hx = Kx;
                    return Hx
                  })(Ex, xx).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return xx
              },
              close: null,
              memoryKey: null
            })
          })),
          Ex = document.documentElement,
          Hx = Bx.g.onFrame((() => {
            const xx = (0, Px.l)() ? (0, HK.f)() : null,
              Hx = !!xx && (Kx = xx.layer, zv.has(Kx.id));
            var Kx;
            Ex.classList.contains(iv) !== Hx && Ex.classList.toggle(iv, Hx)
          }));
        return () => {
          for (const Ex of xx) Ex();
          Hx(), Ex.classList.remove(iv)
        }
      },
      Cv = "PadLargePointer",
      sv = () => {
        (0, Ix.useEffect)((() => {
          const xx = (0, Sx.k)(document.body),
            Ex = eK.install(),
            Hx = ev.install(),
            Kx = Nv();
          return () => {
            xx(), Ex(), Hx(), Kx()
          }
        }), []);
        const {
          largePointer: xx
        } = (0, hx.m)(), Ex = (0, Qv.z)() && xx;
        return (0, Ix.useEffect)((() => {
          if (Ex) return document.documentElement.classList.add(Cv), () => {
            document.documentElement.classList.remove(Cv)
          }
        }), [Ex]), (0, ox.createPortal)((0, Ux.jsxs)(Ux.Fragment, {
          children: [(0, Ux.jsx)(lv, {}), (0, Ux.jsx)(mv, {}), (0, Ux.jsx)(Ov, {})]
        }), document.body)
      };
    var xB = Hx(11469),
      EB = Hx(11499),
      HB = Hx(11483);
    Hx(11545);
    const KB = (xx, Ex) => {
        const [Hx, Kx] = (0, Ix.useState)(!1), [rx, vx] = (0, Ix.useState)(null), Bx = (0, Ix.useRef)(null), ox = (0, Ix.useCallback)((xx => {
          Bx.current = xx, vx(xx)
        }), []), fx = (0, Ix.useCallback)((() => {
          Kx(!1), ox(null)
        }), [ox]), Tx = (0, Ix.useCallback)((() => {
          Kx(!0)
        }), []), px = (0, Ix.useCallback)(((xx, Ex) => {
          ox((0, HB.G)(xx, Ex, Bx.current))
        }), [ox]);
        (0, Ix.useLayoutEffect)((() => (Ex(Hx), (0, nv.t)(xx, Hx), cx.l.ap(nv.k), () => {
          Ex(!1), (0, nv.t)(xx, !1), cx.l.ap(nv.k)
        })), [Hx, xx, Ex]), (0, or.g)("appManagerUpdated|activeInputDevice", (xx => {
          "gamepad" !== xx && fx()
        })), (0, or.g)("appManagerUpdated|gameState", (xx => {
          "inGame" !== xx && fx()
        }));
        const hx = () => {
          (0, fH.r)() && fx()
        };
        return (0, or.g)("appManagerUpdated|openEverythingMenuName", hx), (0, or.g)("appManagerUpdated|openInGameMenuName", hx), {
          open: Hx,
          picked: rx,
          pickedRef: Bx,
          show: Tx,
          aim: px,
          close: fx
        }
      },
      rB = xx => {
        let {
          className: Ex,
          slotCount: Hx,
          picked: Kx,
          slotLabel: rx,
          renderSlot: vx,
          centre: Bx
        } = xx;
        const ox = Array.from({
          length: Hx
        }, ((xx, Ex) => Ex));
        return (0, Ux.jsx)("div", {
          className: yx()("EmoteWheelOverlay PadRadialWheel", Ex),
          children: (0, Ux.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * HB.u + "rem",
              height: 2 * HB.u + "rem"
            },
            children: [(0, Ux.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${HB.m} ${HB.m}`,
              children: [ox.map((xx => (0, Ux.jsx)("path", {
                d: (0, HB.x)(xx, Hx, HB.f, HB.h, HB.i),
                className: yx()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: xx === Kx
                }),
                "aria-label": rx(xx)
              }, xx))), (0, Ux.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: HB.f,
                cy: HB.f,
                r: HB.i
              }), (0, Ux.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: HB.f,
                cy: HB.f,
                r: HB.h
              }), null !== Kx && (0, Ux.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, HB.x)(Kx, Hx, HB.f, HB.h, HB.i)
              })]
            }), ox.map((xx => {
              const Ex = (0, HB.C)(xx, Hx);
              return (0, Ux.jsx)("div", {
                className: yx()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: xx === Kx
                }),
                style: {
                  left: `calc(50% + ${HB.c*Math.cos(Ex)}rem)`,
                  top: `calc(50% + ${HB.c*Math.sin(Ex)}rem)`
                },
                "aria-hidden": !0,
                children: vx(xx)
              }, xx)
            })), (0, Ux.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Bx
            })]
          })
        })
      },
      vB = Ev.d.length,
      BB = () => {
        const {
          t: xx
        } = (0, rx.J)(), Ex = KB("chat", DH.n), Hx = (0, jv.u)();
        return (0, or.g)(DH.k, (() => {
          Ex.open || (0, xB.d)() || (0, EB.m)() || "inGame" !== fx.d.get("gameState") || (0, fH.r)() || !(0, nH.d)() || Ex.show()
        })), (0, or.g)(DH.d, (xx => {
          Ex.open && Ex.aim(xx, vB)
        })), (0, or.g)(DH.i, (() => {
          var xx;
          if (!Ex.open) return;
          const Kx = Ex.pickedRef.current;
          null !== Kx ? Ev.g.claim(performance.now()) && (Ex.close(), null === (xx = (0, nH.d)()) || void 0 === xx || xx.sendLine(Hx[Kx])) : Ex.close()
        })), (0, or.g)(DH.g, Ex.close), Ex.open ? (0, Ux.jsx)(rB, {
          className: "QuickChatWheel",
          slotCount: vB,
          picked: Ex.picked,
          slotLabel: xx => Hx[xx],
          renderSlot: xx => Hx[xx],
          centre: null !== Ex.picked ? Hx[Ex.picked] : xx("controller:quickChatPick")
        }) : null
      },
      oB = () => {
        const {
          t: xx
        } = (0, rx.J)(), Ex = KB("actionButton", EB.o), [Hx, Kx] = (0, Ix.useState)([]);
        if ((0, or.g)(EB.h, (xx => {
            Ex.open || (0, xB.d)() || (0, DH.b)() || "inGame" !== fx.d.get("gameState") || (0, fH.r)() || (Kx(xx), Ex.show())
          })), (0, or.g)(EB.b, (xx => {
            Ex.open && Ex.aim(xx, Hx.length)
          })), (0, or.g)(EB.f, (() => {
            if (!Ex.open) return;
            const xx = Ex.pickedRef.current;
            Ex.close(), null !== xx && cx.l.ap(EB.j, Hx[xx])
          })), (0, or.g)(EB.d, Ex.close), !Ex.open) return null;
        const vx = null !== Ex.picked ? Hx[Ex.picked] : null;
        return (0, Ux.jsx)(rB, {
          className: "ActionWheel",
          slotCount: Hx.length,
          picked: Ex.picked,
          slotLabel: Ex => {
            const Kx = Hx[Ex];
            return "reload" === Kx.kind ? xx("controller:gameplayReload") : "customButton" === Kx.kind ? Kx.description || Kx.icon : "touchButton" === Kx.kind && "string" === typeof Kx.label ? Kx.label : ""
          },
          renderSlot: xx => (0, Ux.jsx)(jr, {
            action: Hx[xx]
          }),
          centre: vx ? (0, Ux.jsx)(jr, {
            action: vx
          }) : xx("controller:actionWheelPick")
        })
      };
    var fB = Hx(113);
    const cB = () => ((0, Ix.useEffect)((() => {
        var xx, Ex;
        const Hx = (0, Sx.k)(document.getElementById("root")),
          Kx = (0, Px.f)(),
          rx = (() => {
            const xx = [cx.l.subscribe(OK.e, (() => {
                NK("blockBreak")
              })), cx.l.subscribe("damagedByOtherPlayer", (0, LK.f)((() => {
                NK("damage")
              }))), cx.l.subscribe("yourAttackHit", (0, LK.f)((xx => {
                let {
                  hitSelf: Ex
                } = xx;
                Ex || NK("hit")
              })))],
              Ex = Bx.g.onActivePadChanged((xx => {
                xx && NK("connect")
              }));
            return () => {
              for (const Ex of xx) cx.l.unsubscribe(Ex);
              Ex()
            }
          })(),
          vx = (() => {
            const xx = new Kr({
              getVisitId: Hr.getVisitSessionId,
              peekVisitId: Hr.peekVisitSessionId,
              readReportedVisitId: () => {
                const xx = Er.m.getItem(rr);
                return "string" === typeof xx ? xx : null
              },
              writeReportedVisitId: xx => {
                Er.m.setItem(rr, xx)
              },
              isPadActive: Px.l,
              getPadFamily: () => {
                var xx, Ex;
                return null !== (xx = null === (Ex = Bx.g.getActivePad()) || void 0 === Ex ? void 0 : Ex.family) && void 0 !== xx ? xx : null
              },
              canReport: sK.isBloxdGa4Ready,
              getInputType: xr.e,
              Dp: sK.logControllerUsedToGtag
            });
            let Ex = 0,
              Hx = null;
            const Kx = rx => {
                null === Hx && ("notReady" !== xx.check(rx) || null !== Hx || Ex >= 20 || (Ex++, Hx = setTimeout((() => {
                  Hx = null, Kx(!1)
                }), 3e3)))
              },
              rx = cx.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Kx(!0)
              })),
              vx = (0, Hr.onVisitStarted)((() => {
                Ex = 0, Kx(!0)
              }));
            return () => {
              cx.l.unsubscribe(rx), vx(), null !== Hx && clearTimeout(Hx)
            }
          })(),
          ox = Bx.g.onFrame(((xx, Ex, Hx) => {
            const Kx = (0, Px.n)(xx, Hx);
            px.e.dispatch(xx, Ex, Kx)
          }));
        let Tx = null !== (xx = null === (Ex = Bx.g.getActivePad()) || void 0 === Ex ? void 0 : Ex.family) && void 0 !== xx ? xx : null;
        const Zx = Bx.g.onActivePadChanged((xx => {
            var Ex, Hx;
            (px.e.reset(), (0, Px.r)(), cx.l.ap(Bx.e, xx), (null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.family) && void 0 !== Ex ? Ex : null) !== Tx) && (Tx = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.family) && void 0 !== Hx ? Hx : null, cx.l.ap(hx.c, (0, hx.g)()));
            !xx && (0, Px.l)() && (0, Px.v)(fx.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          jx = () => {
            "visible" !== document.visibilityState && px.e.clear()
          },
          Yx = () => {
            px.e.clear()
          };
        document.addEventListener("visibilitychange", jx), window.addEventListener("blur", Yx), Bx.g.start(), (0, CK.m)();
        const dx = null;
        return () => {
          Hx(), Kx(), rx(), vx(), ox(), Zx(), document.removeEventListener("visibilitychange", jx), window.removeEventListener("blur", Yx), Bx.g.stop(), null === dx || void 0 === dx || dx()
        }
      }), []), (0, Ux.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Ux.jsx)(Rr, {}), (0, Ux.jsx)(Xr, {}), (0, Ux.jsx)(qr, {}), (0, Ux.jsx)(Av, {}), (0, Ux.jsx)(sv, {}), (0, Ux.jsx)(BB, {}), (0, Ux.jsx)(oB, {})]
      })),
      TB = () => fB.featureFlags.useControllerSupport ? (0, Ux.jsx)(cB, {}) : null;
    var pB = Hx(10861),
      hB = Hx(11554);
    const PB = new Set(CK.i),
      ZB = xx => `${hB.i}${(0,hx.i)()}/${xx}`,
      jB = xx => {
        if (!(0, hB.g)(xx)) return null;
        const [Ex, Hx] = xx.slice(hB.i.length).split("/");
        return (0, pB.e)(Ex) && PB.has(Hx) ? (0, CK.h)(Ex, Hx) : null
      };
    var YB = Hx(11560);
    const SB = () => {
        const {
          t: xx
        } = (0, rx.J)(), Ex = (0, Px.x)(), {
          gameState: Hx,
          isUiHidden: Kx
        } = (0, fx.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: vx,
          sneakMode: Bx
        } = (0, hx.m)(), [ox, cx] = (0, Ix.useState)(YB.c);
        return (0, or.g)(ar.l, cx), Ex && !Kx && "inGame" === Hx && ox ? (0, Ux.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!vx && (0, Ux.jsx)(Pr, {
            glyph: (0, Tx.j)("toggle" === Bx ? "sneak" : "sneakToggle")
          }), (0, Ux.jsx)("span", {
            children: xx("controller:gameplaySneaking")
          })]
        }) : null
      },
      dB = 12,
      GB = xx => {
        let {
          trigger: Ex,
          className: Hx,
          children: Kx
        } = xx;
        const rx = (0, Ix.useRef)(null);
        return (0, Ix.useEffect)((() => {
          let xx = 0;
          const Hx = nx(Ex, "y"),
            Kx = () => {
              xx = requestAnimationFrame(Kx);
              const vx = rx.current;
              if (!vx || null === Ex || void 0 === Ex || !Ex.isConnected) return;
              const {
                left: Bx,
                top: ox
              } = function(xx, Ex, Hx) {
                let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const vx = xx.left + xx.width / 2,
                  Bx = Math.max(dB, Hx.width - dB - Ex.width),
                  ox = Math.min(Math.max(vx - Ex.width / 2, dB), Bx),
                  fx = Hx.height - Kx;
                let cx = 0,
                  Tx = fx;
                if (rx) {
                  const xx = Math.max(0, rx.top),
                    Kx = Math.min(fx, rx.bottom);
                  Kx - xx >= Math.max(Hx.height / 2, Ex.height + 24) && (cx = xx, Tx = Kx)
                }
                const px = xx.top + xx.height / 2 < (cx + Tx) / 2 ? Tx - dB - Ex.height : cx + dB;
                return {
                  left: ox,
                  top: Math.max(dB, px)
                }
              }(Ex.getBoundingClientRect(), {
                width: vx.offsetWidth,
                height: vx.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Xv)) || 0, null !== Hx && void 0 !== Hx && Hx.isConnected ? Hx.getBoundingClientRect() : null);
              vx.style.transform = `translate3d(${Math.round(Bx)}px, ${Math.round(ox)}px, 0)`, vx.style.visibility = "visible"
            };
          return Kx(), () => {
            cancelAnimationFrame(xx)
          }
        }), [Ex]), (0, Ux.jsx)("div", {
          ref: rx,
          className: Hx,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Kx
        })
      };
    var uB = Hx(1700),
      aB = Hx(11565),
      RB = Hx(1772),
      tB = Hx(4072),
      AB = Hx(11570),
      bB = Hx(11573);
    const QB = {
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
      nB = () => {
        const {
          t: xx
        } = (0, rx.J)(), Ex = (0, Px.x)(), Hx = (0, aB.d)(), Kx = (0, wr.l)("_tasks"), vx = (0, wr.l)("_availableLeaderboards");
        if (!Ex) return null;
        const Bx = (xx => {
          let {
            hasShop: Ex,
            hasTasksOrLeaderboards: Hx,
            canInvite: Kx
          } = xx;
          const rx = [];
          return Ex && rx.push("shop"), Hx && rx.push("tasks"), Kx && rx.push("invite"), rx.push("leave"), rx
        })({
          hasShop: Hx,
          hasTasksOrLeaderboards: !(!Kx && !vx),
          canInvite: (0, tB.b)()
        });
        return (0, Ux.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Bx.map((Ex => {
            const {
              icon: Hx,
              labelKey: Kx
            } = QB[Ex], rx = "leave" === Ex ? RB.W : RB.f;
            return (0, Ux.jsx)(rx, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (xx => {
                  switch (xx) {
                    case "shop":
                      return cx.l.ap(bB.m), void fx.d.set({
                        openEverythingMenuName: oH.l.SHOP
                      });
                    case "tasks":
                      return void cx.l.ap("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, tB.e)();
                    case "leave":
                      (0, AB.c)()
                  }
                })(Ex)
              },
              children: (0, Ux.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Ux.jsx)(uB.c, {
                  name: Hx
                }), (0, Ux.jsx)("span", {
                  children: xx(Kx)
                })]
              })
            }, Ex)
          }))
        })
      };
    var wB = Hx(2407);
    const DB = Zx.u,
      FB = ["forward", "backward", "left", "right", "sprint"],
      XB = xx => xx.ctrlKey || xx.altKey || "Alt" === xx.key || "ArrowUp" === xx.key || "ArrowDown" === xx.key || "Tab" === xx.code || "/" === xx.key || "Slash" === xx.code;
    class qB {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Zx.R).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(xx) {
        this.armed = xx
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Ex ? !xx.repeat && this.swallowedKeys.delete(xx.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(xx.code),
          continues: !1
        } : "Escape" === xx.key || xx.repeat && !this.swallowedKeys.has(xx.code) ? {
          swallow: !1,
          continues: !1
        } : Hx ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(xx.code), {
          swallow: !0,
          continues: (0, Px.h)(xx)
        })
      }
      onKeyUp(xx) {
        return this.swallowedKeys.delete(xx.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const rx = (0, Zx.o)(xx.values, this.previousHeld),
          vx = null === Hx ? -1 : (0, Zx.l)(Hx),
          Bx = vx >= 0 && rx[vx] && !this.previousHeld[vx],
          ox = rx.some(((xx, Ex) => xx && !this.previousHeld[Ex] && Ex !== vx)),
          fx = Math.hypot(xx.leftStick.x, xx.leftStick.y) >= DB,
          cx = Math.hypot(xx.rightStick.x, xx.rightStick.y) >= DB,
          Tx = fx && !this.leftStickWasPressed || cx && !this.rightStickWasPressed;
        this.previousHeld = rx, this.leftStickWasPressed = fx, this.rightStickWasPressed = cx;
        let px = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, px = !0);
        const hx = !Ex && Bx && !Kx,
          Px = !hx && this.armed && !Ex && (ox || Tx);
        return (hx || Px) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Px, px = !0), {
          continues: Px,
          back: hx,
          consumeHeld: px
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const gB = new Set([...wB.k, ...wB.E]),
      VB = xx => ((xx, Ex, Hx) => {
        const Kx = Object.keys(Ex).filter((Kx => !Hx.has(Kx) && Ex[Kx].includes(xx)));
        return Kx.length > 0 && Kx.every((xx => FB.includes(xx)))
      })(xx, wB.v, gB),
      IB = (xx, Ex, Hx) => {
        const Kx = new qB,
          rx = xx => {
            if (!xx.isTrusted) return;
            const {
              swallow: Hx,
              continues: rx
            } = Kx.onKeyDown(xx, !(0, Px.B)(xx) || (0, mK.l)() || (0, fH.r)(), VB(xx.code));
            Hx && (xx.stopImmediatePropagation(), XB(xx) && xx.preventDefault()), rx && ((0, Px.v)("keyboardMouse"), Ex())
          },
          vx = xx => {
            xx.isTrusted && Kx.onKeyUp(xx) && (xx.stopImmediatePropagation(), XB(xx) && xx.preventDefault())
          },
          ox = () => {
            Kx.forgetKeys()
          };
        window.addEventListener("keydown", rx, !0), window.addEventListener("keyup", vx, !0), window.addEventListener("blur", ox);
        const fx = Bx.g.onFrame((xx => {
            const rx = px.e.getActiveConsumerName(),
              vx = Hx(),
              Bx = vx ? (0, Tx.j)("menuBack") : null,
              ox = null !== rx && "gameplay" !== rx,
              {
                continues: fx,
                back: cx,
                consumeHeld: Zx
              } = Kx.onPadFrame(xx, ox, Bx, (0, Px.m)(xx));
            if (Zx) {
              const xx = (0, hx.g)().swapSticks ? "right" : "left";
              px.e.consumeAllHeld(Kx.consumeLeavesMoveStick() ? xx : null)
            }
            cx ? null === vx || void 0 === vx || vx() : fx && Ex()
          })),
          cx = (0, mK.n)(`pressToContinue:${xx}`, (() => Kx.blocksGameplay()));
        return {
          setArmed: xx => {
            Kx.setArmed(xx)
          },
          dispose: () => {
            window.removeEventListener("keydown", rx, !0), window.removeEventListener("keyup", vx, !0), window.removeEventListener("blur", ox), fx(), cx()
          }
        }
      };
    var lB = Hx(9104),
      yB = Hx(5892),
      UB = Hx(5038),
      kB = Hx(10865);
    const MB = xx => {
        let {
          text: Ex
        } = xx;
        return (0, Ux.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Ex
        })
      },
      JB = xx => {
        let {
          label: Ex,
          hint: Hx,
          options: Kx,
          value: vx,
          onChange: Bx
        } = xx;
        const {
          t: ox
        } = (0, rx.J)();
        return (0, Ux.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ux.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Ux.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Ux.jsx)("div", {
                className: "SliderText",
                children: Ex
              }), Hx && (0, Ux.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Hx
              })]
            }), (0, Ux.jsx)(UB.d, {
              options: Kx.map((xx => ({
                label: "label" in xx ? xx.label : ox(xx.labelKey),
                value: xx.value
              }))),
              value: vx,
              onChange: xx => {
                Bx(xx.value)
              }
            })]
          })
        })
      },
      eB = xx => {
        let {
          settingKey: Ex,
          label: Hx,
          range: Kx,
          format: rx
        } = xx;
        const vx = (0, hx.m)();
        return (0, Ux.jsx)(lB.i, {
          name: Hx,
          min: Kx.min,
          max: Kx.max,
          step: Kx.step,
          padStep: Kx.step,
          initValue: vx[Ex],
          format: rx,
          onChange: xx => {
            (0, hx.l)({
              [Ex]: (0, kB.z)(xx, Kx)
            })
          }
        })
      };
    var mB = Hx(11579),
      LB = Hx(11581);
    const OB = xx => xx instanceof DOMException && ("SecurityError" === xx.name || "NotAllowedError" === xx.name),
      WB = xx => {
        const [Ex] = [...xx.controllers].sort(((xx, Ex) => LB.l[xx] - LB.l[Ex]));
        return LB.k[Ex]
      },
      iB = xx => {
        (0, mB.c)().allowPhoneMotion().catch((Ex => {
          xx && OB(Ex) ? xx() : console.warn("Could not enable the motion sensor", Ex)
        }))
      },
      zB = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      NB = xx => {
        let {
          status: Ex
        } = xx;
        const {
          t: Hx
        } = (0, rx.J)(), [Kx, vx] = (0, Ix.useState)(null), Bx = `${Ex.controllers.join(",")}|${Ex.phoneMotion}`;
        (0, Ix.useEffect)((() => {
          vx(null)
        }), [Bx]);
        const ox = () => {
          (0, mB.c)().connectController().then((xx => {
            vx(xx > 0 ? "openFailed" : null)
          })).catch((xx => {
            OB(xx) ? vx("needsClick") : console.warn("Could not connect motion controller", xx)
          }))
        };
        if (Ex.hidSupported) {
          let xx = Hx("controller:settingsGyroConnectHint");
          return "needsClick" === Kx ? xx = Hx("controller:settingsGyroConnectNeedsClick") : "openFailed" === Kx ? xx = Hx("controller:settingsGyroOpenFailed") : Ex.controllers.length > 0 && (xx = Hx("controller:settingsGyroConnected", {
            name: WB(Ex)
          })), (0, Ux.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Ux.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Ux.jsx)("div", {
                className: "ControllerSettingsHint",
                children: xx
              }), (0, Ux.jsx)(RB.f, {
                onClick: ox,
                children: Hx("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Ex.phoneMotion) return (0, Ux.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ux.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Kx && (0, Ux.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Hx("controller:settingsGyroAllowNeedsTap")
            }), (0, Ux.jsx)(RB.f, {
              onClick: () => {
                iB((() => {
                  vx("needsTap")
                }))
              },
              children: Hx("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const fx = zB[Ex.phoneMotion];
        return fx ? (0, Ux.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Hx(fx)
        }) : null
      },
      CB = () => {
        const {
          t: xx
        } = (0, rx.J)(), Ex = (0, hx.m)(), Hx = (0, mB.e)(), Kx = (0, Px.z)(), vx = !Hx.hidSupported && Hx.phoneSupported && !Hx.padConnected, Bx = (Hx.hidSupported || Hx.phoneSupported) && !vx, ox = (0, Tx.j)("pause");
        return (0, Ux.jsxs)(Ux.Fragment, {
          children: [(0, Ux.jsx)(MB, {
            text: xx("controller:settingsGyro")
          }), vx && (0, Ux.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsGyroPhoneNeedsController")
          }), !Bx && !vx && (0, Ux.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx(Hx.hidBlocked || Hx.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Bx && (0, Ux.jsx)(lB.d, {
            label: xx(Hx.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Ex.gyroAiming,
            onClick: xx => {
              var Ex, Hx;
              (0, hx.l)({
                gyroAiming: xx
              });
              const Kx = null === (Ex = null === (Hx = navigator.userActivation) || void 0 === Hx ? void 0 : Hx.isActive) || void 0 === Ex || Ex;
              if (!xx || !Kx) return;
              const rx = (0, mB.c)(),
                vx = rx.getStatus();
              vx.hidSupported ? rx.connectControllerIfNoneGranted().catch((xx => {
                console.warn("Motion controller picker unavailable", xx)
              })) : "needsPermission" === vx.phoneMotion && iB()
            },
            circleInfoText: xx(Hx.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Bx && Hx.hidSupported && (0, Ux.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsGyroSteamHint")
          }), Bx && Ex.gyroAiming && (0, Ux.jsxs)(Ux.Fragment, {
            children: [(0, Ux.jsx)(NB, {
              status: Hx
            }), (0, Ux.jsx)(eB, {
              settingKey: "gyroSensitivity",
              label: xx("controller:settingsGyroSensitivity"),
              range: kB.W,
              format: kB.O
            }), (0, Ux.jsx)(JB, {
              label: xx("controller:settingsGyroActivation"),
              hint: "aiming" === Ex.gyroActivation && (0, Ux.jsx)(yB.b, {
                text: xx("controller:settingsGyroAimingHint", {
                  button: yB.c
                }),
                glyph: (0, Tx.j)("use")
              }),
              options: kB.T,
              value: Ex.gyroActivation,
              onChange: xx => {
                (0, hx.l)({
                  gyroActivation: xx
                })
              }
            }), "button" === Ex.gyroActivation && (0, Ux.jsx)(JB, {
              label: xx("controller:settingsGyroButton"),
              hint: xx("controller:settingsGyroButtonHint"),
              options: kB.u.filter((xx => xx !== ox || xx === Ex.gyroButton)).map((xx => ({
                label: hr(Kx, xx),
                value: xx
              }))),
              value: Ex.gyroButton,
              onChange: xx => {
                (0, hx.l)({
                  gyroButton: xx
                })
              }
            })]
          })]
        })
      };
    var sB = Hx(2011);
    const xo = () => {
      const {
        t: xx
      } = (0, rx.J)(), Ex = (0, hx.m)(), Hx = (0, Px.z)();
      return (0, Ux.jsxs)(Ux.Fragment, {
        children: [(0, Ux.jsx)(MB, {
          text: xx("controller:settingsAccessibility")
        }), (0, Ux.jsx)(lB.d, {
          label: xx("controller:settingsSwapConfirmBack"),
          checked: (0, Tx.C)(Ex.swapConfirmBack, Hx),
          onClick: xx => {
            (0, hx.l)({
              swapConfirmBack: xx === (0, Tx.C)(null, Hx) ? null : xx
            }), sB.l.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: xx("controller:settingsSwapConfirmBackInfo")
        }), (0, Ux.jsx)(JB, {
          label: xx("controller:settingsButtonRepeat"),
          hint: xx("controller:settingsButtonRepeatHint"),
          options: kB.t,
          value: Ex.buttonRepeat,
          onChange: xx => {
            (0, hx.l)({
              buttonRepeat: xx
            })
          }
        }), (0, Ux.jsx)(JB, {
          label: xx("controller:settingsTapHoldTime"),
          hint: xx("controller:settingsTapHoldTimeHint"),
          options: kB.Ab,
          value: Ex.tapHoldTime,
          onChange: xx => {
            (0, hx.l)({
              tapHoldTime: xx
            })
          }
        }), (0, Ux.jsx)(JB, {
          label: xx("controller:settingsEmoteButton"),
          hint: xx("wheel" === Ex.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: kB.I,
          value: Ex.emoteButton,
          onChange: xx => {
            (0, hx.l)({
              emoteButton: xx
            })
          }
        }), (0, Ux.jsx)(JB, {
          label: xx("controller:settingsAttackMode"),
          hint: xx("toggle" === Ex.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: kB.p,
          value: Ex.attackMode,
          onChange: xx => {
            (0, hx.l)({
              attackMode: xx
            })
          }
        }), (0, Ux.jsx)(lB.d, {
          label: xx("controller:settingsLargePointer"),
          checked: Ex.largePointer,
          onClick: xx => {
            (0, hx.l)({
              largePointer: xx
            })
          },
          circleInfoText: xx("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Eo = Hx(11583);
    const Ho = new class {
        constructor(xx) {
          this.router = xx, this.current = null
        }
        claim(xx, Ex) {
          const Hx = this.current;
          Hx && (this.current = null, Hx.release(), Hx.onTakenOver());
          const Kx = this.router.register({
              ...xx,
              name: "capture"
            }),
            rx = {
              release: Kx,
              onTakenOver: Ex
            };
          return this.current = rx, () => {
            this.current === rx && (this.current = null), Kx()
          }
        }
      }(px.e),
      Ko = xx => {
        (0, Ix.useEffect)((() => {
          if (!xx) return;
          const Ex = xx();
          let Hx = !1;
          const Kx = () => {
              Hx || (Hx = !0, Ex.onEnd())
            },
            rx = Ho.claim({
              isActive: () => !Hx,
              onFrame: xx => {
                Ex.onFrame(xx, Kx)
              }
            }, Kx),
            vx = void 0 === Ex.timeoutMs ? void 0 : window.setTimeout(Kx, Ex.timeoutMs),
            Bx = xx => {
              "Escape" === xx.key && (xx.preventDefault(), xx.stopPropagation(), Kx())
            };
          return window.addEventListener("keydown", Bx, !0), () => {
            Hx = !0, rx(), window.clearTimeout(vx), window.removeEventListener("keydown", Bx, !0)
          }
        }), [xx])
      },
      ro = xx => {
        let {
          row: Ex,
          capturing: Hx,
          onCapture: Kx,
          holdFillRef: vx,
          onRebind: Bx,
          swapped: ox
        } = xx;
        const {
          t: fx
        } = (0, rx.J)();
        if ("fixed" === Ex.kind) return (0, Ux.jsx)(Sv.b, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Ux.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ux.jsx)("div", {
              className: "ControlName",
              children: fx(Ex.labelKey)
            }), (0, Ux.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Ux.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Ux.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Ux.jsx)(Pr, {
                    glyph: "move" === Ex.stick ? (0, Tx.n)() : (0, Tx.m)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: cx
        } = Ex, px = (0, Tx.j)(cx), hx = (0, Tx.k)(cx), Px = px !== hx && (0, Tx.b)(cx, hx);
        return (0, Ux.jsxs)(Sv.b, {
          level: 2,
          surface: "panel",
          className: yx()("ControlRow PadControlRow", {
            Capturing: Hx
          }),
          children: [(0, Ux.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ux.jsx)("div", {
              className: "ControlName",
              children: fx(kB.j[cx])
            }), (0, Ux.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Hx && (0, Ux.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Ux.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Kx(cx)
                  },
                  children: (0, Ux.jsx)(Pr, {
                    glyph: px
                  })
                }), Px && (0, Ux.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: fx("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Bx(cx, hx)
                  },
                  children: (0, Ux.jsx)(uB.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), Hx && (0, Ux.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Ux.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Ux.jsx)("span", {
                    children: fx("controller:settingsCapturePrompt")
                  }), (0, Ux.jsx)("div", {
                    ref: vx,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Ux.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Kx(null)
                  },
                  children: "\xd7"
                })]
              }), Hx && (0, Ux.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Ux.jsx)(yB.b, {
                  text: fx((0, Tx.b)(cx, (0, Tx.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: yB.c
                  }),
                  glyph: (0, Tx.j)("menuBack")
                })
              })]
            })]
          }), ox.map((xx => (0, Ux.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Ux.jsx)(yB.b, {
              text: fx("controller:settingsSwapNotice", {
                action: fx(kB.j[xx]),
                button: yB.c
              }),
              glyph: (0, Tx.j)(xx)
            })
          }, xx))), Hx && (0, Ux.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${kB.w}ms`
            }
          })]
        })
      },
      vo = [],
      Bo = xx => {
        let {
          layoutSetting: Ex
        } = xx;
        const {
          t: Hx
        } = (0, rx.J)(), Kx = (0, hx.m)();
        (0, Px.z)();
        const vx = (0, Ix.useRef)(null),
          [Bx, ox] = (0, Ix.useState)(null),
          fx = (0, Ix.useCallback)(((xx, Ex) => {
            const Hx = (0, hx.g)().bindings;
            (0, Tx.v)(xx, Ex);
            const Kx = (0, Tx.o)(Hx, xx);
            ox(Kx.length > 0 ? {
              action: xx,
              swapped: Kx
            } : null)
          }), []),
          [cx, jx] = ((xx, Ex) => {
            const [Hx, Kx] = (0, Ix.useState)(null), rx = (0, Ix.useMemo)((() => Hx ? () => {
              const rx = (0, Tx.j)("menuBack"),
                vx = new kB.e(rx, (0, Tx.j)("menuConfirm"), (xx => (0, Tx.b)(Hx, xx)));
              return {
                onFrame: (Kx, Bx) => {
                  var ox;
                  const fx = Kx.frame.timestampMs,
                    cx = vx.update({
                      ...Kx,
                      isDown: xx => (0, Zx.E)(Kx.frame.values, xx)
                    }, fx);
                  null === (ox = xx.current) || void 0 === ox || ox.style.setProperty("width", 100 * vx.getBindHoldProgress(fx) + "%"), cx && ("bind" === cx.kind ? (px.e.consumeButton(cx.button), Ex(Hx, cx.button)) : px.e.consumeButton(rx), Bx())
                },
                onEnd: () => {
                  Kx(null)
                },
                timeoutMs: kB.w
              }
            } : null), [Hx, xx, Ex]);
            return Ko(rx), [Hx, Kx]
          })(vx, fx),
          Yx = xx => {
            xx && ox(null), jx(xx)
          };
        (0, Ix.useEffect)((() => {
          if (!Bx) return;
          const xx = window.setTimeout((() => {
            ox(null)
          }), kB.wb);
          return () => {
            window.clearTimeout(xx)
          }
        }), [Bx]);
        const Sx = !Kx.swapSticks && 0 === Object.keys(Kx.bindings).length;
        return (0, Ux.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Ux.jsx)("div", {
            className: "SliderText",
            children: Hx("controller:settingsRemap")
          }), (0, Ux.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Hx("controller:settingsRemapHint")
          }), (0, Ux.jsx)(RB.W, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Sx,
            onClick: () => {
              Yx(null), ox(null), (0, Tx.y)()
            },
            children: Hx("controller:settingsResetAll")
          }), Ex, kB.nb.map(((xx, Ex) => (0, Ux.jsx)(Eo.c, {
            title: Hx(xx.titleKey),
            defaultOpen: 0 === Ex,
            children: xx.rows.map((xx => (0, Ux.jsx)(ro, {
              row: xx,
              capturing: "action" === xx.kind && xx.action === cx,
              onCapture: Yx,
              holdFillRef: vx,
              onRebind: fx,
              swapped: "action" === xx.kind && (null === Bx || void 0 === Bx ? void 0 : Bx.action) === xx.action ? Bx.swapped : vo
            }, "action" === xx.kind ? xx.action : xx.labelKey)))
          }, xx.titleKey)))]
        })
      },
      oo = xx => {
        let {
          deadzone: Ex,
          dotRef: Hx,
          labelKey: Kx
        } = xx;
        const {
          t: vx
        } = (0, rx.J)();
        return (0, Ux.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Ux.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Ux.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Ex + "%",
                height: 100 * Ex + "%"
              }
            }), (0, Ux.jsx)("div", {
              ref: Hx,
              className: "ControllerTesterDot"
            })]
          }), (0, Ux.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: vx(Kx)
          })]
        })
      },
      fo = (xx, Ex, Hx, Kx) => {
        var rx;
        xx && (xx.style.left = 50 + 50 * Math.max(-1, Math.min(1, Ex.x)) + "%", xx.style.top = 50 + 50 * Math.max(-1, Math.min(1, Ex.y)) + "%", null === (rx = xx.parentElement) || void 0 === rx || rx.classList.toggle("Active", Kx || Math.hypot(Ex.x, Ex.y) > Hx))
      },
      co = xx => {
        const Ex = {
            deadzone: xx.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Hx = {
            deadzone: xx.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return xx.swapSticks ? {
          left: Hx,
          right: Ex
        } : {
          left: Ex,
          right: Hx
        }
      },
      To = () => {
        const {
          t: xx
        } = (0, rx.J)(), Ex = (() => {
          const [xx, Ex] = (0, Ix.useState)((() => Bx.g.getActivePad()));
          return (0, or.g)(Bx.e, (() => {
            Ex(Bx.g.getActivePad())
          })), xx
        })(), Hx = co((0, hx.m)()), Kx = (0, Ix.useRef)(null), vx = (0, Ix.useRef)(null), ox = (0, Ix.useRef)([]), fx = (0, Ix.useRef)(null), cx = (0, Ix.useRef)(null), [Px, jx] = (xx => {
          const [Ex, Hx] = (0, Ix.useState)(!1), Kx = (0, Ix.useMemo)((() => Ex ? () => {
            const Ex = (0, Tx.j)("menuBack"),
              Kx = new kB.h;
            return {
              onFrame: (Hx, rx) => {
                var vx;
                const Bx = Kx.update({
                  pressed: Hx.wasPressed(Ex),
                  held: Hx.isHeld(Ex)
                }, Hx.frame.timestampMs);
                null === (vx = xx.current) || void 0 === vx || vx.style.setProperty("width", 100 * Bx + "%"), Bx >= 1 && (px.e.consumeButton(Ex), rx())
              },
              onEnd: () => {
                Hx(!1)
              }
            }
          } : null), [Ex, xx]);
          return Ko(Kx), [Ex, Hx]
        })(vx);
        (0, Ix.useEffect)((() => {
          const xx = xx => {
            for (const Hx of Zx.V) {
              const Ex = (0, Zx.l)(Hx),
                Kx = ox.current[Ex];
              if (!Kx) continue;
              const rx = xx.values[Ex];
              Kx.classList.toggle("Pressed", rx >= Zx.u), (0, Zx.H)(Ex) && Kx.style.setProperty("--trigger-fill", `${Math.round(100*rx)}%`)
            }
            const Ex = co((0, hx.g)());
            fo(fx.current, xx.leftStick, Ex.left.deadzone, xx.values[(0, Zx.l)("LS")] >= Zx.u), fo(cx.current, xx.rightStick, Ex.right.deadzone, xx.values[(0, Zx.l)("RS")] >= Zx.u)
          };
          return Ex || xx((0, Zx.r)()), Bx.g.onFrame(xx)
        }), [Ex]), (0, Ix.useEffect)((() => {
          Ex || jx(!1)
        }), [Ex, jx]), (0, Ix.useEffect)((() => {
          var xx;
          Px && (null === (xx = Kx.current) || void 0 === xx || xx.scrollIntoView({
            block: "nearest"
          }))
        }), [Px]);
        const Yx = kB.ib.find((xx => xx.value === (null === Ex || void 0 === Ex ? void 0 : Ex.family)));
        return (0, Ux.jsxs)("div", {
          ref: Kx,
          className: yx()("SettingBox ControllerTester", {
            Testing: Px
          }),
          children: [(0, Ux.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Ux.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Ex && (0, Ux.jsx)("div", {
                children: xx("controller:settingsTesterFamily", {
                  family: Yx ? xx(Yx.labelKey) : Ex.family
                })
              }), Ex && (0, Ux.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Ex.id
              }), !Ex && (0, Ux.jsx)("div", {
                children: xx("controller:settingsTesterNoPad")
              })]
            }), (Ex || Px) && (0, Ux.jsx)(RB.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                jx(!Px)
              },
              children: xx(Px ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Ex && !Px && (0, Ux.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsTesterHint")
          }), Px && (0, Ux.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Ux.jsx)(yB.b, {
              text: xx("controller:settingsTesterTesting", {
                button: yB.c
              }),
              glyph: (0, Tx.j)("menuBack")
            }), (0, Ux.jsx)("div", {
              ref: vx,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Ux.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Ux.jsx)(oo, {
              deadzone: Hx.left.deadzone,
              dotRef: fx,
              labelKey: Hx.left.labelKey
            }), (0, Ux.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Zx.V.map((xx => {
                const Hx = (0, Zx.l)(xx);
                return (0, Ux.jsx)(Sv.b, {
                  level: 2,
                  ref: xx => {
                    ox.current[Hx] = xx
                  },
                  className: (0, Zx.H)(Hx) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Ux.jsx)(Pr, {
                    glyph: xx,
                    family: null === Ex || void 0 === Ex ? void 0 : Ex.family
                  })
                }, xx)
              }))
            }), (0, Ux.jsx)(oo, {
              deadzone: Hx.right.deadzone,
              dotRef: cx,
              labelKey: Hx.right.labelKey
            })]
          })]
        })
      },
      po = (0, Ix.memo)((function() {
        const {
          t: xx
        } = (0, rx.J)(), Ex = (0, hx.m)(), [Hx, Kx] = (0, Ix.useState)(!1);
        return (0, Ix.useEffect)((() => {
          if (!Hx) return;
          const xx = window.setTimeout((() => {
            Kx(!1)
          }), kB.wb);
          return () => {
            window.clearTimeout(xx)
          }
        }), [Hx]), (0, Ux.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Ux.jsx)(MB, {
            text: xx("controller:settingsLook")
          }), (0, Ux.jsx)(eB, {
            settingKey: "lookSensitivityX",
            label: xx("controller:settingsLookSensitivityX"),
            range: kB.qb,
            format: kB.Q
          }), (0, Ux.jsx)(eB, {
            settingKey: "lookSensitivityY",
            label: xx("controller:settingsLookSensitivityY"),
            range: kB.qb,
            format: kB.Q
          }), (0, Ux.jsx)(eB, {
            settingKey: "aimLookSensitivity",
            label: xx("controller:settingsAimLookSensitivity"),
            range: kB.m,
            format: kB.Q
          }), (0, Ux.jsx)(JB, {
            label: xx("controller:settingsLookCurve"),
            hint: xx("controller:settingsLookCurveHint"),
            options: kB.db,
            value: Ex.lookCurve,
            onChange: xx => {
              (0, hx.l)({
                lookCurve: xx
              })
            }
          }), (0, Ux.jsx)(lB.d, {
            label: xx("controller:settingsInvertLookX"),
            checked: Ex.invertLookX,
            onClick: xx => {
              (0, hx.l)({
                invertLookX: xx
              })
            }
          }), (0, Ux.jsx)(lB.d, {
            label: xx("controller:settingsInvertLookY"),
            checked: Ex.invertLookY,
            onClick: xx => {
              (0, hx.l)({
                invertLookY: xx
              })
            }
          }), (0, Ux.jsx)(eB, {
            settingKey: "lookDeadzone",
            label: xx("controller:settingsLookDeadzone"),
            range: kB.E,
            format: kB.M
          }), (0, Ux.jsx)(CB, {}), (0, Ux.jsx)(MB, {
            text: xx("controller:settingsMovement")
          }), (0, Ux.jsx)(eB, {
            settingKey: "moveDeadzone",
            label: xx("controller:settingsMoveDeadzone"),
            range: kB.E,
            format: kB.M
          }), (0, Ux.jsx)(lB.d, {
            label: xx("controller:settingsAutoSprint"),
            checked: Ex.autoSprint,
            onClick: xx => {
              (0, hx.l)({
                autoSprint: xx
              })
            },
            circleInfoText: xx("controller:settingsAutoSprintInfo")
          }), (0, Ux.jsx)(JB, {
            label: xx("controller:settingsSneak"),
            options: kB.sb,
            value: Ex.sneakMode,
            onChange: xx => {
              (0, hx.l)({
                sneakMode: xx
              })
            }
          }), (0, Ux.jsx)(MB, {
            text: xx("controller:settingsButtons")
          }), (0, Ux.jsx)(JB, {
            label: xx("controller:settingsPromptFamily"),
            options: kB.ib,
            value: Ex.promptFamily,
            onChange: xx => {
              (0, hx.l)({
                promptFamily: xx
              })
            }
          }), (0, Ux.jsx)(lB.d, {
            label: xx("controller:settingsHideButtonHints"),
            checked: Ex.hideButtonHints,
            onClick: xx => {
              (0, hx.l)({
                hideButtonHints: xx
              })
            }
          }), (0, Ux.jsx)(lB.d, {
            label: xx("controller:settingsVibration"),
            checked: Ex.vibration,
            onClick: xx => {
              (0, hx.l)({
                vibration: xx
              }), xx && NK("preview")
            }
          }), (0, Ux.jsx)(eB, {
            settingKey: "cursorSpeed",
            label: xx("controller:settingsCursorSpeed"),
            range: kB.D,
            format: kB.Q
          }), (0, Ux.jsx)(lB.d, {
            label: xx("controller:settingsCursorMagnetism"),
            checked: Ex.cursorMagnetism,
            onClick: xx => {
              (0, hx.l)({
                cursorMagnetism: xx
              })
            }
          }), (0, Ux.jsx)(lB.d, {
            label: xx("controller:settingsMenuBackToCategories"),
            checked: Ex.menuBackToCategories,
            onClick: xx => {
              (0, hx.l)({
                menuBackToCategories: xx
              })
            }
          }), (0, Ux.jsx)(Bo, {
            layoutSetting: (0, Ux.jsxs)(Ux.Fragment, {
              children: [Tx.f.map((Hx => (0, Ux.jsx)(lB.d, {
                label: xx(kB._[Hx]),
                checked: (0, Tx.r)(Hx, Ex),
                onClick: xx => {
                  Kx(!(0, Tx.D)(Hx, xx))
                }
              }, Hx))), Hx && (0, Ux.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: xx("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Ux.jsx)(xo, {}), (0, Ux.jsx)(MB, {
            text: xx("controller:settingsAlternatives")
          }), (0, Ux.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsAlternativesHint")
          }), (0, Ux.jsx)(JB, {
            label: xx("controller:settingsMenuNavigation"),
            hint: xx("controller:settingsMenuNavigationHint"),
            options: kB.gb,
            value: Ex.menuNavigation,
            onChange: xx => {
              (0, hx.l)({
                menuNavigation: xx
              })
            }
          }), (0, Ux.jsx)(JB, {
            label: xx("controller:settingsInventoryNavigation"),
            hint: xx("controller:settingsInventoryNavigationHint"),
            options: kB.Z,
            value: Ex.inventoryNavigation,
            onChange: xx => {
              (0, hx.l)({
                inventoryNavigation: xx
              })
            }
          }), (0, Ux.jsx)(JB, {
            label: xx("controller:settingsQuickChat"),
            hint: xx("controller:settingsQuickChatHint"),
            options: kB.mb,
            value: Ex.quickChat,
            onChange: xx => {
              (0, hx.l)({
                quickChat: xx
              })
            }
          }), (0, Ux.jsx)(JB, {
            label: xx("controller:settingsLeaderboardButton"),
            hint: xx("controller:settingsLeaderboardButtonHint"),
            options: kB.bb,
            value: Ex.leaderboardButton,
            onChange: xx => {
              (0, hx.l)({
                leaderboardButton: xx
              })
            }
          }), (0, Ux.jsx)(MB, {
            text: xx("controller:settingsTester")
          }), (0, Ux.jsx)(To, {})]
        })
      }));
    (0, rx.d)(Kx);
    for (const Yo of (0, vx.o)()) Yo.connected ? Bx.g.handleConnectionEvent(Yo) : Bx.g.handleDisconnectionEvent(Yo);
    const ho = () => null !== Bx.g.getActivePad(),
      Po = () => rH.getState(),
      Zo = () => rH.isSteppingSlots(),
      jo = (xx, Ex) => {
        const Hx = eK.getFocused();
        eK.isActive() && Hx && xx.contains(Hx) && eK.setFocus(Ex, {
          scroll: !1
        })
      }
  },
  10830: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      e: () => cx
    });
    var Kx = Hx(1745),
      rx = Hx(1740);
    const vx = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Bx = "28de",
      ox = new Set(["1205"]),
      fx = (xx, Ex) => {
        const Hx = (0, Kx.b)(xx);
        if ((null === Hx || void 0 === Hx ? void 0 : Hx.vendor) === Bx) return ox.has(Hx.product) ? "steamdeck" : "xbox";
        if (Hx && vx[Hx.vendor]) return vx[Hx.vendor];
        if ((0, rx.b)(xx)) return "nintendo";
        const fx = `${xx} ${null!==Ex&&void 0!==Ex?Ex:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(fx) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(fx) ? "nintendo" : /steam deck/.test(fx) ? "steamdeck" : "xbox"
      },
      cx = xx => {
        var Ex;
        return (null === (Ex = (0, Kx.b)(xx)) || void 0 === Ex ? void 0 : Ex.vendor) === Bx
      }
  },
  10876: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => cx,
      i: () => ox
    });
    var Kx = Hx(10825);
    const rx = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      vx = new Set(["capture", "gameplay"]),
      Bx = ["Up", "Down", "Left", "Right"],
      ox = xx => Bx.includes(xx),
      fx = .25;
    const cx = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(Kx.R).fill(!1), this.previousHeld = new Array(Kx.R).fill(!1), this.consumedButtons = new Array(Kx.R).fill(!1), this.suppressedReleases = new Array(Kx.R).fill(!1), this.wakeOwned = new Array(Kx.R).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Kx.r)()
      }
      register(xx) {
        return this.consumers.has(xx.name) && console.warn(`Controller consumer "${xx.name}" registered twice; the newer one replaces it.`), this.consumers.set(xx.name, xx), () => {
          var Ex;
          this.consumers.get(xx.name) === xx && (this.activeName === xx.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Ex = this.peek) || void 0 === Ex ? void 0 : Ex.over) === xx.name && (this.peek = null), this.consumers.delete(xx.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(xx) {
        return this.held[(0, Kx.l)(xx)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(Kx.R).fill(!1), this.previousHeld = new Array(Kx.R).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Kx.r)()
      }
      dispatch(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = xx, this.previousHeld = this.held, this.held = (0, Kx.o)(xx.values, this.previousHeld);
        for (let vx = 0; vx < Kx.R; vx++) this.suppressedReleases[vx] = !this.held[vx] && this.consumedButtons[vx], this.held[vx] || (this.consumedButtons[vx] = !1), this.wakeOwned[vx] && (this.held[vx] ? (this.consumedButtons[vx] = !0, this.wakeOwned[vx] = !1) : xx.values[vx] < Kx.N && (this.wakeOwned[vx] = !1));
        Math.hypot(xx.leftStick.x, xx.leftStick.y) < fx && (this.leftStickConsumed = !1), Math.hypot(xx.rightStick.x, xx.rightStick.y) < fx && (this.rightStickConsumed = !1);
        const rx = this.pickActive();
        if ((null === rx || void 0 === rx ? void 0 : rx.name) !== this.activeName) {
          var Bx, ox, cx, Tx, px, hx;
          const xx = this.activeName,
            Ex = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Hx = null !== (Bx = null === rx || void 0 === rx || null === (ox = rx.peek) || void 0 === ox ? void 0 : ox.call(rx)) && void 0 !== Bx ? Bx : null,
            vx = null === xx && !!Hx && !(null === (cx = this.consumers.get(Hx.over)) || void 0 === cx || !cx.onPeekFrame),
            fx = Hx && (Hx.over === xx || vx) ? Hx : null,
            Px = null !== this.peek && this.peek.over === (null === rx || void 0 === rx ? void 0 : rx.name) ? this.peek : null;
          this.deactivateCurrent(null !== fx, null !== Px), this.activeName = null !== (Tx = null === rx || void 0 === rx ? void 0 : rx.name) && void 0 !== Tx ? Tx : null, null === xx || this.handOffPending || this.consumeAllHeld();
          const Zx = null === (px = null !== fx && void 0 !== fx ? fx : Px) || void 0 === px ? void 0 : px.stick;
          "left" === Zx && Ex.left ? this.leftStickConsumed = !1 : "right" === Zx && Ex.right && (this.rightStickConsumed = !1), this.peek = fx, rx || null === xx ? rx && (null === (hx = this.idleResume) || void 0 === hx ? void 0 : hx.name) === rx.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: xx,
            left: Ex.left && this.leftStickConsumed,
            right: Ex.right && this.rightStickConsumed
          }, rx && (this.idleResume = null);
          for (let rx = 0; rx < Kx.R; rx++) this.previousHeld[rx] && !this.held[rx] && (this.suppressedReleases[rx] = !0)
        }
        var Px, Zx;
        (this.handOffPending = !1, rx) && (Hx && !vx.has(rx.name) && this.consumeWakePress(rx), rx.onFrame(this.buildInput(xx, Ex, Hx)), this.peek && (null === (Px = this.consumers.get(this.peek.over)) || void 0 === Px || null === (Zx = Px.onPeekFrame) || void 0 === Zx || Zx.call(Px, this.buildInput(xx, Ex, !1, this.peek.stick))))
      }
      consumeWakePress(xx) {
        for (let rx = 0; rx < Kx.R; rx++) {
          var Ex, Hx;
          const vx = Kx.V[rx];
          (null !== (Ex = null === (Hx = xx.wakePressActs) || void 0 === Hx ? void 0 : Hx.call(xx, vx)) && void 0 !== Ex ? Ex : Bx.includes(vx)) || (this.held[rx] ? this.consumedButtons[rx] = !0 : this.lastFrame.values[rx] >= Kx.J && (this.wakeOwned[rx] = !0))
        }
      }
      pickActive() {
        for (const xx of rx) {
          const Ex = this.consumers.get(xx);
          if (Ex && Ex.isActive()) return Ex
        }
        return null
      }
      deactivateCurrent() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Hx, Kx, rx, vx;
        this.activeName && (null === (Hx = this.consumers.get(this.activeName)) || void 0 === Hx || null === (Kx = Hx.onDeactivate) || void 0 === Kx || Kx.call(Hx, xx));
        this.peek && !Ex && (null === (rx = this.consumers.get(this.peek.over)) || void 0 === rx || null === (vx = rx.onDeactivate) || void 0 === vx || vx.call(rx, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let rx = 0; rx < Kx.R; rx++) this.held[rx] && (this.consumedButtons[rx] = !0);
        const {
          leftStick: Ex,
          rightStick: Hx
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== xx && (this.leftStickConsumed || Math.hypot(Ex.x, Ex.y) >= fx), this.rightStickConsumed = "right" !== xx && (this.rightStickConsumed || Math.hypot(Hx.x, Hx.y) >= fx)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(xx) {
        const Ex = (0, Kx.l)(xx);
        this.held[Ex] && (this.consumedButtons[Ex] = !0)
      }
      buildInput(xx, Ex, Hx, rx) {
        const vx = this.held,
          Bx = this.previousHeld,
          ox = rx ? new Array(Kx.R).fill(!0) : [...this.consumedButtons],
          fx = rx ? ox : [...this.suppressedReleases],
          cx = !this.leftStickConsumed && (!rx || "left" === rx),
          Tx = !this.rightStickConsumed && (!rx || "right" === rx);
        return {
          frame: xx,
          dtMs: Ex,
          isHeld: xx => {
            const Ex = (0, Kx.l)(xx);
            return vx[Ex] && !ox[Ex]
          },
          wasPressed: xx => {
            const Ex = (0, Kx.l)(xx);
            return vx[Ex] && !Bx[Ex] && !ox[Ex]
          },
          wasReleased: xx => {
            const Ex = (0, Kx.l)(xx);
            return !vx[Ex] && Bx[Ex] && !fx[Ex]
          },
          value: Ex => {
            const Hx = (0, Kx.l)(Ex);
            return ox[Hx] ? 0 : xx.values[Hx]
          },
          leftStick: cx ? xx.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Tx ? xx.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Hx
        }
      }
    }
  },
  10859: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx.g,
      f: () => hx.k,
      g: () => nx,
      i: () => wx,
      l: () => Dx,
      m: () => Fx
    });
    var Kx = Hx(76),
      rx = Hx(1039),
      vx = Hx(30),
      Bx = Hx(1766),
      ox = Hx(42),
      fx = Hx(10861),
      cx = Hx(10825),
      Tx = Hx(10854),
      px = Hx(10817),
      hx = Hx(2433),
      Px = Hx(10865);
    const Zx = {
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
      jx = "controllerSettings",
      Yx = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Sx = ["auto", ...fx.b],
      dx = xx => Ex => "number" === typeof Ex && Number.isFinite(Ex) ? (0, Px.z)(Ex, xx) : void 0,
      Gx = xx => "boolean" === typeof xx ? xx : void 0,
      ux = xx => Ex => (0, rx.j)(xx, Ex) ? Ex : void 0,
      ax = {
        lookSensitivityX: dx(Px.qb),
        lookSensitivityY: dx(Px.qb),
        aimLookSensitivity: dx(Px.m),
        invertLookX: Gx,
        invertLookY: Gx,
        lookCurve: ux(cx.I),
        lookDeadzone: dx(Px.E),
        moveDeadzone: dx(Px.E),
        swapSticks: Gx,
        autoSprint: Gx,
        sneakMode: ux(["toggle", "hold"]),
        tapHoldTime: ux(["short", "medium", "long"]),
        attackMode: ux(["hold", "toggle"]),
        promptFamily: ux(Sx),
        hideButtonHints: Gx,
        vibration: Gx,
        cursorSpeed: dx(Px.D),
        cursorMagnetism: Gx,
        buttonRepeat: ux(cx.n),
        largePointer: Gx,
        menuBackToCategories: Gx,
        swapConfirmBack: Gx,
        menuNavigation: ux(["hybrid", "focus", "cursor"]),
        inventoryNavigation: ux(["hybrid", "slot", "cursor"]),
        quickChat: ux(["wheel", "off"]),
        leaderboardButton: ux(["shop", "leaderboard"]),
        gyroAiming: Gx,
        gyroSensitivity: dx(Px.W),
        gyroActivation: ux(["always", "aiming", "button"]),
        gyroButton: ux(cx.V),
        emoteButton: ux(["tapHold", "wheel"])
      },
      Rx = [{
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
      tx = xx => {
        const Ex = {};
        if ("object" !== typeof xx || null === xx) return Ex;
        for (const [Hx, Kx] of Object.entries(xx)) Object.prototype.hasOwnProperty.call(Tx.i, Hx) && (0, rx.j)(cx.V, Kx) && (Ex[Hx] = Kx);
        return Ex
      },
      Ax = xx => {
        const Ex = {};
        for (const Hx of Object.keys(Zx))("bindings" === Hx ? Object.keys(xx.bindings).length > 0 : xx[Hx] !== Zx[Hx]) && (Ex[Hx] = xx[Hx]);
        0 !== Object.keys(Ex).length ? ox.j.setItem(jx, Ex) : ox.j.removeItem(jx)
      };
    let bx = (() => {
        const xx = ox.j.getItem(jx),
          Ex = (xx => {
            const Ex = "object" === typeof xx && null !== xx ? xx : {},
              Hx = {
                ...Zx,
                bindings: tx(Ex.bindings)
              };
            for (const rx of Object.keys(ax)) {
              const xx = ax[rx](Ex[rx]);
              void 0 !== xx && (Hx[rx] = xx)
            }
            const Kx = Object.keys(Ex).filter((xx => !!Object.prototype.hasOwnProperty.call(Zx, xx) && ("bindings" === xx ? "object" !== typeof Ex.bindings || null === Ex.bindings || Object.keys(Ex.bindings).length !== Object.keys(Hx.bindings).length : Hx[xx] !== Ex[xx])));
            return Kx.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Kx.join(", ")}`), Hx
          })(xx);
        return null !== xx && void 0 !== xx && Ax(Ex), Ex
      })(),
      Qx = {
        ...bx,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const xx = {},
            Ex = new URLSearchParams(window.location.search);
          for (const {
              param: Hx,
              key: Kx
            }
            of Rx) {
            const rx = ax[Kx](Ex.get(Hx));
            void 0 !== rx && (xx[Kx] = rx)
          }
          return xx
        })()
      };
    const nx = () => Qx,
      wx = () => {
        var xx, Ex;
        const Hx = nx().promptFamily;
        return "auto" !== Hx ? Hx : null !== (xx = null === (Ex = px.g.getActivePad()) || void 0 === Ex ? void 0 : Ex.family) && void 0 !== xx ? xx : "xbox"
      },
      Dx = xx => {
        const Ex = Qx;
        bx = {
          ...bx,
          ...xx
        }, Ax(bx), Qx = {
          ...Qx,
          ...xx
        }, (xx => {
          vx.l.ap(hx.k, Qx), Yx.some((Ex => xx[Ex] !== Qx[Ex])) && vx.l.ap(hx.g, Qx)
        })(Ex)
      },
      Fx = () => {
        const [xx, Ex] = (0, Kx.useState)(Qx);
        return (0, Bx.g)(hx.k, Ex), xx
      }
  },
  11303: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx
    });
    const Kx = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      rx = xx => Kx.has(xx)
  },
  10817: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => hx.d,
      g: () => Yx
    });
    var Kx = Hx(10825),
      rx = Hx(10830);
    const vx = .1,
      Bx = .3;
    class ox {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(xx, Ex) {
        const Hx = null === this.lastMs ? 0 : Math.min(Math.max(0, Ex - this.lastMs), 100);
        this.lastMs = Ex;
        const Kx = Math.hypot(xx.x, xx.y);
        if (Kx >= Bx) return this.anchor = null, void(this.returning = !0);
        Kx >= vx || (this.returning = !1);
        const rx = this.anchor;
        if (!rx || Math.hypot(xx.x - rx.x, xx.y - rx.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: xx.x,
          y: xx.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Hx, this.steadyMs < 1e3) return;
        const ox = Math.max(Kx, Math.hypot(rx.x, rx.y));
        ox < vx ? this.deadzone = 0 : this.returning && (this.deadzone = ox + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(xx) {
        return Math.hypot(xx.x, xx.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : xx
      }
    }
    var fx = Hx(10838),
      cx = Hx(1734),
      Tx = Hx(1740),
      px = Hx(10844),
      hx = Hx(2433);
    const Px = Bx,
      Zx = xx => {
        const Ex = new Array(Kx.R).fill(0);
        for (let Hx = 0; Hx < Kx.R && Hx < xx.buttons.length; Hx++) {
          const rx = xx.buttons[Hx];
          Ex[Hx] = rx.pressed && !(0, Kx.H)(Hx) ? Math.max(rx.value, Kx.u) : rx.value
        }
        return Ex
      },
      jx = (xx, Ex) => {
        var Hx, Kx;
        return {
          x: null !== (Hx = xx.axes[Ex]) && void 0 !== Hx ? Hx : 0,
          y: null !== (Kx = xx.axes[Ex + 1]) && void 0 !== Kx ? Kx : 0
        }
      };
    const Yx = new class {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fx.c;
        this.readGamepads = xx, this.requireTrustedPads = Ex, this.nativeReader = Hx, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = xx => {
          xx.isTrusted && this.trustedIndices.add(xx.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = xx => {
          this.trustedIndices.delete(xx.gamepad.index)
        }, this.zp = xx => {
          if (this.rafId = 0, !this.running) return;
          const Ex = 0 === this.lastTimestampMs ? 16 : Math.min(100, xx - this.lastTimestampMs);
          this.lastTimestampMs = xx;
          try {
            this.poll(xx, Ex)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.zp))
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
      onFrame(xx) {
        return this.frameListeners.add(xx), () => {
          this.frameListeners.delete(xx)
        }
      }
      onActivePadChanged(xx) {
        return this.connectionListeners.add(xx), () => {
          this.connectionListeners.delete(xx)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(xx) {
        return this.connectedListeners.add(xx), () => {
          this.connectedListeners.delete(xx)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const xx = this.readPads()[this.activeInfo.index],
          Ex = xx ? this.readPad(xx) : null;
        return Ex && Ex.id === this.activeInfo.id ? xx : null
      }
      poll(xx, Ex) {
        var Hx, rx;
        const vx = this.readPads();
        let Bx = null,
          fx = !1;
        const cx = [],
          Tx = Math.max(vx.length, this.slots.length);
        for (let Gx = 0; Gx < Tx; Gx++) {
          var px;
          const Ex = Gx < vx.length ? vx[Gx] : null,
            Hx = Ex ? this.readPad(Ex) : null;
          if (!Hx || !Hx.connected || !this.isUsable(Hx)) {
            this.slots[Gx] = null;
            continue
          }
          let rx = this.slots[Gx];
          rx && rx.id === Hx.id || (rx = {
            id: Hx.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new ox,
            rightRest: new ox
          }, this.slots[Gx] = rx);
          const Tx = jx(Hx, 0),
            hx = jx(Hx, 2);
          !rx.leftSettled && Math.hypot(Tx.x, Tx.y) < Px && (rx.leftSettled = !0), !rx.rightSettled && Math.hypot(hx.x, hx.y) < Px && (rx.rightSettled = !0), rx.leftRest.observe(Tx, xx), rx.rightRest.observe(hx, xx);
          const Yx = Zx(Hx),
            Sx = (0, Kx.o)(Yx, rx.held),
            dx = rx.held,
            ux = Sx.map(((xx, Ex) => xx && !dx[Ex]));
          rx.held = Sx;
          const ax = {
            pad: Hx,
            slot: rx,
            values: Yx
          };
          Gx === (null === (px = this.activeInfo) || void 0 === px ? void 0 : px.index) && Hx.id === this.activeInfo.id ? (Bx = ax, fx = ux.includes(!0)) : ux.includes(!0) && cx.push({
            polled: ax,
            rose: ux
          })
        }
        const hx = this.slots.some((xx => null !== xx));
        if (hx !== this.anyPadConnected) {
          this.anyPadConnected = hx;
          for (const xx of this.connectedListeners) xx()
        }
        const Yx = null !== (Hx = null === (rx = Bx) || void 0 === rx ? void 0 : rx.slot.held) && void 0 !== Hx ? Hx : [],
          Sx = fx ? void 0 : cx.find((xx => {
            let {
              rose: Ex
            } = xx;
            return Ex.some(((xx, Ex) => xx && !Yx[Ex]))
          }));
        if (Sx ? (Bx = Sx.polled, this.setActive(Sx.polled.pad)) : this.activeInfo && !Bx && this.setActive(null), !Bx || !this.activeInfo) return;
        const dx = ((xx, Ex) => {
          let {
            pad: Hx,
            slot: rx,
            values: vx
          } = xx;
          const Bx = (0, Kx.r)(Ex);
          return Bx.values = vx, rx.leftSettled && (Bx.leftStick = rx.leftRest.apply(jx(Hx, 0))), rx.rightSettled && (Bx.rightStick = rx.rightRest.apply(jx(Hx, 2))), Bx
        })(Bx, xx);
        for (const Kx of this.frameListeners) Kx(dx, Ex, this.activeInfo)
      }
      readPad(xx) {
        const Ex = this.readSnapshot(xx);
        return Ex && (0, Tx.d)(Ex) ? (0, px.d)(Ex) : Ex
      }
      readSnapshot(xx) {
        if (this.nativeReader) try {
          return this.nativeReader(xx)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, fx.h)(xx)
      }
      isUsable(xx) {
        return !(0, cx.h)(xx.id) && ("standard" !== xx.mapping ? (this.warnedNonStandardIds.has(xx.id) || (this.warnedNonStandardIds.add(xx.id), console.warn(`Controller "${xx.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(xx.index))
      }
      setActive(xx) {
        this.activeInfo = xx ? {
          index: xx.index,
          id: xx.id,
          family: (0, rx.d)(xx.id, xx.vendorName)
        } : null;
        for (const Ex of this.connectionListeners) Ex(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (xx) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", xx)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.zp))
      }
    }(fx.f, !0);
    Yx.listenForConnections()
  },
  11319: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    const Kx = {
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
  11437: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      d: () => ox
    });
    var Kx = Hx(30),
      rx = Hx(11428);
    let vx = !1;
    const Bx = () => vx,
      ox = xx => {
        xx !== vx && (vx = xx, Kx.l.ap(rx.h, vx))
      }
  },
  11434: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      f: () => fx
    });
    var Kx = Hx(30),
      rx = Hx(11428);
    let vx = null,
      Bx = 0;
    const ox = () => vx,
      fx = xx => {
        null === xx && null === vx || (vx = null === xx ? null : {
          id: ++Bx,
          holdMs: xx
        }, Kx.l.ap(rx.i, vx))
      }
  },
  11446: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      f: () => ox
    });
    var Kx = Hx(30),
      rx = Hx(11428);
    let vx = !1;
    const Bx = () => vx,
      ox = xx => {
        xx !== vx && (vx = xx, Kx.l.ap(rx.k, vx))
      }
  },
  11560: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      e: () => ox
    });
    var Kx = Hx(30),
      rx = Hx(11428);
    let vx = !1;
    const Bx = () => vx,
      ox = xx => {
        xx !== vx && (vx = xx, Kx.l.ap(rx.l, vx))
      }
  },
  11363: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx
    });
    class Kx {
      constructor() {
        this.downAtMs = null
      }
      update(xx, Ex, Hx, Kx) {
        if (xx) return this.downAtMs = Hx, null;
        if (null === this.downAtMs) return null;
        const rx = Hx - this.downAtMs >= Kx;
        return Ex ? rx ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, rx ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10895: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => px,
      h: () => hx,
      i: () => ox,
      m: () => Gx,
      p: () => dx
    });
    var Kx = Hx(42),
      rx = Hx(10861),
      vx = Hx(10825);
    const Bx = (() => {
        try {
          return Hx(10901)
        } catch {
          return null
        }
      })(),
      ox = [...vx.V, "LeftStick", "RightStick"],
      fx = new Map,
      cx = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Tx = (new Set(Object.values(cx)), {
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
      px = (xx, Ex) => {
        var Hx, Kx;
        return null !== (Hx = null === (Kx = Tx[cx[xx]]) || void 0 === Kx ? void 0 : Kx[Ex]) && void 0 !== Hx ? Hx : 1
      },
      hx = (xx, Ex) => {
        const Hx = `./${cx[xx]}/${Ex}.svg`;
        let Kx = fx.get(Hx);
        return void 0 === Kx && (Kx = Bx ? Bx(Hx) : "", fx.set(Hx, Kx)), Kx
      },
      Px = new Set,
      Zx = [],
      jx = xx => {
        if (!Px.has(xx)) {
          Px.add(xx);
          for (const Ex of ox) {
            const Hx = hx(xx, Ex);
            if (Hx) {
              const xx = new Image;
              xx.crossOrigin = "anonymous", xx.src = Hx, Zx.push(xx)
            }
          }
        }
      },
      Yx = "controllerGlyphFamily";
    let Sx = null;
    const dx = xx => {
        xx !== Sx && (Sx = xx, Kx.j.setItem(Yx, xx), jx(xx))
      },
      Gx = () => {
        const xx = Kx.j.getItem(Yx);
        (0, rx.e)(xx) && xx !== Sx && (Sx = xx, jx(xx))
      }
  },
  11579: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => yx,
      e: () => Ux
    });
    var Kx = Hx(76),
      rx = Hx(30),
      vx = Hx(1766),
      Bx = Hx(10850),
      ox = Hx(10817),
      fx = Hx(10876),
      cx = Hx(10859);
    const Tx = {
        x: 0,
        y: 0,
        z: 0
      },
      px = Math.PI / 180,
      hx = xx => Math.hypot(xx.x, xx.y, xx.z),
      Px = (xx, Ex) => ({
        x: xx.x * Ex,
        y: xx.y * Ex,
        z: xx.z * Ex
      }),
      Zx = (xx, Ex) => ({
        x: xx.x + Ex.x,
        y: xx.y + Ex.y,
        z: xx.z + Ex.z
      }),
      jx = (xx, Ex) => ({
        x: xx.x - Ex.x,
        y: xx.y - Ex.y,
        z: xx.z - Ex.z
      }),
      Yx = xx => {
        const Ex = hx(xx);
        return 0 === Ex ? Tx : Px(xx, 1 / Ex)
      },
      Sx = xx => ({
        min: {
          ...xx
        },
        max: {
          ...xx
        }
      }),
      dx = (xx, Ex) => ({
        min: {
          x: Math.min(xx.min.x, Ex.x),
          y: Math.min(xx.min.y, Ex.y),
          z: Math.min(xx.min.z, Ex.z)
        },
        max: {
          x: Math.max(xx.max.x, Ex.x),
          y: Math.max(xx.max.y, Ex.y),
          z: Math.max(xx.max.z, Ex.z)
        }
      }),
      Gx = (xx, Ex) => xx.max.x - xx.min.x <= Ex && xx.max.y - xx.min.y <= Ex && xx.max.z - xx.min.z <= Ex;
    class ux {
      constructor() {
        this.bias = Tx, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Tx, this.windowSec = 0
      }
      update(xx) {
        const Ex = this.gyroRange ? dx(this.gyroRange, xx.gyro) : Sx(xx.gyro),
          Hx = xx.accel ? this.accelRange ? dx(this.accelRange, xx.accel) : Sx(xx.accel) : null;
        if (!Gx(Ex, 1) || Hx && !Gx(Hx, .01)) return void this.restartWindow(xx);
        if (this.gyroRange = Ex, this.accelRange = Hx, this.sum = Zx(this.sum, Px(xx.gyro, xx.dtSec)), this.windowSec += xx.dtSec, this.windowSec < 1) return;
        const Kx = Px(this.sum, 1 / this.windowSec);
        if (hx(Kx) > 5) return;
        const rx = jx(Kx, this.bias);
        let vx = 0;
        !this.calibrated || this.windowSec >= 3 ? vx = 1 : hx(rx) <= 1 && (vx = Math.min(1, xx.dtSec / 1)), this.bias = Zx(this.bias, Px(rx, vx)), this.calibrated = this.calibrated || vx > 0
      }
      correct(xx) {
        return jx(xx, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Tx, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Tx, this.windowSec = 0
      }
      restartWindow(xx) {
        this.gyroRange = Sx(xx.gyro), this.accelRange = xx.accel ? Sx(xx.accel) : null, this.sum = Tx, this.windowSec = 0
      }
    }
    class ax {
      constructor() {
        this.down = null
      }
      update(xx, Ex, Hx) {
        const Kx = Yx(Px(Ex, -1));
        if (!this.down) return this.down = Kx, Kx;
        const rx = Px(xx, px * Hx),
          vx = this.down,
          Bx = {
            x: vx.x - (rx.y * vx.z - rx.z * vx.y),
            y: vx.y - (rx.z * vx.x - rx.x * vx.z),
            z: vx.z - (rx.x * vx.y - rx.y * vx.x)
          },
          ox = 0 === hx(Kx) ? 0 : Math.min(1, Hx / .25);
        var fx, cx;
        return this.down = Yx((cx = ox, Zx(fx = Bx, Px(jx(Kx, fx), cx)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Rx {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(xx, Ex, Hx) {
        const Kx = Math.hypot(xx, Ex),
          rx = Math.max(0, Math.min(1, (Kx - 2) / 2)),
          vx = {
            yaw: xx * (1 - rx),
            pitch: Ex * (1 - rx),
            dtSec: Hx
          };
        for (this.entries.push(vx), this.windowSec += Hx; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Bx = 0,
          ox = 0;
        for (const cx of this.entries) Bx += cx.yaw * cx.dtSec, ox += cx.pitch * cx.dtSec;
        const fx = this.windowSec > 0 ? {
          yaw: Bx / this.windowSec,
          pitch: ox / this.windowSec
        } : {
          yaw: vx.yaw,
          pitch: vx.pitch
        };
        return {
          yaw: xx * rx + fx.yaw,
          pitch: Ex * rx + fx.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class tx {
      constructor() {
        this.calibrator = new ux, this.gravity = new ax, this.smoother = new Rx
      }
      process(xx, Ex, Hx) {
        const Kx = Math.max(0, Math.min(.05, Ex));
        this.calibrator.update({
          ...xx,
          dtSec: Kx
        });
        const rx = this.calibrator.correct(xx.gyro);
        let vx = rx.y;
        "player" === Hx && xx.accel && (vx = ((xx, Ex) => {
          const Hx = xx.y * Ex.y + xx.z * Ex.z;
          return -Math.sign(Hx) * Math.min(1.41 * Math.abs(Hx), Math.hypot(xx.y, xx.z))
        })(rx, this.gravity.update(rx, xx.accel, Kx)));
        const Bx = this.smoother.apply(vx, rx.x, Kx),
          ox = ((xx, Ex) => {
            const Hx = Math.hypot(xx, Ex);
            if (Hx >= 1) return {
              yaw: xx,
              pitch: Ex
            };
            const Kx = Hx / 1;
            return {
              yaw: xx * Kx,
              pitch: Ex * Kx
            }
          })(Bx.yaw, Bx.pitch);
        return {
          yawDeg: ox.yaw * Kx,
          pitchDeg: ox.pitch * Kx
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
    const Ax = (xx, Ex) => {
      var Hx, Kx, rx;
      const vx = Ex * px,
        Bx = null !== (Hx = xx.beta) && void 0 !== Hx ? Hx : 0,
        ox = null !== (Kx = xx.gamma) && void 0 !== Kx ? Kx : 0;
      return {
        x: Bx * Math.cos(vx) - ox * Math.sin(vx),
        y: Bx * Math.sin(vx) + ox * Math.cos(vx),
        z: null !== (rx = xx.alpha) && void 0 !== rx ? rx : 0
      }
    };
    var bx = Hx(11581);
    class Qx {
      constructor(xx, Ex, Hx) {
        this.hid = xx, this.sink = Ex, this.onControllersChanged = Hx, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = xx => {
          this.openController(xx.device).catch((xx => {
            console.warn("Could not open motion controller", xx)
          }))
        }, this.onDisconnect = xx => {
          this.opening.has(xx.device) && this.disconnectedWhileOpening.add(xx.device);
          const Ex = this.controllers.get(xx.device);
          Ex && (this.forget(Ex), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const xx = await this.hid.getDevices();
        for (const Ex of xx) await this.openController(Ex).catch((xx => {
          console.warn("Could not open motion controller", xx)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const xx of [...this.controllers.values()]) this.forget(xx);
        this.onControllersChanged()
      }
      async request() {
        const xx = await this.hid.requestDevice({
          filters: bx.j
        });
        let Ex = 0;
        for (const Hx of xx) await this.openController(Hx).catch((xx => {
          console.warn("Could not open motion controller", xx), Ex++
        }));
        return Ex
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((xx => null !== (0, bx.f)(xx.vendorId, xx.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((xx => xx.kind))
      }
      forget(xx) {
        xx.device.removeEventListener("inputreport", xx.onReport), this.controllers.get(xx.device) === xx && this.controllers.delete(xx.device)
      }
      async openController(xx) {
        const Ex = (0, bx.f)(xx.vendorId, xx.productId);
        if (!Ex || !this.running || this.controllers.has(xx) || this.opening.has(xx)) return;
        this.opening.add(xx);
        let Hx = !1;
        try {
          xx.opened || await xx.open()
        } finally {
          this.opening.delete(xx), Hx = this.disconnectedWhileOpening.delete(xx)
        }
        if (Hx) return void xx.close().catch((xx => {
          console.debug("Could not close an unplugged motion controller", xx)
        }));
        if (!this.running) return;
        const Kx = {
          device: xx,
          kind: Ex,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: xx => {
            this.onReport(Kx, xx)
          }
        };
        this.controllers.set(xx, Kx), xx.addEventListener("inputreport", Kx.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Kx)
        } catch (rx) {
          console.warn(`Could not turn on motion for ${Ex}`, rx), this.controllers.get(xx) === Kx && (this.forget(Kx), this.onControllersChanged())
        }
      }
      async enableMotion(xx) {
        let {
          device: Ex,
          kind: Hx
        } = xx;
        if ((0, bx.h)(Hx))
          for (const Kx of bx.v[Hx]) await Ex.receiveFeatureReport(Kx).catch((xx => {
            console.debug(`Motion controller feature report ${Kx} unavailable`, xx)
          }));
        else
          for (let Kx = 0; Kx < 2; Kx++)
            for (const {
                subcommand: xx,
                args: Hx
              }
              of bx.x) await Ex.sendReport(bx.A, (0, bx.d)(this.switchPacketCounter++, xx, Hx)), await new Promise((xx => {
              setTimeout(xx, 60)
            }))
      }
      onReport(xx, Ex) {
        const Hx = (0, bx.p)(xx.kind, Ex.reportId, Ex.data, xx.device.productId);
        if (!Hx) return;
        const Kx = null === xx.lastEventMs ? 0 : (Ex.timeStamp - xx.lastEventMs) / 1e3;
        xx.lastEventMs = Ex.timeStamp;
        let rx = Hx.dtSec;
        if (null !== rx && Kx > 0 && (rx = Math.max(.001, Math.min(.017, Kx / Hx.readings.length))), null === rx && null !== Hx.sensorClock && (0, bx.h)(xx.kind)) {
          const Ex = (0, bx.r)(xx.kind, xx.lastClock, Hx.sensorClock);
          xx.lastClock = Hx.sensorClock, rx = 0 === Ex ? null : Ex
        }
        if (xx.lastReadingMs = Ex.timeStamp, this.isPreferred(xx, Ex.timeStamp))
          for (const Bx of Hx.readings) {
            var vx;
            this.sink(Bx, null !== (vx = rx) && void 0 !== vx ? vx : Kx, `hid${xx.openedOrder}`)
          }
      }
      isPreferred(xx, Ex) {
        const Hx = xx => 1e6 * bx.l[xx.kind] + xx.openedOrder;
        for (const Kx of this.controllers.values())
          if (Kx !== xx && Ex - Kx.lastReadingMs < 500 && Hx(Kx) < Hx(xx)) return !1;
        return !0
      }
    }
    var nx = Hx(113);
    const wx = () => DeviceMotionEvent,
      Dx = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, nx.isMobile)(),
      Fx = () => {
        var xx;
        const Ex = null === (xx = window.screen.orientation) || void 0 === xx ? void 0 : xx.angle;
        return "number" === typeof Ex ? Ex : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Xx {
      constructor(xx, Ex) {
        this.sink = xx, this.onStateChanged = Ex, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((xx => {
            console.warn("Could not enable the motion sensor", xx)
          }))
        }, this.onMotion = xx => {
          const Ex = xx.rotationRate;
          if (!Ex || null === Ex.alpha && null === Ex.beta && null === Ex.gamma) return;
          const Hx = null === this.lastEventMs ? 0 : (xx.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = xx.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Ax(Ex, Fx()),
            accel: null
          }, Hx, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof wx().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const xx = wx().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof xx) return void this.listen();
        let Ex;
        this.disarmGestureRequest();
        try {
          Ex = await xx.call(DeviceMotionEvent)
        } catch (Hx) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Hx
        }
        this.wanted && ("granted" === Ex ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(xx) {
        this.state !== xx && (this.state = xx, this.onStateChanged())
      }
    }
    const qx = "controllerGyroStatusChanged",
      gx = {
        Sy: 0,
        Fy: 0
      },
      Vx = xx => {
        var Ex, Hx;
        return "undefined" === typeof document || (null === (Ex = null === (Hx = document.featurePolicy) || void 0 === Hx ? void 0 : Hx.allowsFeature(xx)) || void 0 === Ex || Ex)
      };
    class Ix {
      constructor() {
        this.processor = new tx, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = xx => {
          const Ex = xx.gyroAiming && ox.g.hasConnectedPad();
          var Hx, Kx;
          Ex !== this.phoneRunning && (this.phoneRunning = Ex, Ex ? null === (Hx = this.phone) || void 0 === Hx || Hx.start() : null === (Kx = this.phone) || void 0 === Kx || Kx.stop());
          if (xx.gyroAiming !== this.running) {
            var rx, vx;
            if (this.running = xx.gyroAiming, this.running) null === (rx = this.hid) || void 0 === rx || rx.start().catch((xx => {
              console.warn("Could not open motion controllers", xx)
            }));
            else null === (vx = this.hid) || void 0 === vx || vx.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          rx.l.ap(qx, this.getStatus())
        };
        const xx = (() => {
            var xx;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (xx = navigator.hid) && void 0 !== xx ? xx : null
          })(),
          Ex = Vx("hid");
        this.hidBlocked = null !== xx && !Ex, this.hid = xx && Ex ? new Qx(xx, ((xx, Ex, Hx) => {
          this.lastHidReadingMs = performance.now(), this.feed(xx, Ex, "player", Hx)
        }), this.publishStatus) : null;
        const Hx = Vx("accelerometer") && Vx("gyroscope");
        this.phoneBlocked = Dx() && !Hx, this.phone = Dx() && Hx ? new Xx(((xx, Ex, Hx) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(xx, Ex, "local", Hx)
        }), this.publishStatus) : null, rx.l.subscribe(cx.f, this.syncWithSettings), ox.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, cx.g)()), this.publishStatus()
        })), this.syncWithSettings((0, cx.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var xx, Ex, Hx, Kx;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (xx = null === (Ex = this.hid) || void 0 === Ex ? void 0 : Ex.getConnectedKinds()) && void 0 !== xx ? xx : [],
          phoneMotion: null !== (Hx = null === (Kx = this.phone) || void 0 === Kx ? void 0 : Kx.getState()) && void 0 !== Hx ? Hx : "off",
          padConnected: ox.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var xx;
        await (null === (xx = this.phone) || void 0 === xx ? void 0 : xx.requestPermission())
      }
      drainLookDelta() {
        const xx = performance.now();
        xx - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = xx;
        const Ex = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Hx = (0, cx.g)();
        return Hx.gyroAiming && (xx => {
          let {
            activation: Ex,
            isHeld: Hx,
            useButton: Kx,
            gyroButton: rx
          } = xx;
          return "always" === Ex || Hx("aiming" === Ex ? Kx : rx)
        })({
          activation: Hx.gyroActivation,
          isHeld: xx => fx.e.isButtonHeld(xx),
          useButton: (0, Bx.j)("use"),
          gyroButton: Hx.gyroButton
        }) ? ((xx, Ex) => ({
          Sy: -xx.yawDeg * Ex * px,
          Fy: -xx.pitchDeg * Ex * px
        }))(Ex, Hx.gyroSensitivity) : gx
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(xx, Ex) {
        this.feed(xx, Ex, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(xx, Ex, Hx, Kx) {
        this.source !== Kx && (this.processor.reset(), this.source = Kx);
        const rx = this.processor.process(xx, Ex, Hx);
        this.pendingYawDeg += rx.yawDeg, this.pendingPitchDeg += rx.pitchDeg
      }
    }
    let lx = null;
    const yx = () => (lx || (lx = new Ix), lx),
      Ux = () => {
        const [xx, Ex] = (0, Kx.useState)((() => yx().getStatus()));
        return (0, vx.g)(qx, Ex), (0, Kx.useEffect)((() => {
          Ex(yx().getStatus())
        }), []), xx
      }
  },
  11581: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => Gx,
      d: () => ax,
      f: () => fx,
      h: () => Kx,
      j: () => ox,
      k: () => cx,
      l: () => Tx,
      p: () => dx,
      r: () => Yx,
      v: () => tx,
      x: () => Rx
    });
    const Kx = xx => "dualShock4" === xx || "dualSense" === xx,
      rx = 1356,
      vx = 1406,
      Bx = [{
        vendorId: rx,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: rx,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: rx,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: rx,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: rx,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: vx,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: vx,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: vx,
        productId: 8199,
        kind: "joyConRight"
      }],
      ox = Bx.map((xx => {
        let {
          vendorId: Ex,
          productId: Hx
        } = xx;
        return {
          vendorId: Ex,
          productId: Hx
        }
      })),
      fx = (xx, Ex) => {
        var Hx, Kx;
        return null !== (Hx = null === (Kx = Bx.find((Hx => Hx.vendorId === xx && Hx.productId === Ex))) || void 0 === Kx ? void 0 : Kx.kind) && void 0 !== Hx ? Hx : null
      },
      cx = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Tx = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      px = 2e3 / 32767,
      hx = 1 / 8192,
      Px = 936 / 13371,
      Zx = (xx, Ex, Hx) => ({
        x: xx.getInt16(Ex, !0) * Hx,
        y: xx.getInt16(Ex + 2, !0) * Hx,
        z: xx.getInt16(Ex + 4, !0) * Hx
      }),
      jx = xx => 0 === xx.x && 0 === xx.y && 0 === xx.z,
      Yx = (xx, Ex, Hx) => null === Ex ? null : "dualShock4" === xx ? 16 * (Hx - Ex & 65535) / 3 / 1e6 : (Hx - Ex >>> 0) / 3 / 1e6,
      Sx = (xx, Ex) => "joyConRight" === Ex ? {
        x: xx.y,
        y: -xx.z,
        z: -xx.x
      } : {
        x: -xx.y,
        y: xx.z,
        z: -xx.x
      },
      dx = (xx, Ex, Hx, rx) => Kx(xx) ? ((xx, Ex, Hx, Kx) => {
        const rx = ((xx, Ex, Hx) => "dualShock4" === xx ? 1 === Ex && Hx >= 63 ? 0 : 17 === Ex && Hx >= 65 ? 2 : null : 1 === Ex && Hx >= 62 ? 0 : 49 === Ex && Hx >= 63 ? 1 : null)(xx, Ex, Hx.byteLength);
        if (null === rx) return null;
        if (2976 === Kx && 1 === Ex && 0 !== (4 & Hx.getUint8(30))) return null;
        const vx = rx + ("dualShock4" === xx ? 12 : 15),
          Bx = Zx(Hx, vx, px),
          ox = Zx(Hx, vx + 6, hx);
        return jx(Bx) && jx(ox) ? null : {
          readings: [{
            gyro: Bx,
            accel: ox
          }],
          dtSec: null,
          sensorClock: "dualShock4" === xx ? Hx.getUint16(rx + 9, !0) : Hx.getUint32(rx + 27, !0)
        }
      })(xx, Ex, Hx, rx) : ((xx, Ex, Hx) => {
        if (48 !== Ex && 49 !== Ex || Hx.byteLength < 48) return null;
        const Kx = [];
        for (let rx = 0; rx < 3; rx++) {
          const Ex = Zx(Hx, 12 + 12 * rx, 244e-6),
            vx = Zx(Hx, 18 + 12 * rx, Px);
          if (jx(vx) && jx(Ex)) return null;
          Kx.push({
            gyro: Sx(vx, xx),
            accel: Sx(Ex, xx)
          })
        }
        return {
          readings: Kx,
          dtSec: .005,
          sensorClock: null
        }
      })(xx, Ex, Hx),
      Gx = 1,
      ux = [0, 1, 64, 64, 0, 1, 64, 64],
      ax = (xx, Ex, Hx) => new Uint8Array([15 & xx, ...ux, Ex, ...Hx]),
      Rx = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      tx = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10879: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Ix,
      f: () => ex,
      h: () => Rx,
      l: () => Px.k,
      m: () => Ux,
      n: () => yx,
      o: () => tx,
      r: () => kx,
      v: () => Px.u,
      x: () => Px.z,
      z: () => mx,
      B: () => Px.E,
      C: () => Xx
    });
    var Kx = Hx(76),
      rx = Hx(25),
      vx = Hx(30),
      Bx = Hx(1766),
      ox = Hx(1513),
      fx = Hx(10859),
      cx = Hx(10887),
      Tx = Hx(10830),
      px = Hx(10817),
      hx = Hx(10895),
      Px = Hx(1722),
      Zx = Hx(10825),
      jx = Hx(11303),
      Yx = Hx(6268),
      Sx = Hx(771);
    class dx {
      constructor(xx) {
        this.deps = xx, this.pads = new Map
      }
      observe(xx, Ex, Hx) {
        if (!this.deps.touchOnly) return;
        const Kx = this.pads.get(Ex.id);
        "proven" !== Kx && Hx ? (this.pads.set(Ex.id, "proven"), void 0 !== Kx && this.deps.onReleased(Ex, xx, xx.timestampMs - Kx)) : void 0 === Kx && (this.pads.set(Ex.id, xx.timestampMs), this.deps.onHeld(Ex, xx)), this.deps.setMayHide("proven" === this.pads.get(Ex.id))
      }
    }
    const Gx = xx => xx.values.flatMap(((xx, Ex) => xx >= Zx.J ? [String(Ex)] : [])).join(",") || "none",
      ux = (xx, Ex, Kx, rx, vx) => {
        const Bx = (0, Px.f)(),
          ox = document.visibilityState,
          fx = document.hasFocus(),
          cx = "held" === xx ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Hx(5417))), Promise.resolve().then((() => Hx(1524))), Promise.resolve().then((() => Hx(799)))]).then((Hx => {
          let [{
            logControllerHudHoldToGtag: Tx
          }, {
            logClientLineFromEveryPage: px
          }, {
            siteUsed: hx
          }] = Hx;
          Tx(xx, Ex.family, null === vx ? void 0 : Math.round(vx / 1e3)), px(cx, ax(Ex, Kx, rx, vx, Bx, ox, fx, hx))
        }), (() => {}))
      },
      ax = (xx, Ex, Hx, Kx, rx, vx, Bx, ox) => {
        var fx;
        const cx = {
          pad_id: xx.id.slice(0, 120),
          pad_family: xx.family,
          pad_mapping: null !== (fx = null === Hx || void 0 === Hx ? void 0 : Hx.mapping) && void 0 !== fx ? fx : "unread",
          pad_axes: Hx ? String(Hx.axes.length) : "unread",
          pad_buttons: Hx ? String(Hx.buttons.length) : "unread",
          pressed: Gx(Ex),
          ms_since_touch: null === rx ? "none" : String(Math.round(Ex.timestampMs - rx)),
          visibility: vx,
          focused: String(Bx),
          site: ox
        };
        return null !== Kx && (cx.held_ms = String(Math.round(Kx))), cx
      };
    const Rx = xx => !xx.repeat && !(0, jx.c)(xx.key),
      tx = "PadHidesCursor";
    let Ax = !1;
    const bx = xx => {
        xx !== Ax && (Ax = xx, document.documentElement.classList.toggle(tx, xx))
      },
      Qx = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(xx) {
          let Ex = !1,
            Hx = !1;
          xx.values.forEach(((xx, Kx) => {
            const rx = xx >= (this.buttonsDown[Kx] ? Zx.N : Zx.J);
            rx && !this.buttonsDown[Kx] && (Ex = !0, Hx = !0), this.buttonsDown[Kx] = rx
          }));
          return [xx.leftStick, xx.rightStick].forEach(((xx, Kx) => {
            const rx = this.stickAnchors[Kx];
            Math.hypot(xx.x, xx.y) < (rx ? Zx.N : .3) ? this.stickAnchors[Kx] = null : (!rx || Math.hypot(xx.x - rx.x, xx.y - rx.y) >= .3) && (this.stickAnchors[Kx] = {
              x: xx.x,
              y: xx.y
            }, Ex = !0, Hx ||= !rx)
          })), Ex && (this.lastActivityMs = xx.timestampMs), this.onlyMovedOn = Ex && !Hx, Ex
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(xx) {
          return !(xx - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((xx => xx)) || this.stickAnchors.some((xx => null !== xx)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((xx => null !== xx))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      nx = (wx = () => px.g.getActiveGamepad(), new dx({
        touchOnly: "touchOnly" === (0, Sx.e)(),
        setMayHide: Px.y,
        onHeld: (xx, Ex) => {
          ux("held", xx, Ex, wx(), null)
        },
        onReleased: (xx, Ex, Hx) => {
          ux("released", xx, Ex, wx(), Hx)
        }
      }));
    var wx;
    let Dx = null,
      Fx = !1;
    const Xx = () => Fx;
    let qx = null,
      gx = !1,
      Vx = null;
    const Ix = () => Vx;
    let lx = !1;
    const yx = (xx, Ex) => {
        if (!Qx.observe(xx)) return !1;
        if (nx.observe(xx, Ex, Qx.isStickOffRest()), lx && Qx.wasOnlyMoveOn() && !(0, Px.k)()) return !1;
        lx = !1, Fx = !1;
        const Hx = !(0, Px.k)();
        return Hx && (Dx = xx, Vx = !Ax && gx && qx ? {
          ...qx
        } : null), gx = !1, (0, Px.u)("gamepad"), bx(!0), (0, hx.p)((0, fx.i)()), Hx
      },
      Ux = xx => !(0, Px.k)() || xx === Dx,
      kx = () => {
        Qx.reset()
      },
      Mx = () => {
        const xx = rx.d.get("activeInputDevice"),
          Ex = "gamepad" === xx ? px.g.getActivePad() : null;
        return {
          device: xx,
          inGame: (0, ox.r)(),
          padMovesMouse: null !== Ex && (0, Tx.e)(Ex.id)
        }
      },
      Jx = xx => {
        document.pointerLockElement ? qx = null : (qx ??= {
          x: 0,
          y: 0
        }, qx.x = xx.clientX, qx.y = xx.clientY)
      },
      ex = () => {
        const xx = new Yx.c,
          Ex = Ex => {
            xx.reset(), lx = !1, (0, Px.u)(Ex)
          },
          Hx = xx => {
            if (xx.isTrusted) {
              if (xx instanceof KeyboardEvent) {
                if ((0, Px.s)(xx), !Rx(xx)) return;
                Fx = !0
              }
              if (xx instanceof PointerEvent && "touch" === xx.pointerType) return qx = null, void Ex("touch");
              xx instanceof PointerEvent && (Jx(xx), gx = !0), ("pointerdown" !== xx.type || (xx => {
                let {
                  device: Ex,
                  inGame: Hx,
                  padMovesMouse: Kx
                } = xx;
                return !("gamepad" === Ex && Kx && Hx)
              })(Mx())) && Ex("keyboardMouse")
            }
          },
          Kx = xx => {
            xx.isTrusted && (qx = null, Ex("touch"))
          },
          Bx = xx => {
            xx.isTrusted && "touch" !== xx.pointerType && !xx.relatedTarget && (qx = null)
          },
          ox = Hx => {
            if (!Hx.isTrusted || "touch" === Hx.pointerType) return;
            Jx(Hx);
            const Kx = Hx.movementX || 0,
              vx = Hx.movementY || 0;
            if (0 === Kx && 0 === vx) return;
            if (gx = !0, bx(!1), "keyboardMouse" === rx.d.get("activeInputDevice")) return;
            const Bx = Qx.isHolding(Hx.timeStamp),
              ox = Mx(),
              fx = (xx => {
                let {
                  device: Ex,
                  inGame: Hx,
                  padMovesMouse: Kx,
                  padHolding: rx
                } = xx;
                return ("gamepad" !== Ex || !Kx) && "keyboardMouse" !== Ex && (Hx || !rx)
              })({
                ...ox,
                inGame: ox.inGame && (0, cx.h)(),
                padHolding: Bx
              });
            fx && xx.add(Kx, vx, Hx.timeStamp) && (Ex("keyboardMouse"), lx = Qx.isStickOffRest())
          },
          fx = xx => {
            bx("gamepad" === xx)
          },
          Tx = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Hx, Tx), window.addEventListener("pointerdown", Hx, Tx), window.addEventListener("wheel", Hx, Tx), window.addEventListener("touchstart", Kx, Tx), window.addEventListener("pointermove", ox, Tx), window.addEventListener("pointerout", Bx, Tx);
        const px = vx.l.subscribe("appManagerUpdated|activeInputDevice", fx);
        return fx(rx.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Hx, Tx), window.removeEventListener("pointerdown", Hx, Tx), window.removeEventListener("wheel", Hx, Tx), window.removeEventListener("touchstart", Kx, Tx), window.removeEventListener("pointermove", ox, Tx), window.removeEventListener("pointerout", Bx, Tx), qx = null, vx.l.unsubscribe(px), bx(!1)
        }
      },
      mx = () => {
        const [xx, Ex] = (0, Kx.useState)(fx.i);
        return (0, Bx.g)(fx.c, (() => {
          Ex((0, fx.i)())
        })), (0, Bx.g)(px.e, (() => {
          Ex((0, fx.i)())
        })), xx
      }
  },
  10861: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      e: () => rx
    });
    const Kx = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      rx = xx => Kx.includes(xx)
  },
  10887: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => cx,
      h: () => Tx,
      l: () => fx,
      n: () => ox
    });
    var Kx = Hx(25),
      rx = Hx(1987),
      vx = Hx(2192);
    const Bx = new Map,
      ox = (xx, Ex) => (Bx.has(xx) && console.warn(`Gameplay blocker "${xx}" registered twice; the newer one replaces it.`), Bx.set(xx, Ex), () => {
        Bx.get(xx) === Ex && Bx.delete(xx)
      }),
      fx = () => (0, vx.d)(document.activeElement),
      cx = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Ex, Hx] of Bx)
          if (!xx.includes(Ex) && Hx()) return Ex;
        return null
      },
      Tx = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Kx.d.get("gameState") && (!(0, rx.r)() && (!fx() && null === cx(xx)))
      }
  },
  10825: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => Dx,
      D: () => ux,
      E: () => Sx,
      H: () => Yx,
      I: () => cx,
      J: () => hx,
      N: () => Px,
      R: () => rx,
      V: () => Kx,
      Z: () => Rx,
      ab: () => nx,
      c: () => Xx,
      eb: () => Fx,
      g: () => wx,
      i: () => Tx,
      ib: () => ax,
      k: () => fx,
      l: () => ox,
      n: () => Ax,
      o: () => dx,
      p: () => tx,
      r: () => vx,
      u: () => px,
      x: () => Gx
    });
    const Kx = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      rx = Kx.length,
      vx = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(rx).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: xx
        }
      },
      Bx = Object.fromEntries(Kx.map(((xx, Ex) => [xx, Ex]))),
      ox = xx => Bx[xx],
      fx = function(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Kx = Math.hypot(xx.x, xx.y);
        if (Kx <= Ex) return {
          x: 0,
          y: 0
        };
        const rx = Math.min(1, (Kx - Ex) / Math.max(1e-4, Hx - Ex));
        return {
          x: xx.x / Kx * rx,
          y: xx.y / Kx * rx
        }
      },
      cx = ["exponential", "linear", "boost"],
      Tx = (xx, Ex) => {
        const Hx = Math.hypot(xx.x, xx.y);
        if (0 === Hx) return {
          x: 0,
          y: 0
        };
        const Kx = ((xx, Ex) => {
          const Hx = Math.max(0, Math.min(1, xx));
          return "linear" === Ex ? Hx : Hx * Hx
        })(Hx, Ex);
        return {
          x: xx.x / Hx * Kx,
          y: xx.y / Hx * Kx
        }
      },
      px = .5,
      hx = .3,
      Px = .2,
      Zx = ox("LT"),
      jx = ox("RT"),
      Yx = xx => xx === Zx || xx === jx,
      Sx = (xx, Ex) => {
        const Hx = ox(Ex);
        return Yx(Hx) ? xx[Hx] > .35 : xx[Hx] >= px
      },
      dx = (xx, Ex) => xx.map(((xx, Hx) => Yx(Hx) ? Ex[Hx] ? xx > .35 : xx >= .55 : xx >= px)),
      Gx = ["Up", "Down", "Left", "Right"],
      ux = xx => Gx.includes(xx),
      ax = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(xx.x, xx.y) < Ex ? null : Math.abs(xx.x) > Math.abs(xx.y) ? xx.x > 0 ? "Right" : "Left" : xx.y > 0 ? "Down" : "Up"
      },
      Rx = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      tx = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Ax = ["default", "slow", "off"],
      bx = 800,
      Qx = 250,
      nx = (xx, Ex) => "off" === Ex ? null : "slow" === Ex ? {
        initialDelayMs: Math.max(xx.initialDelayMs, bx),
        intervalMs: Math.max(xx.intervalMs, Qx)
      } : xx;
    class wx {
      constructor(xx) {
        this.readTiming = xx, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(xx, Ex) {
        return xx ? this.held ? !!(this.timing && Ex >= this.nextFireMs) && (this.nextFireMs = Ex + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Ex + (null !== (Hx = null === (Kx = this.timing) || void 0 === Kx ? void 0 : Kx.initialDelayMs) && void 0 !== Hx ? Hx : 0), !0) : (this.held = !1, !1);
        var Hx, Kx
      }
      reset() {
        this.held = !1
      }
    }
    const Dx = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Fx = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Xx {
      constructor(xx) {
        this.timer = xx, this.direction = null
      }
      update(xx, Ex) {
        return xx !== this.direction && (this.timer.reset(), this.direction = xx), this.timer.update(null !== xx, Ex) ? xx : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11360: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      e: () => vx
    });
    let Kx = -1 / 0;
    const rx = () => {
        Kx = performance.now()
      },
      vx = xx => performance.now() - Kx < xx
  },
  11310: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      f: () => vx
    });
    var Kx = Hx(10859),
      rx = Hx(10825);
    const vx = xx => (0, rx.ab)(xx, (0, Kx.g)().buttonRepeat),
      Bx = xx => new rx.g((() => vx(xx)))
  },
  10873: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx,
      d: () => vx,
      f: () => ox
    });
    var Kx = Hx(30),
      rx = Hx(10859);
    const vx = (xx, Ex) => "OpenShop" === xx ? "shop" === Ex : "OpenLobbyLeaderboard" !== xx || "leaderboard" === Ex;
    let Bx = !1;
    const ox = xx => {
        xx !== Bx && (Bx = xx, Kx.l.ap(rx.c, (0, rx.g)()))
      },
      fx = () => ((xx, Ex) => "shop" === xx && Ex ? "shop" : "leaderboard")((0, rx.g)().leaderboardButton, Bx)
  },
  10865: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      Ab: () => Ax,
      D: () => fx,
      E: () => ox,
      I: () => ax,
      M: () => hx,
      O: () => Px,
      Q: () => px,
      T: () => ux,
      W: () => cx,
      Z: () => Sx,
      _: () => Qx,
      bb: () => Gx,
      db: () => jx,
      e: () => gx,
      gb: () => Yx,
      h: () => Ix,
      ib: () => Zx,
      j: () => nx,
      m: () => Bx,
      mb: () => dx,
      nb: () => Fx,
      p: () => bx,
      qb: () => vx,
      sb: () => Rx,
      t: () => tx,
      u: () => Xx,
      w: () => qx,
      wb: () => Vx,
      z: () => Tx
    });
    var Kx = Hx(10854),
      rx = Hx(10825);
    const vx = {
        min: 25,
        max: 500,
        step: 5
      },
      Bx = {
        min: 25,
        max: 100,
        step: 5
      },
      ox = {
        min: 0,
        max: .4,
        step: .01
      },
      fx = {
        min: 25,
        max: 300,
        step: 5
      },
      cx = {
        min: .5,
        max: 6,
        step: .1
      },
      Tx = (xx, Ex) => {
        if (!Number.isFinite(xx)) return Ex.min;
        const Hx = Ex.min + Math.round((xx - Ex.min) / Ex.step) * Ex.step,
          Kx = Math.min(Ex.max, Math.max(Ex.min, Hx));
        return Math.round(1e3 * Kx) / 1e3
      },
      px = xx => `${Math.round(xx)}%`,
      hx = xx => px(100 * xx),
      Px = xx => `${xx.toFixed(1)}\xd7`,
      Zx = [{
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
      jx = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Yx = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Sx = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      dx = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Gx = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      ux = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      ax = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Rx = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      tx = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Ax = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      bx = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Qx = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      nx = {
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
      wx = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Dx = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Fx = Kx.g.map((xx => {
        let {
          group: Ex,
          actions: Hx
        } = xx;
        const Kx = Hx.map((xx => ({
          kind: "action",
          action: xx
        })));
        return {
          titleKey: wx[Ex],
          rows: "gameplay" === Ex ? [...Dx, ...Kx] : Kx
        }
      })),
      Xx = rx.V.filter((xx => "Home" !== xx)),
      qx = 1e4;
    class gx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = xx, this.openButton = Ex, this.accepts = Hx, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(xx, Ex) {
        var Hx;
        this.updateIgnored(xx, Ex);
        const Kx = Ex - (null !== (Hx = this.startMs) && void 0 !== Hx ? Hx : Ex) >= 250;
        for (const rx of Xx)
          if (rx !== this.cancelButton && Kx && !this.ignoredUntilMs.has(rx) && xx.wasPressed(rx) && this.accepts(rx)) return {
            kind: "bind",
            button: rx
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (xx.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Ex
        }
        return null === this.cancelDownAtMs ? null : xx.isHeld(this.cancelButton) && Ex - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : xx.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(xx) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (xx - this.cancelDownAtMs) / 700)
      }
      updateIgnored(xx, Ex) {
        if (null === this.startMs) {
          this.startMs = Ex;
          for (const Ex of Xx) xx.isDown(Ex) && this.ignoredUntilMs.set(Ex, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Ex + 250)
        }
        for (const [Hx, Kx] of this.ignoredUntilMs) {
          const rx = xx.isDown(Hx);
          Kx === 1 / 0 ? rx || Hx !== this.openButton ? rx || this.ignoredUntilMs.delete(Hx) : this.ignoredUntilMs.set(Hx, Ex + 250) : Ex >= Kx ? this.ignoredUntilMs.delete(Hx) : rx && this.ignoredUntilMs.set(Hx, 1 / 0)
        }
      }
    }
    const Vx = 6e3;
    class Ix {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(xx, Ex) {
        let {
          pressed: Hx,
          held: Kx
        } = xx;
        if (Hx) {
          const xx = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== xx && Ex - xx < 1500 ? [...this.pressesAtMs, Ex] : [Ex], this.pressesAtMs.length >= 3) return 1
        }
        return Kx ? (this.downAtMs ??= Ex, Math.min(1, (Ex - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11386: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Px,
      f: () => hx,
      i: () => rx.j,
      m: () => rx.l,
      p: () => rx.p,
      s: () => rx.t
    });
    var Kx = Hx(2922),
      rx = Hx(1497);
    const vx = xx => {
        const Ex = [];
        let Hx = xx;
        for (; Hx && Hx !== document.body;) {
          const xx = getComputedStyle(Hx).zIndex;
          "auto" !== xx && Ex.push(Number(xx) || 0), Hx = Hx.parentElement
        }
        return Ex.reverse()
      },
      Bx = (xx, Ex) => {
        const Hx = ((xx, Ex) => {
          const Hx = Math.max(xx.length, Ex.length);
          for (let vx = 0; vx < Hx; vx++) {
            var Kx, rx;
            const Hx = (null !== (Kx = xx[vx]) && void 0 !== Kx ? Kx : 0) - (null !== (rx = Ex[vx]) && void 0 !== rx ? rx : 0);
            if (0 !== Hx) return Hx
          }
          return 0
        })(vx(xx), vx(Ex));
        if (0 !== Hx) return Hx > 0;
        if (xx.contains(Ex)) return !1;
        if (Ex.contains(xx)) return !0;
        const Kx = xx.compareDocumentPosition(Ex);
        return !!(Kx & Node.DOCUMENT_POSITION_PRECEDING) || !(Kx & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      ox = (xx, Ex) => {
        var Hx;
        return null !== (Hx = Bx(xx.root, Ex.root)) && void 0 !== Hx ? Hx : xx.order > Ex.order
      },
      fx = (xx, Ex) => Ex.some((Ex => !Ex.contains(xx) && !xx.contains(Ex) && !0 === Bx(Ex, xx)));
    let cx = null,
      Tx = null,
      px = -1;
    const hx = () => {
        var xx;
        const Ex = null === (xx = document.timeline) || void 0 === xx ? void 0 : xx.currentTime,
          Hx = "number" === typeof Ex ? Ex : null;
        if (null !== Hx && Hx === Tx && px === (0, rx.e)()) return cx;
        let vx = null;
        const Bx = [],
          hx = [...document.querySelectorAll("[data-pad-covers]")].filter(Kx.r);
        for (const cx of (0, rx.g)()) {
          const xx = cx.getRoot(),
            Ex = !!xx && (0, Kx.r)(xx) && !fx(xx, hx);
          if (cx.shown && !Ex && Bx.push(cx), cx.shown = Ex, !xx || !Ex) continue;
          const Hx = {
            layer: cx,
            root: xx,
            order: cx.order
          };
          vx && !ox(Hx, vx) || (vx = Hx)
        }
        cx = vx, Tx = Hx, px = (0, rx.e)();
        for (const Kx of Bx)(0, rx.h)(Kx);
        return cx
      },
      Px = () => {
        const xx = hx();
        return !(null === xx || void 0 === xx || !xx.layer.close) && (xx.layer.close(), Tx = null, !0)
      }
  },
  11533: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(Ex * xx.length))]
    }

    function rx(xx) {
      return xx.toFixed(1)
    }
    Hx.d(Ex, {
      c: () => rx,
      f: () => Kx
    })
  },
  11399: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      e: () => rx
    });
    var Kx = Hx(30);
    const rx = "localBlockBroken";

    function vx() {
      return {
        onPlayerChangeBlock(xx, Ex, Hx, vx, Bx, ox) {
          "Air" === ox && Kx.l.ap(rx)
        }
      }
    }
  },
  11380: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx
    });
    var Kx = Hx(1443);

    function rx(xx, Ex) {
      var Hx, rx;
      try {
        const Hx = (0, Kx.c)();
        if ("function" === typeof Hx) {
          const Kx = new Hx(xx, Ex);
          if (Kx.type === xx) return Kx
        }
      } catch {}
      const vx = document.createEvent("Event");
      return vx.initEvent(xx, null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.bubbles) && void 0 !== Hx && Hx, null !== (rx = null === Ex || void 0 === Ex ? void 0 : Ex.cancelable) && void 0 !== rx && rx), vx
    }
  },
  10904: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10909: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10911: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10915: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10919: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10928: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10930: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10932: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10935: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10944: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10950: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10955: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10963: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10969: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10973: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10975: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10981: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10984: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10990: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10998: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  11002: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  11008: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  11015: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11021: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  11024: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  11029: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  11035: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  11037: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11043: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11048: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11054: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11057: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11060: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11062: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11064: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11066: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11073: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11079: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11084: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11091: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11094: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11102: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11106: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11109: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11114: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  11121: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11129: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11137: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11143: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11145: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11149: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11151: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11159: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11165: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11169: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11177: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11183: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11189: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11197: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11204: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11213: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11217: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11219: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11228: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11232: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11234: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11242: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11251: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11258: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11263: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11267: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11269: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11275: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11279: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11286: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11294: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);