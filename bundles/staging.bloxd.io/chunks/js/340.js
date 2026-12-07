export const id = 340;
export const ids = [340];
export const modules = {
  44771: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      $b: () => Rb,
      $d: () => CL,
      A: () => DL,
      Ab: () => QQ,
      Af: () => pQ,
      Bb: () => LQ,
      Bc: () => AL,
      Be: () => sQ,
      Bf: () => eQ,
      Cc: () => mb,
      Cg: () => GQ,
      D: () => wb,
      Dd: () => Ib,
      E: () => VL,
      Ec: () => yL,
      Ef: () => JQ,
      F: () => eb,
      Fb: () => XL,
      Fe: () => cQ,
      Gd: () => jb,
      H: () => pb,
      Hd: () => Ob,
      He: () => XQ,
      Hf: () => HY,
      Ib: () => rL,
      Ic: () => qb,
      Id: () => Eb,
      Jd: () => GL,
      K: () => Kb,
      Kb: () => Vb,
      Kd: () => fb,
      Ke: () => UQ,
      L: () => uL,
      Lf: () => bY,
      Mc: () => Wb,
      Nd: () => Ab,
      Ne: () => WQ,
      O: () => Xb,
      Ob: () => ib,
      Oe: () => jQ,
      Of: () => QY,
      Pc: () => UL,
      Qd: () => kL,
      Qe: () => EQ,
      S: () => cb,
      Sb: () => aL,
      Sf: () => dQ,
      Tb: () => nb,
      Tc: () => YL,
      Ub: () => bQ,
      Uc: () => FL,
      Ud: () => WL,
      Ue: () => IQ,
      V: () => rY,
      Vd: () => Cb,
      Vf: () => LY,
      Wc: () => Jb,
      Wd: () => wL,
      Wf: () => YY,
      Xb: () => Mb,
      Ye: () => vQ,
      Yf: () => ZQ,
      Z: () => dL,
      Zd: () => ZL,
      Zf: () => xQ,
      _c: () => mL,
      _f: () => kQ,
      ab: () => Zb,
      af: () => oQ,
      bb: () => vL,
      bd: () => fL,
      cc: () => vb,
      cg: () => nQ,
      de: () => bL,
      e: () => Hb,
      eb: () => RL,
      ec: () => LL,
      ed: () => QL,
      ee: () => db,
      ef: () => tQ,
      ff: () => MQ,
      g: () => Sb,
      gd: () => gb,
      gg: () => BQ,
      hb: () => Ub,
      hc: () => TL,
      he: () => ub,
      hf: () => uQ,
      i: () => zb,
      ig: () => hQ,
      j: () => Bb,
      jd: () => Nb,
      je: () => sb,
      kc: () => Db,
      kd: () => Yb,
      kf: () => qQ,
      kg: () => lQ,
      l: () => mQ,
      lb: () => nL,
      le: () => Fb,
      md: () => Pb,
      mg: () => TQ,
      nc: () => ob,
      ne: () => fQ,
      ng: () => OQ,
      o: () => rQ,
      ob: () => hb,
      of: () => CQ,
      og: () => zQ,
      pg: () => NQ,
      qc: () => HL,
      qd: () => SL,
      qf: () => SY,
      qg: () => DQ,
      r: () => rb,
      rb: () => YQ,
      re: () => VY,
      s: () => qL,
      sb: () => VQ,
      sd: () => kb,
      sg: () => aQ,
      t: () => cL,
      td: () => Tb,
      te: () => RQ,
      tf: () => PQ,
      uc: () => ab,
      uf: () => KQ,
      wb: () => tb,
      wd: () => Gb,
      wg: () => yQ,
      x: () => yb,
      xc: () => lb,
      xd: () => HQ,
      xe: () => iQ,
      xf: () => gQ,
      yd: () => SQ,
      yg: () => wQ,
      zd: () => xb
    });
    const Yb = -2147483648,
      Vb = 12,
      Hb = 12,
      Sb = 4095,
      rb = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      fb = {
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
      mb = {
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
      Ab = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      Fb = {
        Alive: 16
      },
      wb = 32,
      Xb = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      Gb = {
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
      Tb = 4294967295,
      kb = 0,
      ib = 4294967295,
      ab = 4,
      lb = 123,
      Nb = -2147483648,
      sb = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      xb = 51,
      zb = 5,
      Pb = 4294967295,
      gb = 4294967295,
      Jb = 128,
      eb = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      Kb = 16,
      pb = 255,
      Mb = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      ob = {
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
      jb = {
        Hotbar: 256,
        Drop: 257
      },
      Ib = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      Eb = {
        Rate: 0,
        Gyro: 1
      },
      Ob = {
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
      Bb = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      hb = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      tb = {
        LookPointed: 1,
        Held: 2
      },
      Cb = 3,
      qb = {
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
      ub = {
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
      cb = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      yb = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      Wb = {
        Stackable: 1
      },
      Db = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      Ub = {
        Detail: 1,
        RoomForOne: 2
      },
      Zb = {
        HaveIngredients: 1,
        Listed: 2
      },
      nb = {
        HasOpts: 1
      },
      vb = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      Rb = {
        Up: 1,
        Down: 2
      },
      db = {
        TwoD: 1,
        Loop: 2
      },
      bL = {
        StopAfter: 1
      },
      LL = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      QL = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      YL = 255,
      VL = 65535,
      HL = 255,
      SL = 65535,
      rL = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      fL = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      mL = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      AL = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      FL = 4294967295,
      wL = 4294967295,
      XL = 255,
      GL = {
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
      TL = {
        critical: 123
      },
      kL = 4294967295,
      iL = {
        BYTES: 4,
        pF: (bb, Lb) => bb.getUint32(Lb + 0, !0)
      },
      aL = {
        BYTES: 12,
        serverId: (bb, Lb) => bb.getInt32(Lb + 0, !0),
        index: (bb, Lb) => bb.getUint32(Lb + 4, !0),
        kind: (bb, Lb) => bb.getUint16(Lb + 8, !0)
      },
      lL = {
        BYTES: 20,
        pos: (bb, Lb, Qb) => bb.getInt32(Lb + 0 + 4 * Qb, !0),
        actual: (bb, Lb) => bb.getUint32(Lb + 12, !0),
        dataLen: (bb, Lb) => bb.getUint32(Lb + 16, !0)
      },
      NL = {
        BYTES: 20,
        what: (bb, Lb) => bb.getUint8(Lb + 0),
        value: (bb, Lb) => bb.getInt16(Lb + 2, !0),
        pos: (bb, Lb, Qb) => bb.getInt32(Lb + 4 + 4 * Qb, !0),
        block: (bb, Lb) => bb.getUint32(Lb + 16, !0)
      },
      sL = {
        BYTES: 4,
        item: (bb, Lb) => bb.getUint16(Lb + 0, !0),
        slot: (bb, Lb) => bb.getUint8(Lb + 2)
      },
      xL = {
        BYTES: 16,
        target: (bb, Lb) => bb.getInt32(Lb + 0, !0),
        damage: (bb, Lb) => bb.getFloat32(Lb + 4, !0),
        distance: (bb, Lb) => bb.getFloat32(Lb + 8, !0),
        crit: (bb, Lb) => bb.getUint8(Lb + 12)
      },
      zL = {
        BYTES: 4,
        slot: (bb, Lb) => bb.getUint16(Lb + 0, !0)
      },
      PL = {
        BYTES: 20,
        what: (bb, Lb) => bb.getUint8(Lb + 0),
        value: (bb, Lb) => bb.getInt16(Lb + 2, !0),
        pos: (bb, Lb, Qb) => bb.getInt32(Lb + 4 + 4 * Qb, !0),
        block: (bb, Lb) => bb.getUint32(Lb + 16, !0)
      },
      gL = {
        BYTES: 12,
        serverId: (bb, Lb) => bb.getInt32(Lb + 0, !0),
        index: (bb, Lb) => bb.getUint32(Lb + 4, !0),
        what: (bb, Lb) => bb.getUint16(Lb + 8, !0)
      },
      JL = {
        BYTES: 24,
        cx: (bb, Lb) => bb.getInt32(Lb + 0, !0),
        cy: (bb, Lb) => bb.getInt32(Lb + 4, !0),
        cz: (bb, Lb) => bb.getInt32(Lb + 8, !0),
        slot: (bb, Lb) => bb.getUint32(Lb + 12, !0),
        generation: (bb, Lb) => bb.getUint32(Lb + 16, !0),
        flags: (bb, Lb) => bb.getUint32(Lb + 20, !0)
      },
      eL = {
        BYTES: 44,
        pos: (bb, Lb, Qb) => bb.getFloat64(Lb + 0 + 8 * Qb, !0),
        sound: (bb, Lb) => bb.getUint16(Lb + 24, !0),
        flags: (bb, Lb) => bb.getUint16(Lb + 26, !0),
        handle: (bb, Lb) => bb.getUint32(Lb + 28, !0),
        volume: (bb, Lb) => bb.getFloat32(Lb + 32, !0),
        rate: (bb, Lb) => bb.getFloat32(Lb + 36, !0),
        refDist: (bb, Lb) => bb.getFloat32(Lb + 40, !0)
      },
      KL = {
        BYTES: 28,
        pos: (bb, Lb, Qb) => bb.getFloat64(Lb + 0 + 8 * Qb, !0),
        handle: (bb, Lb) => bb.getUint32(Lb + 24, !0)
      },
      pL = {
        BYTES: 16,
        handle: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        volume: (bb, Lb) => bb.getFloat32(Lb + 4, !0),
        rate: (bb, Lb) => bb.getFloat32(Lb + 8, !0),
        refDist: (bb, Lb) => bb.getFloat32(Lb + 12, !0)
      },
      ML = {
        BYTES: 12,
        handle: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        to: (bb, Lb) => bb.getFloat32(Lb + 4, !0),
        ms: (bb, Lb) => bb.getUint16(Lb + 8, !0),
        flags: (bb, Lb) => bb.getUint16(Lb + 10, !0)
      },
      oL = {
        BYTES: 4,
        handle: (bb, Lb) => bb.getUint32(Lb + 0, !0)
      },
      jL = {
        BYTES: 8,
        reason: (bb, Lb) => bb.getUint8(Lb + 0),
        code: (bb, Lb) => bb.getUint8(Lb + 1),
        version: (bb, Lb) => bb.getUint32(Lb + 4, !0)
      },
      IL = {
        BYTES: 4,
        key: (bb, Lb) => bb.getUint8(Lb + 0),
        tag: (bb, Lb) => bb.getUint8(Lb + 1)
      },
      EL = {
        BYTES: 16,
        save: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        index: (bb, Lb) => bb.getUint32(Lb + 4, !0),
        ptr: (bb, Lb) => bb.getUint32(Lb + 8, !0),
        len: (bb, Lb) => bb.getUint32(Lb + 12, !0)
      },
      OL = {
        BYTES: 16,
        save: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        kind: (bb, Lb) => bb.getUint8(Lb + 4),
        parts: (bb, Lb) => bb.getUint32(Lb + 8, !0),
        bytes: (bb, Lb) => bb.getUint32(Lb + 12, !0)
      },
      BL = {
        BYTES: 4,
        totalTicks: (bb, Lb) => bb.getUint32(Lb + 0, !0)
      },
      hL = {
        BYTES: 24,
        what: (bb, Lb) => bb.getUint8(Lb + 0),
        int: (bb, Lb) => bb.getInt32(Lb + 4, !0),
        x: (bb, Lb) => bb.getFloat64(Lb + 8, !0),
        y: (bb, Lb) => bb.getFloat64(Lb + 16, !0)
      },
      tL = {
        BYTES: 8,
        what: (bb, Lb) => bb.getUint8(Lb + 0),
        kind: (bb, Lb) => bb.getUint8(Lb + 1),
        save: (bb, Lb) => bb.getUint32(Lb + 4, !0)
      },
      CL = {
        BYTES: 4,
        Nm: (bb, Lb) => bb.getUint16(Lb + 0, !0)
      },
      qL = {
        BYTES: 360,
        eye: (bb, Lb, Qb) => bb.getFloat64(Lb + 0 + 8 * Qb, !0),
        localPos: (bb, Lb, Qb) => bb.getFloat64(Lb + 24 + 8 * Qb, !0),
        uVb: (bb, Lb, Qb) => bb.getFloat64(Lb + 48 + 8 * Qb, !0),
        viewProj: (bb, Lb, Qb) => bb.getFloat32(Lb + 72 + 4 * Qb, !0),
        origin: (bb, Lb, Qb) => bb.getInt32(Lb + 136 + 4 * Qb, !0),
        heading: (bb, Lb) => bb.getFloat32(Lb + 148, !0),
        pitch: (bb, Lb) => bb.getFloat32(Lb + 152, !0),
        tanHalfFovX: (bb, Lb) => bb.getFloat32(Lb + 156, !0),
        tanHalfFovY: (bb, Lb) => bb.getFloat32(Lb + 160, !0),
        viewportCss: (bb, Lb, Qb) => bb.getFloat32(Lb + 164 + 4 * Qb, !0),
        localVel: (bb, Lb, Qb) => bb.getFloat32(Lb + 172 + 4 * Qb, !0),
        actionDir: (bb, Lb, Qb) => bb.getFloat32(Lb + 184 + 4 * Qb, !0),
        localId: (bb, Lb) => bb.getInt32(Lb + 196, !0),
        playerFlags: (bb, Lb) => bb.getUint32(Lb + 200, !0),
        targetBlock: (bb, Lb, Qb) => bb.getInt32(Lb + 204 + 4 * Qb, !0),
        targetAdjacent: (bb, Lb, Qb) => bb.getInt32(Lb + 216 + 4 * Qb, !0),
        targetBlockId: (bb, Lb) => bb.getUint32(Lb + 228, !0),
        targetNormal: (bb, Lb, Qb) => bb.getInt8(Lb + 232 + 1 * Qb),
        targetFlags: (bb, Lb) => bb.getUint8(Lb + 235),
        pickedEntity: (bb, Lb) => bb.getInt32(Lb + 236, !0),
        breakingPos: (bb, Lb, Qb) => bb.getInt32(Lb + 240 + 4 * Qb, !0),
        breakingProgress: (bb, Lb) => bb.getFloat32(Lb + 252, !0),
        TE: (bb, Lb) => bb.getUint16(Lb + 256, !0),
        selectedSlot: (bb, Lb) => bb.getUint8(Lb + 258),
        heldFlags: (bb, Lb) => bb.getUint8(Lb + 259),
        heldAttrVersion: (bb, Lb) => bb.getUint32(Lb + 260, !0),
        inventoryVersion: (bb, Lb) => bb.getUint32(Lb + 264, !0),
        effectsVersion: (bb, Lb) => bb.getUint32(Lb + 268, !0),
        entitiesVersion: (bb, Lb) => bb.getUint32(Lb + 272, !0),
        entRenderPtr: (bb, Lb) => bb.getUint32(Lb + 276, !0),
        entCapacity: (bb, Lb) => bb.getUint32(Lb + 280, !0),
        frameMs: (bb, Lb) => bb.getFloat32(Lb + 284, !0),
        fps: (bb, Lb) => bb.getFloat32(Lb + 288, !0),
        entVisPtr: (bb, Lb) => bb.getUint32(Lb + 292, !0),
        momentumFrac: (bb, Lb) => bb.getFloat32(Lb + 296, !0),
        chunkSlotsPtr: (bb, Lb) => bb.getUint32(Lb + 300, !0),
        chunkSlotsLen: (bb, Lb) => bb.getUint32(Lb + 304, !0),
        walkThroughPtr: (bb, Lb) => bb.getUint32(Lb + 308, !0),
        walkThroughLen: (bb, Lb) => bb.getUint32(Lb + 312, !0),
        audioViewPtr: (bb, Lb) => bb.getUint32(Lb + 316, !0),
        inventoryViewPtr: (bb, Lb) => bb.getUint32(Lb + 320, !0),
        eventOverflowGen: (bb, Lb) => bb.getUint32(Lb + 324, !0),
        eventOverflowMask: (bb, Lb) => bb.getUint32(Lb + 328, !0),
        promptEntity: (bb, Lb) => bb.getInt32(Lb + 332, !0),
        replayViewPtr: (bb, Lb) => bb.getUint32(Lb + 336, !0),
        slotIcon: (bb, Lb) => bb.getUint32(Lb + 340, !0),
        localDeaths: (bb, Lb) => bb.getUint32(Lb + 344, !0),
        cameraFar: (bb, Lb) => bb.getFloat32(Lb + 348, !0),
        gliderBoostFuel: (bb, Lb) => bb.getUint32(Lb + 352, !0),
        interactLabel: (bb, Lb) => bb.getUint16(Lb + 356, !0),
        interactIcon: (bb, Lb) => bb.getUint16(Lb + 358, !0)
      },
      uL = {
        BYTES: 16,
        voxelsPtr: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        version: (bb, Lb) => bb.getUint32(Lb + 4, !0),
        generation: (bb, Lb) => bb.getUint32(Lb + 8, !0),
        zA: (bb, Lb) => bb.getUint32(Lb + 12, !0)
      },
      cL = {
        BYTES: 64,
        listener: (bb, Lb, Qb) => bb.getFloat64(Lb + 0 + 8 * Qb, !0),
        forward: (bb, Lb, Qb) => bb.getFloat32(Lb + 24 + 4 * Qb, !0),
        up: (bb, Lb, Qb) => bb.getFloat32(Lb + 36 + 4 * Qb, !0),
        dropped: (bb, Lb) => bb.getUint32(Lb + 48, !0),
        unfollowed: (bb, Lb) => bb.getUint32(Lb + 52, !0),
        underwater: (bb, Lb) => bb.getUint32(Lb + 56, !0),
        waterNear: (bb, Lb) => bb.getUint32(Lb + 60, !0)
      },
      yL = {
        BYTES: 8,
        item: (bb, Lb) => bb.getUint16(Lb + 0, !0),
        amount: (bb, Lb) => bb.getUint16(Lb + 2, !0),
        attrVersion: (bb, Lb) => bb.getUint32(Lb + 4, !0)
      },
      WL = {
        BYTES: 76,
        version: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        state: (bb, Lb) => bb.getUint8(Lb + 4),
        cameraMode: (bb, Lb) => bb.getUint8(Lb + 5),
        pF: (bb, Lb) => bb.getUint32(Lb + 8, !0),
        totalTicks: (bb, Lb) => bb.getUint32(Lb + 12, !0),
        speed: (bb, Lb) => bb.getFloat32(Lb + 16, !0),
        markIn: (bb, Lb) => bb.getUint32(Lb + 20, !0),
        markOut: (bb, Lb) => bb.getUint32(Lb + 24, !0),
        editVersion: (bb, Lb) => bb.getUint32(Lb + 28, !0),
        drops: (bb, Lb, Qb) => bb.getUint32(Lb + 32 + 4 * Qb, !0)
      },
      DL = {
        BYTES: 6,
        flags: (bb, Lb) => bb.getUint8(Lb + 0),
        harvestType: (bb, Lb) => bb.getUint8(Lb + 1),
        harvestLevel: (bb, Lb) => bb.getUint8(Lb + 2),
        attachedTop: (bb, Lb) => bb.getUint16(Lb + 4, !0)
      },
      UL = {
        BYTES: 3,
        flags: (bb, Lb) => bb.getUint8(Lb + 0),
        harvests: (bb, Lb) => bb.getUint8(Lb + 1),
        level: (bb, Lb) => bb.getUint8(Lb + 2)
      },
      ZL = {
        BYTES: 12,
        item: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        amount: (bb, Lb) => bb.getFloat64(Lb + 4, !0)
      },
      nL = {
        BYTES: 16,
        recipes: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        ingredients: (bb, Lb) => bb.getUint32(Lb + 4, !0),
        craftAllTimes: (bb, Lb) => bb.getUint32(Lb + 8, !0),
        flags: (bb, Lb) => bb.getUint32(Lb + 12, !0)
      },
      vL = {
        BYTES: 10,
        item: (bb, Lb) => bb.getUint16(Lb + 0, !0),
        recipe: (bb, Lb) => bb.getUint16(Lb + 2, !0),
        produces: (bb, Lb) => bb.getUint16(Lb + 4, !0),
        requires: (bb, Lb) => bb.getUint16(Lb + 6, !0),
        flags: (bb, Lb) => bb.getUint8(Lb + 8)
      },
      RL = {
        BYTES: 4,
        amount: (bb, Lb) => bb.getUint16(Lb + 0, !0),
        items: (bb, Lb) => bb.getUint16(Lb + 2, !0)
      },
      dL = {
        BYTES: 8,
        amount: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        item: (bb, Lb) => bb.getUint16(Lb + 4, !0),
        from: (bb, Lb) => bb.getUint16(Lb + 6, !0)
      },
      bQ = {
        BYTES: 16,
        serverId: (bb, Lb) => bb.getInt32(Lb + 0, !0),
        len: (bb, Lb) => bb.getUint32(Lb + 4, !0),
        kind: (bb, Lb) => bb.getUint16(Lb + 8, !0),
        variation: (bb, Lb) => bb.getUint16(Lb + 10, !0),
        pose: (bb, Lb) => bb.getUint8(Lb + 12),
        meta: (bb, Lb) => bb.getUint8(Lb + 13),
        mesh: (bb, Lb) => bb.getUint8(Lb + 14),
        flags: (bb, Lb) => bb.getUint8(Lb + 15)
      },
      LQ = {
        BYTES: 104,
        terrainOpaque: (bb, Lb) => bb.getUint32(Lb + 0, !0),
        terrainTransparent: (bb, Lb) => bb.getUint32(Lb + 4, !0),
        terrainPack: (bb, Lb) => bb.getUint32(Lb + 8, !0),
        earthSky: (bb, Lb) => bb.getUint32(Lb + 12, !0),
        skyMeshes: (bb, Lb) => bb.getUint32(Lb + 16, !0),
        regular: (bb, Lb) => bb.getUint32(Lb + 20, !0),
        thin: (bb, Lb) => bb.getUint32(Lb + 24, !0),
        line: (bb, Lb) => bb.getUint32(Lb + 28, !0),
        text: (bb, Lb) => bb.getUint32(Lb + 32, !0),
        particles: (bb, Lb) => bb.getUint32(Lb + 36, !0),
        terrainParts: (bb, Lb) => bb.getUint32(Lb + 40, !0),
        terrainCompiling: (bb, Lb) => bb.getUint32(Lb + 44, !0),
        ringCopiesMax: (bb, Lb) => bb.getUint32(Lb + 48, !0),
        ringBusyWrites: (bb, Lb) => bb.getUint32(Lb + 52, !0),
        glCalls: (bb, Lb) => bb.getUint32(Lb + 56, !0),
        glDraws: (bb, Lb) => bb.getUint32(Lb + 60, !0),
        glBufferBinds: (bb, Lb) => bb.getUint32(Lb + 64, !0),
        glRangeBinds: (bb, Lb) => bb.getUint32(Lb + 68, !0),
        glAttributes: (bb, Lb) => bb.getUint32(Lb + 72, !0),
        glUniforms: (bb, Lb) => bb.getUint32(Lb + 76, !0),
        glBufferWrites: (bb, Lb) => bb.getUint32(Lb + 80, !0),
        glBufferBytes: (bb, Lb) => bb.getUint32(Lb + 84, !0),
        glTextureUploads: (bb, Lb) => bb.getUint32(Lb + 88, !0),
        glTextureBytes: (bb, Lb) => bb.getUint32(Lb + 92, !0),
        glPrograms: (bb, Lb) => bb.getUint32(Lb + 96, !0),
        glTextureBinds: (bb, Lb) => bb.getUint32(Lb + 100, !0)
      },
      QQ = {
        BYTES: 16,
        fov: (bb, Lb) => bb.getFloat32(Lb + 0, !0),
        baseFov: (bb, Lb) => bb.getFloat32(Lb + 4, !0),
        aspect: (bb, Lb) => bb.getFloat32(Lb + 8, !0),
        bodyHeading: (bb, Lb) => bb.getFloat32(Lb + 12, !0)
      },
      YQ = {
        BYTES: 32,
        eye: (bb, Lb, Qb) => bb.getFloat64(Lb + 0 + 8 * Qb, !0),
        heading: (bb, Lb) => bb.getFloat32(Lb + 24, !0),
        pitch: (bb, Lb) => bb.getFloat32(Lb + 28, !0)
      },
      VQ = {
        BYTES: 48,
        feet: (bb, Lb, Qb) => bb.getFloat64(Lb + 0 + 8 * Qb, !0),
        eyeHeight: (bb, Lb) => bb.getFloat32(Lb + 24, !0),
        heading: (bb, Lb) => bb.getFloat32(Lb + 28, !0),
        headingIsDrawn: (bb, Lb) => bb.getUint32(Lb + 32, !0),
        pitch: (bb, Lb) => bb.getFloat32(Lb + 36, !0),
        lookHeading: (bb, Lb) => bb.getFloat32(Lb + 40, !0),
        armourWorn: (bb, Lb) => bb.getUint32(Lb + 44, !0)
      },
      HQ = 32,
      SQ = 63,
      rQ = {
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

    function fQ(bb, Lb, Qb, Yb, Vb) {
      var Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb;
      switch (bb) {
        case 32:
          return 4 === Yb && (null === (Hb = Vb.tickEnd) || void 0 === Hb || Hb.call(Vb, iL.pF(Lb, Qb)), !0);
        case 33:
          return 12 === Yb && (null === (Sb = Vb.entitySpawned) || void 0 === Sb || Sb.call(Vb, aL.serverId(Lb, Qb), aL.index(Lb, Qb), aL.kind(Lb, Qb)), !0);
        case 34:
          return 12 === Yb && (null === (rb = Vb.entityDespawned) || void 0 === rb || rb.call(Vb, aL.serverId(Lb, Qb), aL.index(Lb, Qb), aL.kind(Lb, Qb)), !0);
        case 39:
          return !(Yb < 20) && (null === (fb = Vb.changeBlockFail) || void 0 === fb || fb.call(Vb, lL.pos(Lb, Qb, 0), lL.pos(Lb, Qb, 1), lL.pos(Lb, Qb, 2), lL.actual(Lb, Qb), lL.dataLen(Lb, Qb), Qb + 20, Yb - 20), !0);
        case 46:
          return 0 === Yb && (null === (mb = Vb.changeBlockFailEnd) || void 0 === mb || mb.call(Vb), !0);
        case 48:
          return 20 === Yb && (null === (Ab = Vb.inventoryEvent) || void 0 === Ab || Ab.call(Vb, NL.what(Lb, Qb), NL.value(Lb, Qb), NL.pos(Lb, Qb, 0), NL.pos(Lb, Qb, 1), NL.pos(Lb, Qb, 2), NL.block(Lb, Qb)), !0);
        case 49:
          return 4 === Yb && (null === (Fb = Vb.heldItemChanged) || void 0 === Fb || Fb.call(Vb, sL.item(Lb, Qb), sL.slot(Lb, Qb)), !0);
        case 50:
          return 16 === Yb && (null === (wb = Vb.shotDamage) || void 0 === wb || wb.call(Vb, xL.target(Lb, Qb), xL.damage(Lb, Qb), xL.distance(Lb, Qb), xL.crit(Lb, Qb)), !0);
        case 51:
          return !(Yb < 4) && (null === (Xb = Vb.enchantOffer) || void 0 === Xb || Xb.call(Vb, zL.slot(Lb, Qb), Qb + 4, Yb - 4), !0);
        case 52:
          return !(Yb < 20) && (null === (Gb = Vb.uiEvent) || void 0 === Gb || Gb.call(Vb, PL.what(Lb, Qb), PL.value(Lb, Qb), PL.pos(Lb, Qb, 0), PL.pos(Lb, Qb, 1), PL.pos(Lb, Qb, 2), PL.block(Lb, Qb), Qb + 20, Yb - 20), !0);
        case 53:
          return 12 === Yb && (null === (Tb = Vb.entityInfoChanged) || void 0 === Tb || Tb.call(Vb, gL.serverId(Lb, Qb), gL.index(Lb, Qb), gL.what(Lb, Qb)), !0);
        case 55:
          return 24 === Yb && (null === (kb = Vb.chunkSlot) || void 0 === kb || kb.call(Vb, JL.cx(Lb, Qb), JL.cy(Lb, Qb), JL.cz(Lb, Qb), JL.slot(Lb, Qb), JL.generation(Lb, Qb), JL.flags(Lb, Qb)), !0);
        case 40:
          return 44 === Yb && (null === (ib = Vb.playSound) || void 0 === ib || ib.call(Vb, eL.pos(Lb, Qb, 0), eL.pos(Lb, Qb, 1), eL.pos(Lb, Qb, 2), eL.sound(Lb, Qb), eL.flags(Lb, Qb), eL.handle(Lb, Qb), eL.volume(Lb, Qb), eL.rate(Lb, Qb), eL.refDist(Lb, Qb)), !0);
        case 41:
          return 28 === Yb && (null === (ab = Vb.soundPos) || void 0 === ab || ab.call(Vb, KL.pos(Lb, Qb, 0), KL.pos(Lb, Qb, 1), KL.pos(Lb, Qb, 2), KL.handle(Lb, Qb)), !0);
        case 42:
          return 16 === Yb && (null === (lb = Vb.soundSet) || void 0 === lb || lb.call(Vb, pL.handle(Lb, Qb), pL.volume(Lb, Qb), pL.rate(Lb, Qb), pL.refDist(Lb, Qb)), !0);
        case 43:
          return 12 === Yb && (null === (Nb = Vb.soundFade) || void 0 === Nb || Nb.call(Vb, ML.handle(Lb, Qb), ML.to(Lb, Qb), ML.ms(Lb, Qb), ML.flags(Lb, Qb)), !0);
        case 44:
          return 4 === Yb && (null === (sb = Vb.soundStop) || void 0 === sb || sb.call(Vb, oL.handle(Lb, Qb)), !0);
        case 45:
          return 0 === Yb && (null === (xb = Vb.soundReset) || void 0 === xb || xb.call(Vb), !0);
        case 56:
          return 8 === Yb && (null === (zb = Vb.replayFailed) || void 0 === zb || zb.call(Vb, jL.reason(Lb, Qb), jL.code(Lb, Qb), jL.version(Lb, Qb)), !0);
        case 57:
          return !(Yb < 4) && (null === (Pb = Vb.replayOption) || void 0 === Pb || Pb.call(Vb, IL.key(Lb, Qb), IL.tag(Lb, Qb), Qb + 4, Yb - 4), !0);
        case 58:
          return 16 === Yb && (null === (gb = Vb.replayFilePart) || void 0 === gb || gb.call(Vb, EL.save(Lb, Qb), EL.index(Lb, Qb), EL.ptr(Lb, Qb), EL.len(Lb, Qb)), !0);
        case 59:
          return 16 === Yb && (null === (Jb = Vb.replayFileReady) || void 0 === Jb || Jb.call(Vb, OL.save(Lb, Qb), OL.kind(Lb, Qb), OL.parts(Lb, Qb), OL.bytes(Lb, Qb)), !0);
        case 60:
          return !(Yb < 4) && (null === (eb = Vb.replayOpened) || void 0 === eb || eb.call(Vb, BL.totalTicks(Lb, Qb), Qb + 4, Yb - 4), !0);
        case 61:
          return !(Yb < 24) && (null === (Kb = Vb.replayUiEvent) || void 0 === Kb || Kb.call(Vb, hL.what(Lb, Qb), hL.int(Lb, Qb), hL.x(Lb, Qb), hL.y(Lb, Qb), Qb + 24, Yb - 24), !0);
        case 62:
          return 8 === Yb && (null === (pb = Vb.recorderEvent) || void 0 === pb || pb.call(Vb, tL.what(Lb, Qb), tL.kind(Lb, Qb), tL.save(Lb, Qb)), !0);
        default:
          return !1
      }
    }
    const mQ = {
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
    let AQ = new Uint8Array(0);

    function FQ(bb) {
      return AQ.buffer !== bb.buffer && (AQ = new Uint8Array(bb.buffer)), AQ
    }

    function wQ(bb, Lb, Qb) {
      const Yb = bb.NF(66, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint8(Yb + 0, Qb), !0
    }

    function XQ(bb, Lb, Qb) {
      const Yb = bb.NF(67, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint32(Yb + 0, Qb, !0), !0
    }

    function GQ(bb, Lb, Qb) {
      const Yb = bb.NF(68, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint8(Yb + 0, Qb), !0
    }

    function TQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(69, Lb, 4 + Yb.length);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      return Hb.setUint8(Vb + 0, Qb), FQ(Hb).set(Yb, Hb.byteOffset + Vb + 4), !0
    }

    function kQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb.NF(128, Lb, 4 + Vb.length);
      if (Hb < 0) return !1;
      const Sb = bb.view;
      return Sb.setUint8(Hb + 0, Qb), Sb.setUint16(Hb + 2, Yb, !0), FQ(Sb).set(Vb, Sb.byteOffset + Hb + 4), !0
    }

    function iQ(bb, Lb, Qb) {
      const Yb = bb.NF(131, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setInt32(Yb + 0, Qb, !0), !0
    }

    function aQ(bb, Lb, Qb) {
      const Yb = bb.NF(132, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint32(Yb + 0, Qb, !0), !0
    }

    function lQ(bb, Lb, Qb) {
      const Yb = bb.NF(133, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint32(Yb + 0, Qb, !0), !0
    }

    function NQ(bb, Lb, Qb) {
      const Yb = bb.NF(144, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint8(Yb + 0, Qb), !0
    }

    function sQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb.NF(145, Lb, 12);
      if (Hb < 0) return !1;
      const Sb = bb.view;
      return Sb.setInt32(Hb + 0, Qb, !0), Sb.setInt32(Hb + 4, Yb, !0), Sb.setInt32(Hb + 8, Vb, !0), !0
    }

    function xQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(256, Lb, 4 + Yb.length);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      return Hb.setUint16(Vb + 0, Qb, !0), FQ(Hb).set(Yb, Hb.byteOffset + Vb + 4), !0
    }

    function zQ(bb, Lb, Qb) {
      const Yb = bb.NF(258, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint8(Yb + 0, Qb), !0
    }

    function PQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
      const mb = bb.NF(320, Lb, 48 + fb.length);
      if (mb < 0) return !1;
      const Ab = bb.view;
      Ab.setUint32(mb + 0, Qb, !0), Ab.setUint16(mb + 4, Yb, !0), Ab.setUint16(mb + 6, Vb, !0), Ab.setUint32(mb + 8, Hb, !0);
      for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat64(mb + 12 + 8 * Fb, Sb[Fb], !0);
      for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat32(mb + 36 + 4 * Fb, rb[Fb], !0);
      return FQ(Ab).set(fb, Ab.byteOffset + mb + 48), !0
    }

    function gQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
      const mb = bb.NF(321, Lb, 48 + fb.length);
      if (mb < 0) return !1;
      const Ab = bb.view;
      Ab.setUint32(mb + 0, Qb, !0), Ab.setInt32(mb + 4, Yb, !0), Ab.setUint16(mb + 8, Vb, !0), Ab.setUint16(mb + 10, Hb, !0);
      for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat64(mb + 12 + 8 * Fb, Sb[Fb], !0);
      for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat32(mb + 36 + 4 * Fb, rb[Fb], !0);
      return FQ(Ab).set(fb, Ab.byteOffset + mb + 48), !0
    }

    function JQ(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      const rb = bb.NF(322, Lb, 44 + Sb.length);
      if (rb < 0) return !1;
      const fb = bb.view;
      fb.setUint32(rb + 0, Qb, !0), fb.setUint32(rb + 4, Yb, !0);
      for (let mb = 0; mb < 3; mb++) fb.setFloat64(rb + 8 + 8 * mb, Vb[mb], !0);
      for (let mb = 0; mb < 3; mb++) fb.setFloat32(rb + 32 + 4 * mb, Hb[mb], !0);
      return FQ(fb).set(Sb, fb.byteOffset + rb + 44), !0
    }

    function eQ(bb, Lb, Qb) {
      const Yb = bb.NF(323, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint32(Yb + 0, Qb, !0), !0
    }

    function KQ(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = bb.NF(324, Lb, 32 + Hb.length);
      if (Sb < 0) return !1;
      const rb = bb.view;
      rb.setUint32(Sb + 0, Qb, !0), rb.setUint32(Sb + 4, Yb, !0);
      for (let fb = 0; fb < 3; fb++) rb.setFloat64(Sb + 8 + 8 * fb, Vb[fb], !0);
      return FQ(rb).set(Hb, rb.byteOffset + Sb + 32), !0
    }

    function pQ(bb, Lb) {
      return !(bb.NF(325, Lb, 0) < 0)
    }

    function MQ(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = bb.NF(384, Lb, 16);
      if (Sb < 0) return !1;
      const rb = bb.view;
      return rb.setUint32(Sb + 0, Qb, !0), rb.setUint32(Sb + 4, Yb, !0), rb.setFloat32(Sb + 8, Vb, !0), rb.setFloat32(Sb + 12, Hb, !0), !0
    }

    function oQ(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      const rb = bb.NF(385, Lb, 36 + Sb.length);
      if (rb < 0) return !1;
      const fb = bb.view;
      fb.setUint32(rb + 0, Qb, !0), fb.setUint32(rb + 4, Yb, !0);
      for (let mb = 0; mb < 3; mb++) fb.setFloat64(rb + 8 + 8 * mb, Vb[mb], !0);
      return fb.setUint32(rb + 32, Hb, !0), FQ(fb).set(Sb, fb.byteOffset + rb + 36), !0
    }

    function jQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
      const mb = bb.NF(386, Lb, 56 + fb.length);
      if (mb < 0) return !1;
      const Ab = bb.view;
      Ab.setUint32(mb + 0, Qb, !0), Ab.setUint8(mb + 4, Yb);
      for (let Fb = 0; Fb < 4; Fb++) Ab.setFloat32(mb + 8 + 4 * Fb, Vb[Fb], !0);
      for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat64(mb + 24 + 8 * Fb, Hb[Fb], !0);
      return Ab.setUint32(mb + 48, Sb, !0), Ab.setUint32(mb + 52, rb, !0), FQ(Ab).set(fb, Ab.byteOffset + mb + 56), !0
    }

    function IQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb) {
      const mb = bb.NF(387, Lb, 56);
      if (mb < 0) return !1;
      const Ab = bb.view;
      Ab.setUint32(mb + 0, Qb, !0), Ab.setUint16(mb + 4, Yb, !0), Ab.setUint8(mb + 6, Vb);
      for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat64(mb + 8 + 8 * Fb, Hb[Fb], !0);
      for (let Fb = 0; Fb < 2; Fb++) Ab.setFloat32(mb + 32 + 4 * Fb, Sb[Fb], !0);
      Ab.setFloat32(mb + 40, rb, !0);
      for (let Fb = 0; Fb < 3; Fb++) Ab.setFloat32(mb + 44 + 4 * Fb, fb[Fb], !0);
      return !0
    }

    function EQ(bb, Lb, Qb) {
      const Yb = bb.NF(388, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint32(Yb + 0, Qb, !0), !0
    }

    function OQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(389, Lb, 8);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      return Hb.setInt32(Vb + 0, Qb, !0), Hb.setFloat32(Vb + 4, Yb, !0), !0
    }

    function BQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(390, Lb, 8);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      return Hb.setInt32(Vb + 0, Qb, !0), Hb.setFloat32(Vb + 4, Yb, !0), !0
    }

    function hQ(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = bb.NF(391, Lb, 12);
      if (Sb < 0) return !1;
      const rb = bb.view;
      return rb.setFloat32(Sb + 0, Qb, !0), rb.setFloat32(Sb + 4, Yb, !0), rb.setUint8(Sb + 8, Vb), rb.setUint8(Sb + 9, Hb), !0
    }

    function tQ(bb, Lb, Qb) {
      const Yb = bb.NF(392, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint32(Yb + 0, Qb, !0), !0
    }

    function CQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb.NF(393, Lb, 12);
      if (Hb < 0) return !1;
      const Sb = bb.view;
      return Sb.setUint32(Hb + 0, Qb, !0), Sb.setUint16(Hb + 4, Yb, !0), Sb.setFloat32(Hb + 8, Vb, !0), !0
    }

    function qQ(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb) {
      const wb = bb.NF(394, Lb, 56 + Fb.length);
      if (wb < 0) return !1;
      const Xb = bb.view;
      Xb.setUint32(wb + 0, Qb, !0), Xb.setUint16(wb + 4, Yb, !0), Xb.setUint8(wb + 6, Vb), Xb.setUint8(wb + 7, Hb);
      for (let Gb = 0; Gb < 3; Gb++) Xb.setFloat64(wb + 8 + 8 * Gb, Sb[Gb], !0);
      Xb.setFloat32(wb + 32, rb, !0), Xb.setInt32(wb + 36, fb, !0);
      for (let Gb = 0; Gb < 3; Gb++) Xb.setFloat32(wb + 40 + 4 * Gb, mb[Gb], !0);
      return Xb.setFloat32(wb + 52, Ab, !0), FQ(Xb).set(Fb, Xb.byteOffset + wb + 56), !0
    }

    function uQ(bb, Lb, Qb) {
      const Yb = bb.NF(398, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setUint32(Yb + 0, Qb, !0), !0
    }

    function cQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb.NF(399, Lb, 12);
      if (Hb < 0) return !1;
      const Sb = bb.view;
      return Sb.setUint32(Hb + 0, Qb, !0), Sb.setUint32(Hb + 4, Yb, !0), Sb.setFloat32(Hb + 8, Vb, !0), !0
    }

    function yQ(bb, Lb, Qb) {
      const Yb = bb.NF(448, Lb, 4);
      if (Yb < 0) return !1;
      return bb.view.setFloat32(Yb + 0, Qb, !0), !0
    }

    function WQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(450, Lb, 12);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      for (let Sb = 0; Sb < 2; Sb++) Hb.setFloat32(Vb + 0 + 4 * Sb, Qb[Sb], !0);
      return Hb.setUint8(Vb + 8, Yb), !0
    }

    function DQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(452, Lb, 8);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      return Hb.setFloat32(Vb + 0, Qb, !0), Hb.setUint8(Vb + 4, Yb), !0
    }

    function UQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb.NF(454, Lb, 4);
      if (Hb < 0) return !1;
      const Sb = bb.view;
      return Sb.setUint8(Hb + 0, Qb), Sb.setUint8(Hb + 1, Yb), Sb.setUint8(Hb + 2, Vb), !0
    }

    function ZQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(455, Lb, 40);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      for (let Sb = 0; Sb < 9; Sb++) Hb.setInt32(Vb + 0 + 4 * Sb, Qb[Sb], !0);
      return Hb.setUint32(Vb + 36, Yb, !0), !0
    }

    function nQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(456, Lb, 8);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      return Hb.setFloat32(Vb + 0, Qb, !0), Hb.setUint8(Vb + 4, Yb), !0
    }

    function vQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb.NF(457, Lb, 16);
      if (Hb < 0) return !1;
      const Sb = bb.view;
      for (let rb = 0; rb < 3; rb++) Sb.setInt32(Hb + 0 + 4 * rb, Qb[rb], !0);
      for (let rb = 0; rb < 3; rb++) Sb.setInt8(Hb + 12 + 1 * rb, Yb[rb]);
      return Sb.setUint8(Hb + 15, Vb), !0
    }

    function RQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(458, Lb, 16);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      for (let Sb = 0; Sb < 3; Sb++) Hb.setFloat32(Vb + 0 + 4 * Sb, Qb[Sb], !0);
      return Hb.setFloat32(Vb + 12, Yb, !0), !0
    }

    function dQ(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(530, Lb, 4 + Yb.length);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      return Hb.setUint8(Vb + 0, Qb), FQ(Hb).set(Yb, Hb.byteOffset + Vb + 4), !0
    }

    function bY(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = bb.NF(531, Lb, 12 + Hb.length);
      if (Sb < 0) return !1;
      const rb = bb.view;
      return rb.setFloat32(Sb + 0, Qb, !0), rb.setFloat32(Sb + 4, Yb, !0), rb.setUint32(Sb + 8, Vb, !0), FQ(rb).set(Hb, rb.byteOffset + Sb + 12), !0
    }

    function LY(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = bb.NF(532, Lb, 12 + Hb.length);
      if (Sb < 0) return !1;
      const rb = bb.view;
      return rb.setInt32(Sb + 0, Qb, !0), rb.setInt32(Sb + 4, Yb, !0), rb.setUint32(Sb + 8, Vb, !0), FQ(rb).set(Hb, rb.byteOffset + Sb + 12), !0
    }

    function QY(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb.NF(533, Lb, 8 + Vb.length);
      if (Hb < 0) return !1;
      const Sb = bb.view;
      return Sb.setInt32(Hb + 0, Qb, !0), Sb.setInt32(Hb + 4, Yb, !0), FQ(Sb).set(Vb, Sb.byteOffset + Hb + 8), !0
    }

    function YY(bb, Lb) {
      return !(bb.NF(576, Lb, 0) < 0)
    }

    function VY(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = bb.NF(577, Lb, 36 + Hb.length);
      if (Sb < 0) return !1;
      const rb = bb.view;
      rb.setUint8(Sb + 0, Qb);
      for (let fb = 0; fb < 16; fb++) rb.setUint8(Sb + 4 + 1 * fb, Yb[fb]);
      for (let fb = 0; fb < 16; fb++) rb.setUint8(Sb + 20 + 1 * fb, Vb[fb]);
      return FQ(rb).set(Hb, rb.byteOffset + Sb + 36), !0
    }

    function HY(bb, Lb, Qb, Yb) {
      const Vb = bb.NF(578, Lb, 4 + Yb.length);
      if (Vb < 0) return !1;
      const Hb = bb.view;
      return Hb.setUint8(Vb + 0, Qb), FQ(Hb).set(Yb, Hb.byteOffset + Vb + 4), !0
    }

    function SY(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
      const fb = bb.NF(579, Lb, 36);
      if (fb < 0) return !1;
      const mb = bb.view;
      return mb.setFloat64(fb + 0, Qb, !0), mb.setFloat64(fb + 8, Yb, !0), mb.setFloat64(fb + 16, Vb, !0), mb.setFloat64(fb + 24, Hb, !0), mb.setUint16(fb + 32, Sb, !0), mb.setUint8(fb + 34, rb), !0
    }
    class rY {
      constructor(bb, Lb) {
        this.core = bb, this.afterCall = Lb
      }
      canModify(bb, Lb, Qb) {
        const Yb = this.core.Qfb(bb, Lb, Qb);
        return this.afterCall(), Yb
      }
      terrainBlocked(bb, Lb, Qb, Yb, Vb) {
        const Hb = this.core.xmb(bb, Lb, Qb, Yb, Vb);
        return this.afterCall(), Hb
      }
      Dk(bb, Lb, Qb, Yb) {
        const Vb = this.core.iX(bb, Lb, Qb, Yb);
        return this.afterCall(), Vb
      }
      blockData(bb, Lb, Qb) {
        const Yb = this.core.mrb(bb, Lb, Qb);
        return this.afterCall(), Yb
      }
      cameraSweep(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
        const rb = this.core.Lfb(bb, Lb, Qb, Yb, Vb, Hb, Sb);
        return this.afterCall(), rb
      }
      hasServerTarget(bb) {
        const Lb = this.core.sfb(bb);
        return this.afterCall(), Lb
      }
      entityInteractable(bb) {
        const Lb = this.core.kfb(bb);
        return this.afterCall(), Lb
      }
      entityCrouching(bb) {
        const Lb = this.core.Xfb(bb);
        return this.afterCall(), Lb
      }
      entityDrawn(bb) {
        const Lb = this.core.Gfb(bb);
        return this.afterCall(), Lb
      }
      predictServerPosition(bb, Lb, Qb, Yb) {
        const Vb = this.core.Cfb(bb, Lb, Qb, Yb);
        return this.afterCall(), Vb
      }
      setOtherEntitySetting(bb, Lb, Qb) {
        const Yb = this.core.fmb(bb, Lb, Qb);
        return this.afterCall(), Yb
      }
      entityInfoBatch(bb) {
        const Lb = this.core.Tfb(bb);
        return this.afterCall(), Lb
      }
      entityName(bb) {
        const Lb = this.core.Srb(bb);
        return this.afterCall(), Lb
      }
      hasEffect(bb, Lb) {
        const Qb = this.core.frb(bb, Lb);
        return this.afterCall(), Qb
      }
      scratchPtr() {
        const bb = this.core.dfb();
        return this.afterCall(), bb
      }
      invSwap(bb, Lb) {
        const Qb = this.core.Kfb(bb, Lb);
        return this.afterCall(), Qb
      }
      invMove(bb, Lb, Qb) {
        const Yb = this.core.gfb(bb, Lb, Qb);
        return this.afterCall(), Yb
      }
      invQuickMove(bb, Lb, Qb, Yb) {
        const Vb = this.core.Jfb(bb, Lb, Qb, Yb);
        return this.afterCall(), Vb
      }
      invRemove(bb, Lb, Qb) {
        const Yb = this.core.efb(bb, Lb, Qb);
        return this.afterCall(), Yb
      }
      invEnchant(bb, Lb, Qb, Yb, Vb) {
        const Hb = this.core.Pfb(bb, Lb, Qb, Yb, Vb);
        return this.afterCall(), Hb
      }
      craft(bb, Lb, Qb) {
        const Yb = this.core.craft(bb, Lb, Qb);
        return this.afterCall(), Yb
      }
      salvage(bb, Lb, Qb) {
        const Yb = this.core.salvage(bb, Lb, Qb);
        return this.afterCall(), Yb
      }
      selectSlot(bb) {
        const Lb = this.core.bmb(bb);
        return this.afterCall(), Lb
      }
      closeChest() {
        const bb = this.core.Yfb();
        return this.afterCall(), bb
      }
      itemAttributesBatch(bb) {
        const Lb = this.core.pfb(bb);
        return this.afterCall(), Lb
      }
      itemNames() {
        const bb = this.core.dD();
        return this.afterCall(), bb
      }
      blockProps() {
        const bb = this.core.drb();
        return this.afterCall(), bb
      }
      itemProps() {
        const bb = this.core.Mfb();
        return this.afterCall(), bb
      }
      salvageRecipe(bb) {
        const Lb = this.core.Rfb(bb);
        return this.afterCall(), Lb
      }
      craftingView(bb, Lb, Qb) {
        const Yb = this.core.rfb(bb, Lb, Qb);
        return this.afterCall(), Yb
      }
      directorView() {
        const bb = this.core.Ffb();
        return this.afterCall(), bb
      }
      directorDefaultPose() {
        const bb = this.core.ffb();
        return this.afterCall(), bb
      }
      directorEntity(bb) {
        const Lb = this.core.mfb(bb);
        return this.afterCall(), Lb
      }
      directorPose(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = this.core.Afb(bb, Lb, Qb, Yb, Vb, Hb);
        return this.afterCall(), Sb
      }
      passTimings(bb) {
        const Lb = this.core.Ofb(bb);
        return this.afterCall(), Lb
      }
      drawCensus() {
        const bb = this.core.wfb();
        return this.afterCall(), bb
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);