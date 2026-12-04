export const id = 333;
export const ids = [333];
export const modules = {
  44027: (FF, cF, IF) => {
    IF.d(cF, {
      $: () => QF,
      $b: () => FI,
      $c: () => eF,
      $e: () => HI,
      Ad: () => PF,
      Ae: () => JI,
      Af: () => AK,
      Bc: () => oF,
      Bd: () => XF,
      Bf: () => FK,
      C: () => Uc,
      Cb: () => HF,
      Cd: () => dF,
      Ce: () => RI,
      Db: () => II,
      Dc: () => nc,
      Eb: () => cI,
      Ee: () => mI,
      Ef: () => IK,
      F: () => mc,
      Gc: () => UF,
      Gd: () => Yc,
      Ge: () => QI,
      Gf: () => vI,
      Hb: () => Qc,
      I: () => nF,
      Jd: () => bF,
      Jf: () => cK,
      K: () => jc,
      Kc: () => ZF,
      Ke: () => NI,
      Lb: () => ic,
      Lf: () => KK,
      Md: () => rF,
      Me: () => ZI,
      Mf: () => wI,
      N: () => kF,
      Nd: () => Bc,
      O: () => sc,
      Oc: () => Nc,
      Oe: () => PI,
      Pb: () => sF,
      Pf: () => pI,
      Q: () => LF,
      Qd: () => Zc,
      Qf: () => BI,
      Rb: () => JF,
      Rc: () => Kc,
      Re: () => dI,
      Sc: () => Gc,
      Tb: () => Sc,
      Tc: () => DF,
      Td: () => OF,
      Te: () => TI,
      U: () => xF,
      Ue: () => gI,
      Uf: () => EI,
      Vc: () => oc,
      Vd: () => kc,
      Vf: () => yI,
      Wd: () => wc,
      Wf: () => lI,
      Xb: () => EF,
      Xc: () => bc,
      Y: () => CF,
      Ye: () => qI,
      Zc: () => Ic,
      Zd: () => Oc,
      Zf: () => VI,
      _: () => hc,
      af: () => aI,
      ag: () => zI,
      bb: () => mF,
      bc: () => aF,
      bd: () => tF,
      be: () => Fc,
      cf: () => hI,
      db: () => iK,
      df: () => UI,
      dg: () => XI,
      e: () => AF,
      ec: () => WF,
      eg: () => fI,
      fb: () => vc,
      fd: () => KF,
      fe: () => vF,
      ff: () => OI,
      gb: () => wF,
      gd: () => MF,
      gf: () => uK,
      h: () => uF,
      ic: () => gF,
      ie: () => hF,
      if: () => MI,
      ig: () => tI,
      jb: () => gc,
      jd: () => uc,
      kb: () => Wc,
      kc: () => cc,
      ke: () => RF,
      kg: () => jI,
      l: () => fF,
      lc: () => zc,
      ld: () => BF,
      m: () => yF,
      mf: () => CI,
      nc: () => jF,
      ne: () => GF,
      ob: () => NF,
      oe: () => bI,
      og: () => SI,
      pc: () => qF,
      pd: () => zF,
      pf: () => eI,
      q: () => oI,
      qb: () => Ec,
      qg: () => nI,
      rc: () => Ac,
      rf: () => xI,
      rg: () => kI,
      sd: () => YF,
      se: () => sK,
      tb: () => lF,
      tg: () => YI,
      u: () => iI,
      uc: () => SF,
      ud: () => AI,
      uf: () => LI,
      vc: () => VF,
      vd: () => uI,
      we: () => WI,
      xb: () => KI,
      xd: () => pF,
      y: () => iF,
      yd: () => TF,
      yf: () => DI,
      zb: () => sI,
      zc: () => rc
    });
    const KF = -2147483648,
      sF = 12,
      AF = 12,
      uF = 4095,
      iF = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      bF = {
        Alive: 1,
        Crouching: 2,
        OnGround: 4,
        InFluid: 8,
        Spectating: 16,
        AttemptingBreak: 32,
        Aiming: 64,
        FirstPerson: 128,
        Replay: 256,
        Breaking: 512,
        CursorAim: 1024,
        FreeCam: 2048,
        ZoomFirstPerson: 4096,
        JumpHeld: 8192,
        Flying: 16384,
        CanFly: 32768,
        PadSneakToggled: 65536,
        DropAhead: 131072,
        FreeCamMoves: 262144
      },
      oF = {
        None: 0,
        Entity: 1,
        Open: 2,
        Close: 3,
        Milk: 4,
        Shear: 5,
        Tame: 6,
        TameWith: 7,
        Feed: 8,
        Ride: 9
      },
      rF = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      GF = {
        Alive: 16
      },
      kF = 32,
      QF = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      YF = {
        opacity: 0,
        zIndex: 1,
        overlayColour: 2,
        canAttack: 3,
        canSee: 4,
        interactable: 5,
        interactionPrompt: 6,
        showDamageAmounts: 7,
        lockHeadToBody: 8,
        killfeedColour: 9,
        meshScaling: 10,
        colorInLobbyLeaderboard: 11,
        lobbyLeaderboardValues: 12,
        lobbyLeaderboardTags: 13,
        nameTagInfo: 14,
        hasPriorityNametag: 15,
        alwaysInInterest: 16,
        multilineTextBox: 17,
        ranks: 18,
        nameColour: 19,
        hideNameSeed: 20,
        _leaderboardAround: 21,
        _invincible: 22,
        _isAlive: 23,
        _invisibleEffect: 24,
        _glowingEffect: 25,
        _armourReductionSum: 26,
        _protectionEnchantSum: 27,
        _receivingDamageMultiplier: 28
      },
      zF = 4294967295,
      BF = 0,
      JF = 4294967295,
      SF = 4,
      VF = 123,
      tF = -2147483648,
      RF = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      pF = 51,
      fF = 5,
      MF = 4294967295,
      eF = 4294967295,
      DF = 128,
      LF = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      CF = 16,
      xF = 255,
      aF = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      qF = {
        AltVeto: 1,
        AltAction: 2,
        Click: 3,
        ChangeBlock: 4,
        DropItem: 5,
        Tick: 6,
        Message: 7,
        Create: 8,
        Director: 11
      },
      PF = {
        Hotbar: 256,
        Drop: 257
      },
      TF = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      dF = {
        Rate: 0,
        Gyro: 1
      },
      XF = {
        Active: 1,
        JumpHeld: 2,
        JumpPressed: 4,
        Running: 8,
        SprintHeld: 16,
        SneakHeld: 32,
        SneakHoldMode: 64,
        Peek: 128,
        EndToggle: 256
      },
      yF = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      lF = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      HF = {
        LookPointed: 1,
        Held: 2
      },
      OF = 3,
      UF = {
        Synced: 0,
        ChestOpened: 1,
        ChestClosed: 2,
        ChestRefreshed: 3,
        EnchantingTable: 4,
        HotbarRequest: 5,
        Scrolled: 6,
        NumberKey: 7,
        DropRequested: 8
      },
      hF = {
        ToggleMenu: 0,
        EditBoard: 1,
        EditCodeBlock: 2,
        ViewCodeBlock: 3,
        EditCustomLobbyBlock: 4,
        OpenIronChest: 5,
        EditNameTag: 6,
        EditBook: 7,
        CantChangeBlock: 8,
        MiddleBarStart: 9,
        MiddleBarStop: 10,
        AimingOverlay: 11,
        BottomMessage: 12,
        Hitmarker: 13,
        ShotsLeft: 14,
        Crosshair: 15,
        ChargeStage: 16,
        EmoteWheelClose: 17,
        BlockMined: 18
      },
      mF = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      nF = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      ZF = {
        Stackable: 1
      },
      jF = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      NF = {
        Detail: 1,
        RoomForOne: 2
      },
      wF = {
        HaveIngredients: 1,
        Listed: 2
      },
      EF = {
        HasOpts: 1
      },
      gF = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      WF = {
        Up: 1,
        Down: 2
      },
      vF = {
        TwoD: 1,
        Loop: 2
      },
      Fc = {
        StopAfter: 1
      },
      cc = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      Ic = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      Kc = 255,
      sc = 65535,
      Ac = 255,
      uc = 65535,
      ic = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      bc = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      oc = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      rc = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      Gc = 4294967295,
      kc = 4294967295,
      Qc = 255,
      Yc = {
        PresetNone: 65535,
        HasBox: 1,
        Anchored: 1,
        MaxOpts: 4096,
        MaxBurst: 2e3,
        MaxPoints: 512,
        PointBytes: 16,
        MaxKey: 1073741823,
        MaxLiveKeys: 256
      },
      zc = {
        critical: 123
      },
      Bc = 4294967295,
      Jc = {
        BYTES: 4,
        mG: (FF, cF) => FF.getUint32(cF + 0, !0)
      },
      Sc = {
        BYTES: 12,
        serverId: (FF, cF) => FF.getInt32(cF + 0, !0),
        index: (FF, cF) => FF.getUint32(cF + 4, !0),
        kind: (FF, cF) => FF.getUint16(cF + 8, !0)
      },
      Vc = {
        BYTES: 20,
        pos: (FF, cF, IF) => FF.getInt32(cF + 0 + 4 * IF, !0),
        actual: (FF, cF) => FF.getUint32(cF + 12, !0),
        dataLen: (FF, cF) => FF.getUint32(cF + 16, !0)
      },
      tc = {
        BYTES: 20,
        what: (FF, cF) => FF.getUint8(cF + 0),
        value: (FF, cF) => FF.getInt16(cF + 2, !0),
        pos: (FF, cF, IF) => FF.getInt32(cF + 4 + 4 * IF, !0),
        block: (FF, cF) => FF.getUint32(cF + 16, !0)
      },
      Rc = {
        BYTES: 4,
        item: (FF, cF) => FF.getUint16(cF + 0, !0),
        slot: (FF, cF) => FF.getUint8(cF + 2)
      },
      pc = {
        BYTES: 16,
        target: (FF, cF) => FF.getInt32(cF + 0, !0),
        damage: (FF, cF) => FF.getFloat32(cF + 4, !0),
        distance: (FF, cF) => FF.getFloat32(cF + 8, !0),
        crit: (FF, cF) => FF.getUint8(cF + 12)
      },
      fc = {
        BYTES: 4,
        slot: (FF, cF) => FF.getUint16(cF + 0, !0)
      },
      Mc = {
        BYTES: 20,
        what: (FF, cF) => FF.getUint8(cF + 0),
        value: (FF, cF) => FF.getInt16(cF + 2, !0),
        pos: (FF, cF, IF) => FF.getInt32(cF + 4 + 4 * IF, !0),
        block: (FF, cF) => FF.getUint32(cF + 16, !0)
      },
      ec = {
        BYTES: 12,
        serverId: (FF, cF) => FF.getInt32(cF + 0, !0),
        index: (FF, cF) => FF.getUint32(cF + 4, !0),
        what: (FF, cF) => FF.getUint16(cF + 8, !0)
      },
      Dc = {
        BYTES: 24,
        cx: (FF, cF) => FF.getInt32(cF + 0, !0),
        cy: (FF, cF) => FF.getInt32(cF + 4, !0),
        cz: (FF, cF) => FF.getInt32(cF + 8, !0),
        slot: (FF, cF) => FF.getUint32(cF + 12, !0),
        generation: (FF, cF) => FF.getUint32(cF + 16, !0),
        flags: (FF, cF) => FF.getUint32(cF + 20, !0)
      },
      Lc = {
        BYTES: 44,
        pos: (FF, cF, IF) => FF.getFloat64(cF + 0 + 8 * IF, !0),
        sound: (FF, cF) => FF.getUint16(cF + 24, !0),
        flags: (FF, cF) => FF.getUint16(cF + 26, !0),
        handle: (FF, cF) => FF.getUint32(cF + 28, !0),
        volume: (FF, cF) => FF.getFloat32(cF + 32, !0),
        rate: (FF, cF) => FF.getFloat32(cF + 36, !0),
        refDist: (FF, cF) => FF.getFloat32(cF + 40, !0)
      },
      Cc = {
        BYTES: 28,
        pos: (FF, cF, IF) => FF.getFloat64(cF + 0 + 8 * IF, !0),
        handle: (FF, cF) => FF.getUint32(cF + 24, !0)
      },
      xc = {
        BYTES: 16,
        handle: (FF, cF) => FF.getUint32(cF + 0, !0),
        volume: (FF, cF) => FF.getFloat32(cF + 4, !0),
        rate: (FF, cF) => FF.getFloat32(cF + 8, !0),
        refDist: (FF, cF) => FF.getFloat32(cF + 12, !0)
      },
      ac = {
        BYTES: 12,
        handle: (FF, cF) => FF.getUint32(cF + 0, !0),
        to: (FF, cF) => FF.getFloat32(cF + 4, !0),
        ms: (FF, cF) => FF.getUint16(cF + 8, !0),
        flags: (FF, cF) => FF.getUint16(cF + 10, !0)
      },
      qc = {
        BYTES: 4,
        handle: (FF, cF) => FF.getUint32(cF + 0, !0)
      },
      Pc = {
        BYTES: 8,
        reason: (FF, cF) => FF.getUint8(cF + 0),
        code: (FF, cF) => FF.getUint8(cF + 1),
        version: (FF, cF) => FF.getUint32(cF + 4, !0)
      },
      Tc = {
        BYTES: 4,
        key: (FF, cF) => FF.getUint8(cF + 0),
        tag: (FF, cF) => FF.getUint8(cF + 1)
      },
      dc = {
        BYTES: 16,
        save: (FF, cF) => FF.getUint32(cF + 0, !0),
        index: (FF, cF) => FF.getUint32(cF + 4, !0),
        ptr: (FF, cF) => FF.getUint32(cF + 8, !0),
        len: (FF, cF) => FF.getUint32(cF + 12, !0)
      },
      Xc = {
        BYTES: 16,
        save: (FF, cF) => FF.getUint32(cF + 0, !0),
        kind: (FF, cF) => FF.getUint8(cF + 4),
        parts: (FF, cF) => FF.getUint32(cF + 8, !0),
        bytes: (FF, cF) => FF.getUint32(cF + 12, !0)
      },
      yc = {
        BYTES: 4,
        totalTicks: (FF, cF) => FF.getUint32(cF + 0, !0)
      },
      lc = {
        BYTES: 24,
        what: (FF, cF) => FF.getUint8(cF + 0),
        int: (FF, cF) => FF.getInt32(cF + 4, !0),
        x: (FF, cF) => FF.getFloat64(cF + 8, !0),
        y: (FF, cF) => FF.getFloat64(cF + 16, !0)
      },
      Hc = {
        BYTES: 8,
        what: (FF, cF) => FF.getUint8(cF + 0),
        kind: (FF, cF) => FF.getUint8(cF + 1),
        save: (FF, cF) => FF.getUint32(cF + 4, !0)
      },
      Oc = {
        BYTES: 4,
        FG: (FF, cF) => FF.getUint16(cF + 0, !0)
      },
      Uc = {
        BYTES: 360,
        eye: (FF, cF, IF) => FF.getFloat64(cF + 0 + 8 * IF, !0),
        localPos: (FF, cF, IF) => FF.getFloat64(cF + 24 + 8 * IF, !0),
        OKF: (FF, cF, IF) => FF.getFloat64(cF + 48 + 8 * IF, !0),
        viewProj: (FF, cF, IF) => FF.getFloat32(cF + 72 + 4 * IF, !0),
        origin: (FF, cF, IF) => FF.getInt32(cF + 136 + 4 * IF, !0),
        heading: (FF, cF) => FF.getFloat32(cF + 148, !0),
        pitch: (FF, cF) => FF.getFloat32(cF + 152, !0),
        tanHalfFovX: (FF, cF) => FF.getFloat32(cF + 156, !0),
        tanHalfFovY: (FF, cF) => FF.getFloat32(cF + 160, !0),
        viewportCss: (FF, cF, IF) => FF.getFloat32(cF + 164 + 4 * IF, !0),
        localVel: (FF, cF, IF) => FF.getFloat32(cF + 172 + 4 * IF, !0),
        actionDir: (FF, cF, IF) => FF.getFloat32(cF + 184 + 4 * IF, !0),
        localId: (FF, cF) => FF.getInt32(cF + 196, !0),
        playerFlags: (FF, cF) => FF.getUint32(cF + 200, !0),
        targetBlock: (FF, cF, IF) => FF.getInt32(cF + 204 + 4 * IF, !0),
        targetAdjacent: (FF, cF, IF) => FF.getInt32(cF + 216 + 4 * IF, !0),
        targetBlockId: (FF, cF) => FF.getUint32(cF + 228, !0),
        targetNormal: (FF, cF, IF) => FF.getInt8(cF + 232 + 1 * IF),
        targetFlags: (FF, cF) => FF.getUint8(cF + 235),
        pickedEntity: (FF, cF) => FF.getInt32(cF + 236, !0),
        breakingPos: (FF, cF, IF) => FF.getInt32(cF + 240 + 4 * IF, !0),
        breakingProgress: (FF, cF) => FF.getFloat32(cF + 252, !0),
        pD: (FF, cF) => FF.getUint16(cF + 256, !0),
        selectedSlot: (FF, cF) => FF.getUint8(cF + 258),
        heldFlags: (FF, cF) => FF.getUint8(cF + 259),
        heldAttrVersion: (FF, cF) => FF.getUint32(cF + 260, !0),
        inventoryVersion: (FF, cF) => FF.getUint32(cF + 264, !0),
        effectsVersion: (FF, cF) => FF.getUint32(cF + 268, !0),
        entitiesVersion: (FF, cF) => FF.getUint32(cF + 272, !0),
        entRenderPtr: (FF, cF) => FF.getUint32(cF + 276, !0),
        entCapacity: (FF, cF) => FF.getUint32(cF + 280, !0),
        frameMs: (FF, cF) => FF.getFloat32(cF + 284, !0),
        fps: (FF, cF) => FF.getFloat32(cF + 288, !0),
        entVisPtr: (FF, cF) => FF.getUint32(cF + 292, !0),
        momentumFrac: (FF, cF) => FF.getFloat32(cF + 296, !0),
        chunkSlotsPtr: (FF, cF) => FF.getUint32(cF + 300, !0),
        chunkSlotsLen: (FF, cF) => FF.getUint32(cF + 304, !0),
        walkThroughPtr: (FF, cF) => FF.getUint32(cF + 308, !0),
        walkThroughLen: (FF, cF) => FF.getUint32(cF + 312, !0),
        audioViewPtr: (FF, cF) => FF.getUint32(cF + 316, !0),
        inventoryViewPtr: (FF, cF) => FF.getUint32(cF + 320, !0),
        eventOverflowGen: (FF, cF) => FF.getUint32(cF + 324, !0),
        eventOverflowMask: (FF, cF) => FF.getUint32(cF + 328, !0),
        promptEntity: (FF, cF) => FF.getInt32(cF + 332, !0),
        replayViewPtr: (FF, cF) => FF.getUint32(cF + 336, !0),
        slotIcon: (FF, cF) => FF.getUint32(cF + 340, !0),
        localDeaths: (FF, cF) => FF.getUint32(cF + 344, !0),
        cameraFar: (FF, cF) => FF.getFloat32(cF + 348, !0),
        gliderBoostFuel: (FF, cF) => FF.getUint32(cF + 352, !0),
        interactLabel: (FF, cF) => FF.getUint16(cF + 356, !0),
        interactIcon: (FF, cF) => FF.getUint16(cF + 358, !0)
      },
      hc = {
        BYTES: 16,
        voxelsPtr: (FF, cF) => FF.getUint32(cF + 0, !0),
        version: (FF, cF) => FF.getUint32(cF + 4, !0),
        generation: (FF, cF) => FF.getUint32(cF + 8, !0),
        nu: (FF, cF) => FF.getUint32(cF + 12, !0)
      },
      mc = {
        BYTES: 64,
        listener: (FF, cF, IF) => FF.getFloat64(cF + 0 + 8 * IF, !0),
        forward: (FF, cF, IF) => FF.getFloat32(cF + 24 + 4 * IF, !0),
        up: (FF, cF, IF) => FF.getFloat32(cF + 36 + 4 * IF, !0),
        dropped: (FF, cF) => FF.getUint32(cF + 48, !0),
        unfollowed: (FF, cF) => FF.getUint32(cF + 52, !0),
        underwater: (FF, cF) => FF.getUint32(cF + 56, !0),
        waterNear: (FF, cF) => FF.getUint32(cF + 60, !0)
      },
      nc = {
        BYTES: 8,
        item: (FF, cF) => FF.getUint16(cF + 0, !0),
        amount: (FF, cF) => FF.getUint16(cF + 2, !0),
        attrVersion: (FF, cF) => FF.getUint32(cF + 4, !0)
      },
      Zc = {
        BYTES: 76,
        version: (FF, cF) => FF.getUint32(cF + 0, !0),
        state: (FF, cF) => FF.getUint8(cF + 4),
        cameraMode: (FF, cF) => FF.getUint8(cF + 5),
        mG: (FF, cF) => FF.getUint32(cF + 8, !0),
        totalTicks: (FF, cF) => FF.getUint32(cF + 12, !0),
        speed: (FF, cF) => FF.getFloat32(cF + 16, !0),
        markIn: (FF, cF) => FF.getUint32(cF + 20, !0),
        markOut: (FF, cF) => FF.getUint32(cF + 24, !0),
        editVersion: (FF, cF) => FF.getUint32(cF + 28, !0),
        drops: (FF, cF, IF) => FF.getUint32(cF + 32 + 4 * IF, !0)
      },
      jc = {
        BYTES: 6,
        flags: (FF, cF) => FF.getUint8(cF + 0),
        harvestType: (FF, cF) => FF.getUint8(cF + 1),
        harvestLevel: (FF, cF) => FF.getUint8(cF + 2),
        attachedTop: (FF, cF) => FF.getUint16(cF + 4, !0)
      },
      Nc = {
        BYTES: 3,
        flags: (FF, cF) => FF.getUint8(cF + 0),
        harvests: (FF, cF) => FF.getUint8(cF + 1),
        level: (FF, cF) => FF.getUint8(cF + 2)
      },
      wc = {
        BYTES: 12,
        item: (FF, cF) => FF.getUint32(cF + 0, !0),
        amount: (FF, cF) => FF.getFloat64(cF + 4, !0)
      },
      Ec = {
        BYTES: 16,
        recipes: (FF, cF) => FF.getUint32(cF + 0, !0),
        ingredients: (FF, cF) => FF.getUint32(cF + 4, !0),
        craftAllTimes: (FF, cF) => FF.getUint32(cF + 8, !0),
        flags: (FF, cF) => FF.getUint32(cF + 12, !0)
      },
      gc = {
        BYTES: 10,
        item: (FF, cF) => FF.getUint16(cF + 0, !0),
        recipe: (FF, cF) => FF.getUint16(cF + 2, !0),
        produces: (FF, cF) => FF.getUint16(cF + 4, !0),
        requires: (FF, cF) => FF.getUint16(cF + 6, !0),
        flags: (FF, cF) => FF.getUint8(cF + 8)
      },
      Wc = {
        BYTES: 4,
        amount: (FF, cF) => FF.getUint16(cF + 0, !0),
        items: (FF, cF) => FF.getUint16(cF + 2, !0)
      },
      vc = {
        BYTES: 8,
        amount: (FF, cF) => FF.getUint32(cF + 0, !0),
        item: (FF, cF) => FF.getUint16(cF + 4, !0),
        from: (FF, cF) => FF.getUint16(cF + 6, !0)
      },
      FI = {
        BYTES: 16,
        serverId: (FF, cF) => FF.getInt32(cF + 0, !0),
        len: (FF, cF) => FF.getUint32(cF + 4, !0),
        kind: (FF, cF) => FF.getUint16(cF + 8, !0),
        variation: (FF, cF) => FF.getUint16(cF + 10, !0),
        pose: (FF, cF) => FF.getUint8(cF + 12),
        meta: (FF, cF) => FF.getUint8(cF + 13),
        mesh: (FF, cF) => FF.getUint8(cF + 14),
        flags: (FF, cF) => FF.getUint8(cF + 15)
      },
      cI = {
        BYTES: 104,
        terrainOpaque: (FF, cF) => FF.getUint32(cF + 0, !0),
        terrainTransparent: (FF, cF) => FF.getUint32(cF + 4, !0),
        terrainPack: (FF, cF) => FF.getUint32(cF + 8, !0),
        earthSky: (FF, cF) => FF.getUint32(cF + 12, !0),
        skyMeshes: (FF, cF) => FF.getUint32(cF + 16, !0),
        regular: (FF, cF) => FF.getUint32(cF + 20, !0),
        thin: (FF, cF) => FF.getUint32(cF + 24, !0),
        line: (FF, cF) => FF.getUint32(cF + 28, !0),
        text: (FF, cF) => FF.getUint32(cF + 32, !0),
        particles: (FF, cF) => FF.getUint32(cF + 36, !0),
        terrainParts: (FF, cF) => FF.getUint32(cF + 40, !0),
        terrainCompiling: (FF, cF) => FF.getUint32(cF + 44, !0),
        ringCopiesMax: (FF, cF) => FF.getUint32(cF + 48, !0),
        ringBusyWrites: (FF, cF) => FF.getUint32(cF + 52, !0),
        glCalls: (FF, cF) => FF.getUint32(cF + 56, !0),
        glDraws: (FF, cF) => FF.getUint32(cF + 60, !0),
        glBufferBinds: (FF, cF) => FF.getUint32(cF + 64, !0),
        glRangeBinds: (FF, cF) => FF.getUint32(cF + 68, !0),
        glAttributes: (FF, cF) => FF.getUint32(cF + 72, !0),
        glUniforms: (FF, cF) => FF.getUint32(cF + 76, !0),
        glBufferWrites: (FF, cF) => FF.getUint32(cF + 80, !0),
        glBufferBytes: (FF, cF) => FF.getUint32(cF + 84, !0),
        glTextureUploads: (FF, cF) => FF.getUint32(cF + 88, !0),
        glTextureBytes: (FF, cF) => FF.getUint32(cF + 92, !0),
        glPrograms: (FF, cF) => FF.getUint32(cF + 96, !0),
        glTextureBinds: (FF, cF) => FF.getUint32(cF + 100, !0)
      },
      II = {
        BYTES: 16,
        fov: (FF, cF) => FF.getFloat32(cF + 0, !0),
        baseFov: (FF, cF) => FF.getFloat32(cF + 4, !0),
        aspect: (FF, cF) => FF.getFloat32(cF + 8, !0),
        bodyHeading: (FF, cF) => FF.getFloat32(cF + 12, !0)
      },
      KI = {
        BYTES: 32,
        eye: (FF, cF, IF) => FF.getFloat64(cF + 0 + 8 * IF, !0),
        heading: (FF, cF) => FF.getFloat32(cF + 24, !0),
        pitch: (FF, cF) => FF.getFloat32(cF + 28, !0)
      },
      sI = {
        BYTES: 48,
        feet: (FF, cF, IF) => FF.getFloat64(cF + 0 + 8 * IF, !0),
        eyeHeight: (FF, cF) => FF.getFloat32(cF + 24, !0),
        heading: (FF, cF) => FF.getFloat32(cF + 28, !0),
        headingIsDrawn: (FF, cF) => FF.getUint32(cF + 32, !0),
        pitch: (FF, cF) => FF.getFloat32(cF + 36, !0),
        lookHeading: (FF, cF) => FF.getFloat32(cF + 40, !0),
        armourWorn: (FF, cF) => FF.getUint32(cF + 44, !0)
      },
      AI = 32,
      uI = 63,
      iI = {
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62
      };

    function bI(FF, cF, IF, KF, sF) {
      var AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF;
      switch (FF) {
        case 32:
          return 4 === KF && (null === (AF = sF.tickEnd) || void 0 === AF || AF.call(sF, Jc.mG(cF, IF)), !0);
        case 33:
          return 12 === KF && (null === (uF = sF.entitySpawned) || void 0 === uF || uF.call(sF, Sc.serverId(cF, IF), Sc.index(cF, IF), Sc.kind(cF, IF)), !0);
        case 34:
          return 12 === KF && (null === (iF = sF.entityDespawned) || void 0 === iF || iF.call(sF, Sc.serverId(cF, IF), Sc.index(cF, IF), Sc.kind(cF, IF)), !0);
        case 39:
          return !(KF < 20) && (null === (bF = sF.changeBlockFail) || void 0 === bF || bF.call(sF, Vc.pos(cF, IF, 0), Vc.pos(cF, IF, 1), Vc.pos(cF, IF, 2), Vc.actual(cF, IF), Vc.dataLen(cF, IF), IF + 20, KF - 20), !0);
        case 46:
          return 0 === KF && (null === (oF = sF.changeBlockFailEnd) || void 0 === oF || oF.call(sF), !0);
        case 48:
          return 20 === KF && (null === (rF = sF.inventoryEvent) || void 0 === rF || rF.call(sF, tc.what(cF, IF), tc.value(cF, IF), tc.pos(cF, IF, 0), tc.pos(cF, IF, 1), tc.pos(cF, IF, 2), tc.block(cF, IF)), !0);
        case 49:
          return 4 === KF && (null === (GF = sF.heldItemChanged) || void 0 === GF || GF.call(sF, Rc.item(cF, IF), Rc.slot(cF, IF)), !0);
        case 50:
          return 16 === KF && (null === (kF = sF.shotDamage) || void 0 === kF || kF.call(sF, pc.target(cF, IF), pc.damage(cF, IF), pc.distance(cF, IF), pc.crit(cF, IF)), !0);
        case 51:
          return !(KF < 4) && (null === (QF = sF.enchantOffer) || void 0 === QF || QF.call(sF, fc.slot(cF, IF), IF + 4, KF - 4), !0);
        case 52:
          return !(KF < 20) && (null === (YF = sF.uiEvent) || void 0 === YF || YF.call(sF, Mc.what(cF, IF), Mc.value(cF, IF), Mc.pos(cF, IF, 0), Mc.pos(cF, IF, 1), Mc.pos(cF, IF, 2), Mc.block(cF, IF), IF + 20, KF - 20), !0);
        case 53:
          return 12 === KF && (null === (zF = sF.entityInfoChanged) || void 0 === zF || zF.call(sF, ec.serverId(cF, IF), ec.index(cF, IF), ec.what(cF, IF)), !0);
        case 55:
          return 24 === KF && (null === (BF = sF.chunkSlot) || void 0 === BF || BF.call(sF, Dc.cx(cF, IF), Dc.cy(cF, IF), Dc.cz(cF, IF), Dc.slot(cF, IF), Dc.generation(cF, IF), Dc.flags(cF, IF)), !0);
        case 40:
          return 44 === KF && (null === (JF = sF.playSound) || void 0 === JF || JF.call(sF, Lc.pos(cF, IF, 0), Lc.pos(cF, IF, 1), Lc.pos(cF, IF, 2), Lc.sound(cF, IF), Lc.flags(cF, IF), Lc.handle(cF, IF), Lc.volume(cF, IF), Lc.rate(cF, IF), Lc.refDist(cF, IF)), !0);
        case 41:
          return 28 === KF && (null === (SF = sF.soundPos) || void 0 === SF || SF.call(sF, Cc.pos(cF, IF, 0), Cc.pos(cF, IF, 1), Cc.pos(cF, IF, 2), Cc.handle(cF, IF)), !0);
        case 42:
          return 16 === KF && (null === (VF = sF.soundSet) || void 0 === VF || VF.call(sF, xc.handle(cF, IF), xc.volume(cF, IF), xc.rate(cF, IF), xc.refDist(cF, IF)), !0);
        case 43:
          return 12 === KF && (null === (tF = sF.soundFade) || void 0 === tF || tF.call(sF, ac.handle(cF, IF), ac.to(cF, IF), ac.ms(cF, IF), ac.flags(cF, IF)), !0);
        case 44:
          return 4 === KF && (null === (RF = sF.soundStop) || void 0 === RF || RF.call(sF, qc.handle(cF, IF)), !0);
        case 45:
          return 0 === KF && (null === (pF = sF.soundReset) || void 0 === pF || pF.call(sF), !0);
        case 56:
          return 8 === KF && (null === (fF = sF.replayFailed) || void 0 === fF || fF.call(sF, Pc.reason(cF, IF), Pc.code(cF, IF), Pc.version(cF, IF)), !0);
        case 57:
          return !(KF < 4) && (null === (MF = sF.replayOption) || void 0 === MF || MF.call(sF, Tc.key(cF, IF), Tc.tag(cF, IF), IF + 4, KF - 4), !0);
        case 58:
          return 16 === KF && (null === (eF = sF.replayFilePart) || void 0 === eF || eF.call(sF, dc.save(cF, IF), dc.index(cF, IF), dc.ptr(cF, IF), dc.len(cF, IF)), !0);
        case 59:
          return 16 === KF && (null === (DF = sF.replayFileReady) || void 0 === DF || DF.call(sF, Xc.save(cF, IF), Xc.kind(cF, IF), Xc.parts(cF, IF), Xc.bytes(cF, IF)), !0);
        case 60:
          return !(KF < 4) && (null === (LF = sF.replayOpened) || void 0 === LF || LF.call(sF, yc.totalTicks(cF, IF), IF + 4, KF - 4), !0);
        case 61:
          return !(KF < 24) && (null === (CF = sF.replayUiEvent) || void 0 === CF || CF.call(sF, lc.what(cF, IF), lc.int(cF, IF), lc.x(cF, IF), lc.y(cF, IF), IF + 24, KF - 24), !0);
        case 62:
          return 8 === KF && (null === (xF = sF.recorderEvent) || void 0 === xF || xF.call(sF, Hc.what(cF, IF), Hc.kind(cF, IF), Hc.save(cF, IF)), !0);
        default:
          return !1
      }
    }
    const oI = {
      SetChunkAddDistance: 2,
      WatchEntityInfo: 66,
      EventResync: 67,
      WatchPromptPick: 68,
      SetLocalDbId: 69,
      SetAltVeto: 128,
      EnchantOfferRequest: 130,
      ClearPickupDelay: 131,
      SyncOpMarker: 132,
      SetHooks: 133,
      SetPublicLobby: 144,
      ClickCodeBlock: 145,
      Send: 256,
      Leave: 257,
      SetPaused: 258,
      ParticleBurst: 320,
      ParticleStart: 321,
      ParticleUpdate: 322,
      ParticleStop: 323,
      ParticleEmitPoints: 324,
      ParticleStopAll: 325,
      InstancePool: 384,
      InstanceCommit: 385,
      GameMeshCreate: 386,
      GameMeshSet: 387,
      GameMeshDispose: 388,
      SetNametagOffset: 389,
      SetFacingTolerance: 390,
      SetGroundArrowStyle: 391,
      InstancePoolDispose: 392,
      MobModel: 393,
      MobModelSet: 394,
      MobModelDispose: 398,
      CosmeticModel: 399,
      ThirdPersonFor: 448,
      FreecamMove: 450,
      ScriptedRelease: 451,
      SetZoom: 452,
      SwapZoom: 453,
      FreecamCmd: 454,
      SecondCentres: 455,
      SetCameraFar: 456,
      HighlightCell: 457,
      CameraTurn: 458,
      RecorderOption: 530,
      RecorderFlyingText: 531,
      RecorderPlayerKilled: 532,
      RecorderKillfeed: 533,
      Respawn: 576,
      BindCustomButtonKeys: 577,
      PressCustomButton: 578,
      PadMove: 579
    };
    let rI = new Uint8Array(0);

    function GI(FF) {
      return rI.buffer !== FF.buffer && (rI = new Uint8Array(FF.buffer)), rI
    }

    function kI(FF, cF, IF) {
      const KF = FF.TG(66, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint8(KF + 0, IF), !0
    }

    function QI(FF, cF, IF) {
      const KF = FF.TG(67, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint32(KF + 0, IF, !0), !0
    }

    function YI(FF, cF, IF) {
      const KF = FF.TG(68, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint8(KF + 0, IF), !0
    }

    function zI(FF, cF, IF, KF) {
      const sF = FF.TG(69, cF, 4 + KF.length);
      if (sF < 0) return !1;
      const AF = FF.view;
      return AF.setUint8(sF + 0, IF), GI(AF).set(KF, AF.byteOffset + sF + 4), !0
    }

    function BI(FF, cF, IF, KF, sF) {
      const AF = FF.TG(128, cF, 4 + sF.length);
      if (AF < 0) return !1;
      const uF = FF.view;
      return uF.setUint8(AF + 0, IF), uF.setUint16(AF + 2, KF, !0), GI(uF).set(sF, uF.byteOffset + AF + 4), !0
    }

    function JI(FF, cF, IF) {
      const KF = FF.TG(131, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setInt32(KF + 0, IF, !0), !0
    }

    function SI(FF, cF, IF) {
      const KF = FF.TG(132, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint32(KF + 0, IF, !0), !0
    }

    function VI(FF, cF, IF) {
      const KF = FF.TG(133, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint32(KF + 0, IF, !0), !0
    }

    function tI(FF, cF, IF) {
      const KF = FF.TG(144, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint8(KF + 0, IF), !0
    }

    function RI(FF, cF, IF, KF, sF) {
      const AF = FF.TG(145, cF, 12);
      if (AF < 0) return !1;
      const uF = FF.view;
      return uF.setInt32(AF + 0, IF, !0), uF.setInt32(AF + 4, KF, !0), uF.setInt32(AF + 8, sF, !0), !0
    }

    function pI(FF, cF, IF, KF) {
      const sF = FF.TG(256, cF, 4 + KF.length);
      if (sF < 0) return !1;
      const AF = FF.view;
      return AF.setUint16(sF + 0, IF, !0), GI(AF).set(KF, AF.byteOffset + sF + 4), !0
    }

    function fI(FF, cF, IF) {
      const KF = FF.TG(258, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint8(KF + 0, IF), !0
    }

    function MI(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
      const oF = FF.TG(320, cF, 48 + bF.length);
      if (oF < 0) return !1;
      const rF = FF.view;
      rF.setUint32(oF + 0, IF, !0), rF.setUint16(oF + 4, KF, !0), rF.setUint16(oF + 6, sF, !0), rF.setUint32(oF + 8, AF, !0);
      for (let GF = 0; GF < 3; GF++) rF.setFloat64(oF + 12 + 8 * GF, uF[GF], !0);
      for (let GF = 0; GF < 3; GF++) rF.setFloat32(oF + 36 + 4 * GF, iF[GF], !0);
      return GI(rF).set(bF, rF.byteOffset + oF + 48), !0
    }

    function eI(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
      const oF = FF.TG(321, cF, 48 + bF.length);
      if (oF < 0) return !1;
      const rF = FF.view;
      rF.setUint32(oF + 0, IF, !0), rF.setInt32(oF + 4, KF, !0), rF.setUint16(oF + 8, sF, !0), rF.setUint16(oF + 10, AF, !0);
      for (let GF = 0; GF < 3; GF++) rF.setFloat64(oF + 12 + 8 * GF, uF[GF], !0);
      for (let GF = 0; GF < 3; GF++) rF.setFloat32(oF + 36 + 4 * GF, iF[GF], !0);
      return GI(rF).set(bF, rF.byteOffset + oF + 48), !0
    }

    function DI(FF, cF, IF, KF, sF, AF, uF) {
      const iF = FF.TG(322, cF, 44 + uF.length);
      if (iF < 0) return !1;
      const bF = FF.view;
      bF.setUint32(iF + 0, IF, !0), bF.setUint32(iF + 4, KF, !0);
      for (let oF = 0; oF < 3; oF++) bF.setFloat64(iF + 8 + 8 * oF, sF[oF], !0);
      for (let oF = 0; oF < 3; oF++) bF.setFloat32(iF + 32 + 4 * oF, AF[oF], !0);
      return GI(bF).set(uF, bF.byteOffset + iF + 44), !0
    }

    function LI(FF, cF, IF) {
      const KF = FF.TG(323, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint32(KF + 0, IF, !0), !0
    }

    function CI(FF, cF, IF, KF, sF, AF) {
      const uF = FF.TG(324, cF, 32 + AF.length);
      if (uF < 0) return !1;
      const iF = FF.view;
      iF.setUint32(uF + 0, IF, !0), iF.setUint32(uF + 4, KF, !0);
      for (let bF = 0; bF < 3; bF++) iF.setFloat64(uF + 8 + 8 * bF, sF[bF], !0);
      return GI(iF).set(AF, iF.byteOffset + uF + 32), !0
    }

    function xI(FF, cF) {
      return !(FF.TG(325, cF, 0) < 0)
    }

    function aI(FF, cF, IF, KF, sF, AF) {
      const uF = FF.TG(384, cF, 16);
      if (uF < 0) return !1;
      const iF = FF.view;
      return iF.setUint32(uF + 0, IF, !0), iF.setUint32(uF + 4, KF, !0), iF.setFloat32(uF + 8, sF, !0), iF.setFloat32(uF + 12, AF, !0), !0
    }

    function qI(FF, cF, IF, KF, sF, AF, uF) {
      const iF = FF.TG(385, cF, 36 + uF.length);
      if (iF < 0) return !1;
      const bF = FF.view;
      bF.setUint32(iF + 0, IF, !0), bF.setUint32(iF + 4, KF, !0);
      for (let oF = 0; oF < 3; oF++) bF.setFloat64(iF + 8 + 8 * oF, sF[oF], !0);
      return bF.setUint32(iF + 32, AF, !0), GI(bF).set(uF, bF.byteOffset + iF + 36), !0
    }

    function PI(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
      const oF = FF.TG(386, cF, 56 + bF.length);
      if (oF < 0) return !1;
      const rF = FF.view;
      rF.setUint32(oF + 0, IF, !0), rF.setUint8(oF + 4, KF);
      for (let GF = 0; GF < 4; GF++) rF.setFloat32(oF + 8 + 4 * GF, sF[GF], !0);
      for (let GF = 0; GF < 3; GF++) rF.setFloat64(oF + 24 + 8 * GF, AF[GF], !0);
      return rF.setUint32(oF + 48, uF, !0), rF.setUint32(oF + 52, iF, !0), GI(rF).set(bF, rF.byteOffset + oF + 56), !0
    }

    function TI(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
      const oF = FF.TG(387, cF, 56);
      if (oF < 0) return !1;
      const rF = FF.view;
      rF.setUint32(oF + 0, IF, !0), rF.setUint16(oF + 4, KF, !0), rF.setUint8(oF + 6, sF);
      for (let GF = 0; GF < 3; GF++) rF.setFloat64(oF + 8 + 8 * GF, AF[GF], !0);
      for (let GF = 0; GF < 2; GF++) rF.setFloat32(oF + 32 + 4 * GF, uF[GF], !0);
      rF.setFloat32(oF + 40, iF, !0);
      for (let GF = 0; GF < 3; GF++) rF.setFloat32(oF + 44 + 4 * GF, bF[GF], !0);
      return !0
    }

    function dI(FF, cF, IF) {
      const KF = FF.TG(388, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint32(KF + 0, IF, !0), !0
    }

    function XI(FF, cF, IF, KF) {
      const sF = FF.TG(389, cF, 8);
      if (sF < 0) return !1;
      const AF = FF.view;
      return AF.setInt32(sF + 0, IF, !0), AF.setFloat32(sF + 4, KF, !0), !0
    }

    function yI(FF, cF, IF, KF) {
      const sF = FF.TG(390, cF, 8);
      if (sF < 0) return !1;
      const AF = FF.view;
      return AF.setInt32(sF + 0, IF, !0), AF.setFloat32(sF + 4, KF, !0), !0
    }

    function lI(FF, cF, IF, KF, sF, AF) {
      const uF = FF.TG(391, cF, 12);
      if (uF < 0) return !1;
      const iF = FF.view;
      return iF.setFloat32(uF + 0, IF, !0), iF.setFloat32(uF + 4, KF, !0), iF.setUint8(uF + 8, sF), iF.setUint8(uF + 9, AF), !0
    }

    function HI(FF, cF, IF) {
      const KF = FF.TG(392, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint32(KF + 0, IF, !0), !0
    }

    function OI(FF, cF, IF, KF, sF) {
      const AF = FF.TG(393, cF, 12);
      if (AF < 0) return !1;
      const uF = FF.view;
      return uF.setUint32(AF + 0, IF, !0), uF.setUint16(AF + 4, KF, !0), uF.setFloat32(AF + 8, sF, !0), !0
    }

    function UI(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF) {
      const kF = FF.TG(394, cF, 56 + GF.length);
      if (kF < 0) return !1;
      const QF = FF.view;
      QF.setUint32(kF + 0, IF, !0), QF.setUint16(kF + 4, KF, !0), QF.setUint8(kF + 6, sF), QF.setUint8(kF + 7, AF);
      for (let YF = 0; YF < 3; YF++) QF.setFloat64(kF + 8 + 8 * YF, uF[YF], !0);
      QF.setFloat32(kF + 32, iF, !0), QF.setInt32(kF + 36, bF, !0);
      for (let YF = 0; YF < 3; YF++) QF.setFloat32(kF + 40 + 4 * YF, oF[YF], !0);
      return QF.setFloat32(kF + 52, rF, !0), GI(QF).set(GF, QF.byteOffset + kF + 56), !0
    }

    function hI(FF, cF, IF) {
      const KF = FF.TG(398, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setUint32(KF + 0, IF, !0), !0
    }

    function mI(FF, cF, IF, KF, sF) {
      const AF = FF.TG(399, cF, 12);
      if (AF < 0) return !1;
      const uF = FF.view;
      return uF.setUint32(AF + 0, IF, !0), uF.setUint32(AF + 4, KF, !0), uF.setFloat32(AF + 8, sF, !0), !0
    }

    function nI(FF, cF, IF) {
      const KF = FF.TG(448, cF, 4);
      if (KF < 0) return !1;
      return FF.view.setFloat32(KF + 0, IF, !0), !0
    }

    function ZI(FF, cF, IF, KF) {
      const sF = FF.TG(450, cF, 12);
      if (sF < 0) return !1;
      const AF = FF.view;
      for (let uF = 0; uF < 2; uF++) AF.setFloat32(sF + 0 + 4 * uF, IF[uF], !0);
      return AF.setUint8(sF + 8, KF), !0
    }

    function jI(FF, cF, IF, KF) {
      const sF = FF.TG(452, cF, 8);
      if (sF < 0) return !1;
      const AF = FF.view;
      return AF.setFloat32(sF + 0, IF, !0), AF.setUint8(sF + 4, KF), !0
    }

    function NI(FF, cF, IF, KF, sF) {
      const AF = FF.TG(454, cF, 4);
      if (AF < 0) return !1;
      const uF = FF.view;
      return uF.setUint8(AF + 0, IF), uF.setUint8(AF + 1, KF), uF.setUint8(AF + 2, sF), !0
    }

    function wI(FF, cF, IF, KF) {
      const sF = FF.TG(455, cF, 40);
      if (sF < 0) return !1;
      const AF = FF.view;
      for (let uF = 0; uF < 9; uF++) AF.setInt32(sF + 0 + 4 * uF, IF[uF], !0);
      return AF.setUint32(sF + 36, KF, !0), !0
    }

    function EI(FF, cF, IF, KF) {
      const sF = FF.TG(456, cF, 8);
      if (sF < 0) return !1;
      const AF = FF.view;
      return AF.setFloat32(sF + 0, IF, !0), AF.setUint8(sF + 4, KF), !0
    }

    function gI(FF, cF, IF, KF, sF) {
      const AF = FF.TG(457, cF, 16);
      if (AF < 0) return !1;
      const uF = FF.view;
      for (let iF = 0; iF < 3; iF++) uF.setInt32(AF + 0 + 4 * iF, IF[iF], !0);
      for (let iF = 0; iF < 3; iF++) uF.setInt8(AF + 12 + 1 * iF, KF[iF]);
      return uF.setUint8(AF + 15, sF), !0
    }

    function WI(FF, cF, IF, KF) {
      const sF = FF.TG(458, cF, 16);
      if (sF < 0) return !1;
      const AF = FF.view;
      for (let uF = 0; uF < 3; uF++) AF.setFloat32(sF + 0 + 4 * uF, IF[uF], !0);
      return AF.setFloat32(sF + 12, KF, !0), !0
    }

    function vI(FF, cF, IF, KF) {
      const sF = FF.TG(530, cF, 4 + KF.length);
      if (sF < 0) return !1;
      const AF = FF.view;
      return AF.setUint8(sF + 0, IF), GI(AF).set(KF, AF.byteOffset + sF + 4), !0
    }

    function FK(FF, cF, IF, KF, sF, AF) {
      const uF = FF.TG(531, cF, 12 + AF.length);
      if (uF < 0) return !1;
      const iF = FF.view;
      return iF.setFloat32(uF + 0, IF, !0), iF.setFloat32(uF + 4, KF, !0), iF.setUint32(uF + 8, sF, !0), GI(iF).set(AF, iF.byteOffset + uF + 12), !0
    }

    function cK(FF, cF, IF, KF, sF, AF) {
      const uF = FF.TG(532, cF, 12 + AF.length);
      if (uF < 0) return !1;
      const iF = FF.view;
      return iF.setInt32(uF + 0, IF, !0), iF.setInt32(uF + 4, KF, !0), iF.setUint32(uF + 8, sF, !0), GI(iF).set(AF, iF.byteOffset + uF + 12), !0
    }

    function IK(FF, cF, IF, KF, sF) {
      const AF = FF.TG(533, cF, 8 + sF.length);
      if (AF < 0) return !1;
      const uF = FF.view;
      return uF.setInt32(AF + 0, IF, !0), uF.setInt32(AF + 4, KF, !0), GI(uF).set(sF, uF.byteOffset + AF + 8), !0
    }

    function KK(FF, cF) {
      return !(FF.TG(576, cF, 0) < 0)
    }

    function sK(FF, cF, IF, KF, sF, AF) {
      const uF = FF.TG(577, cF, 36 + AF.length);
      if (uF < 0) return !1;
      const iF = FF.view;
      iF.setUint8(uF + 0, IF);
      for (let bF = 0; bF < 16; bF++) iF.setUint8(uF + 4 + 1 * bF, KF[bF]);
      for (let bF = 0; bF < 16; bF++) iF.setUint8(uF + 20 + 1 * bF, sF[bF]);
      return GI(iF).set(AF, iF.byteOffset + uF + 36), !0
    }

    function AK(FF, cF, IF, KF) {
      const sF = FF.TG(578, cF, 4 + KF.length);
      if (sF < 0) return !1;
      const AF = FF.view;
      return AF.setUint8(sF + 0, IF), GI(AF).set(KF, AF.byteOffset + sF + 4), !0
    }

    function uK(FF, cF, IF, KF, sF, AF, uF, iF) {
      const bF = FF.TG(579, cF, 36);
      if (bF < 0) return !1;
      const oF = FF.view;
      return oF.setFloat64(bF + 0, IF, !0), oF.setFloat64(bF + 8, KF, !0), oF.setFloat64(bF + 16, sF, !0), oF.setFloat64(bF + 24, AF, !0), oF.setUint16(bF + 32, uF, !0), oF.setUint8(bF + 34, iF), !0
    }
    class iK {
      constructor(FF, cF) {
        this.core = FF, this.afterCall = cF
      }
      canModify(FF, cF, IF) {
        const KF = this.core.UuF(FF, cF, IF);
        return this.afterCall(), KF
      }
      terrainBlocked(FF, cF, IF, KF, sF) {
        const AF = this.core.ubF(FF, cF, IF, KF, sF);
        return this.afterCall(), AF
      }
      IJ(FF, cF, IF, KF) {
        const sF = this.core.yQ(FF, cF, IF, KF);
        return this.afterCall(), sF
      }
      blockData(FF, cF, IF) {
        const KF = this.core.luF(FF, cF, IF);
        return this.afterCall(), KF
      }
      cameraSweep(FF, cF, IF, KF, sF, AF, uF) {
        const iF = this.core.OuF(FF, cF, IF, KF, sF, AF, uF);
        return this.afterCall(), iF
      }
      hasServerTarget(FF) {
        const cF = this.core.oiF(FF);
        return this.afterCall(), cF
      }
      entityInteractable(FF) {
        const cF = this.core.IiF(FF);
        return this.afterCall(), cF
      }
      entityCrouching(FF) {
        const cF = this.core.vuF(FF);
        return this.afterCall(), cF
      }
      entityDrawn(FF) {
        const cF = this.core.FiF(FF);
        return this.afterCall(), cF
      }
      predictServerPosition(FF, cF, IF, KF) {
        const sF = this.core.eiF(FF, cF, IF, KF);
        return this.afterCall(), sF
      }
      setOtherEntitySetting(FF, cF, IF) {
        const KF = this.core.NiF(FF, cF, IF);
        return this.afterCall(), KF
      }
      entityInfoBatch(FF) {
        const cF = this.core.ciF(FF);
        return this.afterCall(), cF
      }
      entityName(FF) {
        const cF = this.core.KiF(FF);
        return this.afterCall(), cF
      }
      hasEffect(FF, cF) {
        const IF = this.core.biF(FF, cF);
        return this.afterCall(), IF
      }
      scratchPtr() {
        const FF = this.core.HiF();
        return this.afterCall(), FF
      }
      invSwap(FF, cF) {
        const IF = this.core.ziF(FF, cF);
        return this.afterCall(), IF
      }
      invMove(FF, cF, IF) {
        const KF = this.core.kiF(FF, cF, IF);
        return this.afterCall(), KF
      }
      invQuickMove(FF, cF, IF, KF) {
        const sF = this.core.QiF(FF, cF, IF, KF);
        return this.afterCall(), sF
      }
      invRemove(FF, cF, IF) {
        const KF = this.core.YiF(FF, cF, IF);
        return this.afterCall(), KF
      }
      invEnchant(FF, cF, IF, KF, sF) {
        const AF = this.core.GiF(FF, cF, IF, KF, sF);
        return this.afterCall(), AF
      }
      craft(FF, cF, IF) {
        const KF = this.core.craft(FF, cF, IF);
        return this.afterCall(), KF
      }
      salvage(FF, cF, IF) {
        const KF = this.core.salvage(FF, cF, IF);
        return this.afterCall(), KF
      }
      selectSlot(FF) {
        const cF = this.core.OiF(FF);
        return this.afterCall(), cF
      }
      closeChest() {
        const FF = this.core.huF();
        return this.afterCall(), FF
      }
      itemAttributesBatch(FF) {
        const cF = this.core.BiF(FF);
        return this.afterCall(), cF
      }
      itemNames() {
        const FF = this.core.iH();
        return this.afterCall(), FF
      }
      blockProps() {
        const FF = this.core.HuF();
        return this.afterCall(), FF
      }
      itemProps() {
        const FF = this.core.JiF();
        return this.afterCall(), FF
      }
      salvageRecipe(FF) {
        const cF = this.core.yiF(FF);
        return this.afterCall(), cF
      }
      craftingView(FF, cF, IF) {
        const KF = this.core.juF(FF, cF, IF);
        return this.afterCall(), KF
      }
      directorView() {
        const FF = this.core.guF();
        return this.afterCall(), FF
      }
      directorDefaultPose() {
        const FF = this.core.NuF();
        return this.afterCall(), FF
      }
      directorEntity(FF) {
        const cF = this.core.wuF(FF);
        return this.afterCall(), cF
      }
      directorPose(FF, cF, IF, KF, sF, AF) {
        const uF = this.core.EuF(FF, cF, IF, KF, sF, AF);
        return this.afterCall(), uF
      }
      passTimings(FF) {
        const cF = this.core.RiF(FF);
        return this.afterCall(), cF
      }
      drawCensus() {
        const FF = this.core.WuF();
        return this.afterCall(), FF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);