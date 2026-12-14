export const id = 329;
export const ids = [329];
export const modules = {
  43147: (YY, QY, bY) => {
    bY.d(QY, {
      Ac: () => nQ,
      Ad: () => LY,
      B: () => nY,
      Bb: () => Qb,
      Bc: () => NY,
      Bg: () => nb,
      Ce: () => Ab,
      D: () => aQ,
      Dc: () => MY,
      Df: () => cb,
      Dg: () => fb,
      Eb: () => CQ,
      Ed: () => iY,
      F: () => fY,
      Fd: () => zY,
      Gb: () => BQ,
      Ge: () => sb,
      Gf: () => jb,
      Hc: () => XQ,
      Hg: () => ob,
      I: () => HQ,
      Ic: () => lQ,
      If: () => vl,
      Jb: () => HY,
      Jd: () => OY,
      Je: () => Cb,
      Lc: () => ZQ,
      Ld: () => uY,
      Le: () => Xb,
      Lf: () => Yl,
      M: () => cY,
      Mb: () => KY,
      Mf: () => bl,
      Nd: () => oQ,
      O: () => wY,
      Ob: () => eQ,
      Od: () => VY,
      Oe: () => Mb,
      Of: () => kb,
      P: () => hY,
      Pc: () => jY,
      Pd: () => pY,
      Pe: () => zb,
      Rd: () => xQ,
      Rf: () => Ql,
      S: () => IQ,
      Sb: () => RY,
      Se: () => ub,
      Tc: () => yQ,
      Vb: () => Yb,
      Vd: () => MQ,
      Vf: () => ll,
      W: () => CY,
      Wb: () => dY,
      We: () => ib,
      Xb: () => JY,
      Xc: () => VQ,
      Z: () => sY,
      Zd: () => UY,
      Zf: () => Tb,
      _b: () => SY,
      _c: () => bQ,
      _e: () => Sb,
      ae: () => fQ,
      ag: () => Lb,
      bb: () => Bl,
      bc: () => QQ,
      bd: () => rY,
      bg: () => xb,
      cb: () => kQ,
      cf: () => gb,
      cg: () => Rb,
      db: () => TY,
      de: () => TQ,
      df: () => Eb,
      e: () => vY,
      ee: () => UQ,
      f: () => qY,
      fc: () => FQ,
      fd: () => GY,
      ff: () => db,
      g: () => mY,
      gd: () => lY,
      gg: () => Wb,
      hb: () => SQ,
      hf: () => Ib,
      ib: () => JQ,
      ic: () => aY,
      ie: () => YQ,
      je: () => kY,
      jg: () => tb,
      k: () => WY,
      kd: () => PY,
      lb: () => XY,
      lf: () => Nb,
      mb: () => RQ,
      mc: () => gY,
      ne: () => IY,
      ng: () => Db,
      o: () => yb,
      ob: () => tY,
      od: () => qQ,
      oe: () => AY,
      of: () => Ub,
      p: () => Bb,
      pc: () => vQ,
      pd: () => xY,
      pe: () => ZY,
      qe: () => Vb,
      qg: () => Fb,
      rc: () => eY,
      rf: () => ql,
      rg: () => Ob,
      s: () => BY,
      sb: () => lb,
      sc: () => DY,
      td: () => FY,
      tf: () => Pb,
      ub: () => Hb,
      ud: () => oY,
      ue: () => Hl,
      ug: () => mb,
      v: () => NQ,
      vb: () => EY,
      vc: () => pQ,
      vg: () => Gb,
      wg: () => ab,
      xc: () => yY,
      xf: () => hb,
      xg: () => eb,
      y: () => sQ,
      yb: () => bb,
      yd: () => vb,
      ye: () => Jb,
      yf: () => rb,
      zd: () => qb,
      ze: () => Kb,
      zf: () => wb
    });
    const lY = -2147483648,
      HY = 12,
      vY = 12,
      qY = 4095,
      BY = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      VY = {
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
      yY = {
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
      pY = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      ZY = {
        Alive: 16
      },
      fY = 32,
      CY = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      oY = {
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
      FY = 4294967295,
      xY = 0,
      KY = 4294967295,
      eY = 4,
      DY = 123,
      GY = -2147483648,
      AY = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      LY = 51,
      mY = 5,
      PY = 4294967295,
      rY = 4294967295,
      jY = 128,
      cY = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      hY = 16,
      wY = 255,
      dY = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      gY = {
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
      zY = {
        Hotbar: 256,
        Drop: 257
      },
      iY = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      uY = {
        Rate: 0,
        Gyro: 1
      },
      OY = {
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
      WY = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      tY = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      EY = {
        LookPointed: 1,
        Held: 2
      },
      UY = 3,
      NY = {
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
      IY = {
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
      sY = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      nY = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      MY = {
        Stackable: 1
      },
      aY = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      XY = {
        Detail: 1,
        RoomForOne: 2
      },
      TY = {
        HaveIngredients: 1,
        Listed: 2
      },
      RY = {
        HasOpts: 1
      },
      SY = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      JY = {
        Up: 1,
        Down: 2
      },
      kY = {
        TwoD: 1,
        Loop: 2
      },
      YQ = {
        StopAfter: 1
      },
      QQ = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      bQ = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      lQ = 255,
      HQ = 65535,
      vQ = 255,
      qQ = 65535,
      BQ = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      VQ = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      yQ = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      pQ = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      ZQ = 4294967295,
      fQ = 4294967295,
      CQ = 255,
      oQ = {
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
      FQ = {
        critical: 123
      },
      xQ = 4294967295,
      KQ = {
        BYTES: 4,
        AZ: (YY, QY) => YY.getUint32(QY + 0, !0)
      },
      eQ = {
        BYTES: 12,
        serverId: (YY, QY) => YY.getInt32(QY + 0, !0),
        index: (YY, QY) => YY.getUint32(QY + 4, !0),
        kind: (YY, QY) => YY.getUint16(QY + 8, !0)
      },
      DQ = {
        BYTES: 20,
        pos: (YY, QY, bY) => YY.getInt32(QY + 0 + 4 * bY, !0),
        actual: (YY, QY) => YY.getUint32(QY + 12, !0),
        dataLen: (YY, QY) => YY.getUint32(QY + 16, !0)
      },
      GQ = {
        BYTES: 20,
        what: (YY, QY) => YY.getUint8(QY + 0),
        value: (YY, QY) => YY.getInt16(QY + 2, !0),
        pos: (YY, QY, bY) => YY.getInt32(QY + 4 + 4 * bY, !0),
        block: (YY, QY) => YY.getUint32(QY + 16, !0)
      },
      AQ = {
        BYTES: 4,
        item: (YY, QY) => YY.getUint16(QY + 0, !0),
        slot: (YY, QY) => YY.getUint8(QY + 2)
      },
      LQ = {
        BYTES: 16,
        target: (YY, QY) => YY.getInt32(QY + 0, !0),
        damage: (YY, QY) => YY.getFloat32(QY + 4, !0),
        distance: (YY, QY) => YY.getFloat32(QY + 8, !0),
        crit: (YY, QY) => YY.getUint8(QY + 12)
      },
      mQ = {
        BYTES: 4,
        slot: (YY, QY) => YY.getUint16(QY + 0, !0)
      },
      PQ = {
        BYTES: 20,
        what: (YY, QY) => YY.getUint8(QY + 0),
        value: (YY, QY) => YY.getInt16(QY + 2, !0),
        pos: (YY, QY, bY) => YY.getInt32(QY + 4 + 4 * bY, !0),
        block: (YY, QY) => YY.getUint32(QY + 16, !0)
      },
      rQ = {
        BYTES: 12,
        serverId: (YY, QY) => YY.getInt32(QY + 0, !0),
        index: (YY, QY) => YY.getUint32(QY + 4, !0),
        what: (YY, QY) => YY.getUint16(QY + 8, !0)
      },
      jQ = {
        BYTES: 24,
        cx: (YY, QY) => YY.getInt32(QY + 0, !0),
        cy: (YY, QY) => YY.getInt32(QY + 4, !0),
        cz: (YY, QY) => YY.getInt32(QY + 8, !0),
        slot: (YY, QY) => YY.getUint32(QY + 12, !0),
        generation: (YY, QY) => YY.getUint32(QY + 16, !0),
        flags: (YY, QY) => YY.getUint32(QY + 20, !0)
      },
      cQ = {
        BYTES: 44,
        pos: (YY, QY, bY) => YY.getFloat64(QY + 0 + 8 * bY, !0),
        sound: (YY, QY) => YY.getUint16(QY + 24, !0),
        flags: (YY, QY) => YY.getUint16(QY + 26, !0),
        handle: (YY, QY) => YY.getUint32(QY + 28, !0),
        volume: (YY, QY) => YY.getFloat32(QY + 32, !0),
        rate: (YY, QY) => YY.getFloat32(QY + 36, !0),
        refDist: (YY, QY) => YY.getFloat32(QY + 40, !0)
      },
      hQ = {
        BYTES: 28,
        pos: (YY, QY, bY) => YY.getFloat64(QY + 0 + 8 * bY, !0),
        handle: (YY, QY) => YY.getUint32(QY + 24, !0)
      },
      wQ = {
        BYTES: 16,
        handle: (YY, QY) => YY.getUint32(QY + 0, !0),
        volume: (YY, QY) => YY.getFloat32(QY + 4, !0),
        rate: (YY, QY) => YY.getFloat32(QY + 8, !0),
        refDist: (YY, QY) => YY.getFloat32(QY + 12, !0)
      },
      dQ = {
        BYTES: 12,
        handle: (YY, QY) => YY.getUint32(QY + 0, !0),
        to: (YY, QY) => YY.getFloat32(QY + 4, !0),
        ms: (YY, QY) => YY.getUint16(QY + 8, !0),
        flags: (YY, QY) => YY.getUint16(QY + 10, !0)
      },
      gQ = {
        BYTES: 4,
        handle: (YY, QY) => YY.getUint32(QY + 0, !0)
      },
      zQ = {
        BYTES: 8,
        reason: (YY, QY) => YY.getUint8(QY + 0),
        code: (YY, QY) => YY.getUint8(QY + 1),
        version: (YY, QY) => YY.getUint32(QY + 4, !0)
      },
      iQ = {
        BYTES: 4,
        key: (YY, QY) => YY.getUint8(QY + 0),
        tag: (YY, QY) => YY.getUint8(QY + 1)
      },
      uQ = {
        BYTES: 16,
        save: (YY, QY) => YY.getUint32(QY + 0, !0),
        index: (YY, QY) => YY.getUint32(QY + 4, !0),
        ptr: (YY, QY) => YY.getUint32(QY + 8, !0),
        len: (YY, QY) => YY.getUint32(QY + 12, !0)
      },
      OQ = {
        BYTES: 16,
        save: (YY, QY) => YY.getUint32(QY + 0, !0),
        kind: (YY, QY) => YY.getUint8(QY + 4),
        parts: (YY, QY) => YY.getUint32(QY + 8, !0),
        bytes: (YY, QY) => YY.getUint32(QY + 12, !0)
      },
      WQ = {
        BYTES: 4,
        totalTicks: (YY, QY) => YY.getUint32(QY + 0, !0)
      },
      tQ = {
        BYTES: 24,
        what: (YY, QY) => YY.getUint8(QY + 0),
        int: (YY, QY) => YY.getInt32(QY + 4, !0),
        x: (YY, QY) => YY.getFloat64(QY + 8, !0),
        y: (YY, QY) => YY.getFloat64(QY + 16, !0)
      },
      EQ = {
        BYTES: 8,
        what: (YY, QY) => YY.getUint8(QY + 0),
        kind: (YY, QY) => YY.getUint8(QY + 1),
        save: (YY, QY) => YY.getUint32(QY + 4, !0)
      },
      UQ = {
        BYTES: 4,
        vB: (YY, QY) => YY.getUint16(QY + 0, !0)
      },
      NQ = {
        BYTES: 360,
        eye: (YY, QY, bY) => YY.getFloat64(QY + 0 + 8 * bY, !0),
        localPos: (YY, QY, bY) => YY.getFloat64(QY + 24 + 8 * bY, !0),
        ZbY: (YY, QY, bY) => YY.getFloat64(QY + 48 + 8 * bY, !0),
        viewProj: (YY, QY, bY) => YY.getFloat32(QY + 72 + 4 * bY, !0),
        origin: (YY, QY, bY) => YY.getInt32(QY + 136 + 4 * bY, !0),
        heading: (YY, QY) => YY.getFloat32(QY + 148, !0),
        pitch: (YY, QY) => YY.getFloat32(QY + 152, !0),
        tanHalfFovX: (YY, QY) => YY.getFloat32(QY + 156, !0),
        tanHalfFovY: (YY, QY) => YY.getFloat32(QY + 160, !0),
        viewportCss: (YY, QY, bY) => YY.getFloat32(QY + 164 + 4 * bY, !0),
        localVel: (YY, QY, bY) => YY.getFloat32(QY + 172 + 4 * bY, !0),
        actionDir: (YY, QY, bY) => YY.getFloat32(QY + 184 + 4 * bY, !0),
        localId: (YY, QY) => YY.getInt32(QY + 196, !0),
        playerFlags: (YY, QY) => YY.getUint32(QY + 200, !0),
        targetBlock: (YY, QY, bY) => YY.getInt32(QY + 204 + 4 * bY, !0),
        targetAdjacent: (YY, QY, bY) => YY.getInt32(QY + 216 + 4 * bY, !0),
        targetBlockId: (YY, QY) => YY.getUint32(QY + 228, !0),
        targetNormal: (YY, QY, bY) => YY.getInt8(QY + 232 + 1 * bY),
        targetFlags: (YY, QY) => YY.getUint8(QY + 235),
        pickedEntity: (YY, QY) => YY.getInt32(QY + 236, !0),
        breakingPos: (YY, QY, bY) => YY.getInt32(QY + 240 + 4 * bY, !0),
        breakingProgress: (YY, QY) => YY.getFloat32(QY + 252, !0),
        Um: (YY, QY) => YY.getUint16(QY + 256, !0),
        selectedSlot: (YY, QY) => YY.getUint8(QY + 258),
        heldFlags: (YY, QY) => YY.getUint8(QY + 259),
        heldAttrVersion: (YY, QY) => YY.getUint32(QY + 260, !0),
        inventoryVersion: (YY, QY) => YY.getUint32(QY + 264, !0),
        effectsVersion: (YY, QY) => YY.getUint32(QY + 268, !0),
        entitiesVersion: (YY, QY) => YY.getUint32(QY + 272, !0),
        entRenderPtr: (YY, QY) => YY.getUint32(QY + 276, !0),
        entCapacity: (YY, QY) => YY.getUint32(QY + 280, !0),
        frameMs: (YY, QY) => YY.getFloat32(QY + 284, !0),
        fps: (YY, QY) => YY.getFloat32(QY + 288, !0),
        entVisPtr: (YY, QY) => YY.getUint32(QY + 292, !0),
        momentumFrac: (YY, QY) => YY.getFloat32(QY + 296, !0),
        chunkSlotsPtr: (YY, QY) => YY.getUint32(QY + 300, !0),
        chunkSlotsLen: (YY, QY) => YY.getUint32(QY + 304, !0),
        walkThroughPtr: (YY, QY) => YY.getUint32(QY + 308, !0),
        walkThroughLen: (YY, QY) => YY.getUint32(QY + 312, !0),
        audioViewPtr: (YY, QY) => YY.getUint32(QY + 316, !0),
        inventoryViewPtr: (YY, QY) => YY.getUint32(QY + 320, !0),
        eventOverflowGen: (YY, QY) => YY.getUint32(QY + 324, !0),
        eventOverflowMask: (YY, QY) => YY.getUint32(QY + 328, !0),
        promptEntity: (YY, QY) => YY.getInt32(QY + 332, !0),
        replayViewPtr: (YY, QY) => YY.getUint32(QY + 336, !0),
        slotIcon: (YY, QY) => YY.getUint32(QY + 340, !0),
        localDeaths: (YY, QY) => YY.getUint32(QY + 344, !0),
        cameraFar: (YY, QY) => YY.getFloat32(QY + 348, !0),
        gliderBoostFuel: (YY, QY) => YY.getUint32(QY + 352, !0),
        interactLabel: (YY, QY) => YY.getUint16(QY + 356, !0),
        interactIcon: (YY, QY) => YY.getUint16(QY + 358, !0)
      },
      IQ = {
        BYTES: 16,
        voxelsPtr: (YY, QY) => YY.getUint32(QY + 0, !0),
        version: (YY, QY) => YY.getUint32(QY + 4, !0),
        generation: (YY, QY) => YY.getUint32(QY + 8, !0),
        held: (YY, QY) => YY.getUint32(QY + 12, !0)
      },
      sQ = {
        BYTES: 64,
        listener: (YY, QY, bY) => YY.getFloat64(QY + 0 + 8 * bY, !0),
        forward: (YY, QY, bY) => YY.getFloat32(QY + 24 + 4 * bY, !0),
        up: (YY, QY, bY) => YY.getFloat32(QY + 36 + 4 * bY, !0),
        dropped: (YY, QY) => YY.getUint32(QY + 48, !0),
        unfollowed: (YY, QY) => YY.getUint32(QY + 52, !0),
        underwater: (YY, QY) => YY.getUint32(QY + 56, !0),
        waterNear: (YY, QY) => YY.getUint32(QY + 60, !0)
      },
      nQ = {
        BYTES: 8,
        item: (YY, QY) => YY.getUint16(QY + 0, !0),
        amount: (YY, QY) => YY.getUint16(QY + 2, !0),
        attrVersion: (YY, QY) => YY.getUint32(QY + 4, !0)
      },
      MQ = {
        BYTES: 76,
        version: (YY, QY) => YY.getUint32(QY + 0, !0),
        state: (YY, QY) => YY.getUint8(QY + 4),
        cameraMode: (YY, QY) => YY.getUint8(QY + 5),
        AZ: (YY, QY) => YY.getUint32(QY + 8, !0),
        totalTicks: (YY, QY) => YY.getUint32(QY + 12, !0),
        speed: (YY, QY) => YY.getFloat32(QY + 16, !0),
        markIn: (YY, QY) => YY.getUint32(QY + 20, !0),
        markOut: (YY, QY) => YY.getUint32(QY + 24, !0),
        editVersion: (YY, QY) => YY.getUint32(QY + 28, !0),
        drops: (YY, QY, bY) => YY.getUint32(QY + 32 + 4 * bY, !0)
      },
      aQ = {
        BYTES: 6,
        flags: (YY, QY) => YY.getUint8(QY + 0),
        harvestType: (YY, QY) => YY.getUint8(QY + 1),
        harvestLevel: (YY, QY) => YY.getUint8(QY + 2),
        attachedTop: (YY, QY) => YY.getUint16(QY + 4, !0)
      },
      XQ = {
        BYTES: 3,
        flags: (YY, QY) => YY.getUint8(QY + 0),
        harvests: (YY, QY) => YY.getUint8(QY + 1),
        level: (YY, QY) => YY.getUint8(QY + 2)
      },
      TQ = {
        BYTES: 12,
        item: (YY, QY) => YY.getUint32(QY + 0, !0),
        amount: (YY, QY) => YY.getFloat64(QY + 4, !0)
      },
      RQ = {
        BYTES: 16,
        recipes: (YY, QY) => YY.getUint32(QY + 0, !0),
        ingredients: (YY, QY) => YY.getUint32(QY + 4, !0),
        craftAllTimes: (YY, QY) => YY.getUint32(QY + 8, !0),
        flags: (YY, QY) => YY.getUint32(QY + 12, !0)
      },
      SQ = {
        BYTES: 10,
        item: (YY, QY) => YY.getUint16(QY + 0, !0),
        recipe: (YY, QY) => YY.getUint16(QY + 2, !0),
        produces: (YY, QY) => YY.getUint16(QY + 4, !0),
        requires: (YY, QY) => YY.getUint16(QY + 6, !0),
        flags: (YY, QY) => YY.getUint8(QY + 8)
      },
      JQ = {
        BYTES: 4,
        amount: (YY, QY) => YY.getUint16(QY + 0, !0),
        items: (YY, QY) => YY.getUint16(QY + 2, !0)
      },
      kQ = {
        BYTES: 8,
        amount: (YY, QY) => YY.getUint32(QY + 0, !0),
        item: (YY, QY) => YY.getUint16(QY + 4, !0),
        from: (YY, QY) => YY.getUint16(QY + 6, !0)
      },
      Yb = {
        BYTES: 16,
        serverId: (YY, QY) => YY.getInt32(QY + 0, !0),
        len: (YY, QY) => YY.getUint32(QY + 4, !0),
        kind: (YY, QY) => YY.getUint16(QY + 8, !0),
        variation: (YY, QY) => YY.getUint16(QY + 10, !0),
        pose: (YY, QY) => YY.getUint8(QY + 12),
        meta: (YY, QY) => YY.getUint8(QY + 13),
        mesh: (YY, QY) => YY.getUint8(QY + 14),
        flags: (YY, QY) => YY.getUint8(QY + 15)
      },
      Qb = {
        BYTES: 104,
        terrainOpaque: (YY, QY) => YY.getUint32(QY + 0, !0),
        terrainTransparent: (YY, QY) => YY.getUint32(QY + 4, !0),
        terrainPack: (YY, QY) => YY.getUint32(QY + 8, !0),
        earthSky: (YY, QY) => YY.getUint32(QY + 12, !0),
        skyMeshes: (YY, QY) => YY.getUint32(QY + 16, !0),
        regular: (YY, QY) => YY.getUint32(QY + 20, !0),
        thin: (YY, QY) => YY.getUint32(QY + 24, !0),
        line: (YY, QY) => YY.getUint32(QY + 28, !0),
        text: (YY, QY) => YY.getUint32(QY + 32, !0),
        particles: (YY, QY) => YY.getUint32(QY + 36, !0),
        terrainParts: (YY, QY) => YY.getUint32(QY + 40, !0),
        terrainCompiling: (YY, QY) => YY.getUint32(QY + 44, !0),
        ringCopiesMax: (YY, QY) => YY.getUint32(QY + 48, !0),
        ringBusyWrites: (YY, QY) => YY.getUint32(QY + 52, !0),
        glCalls: (YY, QY) => YY.getUint32(QY + 56, !0),
        glDraws: (YY, QY) => YY.getUint32(QY + 60, !0),
        glBufferBinds: (YY, QY) => YY.getUint32(QY + 64, !0),
        glRangeBinds: (YY, QY) => YY.getUint32(QY + 68, !0),
        glAttributes: (YY, QY) => YY.getUint32(QY + 72, !0),
        glUniforms: (YY, QY) => YY.getUint32(QY + 76, !0),
        glBufferWrites: (YY, QY) => YY.getUint32(QY + 80, !0),
        glBufferBytes: (YY, QY) => YY.getUint32(QY + 84, !0),
        glTextureUploads: (YY, QY) => YY.getUint32(QY + 88, !0),
        glTextureBytes: (YY, QY) => YY.getUint32(QY + 92, !0),
        glPrograms: (YY, QY) => YY.getUint32(QY + 96, !0),
        glTextureBinds: (YY, QY) => YY.getUint32(QY + 100, !0)
      },
      bb = {
        BYTES: 16,
        fov: (YY, QY) => YY.getFloat32(QY + 0, !0),
        baseFov: (YY, QY) => YY.getFloat32(QY + 4, !0),
        aspect: (YY, QY) => YY.getFloat32(QY + 8, !0),
        bodyHeading: (YY, QY) => YY.getFloat32(QY + 12, !0)
      },
      lb = {
        BYTES: 32,
        eye: (YY, QY, bY) => YY.getFloat64(QY + 0 + 8 * bY, !0),
        heading: (YY, QY) => YY.getFloat32(QY + 24, !0),
        pitch: (YY, QY) => YY.getFloat32(QY + 28, !0)
      },
      Hb = {
        BYTES: 48,
        feet: (YY, QY, bY) => YY.getFloat64(QY + 0 + 8 * bY, !0),
        eyeHeight: (YY, QY) => YY.getFloat32(QY + 24, !0),
        heading: (YY, QY) => YY.getFloat32(QY + 28, !0),
        headingIsDrawn: (YY, QY) => YY.getUint32(QY + 32, !0),
        pitch: (YY, QY) => YY.getFloat32(QY + 36, !0),
        lookHeading: (YY, QY) => YY.getFloat32(QY + 40, !0),
        armourWorn: (YY, QY) => YY.getUint32(QY + 44, !0)
      },
      vb = 32,
      qb = 63,
      Bb = {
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

    function Vb(YY, QY, bY, lY, HY) {
      var vY, qY, BY, VY, yY, pY, ZY, fY, CY, oY, FY, xY, KY, eY, DY, GY, AY, LY, mY, PY, rY, jY, cY, hY, wY;
      switch (YY) {
        case 32:
          return 4 === lY && (null === (vY = HY.tickEnd) || void 0 === vY || vY.call(HY, KQ.AZ(QY, bY)), !0);
        case 33:
          return 12 === lY && (null === (qY = HY.entitySpawned) || void 0 === qY || qY.call(HY, eQ.serverId(QY, bY), eQ.index(QY, bY), eQ.kind(QY, bY)), !0);
        case 34:
          return 12 === lY && (null === (BY = HY.entityDespawned) || void 0 === BY || BY.call(HY, eQ.serverId(QY, bY), eQ.index(QY, bY), eQ.kind(QY, bY)), !0);
        case 39:
          return !(lY < 20) && (null === (VY = HY.changeBlockFail) || void 0 === VY || VY.call(HY, DQ.pos(QY, bY, 0), DQ.pos(QY, bY, 1), DQ.pos(QY, bY, 2), DQ.actual(QY, bY), DQ.dataLen(QY, bY), bY + 20, lY - 20), !0);
        case 46:
          return 0 === lY && (null === (yY = HY.changeBlockFailEnd) || void 0 === yY || yY.call(HY), !0);
        case 48:
          return 20 === lY && (null === (pY = HY.inventoryEvent) || void 0 === pY || pY.call(HY, GQ.what(QY, bY), GQ.value(QY, bY), GQ.pos(QY, bY, 0), GQ.pos(QY, bY, 1), GQ.pos(QY, bY, 2), GQ.block(QY, bY)), !0);
        case 49:
          return 4 === lY && (null === (ZY = HY.heldItemChanged) || void 0 === ZY || ZY.call(HY, AQ.item(QY, bY), AQ.slot(QY, bY)), !0);
        case 50:
          return 16 === lY && (null === (fY = HY.shotDamage) || void 0 === fY || fY.call(HY, LQ.target(QY, bY), LQ.damage(QY, bY), LQ.distance(QY, bY), LQ.crit(QY, bY)), !0);
        case 51:
          return !(lY < 4) && (null === (CY = HY.enchantOffer) || void 0 === CY || CY.call(HY, mQ.slot(QY, bY), bY + 4, lY - 4), !0);
        case 52:
          return !(lY < 20) && (null === (oY = HY.uiEvent) || void 0 === oY || oY.call(HY, PQ.what(QY, bY), PQ.value(QY, bY), PQ.pos(QY, bY, 0), PQ.pos(QY, bY, 1), PQ.pos(QY, bY, 2), PQ.block(QY, bY), bY + 20, lY - 20), !0);
        case 53:
          return 12 === lY && (null === (FY = HY.entityInfoChanged) || void 0 === FY || FY.call(HY, rQ.serverId(QY, bY), rQ.index(QY, bY), rQ.what(QY, bY)), !0);
        case 55:
          return 24 === lY && (null === (xY = HY.chunkSlot) || void 0 === xY || xY.call(HY, jQ.cx(QY, bY), jQ.cy(QY, bY), jQ.cz(QY, bY), jQ.slot(QY, bY), jQ.generation(QY, bY), jQ.flags(QY, bY)), !0);
        case 40:
          return 44 === lY && (null === (KY = HY.playSound) || void 0 === KY || KY.call(HY, cQ.pos(QY, bY, 0), cQ.pos(QY, bY, 1), cQ.pos(QY, bY, 2), cQ.sound(QY, bY), cQ.flags(QY, bY), cQ.handle(QY, bY), cQ.volume(QY, bY), cQ.rate(QY, bY), cQ.refDist(QY, bY)), !0);
        case 41:
          return 28 === lY && (null === (eY = HY.soundPos) || void 0 === eY || eY.call(HY, hQ.pos(QY, bY, 0), hQ.pos(QY, bY, 1), hQ.pos(QY, bY, 2), hQ.handle(QY, bY)), !0);
        case 42:
          return 16 === lY && (null === (DY = HY.soundSet) || void 0 === DY || DY.call(HY, wQ.handle(QY, bY), wQ.volume(QY, bY), wQ.rate(QY, bY), wQ.refDist(QY, bY)), !0);
        case 43:
          return 12 === lY && (null === (GY = HY.soundFade) || void 0 === GY || GY.call(HY, dQ.handle(QY, bY), dQ.to(QY, bY), dQ.ms(QY, bY), dQ.flags(QY, bY)), !0);
        case 44:
          return 4 === lY && (null === (AY = HY.soundStop) || void 0 === AY || AY.call(HY, gQ.handle(QY, bY)), !0);
        case 45:
          return 0 === lY && (null === (LY = HY.soundReset) || void 0 === LY || LY.call(HY), !0);
        case 56:
          return 8 === lY && (null === (mY = HY.replayFailed) || void 0 === mY || mY.call(HY, zQ.reason(QY, bY), zQ.code(QY, bY), zQ.version(QY, bY)), !0);
        case 57:
          return !(lY < 4) && (null === (PY = HY.replayOption) || void 0 === PY || PY.call(HY, iQ.key(QY, bY), iQ.tag(QY, bY), bY + 4, lY - 4), !0);
        case 58:
          return 16 === lY && (null === (rY = HY.replayFilePart) || void 0 === rY || rY.call(HY, uQ.save(QY, bY), uQ.index(QY, bY), uQ.ptr(QY, bY), uQ.len(QY, bY)), !0);
        case 59:
          return 16 === lY && (null === (jY = HY.replayFileReady) || void 0 === jY || jY.call(HY, OQ.save(QY, bY), OQ.kind(QY, bY), OQ.parts(QY, bY), OQ.bytes(QY, bY)), !0);
        case 60:
          return !(lY < 4) && (null === (cY = HY.replayOpened) || void 0 === cY || cY.call(HY, WQ.totalTicks(QY, bY), bY + 4, lY - 4), !0);
        case 61:
          return !(lY < 24) && (null === (hY = HY.replayUiEvent) || void 0 === hY || hY.call(HY, tQ.what(QY, bY), tQ.int(QY, bY), tQ.x(QY, bY), tQ.y(QY, bY), bY + 24, lY - 24), !0);
        case 62:
          return 8 === lY && (null === (wY = HY.recorderEvent) || void 0 === wY || wY.call(HY, EQ.what(QY, bY), EQ.kind(QY, bY), EQ.save(QY, bY)), !0);
        default:
          return !1
      }
    }
    const yb = {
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
    let pb = new Uint8Array(0);

    function Zb(YY) {
      return pb.buffer !== YY.buffer && (pb = new Uint8Array(YY.buffer)), pb
    }

    function fb(YY, QY, bY) {
      const lY = YY.CZ(66, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint8(lY + 0, bY), !0
    }

    function Cb(YY, QY, bY) {
      const lY = YY.CZ(67, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint32(lY + 0, bY, !0), !0
    }

    function ob(YY, QY, bY) {
      const lY = YY.CZ(68, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint8(lY + 0, bY), !0
    }

    function Fb(YY, QY, bY, lY) {
      const HY = YY.CZ(69, QY, 4 + lY.length);
      if (HY < 0) return !1;
      const vY = YY.view;
      return vY.setUint8(HY + 0, bY), Zb(vY).set(lY, vY.byteOffset + HY + 4), !0
    }

    function xb(YY, QY, bY, lY, HY) {
      const vY = YY.CZ(128, QY, 4 + HY.length);
      if (vY < 0) return !1;
      const qY = YY.view;
      return qY.setUint8(vY + 0, bY), qY.setUint16(vY + 2, lY, !0), Zb(qY).set(HY, qY.byteOffset + vY + 4), !0
    }

    function Kb(YY, QY, bY) {
      const lY = YY.CZ(131, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setInt32(lY + 0, bY, !0), !0
    }

    function eb(YY, QY, bY) {
      const lY = YY.CZ(132, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint32(lY + 0, bY, !0), !0
    }

    function Db(YY, QY, bY) {
      const lY = YY.CZ(133, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint32(lY + 0, bY, !0), !0
    }

    function Gb(YY, QY, bY) {
      const lY = YY.CZ(144, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint8(lY + 0, bY), !0
    }

    function Ab(YY, QY, bY, lY, HY) {
      const vY = YY.CZ(145, QY, 12);
      if (vY < 0) return !1;
      const qY = YY.view;
      return qY.setInt32(vY + 0, bY, !0), qY.setInt32(vY + 4, lY, !0), qY.setInt32(vY + 8, HY, !0), !0
    }

    function Lb(YY, QY, bY, lY) {
      const HY = YY.CZ(256, QY, 4 + lY.length);
      if (HY < 0) return !1;
      const vY = YY.view;
      return vY.setUint16(HY + 0, bY, !0), Zb(vY).set(lY, vY.byteOffset + HY + 4), !0
    }

    function mb(YY, QY, bY) {
      const lY = YY.CZ(258, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint8(lY + 0, bY), !0
    }

    function Pb(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
      const yY = YY.CZ(320, QY, 48 + VY.length);
      if (yY < 0) return !1;
      const pY = YY.view;
      pY.setUint32(yY + 0, bY, !0), pY.setUint16(yY + 4, lY, !0), pY.setUint16(yY + 6, HY, !0), pY.setUint32(yY + 8, vY, !0);
      for (let ZY = 0; ZY < 3; ZY++) pY.setFloat64(yY + 12 + 8 * ZY, qY[ZY], !0);
      for (let ZY = 0; ZY < 3; ZY++) pY.setFloat32(yY + 36 + 4 * ZY, BY[ZY], !0);
      return Zb(pY).set(VY, pY.byteOffset + yY + 48), !0
    }

    function rb(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
      const yY = YY.CZ(321, QY, 48 + VY.length);
      if (yY < 0) return !1;
      const pY = YY.view;
      pY.setUint32(yY + 0, bY, !0), pY.setInt32(yY + 4, lY, !0), pY.setUint16(yY + 8, HY, !0), pY.setUint16(yY + 10, vY, !0);
      for (let ZY = 0; ZY < 3; ZY++) pY.setFloat64(yY + 12 + 8 * ZY, qY[ZY], !0);
      for (let ZY = 0; ZY < 3; ZY++) pY.setFloat32(yY + 36 + 4 * ZY, BY[ZY], !0);
      return Zb(pY).set(VY, pY.byteOffset + yY + 48), !0
    }

    function jb(YY, QY, bY, lY, HY, vY, qY) {
      const BY = YY.CZ(322, QY, 44 + qY.length);
      if (BY < 0) return !1;
      const VY = YY.view;
      VY.setUint32(BY + 0, bY, !0), VY.setUint32(BY + 4, lY, !0);
      for (let yY = 0; yY < 3; yY++) VY.setFloat64(BY + 8 + 8 * yY, HY[yY], !0);
      for (let yY = 0; yY < 3; yY++) VY.setFloat32(BY + 32 + 4 * yY, vY[yY], !0);
      return Zb(VY).set(qY, VY.byteOffset + BY + 44), !0
    }

    function cb(YY, QY, bY) {
      const lY = YY.CZ(323, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint32(lY + 0, bY, !0), !0
    }

    function hb(YY, QY, bY, lY, HY, vY) {
      const qY = YY.CZ(324, QY, 32 + vY.length);
      if (qY < 0) return !1;
      const BY = YY.view;
      BY.setUint32(qY + 0, bY, !0), BY.setUint32(qY + 4, lY, !0);
      for (let VY = 0; VY < 3; VY++) BY.setFloat64(qY + 8 + 8 * VY, HY[VY], !0);
      return Zb(BY).set(vY, BY.byteOffset + qY + 32), !0
    }

    function wb(YY, QY) {
      return !(YY.CZ(325, QY, 0) < 0)
    }

    function db(YY, QY, bY, lY, HY, vY) {
      const qY = YY.CZ(384, QY, 16);
      if (qY < 0) return !1;
      const BY = YY.view;
      return BY.setUint32(qY + 0, bY, !0), BY.setUint32(qY + 4, lY, !0), BY.setFloat32(qY + 8, HY, !0), BY.setFloat32(qY + 12, vY, !0), !0
    }

    function gb(YY, QY, bY, lY, HY, vY, qY) {
      const BY = YY.CZ(385, QY, 36 + qY.length);
      if (BY < 0) return !1;
      const VY = YY.view;
      VY.setUint32(BY + 0, bY, !0), VY.setUint32(BY + 4, lY, !0);
      for (let yY = 0; yY < 3; yY++) VY.setFloat64(BY + 8 + 8 * yY, HY[yY], !0);
      return VY.setUint32(BY + 32, vY, !0), Zb(VY).set(qY, VY.byteOffset + BY + 36), !0
    }

    function zb(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
      const yY = YY.CZ(386, QY, 56 + VY.length);
      if (yY < 0) return !1;
      const pY = YY.view;
      pY.setUint32(yY + 0, bY, !0), pY.setUint8(yY + 4, lY);
      for (let ZY = 0; ZY < 4; ZY++) pY.setFloat32(yY + 8 + 4 * ZY, HY[ZY], !0);
      for (let ZY = 0; ZY < 3; ZY++) pY.setFloat64(yY + 24 + 8 * ZY, vY[ZY], !0);
      return pY.setUint32(yY + 48, qY, !0), pY.setUint32(yY + 52, BY, !0), Zb(pY).set(VY, pY.byteOffset + yY + 56), !0
    }

    function ib(YY, QY, bY, lY, HY, vY, qY, BY, VY) {
      const yY = YY.CZ(387, QY, 56);
      if (yY < 0) return !1;
      const pY = YY.view;
      pY.setUint32(yY + 0, bY, !0), pY.setUint16(yY + 4, lY, !0), pY.setUint8(yY + 6, HY);
      for (let ZY = 0; ZY < 3; ZY++) pY.setFloat64(yY + 8 + 8 * ZY, vY[ZY], !0);
      for (let ZY = 0; ZY < 2; ZY++) pY.setFloat32(yY + 32 + 4 * ZY, qY[ZY], !0);
      pY.setFloat32(yY + 40, BY, !0);
      for (let ZY = 0; ZY < 3; ZY++) pY.setFloat32(yY + 44 + 4 * ZY, VY[ZY], !0);
      return !0
    }

    function ub(YY, QY, bY) {
      const lY = YY.CZ(388, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint32(lY + 0, bY, !0), !0
    }

    function Ob(YY, QY, bY, lY) {
      const HY = YY.CZ(389, QY, 8);
      if (HY < 0) return !1;
      const vY = YY.view;
      return vY.setInt32(HY + 0, bY, !0), vY.setFloat32(HY + 4, lY, !0), !0
    }

    function Wb(YY, QY, bY, lY) {
      const HY = YY.CZ(390, QY, 8);
      if (HY < 0) return !1;
      const vY = YY.view;
      return vY.setInt32(HY + 0, bY, !0), vY.setFloat32(HY + 4, lY, !0), !0
    }

    function tb(YY, QY, bY, lY, HY, vY) {
      const qY = YY.CZ(391, QY, 12);
      if (qY < 0) return !1;
      const BY = YY.view;
      return BY.setFloat32(qY + 0, bY, !0), BY.setFloat32(qY + 4, lY, !0), BY.setUint8(qY + 8, HY), BY.setUint8(qY + 9, vY), !0
    }

    function Eb(YY, QY, bY) {
      const lY = YY.CZ(392, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint32(lY + 0, bY, !0), !0
    }

    function Ub(YY, QY, bY, lY, HY) {
      const vY = YY.CZ(393, QY, 12);
      if (vY < 0) return !1;
      const qY = YY.view;
      return qY.setUint32(vY + 0, bY, !0), qY.setUint16(vY + 4, lY, !0), qY.setFloat32(vY + 8, HY, !0), !0
    }

    function Nb(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY) {
      const fY = YY.CZ(394, QY, 56 + ZY.length);
      if (fY < 0) return !1;
      const CY = YY.view;
      CY.setUint32(fY + 0, bY, !0), CY.setUint16(fY + 4, lY, !0), CY.setUint8(fY + 6, HY), CY.setUint8(fY + 7, vY);
      for (let oY = 0; oY < 3; oY++) CY.setFloat64(fY + 8 + 8 * oY, qY[oY], !0);
      CY.setFloat32(fY + 32, BY, !0), CY.setInt32(fY + 36, VY, !0);
      for (let oY = 0; oY < 3; oY++) CY.setFloat32(fY + 40 + 4 * oY, yY[oY], !0);
      return CY.setFloat32(fY + 52, pY, !0), Zb(CY).set(ZY, CY.byteOffset + fY + 56), !0
    }

    function Ib(YY, QY, bY) {
      const lY = YY.CZ(398, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setUint32(lY + 0, bY, !0), !0
    }

    function sb(YY, QY, bY, lY, HY) {
      const vY = YY.CZ(399, QY, 12);
      if (vY < 0) return !1;
      const qY = YY.view;
      return qY.setUint32(vY + 0, bY, !0), qY.setUint32(vY + 4, lY, !0), qY.setFloat32(vY + 8, HY, !0), !0
    }

    function nb(YY, QY, bY) {
      const lY = YY.CZ(448, QY, 4);
      if (lY < 0) return !1;
      return YY.view.setFloat32(lY + 0, bY, !0), !0
    }

    function Mb(YY, QY, bY, lY) {
      const HY = YY.CZ(450, QY, 12);
      if (HY < 0) return !1;
      const vY = YY.view;
      for (let qY = 0; qY < 2; qY++) vY.setFloat32(HY + 0 + 4 * qY, bY[qY], !0);
      return vY.setUint8(HY + 8, lY), !0
    }

    function ab(YY, QY, bY, lY) {
      const HY = YY.CZ(452, QY, 8);
      if (HY < 0) return !1;
      const vY = YY.view;
      return vY.setFloat32(HY + 0, bY, !0), vY.setUint8(HY + 4, lY), !0
    }

    function Xb(YY, QY, bY, lY, HY) {
      const vY = YY.CZ(454, QY, 4);
      if (vY < 0) return !1;
      const qY = YY.view;
      return qY.setUint8(vY + 0, bY), qY.setUint8(vY + 1, lY), qY.setUint8(vY + 2, HY), !0
    }

    function Tb(YY, QY, bY, lY) {
      const HY = YY.CZ(455, QY, 40);
      if (HY < 0) return !1;
      const vY = YY.view;
      for (let qY = 0; qY < 9; qY++) vY.setInt32(HY + 0 + 4 * qY, bY[qY], !0);
      return vY.setUint32(HY + 36, lY, !0), !0
    }

    function Rb(YY, QY, bY, lY) {
      const HY = YY.CZ(456, QY, 8);
      if (HY < 0) return !1;
      const vY = YY.view;
      return vY.setFloat32(HY + 0, bY, !0), vY.setUint8(HY + 4, lY), !0
    }

    function Sb(YY, QY, bY, lY, HY) {
      const vY = YY.CZ(457, QY, 16);
      if (vY < 0) return !1;
      const qY = YY.view;
      for (let BY = 0; BY < 3; BY++) qY.setInt32(vY + 0 + 4 * BY, bY[BY], !0);
      for (let BY = 0; BY < 3; BY++) qY.setInt8(vY + 12 + 1 * BY, lY[BY]);
      return qY.setUint8(vY + 15, HY), !0
    }

    function Jb(YY, QY, bY, lY) {
      const HY = YY.CZ(458, QY, 16);
      if (HY < 0) return !1;
      const vY = YY.view;
      for (let qY = 0; qY < 3; qY++) vY.setFloat32(HY + 0 + 4 * qY, bY[qY], !0);
      return vY.setFloat32(HY + 12, lY, !0), !0
    }

    function kb(YY, QY, bY, lY) {
      const HY = YY.CZ(530, QY, 4 + lY.length);
      if (HY < 0) return !1;
      const vY = YY.view;
      return vY.setUint8(HY + 0, bY), Zb(vY).set(lY, vY.byteOffset + HY + 4), !0
    }

    function Yl(YY, QY, bY, lY, HY, vY) {
      const qY = YY.CZ(531, QY, 12 + vY.length);
      if (qY < 0) return !1;
      const BY = YY.view;
      return BY.setFloat32(qY + 0, bY, !0), BY.setFloat32(qY + 4, lY, !0), BY.setUint32(qY + 8, HY, !0), Zb(BY).set(vY, BY.byteOffset + qY + 12), !0
    }

    function Ql(YY, QY, bY, lY, HY, vY) {
      const qY = YY.CZ(532, QY, 12 + vY.length);
      if (qY < 0) return !1;
      const BY = YY.view;
      return BY.setInt32(qY + 0, bY, !0), BY.setInt32(qY + 4, lY, !0), BY.setUint32(qY + 8, HY, !0), Zb(BY).set(vY, BY.byteOffset + qY + 12), !0
    }

    function bl(YY, QY, bY, lY, HY) {
      const vY = YY.CZ(533, QY, 8 + HY.length);
      if (vY < 0) return !1;
      const qY = YY.view;
      return qY.setInt32(vY + 0, bY, !0), qY.setInt32(vY + 4, lY, !0), Zb(qY).set(HY, qY.byteOffset + vY + 8), !0
    }

    function ll(YY, QY) {
      return !(YY.CZ(576, QY, 0) < 0)
    }

    function Hl(YY, QY, bY, lY, HY, vY) {
      const qY = YY.CZ(577, QY, 36 + vY.length);
      if (qY < 0) return !1;
      const BY = YY.view;
      BY.setUint8(qY + 0, bY);
      for (let VY = 0; VY < 16; VY++) BY.setUint8(qY + 4 + 1 * VY, lY[VY]);
      for (let VY = 0; VY < 16; VY++) BY.setUint8(qY + 20 + 1 * VY, HY[VY]);
      return Zb(BY).set(vY, BY.byteOffset + qY + 36), !0
    }

    function vl(YY, QY, bY, lY) {
      const HY = YY.CZ(578, QY, 4 + lY.length);
      if (HY < 0) return !1;
      const vY = YY.view;
      return vY.setUint8(HY + 0, bY), Zb(vY).set(lY, vY.byteOffset + HY + 4), !0
    }

    function ql(YY, QY, bY, lY, HY, vY, qY, BY) {
      const VY = YY.CZ(579, QY, 36);
      if (VY < 0) return !1;
      const yY = YY.view;
      return yY.setFloat64(VY + 0, bY, !0), yY.setFloat64(VY + 8, lY, !0), yY.setFloat64(VY + 16, HY, !0), yY.setFloat64(VY + 24, vY, !0), yY.setUint16(VY + 32, qY, !0), yY.setUint8(VY + 34, BY), !0
    }
    class Bl {
      constructor(YY, QY) {
        this.core = YY, this.afterCall = QY
      }
      canModify(YY, QY, bY) {
        const lY = this.core.xYY(YY, QY, bY);
        return this.afterCall(), lY
      }
      terrainBlocked(YY, QY, bY, lY, HY) {
        const vY = this.core.zQY(YY, QY, bY, lY, HY);
        return this.afterCall(), vY
      }
      kZ(YY, QY, bY, lY) {
        const HY = this.core.QF(YY, QY, bY, lY);
        return this.afterCall(), HY
      }
      blockData(YY, QY, bY) {
        const lY = this.core.Yk(YY, QY, bY);
        return this.afterCall(), lY
      }
      cameraSweep(YY, QY, bY, lY, HY, vY, qY) {
        const BY = this.core.FYY(YY, QY, bY, lY, HY, vY, qY);
        return this.afterCall(), BY
      }
      hasServerTarget(YY) {
        const QY = this.core.OYY(YY);
        return this.afterCall(), QY
      }
      entityInteractable(YY) {
        const QY = this.core.gYY(YY);
        return this.afterCall(), QY
      }
      entityCrouching(YY) {
        const QY = this.core.cYY(YY);
        return this.afterCall(), QY
      }
      entityDrawn(YY) {
        const QY = this.core.wYY(YY);
        return this.afterCall(), QY
      }
      predictServerPosition(YY, QY, bY, lY) {
        const HY = this.core.QQY(YY, QY, bY, lY);
        return this.afterCall(), HY
      }
      setOtherEntitySetting(YY, QY, bY) {
        const lY = this.core.AQY(YY, QY, bY);
        return this.afterCall(), lY
      }
      entityInfoBatch(YY) {
        const QY = this.core.dYY(YY);
        return this.afterCall(), QY
      }
      entityName(YY) {
        const QY = this.core.iJ(YY);
        return this.afterCall(), QY
      }
      hasEffect(YY, QY) {
        const bY = this.core.RJ(YY, QY);
        return this.afterCall(), bY
      }
      scratchPtr() {
        const YY = this.core.CQY();
        return this.afterCall(), YY
      }
      invSwap(YY, QY) {
        const bY = this.core.IYY(YY, QY);
        return this.afterCall(), bY
      }
      invMove(YY, QY, bY) {
        const lY = this.core.EYY(YY, QY, bY);
        return this.afterCall(), lY
      }
      invQuickMove(YY, QY, bY, lY) {
        const HY = this.core.UYY(YY, QY, bY, lY);
        return this.afterCall(), HY
      }
      invRemove(YY, QY, bY) {
        const lY = this.core.NYY(YY, QY, bY);
        return this.afterCall(), lY
      }
      invEnchant(YY, QY, bY, lY, HY) {
        const vY = this.core.tYY(YY, QY, bY, lY, HY);
        return this.afterCall(), vY
      }
      craft(YY, QY, bY) {
        const lY = this.core.craft(YY, QY, bY);
        return this.afterCall(), lY
      }
      salvage(YY, QY, bY) {
        const lY = this.core.salvage(YY, QY, bY);
        return this.afterCall(), lY
      }
      selectSlot(YY) {
        const QY = this.core.oQY(YY);
        return this.afterCall(), QY
      }
      closeChest() {
        const YY = this.core.KYY();
        return this.afterCall(), YY
      }
      itemAttributesBatch(YY) {
        const QY = this.core.sYY(YY);
        return this.afterCall(), QY
      }
      itemNames() {
        const YY = this.core.WU();
        return this.afterCall(), YY
      }
      blockProps() {
        const YY = this.core.oYY();
        return this.afterCall(), YY
      }
      itemProps() {
        const YY = this.core.nYY();
        return this.afterCall(), YY
      }
      salvageRecipe(YY) {
        const QY = this.core.fQY(YY);
        return this.afterCall(), QY
      }
      craftingView(YY, QY, bY) {
        const lY = this.core.AYY(YY, QY, bY);
        return this.afterCall(), lY
      }
      directorView() {
        const YY = this.core.rYY();
        return this.afterCall(), YY
      }
      directorDefaultPose() {
        const YY = this.core.LYY();
        return this.afterCall(), YY
      }
      directorEntity(YY) {
        const QY = this.core.mYY(YY);
        return this.afterCall(), QY
      }
      directorPose(YY, QY, bY, lY, HY, vY) {
        const qY = this.core.PYY(YY, QY, bY, lY, HY, vY);
        return this.afterCall(), qY
      }
      passTimings(YY) {
        const QY = this.core.SYY(YY);
        return this.afterCall(), QY
      }
      drawCensus() {
        const YY = this.core.jYY();
        return this.afterCall(), YY
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);