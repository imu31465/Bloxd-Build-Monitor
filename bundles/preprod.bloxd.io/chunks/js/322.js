export const id = 322;
export const ids = [322];
export const modules = {
  41830: (TT, wT, NT) => {
    NT.d(wT, {
      $c: () => xw,
      $d: () => aw,
      $e: () => pN,
      A: () => mT,
      Ab: () => Ww,
      Ae: () => ZN,
      Bc: () => lT,
      Bd: () => KT,
      Bg: () => FN,
      Cb: () => Yw,
      De: () => ON,
      Df: () => Nd,
      E: () => yw,
      Ec: () => ow,
      Ed: () => Bw,
      Ff: () => yd,
      Gb: () => yT,
      Ge: () => cN,
      H: () => bT,
      Hc: () => Gw,
      Hd: () => GT,
      I: () => eT,
      Ib: () => ST,
      Ie: () => jN,
      Jf: () => IN,
      Kb: () => Aw,
      Kc: () => Nw,
      Kd: () => VT,
      Le: () => KN,
      M: () => gT,
      Nb: () => IT,
      Ne: () => QN,
      Nf: () => kN,
      Oc: () => UT,
      Od: () => Rw,
      P: () => nw,
      Qc: () => MT,
      Qd: () => Ow,
      Qe: () => iN,
      Qf: () => SN,
      Rb: () => wN,
      S: () => WT,
      Sb: () => LT,
      T: () => nT,
      Tc: () => dT,
      Td: () => sT,
      Ub: () => QT,
      Ue: () => sN,
      Uf: () => tN,
      Vb: () => tT,
      W: () => Gd,
      Wb: () => ww,
      Wd: () => mw,
      Xb: () => Fw,
      Xc: () => XT,
      Xe: () => EN,
      Ye: () => nN,
      Yf: () => qN,
      Z: () => TN,
      Zd: () => Iw,
      _: () => ZT,
      _b: () => OT,
      ae: () => Tw,
      ag: () => zN,
      b: () => rT,
      bf: () => aN,
      bg: () => MN,
      cb: () => Qw,
      cc: () => ET,
      cd: () => RT,
      df: () => Yd,
      e: () => xT,
      ec: () => rw,
      ee: () => HT,
      fd: () => FT,
      fe: () => pT,
      fg: () => RN,
      g: () => kT,
      gb: () => Hw,
      gd: () => BT,
      ge: () => uT,
      hc: () => AT,
      he: () => hT,
      hf: () => UN,
      hg: () => PN,
      ib: () => CT,
      ie: () => oN,
      if: () => eN,
      j: () => PT,
      jc: () => DT,
      jd: () => xN,
      je: () => rd,
      kc: () => Vw,
      kg: () => XN,
      lb: () => tw,
      lc: () => oT,
      ld: () => YN,
      le: () => HN,
      lf: () => lN,
      mc: () => Jw,
      mf: () => LN,
      n: () => VN,
      nc: () => aT,
      o: () => GN,
      ob: () => qT,
      od: () => fT,
      og: () => uN,
      pe: () => AN,
      q: () => YT,
      qc: () => JT,
      qd: () => cT,
      qf: () => gN,
      r: () => pw,
      rg: () => CN,
      s: () => vw,
      sb: () => yN,
      sc: () => Zw,
      sf: () => bN,
      sg: () => DN,
      tb: () => rN,
      te: () => fN,
      ud: () => iT,
      ue: () => vN,
      uf: () => xd,
      v: () => vT,
      vb: () => zT,
      vg: () => JN,
      wb: () => dN,
      wc: () => dw,
      we: () => BN,
      wf: () => wd,
      xc: () => hw,
      yb: () => NN,
      yd: () => jT,
      yf: () => dd,
      yg: () => WN,
      z: () => Cw,
      zf: () => Td
    });
    const dT = -2147483648,
      yT = 12,
      rT = 12,
      xT = 4095,
      YT = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      GT = {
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
      oT = {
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
      VT = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      hT = {
        Alive: 16
      },
      mT = 32,
      WT = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      BT = {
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
      FT = 4294967295,
      RT = 0,
      ST = 4294967295,
      AT = 4,
      DT = 123,
      MT = -2147483648,
      uT = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      fT = 51,
      kT = 5,
      XT = 4294967295,
      UT = 4294967295,
      lT = 128,
      bT = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      gT = 16,
      eT = 255,
      LT = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      ET = {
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
      iT = {
        Hotbar: 256,
        Drop: 257
      },
      cT = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      KT = {
        Rate: 0,
        Gyro: 1
      },
      jT = {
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
      PT = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      qT = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      zT = {
        LookPointed: 1,
        Held: 2
      },
      sT = 3,
      aT = {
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
      pT = {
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
      nT = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      vT = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      JT = {
        Stackable: 1
      },
      OT = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      CT = {
        Detail: 1,
        RoomForOne: 2
      },
      ZT = {
        HaveIngredients: 1,
        Listed: 2
      },
      IT = {
        HasOpts: 1
      },
      tT = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      QT = {
        Up: 1,
        Down: 2
      },
      HT = {
        TwoD: 1,
        Loop: 2
      },
      Tw = {
        StopAfter: 1
      },
      ww = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      Nw = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      dw = 255,
      yw = 65535,
      rw = 255,
      xw = 65535,
      Yw = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      Gw = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      ow = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      Vw = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      hw = 4294967295,
      mw = 4294967295,
      Ww = 255,
      Bw = {
        PresetNone: 65535,
        HasBox: 1,
        Anchored: 1,
        Local: 2,
        MaxOpts: 4096,
        MaxBurst: 2e3,
        MaxPoints: 512,
        PointBytes: 16,
        MaxKey: 1073741823,
        MaxLiveKeys: 256
      },
      Fw = {
        critical: 123
      },
      Rw = 4294967295,
      Sw = {
        BYTES: 4,
        wm: (TT, wT) => TT.getUint32(wT + 0, !0)
      },
      Aw = {
        BYTES: 12,
        serverId: (TT, wT) => TT.getInt32(wT + 0, !0),
        index: (TT, wT) => TT.getUint32(wT + 4, !0),
        kind: (TT, wT) => TT.getUint16(wT + 8, !0)
      },
      Dw = {
        BYTES: 20,
        pos: (TT, wT, NT) => TT.getInt32(wT + 0 + 4 * NT, !0),
        actual: (TT, wT) => TT.getUint32(wT + 12, !0),
        dataLen: (TT, wT) => TT.getUint32(wT + 16, !0)
      },
      Mw = {
        BYTES: 20,
        what: (TT, wT) => TT.getUint8(wT + 0),
        value: (TT, wT) => TT.getInt16(wT + 2, !0),
        pos: (TT, wT, NT) => TT.getInt32(wT + 4 + 4 * NT, !0),
        block: (TT, wT) => TT.getUint32(wT + 16, !0)
      },
      uw = {
        BYTES: 4,
        item: (TT, wT) => TT.getUint16(wT + 0, !0),
        slot: (TT, wT) => TT.getUint8(wT + 2)
      },
      fw = {
        BYTES: 16,
        target: (TT, wT) => TT.getInt32(wT + 0, !0),
        damage: (TT, wT) => TT.getFloat32(wT + 4, !0),
        distance: (TT, wT) => TT.getFloat32(wT + 8, !0),
        crit: (TT, wT) => TT.getUint8(wT + 12)
      },
      kw = {
        BYTES: 4,
        slot: (TT, wT) => TT.getUint16(wT + 0, !0)
      },
      Xw = {
        BYTES: 20,
        what: (TT, wT) => TT.getUint8(wT + 0),
        value: (TT, wT) => TT.getInt16(wT + 2, !0),
        pos: (TT, wT, NT) => TT.getInt32(wT + 4 + 4 * NT, !0),
        block: (TT, wT) => TT.getUint32(wT + 16, !0)
      },
      Uw = {
        BYTES: 12,
        serverId: (TT, wT) => TT.getInt32(wT + 0, !0),
        index: (TT, wT) => TT.getUint32(wT + 4, !0),
        what: (TT, wT) => TT.getUint16(wT + 8, !0)
      },
      lw = {
        BYTES: 24,
        cx: (TT, wT) => TT.getInt32(wT + 0, !0),
        cy: (TT, wT) => TT.getInt32(wT + 4, !0),
        cz: (TT, wT) => TT.getInt32(wT + 8, !0),
        slot: (TT, wT) => TT.getUint32(wT + 12, !0),
        generation: (TT, wT) => TT.getUint32(wT + 16, !0),
        flags: (TT, wT) => TT.getUint32(wT + 20, !0)
      },
      bw = {
        BYTES: 44,
        pos: (TT, wT, NT) => TT.getFloat64(wT + 0 + 8 * NT, !0),
        sound: (TT, wT) => TT.getUint16(wT + 24, !0),
        flags: (TT, wT) => TT.getUint16(wT + 26, !0),
        handle: (TT, wT) => TT.getUint32(wT + 28, !0),
        volume: (TT, wT) => TT.getFloat32(wT + 32, !0),
        rate: (TT, wT) => TT.getFloat32(wT + 36, !0),
        refDist: (TT, wT) => TT.getFloat32(wT + 40, !0)
      },
      gw = {
        BYTES: 28,
        pos: (TT, wT, NT) => TT.getFloat64(wT + 0 + 8 * NT, !0),
        handle: (TT, wT) => TT.getUint32(wT + 24, !0)
      },
      ew = {
        BYTES: 16,
        handle: (TT, wT) => TT.getUint32(wT + 0, !0),
        volume: (TT, wT) => TT.getFloat32(wT + 4, !0),
        rate: (TT, wT) => TT.getFloat32(wT + 8, !0),
        refDist: (TT, wT) => TT.getFloat32(wT + 12, !0)
      },
      Lw = {
        BYTES: 12,
        handle: (TT, wT) => TT.getUint32(wT + 0, !0),
        to: (TT, wT) => TT.getFloat32(wT + 4, !0),
        ms: (TT, wT) => TT.getUint16(wT + 8, !0),
        flags: (TT, wT) => TT.getUint16(wT + 10, !0)
      },
      Ew = {
        BYTES: 4,
        handle: (TT, wT) => TT.getUint32(wT + 0, !0)
      },
      iw = {
        BYTES: 8,
        reason: (TT, wT) => TT.getUint8(wT + 0),
        code: (TT, wT) => TT.getUint8(wT + 1),
        version: (TT, wT) => TT.getUint32(wT + 4, !0)
      },
      Kw = {
        BYTES: 4,
        key: (TT, wT) => TT.getUint8(wT + 0),
        tag: (TT, wT) => TT.getUint8(wT + 1)
      },
      jw = {
        BYTES: 16,
        save: (TT, wT) => TT.getUint32(wT + 0, !0),
        index: (TT, wT) => TT.getUint32(wT + 4, !0),
        ptr: (TT, wT) => TT.getUint32(wT + 8, !0),
        len: (TT, wT) => TT.getUint32(wT + 12, !0)
      },
      Pw = {
        BYTES: 16,
        save: (TT, wT) => TT.getUint32(wT + 0, !0),
        kind: (TT, wT) => TT.getUint8(wT + 4),
        parts: (TT, wT) => TT.getUint32(wT + 8, !0),
        bytes: (TT, wT) => TT.getUint32(wT + 12, !0)
      },
      qw = {
        BYTES: 4,
        totalTicks: (TT, wT) => TT.getUint32(wT + 0, !0)
      },
      zw = {
        BYTES: 24,
        what: (TT, wT) => TT.getUint8(wT + 0),
        int: (TT, wT) => TT.getInt32(wT + 4, !0),
        x: (TT, wT) => TT.getFloat64(wT + 8, !0),
        y: (TT, wT) => TT.getFloat64(wT + 16, !0)
      },
      sw = {
        BYTES: 8,
        what: (TT, wT) => TT.getUint8(wT + 0),
        kind: (TT, wT) => TT.getUint8(wT + 1),
        save: (TT, wT) => TT.getUint32(wT + 4, !0)
      },
      aw = {
        BYTES: 4,
        BV: (TT, wT) => TT.getUint16(wT + 0, !0)
      },
      pw = {
        BYTES: 360,
        eye: (TT, wT, NT) => TT.getFloat64(wT + 0 + 8 * NT, !0),
        localPos: (TT, wT, NT) => TT.getFloat64(wT + 24 + 8 * NT, !0),
        lNT: (TT, wT, NT) => TT.getFloat64(wT + 48 + 8 * NT, !0),
        viewProj: (TT, wT, NT) => TT.getFloat32(wT + 72 + 4 * NT, !0),
        origin: (TT, wT, NT) => TT.getInt32(wT + 136 + 4 * NT, !0),
        heading: (TT, wT) => TT.getFloat32(wT + 148, !0),
        pitch: (TT, wT) => TT.getFloat32(wT + 152, !0),
        tanHalfFovX: (TT, wT) => TT.getFloat32(wT + 156, !0),
        tanHalfFovY: (TT, wT) => TT.getFloat32(wT + 160, !0),
        viewportCss: (TT, wT, NT) => TT.getFloat32(wT + 164 + 4 * NT, !0),
        localVel: (TT, wT, NT) => TT.getFloat32(wT + 172 + 4 * NT, !0),
        actionDir: (TT, wT, NT) => TT.getFloat32(wT + 184 + 4 * NT, !0),
        localId: (TT, wT) => TT.getInt32(wT + 196, !0),
        playerFlags: (TT, wT) => TT.getUint32(wT + 200, !0),
        targetBlock: (TT, wT, NT) => TT.getInt32(wT + 204 + 4 * NT, !0),
        targetAdjacent: (TT, wT, NT) => TT.getInt32(wT + 216 + 4 * NT, !0),
        targetBlockId: (TT, wT) => TT.getUint32(wT + 228, !0),
        targetNormal: (TT, wT, NT) => TT.getInt8(wT + 232 + 1 * NT),
        targetFlags: (TT, wT) => TT.getUint8(wT + 235),
        pickedEntity: (TT, wT) => TT.getInt32(wT + 236, !0),
        breakingPos: (TT, wT, NT) => TT.getInt32(wT + 240 + 4 * NT, !0),
        breakingProgress: (TT, wT) => TT.getFloat32(wT + 252, !0),
        uE: (TT, wT) => TT.getUint16(wT + 256, !0),
        selectedSlot: (TT, wT) => TT.getUint8(wT + 258),
        heldFlags: (TT, wT) => TT.getUint8(wT + 259),
        heldAttrVersion: (TT, wT) => TT.getUint32(wT + 260, !0),
        inventoryVersion: (TT, wT) => TT.getUint32(wT + 264, !0),
        effectsVersion: (TT, wT) => TT.getUint32(wT + 268, !0),
        entitiesVersion: (TT, wT) => TT.getUint32(wT + 272, !0),
        entRenderPtr: (TT, wT) => TT.getUint32(wT + 276, !0),
        entCapacity: (TT, wT) => TT.getUint32(wT + 280, !0),
        frameMs: (TT, wT) => TT.getFloat32(wT + 284, !0),
        fps: (TT, wT) => TT.getFloat32(wT + 288, !0),
        entVisPtr: (TT, wT) => TT.getUint32(wT + 292, !0),
        momentumFrac: (TT, wT) => TT.getFloat32(wT + 296, !0),
        chunkSlotsPtr: (TT, wT) => TT.getUint32(wT + 300, !0),
        chunkSlotsLen: (TT, wT) => TT.getUint32(wT + 304, !0),
        walkThroughPtr: (TT, wT) => TT.getUint32(wT + 308, !0),
        walkThroughLen: (TT, wT) => TT.getUint32(wT + 312, !0),
        audioViewPtr: (TT, wT) => TT.getUint32(wT + 316, !0),
        inventoryViewPtr: (TT, wT) => TT.getUint32(wT + 320, !0),
        eventOverflowGen: (TT, wT) => TT.getUint32(wT + 324, !0),
        eventOverflowMask: (TT, wT) => TT.getUint32(wT + 328, !0),
        promptEntity: (TT, wT) => TT.getInt32(wT + 332, !0),
        replayViewPtr: (TT, wT) => TT.getUint32(wT + 336, !0),
        slotIcon: (TT, wT) => TT.getUint32(wT + 340, !0),
        localDeaths: (TT, wT) => TT.getUint32(wT + 344, !0),
        cameraFar: (TT, wT) => TT.getFloat32(wT + 348, !0),
        gliderBoostFuel: (TT, wT) => TT.getUint32(wT + 352, !0),
        interactLabel: (TT, wT) => TT.getUint16(wT + 356, !0),
        interactIcon: (TT, wT) => TT.getUint16(wT + 358, !0)
      },
      nw = {
        BYTES: 16,
        voxelsPtr: (TT, wT) => TT.getUint32(wT + 0, !0),
        version: (TT, wT) => TT.getUint32(wT + 4, !0),
        generation: (TT, wT) => TT.getUint32(wT + 8, !0),
        held: (TT, wT) => TT.getUint32(wT + 12, !0)
      },
      vw = {
        BYTES: 64,
        listener: (TT, wT, NT) => TT.getFloat64(wT + 0 + 8 * NT, !0),
        forward: (TT, wT, NT) => TT.getFloat32(wT + 24 + 4 * NT, !0),
        up: (TT, wT, NT) => TT.getFloat32(wT + 36 + 4 * NT, !0),
        dropped: (TT, wT) => TT.getUint32(wT + 48, !0),
        unfollowed: (TT, wT) => TT.getUint32(wT + 52, !0),
        underwater: (TT, wT) => TT.getUint32(wT + 56, !0),
        waterNear: (TT, wT) => TT.getUint32(wT + 60, !0)
      },
      Jw = {
        BYTES: 8,
        item: (TT, wT) => TT.getUint16(wT + 0, !0),
        amount: (TT, wT) => TT.getUint16(wT + 2, !0),
        attrVersion: (TT, wT) => TT.getUint32(wT + 4, !0)
      },
      Ow = {
        BYTES: 76,
        version: (TT, wT) => TT.getUint32(wT + 0, !0),
        state: (TT, wT) => TT.getUint8(wT + 4),
        cameraMode: (TT, wT) => TT.getUint8(wT + 5),
        wm: (TT, wT) => TT.getUint32(wT + 8, !0),
        totalTicks: (TT, wT) => TT.getUint32(wT + 12, !0),
        speed: (TT, wT) => TT.getFloat32(wT + 16, !0),
        markIn: (TT, wT) => TT.getUint32(wT + 20, !0),
        markOut: (TT, wT) => TT.getUint32(wT + 24, !0),
        editVersion: (TT, wT) => TT.getUint32(wT + 28, !0),
        drops: (TT, wT, NT) => TT.getUint32(wT + 32 + 4 * NT, !0)
      },
      Cw = {
        BYTES: 6,
        flags: (TT, wT) => TT.getUint8(wT + 0),
        harvestType: (TT, wT) => TT.getUint8(wT + 1),
        harvestLevel: (TT, wT) => TT.getUint8(wT + 2),
        attachedTop: (TT, wT) => TT.getUint16(wT + 4, !0)
      },
      Zw = {
        BYTES: 3,
        flags: (TT, wT) => TT.getUint8(wT + 0),
        harvests: (TT, wT) => TT.getUint8(wT + 1),
        level: (TT, wT) => TT.getUint8(wT + 2)
      },
      Iw = {
        BYTES: 12,
        item: (TT, wT) => TT.getUint32(wT + 0, !0),
        amount: (TT, wT) => TT.getFloat64(wT + 4, !0)
      },
      tw = {
        BYTES: 16,
        recipes: (TT, wT) => TT.getUint32(wT + 0, !0),
        ingredients: (TT, wT) => TT.getUint32(wT + 4, !0),
        craftAllTimes: (TT, wT) => TT.getUint32(wT + 8, !0),
        flags: (TT, wT) => TT.getUint32(wT + 12, !0)
      },
      Qw = {
        BYTES: 10,
        item: (TT, wT) => TT.getUint16(wT + 0, !0),
        recipe: (TT, wT) => TT.getUint16(wT + 2, !0),
        produces: (TT, wT) => TT.getUint16(wT + 4, !0),
        requires: (TT, wT) => TT.getUint16(wT + 6, !0),
        flags: (TT, wT) => TT.getUint8(wT + 8)
      },
      Hw = {
        BYTES: 4,
        amount: (TT, wT) => TT.getUint16(wT + 0, !0),
        items: (TT, wT) => TT.getUint16(wT + 2, !0)
      },
      TN = {
        BYTES: 8,
        amount: (TT, wT) => TT.getUint32(wT + 0, !0),
        item: (TT, wT) => TT.getUint16(wT + 4, !0),
        from: (TT, wT) => TT.getUint16(wT + 6, !0)
      },
      wN = {
        BYTES: 16,
        serverId: (TT, wT) => TT.getInt32(wT + 0, !0),
        len: (TT, wT) => TT.getUint32(wT + 4, !0),
        kind: (TT, wT) => TT.getUint16(wT + 8, !0),
        variation: (TT, wT) => TT.getUint16(wT + 10, !0),
        pose: (TT, wT) => TT.getUint8(wT + 12),
        meta: (TT, wT) => TT.getUint8(wT + 13),
        mesh: (TT, wT) => TT.getUint8(wT + 14),
        flags: (TT, wT) => TT.getUint8(wT + 15)
      },
      NN = {
        BYTES: 104,
        terrainOpaque: (TT, wT) => TT.getUint32(wT + 0, !0),
        terrainTransparent: (TT, wT) => TT.getUint32(wT + 4, !0),
        terrainPack: (TT, wT) => TT.getUint32(wT + 8, !0),
        earthSky: (TT, wT) => TT.getUint32(wT + 12, !0),
        skyMeshes: (TT, wT) => TT.getUint32(wT + 16, !0),
        regular: (TT, wT) => TT.getUint32(wT + 20, !0),
        thin: (TT, wT) => TT.getUint32(wT + 24, !0),
        line: (TT, wT) => TT.getUint32(wT + 28, !0),
        text: (TT, wT) => TT.getUint32(wT + 32, !0),
        particles: (TT, wT) => TT.getUint32(wT + 36, !0),
        terrainParts: (TT, wT) => TT.getUint32(wT + 40, !0),
        terrainCompiling: (TT, wT) => TT.getUint32(wT + 44, !0),
        ringCopiesMax: (TT, wT) => TT.getUint32(wT + 48, !0),
        ringBusyWrites: (TT, wT) => TT.getUint32(wT + 52, !0),
        glCalls: (TT, wT) => TT.getUint32(wT + 56, !0),
        glDraws: (TT, wT) => TT.getUint32(wT + 60, !0),
        glBufferBinds: (TT, wT) => TT.getUint32(wT + 64, !0),
        glRangeBinds: (TT, wT) => TT.getUint32(wT + 68, !0),
        glAttributes: (TT, wT) => TT.getUint32(wT + 72, !0),
        glUniforms: (TT, wT) => TT.getUint32(wT + 76, !0),
        glBufferWrites: (TT, wT) => TT.getUint32(wT + 80, !0),
        glBufferBytes: (TT, wT) => TT.getUint32(wT + 84, !0),
        glTextureUploads: (TT, wT) => TT.getUint32(wT + 88, !0),
        glTextureBytes: (TT, wT) => TT.getUint32(wT + 92, !0),
        glPrograms: (TT, wT) => TT.getUint32(wT + 96, !0),
        glTextureBinds: (TT, wT) => TT.getUint32(wT + 100, !0)
      },
      dN = {
        BYTES: 16,
        fov: (TT, wT) => TT.getFloat32(wT + 0, !0),
        baseFov: (TT, wT) => TT.getFloat32(wT + 4, !0),
        aspect: (TT, wT) => TT.getFloat32(wT + 8, !0),
        bodyHeading: (TT, wT) => TT.getFloat32(wT + 12, !0)
      },
      yN = {
        BYTES: 32,
        eye: (TT, wT, NT) => TT.getFloat64(wT + 0 + 8 * NT, !0),
        heading: (TT, wT) => TT.getFloat32(wT + 24, !0),
        pitch: (TT, wT) => TT.getFloat32(wT + 28, !0)
      },
      rN = {
        BYTES: 48,
        feet: (TT, wT, NT) => TT.getFloat64(wT + 0 + 8 * NT, !0),
        eyeHeight: (TT, wT) => TT.getFloat32(wT + 24, !0),
        heading: (TT, wT) => TT.getFloat32(wT + 28, !0),
        headingIsDrawn: (TT, wT) => TT.getUint32(wT + 32, !0),
        pitch: (TT, wT) => TT.getFloat32(wT + 36, !0),
        lookHeading: (TT, wT) => TT.getFloat32(wT + 40, !0),
        armourWorn: (TT, wT) => TT.getUint32(wT + 44, !0)
      },
      xN = 32,
      YN = 63,
      GN = {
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

    function oN(TT, wT, NT, dT, yT) {
      var rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT, ST, AT, DT, MT, uT, fT, kT, XT, UT, lT, bT, gT, eT;
      switch (TT) {
        case 32:
          return 4 === dT && (null === (rT = yT.tickEnd) || void 0 === rT || rT.call(yT, Sw.wm(wT, NT)), !0);
        case 33:
          return 12 === dT && (null === (xT = yT.entitySpawned) || void 0 === xT || xT.call(yT, Aw.serverId(wT, NT), Aw.index(wT, NT), Aw.kind(wT, NT)), !0);
        case 34:
          return 12 === dT && (null === (YT = yT.entityDespawned) || void 0 === YT || YT.call(yT, Aw.serverId(wT, NT), Aw.index(wT, NT), Aw.kind(wT, NT)), !0);
        case 39:
          return !(dT < 20) && (null === (GT = yT.changeBlockFail) || void 0 === GT || GT.call(yT, Dw.pos(wT, NT, 0), Dw.pos(wT, NT, 1), Dw.pos(wT, NT, 2), Dw.actual(wT, NT), Dw.dataLen(wT, NT), NT + 20, dT - 20), !0);
        case 46:
          return 0 === dT && (null === (oT = yT.changeBlockFailEnd) || void 0 === oT || oT.call(yT), !0);
        case 48:
          return 20 === dT && (null === (VT = yT.inventoryEvent) || void 0 === VT || VT.call(yT, Mw.what(wT, NT), Mw.value(wT, NT), Mw.pos(wT, NT, 0), Mw.pos(wT, NT, 1), Mw.pos(wT, NT, 2), Mw.block(wT, NT)), !0);
        case 49:
          return 4 === dT && (null === (hT = yT.heldItemChanged) || void 0 === hT || hT.call(yT, uw.item(wT, NT), uw.slot(wT, NT)), !0);
        case 50:
          return 16 === dT && (null === (mT = yT.shotDamage) || void 0 === mT || mT.call(yT, fw.target(wT, NT), fw.damage(wT, NT), fw.distance(wT, NT), fw.crit(wT, NT)), !0);
        case 51:
          return !(dT < 4) && (null === (WT = yT.enchantOffer) || void 0 === WT || WT.call(yT, kw.slot(wT, NT), NT + 4, dT - 4), !0);
        case 52:
          return !(dT < 20) && (null === (BT = yT.uiEvent) || void 0 === BT || BT.call(yT, Xw.what(wT, NT), Xw.value(wT, NT), Xw.pos(wT, NT, 0), Xw.pos(wT, NT, 1), Xw.pos(wT, NT, 2), Xw.block(wT, NT), NT + 20, dT - 20), !0);
        case 53:
          return 12 === dT && (null === (FT = yT.entityInfoChanged) || void 0 === FT || FT.call(yT, Uw.serverId(wT, NT), Uw.index(wT, NT), Uw.what(wT, NT)), !0);
        case 55:
          return 24 === dT && (null === (RT = yT.chunkSlot) || void 0 === RT || RT.call(yT, lw.cx(wT, NT), lw.cy(wT, NT), lw.cz(wT, NT), lw.slot(wT, NT), lw.generation(wT, NT), lw.flags(wT, NT)), !0);
        case 40:
          return 44 === dT && (null === (ST = yT.playSound) || void 0 === ST || ST.call(yT, bw.pos(wT, NT, 0), bw.pos(wT, NT, 1), bw.pos(wT, NT, 2), bw.sound(wT, NT), bw.flags(wT, NT), bw.handle(wT, NT), bw.volume(wT, NT), bw.rate(wT, NT), bw.refDist(wT, NT)), !0);
        case 41:
          return 28 === dT && (null === (AT = yT.soundPos) || void 0 === AT || AT.call(yT, gw.pos(wT, NT, 0), gw.pos(wT, NT, 1), gw.pos(wT, NT, 2), gw.handle(wT, NT)), !0);
        case 42:
          return 16 === dT && (null === (DT = yT.soundSet) || void 0 === DT || DT.call(yT, ew.handle(wT, NT), ew.volume(wT, NT), ew.rate(wT, NT), ew.refDist(wT, NT)), !0);
        case 43:
          return 12 === dT && (null === (MT = yT.soundFade) || void 0 === MT || MT.call(yT, Lw.handle(wT, NT), Lw.to(wT, NT), Lw.ms(wT, NT), Lw.flags(wT, NT)), !0);
        case 44:
          return 4 === dT && (null === (uT = yT.soundStop) || void 0 === uT || uT.call(yT, Ew.handle(wT, NT)), !0);
        case 45:
          return 0 === dT && (null === (fT = yT.soundReset) || void 0 === fT || fT.call(yT), !0);
        case 56:
          return 8 === dT && (null === (kT = yT.replayFailed) || void 0 === kT || kT.call(yT, iw.reason(wT, NT), iw.code(wT, NT), iw.version(wT, NT)), !0);
        case 57:
          return !(dT < 4) && (null === (XT = yT.replayOption) || void 0 === XT || XT.call(yT, Kw.key(wT, NT), Kw.tag(wT, NT), NT + 4, dT - 4), !0);
        case 58:
          return 16 === dT && (null === (UT = yT.replayFilePart) || void 0 === UT || UT.call(yT, jw.save(wT, NT), jw.index(wT, NT), jw.ptr(wT, NT), jw.len(wT, NT)), !0);
        case 59:
          return 16 === dT && (null === (lT = yT.replayFileReady) || void 0 === lT || lT.call(yT, Pw.save(wT, NT), Pw.kind(wT, NT), Pw.parts(wT, NT), Pw.bytes(wT, NT)), !0);
        case 60:
          return !(dT < 4) && (null === (bT = yT.replayOpened) || void 0 === bT || bT.call(yT, qw.totalTicks(wT, NT), NT + 4, dT - 4), !0);
        case 61:
          return !(dT < 24) && (null === (gT = yT.replayUiEvent) || void 0 === gT || gT.call(yT, zw.what(wT, NT), zw.int(wT, NT), zw.x(wT, NT), zw.y(wT, NT), NT + 24, dT - 24), !0);
        case 62:
          return 8 === dT && (null === (eT = yT.recorderEvent) || void 0 === eT || eT.call(yT, sw.what(wT, NT), sw.kind(wT, NT), sw.save(wT, NT)), !0);
        default:
          return !1
      }
    }
    const VN = {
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
    let hN = new Uint8Array(0);

    function mN(TT) {
      return hN.buffer !== TT.buffer && (hN = new Uint8Array(TT.buffer)), hN
    }

    function WN(TT, wT, NT) {
      const dT = TT.Jh(66, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint8(dT + 0, NT), !0
    }

    function BN(TT, wT, NT) {
      const dT = TT.Jh(67, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint32(dT + 0, NT, !0), !0
    }

    function FN(TT, wT, NT) {
      const dT = TT.Jh(68, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint8(dT + 0, NT), !0
    }

    function RN(TT, wT, NT, dT) {
      const yT = TT.Jh(69, wT, 4 + dT.length);
      if (yT < 0) return !1;
      const rT = TT.view;
      return rT.setUint8(yT + 0, NT), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
    }

    function SN(TT, wT, NT, dT, yT) {
      const rT = TT.Jh(128, wT, 4 + yT.length);
      if (rT < 0) return !1;
      const xT = TT.view;
      return xT.setUint8(rT + 0, NT), xT.setUint16(rT + 2, dT, !0), mN(xT).set(yT, xT.byteOffset + rT + 4), !0
    }

    function AN(TT, wT, NT) {
      const dT = TT.Jh(131, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setInt32(dT + 0, NT, !0), !0
    }

    function DN(TT, wT, NT) {
      const dT = TT.Jh(132, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint32(dT + 0, NT, !0), !0
    }

    function MN(TT, wT, NT) {
      const dT = TT.Jh(133, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint32(dT + 0, NT, !0), !0
    }

    function uN(TT, wT, NT) {
      const dT = TT.Jh(144, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint8(dT + 0, NT), !0
    }

    function fN(TT, wT, NT, dT, yT) {
      const rT = TT.Jh(145, wT, 12);
      if (rT < 0) return !1;
      const xT = TT.view;
      return xT.setInt32(rT + 0, NT, !0), xT.setInt32(rT + 4, dT, !0), xT.setInt32(rT + 8, yT, !0), !0
    }

    function kN(TT, wT, NT, dT) {
      const yT = TT.Jh(256, wT, 4 + dT.length);
      if (yT < 0) return !1;
      const rT = TT.view;
      return rT.setUint16(yT + 0, NT, !0), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
    }

    function XN(TT, wT, NT) {
      const dT = TT.Jh(258, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint8(dT + 0, NT), !0
    }

    function UN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
      const oT = TT.Jh(320, wT, 48 + GT.length);
      if (oT < 0) return !1;
      const VT = TT.view;
      VT.setUint32(oT + 0, NT, !0), VT.setUint16(oT + 4, dT, !0), VT.setUint16(oT + 6, yT, !0), VT.setUint32(oT + 8, rT, !0);
      for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 12 + 8 * hT, xT[hT], !0);
      for (let hT = 0; hT < 3; hT++) VT.setFloat32(oT + 36 + 4 * hT, YT[hT], !0);
      return mN(VT).set(GT, VT.byteOffset + oT + 48), !0
    }

    function lN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
      const oT = TT.Jh(321, wT, 48 + GT.length);
      if (oT < 0) return !1;
      const VT = TT.view;
      VT.setUint32(oT + 0, NT, !0), VT.setInt32(oT + 4, dT, !0), VT.setUint16(oT + 8, yT, !0), VT.setUint16(oT + 10, rT, !0);
      for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 12 + 8 * hT, xT[hT], !0);
      for (let hT = 0; hT < 3; hT++) VT.setFloat32(oT + 36 + 4 * hT, YT[hT], !0);
      return mN(VT).set(GT, VT.byteOffset + oT + 48), !0
    }

    function bN(TT, wT, NT, dT, yT, rT, xT) {
      const YT = TT.Jh(322, wT, 44 + xT.length);
      if (YT < 0) return !1;
      const GT = TT.view;
      GT.setUint32(YT + 0, NT, !0), GT.setUint32(YT + 4, dT, !0);
      for (let oT = 0; oT < 3; oT++) GT.setFloat64(YT + 8 + 8 * oT, yT[oT], !0);
      for (let oT = 0; oT < 3; oT++) GT.setFloat32(YT + 32 + 4 * oT, rT[oT], !0);
      return mN(GT).set(xT, GT.byteOffset + YT + 44), !0
    }

    function gN(TT, wT, NT) {
      const dT = TT.Jh(323, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint32(dT + 0, NT, !0), !0
    }

    function eN(TT, wT, NT, dT, yT, rT) {
      const xT = TT.Jh(324, wT, 32 + rT.length);
      if (xT < 0) return !1;
      const YT = TT.view;
      YT.setUint32(xT + 0, NT, !0), YT.setUint32(xT + 4, dT, !0);
      for (let GT = 0; GT < 3; GT++) YT.setFloat64(xT + 8 + 8 * GT, yT[GT], !0);
      return mN(YT).set(rT, YT.byteOffset + xT + 32), !0
    }

    function LN(TT, wT) {
      return !(TT.Jh(325, wT, 0) < 0)
    }

    function EN(TT, wT, NT, dT, yT, rT) {
      const xT = TT.Jh(384, wT, 16);
      if (xT < 0) return !1;
      const YT = TT.view;
      return YT.setUint32(xT + 0, NT, !0), YT.setUint32(xT + 4, dT, !0), YT.setFloat32(xT + 8, yT, !0), YT.setFloat32(xT + 12, rT, !0), !0
    }

    function iN(TT, wT, NT, dT, yT, rT, xT) {
      const YT = TT.Jh(385, wT, 36 + xT.length);
      if (YT < 0) return !1;
      const GT = TT.view;
      GT.setUint32(YT + 0, NT, !0), GT.setUint32(YT + 4, dT, !0);
      for (let oT = 0; oT < 3; oT++) GT.setFloat64(YT + 8 + 8 * oT, yT[oT], !0);
      return GT.setUint32(YT + 32, rT, !0), mN(GT).set(xT, GT.byteOffset + YT + 36), !0
    }

    function cN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
      const oT = TT.Jh(386, wT, 56 + GT.length);
      if (oT < 0) return !1;
      const VT = TT.view;
      VT.setUint32(oT + 0, NT, !0), VT.setUint8(oT + 4, dT);
      for (let hT = 0; hT < 4; hT++) VT.setFloat32(oT + 8 + 4 * hT, yT[hT], !0);
      for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 24 + 8 * hT, rT[hT], !0);
      return VT.setUint32(oT + 48, xT, !0), VT.setUint32(oT + 52, YT, !0), mN(VT).set(GT, VT.byteOffset + oT + 56), !0
    }

    function KN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
      const oT = TT.Jh(387, wT, 56);
      if (oT < 0) return !1;
      const VT = TT.view;
      VT.setUint32(oT + 0, NT, !0), VT.setUint16(oT + 4, dT, !0), VT.setUint8(oT + 6, yT);
      for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 8 + 8 * hT, rT[hT], !0);
      for (let hT = 0; hT < 2; hT++) VT.setFloat32(oT + 32 + 4 * hT, xT[hT], !0);
      VT.setFloat32(oT + 40, YT, !0);
      for (let hT = 0; hT < 3; hT++) VT.setFloat32(oT + 44 + 4 * hT, GT[hT], !0);
      return !0
    }

    function jN(TT, wT, NT) {
      const dT = TT.Jh(388, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint32(dT + 0, NT, !0), !0
    }

    function PN(TT, wT, NT, dT) {
      const yT = TT.Jh(389, wT, 8);
      if (yT < 0) return !1;
      const rT = TT.view;
      return rT.setInt32(yT + 0, NT, !0), rT.setFloat32(yT + 4, dT, !0), !0
    }

    function qN(TT, wT, NT, dT) {
      const yT = TT.Jh(390, wT, 8);
      if (yT < 0) return !1;
      const rT = TT.view;
      return rT.setInt32(yT + 0, NT, !0), rT.setFloat32(yT + 4, dT, !0), !0
    }

    function zN(TT, wT, NT, dT, yT, rT) {
      const xT = TT.Jh(391, wT, 12);
      if (xT < 0) return !1;
      const YT = TT.view;
      return YT.setFloat32(xT + 0, NT, !0), YT.setFloat32(xT + 4, dT, !0), YT.setUint8(xT + 8, yT), YT.setUint8(xT + 9, rT), !0
    }

    function sN(TT, wT, NT) {
      const dT = TT.Jh(392, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint32(dT + 0, NT, !0), !0
    }

    function aN(TT, wT, NT, dT, yT) {
      const rT = TT.Jh(393, wT, 12);
      if (rT < 0) return !1;
      const xT = TT.view;
      return xT.setUint32(rT + 0, NT, !0), xT.setUint16(rT + 4, dT, !0), xT.setFloat32(rT + 8, yT, !0), !0
    }

    function pN(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT, hT) {
      const mT = TT.Jh(394, wT, 56 + hT.length);
      if (mT < 0) return !1;
      const WT = TT.view;
      WT.setUint32(mT + 0, NT, !0), WT.setUint16(mT + 4, dT, !0), WT.setUint8(mT + 6, yT), WT.setUint8(mT + 7, rT);
      for (let BT = 0; BT < 3; BT++) WT.setFloat64(mT + 8 + 8 * BT, xT[BT], !0);
      WT.setFloat32(mT + 32, YT, !0), WT.setInt32(mT + 36, GT, !0);
      for (let BT = 0; BT < 3; BT++) WT.setFloat32(mT + 40 + 4 * BT, oT[BT], !0);
      return WT.setFloat32(mT + 52, VT, !0), mN(WT).set(hT, WT.byteOffset + mT + 56), !0
    }

    function nN(TT, wT, NT) {
      const dT = TT.Jh(398, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setUint32(dT + 0, NT, !0), !0
    }

    function vN(TT, wT, NT, dT, yT) {
      const rT = TT.Jh(399, wT, 12);
      if (rT < 0) return !1;
      const xT = TT.view;
      return xT.setUint32(rT + 0, NT, !0), xT.setUint32(rT + 4, dT, !0), xT.setFloat32(rT + 8, yT, !0), !0
    }

    function JN(TT, wT, NT) {
      const dT = TT.Jh(448, wT, 4);
      if (dT < 0) return !1;
      return TT.view.setFloat32(dT + 0, NT, !0), !0
    }

    function ON(TT, wT, NT, dT) {
      const yT = TT.Jh(450, wT, 12);
      if (yT < 0) return !1;
      const rT = TT.view;
      for (let xT = 0; xT < 2; xT++) rT.setFloat32(yT + 0 + 4 * xT, NT[xT], !0);
      return rT.setUint8(yT + 8, dT), !0
    }

    function CN(TT, wT, NT, dT) {
      const yT = TT.Jh(452, wT, 8);
      if (yT < 0) return !1;
      const rT = TT.view;
      return rT.setFloat32(yT + 0, NT, !0), rT.setUint8(yT + 4, dT), !0
    }

    function ZN(TT, wT, NT, dT, yT) {
      const rT = TT.Jh(454, wT, 4);
      if (rT < 0) return !1;
      const xT = TT.view;
      return xT.setUint8(rT + 0, NT), xT.setUint8(rT + 1, dT), xT.setUint8(rT + 2, yT), !0
    }

    function IN(TT, wT, NT, dT) {
      const yT = TT.Jh(455, wT, 40);
      if (yT < 0) return !1;
      const rT = TT.view;
      for (let xT = 0; xT < 9; xT++) rT.setInt32(yT + 0 + 4 * xT, NT[xT], !0);
      return rT.setUint32(yT + 36, dT, !0), !0
    }

    function tN(TT, wT, NT, dT) {
      const yT = TT.Jh(456, wT, 8);
      if (yT < 0) return !1;
      const rT = TT.view;
      return rT.setFloat32(yT + 0, NT, !0), rT.setUint8(yT + 4, dT), !0
    }

    function QN(TT, wT, NT, dT, yT) {
      const rT = TT.Jh(457, wT, 16);
      if (rT < 0) return !1;
      const xT = TT.view;
      for (let YT = 0; YT < 3; YT++) xT.setInt32(rT + 0 + 4 * YT, NT[YT], !0);
      for (let YT = 0; YT < 3; YT++) xT.setInt8(rT + 12 + 1 * YT, dT[YT]);
      return xT.setUint8(rT + 15, yT), !0
    }

    function HN(TT, wT, NT, dT) {
      const yT = TT.Jh(458, wT, 16);
      if (yT < 0) return !1;
      const rT = TT.view;
      for (let xT = 0; xT < 3; xT++) rT.setFloat32(yT + 0 + 4 * xT, NT[xT], !0);
      return rT.setFloat32(yT + 12, dT, !0), !0
    }

    function Td(TT, wT, NT, dT) {
      const yT = TT.Jh(530, wT, 4 + dT.length);
      if (yT < 0) return !1;
      const rT = TT.view;
      return rT.setUint8(yT + 0, NT), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
    }

    function wd(TT, wT, NT, dT, yT, rT) {
      const xT = TT.Jh(531, wT, 12 + rT.length);
      if (xT < 0) return !1;
      const YT = TT.view;
      return YT.setFloat32(xT + 0, NT, !0), YT.setFloat32(xT + 4, dT, !0), YT.setUint32(xT + 8, yT, !0), mN(YT).set(rT, YT.byteOffset + xT + 12), !0
    }

    function Nd(TT, wT, NT, dT, yT, rT) {
      const xT = TT.Jh(532, wT, 12 + rT.length);
      if (xT < 0) return !1;
      const YT = TT.view;
      return YT.setInt32(xT + 0, NT, !0), YT.setInt32(xT + 4, dT, !0), YT.setUint32(xT + 8, yT, !0), mN(YT).set(rT, YT.byteOffset + xT + 12), !0
    }

    function dd(TT, wT, NT, dT, yT) {
      const rT = TT.Jh(533, wT, 8 + yT.length);
      if (rT < 0) return !1;
      const xT = TT.view;
      return xT.setInt32(rT + 0, NT, !0), xT.setInt32(rT + 4, dT, !0), mN(xT).set(yT, xT.byteOffset + rT + 8), !0
    }

    function yd(TT, wT) {
      return !(TT.Jh(576, wT, 0) < 0)
    }

    function rd(TT, wT, NT, dT, yT, rT) {
      const xT = TT.Jh(577, wT, 36 + rT.length);
      if (xT < 0) return !1;
      const YT = TT.view;
      YT.setUint8(xT + 0, NT);
      for (let GT = 0; GT < 16; GT++) YT.setUint8(xT + 4 + 1 * GT, dT[GT]);
      for (let GT = 0; GT < 16; GT++) YT.setUint8(xT + 20 + 1 * GT, yT[GT]);
      return mN(YT).set(rT, YT.byteOffset + xT + 36), !0
    }

    function xd(TT, wT, NT, dT) {
      const yT = TT.Jh(578, wT, 4 + dT.length);
      if (yT < 0) return !1;
      const rT = TT.view;
      return rT.setUint8(yT + 0, NT), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
    }

    function Yd(TT, wT, NT, dT, yT, rT, xT, YT) {
      const GT = TT.Jh(579, wT, 36);
      if (GT < 0) return !1;
      const oT = TT.view;
      return oT.setFloat64(GT + 0, NT, !0), oT.setFloat64(GT + 8, dT, !0), oT.setFloat64(GT + 16, yT, !0), oT.setFloat64(GT + 24, rT, !0), oT.setUint16(GT + 32, xT, !0), oT.setUint8(GT + 34, YT), !0
    }
    class Gd {
      constructor(TT, wT) {
        this.core = TT, this.afterCall = wT
      }
      canModify(TT, wT, NT) {
        const dT = this.core.eTT(TT, wT, NT);
        return this.afterCall(), dT
      }
      terrainBlocked(TT, wT, NT, dT, yT) {
        const rT = this.core.OwT(TT, wT, NT, dT, yT);
        return this.afterCall(), rT
      }
      fm(TT, wT, NT, dT) {
        const yT = this.core.WF(TT, wT, NT, dT);
        return this.afterCall(), yT
      }
      blockData(TT, wT, NT) {
        const dT = this.core.o_(TT, wT, NT);
        return this.afterCall(), dT
      }
      cameraSweep(TT, wT, NT, dT, yT, rT, xT) {
        const YT = this.core.gTT(TT, wT, NT, dT, yT, rT, xT);
        return this.afterCall(), YT
      }
      hasServerTarget(TT) {
        const wT = this.core.ITT(TT);
        return this.afterCall(), wT
      }
      entityInteractable(TT) {
        const wT = this.core.vTT(TT);
        return this.afterCall(), wT
      }
      entityCrouching(TT) {
        const wT = this.core.aTT(TT);
        return this.afterCall(), wT
      }
      entityDrawn(TT) {
        const wT = this.core.pTT(TT);
        return this.afterCall(), wT
      }
      predictServerPosition(TT, wT, NT, dT) {
        const yT = this.core.WwT(TT, wT, NT, dT);
        return this.afterCall(), yT
      }
      setOtherEntitySetting(TT, wT, NT) {
        const dT = this.core.KwT(TT, wT, NT);
        return this.afterCall(), dT
      }
      entityInfoBatch(TT) {
        const wT = this.core.nTT(TT);
        return this.afterCall(), wT
      }
      entityName(TT) {
        const wT = this.core.y_(TT);
        return this.afterCall(), wT
      }
      hasEffect(TT, wT) {
        const NT = this.core.x_(TT, wT);
        return this.afterCall(), NT
      }
      scratchPtr() {
        const TT = this.core.UwT();
        return this.afterCall(), TT
      }
      invSwap(TT, wT) {
        const NT = this.core.NwT(TT, wT);
        return this.afterCall(), NT
      }
      invMove(TT, wT, NT) {
        const dT = this.core.HTT(TT, wT, NT);
        return this.afterCall(), dT
      }
      invQuickMove(TT, wT, NT, dT) {
        const yT = this.core.TwT(TT, wT, NT, dT);
        return this.afterCall(), yT
      }
      invRemove(TT, wT, NT) {
        const dT = this.core.wwT(TT, wT, NT);
        return this.afterCall(), dT
      }
      invEnchant(TT, wT, NT, dT, yT) {
        const rT = this.core.QTT(TT, wT, NT, dT, yT);
        return this.afterCall(), rT
      }
      craft(TT, wT, NT) {
        const dT = this.core.craft(TT, wT, NT);
        return this.afterCall(), dT
      }
      salvage(TT, wT, NT) {
        const dT = this.core.salvage(TT, wT, NT);
        return this.afterCall(), dT
      }
      selectSlot(TT) {
        const wT = this.core.bwT(TT);
        return this.afterCall(), wT
      }
      closeChest() {
        const TT = this.core.LTT();
        return this.afterCall(), TT
      }
      itemAttributesBatch(TT) {
        const wT = this.core.dwT(TT);
        return this.afterCall(), wT
      }
      itemNames() {
        const TT = this.core.Qv();
        return this.afterCall(), TT
      }
      blockProps() {
        const TT = this.core.bTT();
        return this.afterCall(), TT
      }
      itemProps() {
        const TT = this.core.rwT();
        return this.afterCall(), TT
      }
      salvageRecipe(TT) {
        const wT = this.core.XwT(TT);
        return this.afterCall(), wT
      }
      craftingView(TT, wT, NT) {
        const dT = this.core.KTT(TT, wT, NT);
        return this.afterCall(), dT
      }
      directorView() {
        const TT = this.core.zTT();
        return this.afterCall(), TT
      }
      directorDefaultPose() {
        const TT = this.core.jTT();
        return this.afterCall(), TT
      }
      directorEntity(TT) {
        const wT = this.core.PTT(TT);
        return this.afterCall(), wT
      }
      directorPose(TT, wT, NT, dT, yT, rT) {
        const xT = this.core.qTT(TT, wT, NT, dT, yT, rT);
        return this.afterCall(), xT
      }
      passTimings(TT) {
        const wT = this.core.owT(TT);
        return this.afterCall(), wT
      }
      drawCensus() {
        const TT = this.core.sTT();
        return this.afterCall(), TT
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);