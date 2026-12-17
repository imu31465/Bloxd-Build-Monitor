export const id = 38;
export const ids = [38];
export const modules = {
  12031: (OO, DO, MO) => {
    var TO = {
      "./nintendo/A.svg": 12037,
      "./nintendo/B.svg": 12040,
      "./nintendo/Down.svg": 12045,
      "./nintendo/Home.svg": 12054,
      "./nintendo/LB.svg": 12060,
      "./nintendo/LS.svg": 12063,
      "./nintendo/LT.svg": 12065,
      "./nintendo/Left.svg": 12071,
      "./nintendo/LeftStick.svg": 12077,
      "./nintendo/Menu.svg": 12086,
      "./nintendo/RB.svg": 12091,
      "./nintendo/RS.svg": 12094,
      "./nintendo/RT.svg": 12100,
      "./nintendo/Right.svg": 12102,
      "./nintendo/RightStick.svg": 12110,
      "./nintendo/Up.svg": 12119,
      "./nintendo/View.svg": 12123,
      "./nintendo/X.svg": 12130,
      "./nintendo/Y.svg": 12135,
      "./playstation/A.svg": 12140,
      "./playstation/B.svg": 12146,
      "./playstation/Down.svg": 12154,
      "./playstation/Home.svg": 12156,
      "./playstation/LB.svg": 12164,
      "./playstation/LS.svg": 12172,
      "./playstation/LT.svg": 12178,
      "./playstation/Left.svg": 12183,
      "./playstation/LeftStick.svg": 12185,
      "./playstation/Menu.svg": 12188,
      "./playstation/RB.svg": 12195,
      "./playstation/RS.svg": 12201,
      "./playstation/RT.svg": 12207,
      "./playstation/Right.svg": 12212,
      "./playstation/RightStick.svg": 12221,
      "./playstation/Up.svg": 12226,
      "./playstation/View.svg": 12234,
      "./playstation/X.svg": 12237,
      "./playstation/Y.svg": 12245,
      "./steamdeck/A.svg": 12250,
      "./steamdeck/B.svg": 12252,
      "./steamdeck/Down.svg": 12260,
      "./steamdeck/Home.svg": 12262,
      "./steamdeck/LB.svg": 12268,
      "./steamdeck/LS.svg": 12277,
      "./steamdeck/LT.svg": 12280,
      "./steamdeck/Left.svg": 12289,
      "./steamdeck/LeftStick.svg": 12296,
      "./steamdeck/Menu.svg": 12302,
      "./steamdeck/RB.svg": 12310,
      "./steamdeck/RS.svg": 12312,
      "./steamdeck/RT.svg": 12321,
      "./steamdeck/Right.svg": 12329,
      "./steamdeck/RightStick.svg": 12336,
      "./steamdeck/Up.svg": 12341,
      "./steamdeck/View.svg": 12345,
      "./steamdeck/X.svg": 12352,
      "./steamdeck/Y.svg": 12358,
      "./xbox/A.svg": 12367,
      "./xbox/B.svg": 12370,
      "./xbox/Down.svg": 12373,
      "./xbox/Home.svg": 12381,
      "./xbox/LB.svg": 12389,
      "./xbox/LS.svg": 12391,
      "./xbox/LT.svg": 12396,
      "./xbox/Left.svg": 12402,
      "./xbox/LeftStick.svg": 12407,
      "./xbox/Menu.svg": 12415,
      "./xbox/RB.svg": 12418,
      "./xbox/RS.svg": 12422,
      "./xbox/RT.svg": 12427,
      "./xbox/Right.svg": 12435,
      "./xbox/RightStick.svg": 12441,
      "./xbox/Up.svg": 12443,
      "./xbox/View.svg": 12446,
      "./xbox/X.svg": 12450,
      "./xbox/Y.svg": 12453
    };

    function SO(OO) {
      var DO = HO(OO);
      return MO(DO)
    }

    function HO(OO) {
      if (!MO.o(TO, OO)) {
        var DO = new Error("Cannot find module '" + OO + "'");
        throw DO.code = "MODULE_NOT_FOUND", DO
      }
      return TO[OO]
    }
    SO.keys = function() {
      return Object.keys(TO)
    }, SO.resolve = HO, OO.exports = SO, SO.id = 12031
  },
  12559: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => HO,
      h: () => IO,
      k: () => kO
    });
    var TO = MO(2627);

    function SO() {
      var OO, DO;
      return null !== (OO = null === (DO = TO.c.get("_spectatorHud")) || void 0 === DO ? void 0 : DO.watchingId) && void 0 !== OO ? OO : null
    }

    function HO() {
      return null !== SO()
    }

    function IO(OO) {
      return function() {
        HO() || OO(...arguments)
      }
    }

    function uO(OO, DO) {
      if (null === OO || void 0 === OO) return !1;
      const MO = SO();
      return null === MO ? DO(OO) : `${OO}` === `${MO}`
    }

    function kO(OO) {
      let DO = SO();
      return TO.c.subscribe("_spectatorHud", (() => {
        const MO = SO();
        MO !== DO && (DO = MO, OO(MO))
      }))
    }
  },
  11986: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      f: () => SO,
      i: () => HO,
      j: () => gO,
      m: () => LO,
      o: () => aO,
      p: () => uO,
      t: () => TO,
      w: () => zO,
      y: () => EO
    });
    const TO = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      SO = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: TO
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      HO = {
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
      IO = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      uO = OO => {
        var DO;
        return null !== (DO = IO.find((DO => DO.includes(OO)))) && void 0 !== DO ? DO : [OO]
      },
      kO = Object.fromEntries(SO.flatMap((OO => {
        let {
          group: DO,
          actions: MO
        } = OO;
        return MO.map((OO => [OO, DO]))
      }))),
      aO = OO => kO[OO],
      QO = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      LO = OO => {
        var DO;
        return [aO(OO), ...null !== (DO = QO[OO]) && void 0 !== DO ? DO : []]
      },
      gO = new Set(["menu", "inventory", "keyboard"]),
      zO = {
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
      EO = new Set(["forward", "backward", "left", "right"])
  },
  11978: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => sO,
      C: () => wO,
      D: () => RO,
      G: () => QO,
      K: () => AO,
      N: () => yO,
      d: () => pO,
      e: () => ZO,
      i: () => gO,
      m: () => zO,
      p: () => YO,
      r: () => eO,
      t: () => jO,
      u: () => CO,
      y: () => iO
    });
    var TO = MO(11986),
      SO = MO(11992),
      HO = MO(11950),
      IO = MO(12005);
    const uO = OO => {
        var DO, MO;
        return null !== (DO = null === (MO = TO.e.find((DO => {
          let [MO] = DO;
          return MO === OO
        }))) || void 0 === MO ? void 0 : MO[1]) && void 0 !== DO ? DO : OO
      },
      kO = (OO, DO) => {
        var MO;
        const SO = uO(DO);
        return null !== (MO = OO[SO]) && void 0 !== MO ? MO : TO.i[SO]
      },
      aO = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((OO => {
        let [DO, MO] = OO;
        return [
          [DO, MO],
          [MO, DO]
        ]
      }))),
      QO = (OO, DO) => null !== OO && void 0 !== OO ? OO : "nintendo" === DO,
      LO = OO => QO((0, SO.i)().swapConfirmBack, (0, SO.k)()) && aO.get(OO) || OO,
      gO = OO => kO((0, SO.i)().bindings, LO(OO)),
      zO = OO => TO.i[uO(LO(OO))],
      EO = Object.keys(TO.i),
      PO = OO => "gameplay" === (0, TO.o)(OO) ? ["gameplay"] : (0, TO.m)(OO),
      xO = (OO, DO) => {
        const MO = PO(DO);
        return PO(OO).some((OO => MO.includes(OO)))
      },
      XO = (OO, DO, MO) => {
        const SO = kO(OO, DO),
          IO = new Set((0, TO.p)(DO)),
          aO = [...IO];
        for (let TO = aO.pop(); TO; TO = aO.pop())
          for (const DO of EO) {
            const HO = kO(OO, DO);
            IO.has(DO) || HO !== MO && HO !== SO || !xO(TO, DO) || (IO.add(DO), aO.push(DO))
          }
        const QO = {
          ...OO
        };
        for (const LO of IO) {
          const DO = kO(OO, LO) === SO ? MO : SO,
            IO = (0, TO.m)(LO).some((OO => TO.j.has(OO)));
          if ((0, HO.D)(DO) && IO) return null;
          QO[uO(LO)] = DO
        }
        for (const HO of Object.keys(QO)) QO[HO] === TO.i[HO] && delete QO[HO];
        return QO
      },
      pO = (OO, DO) => null !== XO((0, SO.i)().bindings, LO(OO), DO),
      wO = (OO, DO) => {
        if (gO(OO) === DO) return !0;
        const MO = XO((0, SO.i)().bindings, LO(OO), DO);
        return !!MO && ((0, SO.l)({
          bindings: MO
        }), !0)
      },
      CO = (OO, DO) => {
        const MO = (0, TO.p)(DO);
        return EO.filter((DO => uO(DO) === DO && !MO.includes(DO) && kO(OO, LO(DO)) !== gO(DO)))
      },
      ZO = ["southpaw", "triggersSwapped"],
      KO = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      UO = OO => Object.keys(KO[OO]),
      sO = (OO, DO) => "southpaw" === OO ? DO.swapSticks : UO(OO).every((MO => kO(DO.bindings, MO) === KO[OO][MO])),
      AO = (OO, DO) => {
        const MO = (0, SO.i)();
        let HO = MO.bindings;
        for (const SO of UO(OO)) {
          const MO = DO ? KO[OO][SO] : TO.i[SO];
          if (HO = XO(HO, SO, MO), !HO) return !1
        }
        return (0, SO.l)({
          swapSticks: "southpaw" === OO ? DO : MO.swapSticks,
          bindings: HO
        }), !0
      },
      RO = () => {
        (0, SO.l)({
          swapSticks: !1,
          bindings: {}
        })
      },
      jO = () => (0, SO.i)().swapSticks ? "RightStick" : "LeftStick",
      eO = () => (0, SO.i)().swapSticks ? "LeftStick" : "RightStick",
      yO = OO => (0, SO.i)().swapSticks && (0, HO.D)(OO),
      iO = OO => yO(OO) ? jO() : eO(),
      YO = OO => {
        if (TO.y.has(OO)) return jO();
        const DO = TO.w[OO];
        return DO && ("leaderboard" !== DO || (0, IO.g)(OO, (0, IO.e)())) ? gO(DO) : null
      }
  },
  11938: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      ControllerCategory: () => xu,
      ControllerGlyph: () => wS,
      ControllerRoot: () => PI,
      PadLobbyShortcuts: () => WI,
      PadSneakChip: () => KI,
      PadTooltip: () => sI,
      attachPressToContinue: () => cI,
      getBoundButton: () => QO.i,
      getControllerSettings: () => gO.i,
      getGlyphForNoaAction: () => QO.p,
      getInventoryCursorState: () => pu,
      getMenuShortcutButton: () => VM,
      getPadGlyphIconName: () => wI,
      getPadGlyphIconUrl: () => CI,
      getPadRepeatTiming: () => PO.d,
      handOverPadFocus: () => Cu,
      hasActivePad: () => Xu,
      isPadSteppingSlots: () => wu
    });
    const TO = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var SO = MO(1489),
      HO = MO(1873),
      IO = MO(11945),
      uO = MO(80),
      kO = MO(13),
      aO = MO(18),
      QO = MO(11978),
      LO = MO(12010),
      gO = MO(11992),
      zO = MO(12019),
      EO = MO(11950),
      PO = MO(12461),
      xO = MO(12465),
      XO = MO(2222);
    const pO = (OO, DO, MO) => Math.max(DO, Math.min(MO, OO)),
      wO = OO => Math.min(OO.width, OO.height) / 720,
      CO = OO => Math.max(.15, OO);
    class ZO {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(OO, DO) {
        const MO = Math.hypot(OO.x, OO.y) >= (OO => Math.max(.3, OO))(DO);
        return this.locked ? (this.locked = MO, !1) : MO
      }
    }
    const KO = (OO, DO) => {
        const MO = pO(DO.dtMs, 0, 100),
          TO = MO / 1e3,
          SO = wO(DO.viewport) * (DO.cursorSpeedPercent / 100),
          HO = (0, EO.k)(DO.stick, CO(DO.moveDeadzone)),
          IO = Math.hypot(HO.x, HO.y),
          uO = ((OO, DO, MO) => {
            if (DO < .3) return 0;
            const TO = MO / 350;
            return DO >= .85 ? Math.min(1, OO + TO) : Math.max(0, OO - TO)
          })(OO.speedRamp, IO, MO);
        let kO = OO.x,
          aO = OO.y;
        if (IO > 0) {
          const OO = .45 + .55 * uO,
            MO = DO.context.overInteractive ? .45 : 1,
            QO = 1400 * (OO => {
              const DO = pO(OO, 0, 1);
              return .3 * DO + .7 * DO * DO
            })(IO) * SO * OO * MO;
          kO += HO.x / IO * QO * TO, aO += HO.y / IO * QO * TO
        }
        const QO = Math.hypot(DO.dpad.x, DO.dpad.y);
        if (QO > 0) {
          const OO = 500 * SO;
          kO += DO.dpad.x / QO * OO * TO, aO += DO.dpad.y / QO * OO * TO
        }
        const LO = DO.context.magnetTarget;
        if (LO && IO < .3 && 0 === QO) {
          const OO = ((OO, DO, MO, TO, SO) => {
            const HO = DO.x - OO.x,
              IO = DO.y - OO.y,
              uO = Math.hypot(HO, IO);
            if (0 === uO) return {
              x: 0,
              y: 0
            };
            const kO = Math.min(uO, SO * (1 - TO / .3));
            let aO = HO / uO * kO,
              QO = IO / uO * kO;
            if (TO > 0) {
              const OO = MO.x / TO,
                DO = MO.y / TO,
                SO = aO * OO + QO * DO;
              SO < 0 && (aO -= SO * OO, QO -= SO * DO)
            }
            return {
              x: aO,
              y: QO
            }
          })({
            x: kO,
            y: aO
          }, LO, HO, IO, 120 * wO(DO.viewport) * TO);
          kO += OO.x, aO += OO.y
        }
        return {
          x: pO(kO, 0, Math.max(0, DO.viewport.width - 1)),
          y: pO(aO, 0, Math.max(0, DO.viewport.height - 1)),
          speedRamp: uO
        }
      },
      UO = OO => {
        const DO = (0, EO.k)(OO, .2);
        return 0 !== DO.x || 0 !== DO.y
      },
      sO = (OO, DO) => {
        const MO = (0, EO.k)(OO, .2),
          TO = Math.hypot(MO.x, MO.y);
        if (0 === TO) return {
          x: 0,
          y: 0
        };
        const SO = TO * TO * 1600,
          HO = pO(DO, 0, 100) / 1e3;
        return {
          x: MO.x / TO * SO * HO,
          y: MO.y / TO * SO * HO
        }
      },
      AO = (OO, DO) => "y" === DO ? OO.scrollHeight > OO.clientHeight + 1 : OO.scrollWidth > OO.clientWidth + 1,
      RO = (OO, DO) => {
        if (!AO(OO, DO)) return !1;
        const MO = getComputedStyle(OO),
          TO = "y" === DO ? MO.overflowY : MO.overflowX;
        return "auto" === TO || "scroll" === TO
      },
      jO = (OO, DO, MO) => {
        for (let HO = OO instanceof HTMLElement ? OO : null !== (TO = null === OO || void 0 === OO ? void 0 : OO.parentElement) && void 0 !== TO ? TO : null; HO; HO = HO.parentElement) {
          var TO;
          if (RO(HO, DO)) return HO;
          if (HO === MO) return null
        }
        if (MO) return null;
        const SO = document.scrollingElement;
        return SO instanceof HTMLElement && AO(SO, DO) ? SO : null
      },
      eO = new WeakMap,
      yO = (OO, DO) => {
        const MO = performance.now(),
          TO = eO.get(OO);
        if (TO && TO.axis === DO && MO - TO.atMs < 500 && (!TO.container || TO.container.isConnected)) return TO.container;
        const SO = iO(OO, DO);
        return eO.set(OO, {
          axis: DO,
          atMs: MO,
          container: SO
        }), SO
      },
      iO = (OO, DO) => {
        let MO = RO(OO, DO) ? OO : null,
          TO = MO ? MO.clientWidth * MO.clientHeight : 0;
        for (const SO of OO.querySelectorAll("*")) {
          const OO = SO.clientWidth * SO.clientHeight;
          OO > TO && RO(SO, DO) && (MO = SO, TO = OO)
        }
        return MO
      },
      YO = (OO, DO, MO) => "y" === DO ? MO < 0 ? OO.scrollTop > 0 : OO.scrollTop + OO.clientHeight < OO.scrollHeight - 1 : MO < 0 ? OO.scrollLeft > 0 : OO.scrollLeft + OO.clientWidth < OO.scrollWidth - 1,
      WO = (OO, DO, MO) => {
        "y" === DO ? OO.scrollBy({
          top: MO,
          behavior: "instant"
        }) : OO.scrollBy({
          left: MO,
          behavior: "instant"
        })
      },
      fO = OO => {
        if (!OO || OO === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const DO = OO.getBoundingClientRect(),
          MO = Math.max(0, DO.left),
          TO = Math.max(0, DO.top);
        return new DOMRect(MO, TO, Math.min(window.innerWidth, DO.right) - MO, Math.min(window.innerHeight, DO.bottom) - TO)
      },
      NO = (OO, DO) => OO.left < DO.right && DO.left < OO.right && OO.top < DO.bottom && DO.top < OO.bottom;
    var lO = MO(63),
      dO = MO(1348),
      qO = MO.n(dO),
      hO = MO(1386);
    let rO = 0,
      cO = !1;
    class JO {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(OO) {
        this.element = OO, this.shownKey = "", this.gap = null
      }
      show(OO) {
        const DO = this.element;
        if (!DO) return;
        const MO = OO ? this.keepOnScreen(DO, OO) : null,
          TO = MO ? `${MO.left},${MO.top},${MO.width},${MO.height}` : "";
        if (TO === this.shownKey) return;
        const SO = "" === this.shownKey;
        this.shownKey = TO, DO.classList.toggle("Visible", null !== MO), MO && (DO.classList.toggle("Snap", SO), DO.style.width = `${MO.width}px`, DO.style.height = `${MO.height}px`, DO.style.transform = `translate(${MO.left}px, ${MO.top}px)`, SO && (DO.offsetWidth, DO.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(OO, DO) {
        var MO;
        const TO = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!cO){cO=!0;const OO=document.createElement("div");OO.setAttribute("aria-hidden","true"),OO.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(OO),new ResizeObserver((()=>{rO++})).observe(OO)}return String(rO)})()}`;
        (null === (MO = this.gap) || void 0 === MO ? void 0 : MO.key) !== TO && (this.gap = {
          px: parseFloat(getComputedStyle(OO).paddingLeft) || 0,
          key: TO
        });
        const SO = this.gap.px + 2,
          HO = Math.max(DO.left, SO),
          IO = Math.max(DO.top, SO),
          uO = Math.min(DO.left + DO.width, window.innerWidth - SO),
          kO = Math.min(DO.top + DO.height, window.innerHeight - SO);
        return uO <= HO || kO <= IO ? DO : {
          left: HO,
          top: IO,
          width: uO - HO,
          height: kO - IO
        }
      }
    }
    const BO = OO => {
      let {
        placer: DO,
        className: MO
      } = OO;
      const TO = (0, lO.useCallback)((OO => {
        DO.setElement(OO)
      }), [DO]);
      return (0, hO.jsx)("div", {
        ref: TO,
        className: qO()("PadReticle", MO),
        "aria-hidden": !0
      })
    };
    var mO = MO(12472);
    const FO = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const tO = new class {
      constructor() {
        this.state = FO, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(OO) {
        if (DO = this.state, MO = OO, (DO.visible || MO.visible) && (DO.visible !== MO.visible || DO.x !== MO.x || DO.y !== MO.y || DO.pressed !== MO.pressed)) {
          var DO, MO;
          this.state = OO;
          for (const DO of this.listeners) DO(OO)
        }
      }
      hide() {
        this.set(FO)
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    };
    var oO = MO(12484);
    const vO = (OO, DO) => {
        let {
          kind: MO,
          holding: TO,
          hasPress: SO,
          hasBack: HO,
          slotHasItem: IO
        } = DO;
        switch (OO) {
          case "primary":
            return "slot" === MO ? "slotPrimary" : "recipe" === MO || "button" === MO ? SO ? "pressPrimary" : "click" : "textField" === MO ? "openKeyboard" : null;
          case "secondary":
            return "slot" === MO ? "slotSecondary" : "button" !== MO && "recipe" !== MO || !SO ? null : "pressSecondary";
          case "quickMove":
            return "slot" === MO && IO ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === MO && IO && !TO ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return TO ? "cancel" : HO ? "pressBack" : "close"
        }
      },
      VO = OO => {
        const DO = [];
        if (OO.hotbarPicking) return DO.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), DO.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), DO;
        if (OO.holding) "slot" === OO.kind ? (DO.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), DO.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === OO.kind && DO.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), DO.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), DO.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), OO.openButtonCloses && DO.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var MO;
          "slot" === OO.kind && OO.slotHasItem ? (DO.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), DO.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), DO.push({
            actions: ["inventoryQuickMove"],
            labelKey: OO.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), DO.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), DO.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== OO.kind && "recipe" !== OO.kind || !OO.pressHints ? "button" === OO.kind || "recipe" === OO.kind ? DO.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === OO.kind && DO.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (OO.pressHints.primary && DO.push({
            actions: ["inventoryPrimary"],
            labelKey: OO.pressHints.primary
          }), OO.pressHints.secondary && DO.push({
            actions: ["inventorySecondary"],
            labelKey: OO.pressHints.secondary
          }));
          const TO = null === (MO = OO.pressHints) || void 0 === MO ? void 0 : MO.back;
          TO && DO.push({
            actions: ["inventoryClose"],
            labelKey: TO
          });
          const SO = [];
          OO.openButtonCloses && SO.push("inventory"), TO || SO.push("inventoryClose"), SO.length > 0 && DO.push({
            actions: SO,
            labelKey: "inventoryClose"
          })
        }
        return DO.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), OO.hasCategories ? DO.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : OO.hasList && DO.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), DO
      };
    var bO = MO(12493),
      GO = MO(3137);
    class nO {
      constructor(OO) {
        this.probes = OO, this.byContainer = new Map, this.byParent = new Map
      }
      find(OO, DO) {
        const MO = jO(OO, "y", DO);
        if (!MO) return null;
        let TO = this.byContainer.get(MO);
        return TO || (this.probes.push({
          element: MO,
          rect: TD(MO.getBoundingClientRect())
        }), TO = {
          container: MO,
          box: fO(MO),
          group: MD(MO)
        }, this.byContainer.set(MO, TO)), TO
      }
      findForParent(OO, DO) {
        let MO = this.byParent.get(OO);
        return void 0 === MO && (MO = this.find(OO, DO), this.byParent.set(OO, MO)), MO
      }
    }
    const OD = new WeakMap;
    let DD = 0;
    const MD = OO => {
        let DO = OD.get(OO);
        return DO || (DO = "el:" + DD++, OD.set(OO, DO)), DO
      },
      TD = OO => ({
        left: OO.left,
        top: OO.top,
        width: OO.width,
        height: OO.height
      }),
      SD = OO => OO.width > 0 && OO.height > 0,
      HD = (OO, DO) => SD(OO) && OO.left + OO.width > 0 && OO.top + OO.height > 0 && OO.left < DO.width && OO.top < DO.height,
      ID = (OO, DO, MO) => {
        const TO = OO.top + OO.height / 2;
        return HD(OO, DO) && (!MO || TO >= MO.top && TO <= MO.bottom)
      },
      uD = OO => ({
        x: OO.left + OO.width / 2,
        y: OO.top + OO.height / 2
      }),
      kD = (OO, DO, MO) => OO < 0 ? MO >= 0 ? 0 : DO - 1 : ((OO + MO) % DO + DO) % DO,
      aD = OO => "Left" === OO || "Right" === OO,
      QD = (OO, DO, MO) => {
        const TO = aD(MO),
          SO = TO ? OO.top : OO.left,
          HO = TO ? OO.height : OO.width,
          IO = TO ? DO.top : DO.left,
          uO = TO ? DO.height : DO.width,
          kO = Math.max(0, Math.max(IO - (SO + HO), SO - (IO + uO)));
        return HO > 1.5 * uO ? {
          gap: kO,
          offset: Math.max(0, IO - SO) + .1 * Math.max(0, SO - IO)
        } : {
          gap: kO,
          offset: Math.abs(IO + uO / 2 - (SO + HO / 2))
        }
      },
      LD = (OO, DO, MO) => {
        const TO = ((OO, DO, MO) => {
          const TO = uD(OO),
            SO = uD(DO),
            HO = aD(MO) ? Math.min(OO.width, DO.width) / 4 : Math.min(OO.height, DO.height) / 4;
          switch (MO) {
            case "Right":
              return SO.x - TO.x >= HO ? Math.max(0, DO.left - (OO.left + OO.width)) : null;
            case "Left":
              return TO.x - SO.x >= HO ? Math.max(0, OO.left - (DO.left + DO.width)) : null;
            case "Down":
              return SO.y - TO.y >= HO ? Math.max(0, DO.top - (OO.top + OO.height)) : null;
            case "Up":
              return TO.y - SO.y >= HO ? Math.max(0, OO.top - (DO.top + DO.height)) : null
          }
        })(OO, DO, MO);
        if (null === TO) return null;
        const SO = QD(OO, DO, MO);
        return TO + 3 * SO.gap + .5 * SO.offset
      },
      gD = (OO, DO) => DO.visible || null !== DO.scrollGroup && DO.scrollGroup === OO.scrollGroup,
      zD = (OO, DO, MO, TO) => {
        let SO = null,
          HO = 1 / 0;
        for (const IO of DO) {
          if (IO.key === OO.key || !gD(OO, IO) || !TO(IO)) continue;
          const DO = LD(OO.rect, IO.rect, MO);
          null !== DO && DO < HO && (SO = IO, HO = DO)
        }
        return SO
      },
      ED = (OO, DO, MO) => {
        const TO = zD(OO, DO, MO, (() => !0));
        if (!TO || aD(MO) || null === OO.scrollGroup || TO.scrollGroup === OO.scrollGroup) return TO;
        const SO = zD(OO, DO, MO, (DO => 0 === QD(OO.rect, DO.rect, MO).gap));
        return null !== SO && void 0 !== SO ? SO : TO
      },
      PD = (OO, DO, MO) => {
        let TO = null,
          SO = 1 / 0;
        for (const HO of DO) {
          if (!HO.visible || MO && !MO(HO)) continue;
          const DO = uD(HO.rect),
            IO = Math.hypot(DO.x - OO.x, DO.y - OO.y);
          IO < SO && (TO = HO, SO = IO)
        }
        return TO
      },
      xD = OO => {
        const {
          rect: DO,
          clip: MO
        } = OO;
        if (!MO) return DO;
        const TO = Math.max(DO.left, MO.left),
          SO = Math.max(DO.top, MO.top);
        return {
          left: TO,
          top: SO,
          width: Math.min(DO.left + DO.width, MO.left + MO.width) - TO,
          height: Math.min(DO.top + DO.height, MO.top + MO.height) - SO
        }
      },
      XD = (OO, DO) => DO.x >= OO.left && DO.x < OO.left + OO.width && DO.y >= OO.top && DO.y < OO.top + OO.height,
      pD = (OO, DO) => {
        let MO = null,
          TO = 1 / 0;
        for (const SO of DO) {
          const DO = xD(SO);
          (SO.visible || SO.clip) && XD(DO, OO) && (DO.width * DO.height < TO && (MO = SO, TO = DO.width * DO.height))
        }
        return MO
      },
      wD = OO => {
        let DO = null;
        for (const MO of OO) {
          if (!MO.visible) continue;
          if (!DO) {
            DO = MO;
            continue
          }
          const OO = Math.min(DO.rect.height, MO.rect.height) / 2,
            TO = MO.rect.top - DO.rect.top;
          (TO < -OO || Math.abs(TO) <= OO && MO.rect.left < DO.rect.left) && (DO = MO)
        }
        return DO
      },
      CD = (OO, DO, MO, TO, SO) => {
        const HO = SO % DO,
          IO = Math.floor(SO / DO);
        return {
          left: OO.left + HO * MO,
          top: OO.top + IO * TO,
          width: OO.width,
          height: OO.height
        }
      },
      ZD = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      KD = ".LazyLoadedItemWrapper",
      UD = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      sD = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      AD = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      RD = OO => OO.hasAttribute("data-inven-idx") ? "slot" : OO.hasAttribute("data-recipe-key") ? "recipe" : OO.hasAttribute("data-craft-ingredient") || (0, GO.w)(OO) ? "info" : (0, mO.O)(OO) ? "textField" : "button",
      jD = (OO, DO) => "slot" === DO ? Number(OO.getAttribute("data-inven-idx")) : null,
      eD = OO => OO.matches(KD) ? OO.querySelector(UD) : OO,
      yD = OO => {
        var DO, MO;
        return {
          element: OO,
          recipe: null !== (DO = OO && (null === (MO = eD(OO)) || void 0 === MO ? void 0 : MO.getAttribute("data-recipe-key"))) && void 0 !== DO ? DO : null
        }
      },
      iD = OO => {
        const DO = eD(OO);
        if (!DO) return {
          kind: "pending",
          idx: null
        };
        const MO = RD(DO);
        return {
          kind: MO,
          idx: jD(DO, MO)
        }
      },
      YD = OO => {
        const DO = [];
        for (const [MO, TO] of sD) {
          OO.matches(TO) && DO.push([MO, OO]);
          for (const SO of OO.querySelectorAll(TO)) DO.push([MO, SO])
        }
        return DO
      },
      WD = (OO, DO) => {
        for (const [MO, TO] of OO)
          if (TO.contains(DO)) return MO;
        return "other"
      },
      fD = (OO, DO, MO, TO, SO, HO, IO, uO) => {
        var kO;
        const aO = OO.children,
          QO = TD(aO[0].getBoundingClientRect()),
          LO = [{
            element: aO[0],
            rect: QO
          }];
        if (HO.push(LO[0]), 0 === QO.width || 0 === QO.height) return;
        let gO = 1;
        for (; gO < aO.length && Math.abs(aO[gO].getBoundingClientRect().top - QO.top) < 1;) gO++;
        const zO = OO => {
            const DO = {
              element: aO[OO],
              rect: TD(aO[OO].getBoundingClientRect())
            };
            return HO.push(DO), LO.push(DO), DO.rect
          },
          EO = gO > 1 ? zO(1).left - QO.left : QO.width,
          PO = aO.length > gO ? zO(gO).top - QO.top : QO.height,
          xO = IO.find(OO, DO);
        let XO = null;
        if (xO) {
          var pO;
          const {
            container: OO,
            box: DO
          } = xO;
          XO = null !== (pO = uO.get(OO)) && void 0 !== pO ? pO : null, XO || (XO = {
            top: OO.scrollTop,
            left: OO.scrollLeft,
            box: DO,
            viewport: TO,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, uO.set(OO, XO)), XO.probes.push(...LO)
        }
        const wO = SO.length;
        for (let UO = 0; UO < aO.length; UO++) {
          var CO, ZO, KO;
          const OO = aO[UO],
            DO = CD(QO, gO, EO, PO, UO),
            HO = OO.firstElementChild ? OO.querySelector(UD) : null,
            IO = HO ? RD(HO) : "pending";
          SO.push({
            key: MD(OO),
            rect: DO,
            panel: MO,
            scrollGroup: null !== (CO = null === xO || void 0 === xO ? void 0 : xO.group) && void 0 !== CO ? CO : null,
            visible: ID(DO, TO, null === xO || void 0 === xO ? void 0 : xO.box),
            clip: null !== (ZO = null === xO || void 0 === xO ? void 0 : xO.box) && void 0 !== ZO ? ZO : null,
            element: OO,
            kind: IO,
            idx: HO ? jD(HO, IO) : null,
            scrollContainer: null !== (KO = null === xO || void 0 === xO ? void 0 : xO.container) && void 0 !== KO ? KO : null
          })
        }
        null === (kO = XO) || void 0 === kO || kO.targets.push(...SO.slice(wO))
      },
      ND = OO => OO instanceof Element && null !== OO.closest(KD),
      lD = OO => null !== OO.scrollContainer && ND(OO.element);
    class dD {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(OO, DO, MO, TO) {
        this.latched = {
          source: OO,
          focusKey: DO,
          sinceMs: MO,
          hold: {
            id: ++this.presses,
            holdMs: TO
          }
        }
      }
      update(OO, DO, MO) {
        const TO = this.latched;
        return TO ? OO && DO === TO.focusKey ? MO - TO.sinceMs < TO.hold.holdMs ? null : (this.latched = null, TO.source) : (this.latched = null, null) : null
      }
      getHold() {
        var OO, DO;
        return null !== (OO = null === (DO = this.latched) || void 0 === DO ? void 0 : DO.hold) && void 0 !== OO ? OO : null
      }
      reset() {
        this.latched = null
      }
    }
    var qD = MO(12499);
    const hD = {
        kind: "none"
      },
      rD = OO => ({
        x: OO.clientX,
        y: OO.clientY
      }),
      cD = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class JD {
      constructor() {
        this.hovered = hD, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(OO, DO, MO, TO, SO) {
        const HO = null !== DO ? {
            kind: "slot",
            idx: DO
          } : MO ? {
            kind: "element",
            element: MO
          } : hD,
          IO = `${SO}|${Math.round(TO.clientX)},${Math.round(TO.clientY)}`,
          uO = (kO = this.hovered, aO = HO, "slot" === kO.kind && "slot" === aO.kind ? kO.idx === aO.idx : "element" === kO.kind && "element" === aO.kind ? kO.element === aO.element : kO.kind === aO.kind);
        var kO, aO;
        if (uO && IO === this.signature) return;
        const QO = !uO || SO !== this.holding || "" === this.signature;
        this.signature = IO, this.holding = SO, this.lastPoint = TO;
        const LO = this.hovered;
        if (this.hovered = HO, "slot" === HO.kind) return this.leaveElement(LO, null, TO), void(QO ? OO.hover(HO.idx, TO) : OO.moveTo(TO));
        if (uO) return void("element" === HO.kind ? (0, mO.t)(HO.element, HO.element, rD(TO)) : OO.hover(null, TO));
        OO.hover(null, TO);
        const gO = "element" === HO.kind ? HO.element : null;
        "element" === LO.kind ? (0, mO.t)(LO.element, gO, rD(TO)) : gO && (0, mO.t)(null, gO, rD(TO))
      }
      invalidate() {
        this.signature = ""
      }
      clear(OO) {
        const DO = this.hovered;
        this.hovered = hD, this.signature = "", "none" !== DO.kind && (this.leaveElement(DO, null, this.lastPoint), OO && "slot" === DO.kind && OO.hover(null, this.lastPoint))
      }
      leaveElement(OO, DO, MO) {
        "element" === OO.kind && (0, mO.t)(OO.element, DO, rD(MO))
      }
    }
    class BD {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(OO, DO) {
        UO(OO) && (this.lastTiltedMs = DO)
      }
      allowsClick(OO) {
        return OO - this.lastTiltedMs > 150
      }
    }
    class mD {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(OO) {
        return 0 !== (0, EO.k)(OO, .2).y
      }
      step(OO, DO, MO) {
        OO !== this.container && (this.container = OO, this.remainder = 0);
        const TO = sO(DO, MO).y;
        if (0 === TO) return this.remainder = 0, !1;
        const SO = this.remainder + TO,
          HO = Math.trunc(SO);
        if (this.remainder = SO - HO, 0 === HO) return !1;
        const IO = OO.scrollTop;
        return OO.scrollTop = IO + HO, OO.scrollTop !== IO
      }
      current() {
        var OO;
        return null !== (OO = this.container) && void 0 !== OO && OO.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var FD = MO(12505);
    const tD = "[data-pad-inventory-default]",
      oD = ".HotBarGameItemsContainer .InvenItem.Selected",
      vD = {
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
      VD = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      bD = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      GD = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      nD = [...bD, ...GD],
      OM = () => {
        return OO = (0, QO.i)("inventory"), !nD.map(QO.i).includes(OO) && !(0, EO.D)(OO);
        var OO
      },
      DM = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      MM = (OO, DO) => {
        const MO = !(null === DO || void 0 === DO || !DO.isHolding());
        return function(OO, DO) {
          const MO = OO.find((OO => OO.visible && DO(OO)));
          if (MO) return MO;
          for (var TO = arguments.length, SO = new Array(TO > 2 ? TO - 2 : 0), HO = 2; HO < TO; HO++) SO[HO - 2] = arguments[HO];
          for (const IO of SO) {
            const DO = wD(OO.filter(IO));
            if (DO) return DO
          }
          return wD(OO)
        }(OO, (OO => {
          const {
            element: DO
          } = OO;
          return DO.matches(tD) || null !== DO.querySelector(tD) || DO.matches(oD)
        }), (OO => "slot" === OO.kind ? MO || null !== OO.idx && !(null === DO || void 0 === DO || !DO.hasItemAt(OO.idx)) : "recipe" === OO.kind || "pending" === OO.kind), (OO => "slot" === OO.kind || "button" === OO.kind))
      };
    class TM {
      constructor() {
        this.set = null, this.observer = new MutationObserver((OO => {
          OO.some((OO => !ND(OO.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = OO => {
          this.scrolled(OO.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const OO = [],
              DO = [];
            let MO = !1;
            const TO = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              SO = new Map,
              HO = new nO(DO);
            for (const LO of document.querySelectorAll(ZD)) {
              const QO = YD(LO);
              MO ||= null !== LO.querySelector(".CreativeCategoryTab");
              for (const MO of LO.querySelectorAll(`${KD}:first-child`)) {
                const IO = MO.parentElement;
                fD(IO, LO, WD(QO, IO), TO, OO, DO, HO, SO)
              }
              for (const MO of LO.querySelectorAll(UD)) {
                var IO, uO, kO, aO;
                if (MO.closest(KD) || MO.closest("[data-pad-ignore]")) continue;
                const gO = null === (IO = MO.parentElement) || void 0 === IO ? void 0 : IO.closest(UD);
                if (gO && LO.contains(gO)) continue;
                const zO = RD(MO),
                  EO = jD(MO, zO);
                if (-1 === EO) continue;
                const PO = TD(MO.getBoundingClientRect());
                DO.push({
                  element: MO,
                  rect: PO
                });
                const xO = HO.findForParent(MO.parentElement, LO),
                  XO = xO && !SO.has(xO.container) ? xO : null;
                (XO ? SD(PO) : HD(PO, TO)) && OO.push({
                  key: MD(MO),
                  rect: PO,
                  panel: WD(QO, MO),
                  scrollGroup: null !== (uO = null === XO || void 0 === XO ? void 0 : XO.group) && void 0 !== uO ? uO : null,
                  visible: ID(PO, TO, null === XO || void 0 === XO ? void 0 : XO.box),
                  clip: null !== (kO = null === XO || void 0 === XO ? void 0 : XO.box) && void 0 !== kO ? kO : null,
                  element: MO,
                  kind: zO,
                  idx: EO,
                  scrollContainer: null !== (aO = null === XO || void 0 === XO ? void 0 : XO.container) && void 0 !== aO ? aO : null
                })
              }
            }
            for (const [LO, gO] of SO) gO.holdsOthers = DO.some((OO => OO.element !== LO && LO.contains(OO.element) && !OO.element.closest(KD)));
            const QO = new Map;
            for (const LO of OO) QO.set(LO.element, LO);
            return {
              targets: OO,
              byElement: QO,
              hasCategories: MO,
              probes: DO,
              scrollers: SO
            }
          })(), this.observer.disconnect();
          for (const OO of document.querySelectorAll(ZD)) this.observer.observe(OO, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(OO) {
        !this.set || OO instanceof Element && ((OO, DO) => {
          const MO = OO.scrollers.get(DO);
          if (!MO || MO.holdsOthers || DO.scrollLeft !== MO.left) return !1;
          const TO = DO.scrollTop - MO.top;
          if (0 === TO) return !0;
          MO.top = DO.scrollTop;
          for (const SO of MO.probes) SO.rect.top -= TO;
          for (const SO of MO.targets) SO.rect.top -= TO, SO.visible = ID(SO.rect, MO.viewport, MO.box);
          return !0
        })(this.set, OO) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((OO => {
          return DO = OO.rect, MO = OO.element.getBoundingClientRect(), !(DO.left === MO.left && DO.top === MO.top && DO.width === MO.width && DO.height === MO.height);
          var DO, MO
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const SM = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(EO.y.map((OO => [OO, (0, PO.b)(EO.B)]))), this.stickRepeat = new EO.b((0, PO.b)(EO.Z)), this.pageUpTimer = (0, PO.b)(EO.S), this.pageDownTimer = (0, PO.b)(EO.S), this.stickGate = new ZO, this.pointer = null, this.activePress = null, this.dropLatch = new dD, this.scroller = new mD, this.scrollStickClick = new BD, this.hover = new JD, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new JO, this.targets = new TM, this.hasCategories = !1, this.wasShowing = !1, this.state = qD.e, this.isActive = () => (0, bO.k)(), this.isShowing = () => "inventory" === LO.c.getActiveConsumerName() && (0, zO.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, bO.g)()), (0, bO.k)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var OO;
            this.reopenSlotIdx = null !== (OO = this.focused ? iD(this.focused).idx : null) && void 0 !== OO ? OO : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, bO.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = OO => {
            (0, uO.unstable_batchedUpdates)((() => {
              this.frame(OO)
            }))
          }, this.shouldBlockRealPointer = OO => OO.isTrusted && !(0, XO.p)(OO) && this.isShowing(), this.noteRealPointer = OO => {
            OO instanceof MouseEvent && OO.isTrusted && !(0, XO.p)(OO) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = OO.clientX, this.lastRealPointer.y = OO.clientY)
          }, this.wakePressActs = OO => {
            var DO;
            return OO === (0, QO.i)("inventoryClose") ? !(null !== (DO = (0, bO.g)()) && void 0 !== DO && DO.isHolding()) : !(OO !== (0, QO.i)("inventory") || !OM()) || ((0, EO.D)(OO) ? this.isNavButton(OO) : GD.some((DO => (0, QO.i)(DO) === OO)))
          }
        }
        frame(OO) {
          var DO, MO, TO, SO, HO;
          const IO = (0, bO.g)();
          if (!(0, zO.j)()) return void(this.wasShowing && (this.endInteraction(IO), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), OO.wokeDevice && this.focusWakePointer(!(null === IO || void 0 === IO || !IO.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, gO.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const uO = performance.now();
          this.handleNavigation(OO, uO), this.handlePanels(OO), this.handlePaging(OO, uO), this.handleScroll(OO), this.handleButtons(OO, uO, IO), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const kO = this.ensureFocus(),
            aO = this.focusContext(IO);
          this.ring.show(kO);
          const LO = "slot" === aO.kind ? aO.idx : null,
            EO = null !== (DO = null === (MO = aO.actionElement) || void 0 === MO ? void 0 : MO.querySelector(".DoCraftItem")) && void 0 !== DO ? DO : aO.actionElement;
          this.pointer ? (this.hover.sync(IO, LO, EO, ((OO, DO) => {
            const MO = DO ? cD() : 0;
            return {
              clientX: OO.x - MO,
              clientY: OO.y - MO
            }
          })(this.pointer, aO.holding), aO.holding), tO.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: OO.isHeld((0, QO.i)("inventoryPrimary"))
          })) : kO && this.focused && this.hover.sync(IO, LO, EO, ((OO, DO) => {
            if (!DO) return {
              clientX: OO.left + OO.width - 10,
              clientY: OO.top + OO.height / 2 - 10
            };
            const MO = cD();
            return {
              clientX: OO.left + OO.width / 2 - MO,
              clientY: OO.top + OO.height / 2 - MO
            }
          })(kO, aO.holding), aO.holding), this.publishState({
            showing: !0,
            kind: aO.kind,
            holding: aO.holding,
            slotHasItem: aO.slotHasItem,
            pressHints: null !== (TO = null === (SO = aO.press) || void 0 === SO ? void 0 : SO.hints) && void 0 !== TO ? TO : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && lD(this.focusTarget),
            openButtonCloses: OM(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === aO.kind && !(null === (HO = aO.actionElement) || void 0 === HO || !HO.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(OO) {
          var DO;
          const MO = (0, zO.d)();
          if (!MO) return;
          this.targets.revalidate();
          const TO = this.getTargets().targets;
          this.setFocus(null !== (DO = pD(MO, TO)) && void 0 !== DO ? DO : OO ? PD(MO, TO, (OO => {
            let {
              rect: DO
            } = OO;
            const TO = Math.max(DO.left - MO.x, 0, MO.x - (DO.left + DO.width)),
              SO = Math.max(DO.top - MO.y, 0, MO.y - (DO.top + DO.height));
            return Math.hypot(TO, SO) <= Math.min(DO.width, DO.height) / 2
          })) : null, !1), "cursor" === (0, gO.i)().inventoryNavigation && (this.pointer = {
            x: MO.x,
            y: MO.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const OO = this.lastRealPointer;
          if (!OO || "keyboardMouse" !== kO.e.get("activeInputDevice")) return;
          const DO = document.elementFromPoint(OO.x, OO.y);
          DO && (0, mO.t)(null, DO, OO)
        }
        endInteraction(OO) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const DO of this.dpadTimers.values()) DO.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(OO), this.ring.hide(), this.releasePointer(), this.publishState(qD.e)
        }
        getTargets() {
          const OO = this.targets.get();
          return this.hasCategories = OO.hasCategories, OO
        }
        currentTarget() {
          var OO;
          return this.focused && null !== (OO = this.getTargets().byElement.get(this.focused)) && void 0 !== OO ? OO : null
        }
        readFocusRect() {
          const OO = this.focused;
          if (null === OO || void 0 === OO || !OO.isConnected || !OO.closest(ZD)) return null;
          const DO = OO.getBoundingClientRect();
          return DO.width > 0 && DO.height > 0 ? {
            left: DO.left,
            top: DO.top,
            width: DO.width,
            height: DO.height
          } : null
        }
        ensureFocus() {
          const OO = this.readFocusRect();
          if (OO || this.pointer) return OO;
          const {
            targets: DO,
            byElement: MO
          } = this.getTargets();
          let TO = null,
            SO = !1;
          if (this.lastRect) TO = PD(uD(this.lastRect), DO);
          else {
            var HO, IO;
            const OO = ((OO, DO) => {
                const MO = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return MO ? MM(OO.filter((OO => MO.contains(OO.element))), DO) : null
              })(DO, (0, bO.g)()),
              uO = DO.find((OO => null !== OO.idx && OO.idx === this.reopenSlotIdx)),
              kO = document.querySelector(oD);
            SO = null !== OO || void 0 !== uO, TO = null !== (HO = null !== (IO = null !== OO && void 0 !== OO ? OO : uO) && void 0 !== IO ? IO : kO && MO.get(kO)) && void 0 !== HO ? HO : wD(DO)
          }
          return this.setFocus(TO, SO), this.lastRect
        }
        setFocus(OO) {
          let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          OO && (this.focused = OO.element, this.focusTarget = OO, this.panelMemory.set(OO.panel, OO.element), DO && OO.scrollContainer && ((OO, DO) => {
            const MO = OO.getBoundingClientRect(),
              TO = fO(DO),
              SO = DO.scrollTop;
            return MO.top < TO.top ? DO.scrollTop -= TO.top - MO.top : MO.bottom > TO.bottom && (DO.scrollTop += MO.bottom - TO.bottom), DO.scrollTop !== SO
          })(OO.element, OO.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, gO.i)().inventoryNavigation) {
              if (this.lastRect) {
                const OO = uD(this.lastRect);
                this.pointer = {
                  x: OO.x,
                  y: OO.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const OO = this.lastRect ? uD(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: OO.x,
            y: OO.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, tO.hide()
        }
        hoverAtPointer() {
          var OO;
          const DO = pD(this.pointer, this.getTargets().targets);
          this.focusTarget = DO, (null === DO || void 0 === DO ? void 0 : DO.element) !== this.focused && (this.focused = null !== (OO = null === DO || void 0 === DO ? void 0 : DO.element) && void 0 !== OO ? OO : null, DO && (this.panelMemory.set(DO.panel, DO.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(OO, DO) {
          const MO = this.focusTarget,
            TO = MO && (0, gO.i)().cursorMagnetism ? uD(xD(MO)) : null;
          this.pointer = KO(this.pointer, {
            stick: OO.leftStick,
            moveDeadzone: (0, gO.i)().moveDeadzone,
            dpad: DO,
            dtMs: OO.dtMs,
            cursorSpeedPercent: (0, gO.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: TO
            }
          })
        }
        move(OO) {
          this.targets.revalidate();
          const DO = this.currentTarget();
          DO && this.setFocus(ED(DO, this.getTargets().targets, OO))
        }
        step(OO) {
          const DO = this.pointer;
          if (DO && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((OO, DO, MO) => {
            var TO;
            const SO = {
              key: "",
              rect: {
                left: OO.x,
                top: OO.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (TO = ED(SO, DO, MO)) && void 0 !== TO ? TO : PD(OO, DO)
          })(DO, this.getTargets().targets, OO));
          this.move(OO)
        }
        isNavButton(OO) {
          return !bD.some((DO => (0, QO.i)(DO) === OO)) && !(OO === (0, QO.i)("inventory") && OM())
        }
        handleNavigation(OO, DO) {
          const MO = (0, gO.i)().inventoryNavigation,
            TO = {
              x: 0,
              y: 0
            };
          let SO = null;
          for (const kO of EO.y) {
            const HO = this.isNavButton(kO) && OO.isHeld(kO);
            HO && (TO.x += vD[kO].x, TO.y += vD[kO].y), this.dpadTimers.get(kO).update(HO, DO) && "cursor" !== MO && (SO ??= kO)
          }
          const HO = this.stickGate.update(OO.leftStick, (0, gO.i)().moveDeadzone);
          if (SO && (this.step(SO), this.stickGate.lock()), "slot" !== MO) {
            const DO = ((OO, DO, MO, TO) => "hybrid" !== OO ? "cursor" === OO : !TO && (DO || MO))(MO, null !== this.pointer, HO, null !== SO);
            return DO && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(OO, "cursor" === MO ? TO : {
              x: 0,
              y: 0
            }))
          }
          const IO = (0, EO.k)(OO.leftStick, (0, gO.i)().moveDeadzone),
            uO = this.stickRepeat.update(HO ? (0, EO.bb)(IO) : null, DO);
          uO && this.move(uO)
        }
        applyCategoryPlace() {
          const OO = this.placeAfterCategory;
          if (!OO) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const DO = PD(uD(OO.rect), this.getTargets().targets, (DO => DO.scrollGroup === OO.scrollGroup));
          this.setFocus(DO, !1)
        }
        applyFocusRequest() {
          const OO = (0, bO.t)();
          OO && (this.targets.invalidate(), this.setFocus((0, bO.c)(this.getTargets().targets, OO)))
        }
        handlePanels(OO) {
          var DO, MO, TO;
          const SO = OO.wasPressed((0, QO.i)("inventoryPanelPrevious")),
            HO = OO.wasPressed((0, QO.i)("inventoryPanelNext"));
          if (!SO && !HO) return;
          const {
            targets: IO
          } = this.getTargets(), uO = (kO = ((OO, DO) => {
            const MO = [];
            for (const SO of OO) SO.visible && !MO.includes(SO.panel) && MO.push(SO.panel);
            const TO = OO => {
              const TO = DO.indexOf(OO);
              return -1 === TO ? DO.length + MO.indexOf(OO) : TO
            };
            return MO.sort(((OO, DO) => TO(OO) - TO(DO)))
          })(IO, AD), aO = null !== (DO = null === (MO = this.focusTarget) || void 0 === MO ? void 0 : MO.panel) && void 0 !== DO ? DO : null, LO = HO ? 1 : -1, 0 === kO.length ? null : kO[kD(null === aO ? -1 : kO.indexOf(aO), kO.length, LO)]);
          var kO, aO, LO;
          if (null === uO) return;
          const gO = this.panelMemory.get(uO),
            zO = IO.filter((OO => OO.panel === uO)),
            EO = null !== (TO = zO.find((OO => OO.element === gO && OO.visible))) && void 0 !== TO ? TO : MM(zO, (0, bO.g)());
          this.setFocus(EO)
        }
        handlePaging(OO, DO) {
          const MO = (0, QO.i)("menuPageUp"),
            TO = (0, QO.i)("menuPageDown"),
            SO = this.pageUpTimer.update(OO.isHeld(MO), DO),
            HO = this.pageDownTimer.update(OO.isHeld(TO), DO);
          if (!SO && !HO) return;
          const IO = HO ? 1 : -1;
          if (!OO.wasPressed(HO ? TO : MO) && this.hasCategories) return;
          if ((OO => {
              const DO = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === DO.length) return !1;
              const MO = DO.findIndex((OO => OO.classList.contains("Selected"))),
                TO = DO[kD(MO, DO.length, OO)];
              return (0, mO.q)(TO, (0, mO.B)(TO)), !0
            })(IO)) {
            var uO, kO;
            this.targets.invalidate();
            const OO = null !== (uO = null === (kO = this.focusTarget) || void 0 === kO ? void 0 : kO.scrollGroup) && void 0 !== uO ? uO : null,
              DO = this.readFocusRect();
            return void(this.placeAfterCategory = null !== OO && DO && !this.pointer ? {
              rect: DO,
              scrollGroup: OO
            } : null)
          }
          const {
            targets: aO
          } = this.getTargets(), LO = this.currentTarget(), gO = LO && lD(LO) ? LO : aO.find((OO => lD(OO) && OO.visible));
          if (!gO) return;
          const zO = ((OO, DO, MO, TO) => {
            if (null === OO.scrollGroup) return null;
            const SO = uD(OO.rect),
              HO = SO.x,
              IO = SO.y + ("Down" === MO ? TO : -TO);
            let uO = null,
              kO = 1 / 0;
            for (const aO of DO) {
              if (aO.scrollGroup !== OO.scrollGroup || aO.key === OO.key) continue;
              const DO = uD(aO.rect);
              if ("Down" === MO ? DO.y <= SO.y : DO.y >= SO.y) continue;
              const TO = Math.hypot(DO.x - HO, DO.y - IO);
              TO < kO && (uO = aO, kO = TO)
            }
            return uO
          })(gO, aO, IO > 0 ? "Down" : "Up", gO.scrollContainer.clientHeight);
          this.setFocus(null !== zO && void 0 !== zO ? zO : gO)
        }
        handleScroll(OO) {
          var DO, MO, TO, SO, HO, IO;
          if (!this.scroller.isScrolling(OO.rightStick)) return void this.scroller.reset();
          const {
            targets: uO
          } = this.getTargets(), kO = this.pointer, aO = !kO && this.focusTarget && lD(this.focusTarget) ? this.focusTarget.scrollContainer : null, QO = kO && (null === (DO = uO.find((OO => OO.clip && XD(OO.clip, kO)))) || void 0 === DO ? void 0 : DO.scrollContainer), LO = null !== (MO = null !== (TO = null !== (SO = this.scroller.current()) && void 0 !== SO ? SO : QO) && void 0 !== TO ? TO : aO) && void 0 !== MO ? MO : null === (HO = uO.find(lD)) || void 0 === HO ? void 0 : HO.scrollContainer;
          if (!LO || !this.scroller.step(LO, OO.rightStick, OO.dtMs)) return;
          this.targets.scrolled(LO);
          const gO = kO || (null === (IO = this.focusTarget) || void 0 === IO ? void 0 : IO.scrollContainer) !== LO ? null : this.readFocusRect();
          if (!gO) return;
          const zO = fO(LO),
            EO = uD(gO);
          if (EO.y < zO.top || EO.y > zO.bottom) {
            const OO = this.focusTarget.scrollGroup,
              DO = PD(EO, this.getTargets().targets, (DO => DO.scrollGroup === OO));
            this.setFocus(DO, !1)
          }
        }
        focusContext(OO) {
          const {
            kind: DO,
            idx: MO
          } = this.focused ? iD(this.focused) : {
            kind: null,
            idx: null
          }, TO = this.focused ? eD(this.focused) : null, SO = TO ? (0, FD.b)(TO) : null;
          return {
            kind: DO,
            idx: MO,
            actionElement: TO,
            press: SO,
            hasPress: null !== SO,
            hasBack: !(null === SO || void 0 === SO || !SO.back),
            holding: OO.isHolding(),
            slotHasItem: null !== MO && OO.hasItemAt(MO)
          }
        }
        handleButtons(OO, DO, MO) {
          var TO, SO;
          if (!this.activePress || OO.isHeld(this.activePress.button) && (TO = this.activePress.target, SO = this.focused, null !== TO.recipe ? yD(SO).recipe === TO.recipe : SO === TO.element) || this.releasePress(), this.scrollStickClick.update(OO.rightStick, DO), !this.handleHotbarPick(OO, MO)) {
            for (const [TO, SO] of VD) {
              const HO = (0, QO.i)(SO);
              if (!OO.wasPressed(HO) || "openButton" === TO && !OM()) continue;
              if ("RS" === HO && !this.scrollStickClick.allowsClick(DO)) continue;
              const IO = this.focusContext(MO),
                uO = vO(TO, IO);
              uO && this.runIntent(uO, IO, HO, MO)
            }
            this.handleDrop(OO, DO, MO)
          }
        }
        handleHotbarPick(OO, DO) {
          const MO = this.hotbarPick;
          if (!MO) return !1;
          const TO = OO.wasPressed((0, QO.i)("inventoryPrimary")) || OO.wasPressed((0, QO.i)("inventoryHotbarSwap"));
          if (!TO && !OO.wasPressed((0, QO.i)("inventoryClose")) && !DO.isHolding()) return !(OO.wasPressed((0, QO.i)("inventory")) && OM());
          const SO = this.focusTarget;
          TO && "hotbar" === (null === SO || void 0 === SO ? void 0 : SO.panel) && null !== SO.idx && SO.idx !== MO.idx && (DO.swapWithHotbar(SO.idx, MO.idx), this.afterAction()), this.hotbarPick = null;
          const HO = MO.element.isConnected ? this.getTargets().byElement.get(MO.element) : void 0;
          return HO && this.setFocus(HO), !0
        }
        startHotbarPick(OO) {
          var DO;
          const {
            targets: MO,
            byElement: TO
          } = this.getTargets(), SO = document.querySelector(oD), HO = null !== (DO = SO && TO.get(SO)) && void 0 !== DO ? DO : MO.find((OO => "hotbar" === OO.panel));
          HO && this.focused && (this.hotbarPick = {
            idx: OO,
            element: this.focused
          }, this.setFocus(HO))
        }
        focusKey() {
          return this.focused ? MD(this.focused) : null
        }
        handleDrop(OO, DO, MO) {
          const TO = (0, QO.i)("inventoryDrop");
          if (OO.wasPressed(TO)) {
            const OO = (SO = this.focusContext(MO)).holding ? {
              kind: "held"
            } : "slot" === SO.kind && SO.slotHasItem && null !== SO.idx ? {
              kind: "slot",
              idx: SO.idx
            } : null;
            return void(OO && (this.dropFrom(OO, !1, MO), this.dropLatch.press(OO, this.focusKey(), DO, xO.b[(0, gO.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var SO;
          const HO = this.dropLatch.update(OO.isHeld(TO), this.focusKey(), DO);
          HO && ((OO, DO, MO) => "held" === OO.kind ? DO : !DO && MO(OO.idx))(HO, MO.isHolding(), MO.hasItemAt) && (this.dropFrom(HO, !0, MO), this.afterAction())
        }
        dropFrom(OO, DO, MO) {
          "held" === OO.kind ? MO.dropHeld(DO, this.slotPoint()) : MO.dropSlot(OO.idx, DO)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (OO => {
            const DO = uD(OO);
            return {
              clientX: DO.x,
              clientY: DO.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(OO, DO, MO, TO) {
          const SO = DO.idx,
            HO = DO.actionElement;
          switch (HO && DM.has(OO) && (0, XO.w)(HO), OO) {
            case "slotPrimary":
              TO.primary(SO, this.slotPoint());
              break;
            case "slotSecondary":
              TO.secondary(SO, this.slotPoint());
              break;
            case "slotQuickMove":
              TO.quickMove(SO, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(SO);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(DO.press, "pressPrimary" === OO ? "primary" : "secondary", MO);
              break;
            case "click":
              (0, mO.q)(HO, (0, mO.B)(HO));
              break;
            case "openKeyboard":
              (0, mO.O)(HO) && (0, mO.L)(HO);
              break;
            case "pressBack":
              DO.press.back();
              break;
            case "cancel":
              TO.cancel();
              break;
            case "close":
              return this.releasePress(), void TO.close()
          }
          this.afterAction()
        }
        startPress(OO, DO, MO) {
          this.releasePress(), OO.press(DO) && (this.activePress = {
            handlers: OO,
            button: MO,
            target: yD(this.focused)
          })
        }
        releasePress() {
          var OO, DO, MO;
          null === (OO = this.activePress) || void 0 === OO || null === (DO = (MO = OO.handlers).release) || void 0 === DO || DO.call(MO), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(OO) {
          ((OO, DO) => {
            var MO, TO, SO, HO, IO, uO;
            return OO.showing === DO.showing && OO.kind === DO.kind && OO.holding === DO.holding && OO.slotHasItem === DO.slotHasItem && (null === (MO = OO.pressHints) || void 0 === MO ? void 0 : MO.primary) === (null === (TO = DO.pressHints) || void 0 === TO ? void 0 : TO.primary) && (null === (SO = OO.pressHints) || void 0 === SO ? void 0 : SO.secondary) === (null === (HO = DO.pressHints) || void 0 === HO ? void 0 : HO.secondary) && (null === (IO = OO.pressHints) || void 0 === IO ? void 0 : IO.back) === (null === (uO = DO.pressHints) || void 0 === uO ? void 0 : uO.back) && OO.hasCategories === DO.hasCategories && OO.hasList === DO.hasList && OO.openButtonCloses === DO.openButtonCloses && OO.steppingSlots === DO.steppingSlots && OO.hotbarPicking === DO.hotbarPicking && OO.quickMoveToHotbar === DO.quickMoveToHotbar && OO.dropStackHold === DO.dropStackHold
          })(OO, this.state) || (this.state = OO, aO.k.kL(qD.i, OO))
        }
      },
      HM = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var IM = MO(12514),
      uM = MO(383),
      kM = MO(2146),
      aM = MO(1357),
      QM = MO(1372),
      LM = MO(2627),
      gM = MO(12521),
      zM = MO(4260),
      EM = MO(11986);
    const PM = "[data-pad-secondary]",
      xM = OO => OO instanceof HTMLElement && (0, GO.r)(OO) && !(0, GO.w)(OO),
      XM = OO => {
        const DO = OO.querySelector(PM);
        if (DO && xM(DO)) return DO;
        for (const SO of null !== (MO = null === (TO = OO.parentElement) || void 0 === TO ? void 0 : TO.children) && void 0 !== MO ? MO : []) {
          var MO, TO;
          if (SO !== OO && SO.matches(PM) && xM(SO)) return SO
        }
        return null
      },
      pM = (OO, DO, MO, TO) => Math.max(0, Math.max(OO, MO) - Math.min(DO, TO)),
      wM = (OO, DO, MO, TO) => Math.max(0, Math.min(DO, TO) - Math.max(OO, MO)),
      CM = (OO, DO, MO) => {
        const TO = (OO.left + OO.right) / 2,
          SO = (OO.top + OO.bottom) / 2,
          HO = (DO.left + DO.right) / 2,
          IO = (DO.top + DO.bottom) / 2;
        if ("Left" === MO || "Right" === MO) {
          const uO = "Right" === MO ? 1 : -1;
          return {
            forwardGap: "Right" === MO ? DO.left - OO.right : OO.left - DO.right,
            centreForward: (HO - TO) * uO,
            sidewaysGap: pM(OO.top, OO.bottom, DO.top, DO.bottom),
            sidewaysOverlap: wM(OO.top, OO.bottom, DO.top, DO.bottom),
            centreSideways: Math.abs(IO - SO),
            startSideways: Math.abs(DO.top - OO.top),
            fromSidewaysSize: OO.bottom - OO.top,
            toSidewaysSize: DO.bottom - DO.top,
            toLength: DO.right - DO.left
          }
        }
        const uO = "Down" === MO ? 1 : -1;
        return {
          forwardGap: "Down" === MO ? DO.top - OO.bottom : OO.top - DO.bottom,
          centreForward: (IO - SO) * uO,
          sidewaysGap: pM(OO.left, OO.right, DO.left, DO.right),
          sidewaysOverlap: wM(OO.left, OO.right, DO.left, DO.right),
          centreSideways: Math.abs(HO - TO),
          startSideways: Math.abs(DO.left - OO.left),
          fromSidewaysSize: OO.right - OO.left,
          toSidewaysSize: DO.right - DO.left,
          toLength: DO.bottom - DO.top
        }
      },
      ZM = OO => OO.centreForward > .5 && OO.forwardGap >= -OO.toLength / 2,
      KM = OO => {
        const DO = OO.sidewaysOverlap > 0 ? 0 : 2 * OO.fromSidewaysSize,
          MO = OO.fromSidewaysSize > 1.5 * OO.toSidewaysSize ? OO.startSideways : OO.centreSideways;
        return Math.max(0, OO.forwardGap) + 3 * OO.sidewaysGap + DO + .1 * MO
      },
      UM = (OO, DO) => wM(OO.top, OO.bottom, DO.top, DO.bottom) > 0 || DO.bottom - DO.top > DO.right - DO.left,
      sM = (OO, DO, MO, TO, SO, HO) => {
        const IO = SO ? RM(OO, DO, MO, SO) : new Set,
          uO = eM(OO, DO, MO, IO);
        return uO < 0 && IO.size > 0 && HO ? AM(OO, DO, MO, HO) : TO && uO >= 0 ? jM(OO, DO, MO, TO, uO, IO) : uO
      },
      AM = (OO, DO, MO, TO) => {
        const SO = new Set,
          HO = eM(OO, DO, "Up", SO) >= 0,
          IO = eM(OO, DO, "Down", SO) >= 0,
          uO = new Set;
        return DO.forEach(((DO, MO) => {
          const SO = DO.top + DO.bottom < OO.top + OO.bottom;
          TO[MO] && !(SO ? HO : IO) || uO.add(MO)
        })), eM(OO, DO, MO, uO)
      },
      RM = (OO, DO, MO, TO) => {
        const SO = new Set;
        return "Left" !== MO && "Right" !== MO || DO.forEach(((DO, MO) => {
          TO[MO] && wM(OO.top, OO.bottom, DO.top, DO.bottom) <= 0 && SO.add(MO)
        })), SO
      },
      jM = (OO, DO, MO, TO, SO, HO) => {
        const IO = CM(OO, DO[SO], MO).forwardGap;
        let uO = SO,
          kO = TO[SO],
          aO = 1 / 0;
        return DO.forEach(((DO, QO) => {
          const LO = TO[QO];
          if (HO.has(QO) || LO < kO || LO === kO && uO === SO) return;
          const gO = CM(OO, DO, MO);
          if (!ZM(gO) || gO.forwardGap < 0 || gO.forwardGap >= IO) return;
          const zO = KM(gO);
          (LO > kO || zO < aO) && (uO = QO, kO = LO, aO = zO)
        })), uO
      },
      eM = (OO, DO, MO, TO) => {
        let SO = -1,
          HO = 1 / 0;
        if (DO.forEach(((DO, IO) => {
            const uO = ((OO, DO, MO) => {
              const TO = CM(OO, DO, MO);
              if (!ZM(TO)) return null;
              const SO = Math.max(0, TO.forwardGap);
              return TO.sidewaysOverlap <= 0 && TO.sidewaysGap > 2 * (SO + 1) ? null : KM(TO)
            })(OO, DO, MO);
            null !== uO && uO < HO && !TO.has(IO) && (HO = uO, SO = IO)
          })), SO < 0) return -1;
        const IO = DO[SO],
          uO = CM(OO, IO, MO).forwardGap;
        let kO = uO,
          aO = SO;
        return DO.forEach(((DO, HO) => {
          if (HO === SO || TO.has(HO) || !((OO, DO, MO) => {
              const TO = "Left" === MO || "Right" === MO,
                SO = TO ? wM(OO.top, OO.bottom, DO.top, DO.bottom) : wM(OO.left, OO.right, DO.left, DO.right),
                HO = TO ? Math.min(OO.bottom - OO.top, DO.bottom - DO.top) : Math.min(OO.right - OO.left, DO.right - DO.left);
              return SO > 0 && SO >= HO / 2
            })(DO, IO, MO)) return;
          const QO = CM(OO, DO, MO);
          ZM(QO) && QO.forwardGap + QO.toLength <= uO + 1 && QO.forwardGap < kO && (kO = QO.forwardGap, aO = HO)
        })), aO
      },
      yM = (OO, DO) => {
        let MO = -1,
          TO = 1 / 0;
        return DO.forEach(((DO, SO) => {
          const HO = Math.max(DO.left - OO.x, 0, OO.x - DO.right),
            IO = Math.max(DO.top - OO.y, 0, OO.y - DO.bottom),
            uO = Math.hypot(HO, IO);
          uO < TO && (TO = uO, MO = SO)
        })), MO
      },
      iM = (OO, DO) => {
        const MO = Math.min(OO.bottom - OO.top, DO.bottom - DO.top) / 2;
        return Math.abs(OO.top - DO.top) > MO ? OO.top - DO.top : OO.left - DO.left
      },
      YM = OO => {
        let DO = -1;
        for (let MO = 0; MO < OO.length; MO++)(DO < 0 || iM(OO[MO], OO[DO]) < 0) && (DO = MO);
        return DO
      };
    var WM = MO(2240),
      fM = MO(12528),
      NM = MO(12536);
    const lM = OO => {
        if ("death" !== OO || "inGame" !== kO.e.get("gameState") || "off" === (0, gO.i)().quickChat || null === (0, WM.c)()) return !1;
        const DO = (0, QO.i)("chat");
        return DO !== (0, QO.i)("menuConfirm") && DO !== (0, QO.i)("menuBack")
      },
      dM = new fM.d;
    var qM = MO(6623),
      hM = MO(12540),
      rM = MO(12542);
    const cM = OO => {
        let DO = null;
        for (const MO of OO.querySelectorAll("[data-pad-tabs]"))(0, GO.r)(MO) && (!DO || Number(MO.dataset.padTabs) < Number(DO.dataset.padTabs)) && (DO = MO);
        return DO
      },
      JM = (OO, DO, MO, TO) => {
        OO.focusWhenFound((() => {
          const SO = OO.pickInitial(DO);
          if (SO && !MO.has(SO) && (null === TO || void 0 === TO || !TO.contains(SO))) return SO;
          const HO = ((OO, DO) => {
              const MO = DO => OO.getEnabledCandidates(DO).filter((OO => !OO.closest("[data-pad-tabs]")));
              for (const TO of (0, GO.i)(DO)) {
                const OO = MO(TO);
                if (OO.length > 0) return OO
              }
              return MO(DO)
            })(OO, DO).filter((OO => !MO.has(OO))),
            IO = YM(HO.map((OO => OO.getBoundingClientRect())));
          return IO >= 0 ? HO[IO] : null
        }), 3e3)
      },
      BM = (OO, DO, MO, TO) => {
        var SO;
        const HO = ((OO, DO) => {
          if (0 === OO.length) return null;
          const MO = OO.findIndex((OO => "true" === OO.dataset.padSelected));
          return MO < 0 ? DO > 0 ? OO[0] : OO[OO.length - 1] : OO[(MO + DO + OO.length) % OO.length]
        })([...MO.querySelectorAll("[data-pad-tab]")].filter((OO => (0, GO.r)(OO) && !(0, GO.w)(OO))), TO);
        if (!HO) return;
        const IO = null !== (SO = null === OO || void 0 === OO ? void 0 : OO.getFocused()) && void 0 !== SO ? SO : null,
          uO = !(null === IO || void 0 === IO || !IO.isConnected) && MO.contains(IO),
          kO = OO && !uO ? new Set(OO.getEnabledCandidates(DO)) : null;
        (0, mO.c)(HO), OO && (kO ? JM(OO, DO, kO, MO) : OO.setFocus(HO, {
          byUser: !0
        }))
      },
      mM = OO => {
        var DO;
        const MO = fO(null !== (DO = jO(OO, "x")) && void 0 !== DO ? DO : OO),
          TO = (0, GO.f)(OO).filter((OO => !(0, GO.w)(OO))),
          SO = TO.filter((OO => NO(OO.getBoundingClientRect(), MO)));
        return (SO.length > 0 ? SO : TO).sort(((OO, DO) => iM(OO.getBoundingClientRect(), DO.getBoundingClientRect())))
      },
      FM = (OO, DO, MO) => {
        const TO = [...DO.querySelectorAll("[data-pad-row]")].filter(GO.r),
          SO = OO.getFocused(),
          HO = SO ? TO.findIndex((OO => OO.contains(SO))) : -1;
        let IO = 0,
          uO = MO > 0 ? 0 : TO.length - 1;
        if (HO >= 0 && SO) IO = Math.max(0, mM(TO[HO]).indexOf(SO)), uO = HO + MO;
        else if (SO) {
          const OO = SO.getBoundingClientRect(),
            DO = TO.map((DO => {
              const TO = DO.getBoundingClientRect();
              return MO > 0 ? TO.top >= OO.top : TO.bottom <= OO.bottom
            }));
          uO = MO > 0 ? DO.indexOf(!0) : DO.lastIndexOf(!0)
        }
        for (let kO = uO; kO >= 0 && kO < TO.length; kO += MO) {
          const DO = mM(TO[kO]);
          if (DO.length > 0) return void OO.setFocus(DO[Math.min(IO, DO.length - 1)], {
            byUser: !0
          })
        }
      },
      tM = (OO, DO, MO) => {
        var TO, SO;
        const HO = null !== (TO = null === OO || void 0 === OO ? void 0 : OO.getFocused()) && void 0 !== TO ? TO : null,
          IO = null !== HO && void 0 !== HO && HO.closest("[data-pad-row]") ? "x" : "y",
          uO = null !== (SO = HO ? jO(HO, IO, DO) : null) && void 0 !== SO ? SO : yO(DO, IO);
        if (!uO) return;
        const kO = HO ? (0, mO.B)(HO) : null;
        if (WO(uO, IO, MO * ("y" === IO ? uO.clientHeight : uO.clientWidth) * .85), !OO || !kO) return;
        const aO = fO(uO),
          QO = OO.getEnabledCandidates(DO).filter((OO => uO.contains(OO) && NO(OO.getBoundingClientRect(), aO))),
          LO = yM(kO, QO.map((OO => OO.getBoundingClientRect())));
        LO >= 0 && OO.setFocus(QO[LO], {
          scroll: !1,
          byUser: !0
        })
      };
    let oM = null;
    const vM = (OO, DO) => {
        var MO, TO;
        const SO = DO.querySelector("[data-pad-friends-column]"),
          HO = OO.getFocused();
        if (!SO || !HO || !SO.contains(HO)) return !1;
        const IO = OO.getEnabledCandidates(DO).filter((OO => !SO.contains(OO))),
          uO = yM((0, mO.B)(HO), IO.map((OO => OO.getBoundingClientRect()))),
          kO = null === (MO = oM) || void 0 === MO ? void 0 : MO.deref();
        return OO.setFocus(null !== kO && void 0 !== kO && kO.isConnected ? kO : null !== (TO = IO[uO]) && void 0 !== TO ? TO : null, {
          byUser: !0
        }), !0
      },
      VM = OO => {
        const DO = (0, QO.i)(OO);
        return (0, EO.D)(DO) || EM.t.some((OO => (0, QO.i)(OO) === DO)) ? null : DO
      },
      bM = (OO, DO) => {
        const MO = VM(DO);
        return null !== MO && OO.wasPressed(MO)
      },
      GM = () => ((0, IM.d)(), (0, rM.d)("padMenuShortcut")),
      nM = () => (0, gM.d)(kO.e.get("gameState"), {
        lobbyLeaderboardInfo: LM.c.get("lobbyLeaderboardInfo"),
        lobbyManage: LM.c.get("lobbyManage")
      }),
      OT = OO => null !== OO.closest(".Dropdown-root") || null !== OO.querySelector(".Dropdown-root.is-open"),
      DT = OO => null !== (0, hM.c)() && "popup" !== OO.layer.kind && !cM(OO.root) && !OT(OO.root),
      MT = (0, PO.b)(EO.S),
      TT = (0, PO.b)(EO.S),
      ST = (OO, DO, MO) => {
        if (((OO, DO) => {
            const MO = (0, QO.i)("chat");
            return lM(DO) && OO.isHeld(MO) ? "hold" === dM.update(OO.wasPressed(MO), OO.isHeld(MO), performance.now(), xO.b[(0, gO.i)().tapHoldTime].wheelMs) && (LO.c.consumeButton(MO), aO.k.kL(NM.o), !0) : (dM.release(), !1)
          })(DO, MO.layer.kind)) return !0;
        const TO = MO.root;
        for (const [IO, uO] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (DO.wasPressed((0, QO.i)(IO))) {
            const DO = OT(TO) ? null : cM(TO);
            if (DO) BM(OO, TO, DO, uO);
            else if (DT(MO)) {
              var SO;
              const DO = OO ? new Set(OO.getEnabledCandidates(TO)) : null;
              null !== (SO = (0, hM.c)()) && void 0 !== SO && SO(uO) && OO && DO && JM(OO, TO, DO, null)
            } else OO && FM(OO, TO, uO);
            return !0
          } for (const [IO, uO, kO] of [
            ["menuPageUp", -1, MT],
            ["menuPageDown", 1, TT]
          ]) {
          const MO = (0, QO.i)(IO);
          if (DO.wasPressed(MO) && kO.reset(), kO.update(DO.isHeld(MO), performance.now())) return tM(OO, TO, uO), !0
        }
        const HO = "popup" === MO.layer.kind;
        if (bM(DO, "pause")) return HO || (0, kM.w)() && "menu" !== MO.layer.kind || (0, qM.h)(GM()), !0;
        if (bM(DO, "leaderboard")) {
          if ("home" === MO.layer.kind)(OO => {
            const DO = [...OO.querySelectorAll("[data-pad-notifications]")].find(GO.r);
            DO && (0, mO.c)(DO)
          })(TO);
          else if (!HO) {
            const DO = nM(),
              MO = DO ? (0, zM.s)() : null,
              SO = OO && DO && null === MO && (0, QM.j)(aM.i.stack()) ? new Set(OO.getEnabledCandidates(TO)) : null;
            (0, kM.V)(GM(), DO, MO), OO && SO && JM(OO, TO, SO, null)
          }
          return !0
        }
        return !1
      },
      HT = (OO, DO, MO) => {
        if (ST(OO, DO, MO)) return !0;
        const TO = "home" === MO.layer.kind;
        if (DO.wasPressed((0, QO.i)("menuSecondary"))) {
          const DO = OO.getFocused(),
            SO = DO ? XM(DO) : null;
          if (SO) return (0, mO.c)(SO), !0;
          if (TO) {
            const DO = MO.root.querySelector("[data-pad-search] input");
            return DO && (0, GO.v)(DO, MO.root) ? (OO.setFocus(DO, {
              byUser: !0
            }), (0, mO.c)(DO)) : kO.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!TO || !bM(DO, "inventory")) && (((OO, DO) => {
          var MO, TO;
          const SO = DO.querySelector("[data-pad-friends-column]");
          if (!SO || !(0, GO.r)(SO)) return void(0, kM.R)((0, rM.d)("padMenuShortcut"), uM.s.SOCIAL);
          if (vM(OO, DO)) return;
          const HO = null !== (MO = null === (TO = SO.querySelector("[data-pad-friends-start]")) || void 0 === TO ? void 0 : TO.getBoundingClientRect().top) && void 0 !== MO ? MO : -1 / 0,
            IO = OO.getEnabledCandidates(SO),
            uO = IO.filter((OO => OO.getBoundingClientRect().top >= HO)),
            kO = uO.length > 0 ? uO : IO,
            aO = YM(kO.map((OO => OO.getBoundingClientRect())));
          OO.setFocus(aO >= 0 ? kO[aO] : null, {
            byUser: !0
          })
        })(OO, MO.root), !0)
      },
      IT = OO => {
        var DO, MO, TO;
        const SO = (0, mO.E)(OO);
        if (null !== SO) return SO;
        const HO = (null !== (DO = null !== (MO = null !== (TO = OO.getAttribute("aria-label")) && void 0 !== TO ? TO : OO.getAttribute("title")) && void 0 !== MO ? MO : OO.textContent) && void 0 !== DO ? DO : "").replace(/\s+/g, " ").trim();
        return HO ? `${OO.tagName}:${HO.slice(0,100)}` : null
      };
    class uT {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(OO) {
        const DO = this.history.indexOf(OO);
        if (DO >= 0) {
          for (const OO of this.history.splice(DO + 1)) this.remembered.delete(OO);
          return !0
        }
        return this.remembered.delete(OO), this.history.push(OO), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(OO) {
        this.remembered.delete(OO);
        const DO = this.history.indexOf(OO);
        DO >= 0 && this.history.splice(DO, 1)
      }
      remember(OO, DO, MO, TO) {
        const SO = IT(DO),
          HO = (0, mO.E)(DO),
          IO = null !== HO && ((OO, DO) => {
            let MO = 0;
            for (const TO of OO.querySelectorAll("[data-pad-key], [href]"))
              if ((TO.getAttribute("data-pad-key") === DO || TO.getAttribute("href") === DO) && (MO++, MO > 1)) return !0;
            return !1
          })(MO, HO) ? Math.max(0, this.twins(TO(), HO).indexOf(DO)) : 0;
        this.remembered.set(OO, {
          element: new WeakRef(DO),
          identity: SO,
          ordinal: IO
        })
      }
      has(OO) {
        return this.remembered.has(OO)
      }
      recall(OO, DO) {
        var MO, TO;
        const SO = this.remembered.get(OO);
        if (!SO) return null;
        const HO = SO.element.deref();
        if (HO && DO.includes(HO)) return HO;
        if (null === SO.identity) return null;
        const IO = this.twins(DO, SO.identity);
        return null !== (MO = null !== (TO = IO[SO.ordinal]) && void 0 !== TO ? TO : IO[0]) && void 0 !== MO ? MO : null
      }
      twins(OO, DO) {
        return OO.filter((OO => IT(OO) === DO))
      }
    }
    var kT = MO(12551);
    const aT = () => {
        var OO, DO;
        return null !== (OO = null === (DO = (0, kT.g)()) || void 0 === DO ? void 0 : DO.root) && void 0 !== OO ? OO : null
      },
      QT = OO => OO ? {
        ...OO,
        root: aT()
      } : null;
    let LT = null,
      gT = null,
      zT = (0, gO.i)().menuNavigation,
      ET = null;
    const PT = new ZO;
    let xT = null;
    aO.k.subscribe(gO.g, (() => {
      const OO = (0, gO.i)().menuNavigation;
      OO !== zT && (zT = OO, LT = null, gT = null)
    }));
    const XT = () => {
        var OO;
        return null !== (OO = LT) && void 0 !== OO ? OO : (0, gO.i)().menuNavigation
      },
      pT = OO => {
        if (KT()) {
          if (ET = QT(OO), "hybrid" === XT()) return PT.lock(), void(gT = gT ? null : aT());
          LT = "focus" === XT() ? "cursor" : "focus"
        }
      },
      wT = () => {
        const OO = ET;
        return ET = null, OO
      };
    let CT = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const ZT = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const MO = CT.root === OO,
          TO = MO ? CT.firstSeenMs : DO,
          SO = CT.has || DO - TO > 1e3;
        return (!MO || !SO || DO - CT.atMs > 250) && (CT = {
          root: OO,
          firstSeenMs: TO,
          atMs: DO,
          has: (0, GO.l)(OO)
        }), CT.has
      },
      KT = () => {
        const OO = aT();
        return null !== OO && ZT(OO)
      },
      UT = () => {
        const OO = (0, kT.g)();
        return gT && (null === OO || void 0 === OO ? void 0 : OO.root) !== gT && (gT = null), (OO => {
          let {
            mode: DO,
            hasLayer: MO,
            hasCandidates: TO,
            hybridCursorEngaged: SO
          } = OO;
          return MO ? "cursor" !== DO && TO() ? "hybrid" === DO && SO ? "cursor" : "focus" : "cursor" : null
        })({
          mode: XT(),
          hasLayer: null !== OO,
          hasCandidates: () => null !== OO && ZT(OO.root),
          hybridCursorEngaged: null !== gT
        })
      },
      sT = () => "hybrid" === XT() && KT(),
      AT = "pad-focused";
    var RT = MO(6979),
      jT = MO(10116);
    const eT = "[data-pad-destructive]",
      yT = `${eT}, [data-pad-back]`,
      iT = OO => ({
        rect: OO.getBoundingClientRect(),
        destructive: OO.matches(eT),
        closes: null !== OO.closest("[data-pad-close-button]"),
        unavailable: OO.matches("[data-pad-unavailable]")
      }),
      YT = OO => {
        let {
          destructive: DO,
          closes: MO,
          unavailable: TO
        } = OO;
        return DO ? MO ? 2 : 3 : TO ? 1 : 0
      },
      WT = OO => {
        let DO = -1;
        for (let MO = 0; MO < OO.length; MO++) {
          if (DO < 0) {
            DO = MO;
            continue
          }
          const TO = OO[MO],
            SO = OO[DO];
          YT(TO) === YT(SO) ? iM(TO.rect, SO.rect) < 0 && (DO = MO) : YT(TO) < YT(SO) && (DO = MO)
        }
        return DO
      },
      fT = "[data-pad-tabs]",
      NT = "[data-pad-tab]",
      lT = (OO, DO) => {
        const MO = OO.querySelector(`${NT}[data-pad-selected='true']`);
        return MO && DO.includes(MO) ? MO : null
      },
      dT = (OO, DO) => {
        for (let MO = OO.parentElement; MO && DO.contains(MO); MO = MO.parentElement)
          for (const DO of MO.querySelectorAll("[data-pad-tab-panel]"))
            if (!DO.contains(OO)) return DO;
        return null
      };
    class qT {
      constructor() {
        this.contentReturn = null
      }
      redirect(OO, DO, MO, TO) {
        var SO, HO;
        const IO = OO.closest(fT),
          uO = DO.closest(fT);
        var kO;
        if (uO && uO !== IO) return IO || (this.contentReturn = new WeakRef(OO)), null !== (kO = lT(uO, MO)) && void 0 !== kO ? kO : DO;
        const aO = IO && !uO ? dT(IO, TO) : null;
        if (null === aO || void 0 === aO || !aO.contains(DO)) return DO;
        const QO = null === (SO = this.contentReturn) || void 0 === SO ? void 0 : SO.deref();
        return QO && aO.contains(QO) && MO.includes(QO) ? QO : null !== (HO = this.pickRegionStart(aO, jO(DO, "y", TO), MO)) && void 0 !== HO ? HO : DO
      }
      findTabContent(OO, DO, MO) {
        const TO = OO.closest(fT);
        if (!TO || !OO.matches(NT) || TO.contains(DO)) return null;
        const SO = dT(TO, MO);
        return null !== SO && void 0 !== SO && SO.contains(DO) ? SO : null
      }
      pickContentStart(OO, DO, MO) {
        return this.contentReturn = null, this.pickRegionStart(OO, jO(OO, "y", MO), DO)
      }
      backToStrip(OO, DO, MO) {
        if (OO.closest(fT)) return null;
        const TO = cM(MO);
        for (const HO of MO.querySelectorAll(fT)) {
          var SO;
          if (Number(HO.dataset.padTabs) <= 1 || HO === TO) continue;
          const IO = lT(HO, DO);
          if (IO && null !== (SO = dT(HO, MO)) && void 0 !== SO && SO.contains(OO)) return this.contentReturn = new WeakRef(OO), IO
        }
        return null
      }
      pickRegionStart(OO, DO, MO) {
        const TO = fO(DO),
          SO = OO => {
            const DO = MO.filter((DO => OO.contains(DO) && !DO.closest(fT) && NO(DO.getBoundingClientRect(), TO))),
              SO = WT(DO.map(iT));
            return SO >= 0 ? DO[SO] : null
          };
        for (const HO of (0, GO.i)(OO)) {
          const OO = SO(HO);
          if (OO) return OO
        }
        for (const HO of OO.querySelectorAll(fT)) {
          const OO = lT(HO, MO);
          if (OO) return OO
        }
        return SO(OO)
      }
    }
    const hT = "[data-pad-default-focus], .Dropdown-option.is-selected",
      rT = ".Dropdown-root.is-open > .Dropdown-menu",
      cT = "[data-pad-no-step-in]",
      JT = "[data-pad-tabs]",
      BT = "[data-pad-press-area]",
      mT = OO => {
        let DO = OO;
        for (let MO = 0; DO && MO <= 4; MO++, DO = DO.parentElement) {
          const MO = DO.querySelector(".CircleInfo");
          if (MO) return DO === OO || DO.querySelectorAll(GO.d).length <= 1 ? MO : null;
          if (DO !== OO && DO.querySelectorAll(GO.d).length > 1) return null
        }
        return null
      },
      FT = (OO, DO, MO) => {
        (0, mO.t)(OO, DO, MO);
        const TO = null !== OO && void 0 !== OO && OO.isConnected ? mT(OO) : null,
          SO = mT(DO);
        TO !== SO && (0, mO.t)(TO, SO, SO ? (0, mO.B)(SO) : MO, {
          leaveBelow: OO,
          enterBelow: DO
        })
      },
      tT = OO => OO.getBoundingClientRect(),
      oT = (OO, DO, MO) => {
        const TO = new Set(MO);
        for (let SO = OO; SO; SO = SO === DO ? null : SO.parentElement)
          if (TO.has(SO)) return SO;
        return null
      },
      vT = (OO, DO) => !OO.root || OO.root === DO || DO.matches(rT) && OO.root.contains(DO);
    const VT = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new uT, this.tabStripNav = new qT, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, PO.b)(EO.s), this.dpadRepeats = new Map(EO.y.map((OO => [OO, (0, PO.b)(EO.B)]))), this.stickRepeat = new EO.b((0, PO.b)(EO.Z)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const OO = LO.c.register({
            name: "focus",
            isActive: () => (0, zO.j)() && "focus" === UT(),
            onFrame: OO => {
              this.onFrame(OO)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: OO => (0, LO.f)(OO) || OO === (0, QO.i)("menuConfirm") && (0, mO.J)((0, zO.d)())
          }),
          DO = (0, kT.h)((OO => {
            const DO = (0, kT.o)(OO);
            null === OO.memoryKey && this.memory.forget(DO), DO === this.layerKey && (this.layerKey = null)
          }));
        let MO = -1 / 0;
        const TO = IO.g.onFrame((OO => {
            (0, zO.j)() || OO.timestampMs - MO < 100 || (MO = OO.timestampMs, (0, kT.g)())
          })),
          SO = OO => {
            OO.isTrusted && OO.target instanceof Element && IO.g.getActivePad() && this.noteChosenStop(OO.target)
          };
        return document.addEventListener("click", SO, !0), () => {
          OO(), DO(), TO(), document.removeEventListener("click", SO, !0), this.deactivate()
        }
      }
      noteChosenStop(OO) {
        var DO, MO;
        const TO = (0, kT.g)();
        if (!TO || !TO.root.contains(OO)) return;
        const SO = null !== (DO = null === (MO = OO.closest(".Dropdown-root")) || void 0 === MO ? void 0 : MO.querySelector(".Dropdown-control")) && void 0 !== DO ? DO : OO,
          HO = oT(SO, TO.root, this.getEnabledCandidates(TO.root));
        if (!HO) return;
        const IO = (0, kT.o)(TO.layer);
        IO === this.layerKey && TO.root === this.layerRoot || this.beginLayer(TO, IO), this.wasActive ? this.setFocus(HO, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = HO, this.lastFocusedCentre = (0, mO.B)(HO), this.rememberFocus(HO), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
      deactivate() {
        var OO;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const OO of this.dpadRepeats.values()) OO.reset();
          this.stickRepeat.reset(), null !== (OO = this.focused) && void 0 !== OO && OO.isConnected && FT(this.focused, null, (0, mO.B)(this.focused)), this.notify()
        }
      }
      setFocus(OO) {
        var DO;
        let {
          scroll: MO = !0,
          byUser: TO = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (TO && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), OO === this.focused) return;
        const SO = null !== (DO = this.focused) && void 0 !== DO && DO.isConnected ? this.focused : null;
        if (this.focused = OO, OO) {
          MO && (OO.classList.add(AT), OO.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), TO && ((OO, DO) => {
            const MO = DO.closest("[data-pad-friends-column]");
            MO && OO && !MO.contains(OO) && (oM = new WeakRef(OO))
          })(SO, OO);
          const DO = (0, mO.B)(OO);
          this.lastFocusedCentre = DO, this.movedInLayer && this.rememberFocus(OO), FT(SO, OO, DO), "false" === OO.getAttribute("aria-pressed") && OO.closest("[data-pad-select-on-focus]") && (0, mO.c)(OO)
        } else SO && FT(SO, null, (0, mO.B)(SO));
        this.notify()
      }
      rememberFocus(OO) {
        const DO = this.layerRoot;
        this.layerKey && DO && this.memory.remember(this.layerKey, OO, DO, (() => this.getEnabledCandidates(DO)))
      }
      noteCursorActivation(OO) {
        const DO = (0, kT.g)();
        if (!DO || !DO.root.contains(OO)) return;
        const MO = this.getEnabledCandidates(DO.root),
          TO = new Set(MO);
        let SO = OO;
        for (; SO && !TO.has(SO);) SO = SO === DO.root ? null : SO.parentElement;
        if (!(SO instanceof HTMLElement)) return;
        const HO = (0, kT.o)(DO.layer);
        this.memory.enter(HO), this.memory.remember(HO, SO, DO.root, (() => MO))
      }
      notePageEnteredByCursor(OO) {
        return this.memory.enter(OO)
      }
      recallStop(OO, DO) {
        return this.findRemembered(OO, DO)
      }
      focusWhenFound(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: OO,
          untilMs: performance.now() + DO,
          holdWhile: MO
        }
      }
      getEnabledCandidates(OO) {
        return (0, GO.f)(OO).filter((OO => !(0, GO.w)(OO)))
      }
      onFrame(OO) {
        var DO;
        const MO = (0, kT.g)();
        if (!MO) return;
        const TO = null !== (DO = this.findOpenDropdown(MO)) && void 0 !== DO ? DO : MO,
          SO = performance.now(),
          HO = (0, kT.o)(TO.layer);
        if (HO !== this.layerKey || TO.root !== this.layerRoot) {
          const DO = this.focused;
          if (null !== this.layerKey && TO.root === this.layerRoot && DO && (0, GO.v)(DO, TO.root)) this.continueLayer(HO, DO), this.wasActive || this.resume(TO.root, SO);
          else {
            const DO = !this.wasActive && !OO.wokeDevice,
              IO = "death" === this.layerKind || DO,
              uO = this.enterLayer(TO, HO);
            "popup" !== TO.layer.kind || TO !== MO || uO ? "menu" === TO.layer.kind && IO && "inGame" === kO.e.get("gameState") && !(0, IM.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = SO + RT.c) : (this.pressGuardExtends = DO, this.pressGuardUntilMs = SO + (DO ? RT.c : IO ? 500 : 250))
          }
        } else this.wasActive || this.resume(TO.root, SO);
        if (this.layerKind = TO.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), OO.wokeDevice && this.focusPointedStop(TO.root), this.validateFocus(TO, SO), SO < this.pressGuardUntilMs && this.pressGuardExtends && (OO.wasPressed((0, QO.i)("menuConfirm")) || OO.wasPressed((0, QO.i)("menuBack"))) && (this.pressGuardUntilMs = SO + RT.c), SO >= this.pressGuardUntilMs && this.handleButtons(OO, TO)) return;
        const IO = "hybrid" === XT();
        if (IO && (OO => {
            const DO = aT();
            return DO !== xT && (xT = DO, PT.lock()), PT.update(OO, (0, gO.i)().moveDeadzone)
          })(OO.leftStick)) return uO = this.getHandoff(), ET = QT(uO), gT = aT(), void LO.c.handOffHeldInput();
        var uO;
        this.handleDirections(OO, TO, SO, !IO), this.handleScroll(OO, TO)
      }
      findOpenDropdown(OO) {
        const DO = OO.root.querySelector(rT);
        if (!DO || !(0, GO.r)(DO)) return null;
        let MO = this.dropdownLayers.get(DO);
        return MO || (this.dropdownLayerCounter++, MO = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: OO.layer.kind,
          getRoot: () => DO,
          close: () => {
            (0, mO.m)(DO)
          },
          memoryKey: null
        }, this.dropdownLayers.set(DO, MO)), {
          layer: MO,
          root: DO,
          order: OO.order
        }
      }
      focusPointedStop(OO) {
        const DO = (0, zO.d)(),
          MO = DO ? document.elementFromPoint(DO.x, DO.y) : null;
        if (!MO || !OO.contains(MO)) return;
        const TO = oT(MO, OO, this.getEnabledCandidates(OO));
        TO && this.setFocus(TO, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(OO, DO) {
        const MO = this.beginLayer(OO, DO),
          TO = wT();
        return TO && vT(TO, OO.root) ? (this.takeOver(OO.root, TO, this.enteredLayerAtMs), MO) : (this.restoreLayerFocus(OO.root, MO), MO)
      }
      beginLayer(OO, DO) {
        return this.layerKey = DO, this.layerRoot = OO.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(DO)
      }
      restoreLayerFocus(OO, DO) {
        const MO = DO && this.layerKey ? this.findRemembered(OO, this.layerKey) : null;
        this.restoredFromMemory = null !== MO, this.setFocus(null !== MO && void 0 !== MO ? MO : this.pickInitial(OO, {
          waitForContent: !0
        }))
      }
      continueLayer(OO, DO) {
        this.layerKey = OO;
        const MO = this.memory.enter(OO);
        this.restoreOnFocusLoss = MO, this.movedInLayer && !MO && this.rememberFocus(DO)
      }
      resume(OO, DO) {
        var MO;
        const TO = wT();
        TO && vT(TO, OO) ? this.takeOver(OO, TO, DO) : null !== (MO = this.focused) && void 0 !== MO && MO.isConnected && FT(null, this.focused, (0, mO.B)(this.focused))
      }
      pickPreferred(OO) {
        var DO;
        return null !== (DO = this.layerKey ? this.findRemembered(OO, this.layerKey) : null) && void 0 !== DO ? DO : this.pickInitial(OO, {
          waitForContent: !0
        })
      }
      findRemembered(OO, DO) {
        return this.memory.has(DO) ? this.memory.recall(DO, this.getEnabledCandidates(OO)) : null
      }
      getHandoff() {
        var OO, DO, MO;
        const TO = null !== (OO = this.focused) && void 0 !== OO && OO.isConnected ? this.focused : null,
          SO = null !== (DO = this.layerRoot) && void 0 !== DO && DO.isConnected ? this.layerRoot : null;
        return {
          point: TO ? (0, mO.B)(TO) : null !== (MO = this.lastFocusedCentre) && void 0 !== MO ? MO : this.getLayerStartPoint(SO),
          element: TO,
          direction: null
        }
      }
      getLayerStartPoint(OO) {
        if (!OO) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const DO = this.pickInitial(OO, {
          includeDisabled: !0
        });
        return (0, mO.B)(null !== DO && void 0 !== DO ? DO : OO)
      }
      takeOver(OO, DO, MO) {
        const {
          element: TO,
          direction: SO,
          point: HO
        } = DO, IO = TO instanceof HTMLElement && (0, GO.v)(TO, OO) ? TO : null;
        if (!SO) {
          const DO = this.focused;
          return IO ? this.setFocus(IO, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(OO, HO), void(this.focused && this.focused === DO && this.focused.isConnected && FT(null, this.focused, (0, mO.B)(this.focused)))
        }
        if (this.dpadRepeats.get(SO).update(!0, MO), IO) return this.setFocus(IO, {
          scroll: !1,
          byUser: !0
        }), void this.move(OO, SO, MO, !0);
        const uO = this.getEnabledCandidates(OO),
          kO = uO.map(tT),
          aO = sM(new DOMRect(HO.x, HO.y, 0, 0), kO, SO),
          QO = aO >= 0 ? aO : yM(HO, kO);
        this.setFocus(QO >= 0 ? uO[QO] : this.pickInitial(OO), {
          byUser: !0
        })
      }
      focusNearest(OO, DO) {
        const MO = this.getEnabledCandidates(OO),
          TO = yM(DO, MO.map(tT));
        this.setFocus(TO >= 0 ? MO[TO] : this.pickInitial(OO), {
          byUser: !0
        })
      }
      pickDefault(OO) {
        let {
          includeDisabled: DO = !1,
          exclude: MO = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const TO = [...OO.querySelectorAll(hT)].filter((TO => (null === MO || void 0 === MO || !MO.has(TO)) && (DO ? (0, GO.A)(TO, OO) : (0, GO.v)(TO, OO)))),
          SO = WT(TO.map(iT));
        return SO >= 0 ? TO[SO] : null
      }
      pickNewAreaStart(OO, DO) {
        const MO = [...OO.querySelectorAll(BT)].filter(GO.r);
        for (const TO of [...(0, GO.i)(OO), ...MO]) {
          if (DO.has(TO)) continue;
          const OO = this.getEnabledCandidates(TO),
            MO = WT(OO.map(iT));
          if (MO >= 0) return OO[MO]
        }
        return null
      }
      pickInitial(OO) {
        let {
          includeDisabled: DO = !1,
          waitForContent: MO = !1,
          enteredAtMs: TO = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const SO = this.pickDefault(OO, {
          includeDisabled: DO
        });
        if (SO) return SO;
        const HO = OO => DO ? (0, GO.f)(OO) : this.getEnabledCandidates(OO);
        let IO = [];
        for (const gO of (0, GO.i)(OO))
          if (IO = HO(gO), IO.length > 0) break;
        if (0 === IO.length) {
          if (MO && performance.now() - TO < 1e4 && (0, GO.n)(OO)) return null;
          IO = HO(OO)
        }
        const uO = IO.map(tT),
          kO = fO(null),
          aO = IO.filter(((OO, DO) => NO(uO[DO], kO))),
          QO = aO.length > 0 ? aO : IO,
          LO = WT(QO.map(iT));
        return LO >= 0 ? QO[LO] : null
      }
      validateFocus(OO, DO) {
        if (this.pendingFocus) {
          var MO, TO;
          const SO = this.pendingFocus.find();
          if (SO && (0, GO.v)(SO, OO.root)) return this.pendingFocus = null, void this.setFocus(SO, {
            byUser: !0
          });
          DO > this.pendingFocus.untilMs && (null === (MO = (TO = this.pendingFocus).holdWhile) || void 0 === MO || !MO.call(TO)) && (this.pendingFocus = null)
        }
        const SO = this.focused,
          HO = !!SO && (0, GO.v)(SO, OO.root);
        if (!(!HO && SO && SO === this.lastActivated && DO - this.lastActivatedAtMs < 5e3 && OO.root.contains(SO) && (0, GO.r)(SO) && (0, GO.w)(SO))) {
          if (!HO && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = DO, void this.restoreLayerFocus(OO.root, !0);
          if ((!HO || !this.movedInLayer && !this.scrolledInLayer) && !(DO - this.lastRefocusCheckMs < (HO ? 200 : 50)))
            if (this.lastRefocusCheckMs = DO, HO) {
              const MO = DO - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(OO.root) : null,
                TO = null !== MO && void 0 !== MO ? MO : this.restoredFromMemory ? null : this.pickDefault(OO.root);
              TO && TO !== SO && this.setFocus(TO)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const DO = this.pendingFocus;
                return this.focusNearest(OO.root, this.lastFocusedCentre), void(this.pendingFocus = DO)
              }
              this.setFocus(this.pickPreferred(OO.root))
            }
        }
      }
      handleButtons(OO, DO) {
        if (OO.wasPressed((0, QO.i)("menuToggleCursor"))) return pT(this.getHandoff()), !0;
        if (OO.wasPressed((0, QO.i)("menuBack"))) {
          const OO = (0, mO.m)(DO.root);
          return OO ? this.setFocus(OO, {
            byUser: !0
          }) : vM(this, DO.root) || ((0, mO.f)(DO.root) ? this.returnToOpener(DO.root) : this.backToStrip(DO.root) || (0, kT.c)()), !0
        }
        const MO = (0, QO.i)("menuConfirm");
        var TO, SO, HO;
        OO.wasPressed(MO) && (this.confirmPressedOn = null !== (TO = this.focused) && void 0 !== TO && TO.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (SO = null === (HO = this.focused) || void 0 === HO ? void 0 : HO.getAttribute("data-pad-repeat")) && void 0 !== SO ? SO : null, this.confirmRepeated = OO.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (OO.wasReleased(MO)) {
          const OO = this.confirmPressedOn;
          if (this.confirmPressedOn = null, OO && !this.confirmRepeated && OO === this.focused && OO.isConnected && !(0, GO.w)(OO)) {
            const MO = OO.matches("[data-pad-tab]") ? OO.closest(JT) : null;
            MO ? this.enterTab(OO, MO, DO.root, performance.now()) : this.activate(OO)
          }
          return !0
        }
        return this.repeatConfirm(OO, MO), HT(this, OO, DO)
      }
      repeatConfirm(OO, DO) {
        const MO = this.confirmPressedOn;
        MO && null !== this.confirmRepeatKey && OO.isHeld(DO) && (MO === this.focused && MO.isConnected && !(0, GO.w)(MO) && MO.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? MO.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(MO)) : this.confirmRepeatKey = null)
      }
      backToStrip(OO) {
        const DO = this.focused;
        if (!(0, gO.i)().menuBackToCategories) return !1;
        const MO = null !== DO && void 0 !== DO && DO.isConnected ? this.tabStripNav.backToStrip(DO, this.getEnabledCandidates(OO), OO) : null;
        return MO && this.setFocus(MO, {
          byUser: !0
        }), null !== MO
      }
      returnToOpener(OO) {
        const DO = this.lastActivatedKey;
        DO && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var MO;
          return null !== (MO = this.getEnabledCandidates(OO).find((OO => (0, mO.E)(OO) === DO))) && void 0 !== MO ? MO : null
        })))
      }
      activate(OO) {
        var DO;
        if ((0, jT.e)(OO) || (0, mO.H)(OO)) return;
        this.lastActivatedKey = null !== (DO = (0, mO.E)(OO)) && void 0 !== DO ? DO : this.lastActivatedKey, this.lastActivated = OO, this.lastActivatedAtMs = performance.now(), this.rememberFocus(OO);
        const MO = this.layerRoot;
        if (MO) {
          const DO = new Set(MO.querySelectorAll(hT)),
            TO = new Set(MO.querySelectorAll(`[data-pad-initial-area], ${BT}`)),
            SO = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var SO;
            return (0, GO.v)(OO, MO) ? null : null !== (SO = this.pickDefault(MO, {
              exclude: DO
            })) && void 0 !== SO ? SO : this.pickNewAreaStart(MO, TO)
          }), 5e3, (() => OO.isConnected && (0, GO.w)(OO) && performance.now() - SO < 6e4))
        }(0, mO.c)(OO), (0, mO.i)(OO)
      }
      handleDirections(OO, DO, MO, TO) {
        const SO = lM(DO.layer.kind) ? (0, QO.i)("chat") : null;
        for (const uO of EO.y) {
          this.dpadRepeats.get(uO).update(OO.isHeld(uO), MO) && (uO !== SO || OO.wasPressed(uO)) && this.move(DO.root, uO, MO, !0)
        }
        const HO = TO ? (0, EO.k)(OO.leftStick, (0, gO.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          IO = this.stickRepeat.update((0, EO.bb)(HO), MO);
        if (IO && this.move(DO.root, IO, MO, !0), this.retryMove && MO >= this.retryMove.atMs) {
          const {
            direction: OO
          } = this.retryMove;
          this.retryMove = null, this.move(DO.root, OO, MO, !1)
        }
      }
      move(OO, DO, MO, TO) {
        var SO;
        let HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (SO = this.tabOpenWait) || void 0 === SO ? void 0 : SO.wait) && DO === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const IO = this.focused;
        if (!IO || !IO.isConnected) {
          const DO = this.pickInitial(OO);
          return void(DO && this.setFocus(DO, {
            byUser: !0
          }))
        }
        const uO = "Left" === DO || "Right" === DO,
          kO = uO ? (0, jT.e)(IO) : null;
        if (kO) return void kO.adjust("Left" === DO ? -1 : 1);
        const aO = OO => null !== OO.closest("[data-pad-friends-column]"),
          QO = aO(IO),
          LO = tT(IO),
          gO = uO || IO.closest(JT) ? null : (OO => {
            const DO = new Map;
            return MO => {
              const TO = MO.closest(JT);
              if (!TO) return !1;
              let SO = DO.get(TO);
              if (void 0 === SO) {
                const MO = tT(TO);
                SO = UM(OO, MO) && (MO.right <= OO.left || MO.left >= OO.right), DO.set(TO, SO)
              }
              return SO
            }
          })(LO),
          zO = null !== IO.closest(cT),
          EO = this.getEnabledCandidates(OO).filter((OO => OO !== IO && (uO || aO(OO) === QO) && !(null !== gO && void 0 !== gO && gO(OO)) && (zO || !OO.closest(cT)))),
          PO = EO.map(tT),
          xO = jO(IO, "y", OO),
          XO = fO(xO);
        if (!HO && !NO(LO, XO)) {
          const OO = EO.filter(((OO, DO) => NO(PO[DO], XO)));
          if (OO.length > 0) {
            const DO = {
              x: XO.left + XO.width / 2,
              y: XO.top + XO.height / 2
            };
            return void this.setFocus(OO[yM(DO, OO.map(tT))], {
              byUser: !0
            })
          }
        }
        const pO = uO ? ((OO, DO, MO) => {
            const TO = tT(OO),
              SO = OO.closest(JT),
              HO = SO ? tT(SO) : null;
            return DO.map(((DO, IO) => {
              const uO = MO[IO];
              if (uO.bottom > TO.top && uO.top < TO.bottom) return !0;
              const kO = DO.closest(JT);
              if (SO && HO) return kO !== SO && (null !== kO || uO.bottom <= HO.top || uO.top >= HO.bottom);
              if (kO) return !UM(TO, tT(kO));
              let aO = OO;
              for (let MO = OO.parentElement; MO && !MO.contains(DO); MO = MO.parentElement) aO = MO;
              const QO = tT(aO);
              return uO.right > QO.left && uO.left < QO.right
            }))
          })(IO, EO, PO) : void 0,
          wO = uO && !IO.closest(JT) ? (OO => OO.map((OO => !OO.closest(yT))))(EO) : void 0,
          CO = ((OO, DO) => {
            const MO = [];
            for (let SO = OO; SO; SO = SO.parentElement) MO.push(SO);
            const TO = new Map;
            return MO.forEach(((OO, DO) => {
              TO.set(OO, MO.length - 1 - DO)
            })), DO.map((OO => {
              for (let DO = OO; DO; DO = DO.parentElement) {
                const OO = TO.get(DO);
                if (void 0 !== OO) return OO
              }
              return -1
            }))
          })(IO, EO),
          ZO = uO ? "x" : "y",
          KO = jO(IO, ZO, OO);
        let UO = sM(LO, PO, DO, CO, pO, wO);
        if (UO >= 0 && KO && !KO.contains(EO[UO])) {
          const OO = EO.flatMap(((OO, DO) => KO.contains(OO) ? [DO] : [])),
            MO = DO => DO && OO.map((OO => DO[OO])),
            TO = sM(LO, OO.map((OO => PO[OO])), DO, OO.map((OO => CO[OO])), MO(pO), MO(wO));
          UO = TO >= 0 ? OO[TO] : UO
        }
        if (UO >= 0) return void this.moveTo(IO, EO[UO], EO, OO, DO, HO);
        if (!TO) return;
        const sO = "Right" === DO || "Down" === DO ? 1 : -1;
        if (KO && YO(KO, ZO, sO)) {
          const OO = "y" === ZO ? KO.clientHeight : KO.clientWidth;
          WO(KO, ZO, sO * OO * .5), this.retryMove = {
            direction: DO,
            atMs: MO + 80
          }
        }
      }
      moveTo(OO, DO, MO, TO, SO, HO) {
        const IO = this.tabStripNav.findTabContent(OO, DO, TO);
        IO && "true" !== OO.dataset.padSelected ? this.openTab(OO, IO, TO, SO) : HO && !IO || this.setFocus(this.tabStripNav.redirect(OO, DO, MO, TO), {
          byUser: !0
        })
      }
      openTab(OO, DO, MO, TO) {
        (0, mO.c)(OO), this.focusWhenFound((() => "true" !== OO.dataset.padSelected ? null : this.tabStripNav.pickContentStart(DO, this.getEnabledCandidates(MO), MO)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: TO
        }
      }
      enterTab(OO, DO, MO, TO) {
        this.move(MO, (OO => {
          const DO = [...OO.querySelectorAll(NT)].filter((DO => DO.closest(fT) === OO));
          if (DO.length >= 2) {
            const OO = DO[0].getBoundingClientRect(),
              MO = DO[1].getBoundingClientRect();
            return Math.abs(MO.top - OO.top) > Math.abs(MO.left - OO.left) ? "Right" : "Down"
          }
          const MO = OO.getBoundingClientRect();
          return MO.height > MO.width ? "Right" : "Down"
        })(DO), TO, !1, !0), this.focused !== OO || this.pendingFocus || this.activate(OO)
      }
      handleScroll(OO, DO) {
        const MO = (0, EO.k)(OO.rightStick, .2);
        if (0 === MO.x && 0 === MO.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const TO = OO.dtMs / 1e3;
        for (const HO of ["x", "y"]) {
          var SO;
          const OO = MO[HO];
          if (0 === OO) continue;
          const IO = null !== (SO = jO(this.focused, HO, DO.root)) && void 0 !== SO ? SO : yO(DO.root, HO);
          if (!IO) continue;
          const uO = Math.sign(OO) * OO * OO * 1500 * TO + this.scrollRemainder[HO],
            kO = Math.trunc(uO);
          this.scrollRemainder[HO] = uO - kO, 0 !== kO && (WO(IO, HO, kO), this.scrolledInLayer = !0)
        }
      }
    };
    var bT = MO(12022);
    var GT = MO(12559),
      nT = MO(12565);
    const OS = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      DS = {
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
          ...OS,
          minIntervalMs: 1e3
        },
        preview: {
          ...OS,
          minIntervalMs: 0
        }
      };
    const MS = new class {
        constructor(OO) {
          this.deps = OO, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = OO => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", OO))
          }
        }
        play(OO, DO) {
          const MO = DS[OO];
          if (!this.deps.isVibrationOn() || MO.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const TO = this.lastPlayedMs[OO];
          if (void 0 !== TO && DO - TO < MO.minIntervalMs) return !1;
          const SO = this.deps.getActuator();
          if (!SO) return !1;
          this.lastPlayedMs[OO] = DO;
          const {
            duration: HO,
            strongMagnitude: IO,
            weakMagnitude: uO
          } = MO;
          try {
            SO.playEffect("dual-rumble", {
              duration: HO,
              strongMagnitude: IO,
              weakMagnitude: uO
            }).catch(this.logFailure)
          } catch (kO) {
            this.logFailure(kO)
          }
          return !0
        }
      }({
        getActuator: () => (OO => {
          const DO = null === OO || void 0 === OO ? void 0 : OO.vibrationActuator;
          return "function" === typeof(null === DO || void 0 === DO ? void 0 : DO.playEffect) ? DO : null
        })(IO.g.getActiveGamepad()),
        isVibrationOn: () => (0, gO.i)().vibration,
        isPadInUse: zO.j
      }),
      TS = OO => {
        MS.play(OO, performance.now())
      };
    var SS = MO(12029),
      HS = MO(5791),
      IS = MO(718),
      uS = MO(27),
      kS = MO(1173);
    class aS {
      constructor(OO) {
        this.deps = OO
      }
      check() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const DO = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!DO) return "skipped";
        const MO = OO ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === MO || this.deps.readReportedVisitId() === MO ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(MO), this.deps.xL(DO, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const QS = "controllerUsageReportedVisit";
    var LS = MO(1804),
      gS = MO(2341),
      zS = MO(1926),
      ES = MO(1540);
    const PS = OO => ({
        translationKey: `controller:${OO}`
      }),
      xS = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: PS("padButtonView"),
        Menu: PS("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: PS("padButtonDpadUp"),
        Down: PS("padButtonDpadDown"),
        Left: PS("padButtonDpadLeft"),
        Right: PS("padButtonDpadRight"),
        Home: PS("padButtonHome"),
        LeftStick: PS("padButtonLeftStick"),
        RightStick: PS("padButtonRightStick")
      },
      XS = {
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
          View: PS("padButtonCreate"),
          Menu: PS("padButtonOptions")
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
      pS = (OO, DO) => {
        var MO;
        const TO = null !== (MO = XS[OO][DO]) && void 0 !== MO ? MO : xS[DO];
        return "string" === typeof TO ? TO : (0, SO.z)(ES.d.get().getCurrentLanguageCode(), TO.translationKey)
      },
      wS = OO => {
        let {
          glyph: DO,
          family: MO,
          className: TO
        } = OO;
        const SO = (0, zO.I)(),
          HO = null !== MO && void 0 !== MO ? MO : SO,
          IO = (0, SS.g)(HO, DO);
        return (0, hO.jsx)("span", {
          className: qO()("ControllerGlyph", TO),
          role: "img",
          "aria-label": pS(HO, DO),
          style: {
            "--pad-glyph-mask": `url(${IO})`,
            "--pad-glyph-aspect": (0, SS.e)(HO, DO)
          }
        })
      };
    var CS = MO(2558);
    const ZS = OO => {
      let {
        action: DO
      } = OO;
      const {
        t: MO
      } = (0, SO.E)();
      switch (DO.kind) {
        case "reload":
          return (0, hO.jsx)("span", {
            children: MO("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, hO.jsx)(CS.d, {
            text: DO.description ? [{
              icon: DO.icon
            }, ` ${DO.description}`] : [{
              icon: DO.icon
            }]
          });
        case "touchButton":
          return (0, hO.jsx)(CS.d, {
            text: DO.label
          })
      }
    };
    var KS = MO(12567);
    const US = OO => {
      let {
        hold: DO
      } = OO;
      return (0, hO.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${DO.holdMs}ms`
        },
        children: (0, hO.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, DO.id)
    };
    var sS = MO(12587),
      AS = MO(12596),
      RS = MO(12602),
      jS = MO(12585);
    const eS = () => {
        const {
          gameState: OO
        } = (0, kO.n)(["gameState"]), DO = (0, zO.F)(), [TO, SO] = (0, lO.useState)(!1), [HO, IO] = (0, lO.useState)(!1);
        return (0, lO.useEffect)((() => {
          "inGame" === OO && SO(!0)
        }), [OO]), (0, lO.useEffect)((() => {
          if (!TO) return;
          let OO = null,
            DO = !1;
          return Promise.all([MO.e(104), MO.e(125), MO.e(350), MO.e(351), MO.e(115), MO.e(323), MO.e(170)]).then((() => MO(43777))).then((OO => OO.startWasmPadGameplay)).then((MO => {
            DO || (OO = MO())
          })).catch((OO => {
            console.error("Pad gameplay failed to load", OO), DO || IO(!0)
          })), () => {
            var MO;
            DO = !0, null === (MO = OO) || void 0 === MO || MO()
          }
        }), [TO]), (0, lO.useEffect)((() => {
          HO && DO && (IO(!1), LS.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((OO => {
            !0 === OO && (0, gS.reloadBloxd)()
          })))
        }), [HO, DO]), (0, hO.jsxs)(hO.Fragment, {
          children: [(0, hO.jsx)(yS, {}), (0, hO.jsx)(iS, {}), (0, hO.jsx)(YS, {})]
        })
      },
      yS = () => {
        const {
          t: OO
        } = (0, SO.E)(), DO = (0, zO.F)(), {
          gameState: MO,
          isUiHidden: TO
        } = (0, kO.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: HO
        } = (0, gO.p)(), IO = (0, KS.g)(), uO = (0, KS.j)(), [aO, LO] = (0, lO.useState)(RS.c);
        return (0, zS.f)(jS.n, LO), !DO || HO || TO || "inGame" !== MO || !IO && !aO ? null : (0, hO.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [IO && (0, hO.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, hO.jsx)(wS, {
              glyph: (0, QO.i)("actionButton")
            }), (0, hO.jsx)(ZS, {
              action: IO
            }), uO && (0, hO.jsx)("span", {
              className: "PadActionHintMore",
              children: OO("controller:gameplayActionWheelHint")
            })]
          }), aO && (0, hO.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, hO.jsx)(wS, {
              glyph: (0, QO.i)("pickBlock")
            }), (0, hO.jsx)("span", {
              children: OO("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      iS = () => {
        const {
          t: OO
        } = (0, SO.E)(), DO = (0, zO.F)(), {
          gameState: MO,
          isUiHidden: TO
        } = (0, kO.n)(["gameState", "isUiHidden"]), [HO, IO] = (0, lO.useState)(sS.b);
        return (0, zS.f)(jS.k, IO), DO && !TO && "inGame" === MO && HO ? (0, hO.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, hO.jsx)("span", {
            children: OO("controller:gameplayDropStack")
          }), (0, hO.jsx)(US, {
            hold: HO
          })]
        }) : null
      },
      YS = () => {
        const {
          t: OO
        } = (0, SO.E)(), DO = (0, zO.F)(), {
          gameState: MO,
          isUiHidden: TO
        } = (0, kO.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: HO
        } = (0, gO.p)(), [IO, uO] = (0, lO.useState)(AS.d);
        return (0, zS.f)(jS.i, uO), DO && !TO && "inGame" === MO && IO ? (0, hO.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!HO && (0, hO.jsx)(wS, {
            glyph: (0, QO.i)("attack")
          }), (0, hO.jsx)("span", {
            children: OO("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var WS = MO(12608),
      fS = MO(4238),
      NS = MO(12005);
    const lS = OO => OO && !(0, WS.e)(LM.c.get("shopInfo")),
      dS = () => {
        const OO = "inGame" === (0, kO.n)(["gameState"]).gameState;
        return (0, fS.g)("shopInfo", (() => {
          (0, NS.h)(lS(OO))
        })), (0, lO.useEffect)((() => {
          (0, NS.h)(lS(OO))
        }), [OO]), null
      },
      qS = () => {
        const {
          t: OO
        } = (0, SO.E)(), {
          hideButtonHints: DO
        } = (0, gO.p)();
        (0, zO.I)();
        const MO = (0, qD.n)();
        return (0, lO.useEffect)((() => (() => {
          const OO = LO.c.register({
              name: "inventory",
              isActive: SM.isActive,
              onFrame: SM.onFrame,
              onDeactivate: SM.onDeactivate,
              wakePressActs: SM.wakePressActs
            }),
            DO = OO => {
              SM.noteRealPointer(OO), SM.shouldBlockRealPointer(OO) && OO.stopPropagation()
            };
          for (const IO of HM) window.addEventListener(IO, DO, !0);
          const MO = (0, bO.n)((() => {
              "inventory" !== LO.c.getActiveConsumerName() && SM.forgetSurface()
            })),
            TO = OO => {
              const DO = OO.target;
              (0, zO.j)() && (0, oO.g)(DO) && DO.closest(ZD) && (0, bO.k)() && (0, bO.s)(DO)
            };
          document.addEventListener("focusout", TO, !0);
          const {
            invalidate: SO,
            onScroll: HO
          } = SM.targets;
          return document.addEventListener("scroll", HO, !0), window.addEventListener("resize", SO), () => {
            OO(), MO();
            for (const OO of HM) window.removeEventListener(OO, DO, !0);
            document.removeEventListener("scroll", HO, !0), document.removeEventListener("focusout", TO, !0), window.removeEventListener("resize", SO), SM.targets.disconnect()
          }
        })()), []), (0, hO.jsxs)(hO.Fragment, {
          children: [(0, hO.jsx)(BO, {
            placer: SM.ring,
            className: "InventorySlotCursorRing"
          }), MO.showing && !DO && (0, hO.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: VO(MO).map((DO => {
              let {
                actions: TO,
                labelKey: SO
              } = DO;
              return (0, hO.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [TO.map((OO => (0, hO.jsx)(wS, {
                  glyph: (0, QO.i)(OO)
                }, OO))), (0, hO.jsx)("span", {
                  children: OO(`controller:${SO}`)
                }), "inventoryDrop" === SO && MO.dropStackHold && (0, hO.jsx)(US, {
                  hold: MO.dropStackHold
                })]
              }, SO)
            }))
          })]
        })
      },
      hS = [{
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
      rS = OO => Array.from(OO).map((OO => ({
        type: "char",
        char: OO,
        width: 1
      }))),
      cS = function(OO) {
        return {
          type: "command",
          command: OO,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      JS = [cS("page", 2), cS("otherPage"), cS("caretLeft"), cS("space", 3), cS("caretRight"), cS("close", 1.5), cS("submit", 1.5)],
      BS = [cS("page", 2), cS("otherPage"), cS("caretLeft"), cS("space", 2), cS("caretRight"), cS("newline"), cS("close", 1.5), cS("submit", 1.5)],
      mS = [
        [...rS("1234567890"), cS("backspace")], rS("qwertyuiop/"), rS("asdfghjkl'?"), [cS("shift", 2), ...rS("zxcvbnm,.")]
      ],
      FS = [
        [...rS("1234567890"), cS("backspace")], rS("!@#$%^&*()/"), rS('-_=+[]{};:"'), rS("~`|\\<>'\u20ac\xa3,.")
      ],
      tS = {
        letters: mS,
        accents: [
          [...rS("1234567890"), cS("backspace")], rS("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), rS("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [cS("shift", 2), ...rS("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: FS
      },
      oS = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      vS = (OO, DO) => "letters" === OO ? DO ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === OO ? "symbols" : "accents"
      },
      VS = function(OO, DO) {
        const MO = ((OO, DO) => [...tS[OO], DO ? BS : JS])(OO, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === DO) return MO;
        const TO = Math.min(2, bS(MO[0]) / DO);
        return [Array.from({
          length: DO
        }, ((OO, DO) => ({
          type: "phrase",
          phraseIndex: DO,
          width: TO
        }))), ...MO]
      },
      bS = OO => OO.reduce(((OO, DO) => OO + DO.width), 0),
      GS = OO => Math.max(...OO.map(bS)),
      nS = (OO, DO) => {
        const MO = OO[DO.row];
        let TO = (GS(OO) - bS(MO)) / 2;
        for (let SO = 0; SO < DO.col; SO++) TO += MO[SO].width;
        return TO + MO[DO.col].width / 2
      },
      OH = (OO, DO, MO) => {
        let TO = 0,
          SO = 1 / 0;
        for (let HO = 0; HO < OO[DO].length; HO++) {
          const IO = Math.abs(nS(OO, {
            row: DO,
            col: HO
          }) - MO);
          IO < SO - 1e-9 && (TO = HO, SO = IO)
        }
        return TO
      },
      DH = (OO, DO) => {
        const MO = Math.max(0, Math.min(OO.length - 1, DO.row));
        return {
          row: MO,
          col: Math.max(0, Math.min(OO[MO].length - 1, DO.col))
        }
      },
      MH = (OO, DO, MO) => "once" === OO && DO - MO <= 400 ? "caps" : "off" === OO ? "once" : "off",
      TH = (OO, DO) => "once" === OO && (OO => OO.toLowerCase() !== OO.toUpperCase())(DO) ? "off" : OO,
      SH = (OO, DO, MO) => {
        if ("symbols" === DO || "off" === MO) return OO;
        const TO = OO.toUpperCase();
        return 1 === TO.length ? TO : OO
      };
    var HH = MO(12455),
      IH = MO(12624);
    const uH = {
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
      kH = ["pI", "nameTag"],
      aH = OO => {
        const DO = OO.target instanceof HTMLTextAreaElement && !kH.includes(OO.kind);
        return VS(OO.page, "chat" === OO.kind ? IH.f.length : 0, DO)
      },
      QH = OO => {
        const DO = OO.getBoundingClientRect(),
          MO = window.innerHeight,
          TO = DO.top + DO.height / 2 < MO / 2 ? "bottom" : "top",
          SO = "bottom" === TO ? MO - DO.bottom - 6 : DO.top - 6;
        return {
          placement: TO,
          maxHeightPx: Math.min(.46 * MO, Math.max(.3 * MO, SO))
        }
      },
      LH = OO => {
        (0, WM.g)(OO) ? (0, WM.c)().close(): (VT.noteChosenStop(OO), OO.blur())
      };
    class gH {
      constructor(OO) {
        this.host = OO, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(OO, DO) {
        this.phraseTexts = OO, this.phrasesFill = DO
      }
      pressKey(OO) {
        const DO = this.host.getState(),
          MO = aH(DO),
          TO = MO[OO.row][OO.col];
        this.host.setState({
          ...DO,
          focus: OO,
          preferredX: nS(MO, OO)
        }), "char" === TO.type ? this.typeChar(TO.char) : "command" === TO.type ? this.runCommand(TO.command) : this.sendPhrase(TO.phraseIndex)
      }
      runCommand(OO) {
        const DO = this.host.getState();
        switch (OO) {
          case "backspace":
            (0, oO.b)(DO.target);
            break;
          case "space":
            (0, oO.e)(DO.target, " ");
            break;
          case "newline":
            (0, oO.e)(DO.target, "\n");
            break;
          case "caretLeft":
            (0, oO.h)(DO.target, -1);
            break;
          case "caretRight":
            (0, oO.h)(DO.target, 1);
            break;
          case "shift": {
            const OO = performance.now();
            this.host.setState({
              ...DO,
              shift: MH(DO.shift, OO, this.lastShiftPressMs)
            }), this.lastShiftPressMs = OO;
            break
          }
          case "page":
          case "otherPage": {
            const MO = vS(DO.page, DO.accentsFirst)[OO];
            this.host.setState({
              ...DO,
              page: MO,
              focus: DH(aH({
                ...DO,
                page: MO
              }), DO.focus)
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
            (0, WM.g)(DO.target) && (0, WM.c)().selectNextChannel()
        }
      }
      submit() {
        var OO, DO;
        const {
          target: MO
        } = this.host.getState();
        this.host.hide(), (0, WM.g)(MO) ? (0, WM.c)().submit() : (VT.noteChosenStop(MO), null === (OO = (DO = (0, WM.d)(MO)).submit) || void 0 === OO || OO.call(DO), document.activeElement === MO && MO.blur())
      }
      close() {
        const {
          target: OO
        } = this.host.getState();
        this.host.hide(), LH(OO)
      }
      typeChar(OO) {
        const {
          target: DO,
          page: MO,
          shift: TO
        } = this.host.getState();
        (0, oO.e)(DO, SH(OO, MO, TO)), this.host.setState({
          ...this.host.getState(),
          shift: TH(TO, OO)
        })
      }
      sendPhrase(OO) {
        if (this.phrasesFill) {
          const {
            target: DO
          } = this.host.getState(), MO = this.phraseTexts[OO];
          MO && (DO.setSelectionRange(0, DO.value.length), (0, oO.e)(DO, MO))
        } else IH.i.claim(performance.now()) && (this.host.hide(), (0, WM.c)().sendLine(this.phraseTexts[OO]))
      }
    }
    var zH = MO(12477);
    const EH = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      PH = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class xH {
      constructor(OO, DO) {
        this.host = OO, this.editor = DO, this.lastDirection = null, this.navRepeat = new EO.b((0, PO.b)(EH)), this.commandRepeats = new Map(hS.filter((OO => {
          let {
            repeats: DO
          } = OO;
          return DO
        })).map((OO => {
          let {
            command: DO
          } = OO;
          return [DO, (0, PO.b)(PH)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const OO of this.commandRepeats.values()) OO.reset()
      }
      onVisibleFrame(OO) {
        const DO = performance.now();
        for (const {
            command: SO,
            action: HO
          }
          of hS) {
          const MO = (0, QO.i)(HO),
            TO = this.commandRepeats.get(SO);
          if ((TO ? TO.update(OO.isHeld(MO), DO) : OO.wasPressed(MO)) && (this.editor.runCommand(SO), !this.host.getState().visible)) return
        }
        if (OO.wasPressed((0, QO.i)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const MO = this.readNavDirection(OO);
        this.lastDirection = MO;
        const TO = this.navRepeat.update(MO, DO);
        TO && this.navigate(TO)
      }
      onHiddenFrame(OO, DO) {
        var MO;
        if (OO.wasPressed((0, QO.i)("keyboardClose"))) return void LH(DO);
        const TO = (0, QO.i)("keyboardType");
        if (OO.wasPressed(TO)) return LO.c.consumeButton(TO), void this.host.open(DO);
        const SO = this.readNavDirection(OO),
          HO = null !== SO && SO !== this.lastDirection;
        if (this.lastDirection = SO, !HO || (0, WM.g)(DO)) return;
        const IO = (null === (MO = (0, kT.g)()) || void 0 === MO ? void 0 : MO.root.contains(DO)) || null !== DO.closest(".EntireInventoryWrapper");
        LH(DO), IO && LO.c.handOffHeldInput()
      }
      navigate(OO) {
        const DO = this.host.getState();
        if ("Up" === OO && 0 === DO.focus.row && "chat" === DO.kind) return (0, WM.c)().stepHistory(), void this.host.setState({
          ...DO
        });
        const MO = ((OO, DO, MO, TO) => {
          if ("Left" === MO || "Right" === MO) {
            const TO = OO[DO.row].length,
              SO = (DO.col + ("Right" === MO ? 1 : -1) + TO) % TO,
              HO = {
                row: DO.row,
                col: SO
              };
            return {
              pos: HO,
              preferredX: nS(OO, HO)
            }
          }
          const SO = (DO.row + ("Down" === MO ? 1 : -1) + OO.length) % OO.length;
          return {
            pos: {
              row: SO,
              col: OH(OO, SO, TO)
            },
            preferredX: TO
          }
        })(aH(DO), DO.focus, OO, DO.preferredX);
        this.host.setState({
          ...DO,
          focus: MO.pos,
          preferredX: MO.preferredX
        })
      }
      readNavDirection(OO) {
        for (const DO of EO.y)
          if (OO.isHeld(DO)) return DO;
        return (0, EO.bb)((0, EO.k)(OO.leftStick, (0, gO.i)().moveDeadzone))
      }
    }
    const XH = ["Up", "Down", "Left", "Right"],
      pH = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const wH = new class {
      constructor() {
        this.state = uH, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new gH(this), this.padInput = new xH(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(OO) {
        const DO = OO.visible !== this.state.visible;
        this.state = OO;
        for (const MO of this.listeners) MO();
        DO && aO.k.kL(zH.e, OO.visible)
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      install() {
        const OO = LO.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, oO.g)(document.activeElement),
            onFrame: OO => {
              this.onFrame(OO)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: OO => XH.includes(OO) || !this.state.visible && OO === (0, QO.i)("keyboardType")
          }),
          DO = OO => {
            const DO = OO.target;
            (0, oO.g)(DO) && (DO === this.pendingChatInput || (0, zO.j)() ? this.open(DO) : this.state.visible && DO !== this.state.target && (this.ownedField = null, this.hide()))
          },
          MO = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          TO = OO => {
            OO.isTrusted && this.state.visible && (OO => !OO.repeat && !pH.has(OO.key) && !(0, HH.e)(OO.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(OO.key))(OO) && this.hide()
          },
          SO = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...QH(this.state.target)
            })
          };
        document.addEventListener("focusin", DO, !0), document.addEventListener("focusout", MO, !0), window.addEventListener("keydown", TO, !0), window.addEventListener("resize", SO);
        const HO = aO.k.subscribe(jS.c, (() => {
            this.openChat()
          })),
          IO = aO.k.subscribe(zH.h, (OO => {
            this.openForField(OO)
          }));
        return () => {
          OO(), document.removeEventListener("focusin", DO, !0), document.removeEventListener("focusout", MO, !0), window.removeEventListener("keydown", TO, !0), window.removeEventListener("resize", SO), aO.k.unsubscribe(HO), aO.k.unsubscribe(IO), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const OO = (0, WM.c)();
        OO ? document.activeElement !== OO.input ? (this.clearPendingChat(), this.pendingChatInput = OO.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), OO.open()) : this.open(OO.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(OO) {
        (0, oO.g)(OO) ? (document.activeElement !== OO && OO.focus(), document.activeElement === OO && this.open(OO)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", OO)
      }
      open(OO) {
        var DO;
        if (this.clearPendingChat(), this.ownedField = OO, this.state.visible && this.state.target === OO) return;
        this.restoreInputMode(), (0, oO.l)(OO), this.savedInputMode = OO.getAttribute("inputmode"), OO.setAttribute("inputmode", "none");
        const MO = {
          ...uH,
          visible: !0,
          target: OO,
          kind: (0, WM.g)(OO) ? "chat" : null !== (DO = (0, WM.d)(OO).kind) && void 0 !== DO ? DO : null,
          accentsFirst: (TO = ES.d.get().getCurrentLanguageCode(), oS.has(TO)),
          ...QH(OO)
        };
        var TO;
        const SO = aH(MO),
          HO = ((OO, DO) => {
            for (let MO = 0; MO < OO.length; MO++) {
              const TO = OO[MO].findIndex((OO => "char" === OO.type && OO.char === DO));
              if (-1 !== TO) return {
                row: MO,
                col: TO
              }
            }
            return null
          })(SO, "q");
        this.padInput.reset(), this.setState({
          ...MO,
          focus: HO,
          preferredX: nS(SO, HO)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(uH))
      }
      onFrame(OO) {
        if (this.releaseLostField()) return;
        const DO = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(OO) : (0, oO.g)(DO) && this.padInput.onHiddenFrame(OO, DO)
      }
      releaseLostField() {
        const OO = this.ownedField;
        return !(null === OO || OO.isConnected && document.activeElement === OO) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: OO
        } = this.state;
        OO && (null === this.savedInputMode ? OO.removeAttribute("inputmode") : OO.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var CH = MO(12627),
      ZH = MO(5492),
      KH = MO(1564);
    const UH = new Map(hS.map((OO => {
        let {
          command: DO,
          action: MO
        } = OO;
        return [DO, MO]
      }))),
      sH = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      AH = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        pI: "controller:keyboardTargetBookTitle"
      },
      RH = OO => {
        const DO = (() => {
          const [, OO] = (0, lO.useReducer)((OO => OO + 1), 0);
          return OO
        })();
        (0, lO.useEffect)((() => {
          if (!OO) return;
          const MO = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const SO of MO) OO.addEventListener(SO, DO);
          document.addEventListener("selectionchange", DO);
          const TO = new MutationObserver(DO);
          return TO.observe(OO, {
            attributeFilter: ["placeholder"]
          }), () => {
            TO.disconnect();
            for (const TO of MO) OO.removeEventListener(TO, DO);
            document.removeEventListener("selectionchange", DO)
          }
        }), [OO, DO])
      },
      jH = OO => {
        OO.preventDefault()
      },
      eH = OO => {
        "mouse" !== OO.pointerType && OO.preventDefault()
      },
      yH = () => {
        var OO;
        const {
          t: DO
        } = (0, SO.E)(), MO = (() => {
          const [OO, DO] = (0, lO.useState)(wH.getState());
          return (0, lO.useEffect)((() => wH.subscribe((() => {
            DO(wH.getState())
          }))), []), OO
        })(), TO = (0, zO.F)(), HO = (0, lO.useRef)(null);
        (0, gO.p)(), (0, zO.I)(), (0, lO.useEffect)((() => {
          const OO = wH.install(),
            DO = null;
          return () => {
            OO(), null === DO || void 0 === DO || DO()
          }
        }), []);
        const IO = (0, CH.n)(),
          uO = MO.visible && "chat" === MO.kind ? MO.target : null;
        RH(uO);
        const kO = null !== (OO = null === uO || void 0 === uO ? void 0 : uO.value) && void 0 !== OO ? OO : "",
          aO = (0, IH.d)(kO, kO.startsWith("/") ? (0, ZH.h)() : [], IH.f.length),
          LO = kO.startsWith("/"),
          EO = LO ? IH.f.map(((OO, DO) => {
            var MO;
            return null !== (MO = aO[DO]) && void 0 !== MO ? MO : ""
          })) : IO;
        if ((0, lO.useEffect)((() => {
            wH.editor.setPhraseRow(EO, LO)
          })), (0, lO.useEffect)((() => {
            const OO = HO.current;
            if (OO) return OO.addEventListener("touchstart", jH, {
              passive: !1
            }), () => {
              OO.removeEventListener("touchstart", jH)
            }
          }), [MO.visible]), !MO.visible) return null;
        const PO = aH(MO),
          xO = GS(PO),
          XO = OO => "char" === OO.type ? SH(OO.char, MO.page, MO.shift) : "phrase" === OO.type ? EO[OO.phraseIndex] : (OO => {
            switch (OO) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === MO.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return sH[vS(MO.page, MO.accentsFirst)[OO]];
              case "space":
                return DO("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return DO("chat" === MO.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(OO.command),
          pO = OO => {
            wH.editor.pressKey(OO)
          };
        return (0, hO.jsxs)(KH.b, {
          level: 3,
          ref: HO,
          className: qO()(WM.o, "top" === MO.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: MO.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": PO.length,
            "--pad-keyboard-height": `${MO.maxHeightPx}px`
          },
          onPointerDown: eH,
          onMouseDown: jH,
          children: [(0, hO.jsx)(iH, {
            target: MO.target,
            label: MO.kind ? DO(AH[MO.kind]) : MO.target.placeholder || DO("controller:keyboardTargetText")
          }), (0, hO.jsx)("div", {
            className: "PadKeyboardRows",
            children: PO.map(((OO, DO) => (0, hO.jsx)("div", {
              className: qO()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === OO[0].type
              }),
              children: OO.map(((OO, SO) => {
                const HO = TO && MO.focus.row === DO && MO.focus.col === SO,
                  IO = "command" === OO.type ? UH.get(OO.command) : void 0;
                return (0, hO.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: OO.width / xO * 100 + "%"
                  },
                  children: (0, hO.jsxs)(KH.b, {
                    level: 2,
                    className: qO()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: HO,
                      PadKeyboardKeyCommand: "command" === OO.type,
                      PadKeyboardKeyPhrase: "phrase" === OO.type,
                      PadKeyboardKeyActive: "command" === OO.type && "shift" === OO.command && "off" !== MO.shift,
                      PadKeyboardKeySubmit: "command" === OO.type && "submit" === OO.command
                    }),
                    role: "button",
                    onClick: () => {
                      pO({
                        row: DO,
                        col: SO
                      })
                    },
                    onTouchEnd: OO => {
                      var MO, TO;
                      OO.preventDefault(), MO = OO.changedTouches[0], TO = OO.currentTarget.getBoundingClientRect(), MO && MO.clientX >= TO.left && MO.clientX <= TO.right && MO.clientY >= TO.top && MO.clientY <= TO.bottom && pO({
                        row: DO,
                        col: SO
                      })
                    },
                    children: [(0, hO.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: XO(OO)
                    }), TO && IO && (0, hO.jsx)(wS, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, QO.i)(IO)
                    })]
                  })
                }, SO)
              }))
            }, DO)))
          })]
        })
      },
      iH = OO => {
        let {
          target: DO,
          label: MO
        } = OO;
        RH(DO);
        const TO = (0, lO.useRef)(null),
          SO = (0, lO.useRef)(null),
          HO = DO instanceof HTMLTextAreaElement;
        (0, lO.useLayoutEffect)((() => {
          const OO = TO.current,
            DO = SO.current;
          HO ? OO.scrollTop = DO.offsetTop - OO.clientHeight / 2 : OO.scrollLeft = DO.offsetLeft - OO.clientWidth / 2
        }));
        const {
          value: IO,
          start: uO,
          end: kO
        } = (0, oO.n)(DO), aO = "password" === DO.type ? "\u2022".repeat(IO.length) : IO;
        return (0, hO.jsxs)(KH.b, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, hO.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: MO
          }), (0, hO.jsxs)("div", {
            ref: TO,
            className: qO()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: HO
            }),
            children: [(0, hO.jsx)("span", {
              children: aO.slice(0, uO)
            }), (0, hO.jsx)("span", {
              ref: SO,
              className: "PadKeyboardCaret"
            }), uO !== kO && (0, hO.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: aO.slice(uO, kO)
            }), (0, hO.jsx)("span", {
              children: aO.slice(kO)
            }), 0 === aO.length && DO.placeholder && DO.placeholder !== MO && (0, hO.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: DO.placeholder
            })]
          })]
        })
      };
    var YH = MO(1856),
      WH = MO(6353);
    const fH = function() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        return DO.map(QO.i)
      },
      NH = (OO, DO) => {
        const MO = VM(OO);
        return MO ? [{
          glyphs: [MO],
          labelKey: DO
        }] : []
      },
      lH = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      dH = "--pad-hint-bar-clearance",
      qH = "[data-pad-hint-bar-avoid]",
      hH = OO => {
        const DO = [];
        for (const MO of OO)(0, GO.r)(MO) && DO.push(MO.getBoundingClientRect());
        return DO
      },
      rH = OO => {
        if (!OO) return null;
        const DO = (0, kT.g)(),
          MO = DO ? hH(((OO, DO) => {
            const MO = OO.closest(qH);
            return MO ? [MO] : ("popup" === DO ? document : OO).querySelectorAll(qH)
          })(DO.root, DO.layer.kind)) : [],
          TO = !DO || DO.root.hasAttribute("data-pad-shows-hud");
        if (((0, WH.j)(null === DO || void 0 === DO ? void 0 : DO.layer.kind, (0, WH.l)()) || TO) && MO.push(...hH(document.querySelectorAll(lH.join(",")))), 0 === MO.length) return null;
        const {
          width: SO,
          height: HO
        } = OO.getBoundingClientRect(), IO = window.innerHeight - 8, uO = (0, WH.o)(IO, {
          width: SO,
          height: HO
        }, window.innerWidth / 2, MO, 8);
        return uO === IO ? null : Math.round(window.innerHeight - uO)
      },
      cH = OO => {
        const DO = document.documentElement.style,
          MO = OO ? `${Math.round(window.innerHeight-OO.getBoundingClientRect().top)}px` : "";
        DO.getPropertyValue(dH) !== MO && (MO ? DO.setProperty(dH, MO) : DO.removeProperty(dH))
      },
      JH = () => {
        const {
          t: OO
        } = (0, SO.E)(), {
          hideButtonHints: DO
        } = (0, gO.p)(), MO = (0, zO.F)(), [TO, HO] = (0, lO.useState)(!1), [IO, aO] = (0, lO.useState)([]), [PO, xO] = (0, lO.useState)(null), XO = (0, lO.useRef)(null), pO = (0, lO.useRef)(null);
        (0, zS.f)(zH.e, (OO => {
          HO(OO)
        })), (0, zS.f)(WH.n, (() => {
          var OO;
          null === (OO = pO.current) || void 0 === OO || OO.call(pO)
        }));
        const wO = MO && !DO && !TO;
        return (0, lO.useEffect)((() => {
          if (!wO) return;
          let OO = null;
          const DO = () => {
            const DO = (() => {
                var OO;
                const DO = LO.c.getActiveConsumerName(),
                  MO = (0, WH.g)();
                if (MO) {
                  const OO = (0, QO.i)(MO),
                    DO = "emoteWheel" === MO && "wheel" === (0, gO.i)().emoteButton || !(0, EO.F)(LO.c.getLastFrame().values, OO) ? {
                      glyphs: fH("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [OO],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, QO.y)(OO)],
                    labelKey: "controller:wheelChoose"
                  }, DO, {
                    glyphs: fH("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const TO = (0, kT.g)();
                if (!TO || "focus" !== DO && "cursor" !== DO) return (0, WH.c)(QO.i);
                const SO = [],
                  HO = {
                    glyphs: fH("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  IO = (0, mO.A)(TO.root),
                  uO = IO ? !(0, GO.w)(IO) : Boolean(TO.layer.close),
                  aO = !IO && TO.layer.closeLabelKey ? TO.layer.closeLabelKey : HO.labelKey,
                  zO = uO ? [{
                    ...HO,
                    labelKey: aO
                  }] : [],
                  PO = lM(TO.layer.kind) ? [{
                    glyphs: fH("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === DO) return SO.push({
                  glyphs: fH("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), SO.push({
                  glyphs: fH("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), SO.push(...zO), SO.push(...PO), SO.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), KT() && SO.push({
                  glyphs: fH("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), SO;
                const xO = VT.getFocused();
                xO && (0, jT.e)(xO) ? SO.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : xO && (0, mO.H)(xO) ? SO.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : SO.push({
                  glyphs: fH("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const XO = xO ? null === (OO = XM(xO)) || void 0 === OO ? void 0 : OO.dataset.padSecondary : void 0;
                XO && SO.push({
                  glyphs: fH("menuSecondary"),
                  labelKey: XO
                }), SO.push(...null !== xO && void 0 !== xO && xO.closest("[data-pad-friends-column]") ? [HO] : zO), SO.push(...PO);
                const pO = "home" === TO.layer.kind;
                if (OT(TO.root) || !cM(TO.root) && !DT(TO) ? pO && SO.push({
                    glyphs: fH("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : SO.push({
                    glyphs: fH("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), pO && (SO.push(...NH("inventory", "controller:menusFriends")), XO || SO.push({
                    glyphs: fH("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), SO.push(...NH("pause", "general:menu")), SO.push(...NH("leaderboard", "controller:menusNotifications"))), "inGame" === kO.e.get("gameState") && "popup" !== TO.layer.kind && (0, kM.w)()) {
                  const OO = (0, QM.j)(aM.i.stack()) && nM();
                  SO.push(...NH("leaderboard", OO ? "controller:menusLobby" : "controller:menusClose"))
                }
                return SO.push({
                  glyphs: fH("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), SO
              })(),
              MO = rH(XO.current),
              TO = ((OO, DO) => `${OO.map((OO=>`${OO.glyphs.join("+")}:${OO.labelKey}`)).join("|")}@${DO}`)(DO, MO);
            TO !== OO && (OO = TO, (0, uO.unstable_batchedUpdates)((() => {
              aO(DO), xO(MO)
            }))), cH(XO.current)
          };
          DO(), pO.current = DO;
          const MO = requestAnimationFrame(DO),
            TO = setInterval(DO, 150);
          return () => {
            pO.current = null, cancelAnimationFrame(MO), clearInterval(TO), cH(null)
          }
        }), [wO]), (0, lO.useLayoutEffect)((() => {
          if (!wO) return;
          if (0 === IO.length) return void cH(null);
          const OO = rH(XO.current);
          OO === PO ? cH(XO.current) : xO(OO)
        }), [wO, IO, PO]), wO && 0 !== IO.length ? (0, hO.jsx)("div", {
          ref: XO,
          className: "PadButtonHintBar SmallTextBold",
          style: null === PO ? void 0 : {
            bottom: PO
          },
          "aria-hidden": !0,
          children: IO.map((DO => (0, hO.jsxs)("div", {
            className: "PadButtonHint",
            children: [DO.glyphs.map((OO => (0, hO.jsx)(wS, {
              glyph: OO,
              className: "PadButtonHintGlyph"
            }, OO))), (0, hO.jsx)("span", {
              children: OO(DO.labelKey)
            })]
          }, DO.labelKey)))
        }) : null
      };
    var BH = MO(2345);
    const mH = [GO.d, "label", "[data-pad-slider]"].join(","),
      FH = "data-pad-cursor-probe",
      tH = OO => {
        var DO;
        const MO = (OO => {
          const DO = [];
          for (let TO = OO; TO && TO !== document.body && TO !== document.documentElement && (DO.push(TO), !(DO.length > 8)); TO = TO.parentElement);
          const MO = document.documentElement.classList.contains(zO.t) ? DO[DO.length - 1] : void 0;
          null === MO || void 0 === MO || MO.setAttribute(FH, "");
          try {
            return DO.map((OO => ({
              element: OO,
              cursor: getComputedStyle(OO).cursor
            })))
          } finally {
            null === MO || void 0 === MO || MO.removeAttribute(FH)
          }
        })(OO);
        if ("pointer" !== (null === (DO = MO[0]) || void 0 === DO ? void 0 : DO.cursor)) return null;
        let TO = 0;
        for (; TO + 1 < MO.length && "pointer" === MO[TO + 1].cursor;) TO++;
        return MO[TO].element
      },
      oH = (OO, DO, MO, TO) => {
        const SO = TO.root.contains(OO) ? TO.root : null;
        for (let HO = OO; HO && HO !== document.body && HO !== document.documentElement; HO = HO.parentElement) {
          if (HO instanceof HTMLElement && RO(HO, DO) && YO(HO, DO, MO)) return HO;
          if (HO === SO) break
        }
        return "home" === TO.layer.kind || "gamePage" === TO.layer.kind ? ((OO, DO) => {
          const MO = document.scrollingElement;
          return MO instanceof HTMLElement && ![document.documentElement, document.body].some((DO => {
            const MO = getComputedStyle(DO),
              TO = "y" === OO ? MO.overflowY : MO.overflowX;
            return "hidden" === TO || "clip" === TO
          })) && YO(MO, OO, DO) ? MO : null
        })(DO, MO) : null
      };
    const vH = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, PO.b)(EO.s), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const OO = LO.c.register({
              name: "cursor",
              isActive: () => "cursor" === UT(),
              onFrame: OO => {
                this.onFrame(OO)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: OO => (0, LO.f)(OO) || OO === (0, QO.i)("menuConfirm") && (0, mO.J)((0, zO.d)())
            }),
            DO = (0, kT.h)((OO => {
              const DO = OO.getRoot();
              DO && this.layerPoints.delete(DO), DO === this.layerRoot && (this.layerRoot = null)
            })),
            MO = aO.k.subscribe("appManagerUpdated|activeInputDevice", (OO => {
              "gamepad" !== OO && this.active && !this.hidden && this.hide()
            }));
          return () => {
            OO(), DO(), aO.k.unsubscribe(MO), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, zO.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.kL()
        }
        activate(OO) {
          this.active = !0, this.hidden = !1;
          const DO = wT();
          !DO || DO.root && DO.root !== OO.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(OO), this.jumpTo(DO.point))
        }
        jumpTo(OO) {
          this.state = {
            x: OO.x,
            y: OO.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.kL())
        }
        onFrame(OO) {
          const DO = (0, kT.g)();
          if (!DO) return;
          if (this.active || this.activate(DO), this.followPage(DO)) return;
          this.followLayer(DO);
          const MO = OO.wokeDevice ? (0, zO.d)() : null;
          if (MO && this.jumpTo(MO), !(0, zO.j)()) return void this.hide();
          const TO = (0, QO.i)("menuToggleCursor");
          if (OO.wasPressed(TO)) return LO.c.consumeButton(TO), void pT(this.getHandoff(null));
          if (this.handBackToFocus(OO)) return;
          const SO = (0, QO.i)("menuConfirm"),
            HO = (0, QO.i)("menuSecondary");
          if (OO.wasPressed((0, QO.i)("menuBack"))) return (0, mO.m)(DO.root) || (0, mO.f)(DO.root) || (0, kT.c)(), void this.kL();
          if (ST(null, OO, DO)) return OO.wasReleased(SO) && this.press && (this.updateHit(!1), this.updateConfirm(OO, SO)), void this.kL();
          if (document.pointerLockElement) return void this.hide();
          const IO = sT() ? {
              x: 0,
              y: 0
            } : (OO => {
              const DO = (OO, DO) => (OO ? 1 : 0) - (DO ? 1 : 0);
              return {
                x: DO(OO.isHeld("Right"), OO.isHeld("Left")),
                y: DO(OO.isHeld("Down"), OO.isHeld("Up"))
              }
            })(OO),
            uO = (0, gO.i)().moveDeadzone,
            kO = ((OO, DO) => {
              const MO = (0, EO.k)(OO, CO(DO));
              return Math.hypot(MO.x, MO.y)
            })(OO.leftStick, uO) > 0 || 0 !== IO.x || 0 !== IO.y;
          if (this.hidden) {
            const DO = OO.wasPressed(SO),
              MO = OO.wasPressed(HO);
            if (!kO && !UO(OO.rightStick) && !DO && !MO && !OO.wokeDevice) return void this.kL();
            if (this.hidden = !1, this.updateHit(!1), DO || MO) return DO && (this.press = {
              kind: "ignored"
            }, OO.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.kL()
          }
          this.movePendingPageStart(kO);
          const aO = this.getPoint();
          this.state = KO(this.state, {
            stick: OO.leftStick,
            moveDeadzone: uO,
            dpad: IO,
            dtMs: OO.dtMs,
            cursorSpeedPercent: (0, gO.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const PO = this.state.x !== aO.x || this.state.y !== aO.y,
            xO = [SO, HO].some((DO => OO.wasPressed(DO) || OO.wasReleased(DO)));
          (PO || xO || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(PO), this.updateConfirm(OO, SO), this.updateSecondary(OO, HO), this.updateScroll(OO, DO), this.kL()
        }
        followPage(OO) {
          const DO = "home" === OO.layer.kind || "gamePage" === OO.layer.kind,
            MO = this.page;
          if (this.page = DO ? {
              key: (0, kT.o)(OO.layer),
              root: OO.root
            } : null, !this.page || !MO || MO.root !== OO.root || MO.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(OO), "hybrid" === XT()) return ET = null, gT = null, PT.lock(), !0;
          const {
            key: TO
          } = this.page;
          return this.pendingPageStart = {
            root: OO.root,
            key: TO,
            returning: VT.notePageEnteredByCursor(TO),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(OO) {
          const DO = this.pendingPageStart;
          if (!DO) return;
          if (OO || DO.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const MO = DO.returning ? VT.recallStop(DO.root, DO.key) : null;
          if (!MO && DO.returning && performance.now() - DO.enteredAtMs < 1e3) return;
          const TO = null !== MO && void 0 !== MO ? MO : VT.pickInitial(DO.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: DO.enteredAtMs
          });
          TO && (this.pendingPageStart = null, this.jumpTo((0, mO.B)(TO)))
        }
        setLayer(OO) {
          this.layerRoot = OO.root, this.layerOrder = OO.order
        }
        followLayer(OO) {
          var DO;
          if (OO.root === this.layerRoot) return;
          null !== (DO = this.layerRoot) && void 0 !== DO && DO.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const MO = this.layerPoints.get(OO.root),
            TO = MO && OO.order <= this.layerOrder ? MO : VT.getLayerStartPoint(OO.root);
          this.setLayer(OO), this.jumpTo(TO)
        }
        getHandoff(OO) {
          var DO;
          return {
            point: this.getPoint(),
            element: null !== (DO = this.interactive) && void 0 !== DO ? DO : this.findDraggedSliderNearby(),
            direction: OO
          }
        }
        findDraggedSliderNearby() {
          const OO = this.draggedSlider;
          if (null === OO || void 0 === OO || !OO.isConnected) return null;
          const DO = OO.getBoundingClientRect(),
            {
              y: MO
            } = this.getPoint();
          return MO >= DO.top - 40 && MO <= DO.bottom + 40 ? OO : null
        }
        handBackToFocus(OO) {
          if (!sT()) return !1;
          const DO = EO.y.find((DO => OO.wasPressed(DO)));
          return !!DO && (MO = this.getHandoff(DO), ET = QT(MO), gT = null, PT.lock(), LO.c.handOffHeldInput(), !0);
          var MO
        }
        getAssistContext() {
          const OO = this.interactive;
          if (null === OO || void 0 === OO || !OO.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const DO = OO.getBoundingClientRect();
          if (DO.width > .4 * window.innerWidth || DO.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const MO = (0, gO.i)().cursorMagnetism && !(0, BH.d)(OO) && !OO.closest("[data-pad-slider]"),
            TO = this.magnet && this.magnet !== OO && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : DO;
          return {
            overInteractive: !0,
            magnetTarget: MO ? {
              x: TO.left + TO.width / 2,
              y: TO.top + TO.height / 2
            } : null
          }
        }
        updateHit(OO) {
          this.lastHitTestMs = performance.now();
          const DO = this.getPoint(),
            MO = document.elementFromPoint(DO.x, DO.y),
            TO = MO && !(0, XO.o)(MO) && (OO => {
              var DO;
              const MO = (0, kT.g)();
              return !(MO && !MO.root.contains(OO) && !OO.closest(".tooltip-container")) || !(null !== (DO = document.getElementById("root")) && void 0 !== DO && DO.contains(OO))
            })(MO) ? MO : null;
          if (TO !== this.hit) return (0, mO.t)(this.hit, TO, DO), this.hit = TO, void this.setInteractive(TO ? (OO => {
            const DO = OO.closest(mH);
            if (DO) {
              var MO, TO;
              const OO = null !== (MO = null === (TO = DO.parentElement) || void 0 === TO ? void 0 : TO.closest("[data-pad-focusable]")) && void 0 !== MO ? MO : DO;
              return (0, GO.w)(OO) ? {
                element: null,
                magnet: null
              } : {
                element: OO,
                magnet: DO
              }
            }
            const SO = tH(OO);
            return {
              element: SO,
              magnet: SO
            }
          })(TO) : {
            element: null,
            magnet: null
          });
          OO && TO && (0, mO.t)(TO, TO, DO)
        }
        setInteractive(OO) {
          let {
            element: DO,
            magnet: MO
          } = OO;
          this.interactive = DO, this.magnet = MO
        }
        clearHover() {
          this.hit && (0, mO.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const OO = this.hit;
          if (!OO || (0, mO.H)(OO)) return {
            kind: "ignored"
          };
          const DO = (0, jT.e)(OO),
            MO = OO.closest("[data-pad-slider]");
          return DO && MO ? {
            kind: "slider",
            slider: MO,
            adjuster: DO
          } : ((0, mO.u)(OO, this.getPoint()), {
            kind: "pointer",
            target: OO
          })
        }
        applySliderFraction(OO) {
          var DO;
          const MO = OO.slider.getBoundingClientRect(),
            TO = MO.height > MO.width,
            SO = null === (DO = OO.slider.querySelector("[data-pad-slider-handle]")) || void 0 === DO ? void 0 : DO.getBoundingClientRect(),
            HO = SO ? TO ? SO.height : SO.width : 0,
            IO = (TO ? MO.height : MO.width) - HO;
          if (IO <= 0) return;
          const uO = TO ? MO.bottom - HO / 2 - this.state.y : this.state.x - MO.left - HO / 2;
          OO.adjuster.setFraction(Math.max(0, Math.min(1, uO / IO)))
        }
        updateConfirm(OO, DO) {
          OO.wasPressed(DO) && (this.press = OO.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const MO = this.press;
          if (!MO) return;
          if (OO.isHeld(DO)) return "slider" === MO.kind && this.applySliderFraction(MO), void this.updateRepeat();
          this.press = null;
          const TO = this.repeated;
          if (this.endRepeat(), !OO.wasReleased(DO)) return void this.endPressWithoutClick(MO);
          const SO = this.getPoint(),
            HO = this.hit;
          if ("slider" === MO.kind && MO.adjuster.endDrag(), "pointer" === MO.kind) {
            const OO = null !== HO && void 0 !== HO ? HO : MO.target.isConnected ? MO.target : null;
            OO && (0, mO.y)(OO, SO);
            const DO = HO && MO.target.isConnected && !TO ? ((OO, DO) => {
              for (let MO = OO; MO; MO = MO.parentElement)
                if (MO.contains(DO)) return MO;
              return null
            })(MO.target, HO) : null;
            DO && (VT.noteCursorActivation(DO), (0, XO.e)(DO, new MouseEvent("click", (0, mO.R)(SO, 0, 0))), (0, mO.i)(DO), (0, mO.O)(DO) && (0, mO.L)(DO))
          }
        }
        beginRepeat() {
          var OO, DO, MO;
          const TO = null !== (OO = null === (DO = this.hit) || void 0 === DO ? void 0 : DO.closest("[data-pad-repeat]")) && void 0 !== OO ? OO : null;
          this.repeatStop = TO, this.repeatKey = null !== (MO = null === TO || void 0 === TO ? void 0 : TO.getAttribute("data-pad-repeat")) && void 0 !== MO ? MO : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const OO = this.repeatStop;
          if (!OO) return;
          const DO = this.hit;
          OO.isConnected && !(0, GO.w)(OO) && OO.getAttribute("data-pad-repeat") === this.repeatKey && DO && OO.contains(DO) ? OO.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, VT.noteCursorActivation(OO), (0, XO.e)(OO, new MouseEvent("click", (0, mO.R)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(OO) {
          "slider" === OO.kind && OO.adjuster.endDrag(), "pointer" === OO.kind && OO.target.isConnected && (0, mO.y)(OO.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(OO, DO) {
          OO.wasPressed(DO) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !OO.isHeld(DO) && (this.secondaryArmed = !1, OO.wasReleased(DO) && this.hit && (0, mO.q)(this.hit, this.getPoint(), 2))
        }
        updateScroll(OO, DO) {
          const MO = sO(OO.rightStick, OO.dtMs);
          if (0 === MO.x && 0 === MO.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + MO.x,
            y: this.scrollRemainder.y + MO.y
          };
          const TO = Math.trunc(this.scrollRemainder.x),
            SO = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - TO,
            y: this.scrollRemainder.y - SO
          };
          const HO = this.hit;
          if (!HO) return;
          let IO = !1;
          if (0 !== SO) {
            const OO = oH(HO, "y", SO > 0 ? 1 : -1, DO);
            OO && (OO.scrollBy({
              top: SO,
              behavior: "instant"
            }), IO = !0)
          }
          if (0 !== TO) {
            const OO = oH(HO, "x", TO > 0 ? 1 : -1, DO);
            OO && (OO.scrollBy({
              left: TO,
              behavior: "instant"
            }), IO = !0)
          }
          IO && (this.lastHitTestMs = -1 / 0)
        }
        kL() {
          tO.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      VH = () => {
        const OO = (0, lO.useMemo)((() => new JO), []),
          DO = (0, zO.F)();
        return (0, lO.useEffect)((() => {
          if (!DO) return;
          let MO = 0,
            TO = {
              of: null,
              atMs: 0,
              list: []
            };
          const SO = document.getElementsByClassName(AT),
            HO = OO => {
              for (const DO of [...SO]) DO !== OO && DO.classList.remove(AT)
            },
            IO = () => {
              var DO;
              MO = requestAnimationFrame(IO);
              const SO = (() => {
                const OO = VT.getFocused();
                if (VT.isActive() && null !== OO && void 0 !== OO && OO.isConnected) return OO;
                const DO = vH.getHighlighted();
                return null !== DO && void 0 !== DO && DO.isConnected ? DO : null
              })();
              HO(SO), SO && !SO.classList.contains(AT) && SO.classList.add(AT);
              const uO = null !== (DO = null === SO || void 0 === SO ? void 0 : SO.closest("[data-pad-reticle-box]")) && void 0 !== DO ? DO : SO;
              OO.show(uO ? ((OO, DO) => {
                let MO = OO.left,
                  TO = OO.top,
                  SO = OO.right,
                  HO = OO.bottom;
                for (const IO of DO) {
                  if (!IO) continue;
                  const OO = fO(IO);
                  MO = Math.max(MO, OO.left), TO = Math.max(TO, OO.top), SO = Math.min(SO, OO.right), HO = Math.min(HO, OO.bottom)
                }
                return SO <= MO || HO <= TO ? null : {
                  left: MO,
                  top: TO,
                  width: SO - MO,
                  height: HO - TO
                }
              })(uO.getBoundingClientRect(), (OO => {
                const DO = performance.now();
                return (TO.of !== OO || DO - TO.atMs > 500) && (TO = {
                  of: OO,
                  atMs: DO,
                  list: [jO(OO, "y"), jO(OO, "x")]
                }), TO.list
              })(uO)) : null)
            };
          return MO = requestAnimationFrame(IO), () => {
            cancelAnimationFrame(MO), HO(null), OO.hide()
          }
        }), [DO, OO]), (0, hO.jsx)(BO, {
          placer: OO,
          className: "PadFocusRing"
        })
      },
      bH = (OO, DO) => {
        OO.style.transform = `translate3d(${DO.x}px, ${DO.y}px, 0)`, OO.classList.toggle("Visible", DO.visible), OO.classList.toggle("Pressed", DO.pressed)
      },
      GH = () => {
        const OO = (0, lO.useRef)(null);
        return (0, lO.useEffect)((() => {
          const DO = tO.subscribe((DO => {
            OO.current && bH(OO.current, DO)
          }));
          return OO.current && bH(OO.current, tO.get()), DO
        }), []), (0, hO.jsx)("div", {
          ref: OO,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, hO.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      nH = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      OI = "PadOverThirdParty",
      DI = new Set(nH.map((OO => OO.id))),
      MI = () => {
        const OO = nH.map((OO => {
            let {
              id: DO,
              find: MO,
              startSelectors: TO
            } = OO;
            return (0, kT.k)({
              id: DO,
              kind: "popup",
              getRoot: () => {
                const OO = MO(),
                  DO = OO ? ((OO, DO) => {
                    var MO;
                    for (const TO of DO) {
                      const DO = OO.querySelector(TO);
                      if (DO) return DO
                    }
                    return null !== (MO = [...OO.querySelectorAll("button")].find((OO => !OO.matches(".fc-cta-consent")))) && void 0 !== MO ? MO : null
                  })(OO, TO) : null;
                if (OO && DO && !DO.hasAttribute("data-pad-default-focus")) {
                  for (const DO of OO.querySelectorAll("[data-pad-default-focus]")) DO.removeAttribute("data-pad-default-focus");
                  for (const DO of OO.querySelectorAll("[data-pad-hint-bar-avoid]")) DO.removeAttribute("data-pad-hint-bar-avoid");
                  DO.setAttribute("data-pad-default-focus", ""), ((OO, DO) => {
                    let MO = OO;
                    for (let TO = OO.parentElement; TO && DO.contains(TO) && !(TO.getBoundingClientRect().height >= window.innerHeight / 2); TO = TO.parentElement) MO = TO;
                    return MO
                  })(DO, OO).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return OO
              },
              close: null,
              memoryKey: null
            })
          })),
          DO = document.documentElement,
          MO = IO.g.onFrame((() => {
            const OO = (0, zO.j)() ? (0, kT.g)() : null,
              MO = !!OO && (TO = OO.layer, DI.has(TO.id));
            var TO;
            DO.classList.contains(OI) !== MO && DO.classList.toggle(OI, MO)
          }));
        return () => {
          for (const DO of OO) DO();
          MO(), DO.classList.remove(OI)
        }
      },
      TI = "PadLargePointer",
      SI = () => {
        (0, lO.useEffect)((() => {
          const OO = (0, XO.k)(document.body),
            DO = VT.install(),
            MO = vH.install(),
            TO = MI();
          return () => {
            OO(), DO(), MO(), TO()
          }
        }), []);
        const {
          largePointer: OO
        } = (0, gO.p)(), DO = (0, YH.u)() && OO;
        return (0, lO.useEffect)((() => {
          if (DO) return document.documentElement.classList.add(TI), () => {
            document.documentElement.classList.remove(TI)
          }
        }), [DO]), (0, uO.createPortal)((0, hO.jsxs)(hO.Fragment, {
          children: [(0, hO.jsx)(JH, {}), (0, hO.jsx)(VH, {}), (0, hO.jsx)(GH, {})]
        }), document.body)
      };
    var HI = MO(12632),
      II = MO(12667),
      uI = MO(12642);
    MO(12711);
    const kI = (OO, DO) => {
        const [MO, TO] = (0, lO.useState)(!1), [SO, HO] = (0, lO.useState)(null), IO = (0, lO.useRef)(null), uO = (0, lO.useCallback)((OO => {
          IO.current = OO, HO(OO)
        }), []), kO = (0, lO.useCallback)((() => {
          TO(!1), uO(null)
        }), [uO]), QO = (0, lO.useCallback)((() => {
          TO(!0)
        }), []), LO = (0, lO.useCallback)(((OO, DO) => {
          uO((0, uI.G)(OO, DO, IO.current))
        }), [uO]);
        return (0, lO.useLayoutEffect)((() => (DO(MO), (0, WH.t)(OO, MO), aO.k.kL(WH.n), () => {
          DO(!1), (0, WH.t)(OO, !1), aO.k.kL(WH.n)
        })), [MO, OO, DO]), (0, zS.f)("appManagerUpdated|activeInputDevice", (OO => {
          "gamepad" !== OO && kO()
        })), (0, zS.f)("appManagerUpdated|gameState", (OO => {
          "inGame" !== OO && kO()
        })), (0, zS.f)("appManagerUpdated|menuStack", (() => {
          (0, kM.v)() && kO()
        })), {
          open: MO,
          picked: SO,
          pickedRef: IO,
          show: QO,
          aim: LO,
          close: kO
        }
      },
      aI = OO => {
        let {
          className: DO,
          slotCount: MO,
          picked: TO,
          slotLabel: SO,
          renderSlot: HO,
          centre: IO,
          maskedSlot: uO
        } = OO;
        const kO = Array.from({
          length: MO
        }, ((OO, DO) => DO));
        return (0, hO.jsx)("div", {
          className: qO()("EmoteWheelOverlay PadRadialWheel", DO),
          children: (0, hO.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * uI.t + "rem",
              height: 2 * uI.t + "rem"
            },
            children: [(0, hO.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${uI.p} ${uI.p}`,
              children: [kO.map((OO => (0, hO.jsx)("path", {
                d: (0, uI.x)(OO, MO, uI.i, uI.l, uI.o),
                className: qO()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: OO === TO
                }),
                "aria-label": SO(OO),
                "data-replay-mask-text": (null === uO || void 0 === uO ? void 0 : uO(OO)) || void 0
              }, OO))), (0, hO.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: uI.i,
                cy: uI.i,
                r: uI.o
              }), (0, hO.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: uI.i,
                cy: uI.i,
                r: uI.l
              }), null !== TO && (0, hO.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, uI.x)(TO, MO, uI.i, uI.l, uI.o)
              })]
            }), kO.map((OO => {
              const DO = (0, uI.C)(OO, MO);
              return (0, hO.jsx)("div", {
                className: qO()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: OO === TO
                }),
                style: {
                  left: `calc(50% + ${uI.e*Math.cos(DO)}rem)`,
                  top: `calc(50% + ${uI.e*Math.sin(DO)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === uO || void 0 === uO ? void 0 : uO(OO)) || void 0,
                children: HO(OO)
              }, OO)
            })), (0, hO.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: IO
            })]
          })
        })
      },
      QI = IH.f.length,
      LI = () => {
        const {
          t: OO
        } = (0, SO.E)(), DO = kI("chat", NM.p), MO = (0, CH.n)(), TO = (0, CH.k)(), HO = OO => void 0 !== TO[IH.f[OO]];
        return (0, zS.f)(NM.o, (() => {
          DO.open || (0, HI.g)() || (0, II.r)() || "inGame" !== kO.e.get("gameState") || (0, kM.v)() || !(0, WM.c)() || DO.show()
        })), (0, zS.f)(NM.g, (OO => {
          DO.open && DO.aim(OO, QI)
        })), (0, zS.f)(NM.m, (() => {
          var OO;
          if (!DO.open) return;
          const TO = DO.pickedRef.current;
          null !== TO ? IH.i.claim(performance.now()) && (DO.close(), null === (OO = (0, WM.c)()) || void 0 === OO || OO.sendLine(MO[TO])) : DO.close()
        })), (0, zS.f)(NM.k, DO.close), DO.open ? (0, hO.jsx)(aI, {
          className: "QuickChatWheel",
          slotCount: QI,
          picked: DO.picked,
          slotLabel: OO => MO[OO],
          renderSlot: OO => MO[OO],
          maskedSlot: HO,
          centre: null === DO.picked ? OO("controller:quickChatPick") : (0, hO.jsx)("span", {
            "data-replay-mask-text": HO(DO.picked) || void 0,
            children: MO[DO.picked]
          })
        }) : null
      },
      gI = () => {
        const {
          t: OO
        } = (0, SO.E)(), DO = kI("actionButton", II.t), [MO, TO] = (0, lO.useState)([]);
        if ((0, zS.f)(II.m, (OO => {
            DO.open || (0, HI.g)() || (0, NM.c)() || "inGame" !== kO.e.get("gameState") || (0, kM.v)() || (TO(OO), DO.show())
          })), (0, zS.f)(II.d, (OO => {
            DO.open && DO.aim(OO, MO.length)
          })), (0, zS.f)(II.i, (() => {
            if (!DO.open) return;
            const OO = DO.pickedRef.current;
            DO.close(), null !== OO && aO.k.kL(II.n, MO[OO])
          })), (0, zS.f)(II.g, DO.close), !DO.open) return null;
        const HO = null !== DO.picked ? MO[DO.picked] : null;
        return (0, hO.jsx)(aI, {
          className: "ActionWheel",
          slotCount: MO.length,
          picked: DO.picked,
          slotLabel: DO => {
            const TO = MO[DO];
            return "reload" === TO.kind ? OO("controller:gameplayReload") : "customButton" === TO.kind ? TO.description || TO.icon : "touchButton" === TO.kind && "string" === typeof TO.label ? TO.label : ""
          },
          renderSlot: OO => (0, hO.jsx)(ZS, {
            action: MO[OO]
          }),
          centre: HO ? (0, hO.jsx)(ZS, {
            action: HO
          }) : OO("controller:actionWheelPick")
        })
      };
    var zI = MO(96);
    const EI = () => ((0, lO.useEffect)((() => {
        var OO, DO;
        const MO = (0, XO.k)(document.getElementById("root")),
          TO = (0, zO.f)(),
          SO = (() => {
            const OO = [aO.k.subscribe(nT.g, (() => {
                TS("blockBreak")
              })), aO.k.subscribe("damagedByOtherPlayer", (0, GT.h)((() => {
                TS("damage")
              }))), aO.k.subscribe("yourAttackHit", (0, GT.h)((OO => {
                let {
                  hitSelf: DO
                } = OO;
                DO || TS("hit")
              })))],
              DO = IO.g.onActivePadChanged((OO => {
                OO && TS("connect")
              }));
            return () => {
              for (const DO of OO) aO.k.unsubscribe(DO);
              DO()
            }
          })(),
          HO = (() => {
            const OO = new aS({
              getVisitId: kS.getVisitSessionId,
              peekVisitId: kS.peekVisitSessionId,
              readReportedVisitId: () => {
                const OO = uS.i.getItem(QS);
                return "string" === typeof OO ? OO : null
              },
              writeReportedVisitId: OO => {
                uS.i.setItem(QS, OO)
              },
              isPadActive: zO.j,
              getPadFamily: () => {
                var OO, DO;
                return null !== (OO = null === (DO = IO.g.getActivePad()) || void 0 === DO ? void 0 : DO.family) && void 0 !== OO ? OO : null
              },
              canReport: HS.isBloxdGa4Ready,
              getInputType: IS.c,
              xL: HS.logControllerUsedToGtag
            });
            let DO = 0,
              MO = null;
            const TO = SO => {
                null === MO && ("notReady" !== OO.check(SO) || null !== MO || DO >= 20 || (DO++, MO = setTimeout((() => {
                  MO = null, TO(!1)
                }), 3e3)))
              },
              SO = aO.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
                TO(!0)
              })),
              HO = (0, kS.onVisitStarted)((() => {
                DO = 0, TO(!0)
              }));
            return () => {
              aO.k.unsubscribe(SO), HO(), null !== MO && clearTimeout(MO)
            }
          })(),
          uO = IO.g.onFrame(((OO, DO, MO) => {
            const TO = (0, zO.r)(OO, MO);
            LO.c.dispatch(OO, DO, TO)
          }));
        let QO = null !== (OO = null === (DO = IO.g.getActivePad()) || void 0 === DO ? void 0 : DO.family) && void 0 !== OO ? OO : null;
        const EO = IO.g.onActivePadChanged((OO => {
            var DO, MO;
            (LO.c.reset(), (0, zO.x)(), aO.k.kL(IO.c, OO), (null !== (DO = null === OO || void 0 === OO ? void 0 : OO.family) && void 0 !== DO ? DO : null) !== QO) && (QO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.family) && void 0 !== MO ? MO : null, aO.k.kL(gO.c, (0, gO.i)()));
            !OO && (0, zO.j)() && (0, zO.B)(kO.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          PO = () => {
            "visible" !== document.visibilityState && LO.c.clear()
          },
          xO = () => {
            LO.c.clear()
          };
        document.addEventListener("visibilitychange", PO), window.addEventListener("blur", xO), IO.g.start(), (0, SS.l)();
        const pO = null;
        return () => {
          MO(), TO(), SO(), HO(), uO(), EO(), document.removeEventListener("visibilitychange", PO), window.removeEventListener("blur", xO), IO.g.stop(), null === pO || void 0 === pO || pO()
        }
      }), []), (0, hO.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, hO.jsx)(eS, {}), (0, hO.jsx)(dS, {}), (0, hO.jsx)(qS, {}), (0, hO.jsx)(yH, {}), (0, hO.jsx)(SI, {}), (0, hO.jsx)(LI, {}), (0, hO.jsx)(gI, {})]
      })),
      PI = () => zI.featureFlags.useControllerSupport ? (0, hO.jsx)(EI, {}) : null;
    var xI = MO(11996),
      XI = MO(12715);
    const pI = new Set(SS.j),
      wI = OO => `${XI.e}${(0,gO.k)()}/${OO}`,
      CI = OO => {
        if (!(0, XI.d)(OO)) return null;
        const [DO, MO] = OO.slice(XI.e.length).split("/");
        return (0, xI.f)(DO) && pI.has(MO) ? (0, SS.g)(DO, MO) : null
      };
    var ZI = MO(12719);
    const KI = () => {
        const {
          t: OO
        } = (0, SO.E)(), DO = (0, zO.F)(), {
          gameState: MO,
          isUiHidden: TO
        } = (0, kO.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: HO,
          sneakMode: IO
        } = (0, gO.p)(), [uO, aO] = (0, lO.useState)(ZI.d);
        return (0, zS.f)(jS.p, aO), DO && !TO && "inGame" === MO && uO ? (0, hO.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!HO && (0, hO.jsx)(wS, {
            glyph: (0, QO.i)("toggle" === IO ? "sneak" : "sneakToggle")
          }), (0, hO.jsx)("span", {
            children: OO("controller:gameplaySneaking")
          })]
        }) : null
      },
      UI = 12,
      sI = OO => {
        let {
          trigger: DO,
          className: MO,
          children: TO
        } = OO;
        const SO = (0, lO.useRef)(null);
        return (0, lO.useEffect)((() => {
          let OO = 0;
          const MO = jO(DO, "y"),
            TO = () => {
              OO = requestAnimationFrame(TO);
              const HO = SO.current;
              if (!HO || null === DO || void 0 === DO || !DO.isConnected) return;
              const {
                left: IO,
                top: uO
              } = function(OO, DO, MO) {
                let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const HO = OO.left + OO.width / 2,
                  IO = Math.max(UI, MO.width - UI - DO.width),
                  uO = Math.min(Math.max(HO - DO.width / 2, UI), IO),
                  kO = MO.height - TO;
                let aO = 0,
                  QO = kO;
                if (SO) {
                  const OO = Math.max(0, SO.top),
                    TO = Math.min(kO, SO.bottom);
                  TO - OO >= Math.max(MO.height / 2, DO.height + 24) && (aO = OO, QO = TO)
                }
                const LO = OO.top + OO.height / 2 < (aO + QO) / 2 ? QO - UI - DO.height : aO + UI;
                return {
                  left: uO,
                  top: Math.max(UI, LO)
                }
              }(DO.getBoundingClientRect(), {
                width: HO.offsetWidth,
                height: HO.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(dH)) || 0, null !== MO && void 0 !== MO && MO.isConnected ? MO.getBoundingClientRect() : null);
              HO.style.transform = `translate3d(${Math.round(IO)}px, ${Math.round(uO)}px, 0)`, HO.style.visibility = "visible"
            };
          return TO(), () => {
            cancelAnimationFrame(OO)
          }
        }), [DO]), (0, hO.jsx)("div", {
          ref: SO,
          className: MO,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: TO
        })
      };
    var AI = MO(1844),
      RI = MO(12726),
      jI = MO(1940),
      eI = MO(4272),
      yI = MO(12731),
      iI = MO(12736);
    const YI = {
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
      WI = () => {
        const {
          t: OO
        } = (0, SO.E)(), DO = (0, zO.F)(), MO = (0, RI.c)(), TO = (0, fS.i)("_tasks"), HO = (0, fS.i)("_availableLeaderboards");
        if (!DO) return null;
        const IO = (OO => {
          let {
            hasShop: DO,
            hasTasksOrLeaderboards: MO,
            canInvite: TO
          } = OO;
          const SO = [];
          return DO && SO.push("shop"), MO && SO.push("tasks"), TO && SO.push("invite"), SO.push("leave"), SO
        })({
          hasShop: MO,
          hasTasksOrLeaderboards: !(!TO && !HO),
          canInvite: (0, eI.b)()
        });
        return (0, hO.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: IO.map((DO => {
            const {
              icon: MO,
              labelKey: TO
            } = YI[DO], SO = "leave" === DO ? jI.R : jI.f;
            return (0, hO.jsx)(SO, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (OO => {
                  switch (OO) {
                    case "shop":
                      return aO.k.kL(iI.l), void aM.i.openPage(uM.s.SHOP);
                    case "tasks":
                      return void aM.i.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, eI.g)();
                    case "leave":
                      (0, yI.b)()
                  }
                })(DO)
              },
              children: (0, hO.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, hO.jsx)(AI.b, {
                  name: MO
                }), (0, hO.jsx)("span", {
                  children: OO(TO)
                })]
              })
            }, DO)
          }))
        })
      };
    var fI = MO(2573);
    const NI = EO.x,
      lI = ["forward", "backward", "left", "right", "sprint"],
      dI = OO => OO.ctrlKey || OO.altKey || "Alt" === OO.key || "ArrowUp" === OO.key || "ArrowDown" === OO.key || "Tab" === OO.code || "/" === OO.key || "Slash" === OO.code;
    class qI {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(EO.Q).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(OO) {
        this.armed = OO
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || DO ? !OO.repeat && this.swallowedKeys.delete(OO.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(OO.code),
          continues: !1
        } : "Escape" === OO.key || OO.repeat && !this.swallowedKeys.has(OO.code) ? {
          swallow: !1,
          continues: !1
        } : MO ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(OO.code), {
          swallow: !0,
          continues: (0, zO.h)(OO)
        })
      }
      onKeyUp(OO) {
        return this.swallowedKeys.delete(OO.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const SO = (0, EO.r)(OO.values, this.previousHeld),
          HO = null === MO ? -1 : (0, EO.o)(MO),
          IO = HO >= 0 && SO[HO] && !this.previousHeld[HO],
          uO = SO.some(((OO, DO) => OO && !this.previousHeld[DO] && DO !== HO)),
          kO = Math.hypot(OO.leftStick.x, OO.leftStick.y) >= NI,
          aO = Math.hypot(OO.rightStick.x, OO.rightStick.y) >= NI,
          QO = kO && !this.leftStickWasPressed || aO && !this.rightStickWasPressed;
        this.previousHeld = SO, this.leftStickWasPressed = kO, this.rightStickWasPressed = aO;
        let LO = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, LO = !0);
        const gO = !DO && IO && !TO,
          zO = !gO && this.armed && !DO && (uO || QO);
        return (gO || zO) && (this.consumeNextFrame = !0, this.consumeAfterContinue = zO, LO = !0), {
          continues: zO,
          back: gO,
          consumeHeld: LO
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const hI = new Set([...fI.l, ...fI.D]),
      rI = OO => ((OO, DO, MO) => {
        const TO = Object.keys(DO).filter((TO => !MO.has(TO) && DO[TO].includes(OO)));
        return TO.length > 0 && TO.every((OO => lI.includes(OO)))
      })(OO, fI.w, hI),
      cI = (OO, DO, MO) => {
        const TO = new qI,
          SO = OO => {
            if (!OO.isTrusted) return;
            const {
              swallow: MO,
              continues: SO
            } = TO.onKeyDown(OO, !(0, zO.M)(OO) || (0, bT.j)() || (0, kM.v)(), rI(OO.code));
            MO && (OO.stopImmediatePropagation(), dI(OO) && OO.preventDefault()), SO && ((0, zO.B)("keyboardMouse"), DO())
          },
          HO = OO => {
            OO.isTrusted && TO.onKeyUp(OO) && (OO.stopImmediatePropagation(), dI(OO) && OO.preventDefault())
          },
          uO = () => {
            TO.forgetKeys()
          };
        window.addEventListener("keydown", SO, !0), window.addEventListener("keyup", HO, !0), window.addEventListener("blur", uO);
        const kO = IO.g.onFrame((OO => {
            const SO = LO.c.getActiveConsumerName(),
              HO = MO(),
              IO = HO ? (0, QO.i)("menuBack") : null,
              uO = null !== SO && "gameplay" !== SO,
              {
                continues: kO,
                back: aO,
                consumeHeld: EO
              } = TO.onPadFrame(OO, uO, IO, (0, zO.n)(OO));
            if (EO) {
              const OO = (0, gO.i)().swapSticks ? "right" : "left";
              LO.c.consumeAllHeld(TO.consumeLeavesMoveStick() ? OO : null)
            }
            aO ? null === HO || void 0 === HO || HO() : kO && DO()
          })),
          aO = (0, bT.m)(`pressToContinue:${OO}`, (() => TO.blocksGameplay()));
        return {
          setArmed: OO => {
            TO.setArmed(OO)
          },
          dispose: () => {
            window.removeEventListener("keydown", SO, !0), window.removeEventListener("keyup", HO, !0), window.removeEventListener("blur", uO), kO(), aO()
          }
        }
      };
    var JI = MO(10125),
      BI = MO(6362),
      mI = MO(5173),
      FI = MO(12002);
    const tI = OO => {
        let {
          text: DO
        } = OO;
        return (0, hO.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: DO
        })
      },
      oI = OO => {
        let {
          label: DO,
          hint: MO,
          options: TO,
          value: HO,
          onChange: IO
        } = OO;
        const {
          t: uO
        } = (0, SO.E)();
        return (0, hO.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, hO.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, hO.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, hO.jsx)("div", {
                className: "SliderText",
                children: DO
              }), MO && (0, hO.jsx)("div", {
                className: "ControllerSettingsHint",
                children: MO
              })]
            }), (0, hO.jsx)(mI.d, {
              options: TO.map((OO => ({
                label: "label" in OO ? OO.label : uO(OO.labelKey),
                value: OO.value
              }))),
              value: HO,
              onChange: OO => {
                IO(OO.value)
              }
            })]
          })
        })
      },
      vI = OO => {
        let {
          settingKey: DO,
          label: MO,
          range: TO,
          format: SO
        } = OO;
        const HO = (0, gO.p)();
        return (0, hO.jsx)(JI.g, {
          name: MO,
          min: TO.min,
          max: TO.max,
          step: TO.step,
          padStep: TO.step,
          initValue: HO[DO],
          format: SO,
          onChange: OO => {
            (0, gO.l)({
              [DO]: (0, FI.y)(OO, TO)
            })
          }
        })
      };
    var VI = MO(12744),
      bI = MO(12746);
    const GI = OO => OO instanceof DOMException && ("SecurityError" === OO.name || "NotAllowedError" === OO.name),
      nI = OO => {
        const [DO] = [...OO.controllers].sort(((OO, DO) => bI.o[OO] - bI.o[DO]));
        return bI.m[DO]
      },
      Ou = OO => {
        (0, VI.b)().allowPhoneMotion().catch((DO => {
          OO && GI(DO) ? OO() : console.warn("Could not enable the motion sensor", DO)
        }))
      },
      Du = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      Mu = OO => {
        let {
          status: DO
        } = OO;
        const {
          t: MO
        } = (0, SO.E)(), [TO, HO] = (0, lO.useState)(null), IO = `${DO.controllers.join(",")}|${DO.phoneMotion}`;
        (0, lO.useEffect)((() => {
          HO(null)
        }), [IO]);
        const uO = () => {
          (0, VI.b)().connectController().then((OO => {
            HO(OO > 0 ? "openFailed" : null)
          })).catch((OO => {
            GI(OO) ? HO("needsClick") : console.warn("Could not connect motion controller", OO)
          }))
        };
        if (DO.hidSupported) {
          let OO = MO("controller:settingsGyroConnectHint");
          return "needsClick" === TO ? OO = MO("controller:settingsGyroConnectNeedsClick") : "openFailed" === TO ? OO = MO("controller:settingsGyroOpenFailed") : DO.controllers.length > 0 && (OO = MO("controller:settingsGyroConnected", {
            name: nI(DO)
          })), (0, hO.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, hO.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, hO.jsx)("div", {
                className: "ControllerSettingsHint",
                children: OO
              }), (0, hO.jsx)(jI.f, {
                onClick: uO,
                children: MO("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === DO.phoneMotion) return (0, hO.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, hO.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === TO && (0, hO.jsx)("div", {
              className: "ControllerSettingsHint",
              children: MO("controller:settingsGyroAllowNeedsTap")
            }), (0, hO.jsx)(jI.f, {
              onClick: () => {
                Ou((() => {
                  HO("needsTap")
                }))
              },
              children: MO("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const kO = Du[DO.phoneMotion];
        return kO ? (0, hO.jsx)("div", {
          className: "ControllerSettingsHint",
          children: MO(kO)
        }) : null
      },
      Tu = () => {
        const {
          t: OO
        } = (0, SO.E)(), DO = (0, gO.p)(), MO = (0, VI.e)(), TO = (0, zO.I)(), HO = !MO.hidSupported && MO.phoneSupported && !MO.padConnected, IO = (MO.hidSupported || MO.phoneSupported) && !HO, uO = (0, QO.i)("pause");
        return (0, hO.jsxs)(hO.Fragment, {
          children: [(0, hO.jsx)(tI, {
            text: OO("controller:settingsGyro")
          }), HO && (0, hO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO("controller:settingsGyroPhoneNeedsController")
          }), !IO && !HO && (0, hO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO(MO.hidBlocked || MO.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), IO && (0, hO.jsx)(JI.b, {
            label: OO(MO.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: DO.gyroAiming,
            onClick: OO => {
              var DO, MO;
              (0, gO.l)({
                gyroAiming: OO
              });
              const TO = null === (DO = null === (MO = navigator.userActivation) || void 0 === MO ? void 0 : MO.isActive) || void 0 === DO || DO;
              if (!OO || !TO) return;
              const SO = (0, VI.b)(),
                HO = SO.getStatus();
              HO.hidSupported ? SO.connectControllerIfNoneGranted().catch((OO => {
                console.warn("Motion controller picker unavailable", OO)
              })) : "needsPermission" === HO.phoneMotion && Ou()
            },
            circleInfoText: OO(MO.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), IO && MO.hidSupported && (0, hO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO("controller:settingsGyroSteamHint")
          }), IO && DO.gyroAiming && (0, hO.jsxs)(hO.Fragment, {
            children: [(0, hO.jsx)(Mu, {
              status: MO
            }), (0, hO.jsx)(vI, {
              settingKey: "gyroSensitivity",
              label: OO("controller:settingsGyroSensitivity"),
              range: FI.P,
              format: FI.I
            }), (0, hO.jsx)(oI, {
              label: OO("controller:settingsGyroActivation"),
              hint: "aiming" === DO.gyroActivation && (0, hO.jsx)(BI.e, {
                text: OO("controller:settingsGyroAimingHint", {
                  button: BI.g
                }),
                glyph: (0, QO.i)("use")
              }),
              options: FI.M,
              value: DO.gyroActivation,
              onChange: OO => {
                (0, gO.l)({
                  gyroActivation: OO
                })
              }
            }), "button" === DO.gyroActivation && (0, hO.jsx)(oI, {
              label: OO("controller:settingsGyroButton"),
              hint: OO("controller:settingsGyroButtonHint"),
              options: FI.s.filter((OO => OO !== uO || OO === DO.gyroButton)).map((OO => ({
                label: pS(TO, OO),
                value: OO
              }))),
              value: DO.gyroButton,
              onChange: OO => {
                (0, gO.l)({
                  gyroButton: OO
                })
              }
            })]
          })]
        })
      };
    var Su = MO(2160);
    const Hu = () => {
      const {
        t: OO
      } = (0, SO.E)(), DO = (0, gO.p)(), MO = (0, zO.I)();
      return (0, hO.jsxs)(hO.Fragment, {
        children: [(0, hO.jsx)(tI, {
          text: OO("controller:settingsAccessibility")
        }), (0, hO.jsx)(JI.b, {
          label: OO("controller:settingsSwapConfirmBack"),
          checked: (0, QO.G)(DO.swapConfirmBack, MO),
          onClick: OO => {
            (0, gO.l)({
              swapConfirmBack: OO === (0, QO.G)(null, MO) ? null : OO
            }), Su.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: OO("controller:settingsSwapConfirmBackInfo")
        }), (0, hO.jsx)(oI, {
          label: OO("controller:settingsButtonRepeat"),
          hint: OO("controller:settingsButtonRepeatHint"),
          options: FI.r,
          value: DO.buttonRepeat,
          onChange: OO => {
            (0, gO.l)({
              buttonRepeat: OO
            })
          }
        }), (0, hO.jsx)(oI, {
          label: OO("controller:settingsTapHoldTime"),
          hint: OO("controller:settingsTapHoldTimeHint"),
          options: FI.rb,
          value: DO.tapHoldTime,
          onChange: OO => {
            (0, gO.l)({
              tapHoldTime: OO
            })
          }
        }), (0, hO.jsx)(oI, {
          label: OO("controller:settingsEmoteButton"),
          hint: OO("wheel" === DO.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: FI.F,
          value: DO.emoteButton,
          onChange: OO => {
            (0, gO.l)({
              emoteButton: OO
            })
          }
        }), (0, hO.jsx)(oI, {
          label: OO("controller:settingsAttackMode"),
          hint: OO("toggle" === DO.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: FI.n,
          value: DO.attackMode,
          onChange: OO => {
            (0, gO.l)({
              attackMode: OO
            })
          }
        }), (0, hO.jsx)(JI.b, {
          label: OO("controller:settingsLargePointer"),
          checked: DO.largePointer,
          onClick: OO => {
            (0, gO.l)({
              largePointer: OO
            })
          },
          circleInfoText: OO("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Iu = MO(12755);
    const uu = new class {
        constructor(OO) {
          this.router = OO, this.current = null
        }
        claim(OO, DO) {
          const MO = this.current;
          MO && (this.current = null, MO.release(), MO.onTakenOver());
          const TO = this.router.register({
              ...OO,
              name: "capture"
            }),
            SO = {
              release: TO,
              onTakenOver: DO
            };
          return this.current = SO, () => {
            this.current === SO && (this.current = null), TO()
          }
        }
      }(LO.c),
      ku = OO => {
        (0, lO.useEffect)((() => {
          if (!OO) return;
          const DO = OO();
          let MO = !1;
          const TO = () => {
              MO || (MO = !0, DO.onEnd())
            },
            SO = uu.claim({
              isActive: () => !MO,
              onFrame: OO => {
                DO.onFrame(OO, TO)
              }
            }, TO),
            HO = void 0 === DO.timeoutMs ? void 0 : window.setTimeout(TO, DO.timeoutMs),
            IO = OO => {
              "Escape" === OO.key && (OO.preventDefault(), OO.stopPropagation(), TO())
            };
          return window.addEventListener("keydown", IO, !0), () => {
            MO = !0, SO(), window.clearTimeout(HO), window.removeEventListener("keydown", IO, !0)
          }
        }), [OO])
      },
      au = OO => {
        let {
          row: DO,
          capturing: MO,
          onCapture: TO,
          holdFillRef: HO,
          onRebind: IO,
          swapped: uO
        } = OO;
        const {
          t: kO
        } = (0, SO.E)();
        if ("fixed" === DO.kind) return (0, hO.jsx)(KH.b, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, hO.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, hO.jsx)("div", {
              className: "ControlName",
              children: kO(DO.labelKey)
            }), (0, hO.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, hO.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, hO.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, hO.jsx)(wS, {
                    glyph: "move" === DO.stick ? (0, QO.t)() : (0, QO.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: aO
        } = DO, LO = (0, QO.i)(aO), gO = (0, QO.m)(aO), zO = LO !== gO && (0, QO.d)(aO, gO);
        return (0, hO.jsxs)(KH.b, {
          level: 2,
          surface: "panel",
          className: qO()("ControlRow PadControlRow", {
            Capturing: MO
          }),
          children: [(0, hO.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, hO.jsx)("div", {
              className: "ControlName",
              children: kO(FI.f[aO])
            }), (0, hO.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!MO && (0, hO.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, hO.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    TO(aO)
                  },
                  children: (0, hO.jsx)(wS, {
                    glyph: LO
                  })
                }), zO && (0, hO.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: kO("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    IO(aO, gO)
                  },
                  children: (0, hO.jsx)(AI.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), MO && (0, hO.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, hO.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, hO.jsx)("span", {
                    children: kO("controller:settingsCapturePrompt")
                  }), (0, hO.jsx)("div", {
                    ref: HO,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, hO.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    TO(null)
                  },
                  children: "\xd7"
                })]
              }), MO && (0, hO.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, hO.jsx)(BI.e, {
                  text: kO((0, QO.d)(aO, (0, QO.i)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: BI.g
                  }),
                  glyph: (0, QO.i)("menuBack")
                })
              })]
            })]
          }), uO.map((OO => (0, hO.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, hO.jsx)(BI.e, {
              text: kO("controller:settingsSwapNotice", {
                action: kO(FI.f[OO]),
                button: BI.g
              }),
              glyph: (0, QO.i)(OO)
            })
          }, OO))), MO && (0, hO.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${FI.u}ms`
            }
          })]
        })
      },
      Qu = [],
      Lu = OO => {
        let {
          layoutSetting: DO
        } = OO;
        const {
          t: MO
        } = (0, SO.E)(), TO = (0, gO.p)();
        (0, zO.I)();
        const HO = (0, lO.useRef)(null),
          [IO, uO] = (0, lO.useState)(null),
          kO = (0, lO.useCallback)(((OO, DO) => {
            const MO = (0, gO.i)().bindings;
            (0, QO.C)(OO, DO);
            const TO = (0, QO.u)(MO, OO);
            uO(TO.length > 0 ? {
              action: OO,
              swapped: TO
            } : null)
          }), []),
          [aO, PO] = ((OO, DO) => {
            const [MO, TO] = (0, lO.useState)(null), SO = (0, lO.useMemo)((() => MO ? () => {
              const SO = (0, QO.i)("menuBack"),
                HO = new FI.c(SO, (0, QO.i)("menuConfirm"), (OO => (0, QO.d)(MO, OO)));
              return {
                onFrame: (TO, IO) => {
                  var uO;
                  const kO = TO.frame.timestampMs,
                    aO = HO.update({
                      ...TO,
                      isDown: OO => (0, EO.F)(TO.frame.values, OO)
                    }, kO);
                  null === (uO = OO.current) || void 0 === uO || uO.style.setProperty("width", 100 * HO.getBindHoldProgress(kO) + "%"), aO && ("bind" === aO.kind ? (LO.c.consumeButton(aO.button), DO(MO, aO.button)) : LO.c.consumeButton(SO), IO())
                },
                onEnd: () => {
                  TO(null)
                },
                timeoutMs: FI.u
              }
            } : null), [MO, OO, DO]);
            return ku(SO), [MO, TO]
          })(HO, kO),
          xO = OO => {
            OO && uO(null), PO(OO)
          };
        (0, lO.useEffect)((() => {
          if (!IO) return;
          const OO = window.setTimeout((() => {
            uO(null)
          }), FI.nb);
          return () => {
            window.clearTimeout(OO)
          }
        }), [IO]);
        const XO = !TO.swapSticks && 0 === Object.keys(TO.bindings).length;
        return (0, hO.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, hO.jsx)("div", {
            className: "SliderText",
            children: MO("controller:settingsRemap")
          }), (0, hO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: MO("controller:settingsRemapHint")
          }), (0, hO.jsx)(jI.R, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: XO,
            onClick: () => {
              xO(null), uO(null), (0, QO.D)()
            },
            children: MO("controller:settingsResetAll")
          }), DO, FI.eb.map(((OO, DO) => (0, hO.jsx)(Iu.c, {
            title: MO(OO.titleKey),
            defaultOpen: 0 === DO,
            children: OO.rows.map((OO => (0, hO.jsx)(au, {
              row: OO,
              capturing: "action" === OO.kind && OO.action === aO,
              onCapture: xO,
              holdFillRef: HO,
              onRebind: kO,
              swapped: "action" === OO.kind && (null === IO || void 0 === IO ? void 0 : IO.action) === OO.action ? IO.swapped : Qu
            }, "action" === OO.kind ? OO.action : OO.labelKey)))
          }, OO.titleKey)))]
        })
      },
      gu = OO => {
        let {
          deadzone: DO,
          dotRef: MO,
          labelKey: TO
        } = OO;
        const {
          t: HO
        } = (0, SO.E)();
        return (0, hO.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, hO.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, hO.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * DO + "%",
                height: 100 * DO + "%"
              }
            }), (0, hO.jsx)("div", {
              ref: MO,
              className: "ControllerTesterDot"
            })]
          }), (0, hO.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: HO(TO)
          })]
        })
      },
      zu = (OO, DO, MO, TO) => {
        var SO;
        OO && (OO.style.left = 50 + 50 * Math.max(-1, Math.min(1, DO.x)) + "%", OO.style.top = 50 + 50 * Math.max(-1, Math.min(1, DO.y)) + "%", null === (SO = OO.parentElement) || void 0 === SO || SO.classList.toggle("Active", TO || Math.hypot(DO.x, DO.y) > MO))
      },
      Eu = OO => {
        const DO = {
            deadzone: OO.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          MO = {
            deadzone: OO.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return OO.swapSticks ? {
          left: MO,
          right: DO
        } : {
          left: DO,
          right: MO
        }
      },
      Pu = () => {
        const {
          t: OO
        } = (0, SO.E)(), DO = (() => {
          const [OO, DO] = (0, lO.useState)((() => IO.g.getActivePad()));
          return (0, zS.f)(IO.c, (() => {
            DO(IO.g.getActivePad())
          })), OO
        })(), MO = Eu((0, gO.p)()), TO = (0, lO.useRef)(null), HO = (0, lO.useRef)(null), uO = (0, lO.useRef)([]), kO = (0, lO.useRef)(null), aO = (0, lO.useRef)(null), [zO, PO] = (OO => {
          const [DO, MO] = (0, lO.useState)(!1), TO = (0, lO.useMemo)((() => DO ? () => {
            const DO = (0, QO.i)("menuBack"),
              TO = new FI.e;
            return {
              onFrame: (MO, SO) => {
                var HO;
                const IO = TO.update({
                  pressed: MO.wasPressed(DO),
                  held: MO.isHeld(DO)
                }, MO.frame.timestampMs);
                null === (HO = OO.current) || void 0 === HO || HO.style.setProperty("width", 100 * IO + "%"), IO >= 1 && (LO.c.consumeButton(DO), SO())
              },
              onEnd: () => {
                MO(!1)
              }
            }
          } : null), [DO, OO]);
          return ku(TO), [DO, MO]
        })(HO);
        (0, lO.useEffect)((() => {
          const OO = OO => {
            for (const MO of EO.R) {
              const DO = (0, EO.o)(MO),
                TO = uO.current[DO];
              if (!TO) continue;
              const SO = OO.values[DO];
              TO.classList.toggle("Pressed", SO >= EO.x), (0, EO.J)(DO) && TO.style.setProperty("--trigger-fill", `${Math.round(100*SO)}%`)
            }
            const DO = Eu((0, gO.i)());
            zu(kO.current, OO.leftStick, DO.left.deadzone, OO.values[(0, EO.o)("LS")] >= EO.x), zu(aO.current, OO.rightStick, DO.right.deadzone, OO.values[(0, EO.o)("RS")] >= EO.x)
          };
          return DO || OO((0, EO.v)()), IO.g.onFrame(OO)
        }), [DO]), (0, lO.useEffect)((() => {
          DO || PO(!1)
        }), [DO, PO]), (0, lO.useEffect)((() => {
          var OO;
          zO && (null === (OO = TO.current) || void 0 === OO || OO.scrollIntoView({
            block: "nearest"
          }))
        }), [zO]);
        const xO = FI.ab.find((OO => OO.value === (null === DO || void 0 === DO ? void 0 : DO.family)));
        return (0, hO.jsxs)("div", {
          ref: TO,
          className: qO()("SettingBox ControllerTester", {
            Testing: zO
          }),
          children: [(0, hO.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, hO.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [DO && (0, hO.jsx)("div", {
                children: OO("controller:settingsTesterFamily", {
                  family: xO ? OO(xO.labelKey) : DO.family
                })
              }), DO && (0, hO.jsx)("div", {
                className: "ControllerTesterPadId",
                children: DO.id
              }), !DO && (0, hO.jsx)("div", {
                children: OO("controller:settingsTesterNoPad")
              })]
            }), (DO || zO) && (0, hO.jsx)(jI.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                PO(!zO)
              },
              children: OO(zO ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), DO && !zO && (0, hO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO("controller:settingsTesterHint")
          }), zO && (0, hO.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, hO.jsx)(BI.e, {
              text: OO("controller:settingsTesterTesting", {
                button: BI.g
              }),
              glyph: (0, QO.i)("menuBack")
            }), (0, hO.jsx)("div", {
              ref: HO,
              className: "ControllerTesterExitFill"
            })]
          }), (0, hO.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, hO.jsx)(gu, {
              deadzone: MO.left.deadzone,
              dotRef: kO,
              labelKey: MO.left.labelKey
            }), (0, hO.jsx)("div", {
              className: "ControllerTesterButtons",
              children: EO.R.map((OO => {
                const MO = (0, EO.o)(OO);
                return (0, hO.jsx)(KH.b, {
                  level: 2,
                  ref: OO => {
                    uO.current[MO] = OO
                  },
                  className: (0, EO.J)(MO) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, hO.jsx)(wS, {
                    glyph: OO,
                    family: null === DO || void 0 === DO ? void 0 : DO.family
                  })
                }, OO)
              }))
            }), (0, hO.jsx)(gu, {
              deadzone: MO.right.deadzone,
              dotRef: aO,
              labelKey: MO.right.labelKey
            })]
          })]
        })
      },
      xu = (0, lO.memo)((function() {
        const {
          t: OO
        } = (0, SO.E)(), DO = (0, gO.p)(), [MO, TO] = (0, lO.useState)(!1);
        return (0, lO.useEffect)((() => {
          if (!MO) return;
          const OO = window.setTimeout((() => {
            TO(!1)
          }), FI.nb);
          return () => {
            window.clearTimeout(OO)
          }
        }), [MO]), (0, hO.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, hO.jsx)(tI, {
            text: OO("controller:settingsLook")
          }), (0, hO.jsx)(vI, {
            settingKey: "lookSensitivityX",
            label: OO("controller:settingsLookSensitivityX"),
            range: FI.hb,
            format: FI.K
          }), (0, hO.jsx)(vI, {
            settingKey: "lookSensitivityY",
            label: OO("controller:settingsLookSensitivityY"),
            range: FI.hb,
            format: FI.K
          }), (0, hO.jsx)(vI, {
            settingKey: "aimLookSensitivity",
            label: OO("controller:settingsAimLookSensitivity"),
            range: FI.j,
            format: FI.K
          }), (0, hO.jsx)(oI, {
            label: OO("controller:settingsLookCurve"),
            hint: OO("controller:settingsLookCurveHint"),
            options: FI.X,
            value: DO.lookCurve,
            onChange: OO => {
              (0, gO.l)({
                lookCurve: OO
              })
            }
          }), (0, hO.jsx)(JI.b, {
            label: OO("controller:settingsInvertLookX"),
            checked: DO.invertLookX,
            onClick: OO => {
              (0, gO.l)({
                invertLookX: OO
              })
            }
          }), (0, hO.jsx)(JI.b, {
            label: OO("controller:settingsInvertLookY"),
            checked: DO.invertLookY,
            onClick: OO => {
              (0, gO.l)({
                invertLookY: OO
              })
            }
          }), (0, hO.jsx)(vI, {
            settingKey: "lookDeadzone",
            label: OO("controller:settingsLookDeadzone"),
            range: FI.C,
            format: FI.G
          }), (0, hO.jsx)(Tu, {}), (0, hO.jsx)(tI, {
            text: OO("controller:settingsMovement")
          }), (0, hO.jsx)(vI, {
            settingKey: "moveDeadzone",
            label: OO("controller:settingsMoveDeadzone"),
            range: FI.C,
            format: FI.G
          }), (0, hO.jsx)(JI.b, {
            label: OO("controller:settingsAutoSprint"),
            checked: DO.autoSprint,
            onClick: OO => {
              (0, gO.l)({
                autoSprint: OO
              })
            },
            circleInfoText: OO("controller:settingsAutoSprintInfo")
          }), (0, hO.jsx)(oI, {
            label: OO("controller:settingsSneak"),
            options: FI.jb,
            value: DO.sneakMode,
            onChange: OO => {
              (0, gO.l)({
                sneakMode: OO
              })
            }
          }), (0, hO.jsx)(tI, {
            text: OO("controller:settingsButtons")
          }), (0, hO.jsx)(oI, {
            label: OO("controller:settingsPromptFamily"),
            options: FI.ab,
            value: DO.promptFamily,
            onChange: OO => {
              (0, gO.l)({
                promptFamily: OO
              })
            }
          }), (0, hO.jsx)(JI.b, {
            label: OO("controller:settingsHideButtonHints"),
            checked: DO.hideButtonHints,
            onClick: OO => {
              (0, gO.l)({
                hideButtonHints: OO
              })
            }
          }), (0, hO.jsx)(JI.b, {
            label: OO("controller:settingsVibration"),
            checked: DO.vibration,
            onClick: OO => {
              (0, gO.l)({
                vibration: OO
              }), OO && TS("preview")
            }
          }), (0, hO.jsx)(vI, {
            settingKey: "cursorSpeed",
            label: OO("controller:settingsCursorSpeed"),
            range: FI.A,
            format: FI.K
          }), (0, hO.jsx)(JI.b, {
            label: OO("controller:settingsCursorMagnetism"),
            checked: DO.cursorMagnetism,
            onClick: OO => {
              (0, gO.l)({
                cursorMagnetism: OO
              })
            }
          }), (0, hO.jsx)(JI.b, {
            label: OO("controller:settingsMenuBackToCategories"),
            checked: DO.menuBackToCategories,
            onClick: OO => {
              (0, gO.l)({
                menuBackToCategories: OO
              })
            }
          }), (0, hO.jsx)(Lu, {
            layoutSetting: (0, hO.jsxs)(hO.Fragment, {
              children: [QO.e.map((MO => (0, hO.jsx)(JI.b, {
                label: OO(FI.S[MO]),
                checked: (0, QO.A)(MO, DO),
                onClick: OO => {
                  TO(!(0, QO.K)(MO, OO))
                }
              }, MO))), MO && (0, hO.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: OO("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, hO.jsx)(Hu, {}), (0, hO.jsx)(tI, {
            text: OO("controller:settingsAlternatives")
          }), (0, hO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO("controller:settingsAlternativesHint")
          }), (0, hO.jsx)(oI, {
            label: OO("controller:settingsMenuNavigation"),
            hint: OO("controller:settingsMenuNavigationHint"),
            options: FI._,
            value: DO.menuNavigation,
            onChange: OO => {
              (0, gO.l)({
                menuNavigation: OO
              })
            }
          }), (0, hO.jsx)(oI, {
            label: OO("controller:settingsInventoryNavigation"),
            hint: OO("controller:settingsInventoryNavigationHint"),
            options: FI.R,
            value: DO.inventoryNavigation,
            onChange: OO => {
              (0, gO.l)({
                inventoryNavigation: OO
              })
            }
          }), (0, hO.jsx)(oI, {
            label: OO("controller:settingsQuickChat"),
            hint: OO("controller:settingsQuickChatHint"),
            options: FI.bb,
            value: DO.quickChat,
            onChange: OO => {
              (0, gO.l)({
                quickChat: OO
              })
            }
          }), (0, hO.jsx)(oI, {
            label: OO("controller:settingsLeaderboardButton"),
            hint: OO("controller:settingsLeaderboardButtonHint"),
            options: FI.T,
            value: DO.leaderboardButton,
            onChange: OO => {
              (0, gO.l)({
                leaderboardButton: OO
              })
            }
          }), (0, hO.jsx)(tI, {
            text: OO("controller:settingsTester")
          }), (0, hO.jsx)(Pu, {})]
        })
      }));
    (0, SO.e)(TO);
    for (const Zu of (0, HO.m)()) Zu.connected ? IO.g.handleConnectionEvent(Zu) : IO.g.handleDisconnectionEvent(Zu);
    const Xu = () => null !== IO.g.getActivePad(),
      pu = () => SM.getState(),
      wu = () => SM.isSteppingSlots(),
      Cu = (OO, DO) => {
        const MO = VT.getFocused();
        VT.isActive() && MO && OO.contains(MO) && VT.setFocus(DO, {
          scroll: !1
        })
      }
  },
  11956: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      i: () => aO
    });
    var TO = MO(1899),
      SO = MO(1894);
    const HO = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      IO = "28de",
      uO = new Set(["1205"]),
      kO = (OO, DO) => {
        const MO = (0, TO.c)(OO);
        if ((null === MO || void 0 === MO ? void 0 : MO.vendor) === IO) return uO.has(MO.product) ? "steamdeck" : "xbox";
        if (MO && HO[MO.vendor]) return HO[MO.vendor];
        if ((0, SO.d)(OO)) return "nintendo";
        const kO = `${OO} ${null!==DO&&void 0!==DO?DO:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(kO) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(kO) ? "nintendo" : /steam deck/.test(kO) ? "steamdeck" : "xbox"
      },
      aO = OO => {
        var DO;
        return (null === (DO = (0, TO.c)(OO)) || void 0 === DO ? void 0 : DO.vendor) === IO
      }
  },
  12010: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO,
      f: () => uO
    });
    var TO = MO(11950);
    const SO = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      HO = new Set(["capture", "gameplay"]),
      IO = ["Up", "Down", "Left", "Right"],
      uO = OO => IO.includes(OO),
      kO = .25;
    const aO = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(TO.Q).fill(!1), this.previousHeld = new Array(TO.Q).fill(!1), this.consumedButtons = new Array(TO.Q).fill(!1), this.suppressedReleases = new Array(TO.Q).fill(!1), this.wakeOwned = new Array(TO.Q).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, TO.v)()
      }
      register(OO) {
        return this.consumers.has(OO.name) && console.warn(`Controller consumer "${OO.name}" registered twice; the newer one replaces it.`), this.consumers.set(OO.name, OO), () => {
          var DO;
          this.consumers.get(OO.name) === OO && (this.activeName === OO.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (DO = this.peek) || void 0 === DO ? void 0 : DO.over) === OO.name && (this.peek = null), this.consumers.delete(OO.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(OO) {
        return this.held[(0, TO.o)(OO)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(TO.Q).fill(!1), this.previousHeld = new Array(TO.Q).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, TO.v)()
      }
      dispatch(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = OO, this.previousHeld = this.held, this.held = (0, TO.r)(OO.values, this.previousHeld);
        for (let HO = 0; HO < TO.Q; HO++) this.suppressedReleases[HO] = !this.held[HO] && this.consumedButtons[HO], this.held[HO] || (this.consumedButtons[HO] = !1), this.wakeOwned[HO] && (this.held[HO] ? (this.consumedButtons[HO] = !0, this.wakeOwned[HO] = !1) : OO.values[HO] < TO.O && (this.wakeOwned[HO] = !1));
        Math.hypot(OO.leftStick.x, OO.leftStick.y) < kO && (this.leftStickConsumed = !1), Math.hypot(OO.rightStick.x, OO.rightStick.y) < kO && (this.rightStickConsumed = !1);
        const SO = this.pickActive();
        if ((null === SO || void 0 === SO ? void 0 : SO.name) !== this.activeName) {
          var IO, uO, aO, QO, LO, gO;
          const OO = this.activeName,
            DO = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            MO = null !== (IO = null === SO || void 0 === SO || null === (uO = SO.peek) || void 0 === uO ? void 0 : uO.call(SO)) && void 0 !== IO ? IO : null,
            HO = null === OO && !!MO && !(null === (aO = this.consumers.get(MO.over)) || void 0 === aO || !aO.onPeekFrame),
            kO = MO && (MO.over === OO || HO) ? MO : null,
            zO = null !== this.peek && this.peek.over === (null === SO || void 0 === SO ? void 0 : SO.name) ? this.peek : null;
          this.deactivateCurrent(null !== kO, null !== zO), this.activeName = null !== (QO = null === SO || void 0 === SO ? void 0 : SO.name) && void 0 !== QO ? QO : null, null === OO || this.handOffPending || this.consumeAllHeld();
          const EO = null === (LO = null !== kO && void 0 !== kO ? kO : zO) || void 0 === LO ? void 0 : LO.stick;
          "left" === EO && DO.left ? this.leftStickConsumed = !1 : "right" === EO && DO.right && (this.rightStickConsumed = !1), this.peek = kO, SO || null === OO ? SO && (null === (gO = this.idleResume) || void 0 === gO ? void 0 : gO.name) === SO.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: OO,
            left: DO.left && this.leftStickConsumed,
            right: DO.right && this.rightStickConsumed
          }, SO && (this.idleResume = null);
          for (let SO = 0; SO < TO.Q; SO++) this.previousHeld[SO] && !this.held[SO] && (this.suppressedReleases[SO] = !0)
        }
        var zO, EO;
        (this.handOffPending = !1, SO) && (MO && !HO.has(SO.name) && this.consumeWakePress(SO), SO.onFrame(this.buildInput(OO, DO, MO)), this.peek && (null === (zO = this.consumers.get(this.peek.over)) || void 0 === zO || null === (EO = zO.onPeekFrame) || void 0 === EO || EO.call(zO, this.buildInput(OO, DO, !1, this.peek.stick))))
      }
      consumeWakePress(OO) {
        for (let SO = 0; SO < TO.Q; SO++) {
          var DO, MO;
          const HO = TO.R[SO];
          (null !== (DO = null === (MO = OO.wakePressActs) || void 0 === MO ? void 0 : MO.call(OO, HO)) && void 0 !== DO ? DO : IO.includes(HO)) || (this.held[SO] ? this.consumedButtons[SO] = !0 : this.lastFrame.values[SO] >= TO.N && (this.wakeOwned[SO] = !0))
        }
      }
      pickActive() {
        for (const OO of SO) {
          const DO = this.consumers.get(OO);
          if (DO && DO.isActive()) return DO
        }
        return null
      }
      deactivateCurrent() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var MO, TO, SO, HO;
        this.activeName && (null === (MO = this.consumers.get(this.activeName)) || void 0 === MO || null === (TO = MO.onDeactivate) || void 0 === TO || TO.call(MO, OO));
        this.peek && !DO && (null === (SO = this.consumers.get(this.peek.over)) || void 0 === SO || null === (HO = SO.onDeactivate) || void 0 === HO || HO.call(SO, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let SO = 0; SO < TO.Q; SO++) this.held[SO] && (this.consumedButtons[SO] = !0);
        const {
          leftStick: DO,
          rightStick: MO
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== OO && (this.leftStickConsumed || Math.hypot(DO.x, DO.y) >= kO), this.rightStickConsumed = "right" !== OO && (this.rightStickConsumed || Math.hypot(MO.x, MO.y) >= kO)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(OO) {
        const DO = (0, TO.o)(OO);
        this.held[DO] && (this.consumedButtons[DO] = !0)
      }
      buildInput(OO, DO, MO, SO) {
        const HO = this.held,
          IO = this.previousHeld,
          uO = SO ? new Array(TO.Q).fill(!0) : [...this.consumedButtons],
          kO = SO ? uO : [...this.suppressedReleases],
          aO = !this.leftStickConsumed && (!SO || "left" === SO),
          QO = !this.rightStickConsumed && (!SO || "right" === SO);
        return {
          frame: OO,
          dtMs: DO,
          isHeld: OO => {
            const DO = (0, TO.o)(OO);
            return HO[DO] && !uO[DO]
          },
          wasPressed: OO => {
            const DO = (0, TO.o)(OO);
            return HO[DO] && !IO[DO] && !uO[DO]
          },
          wasReleased: OO => {
            const DO = (0, TO.o)(OO);
            return !HO[DO] && IO[DO] && !kO[DO]
          },
          value: DO => {
            const MO = (0, TO.o)(DO);
            return uO[MO] ? 0 : OO.values[MO]
          },
          leftStick: aO ? OO.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: QO ? OO.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: MO
        }
      }
    }
  },
  11992: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO.h,
      g: () => gO.i,
      i: () => jO,
      k: () => eO,
      l: () => yO,
      p: () => iO
    });
    var TO = MO(63),
      SO = MO(1027),
      HO = MO(18),
      IO = MO(1926),
      uO = MO(27),
      kO = MO(11996),
      aO = MO(11950),
      QO = MO(11986),
      LO = MO(11945),
      gO = MO(2593),
      zO = MO(12002);
    const EO = {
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
      PO = "controllerSettings",
      xO = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      XO = ["auto", ...kO.c],
      pO = OO => DO => "number" === typeof DO && Number.isFinite(DO) ? (0, zO.y)(DO, OO) : void 0,
      wO = OO => "boolean" === typeof OO ? OO : void 0,
      CO = OO => DO => (0, SO.j)(OO, DO) ? DO : void 0,
      ZO = {
        lookSensitivityX: pO(zO.hb),
        lookSensitivityY: pO(zO.hb),
        aimLookSensitivity: pO(zO.j),
        invertLookX: wO,
        invertLookY: wO,
        lookCurve: CO(aO.M),
        lookDeadzone: pO(zO.C),
        moveDeadzone: pO(zO.C),
        swapSticks: wO,
        autoSprint: wO,
        sneakMode: CO(["toggle", "hold"]),
        tapHoldTime: CO(["short", "medium", "long"]),
        attackMode: CO(["hold", "toggle"]),
        promptFamily: CO(XO),
        hideButtonHints: wO,
        vibration: wO,
        cursorSpeed: pO(zO.A),
        cursorMagnetism: wO,
        buttonRepeat: CO(aO.p),
        largePointer: wO,
        menuBackToCategories: wO,
        swapConfirmBack: wO,
        menuNavigation: CO(["hybrid", "focus", "cursor"]),
        inventoryNavigation: CO(["hybrid", "slot", "cursor"]),
        quickChat: CO(["wheel", "off"]),
        leaderboardButton: CO(["shop", "leaderboard"]),
        gyroAiming: wO,
        gyroSensitivity: pO(zO.P),
        gyroActivation: CO(["always", "aiming", "button"]),
        gyroButton: CO(aO.R),
        emoteButton: CO(["tapHold", "wheel"])
      },
      KO = [{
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
      UO = OO => {
        const DO = {};
        if ("object" !== typeof OO || null === OO) return DO;
        for (const [MO, TO] of Object.entries(OO)) Object.prototype.hasOwnProperty.call(QO.i, MO) && (0, SO.j)(aO.R, TO) && (DO[MO] = TO);
        return DO
      },
      sO = OO => {
        const DO = {};
        for (const MO of Object.keys(EO))("bindings" === MO ? Object.keys(OO.bindings).length > 0 : OO[MO] !== EO[MO]) && (DO[MO] = OO[MO]);
        0 !== Object.keys(DO).length ? uO.g.setItem(PO, DO) : uO.g.removeItem(PO)
      };
    let AO = (() => {
        const OO = uO.g.getItem(PO),
          DO = (OO => {
            const DO = "object" === typeof OO && null !== OO ? OO : {},
              MO = {
                ...EO,
                bindings: UO(DO.bindings)
              };
            for (const SO of Object.keys(ZO)) {
              const OO = ZO[SO](DO[SO]);
              void 0 !== OO && (MO[SO] = OO)
            }
            const TO = Object.keys(DO).filter((OO => !!Object.prototype.hasOwnProperty.call(EO, OO) && ("bindings" === OO ? "object" !== typeof DO.bindings || null === DO.bindings || Object.keys(DO.bindings).length !== Object.keys(MO.bindings).length : MO[OO] !== DO[OO])));
            return TO.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${TO.join(", ")}`), MO
          })(OO);
        return null !== OO && void 0 !== OO && sO(DO), DO
      })(),
      RO = {
        ...AO,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const OO = {},
            DO = new URLSearchParams(window.location.search);
          for (const {
              param: MO,
              key: TO
            }
            of KO) {
            const SO = ZO[TO](DO.get(MO));
            void 0 !== SO && (OO[TO] = SO)
          }
          return OO
        })()
      };
    const jO = () => RO,
      eO = () => {
        var OO, DO;
        const MO = jO().promptFamily;
        return "auto" !== MO ? MO : null !== (OO = null === (DO = LO.g.getActivePad()) || void 0 === DO ? void 0 : DO.family) && void 0 !== OO ? OO : "xbox"
      },
      yO = OO => {
        const DO = RO;
        AO = {
          ...AO,
          ...OO
        }, sO(AO), RO = {
          ...RO,
          ...OO
        }, (OO => {
          HO.k.kL(gO.i, RO), xO.some((DO => OO[DO] !== RO[DO])) && HO.k.kL(gO.h, RO)
        })(DO)
      },
      iO = () => {
        const [OO, DO] = (0, TO.useState)(RO);
        return (0, IO.f)(gO.i, DO), OO
      }
  },
  12455: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    const TO = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      SO = OO => TO.has(OO)
  },
  11945: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => LO.d,
      g: () => PO
    });
    var TO = MO(11950),
      SO = MO(11956),
      HO = MO(11962),
      IO = MO(11970),
      uO = MO(1879),
      kO = MO(1908),
      aO = MO(1894),
      QO = MO(11974),
      LO = MO(2593);
    const gO = HO.f.max,
      zO = OO => {
        const DO = new Array(TO.Q).fill(0);
        for (let MO = 0; MO < TO.Q && MO < OO.buttons.length; MO++) {
          const SO = OO.buttons[MO];
          DO[MO] = SO.pressed && !(0, TO.J)(MO) ? Math.max(SO.value, TO.x) : SO.value
        }
        return DO
      },
      EO = (OO, DO) => {
        var MO, TO;
        return {
          x: null !== (MO = OO.axes[DO]) && void 0 !== MO ? MO : 0,
          y: null !== (TO = OO.axes[DO + 1]) && void 0 !== TO ? TO : 0
        }
      };
    const PO = new class {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IO.b;
        this.readGamepads = OO, this.requireTrustedPads = DO, this.nativeReader = MO, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, uO.f)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = OO => {
          OO.isTrusted && this.trustedIndices.add(OO.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = OO => {
          this.trustedIndices.delete(OO.gamepad.index)
        }, this.fL = OO => {
          if (this.rafId = 0, !this.running) return;
          const DO = 0 === this.lastTimestampMs ? 16 : Math.min(100, OO - this.lastTimestampMs);
          this.lastTimestampMs = OO;
          try {
            this.poll(OO, DO)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.fL))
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
      onFrame(OO) {
        return this.frameListeners.add(OO), () => {
          this.frameListeners.delete(OO)
        }
      }
      onActivePadChanged(OO) {
        return this.connectionListeners.add(OO), () => {
          this.connectionListeners.delete(OO)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(OO) {
        return this.connectedListeners.add(OO), () => {
          this.connectedListeners.delete(OO)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const OO = this.readPads()[this.activeInfo.index],
          DO = OO ? this.readPad(OO) : null;
        return DO && DO.id === this.activeInfo.id ? OO : null
      }
      poll(OO, DO) {
        var MO, SO;
        const IO = this.readPads();
        let uO = null,
          kO = !1;
        const aO = [],
          QO = Math.max(IO.length, this.slots.length);
        for (let wO = 0; wO < QO; wO++) {
          var LO;
          const DO = wO < IO.length ? IO[wO] : null,
            MO = DO ? this.readPad(DO) : null;
          if (!MO || !MO.connected || !this.isUsable(MO)) {
            this.slots[wO] = null;
            continue
          }
          let SO = this.slots[wO];
          SO && SO.id === MO.id || (SO = {
            id: MO.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new HO.e,
            rightRest: new HO.e
          }, this.slots[wO] = SO);
          const QO = EO(MO, 0),
            PO = EO(MO, 2),
            xO = "standard" === MO.mapping ? 0 : HO.m,
            XO = null === SO.lastPollMs ? 0 : Math.min(Math.max(0, OO - SO.lastPollMs), HO.j);
          SO.lastPollMs = OO, SO.leftInBandMs = Math.hypot(QO.x, QO.y) < gO ? null === SO.leftInBandMs ? 0 : SO.leftInBandMs + XO : null, SO.rightInBandMs = Math.hypot(PO.x, PO.y) < gO ? null === SO.rightInBandMs ? 0 : SO.rightInBandMs + XO : null, !SO.leftSettled && null !== SO.leftInBandMs && SO.leftInBandMs >= xO && (SO.leftSettled = !0), !SO.rightSettled && null !== SO.rightInBandMs && SO.rightInBandMs >= xO && (SO.rightSettled = !0), SO.leftRest.observe(QO, OO), SO.rightRest.observe(PO, OO);
          const pO = zO(MO),
            CO = (0, TO.r)(pO, SO.held),
            ZO = SO.held,
            KO = CO.map(((OO, DO) => OO && !ZO[DO]));
          SO.held = CO;
          const UO = {
            pad: MO,
            slot: SO,
            values: pO
          };
          wO === (null === (LO = this.activeInfo) || void 0 === LO ? void 0 : LO.index) && MO.id === this.activeInfo.id ? (uO = UO, kO = KO.includes(!0)) : KO.includes(!0) && aO.push({
            polled: UO,
            rose: KO
          })
        }
        const PO = this.slots.some((OO => null !== OO));
        if (PO !== this.anyPadConnected) {
          this.anyPadConnected = PO;
          for (const OO of this.connectedListeners) OO()
        }
        const xO = null !== (MO = null === (SO = uO) || void 0 === SO ? void 0 : SO.slot.held) && void 0 !== MO ? MO : [],
          XO = kO ? void 0 : aO.find((OO => {
            let {
              rose: DO
            } = OO;
            return DO.some(((OO, DO) => OO && !xO[DO]))
          }));
        if (XO ? (uO = XO.polled, this.setActive(XO.polled.pad)) : this.activeInfo && !uO && this.setActive(null), !uO || !this.activeInfo) return;
        const pO = ((OO, DO) => {
          let {
            pad: MO,
            slot: SO,
            values: HO
          } = OO;
          const IO = (0, TO.v)(DO);
          return IO.values = HO, SO.leftSettled && (IO.leftStick = SO.leftRest.apply(EO(MO, 0))), SO.rightSettled && (IO.rightStick = SO.rightRest.apply(EO(MO, 2))), IO
        })(uO, OO);
        for (const TO of this.frameListeners) TO(pO, DO, this.activeInfo)
      }
      readPad(OO) {
        const DO = this.readSnapshot(OO);
        return DO && (0, aO.g)(DO) ? (0, QO.d)(DO) : DO
      }
      readSnapshot(OO) {
        if (this.nativeReader) try {
          return this.nativeReader(OO)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, IO.h)(OO)
      }
      isUsable(OO) {
        if ((0, uO.i)(OO.id)) return !1;
        const DO = !this.requireTrustedPads || this.trustedIndices.has(OO.index);
        return (0, uO.b)(OO, this.androidChromium) ? DO : (this.warnedNonStandardIds.has(OO.id) || (this.warnedNonStandardIds.add(OO.id), console.warn(`Controller "${OO.id}" has no standard button mapping, so it is ignored.`)), DO && (0, kO.d)(OO), !1)
      }
      setActive(OO) {
        this.activeInfo = OO ? {
          index: OO.index,
          id: OO.id,
          family: (0, SO.e)(OO.id, OO.vendorName)
        } : null;
        for (const DO of this.connectionListeners) DO(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (OO) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", OO)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.fL))
      }
    }(IO.d, !0);
    PO.listenForConnections()
  },
  12465: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO
    });
    const TO = {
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
  12596: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => uO
    });
    var TO = MO(18),
      SO = MO(12585);
    let HO = !1;
    const IO = () => HO,
      uO = OO => {
        OO !== HO && (HO = OO, TO.k.kL(SO.i, HO))
      }
  },
  12587: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      e: () => kO
    });
    var TO = MO(18),
      SO = MO(12585);
    let HO = null,
      IO = 0;
    const uO = () => HO,
      kO = OO => {
        null === OO && null === HO || (HO = null === OO ? null : {
          id: ++IO,
          holdMs: OO
        }, TO.k.kL(SO.k, HO))
      }
  },
  12602: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      g: () => uO
    });
    var TO = MO(18),
      SO = MO(12585);
    let HO = !1;
    const IO = () => HO,
      uO = OO => {
        OO !== HO && (HO = OO, TO.k.kL(SO.n, HO))
      }
  },
  12719: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => uO
    });
    var TO = MO(18),
      SO = MO(12585);
    let HO = !1;
    const IO = () => HO,
      uO = OO => {
        OO !== HO && (HO = OO, TO.k.kL(SO.p, HO))
      }
  },
  12528: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO
    });
    class TO {
      constructor() {
        this.downAtMs = null
      }
      update(OO, DO, MO, TO) {
        if (OO) return this.downAtMs = MO, null;
        if (null === this.downAtMs) return null;
        const SO = MO - this.downAtMs >= TO;
        return DO ? SO ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, SO ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12029: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      g: () => gO,
      j: () => uO,
      l: () => wO,
      m: () => pO
    });
    var TO = MO(27),
      SO = MO(11996),
      HO = MO(11950);
    const IO = (() => {
        try {
          return MO(12031)
        } catch {
          return null
        }
      })(),
      uO = [...HO.R, "LeftStick", "RightStick"],
      kO = new Map,
      aO = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      QO = (new Set(Object.values(aO)), {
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
      LO = (OO, DO) => {
        var MO, TO;
        return null !== (MO = null === (TO = QO[aO[OO]]) || void 0 === TO ? void 0 : TO[DO]) && void 0 !== MO ? MO : 1
      },
      gO = (OO, DO) => {
        const MO = `./${aO[OO]}/${DO}.svg`;
        let TO = kO.get(MO);
        return void 0 === TO && (TO = IO ? IO(MO) : "", kO.set(MO, TO)), TO
      },
      zO = new Set,
      EO = [],
      PO = OO => {
        if (!zO.has(OO)) {
          zO.add(OO);
          for (const DO of uO) {
            const MO = gO(OO, DO);
            if (MO) {
              const OO = new Image;
              OO.crossOrigin = "anonymous", OO.src = MO, EO.push(OO)
            }
          }
        }
      },
      xO = "controllerGlyphFamily";
    let XO = null;
    const pO = OO => {
        OO !== XO && (XO = OO, TO.g.setItem(xO, OO), PO(OO))
      },
      wO = () => {
        const OO = TO.g.getItem(xO);
        (0, SO.f)(OO) && OO !== XO && (XO = OO, PO(OO))
      }
  },
  12744: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => qO,
      e: () => hO
    });
    var TO = MO(63),
      SO = MO(18),
      HO = MO(1926),
      IO = MO(11978),
      uO = MO(11945),
      kO = MO(12010),
      aO = MO(11992);
    const QO = {
        x: 0,
        y: 0,
        z: 0
      },
      LO = Math.PI / 180,
      gO = OO => Math.hypot(OO.x, OO.y, OO.z),
      zO = (OO, DO) => ({
        x: OO.x * DO,
        y: OO.y * DO,
        z: OO.z * DO
      }),
      EO = (OO, DO) => ({
        x: OO.x + DO.x,
        y: OO.y + DO.y,
        z: OO.z + DO.z
      }),
      PO = (OO, DO) => ({
        x: OO.x - DO.x,
        y: OO.y - DO.y,
        z: OO.z - DO.z
      }),
      xO = OO => {
        const DO = gO(OO);
        return 0 === DO ? QO : zO(OO, 1 / DO)
      },
      XO = OO => ({
        min: {
          ...OO
        },
        max: {
          ...OO
        }
      }),
      pO = (OO, DO) => ({
        min: {
          x: Math.min(OO.min.x, DO.x),
          y: Math.min(OO.min.y, DO.y),
          z: Math.min(OO.min.z, DO.z)
        },
        max: {
          x: Math.max(OO.max.x, DO.x),
          y: Math.max(OO.max.y, DO.y),
          z: Math.max(OO.max.z, DO.z)
        }
      }),
      wO = (OO, DO) => OO.max.x - OO.min.x <= DO && OO.max.y - OO.min.y <= DO && OO.max.z - OO.min.z <= DO;
    class CO {
      constructor() {
        this.bias = QO, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = QO, this.windowSec = 0
      }
      update(OO) {
        const DO = this.gyroRange ? pO(this.gyroRange, OO.gyro) : XO(OO.gyro),
          MO = OO.accel ? this.accelRange ? pO(this.accelRange, OO.accel) : XO(OO.accel) : null;
        if (!wO(DO, 1) || MO && !wO(MO, .01)) return void this.restartWindow(OO);
        if (this.gyroRange = DO, this.accelRange = MO, this.sum = EO(this.sum, zO(OO.gyro, OO.dtSec)), this.windowSec += OO.dtSec, this.windowSec < 1) return;
        const TO = zO(this.sum, 1 / this.windowSec);
        if (gO(TO) > 5) return;
        const SO = PO(TO, this.bias);
        let HO = 0;
        !this.calibrated || this.windowSec >= 3 ? HO = 1 : gO(SO) <= 1 && (HO = Math.min(1, OO.dtSec / 1)), this.bias = EO(this.bias, zO(SO, HO)), this.calibrated = this.calibrated || HO > 0
      }
      correct(OO) {
        return PO(OO, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = QO, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = QO, this.windowSec = 0
      }
      restartWindow(OO) {
        this.gyroRange = XO(OO.gyro), this.accelRange = OO.accel ? XO(OO.accel) : null, this.sum = QO, this.windowSec = 0
      }
    }
    class ZO {
      constructor() {
        this.down = null
      }
      update(OO, DO, MO) {
        const TO = xO(zO(DO, -1));
        if (!this.down) return this.down = TO, TO;
        const SO = zO(OO, LO * MO),
          HO = this.down,
          IO = {
            x: HO.x - (SO.y * HO.z - SO.z * HO.y),
            y: HO.y - (SO.z * HO.x - SO.x * HO.z),
            z: HO.z - (SO.x * HO.y - SO.y * HO.x)
          },
          uO = 0 === gO(TO) ? 0 : Math.min(1, MO / .25);
        var kO, aO;
        return this.down = xO((aO = uO, EO(kO = IO, zO(PO(TO, kO), aO)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class KO {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(OO, DO, MO) {
        const TO = Math.hypot(OO, DO),
          SO = Math.max(0, Math.min(1, (TO - 2) / 2)),
          HO = {
            yaw: OO * (1 - SO),
            pitch: DO * (1 - SO),
            dtSec: MO
          };
        for (this.entries.push(HO), this.windowSec += MO; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let IO = 0,
          uO = 0;
        for (const aO of this.entries) IO += aO.yaw * aO.dtSec, uO += aO.pitch * aO.dtSec;
        const kO = this.windowSec > 0 ? {
          yaw: IO / this.windowSec,
          pitch: uO / this.windowSec
        } : {
          yaw: HO.yaw,
          pitch: HO.pitch
        };
        return {
          yaw: OO * SO + kO.yaw,
          pitch: DO * SO + kO.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class UO {
      constructor() {
        this.calibrator = new CO, this.gravity = new ZO, this.smoother = new KO
      }
      process(OO, DO, MO) {
        const TO = Math.max(0, Math.min(.05, DO));
        this.calibrator.update({
          ...OO,
          dtSec: TO
        });
        const SO = this.calibrator.correct(OO.gyro);
        let HO = SO.y;
        "player" === MO && OO.accel && (HO = ((OO, DO) => {
          const MO = OO.y * DO.y + OO.z * DO.z;
          return -Math.sign(MO) * Math.min(1.41 * Math.abs(MO), Math.hypot(OO.y, OO.z))
        })(SO, this.gravity.update(SO, OO.accel, TO)));
        const IO = this.smoother.apply(HO, SO.x, TO),
          uO = ((OO, DO) => {
            const MO = Math.hypot(OO, DO);
            if (MO >= 1) return {
              yaw: OO,
              pitch: DO
            };
            const TO = MO / 1;
            return {
              yaw: OO * TO,
              pitch: DO * TO
            }
          })(IO.yaw, IO.pitch);
        return {
          yawDeg: uO.yaw * TO,
          pitchDeg: uO.pitch * TO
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
    const sO = (OO, DO) => {
      var MO, TO, SO;
      const HO = DO * LO,
        IO = null !== (MO = OO.beta) && void 0 !== MO ? MO : 0,
        uO = null !== (TO = OO.gamma) && void 0 !== TO ? TO : 0;
      return {
        x: IO * Math.cos(HO) - uO * Math.sin(HO),
        y: IO * Math.sin(HO) + uO * Math.cos(HO),
        z: null !== (SO = OO.alpha) && void 0 !== SO ? SO : 0
      }
    };
    var AO = MO(12746);
    class RO {
      constructor(OO, DO, MO) {
        this.hid = OO, this.sink = DO, this.onControllersChanged = MO, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = OO => {
          this.openController(OO.device).catch((OO => {
            console.warn("Could not open motion controller", OO)
          }))
        }, this.onDisconnect = OO => {
          this.opening.has(OO.device) && this.disconnectedWhileOpening.add(OO.device);
          const DO = this.controllers.get(OO.device);
          DO && (this.forget(DO), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const OO = await this.hid.getDevices();
        for (const DO of OO) await this.openController(DO).catch((OO => {
          console.warn("Could not open motion controller", OO)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const OO of [...this.controllers.values()]) this.forget(OO);
        this.onControllersChanged()
      }
      async request() {
        const OO = await this.hid.requestDevice({
          filters: AO.j
        });
        let DO = 0;
        for (const MO of OO) await this.openController(MO).catch((OO => {
          console.warn("Could not open motion controller", OO), DO++
        }));
        return DO
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((OO => null !== (0, AO.f)(OO.vendorId, OO.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((OO => OO.kind))
      }
      forget(OO) {
        OO.device.removeEventListener("inputreport", OO.onReport), this.controllers.get(OO.device) === OO && this.controllers.delete(OO.device)
      }
      async openController(OO) {
        const DO = (0, AO.f)(OO.vendorId, OO.productId);
        if (!DO || !this.running || this.controllers.has(OO) || this.opening.has(OO)) return;
        this.opening.add(OO);
        let MO = !1;
        try {
          OO.opened || await OO.open()
        } finally {
          this.opening.delete(OO), MO = this.disconnectedWhileOpening.delete(OO)
        }
        if (MO) return void OO.close().catch((OO => {
          console.debug("Could not close an unplugged motion controller", OO)
        }));
        if (!this.running) return;
        const TO = {
          device: OO,
          kind: DO,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: OO => {
            this.onReport(TO, OO)
          }
        };
        this.controllers.set(OO, TO), OO.addEventListener("inputreport", TO.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(TO)
        } catch (SO) {
          console.warn(`Could not turn on motion for ${DO}`, SO), this.controllers.get(OO) === TO && (this.forget(TO), this.onControllersChanged())
        }
      }
      async enableMotion(OO) {
        let {
          device: DO,
          kind: MO
        } = OO;
        if ((0, AO.g)(MO))
          for (const TO of AO.v[MO]) await DO.receiveFeatureReport(TO).catch((OO => {
            console.debug(`Motion controller feature report ${TO} unavailable`, OO)
          }));
        else
          for (let TO = 0; TO < 2; TO++)
            for (const {
                subcommand: OO,
                args: MO
              }
              of AO.y) await DO.sendReport(AO.B, (0, AO.c)(this.switchPacketCounter++, OO, MO)), await new Promise((OO => {
              setTimeout(OO, 60)
            }))
      }
      onReport(OO, DO) {
        const MO = (0, AO.q)(OO.kind, DO.reportId, DO.data, OO.device.productId);
        if (!MO) return;
        const TO = null === OO.lastEventMs ? 0 : (DO.timeStamp - OO.lastEventMs) / 1e3;
        OO.lastEventMs = DO.timeStamp;
        let SO = MO.dtSec;
        if (null !== SO && TO > 0 && (SO = Math.max(.001, Math.min(.017, TO / MO.readings.length))), null === SO && null !== MO.sensorClock && (0, AO.g)(OO.kind)) {
          const DO = (0, AO.s)(OO.kind, OO.lastClock, MO.sensorClock);
          OO.lastClock = MO.sensorClock, SO = 0 === DO ? null : DO
        }
        if (OO.lastReadingMs = DO.timeStamp, this.isPreferred(OO, DO.timeStamp))
          for (const IO of MO.readings) {
            var HO;
            this.sink(IO, null !== (HO = SO) && void 0 !== HO ? HO : TO, `hid${OO.openedOrder}`)
          }
      }
      isPreferred(OO, DO) {
        const MO = OO => 1e6 * AO.o[OO.kind] + OO.openedOrder;
        for (const TO of this.controllers.values())
          if (TO !== OO && DO - TO.lastReadingMs < 500 && MO(TO) < MO(OO)) return !1;
        return !0
      }
    }
    var jO = MO(96);
    const eO = () => DeviceMotionEvent,
      yO = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, jO.isMobile)(),
      iO = () => {
        var OO;
        const DO = null === (OO = window.screen.orientation) || void 0 === OO ? void 0 : OO.angle;
        return "number" === typeof DO ? DO : "number" === typeof window.orientation ? window.orientation : 0
      };
    class YO {
      constructor(OO, DO) {
        this.sink = OO, this.onStateChanged = DO, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((OO => {
            console.warn("Could not enable the motion sensor", OO)
          }))
        }, this.onMotion = OO => {
          const DO = OO.rotationRate;
          if (!DO || null === DO.alpha && null === DO.beta && null === DO.gamma) return;
          const MO = null === this.lastEventMs ? 0 : (OO.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = OO.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: sO(DO, iO()),
            accel: null
          }, MO, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof eO().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const OO = eO().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof OO) return void this.listen();
        let DO;
        this.disarmGestureRequest();
        try {
          DO = await OO.call(DeviceMotionEvent)
        } catch (MO) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), MO
        }
        this.wanted && ("granted" === DO ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(OO) {
        this.state !== OO && (this.state = OO, this.onStateChanged())
      }
    }
    const WO = "controllerGyroStatusChanged",
      fO = {
        mY: 0,
        FY: 0
      },
      NO = OO => {
        var DO, MO;
        return "undefined" === typeof document || (null === (DO = null === (MO = document.featurePolicy) || void 0 === MO ? void 0 : MO.allowsFeature(OO)) || void 0 === DO || DO)
      };
    class lO {
      constructor() {
        this.processor = new UO, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = OO => {
          const DO = OO.gyroAiming && uO.g.hasConnectedPad();
          var MO, TO;
          DO !== this.phoneRunning && (this.phoneRunning = DO, DO ? null === (MO = this.phone) || void 0 === MO || MO.start() : null === (TO = this.phone) || void 0 === TO || TO.stop());
          if (OO.gyroAiming !== this.running) {
            var SO, HO;
            if (this.running = OO.gyroAiming, this.running) null === (SO = this.hid) || void 0 === SO || SO.start().catch((OO => {
              console.warn("Could not open motion controllers", OO)
            }));
            else null === (HO = this.hid) || void 0 === HO || HO.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          SO.k.kL(WO, this.getStatus())
        };
        const OO = (() => {
            var OO;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (OO = navigator.hid) && void 0 !== OO ? OO : null
          })(),
          DO = NO("hid");
        this.hidBlocked = null !== OO && !DO, this.hid = OO && DO ? new RO(OO, ((OO, DO, MO) => {
          this.lastHidReadingMs = performance.now(), this.feed(OO, DO, "player", MO)
        }), this.publishStatus) : null;
        const MO = NO("accelerometer") && NO("gyroscope");
        this.phoneBlocked = yO() && !MO, this.phone = yO() && MO ? new YO(((OO, DO, MO) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(OO, DO, "local", MO)
        }), this.publishStatus) : null, SO.k.subscribe(aO.g, this.syncWithSettings), uO.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, aO.i)()), this.publishStatus()
        })), this.syncWithSettings((0, aO.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var OO, DO, MO, TO;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (OO = null === (DO = this.hid) || void 0 === DO ? void 0 : DO.getConnectedKinds()) && void 0 !== OO ? OO : [],
          phoneMotion: null !== (MO = null === (TO = this.phone) || void 0 === TO ? void 0 : TO.getState()) && void 0 !== MO ? MO : "off",
          padConnected: uO.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var OO;
        await (null === (OO = this.phone) || void 0 === OO ? void 0 : OO.requestPermission())
      }
      drainLookDelta() {
        const OO = performance.now();
        OO - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = OO;
        const DO = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const MO = (0, aO.i)();
        return MO.gyroAiming && (OO => {
          let {
            activation: DO,
            isHeld: MO,
            useButton: TO,
            gyroButton: SO
          } = OO;
          return "always" === DO || MO("aiming" === DO ? TO : SO)
        })({
          activation: MO.gyroActivation,
          isHeld: OO => kO.c.isButtonHeld(OO),
          useButton: (0, IO.i)("use"),
          gyroButton: MO.gyroButton
        }) ? ((OO, DO) => ({
          mY: -OO.yawDeg * DO * LO,
          FY: -OO.pitchDeg * DO * LO
        }))(DO, MO.gyroSensitivity) : fO
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(OO, DO) {
        this.feed(OO, DO, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(OO, DO, MO, TO) {
        this.source !== TO && (this.processor.reset(), this.source = TO);
        const SO = this.processor.process(OO, DO, MO);
        this.pendingYawDeg += SO.yawDeg, this.pendingPitchDeg += SO.pitchDeg
      }
    }
    let dO = null;
    const qO = () => (dO || (dO = new lO), dO),
      hO = () => {
        const [OO, DO] = (0, TO.useState)((() => qO().getStatus()));
        return (0, HO.f)(WO, DO), (0, TO.useEffect)((() => {
          DO(qO().getStatus())
        }), []), OO
      }
  },
  12746: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => wO,
      c: () => ZO,
      f: () => kO,
      g: () => TO,
      j: () => uO,
      m: () => aO,
      o: () => QO,
      q: () => pO,
      s: () => xO,
      v: () => UO,
      y: () => KO
    });
    const TO = OO => "dualShock4" === OO || "dualSense" === OO,
      SO = 1356,
      HO = 1406,
      IO = [{
        vendorId: SO,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: SO,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: SO,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: SO,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: SO,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: HO,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: HO,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: HO,
        productId: 8199,
        kind: "joyConRight"
      }],
      uO = IO.map((OO => {
        let {
          vendorId: DO,
          productId: MO
        } = OO;
        return {
          vendorId: DO,
          productId: MO
        }
      })),
      kO = (OO, DO) => {
        var MO, TO;
        return null !== (MO = null === (TO = IO.find((MO => MO.vendorId === OO && MO.productId === DO))) || void 0 === TO ? void 0 : TO.kind) && void 0 !== MO ? MO : null
      },
      aO = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      QO = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      LO = 2e3 / 32767,
      gO = 1 / 8192,
      zO = 936 / 13371,
      EO = (OO, DO, MO) => ({
        x: OO.getInt16(DO, !0) * MO,
        y: OO.getInt16(DO + 2, !0) * MO,
        z: OO.getInt16(DO + 4, !0) * MO
      }),
      PO = OO => 0 === OO.x && 0 === OO.y && 0 === OO.z,
      xO = (OO, DO, MO) => null === DO ? null : "dualShock4" === OO ? 16 * (MO - DO & 65535) / 3 / 1e6 : (MO - DO >>> 0) / 3 / 1e6,
      XO = (OO, DO) => "joyConRight" === DO ? {
        x: OO.y,
        y: -OO.z,
        z: -OO.x
      } : {
        x: -OO.y,
        y: OO.z,
        z: -OO.x
      },
      pO = (OO, DO, MO, SO) => TO(OO) ? ((OO, DO, MO, TO) => {
        const SO = ((OO, DO, MO) => "dualShock4" === OO ? 1 === DO && MO >= 63 ? 0 : 17 === DO && MO >= 65 ? 2 : null : 1 === DO && MO >= 62 ? 0 : 49 === DO && MO >= 63 ? 1 : null)(OO, DO, MO.byteLength);
        if (null === SO) return null;
        if (2976 === TO && 1 === DO && 0 !== (4 & MO.getUint8(30))) return null;
        const HO = SO + ("dualShock4" === OO ? 12 : 15),
          IO = EO(MO, HO, LO),
          uO = EO(MO, HO + 6, gO);
        return PO(IO) && PO(uO) ? null : {
          readings: [{
            gyro: IO,
            accel: uO
          }],
          dtSec: null,
          sensorClock: "dualShock4" === OO ? MO.getUint16(SO + 9, !0) : MO.getUint32(SO + 27, !0)
        }
      })(OO, DO, MO, SO) : ((OO, DO, MO) => {
        if (48 !== DO && 49 !== DO || MO.byteLength < 48) return null;
        const TO = [];
        for (let SO = 0; SO < 3; SO++) {
          const DO = EO(MO, 12 + 12 * SO, 244e-6),
            HO = EO(MO, 18 + 12 * SO, zO);
          if (PO(HO) && PO(DO)) return null;
          TO.push({
            gyro: XO(HO, OO),
            accel: XO(DO, OO)
          })
        }
        return {
          readings: TO,
          dtSec: .005,
          sensorClock: null
        }
      })(OO, DO, MO),
      wO = 1,
      CO = [0, 1, 64, 64, 0, 1, 64, 64],
      ZO = (OO, DO, MO) => new Uint8Array([15 & OO, ...CO, DO, ...MO]),
      KO = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      UO = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12019: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => lO,
      f: () => BO,
      h: () => KO,
      j: () => zO.m,
      n: () => hO,
      r: () => qO,
      t: () => UO,
      x: () => rO,
      B: () => zO.s,
      F: () => zO.u,
      I: () => mO,
      M: () => zO.y,
      N: () => YO
    });
    var TO = MO(63),
      SO = MO(13),
      HO = MO(18),
      IO = MO(1926),
      uO = MO(1609),
      kO = MO(11992),
      aO = MO(12022),
      QO = MO(11956),
      LO = MO(11945),
      gO = MO(12029),
      zO = MO(1856),
      EO = MO(11950),
      PO = MO(12455),
      xO = MO(6811),
      XO = MO(718);
    class pO {
      constructor(OO) {
        this.deps = OO, this.pads = new Map
      }
      observe(OO, DO, MO) {
        if (!this.deps.touchOnly) return;
        const TO = this.pads.get(DO.id);
        "proven" !== TO && MO ? (this.pads.set(DO.id, "proven"), void 0 !== TO && this.deps.onReleased(DO, OO, OO.timestampMs - TO)) : void 0 === TO && (this.pads.set(DO.id, OO.timestampMs), this.deps.onHeld(DO, OO)), this.deps.setMayHide("proven" === this.pads.get(DO.id))
      }
    }
    const wO = OO => OO.values.flatMap(((OO, DO) => OO >= EO.N ? [String(DO)] : [])).join(",") || "none",
      CO = (OO, DO, TO, SO, HO) => {
        const IO = (0, zO.h)(),
          uO = document.visibilityState,
          kO = document.hasFocus(),
          aO = "held" === OO ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => MO(5791))), Promise.resolve().then((() => MO(1627))), Promise.resolve().then((() => MO(761)))]).then((MO => {
          let [{
            logControllerHudHoldToGtag: QO
          }, {
            logClientLineFromEveryPage: LO
          }, {
            siteUsed: gO
          }] = MO;
          QO(OO, DO.family, null === HO ? void 0 : Math.round(HO / 1e3)), LO(aO, ZO(DO, TO, SO, HO, IO, uO, kO, gO))
        }), (() => {}))
      },
      ZO = (OO, DO, MO, TO, SO, HO, IO, uO) => {
        var kO;
        const aO = {
          pad_id: OO.id.slice(0, 120),
          pad_family: OO.family,
          pad_mapping: null !== (kO = null === MO || void 0 === MO ? void 0 : MO.mapping) && void 0 !== kO ? kO : "unread",
          pad_axes: MO ? String(MO.axes.length) : "unread",
          pad_buttons: MO ? String(MO.buttons.length) : "unread",
          pressed: wO(DO),
          ms_since_touch: null === SO ? "none" : String(Math.round(DO.timestampMs - SO)),
          visibility: HO,
          focused: String(IO),
          site: uO
        };
        return null !== TO && (aO.held_ms = String(Math.round(TO))), aO
      };
    const KO = OO => !OO.repeat && !(0, PO.e)(OO.key),
      UO = "PadHidesCursor";
    let sO = !1;
    const AO = OO => {
        OO !== sO && (sO = OO, document.documentElement.classList.toggle(UO, OO))
      },
      RO = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(OO) {
          let DO = !1,
            MO = !1;
          OO.values.forEach(((OO, TO) => {
            const SO = OO >= (this.buttonsDown[TO] ? EO.O : EO.N);
            SO && !this.buttonsDown[TO] && (DO = !0, MO = !0), this.buttonsDown[TO] = SO
          }));
          return [OO.leftStick, OO.rightStick].forEach(((OO, TO) => {
            const SO = this.stickAnchors[TO];
            Math.hypot(OO.x, OO.y) < (SO ? EO.O : .3) ? this.stickAnchors[TO] = null : (!SO || Math.hypot(OO.x - SO.x, OO.y - SO.y) >= .3) && (this.stickAnchors[TO] = {
              x: OO.x,
              y: OO.y
            }, DO = !0, MO ||= !SO)
          })), DO && (this.lastActivityMs = OO.timestampMs), this.onlyMovedOn = DO && !MO, DO
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(OO) {
          return !(OO - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((OO => OO)) || this.stickAnchors.some((OO => null !== OO)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((OO => null !== OO))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      jO = (eO = () => LO.g.getActiveGamepad(), new pO({
        touchOnly: "touchOnly" === (0, XO.c)(),
        setMayHide: zO.t,
        onHeld: (OO, DO) => {
          CO("held", OO, DO, eO(), null)
        },
        onReleased: (OO, DO, MO) => {
          CO("released", OO, DO, eO(), MO)
        }
      }));
    var eO;
    let yO = null,
      iO = !1;
    const YO = () => iO;
    let WO = null,
      fO = !1,
      NO = null;
    const lO = () => NO;
    let dO = !1;
    const qO = (OO, DO) => {
        if (!RO.observe(OO)) return !1;
        if (jO.observe(OO, DO, RO.isStickOffRest()), dO && RO.wasOnlyMoveOn() && !(0, zO.m)()) return !1;
        dO = !1, iO = !1;
        const MO = !(0, zO.m)();
        return MO && (yO = OO, NO = !sO && fO && WO ? {
          ...WO
        } : null), fO = !1, (0, zO.s)("gamepad"), AO(!0), (0, gO.m)((0, kO.k)()), MO
      },
      hO = OO => !(0, zO.m)() || OO === yO,
      rO = () => {
        RO.reset()
      },
      cO = () => {
        const OO = SO.e.get("activeInputDevice"),
          DO = "gamepad" === OO ? LO.g.getActivePad() : null;
        return {
          device: OO,
          inGame: (0, uO.t)(),
          padMovesMouse: null !== DO && (0, QO.i)(DO.id)
        }
      },
      JO = OO => {
        document.pointerLockElement ? WO = null : (WO ??= {
          x: 0,
          y: 0
        }, WO.x = OO.clientX, WO.y = OO.clientY)
      },
      BO = () => {
        const OO = new xO.b,
          DO = DO => {
            OO.reset(), dO = !1, (0, zO.s)(DO)
          },
          MO = OO => {
            if (OO.isTrusted) {
              if (OO instanceof KeyboardEvent) {
                if ((0, zO.p)(OO), !KO(OO)) return;
                iO = !0
              }
              if (OO instanceof PointerEvent && "touch" === OO.pointerType) return WO = null, void DO("touch");
              OO instanceof PointerEvent && (JO(OO), fO = !0), ("pointerdown" !== OO.type || (OO => {
                let {
                  device: DO,
                  inGame: MO,
                  padMovesMouse: TO
                } = OO;
                return !("gamepad" === DO && TO && MO)
              })(cO())) && DO("keyboardMouse")
            }
          },
          TO = OO => {
            OO.isTrusted && (WO = null, DO("touch"))
          },
          IO = OO => {
            OO.isTrusted && "touch" !== OO.pointerType && !OO.relatedTarget && (WO = null)
          },
          uO = MO => {
            if (!MO.isTrusted || "touch" === MO.pointerType) return;
            JO(MO);
            const TO = MO.movementX || 0,
              HO = MO.movementY || 0;
            if (0 === TO && 0 === HO) return;
            if (fO = !0, AO(!1), "keyboardMouse" === SO.e.get("activeInputDevice")) return;
            const IO = RO.isHolding(MO.timeStamp),
              uO = cO(),
              kO = (OO => {
                let {
                  device: DO,
                  inGame: MO,
                  padMovesMouse: TO,
                  padHolding: SO
                } = OO;
                return ("gamepad" !== DO || !TO) && "keyboardMouse" !== DO && (MO || !SO)
              })({
                ...uO,
                inGame: uO.inGame && (0, aO.f)(),
                padHolding: IO
              });
            kO && OO.add(TO, HO, MO.timeStamp) && (DO("keyboardMouse"), dO = RO.isStickOffRest())
          },
          kO = OO => {
            AO("gamepad" === OO)
          },
          QO = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", MO, QO), window.addEventListener("pointerdown", MO, QO), window.addEventListener("wheel", MO, QO), window.addEventListener("touchstart", TO, QO), window.addEventListener("pointermove", uO, QO), window.addEventListener("pointerout", IO, QO);
        const LO = HO.k.subscribe("appManagerUpdated|activeInputDevice", kO);
        return kO(SO.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", MO, QO), window.removeEventListener("pointerdown", MO, QO), window.removeEventListener("wheel", MO, QO), window.removeEventListener("touchstart", TO, QO), window.removeEventListener("pointermove", uO, QO), window.removeEventListener("pointerout", IO, QO), WO = null, HO.k.unsubscribe(LO), AO(!1)
        }
      },
      mO = () => {
        const [OO, DO] = (0, TO.useState)(kO.k);
        return (0, IO.f)(kO.c, (() => {
          DO((0, kO.k)())
        })), (0, IO.f)(LO.c, (() => {
          DO((0, kO.k)())
        })), OO
      }
  },
  11996: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      f: () => SO
    });
    const TO = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      SO = OO => TO.includes(OO)
  },
  12022: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      f: () => QO,
      j: () => kO,
      m: () => uO
    });
    var TO = MO(13),
      SO = MO(2146),
      HO = MO(2345);
    const IO = new Map,
      uO = (OO, DO) => (IO.has(OO) && console.warn(`Gameplay blocker "${OO}" registered twice; the newer one replaces it.`), IO.set(OO, DO), () => {
        IO.get(OO) === DO && IO.delete(OO)
      }),
      kO = () => (0, HO.d)(document.activeElement),
      aO = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [DO, MO] of IO)
          if (!OO.includes(DO) && MO()) return DO;
        return null
      },
      QO = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === TO.e.get("gameState") && (!(0, SO.v)() && (!kO() && null === aO(OO)))
      }
  },
  12731: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO
    });
    var TO = MO(13),
      SO = MO(2969),
      HO = MO(1804),
      IO = MO(1856),
      uO = MO(6666);
    const kO = async () => {
      if ((0, IO.m)()) {
        if (!0 !== await HO.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== TO.e.get("gameState")) return
      }
      const OO = await (0, uO.c)();
      "stay" !== OO && "inGame" === TO.e.get("gameState") && ("save" === OO && (0, uO.j)(), (0, SO.f)())
    }
  },
  11950: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => yO,
      D: () => CO,
      F: () => XO,
      J: () => xO,
      M: () => aO,
      N: () => gO,
      O: () => zO,
      Q: () => SO,
      R: () => TO,
      S: () => KO,
      W: () => jO,
      Z: () => iO,
      b: () => YO,
      bb: () => ZO,
      d: () => eO,
      g: () => QO,
      k: () => kO,
      o: () => uO,
      p: () => sO,
      r: () => pO,
      s: () => UO,
      v: () => HO,
      x: () => LO,
      y: () => wO
    });
    const TO = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      SO = TO.length,
      HO = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(SO).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: OO
        }
      },
      IO = Object.fromEntries(TO.map(((OO, DO) => [OO, DO]))),
      uO = OO => IO[OO],
      kO = function(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const TO = Math.hypot(OO.x, OO.y);
        if (TO <= DO) return {
          x: 0,
          y: 0
        };
        const SO = Math.min(1, (TO - DO) / Math.max(1e-4, MO - DO));
        return {
          x: OO.x / TO * SO,
          y: OO.y / TO * SO
        }
      },
      aO = ["exponential", "linear", "boost"],
      QO = (OO, DO) => {
        const MO = Math.hypot(OO.x, OO.y);
        if (0 === MO) return {
          x: 0,
          y: 0
        };
        const TO = ((OO, DO) => {
          const MO = Math.max(0, Math.min(1, OO));
          return "linear" === DO ? MO : MO * MO
        })(MO, DO);
        return {
          x: OO.x / MO * TO,
          y: OO.y / MO * TO
        }
      },
      LO = .5,
      gO = .3,
      zO = .2,
      EO = uO("LT"),
      PO = uO("RT"),
      xO = OO => OO === EO || OO === PO,
      XO = (OO, DO) => {
        const MO = uO(DO);
        return xO(MO) ? OO[MO] > .35 : OO[MO] >= LO
      },
      pO = (OO, DO) => OO.map(((OO, MO) => xO(MO) ? DO[MO] ? OO > .35 : OO >= .55 : OO >= LO)),
      wO = ["Up", "Down", "Left", "Right"],
      CO = OO => wO.includes(OO),
      ZO = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(OO.x, OO.y) < DO ? null : Math.abs(OO.x) > Math.abs(OO.y) ? OO.x > 0 ? "Right" : "Left" : OO.y > 0 ? "Down" : "Up"
      },
      KO = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      UO = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      sO = ["default", "slow", "off"],
      AO = 800,
      RO = 250,
      jO = (OO, DO) => "off" === DO ? null : "slow" === DO ? {
        initialDelayMs: Math.max(OO.initialDelayMs, AO),
        intervalMs: Math.max(OO.intervalMs, RO)
      } : OO;
    class eO {
      constructor(OO) {
        this.readTiming = OO, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(OO, DO) {
        return OO ? this.held ? !!(this.timing && DO >= this.nextFireMs) && (this.nextFireMs = DO + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = DO + (null !== (MO = null === (TO = this.timing) || void 0 === TO ? void 0 : TO.initialDelayMs) && void 0 !== MO ? MO : 0), !0) : (this.held = !1, !1);
        var MO, TO
      }
      reset() {
        this.held = !1
      }
    }
    const yO = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      iO = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class YO {
      constructor(OO) {
        this.timer = OO, this.direction = null
      }
      update(OO, DO) {
        return OO !== this.direction && (this.timer.reset(), this.direction = OO), this.timer.update(null !== OO, DO) ? OO : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12514: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => HO
    });
    let TO = -1 / 0;
    const SO = () => {
        TO = performance.now()
      },
      HO = OO => performance.now() - TO < OO
  },
  12461: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      d: () => HO
    });
    var TO = MO(11992),
      SO = MO(11950);
    const HO = OO => (0, SO.W)(OO, (0, TO.i)().buttonRepeat),
      IO = OO => new SO.d((() => HO(OO)))
  },
  12005: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      g: () => HO,
      h: () => uO
    });
    var TO = MO(18),
      SO = MO(11992);
    const HO = (OO, DO) => "OpenShop" === OO ? "shop" === DO : "OpenLobbyLeaderboard" !== OO || "leaderboard" === DO;
    let IO = !1;
    const uO = OO => {
        OO !== IO && (IO = OO, TO.k.kL(SO.c, (0, SO.i)()))
      },
      kO = () => ((OO, DO) => "shop" === OO && DO ? "shop" : "leaderboard")((0, SO.i)().leaderboardButton, IO)
  },
  12002: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => kO,
      C: () => uO,
      F: () => ZO,
      G: () => gO,
      I: () => zO,
      K: () => LO,
      M: () => CO,
      P: () => aO,
      R: () => XO,
      S: () => RO,
      T: () => wO,
      X: () => PO,
      _: () => xO,
      ab: () => EO,
      bb: () => pO,
      c: () => fO,
      e: () => lO,
      eb: () => iO,
      f: () => jO,
      hb: () => HO,
      j: () => IO,
      jb: () => KO,
      n: () => AO,
      nb: () => NO,
      r: () => UO,
      rb: () => sO,
      s: () => YO,
      u: () => WO,
      y: () => QO
    });
    var TO = MO(11986),
      SO = MO(11950);
    const HO = {
        min: 25,
        max: 500,
        step: 5
      },
      IO = {
        min: 25,
        max: 100,
        step: 5
      },
      uO = {
        min: 0,
        max: .4,
        step: .01
      },
      kO = {
        min: 25,
        max: 300,
        step: 5
      },
      aO = {
        min: .5,
        max: 6,
        step: .1
      },
      QO = (OO, DO) => {
        if (!Number.isFinite(OO)) return DO.min;
        const MO = DO.min + Math.round((OO - DO.min) / DO.step) * DO.step,
          TO = Math.min(DO.max, Math.max(DO.min, MO));
        return Math.round(1e3 * TO) / 1e3
      },
      LO = OO => `${Math.round(OO)}%`,
      gO = OO => LO(100 * OO),
      zO = OO => `${OO.toFixed(1)}\xd7`,
      EO = [{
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
      PO = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      xO = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      XO = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      pO = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      wO = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      CO = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      ZO = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      KO = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      UO = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      sO = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      AO = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      RO = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      jO = {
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
      eO = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      yO = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      iO = TO.f.map((OO => {
        let {
          group: DO,
          actions: MO
        } = OO;
        const TO = MO.map((OO => ({
          kind: "action",
          action: OO
        })));
        return {
          titleKey: eO[DO],
          rows: "gameplay" === DO ? [...yO, ...TO] : TO
        }
      })),
      YO = SO.R.filter((OO => "Home" !== OO)),
      WO = 1e4;
    class fO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = OO, this.openButton = DO, this.accepts = MO, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(OO, DO) {
        var MO;
        this.updateIgnored(OO, DO);
        const TO = DO - (null !== (MO = this.startMs) && void 0 !== MO ? MO : DO) >= 250;
        for (const SO of YO)
          if (SO !== this.cancelButton && TO && !this.ignoredUntilMs.has(SO) && OO.wasPressed(SO) && this.accepts(SO)) return {
            kind: "bind",
            button: SO
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (OO.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = DO
        }
        return null === this.cancelDownAtMs ? null : OO.isHeld(this.cancelButton) && DO - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : OO.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(OO) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (OO - this.cancelDownAtMs) / 700)
      }
      updateIgnored(OO, DO) {
        if (null === this.startMs) {
          this.startMs = DO;
          for (const DO of YO) OO.isDown(DO) && this.ignoredUntilMs.set(DO, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, DO + 250)
        }
        for (const [MO, TO] of this.ignoredUntilMs) {
          const SO = OO.isDown(MO);
          TO === 1 / 0 ? SO || MO !== this.openButton ? SO || this.ignoredUntilMs.delete(MO) : this.ignoredUntilMs.set(MO, DO + 250) : DO >= TO ? this.ignoredUntilMs.delete(MO) : SO && this.ignoredUntilMs.set(MO, 1 / 0)
        }
      }
    }
    const NO = 6e3;
    class lO {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(OO, DO) {
        let {
          pressed: MO,
          held: TO
        } = OO;
        if (MO) {
          const OO = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== OO && DO - OO < 1500 ? [...this.pressesAtMs, DO] : [DO], this.pressesAtMs.length >= 3) return 1
        }
        return TO ? (this.downAtMs ??= DO, Math.min(1, (DO - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12551: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => zO,
      g: () => gO,
      h: () => SO.k,
      k: () => SO.n,
      o: () => SO.q,
      r: () => SO.r
    });
    var TO = MO(3137),
      SO = MO(1579);
    const HO = OO => {
        const DO = [];
        let MO = OO;
        for (; MO && MO !== document.body;) {
          const OO = getComputedStyle(MO).zIndex;
          "auto" !== OO && DO.push(Number(OO) || 0), MO = MO.parentElement
        }
        return DO.reverse()
      },
      IO = (OO, DO) => {
        const MO = ((OO, DO) => {
          const MO = Math.max(OO.length, DO.length);
          for (let HO = 0; HO < MO; HO++) {
            var TO, SO;
            const MO = (null !== (TO = OO[HO]) && void 0 !== TO ? TO : 0) - (null !== (SO = DO[HO]) && void 0 !== SO ? SO : 0);
            if (0 !== MO) return MO
          }
          return 0
        })(HO(OO), HO(DO));
        if (0 !== MO) return MO > 0;
        if (OO.contains(DO)) return !1;
        if (DO.contains(OO)) return !0;
        const TO = OO.compareDocumentPosition(DO);
        return !!(TO & Node.DOCUMENT_POSITION_PRECEDING) || !(TO & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      uO = (OO, DO) => {
        var MO;
        return null !== (MO = IO(OO.root, DO.root)) && void 0 !== MO ? MO : OO.order > DO.order
      },
      kO = (OO, DO) => DO.some((DO => !DO.contains(OO) && !OO.contains(DO) && !0 === IO(DO, OO)));
    let aO = null,
      QO = null,
      LO = -1;
    const gO = () => {
        var OO;
        const DO = null === (OO = document.timeline) || void 0 === OO ? void 0 : OO.currentTime,
          MO = "number" === typeof DO ? DO : null;
        if (null !== MO && MO === QO && LO === (0, SO.d)()) return aO;
        let HO = null;
        const IO = [],
          gO = [...document.querySelectorAll("[data-pad-covers]")].filter(TO.r);
        for (const aO of (0, SO.h)()) {
          const OO = aO.getRoot(),
            DO = !!OO && (0, TO.r)(OO) && !kO(OO, gO);
          if (aO.shown && !DO && IO.push(aO), aO.shown = DO, !OO || !DO) continue;
          const MO = {
            layer: aO,
            root: OO,
            order: aO.order
          };
          HO && !uO(MO, HO) || (HO = MO)
        }
        aO = HO, QO = MO, LO = (0, SO.d)();
        for (const TO of IO)(0, SO.j)(TO);
        return aO
      },
      zO = () => {
        const OO = gO();
        return !(null === OO || void 0 === OO || !OO.layer.close) && (OO.layer.close(), QO = null, !0)
      }
  },
  12702: (OO, DO, MO) => {
    function TO(OO, DO) {
      return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(DO * OO.length))]
    }

    function SO(OO) {
      return OO.toFixed(1)
    }
    MO.d(DO, {
      d: () => SO,
      f: () => TO
    })
  },
  12565: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      g: () => SO
    });
    var TO = MO(18);
    const SO = "localBlockBroken";

    function HO() {
      return {
        onPlayerChangeBlock(OO, DO, MO, HO, IO, uO) {
          "Air" === uO && TO.k.kL(SO)
        }
      }
    }
  },
  12542: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    var TO = MO(1546);

    function SO(OO, DO) {
      var MO, SO;
      try {
        const MO = (0, TO.b)();
        if ("function" === typeof MO) {
          const TO = new MO(OO, DO);
          if (TO.type === OO) return TO
        }
      } catch {}
      const HO = document.createEvent("Event");
      return HO.initEvent(OO, null !== (MO = null === DO || void 0 === DO ? void 0 : DO.bubbles) && void 0 !== MO && MO, null !== (SO = null === DO || void 0 === DO ? void 0 : DO.cancelable) && void 0 !== SO && SO), HO
    }
  },
  12768: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      d: () => IO,
      e: () => uO,
      g: () => kO
    });
    var TO = MO(18);
    const SO = "touchSprintChanged";
    let HO = !0;

    function IO() {
      return HO
    }

    function uO(OO) {
      OO !== HO && (HO = OO, TO.k.kL(SO, OO))
    }

    function kO(OO, DO) {
      return null !== OO && null !== DO && OO > DO
    }
  },
  12037: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12040: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12045: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12054: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12060: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12063: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12065: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12071: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12077: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12086: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12091: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12094: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12100: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12102: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12110: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12119: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12123: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12130: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12135: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12140: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12146: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12154: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12156: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12164: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12172: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12178: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12183: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12185: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12188: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12195: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12201: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12207: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12212: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12221: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12226: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12234: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12237: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12245: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12250: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12252: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12260: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12262: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12268: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12277: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12280: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12289: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12296: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12302: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12310: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12312: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12321: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12329: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12336: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12341: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12345: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12352: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12358: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12367: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12370: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12373: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12381: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12389: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12391: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12396: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12402: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12407: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12415: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12418: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12422: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12427: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12435: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12441: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12443: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12446: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12450: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12453: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);