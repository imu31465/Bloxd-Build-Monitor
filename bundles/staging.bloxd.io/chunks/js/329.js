export const id = 329;
export const ids = [329];
export const modules = {
  42791: (OO, yO, EO) => {
    EO.d(yO, {
      $c: () => wO,
      $e: () => IE,
      Ae: () => CE,
      Bf: () => ME,
      C: () => JO,
      Cb: () => dy,
      Cd: () => QO,
      Dc: () => vO,
      Dd: () => by,
      Df: () => yk,
      Eb: () => LO,
      Ee: () => oE,
      Ef: () => kk,
      Fd: () => Cy,
      Fe: () => lE,
      G: () => mO,
      Gc: () => Hy,
      Gf: () => WE,
      Hb: () => DO,
      I: () => pO,
      Ic: () => By,
      Ie: () => iE,
      If: () => FE,
      Jb: () => Uy,
      Jc: () => Ey,
      Jd: () => NO,
      Kb: () => AO,
      L: () => Yy,
      Lc: () => ZO,
      Me: () => eE,
      Mf: () => bE,
      Nc: () => KO,
      Nd: () => Vy,
      O: () => tO,
      Ob: () => OE,
      Od: () => Wy,
      Pf: () => AE,
      Q: () => XO,
      Qc: () => kO,
      Qd: () => Ny,
      Qe: () => sE,
      R: () => dk,
      Rb: () => jO,
      Rd: () => Oy,
      Re: () => xE,
      Rf: () => uE,
      Sc: () => GO,
      Sf: () => qE,
      Te: () => jE,
      Uc: () => ny,
      Ud: () => MO,
      V: () => My,
      Vb: () => SO,
      W: () => WO,
      Wb: () => eO,
      Wf: () => RE,
      Xc: () => bO,
      Xe: () => YE,
      Y: () => ey,
      Yb: () => yy,
      Yd: () => YO,
      Z: () => Sy,
      Zf: () => wE,
      _d: () => cO,
      ac: () => wy,
      ae: () => hO,
      af: () => NE,
      ag: () => TE,
      b: () => zO,
      bb: () => rO,
      d: () => nO,
      db: () => Ay,
      dc: () => PO,
      dd: () => gO,
      df: () => nk,
      dg: () => fE,
      e: () => fO,
      ec: () => sO,
      ee: () => BE,
      ef: () => GE,
      gb: () => qO,
      gc: () => zy,
      ge: () => Lk,
      hc: () => UO,
      hd: () => zE,
      hf: () => pE,
      hg: () => KE,
      i: () => uO,
      id: () => nE,
      if: () => ZE,
      jc: () => RO,
      k: () => HE,
      kb: () => kE,
      kc: () => Qy,
      kd: () => FO,
      ke: () => SE,
      lc: () => HO,
      ld: () => iO,
      lg: () => PE,
      me: () => DE,
      mf: () => mE,
      n: () => dE,
      nb: () => LE,
      ne: () => cE,
      o: () => dO,
      oc: () => ay,
      pc: () => IO,
      pd: () => oO,
      pf: () => JE,
      pg: () => UE,
      qb: () => xO,
      qe: () => XE,
      r: () => Iy,
      rf: () => vE,
      s: () => Xy,
      sg: () => aE,
      t: () => aO,
      tc: () => CO,
      td: () => TO,
      tf: () => zk,
      ub: () => EE,
      uc: () => ry,
      ue: () => tE,
      ug: () => VE,
      v: () => Py,
      vc: () => ky,
      vd: () => lO,
      wb: () => yE,
      we: () => rE,
      wf: () => Ok,
      x: () => VO,
      xg: () => gE,
      yb: () => ty,
      yd: () => gy,
      yf: () => Ek,
      z: () => Ly,
      zc: () => hy,
      zd: () => BO
    });
    const kO = -2147483648,
      LO = 12,
      zO = 12,
      nO = 4095,
      dO = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      BO = {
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
      HO = {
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
      QO = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      hO = {
        Alive: 16
      },
      VO = 32,
      tO = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      gO = {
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
      wO = 4294967295,
      bO = 0,
      DO = 4294967295,
      UO = 4,
      RO = 123,
      KO = -2147483648,
      cO = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      FO = 51,
      fO = 5,
      GO = 4294967295,
      ZO = 4294967295,
      vO = 128,
      JO = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      pO = 16,
      mO = 255,
      jO = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      sO = {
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
      oO = {
        Hotbar: 256,
        Drop: 257
      },
      iO = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      lO = {
        Rate: 0,
        Gyro: 1
      },
      TO = {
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
      uO = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      qO = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      xO = {
        LookPointed: 1,
        Held: 2
      },
      NO = 3,
      IO = {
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
      YO = {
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
      XO = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      aO = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      CO = {
        Stackable: 1
      },
      PO = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      rO = {
        Detail: 1,
        RoomForOne: 2
      },
      WO = {
        HaveIngredients: 1,
        Listed: 2
      },
      AO = {
        HasOpts: 1
      },
      eO = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      SO = {
        Up: 1,
        Down: 2
      },
      MO = {
        TwoD: 1,
        Loop: 2
      },
      Oy = {
        StopAfter: 1
      },
      yy = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      Ey = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      ky = 255,
      Ly = 65535,
      zy = 255,
      ny = 65535,
      dy = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      By = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      Hy = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      Qy = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      hy = 4294967295,
      Vy = 4294967295,
      ty = 255,
      gy = {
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
      wy = {
        critical: 123
      },
      by = 4294967295,
      Dy = {
        BYTES: 4,
        xh: (OO, yO) => OO.getUint32(yO + 0, !0)
      },
      Uy = {
        BYTES: 12,
        serverId: (OO, yO) => OO.getInt32(yO + 0, !0),
        index: (OO, yO) => OO.getUint32(yO + 4, !0),
        kind: (OO, yO) => OO.getUint16(yO + 8, !0)
      },
      Ry = {
        BYTES: 20,
        pos: (OO, yO, EO) => OO.getInt32(yO + 0 + 4 * EO, !0),
        actual: (OO, yO) => OO.getUint32(yO + 12, !0),
        dataLen: (OO, yO) => OO.getUint32(yO + 16, !0)
      },
      Ky = {
        BYTES: 20,
        what: (OO, yO) => OO.getUint8(yO + 0),
        value: (OO, yO) => OO.getInt16(yO + 2, !0),
        pos: (OO, yO, EO) => OO.getInt32(yO + 4 + 4 * EO, !0),
        block: (OO, yO) => OO.getUint32(yO + 16, !0)
      },
      cy = {
        BYTES: 4,
        item: (OO, yO) => OO.getUint16(yO + 0, !0),
        slot: (OO, yO) => OO.getUint8(yO + 2)
      },
      Fy = {
        BYTES: 16,
        target: (OO, yO) => OO.getInt32(yO + 0, !0),
        damage: (OO, yO) => OO.getFloat32(yO + 4, !0),
        distance: (OO, yO) => OO.getFloat32(yO + 8, !0),
        crit: (OO, yO) => OO.getUint8(yO + 12)
      },
      fy = {
        BYTES: 4,
        slot: (OO, yO) => OO.getUint16(yO + 0, !0)
      },
      Gy = {
        BYTES: 20,
        what: (OO, yO) => OO.getUint8(yO + 0),
        value: (OO, yO) => OO.getInt16(yO + 2, !0),
        pos: (OO, yO, EO) => OO.getInt32(yO + 4 + 4 * EO, !0),
        block: (OO, yO) => OO.getUint32(yO + 16, !0)
      },
      Zy = {
        BYTES: 12,
        serverId: (OO, yO) => OO.getInt32(yO + 0, !0),
        index: (OO, yO) => OO.getUint32(yO + 4, !0),
        what: (OO, yO) => OO.getUint16(yO + 8, !0)
      },
      vy = {
        BYTES: 24,
        cx: (OO, yO) => OO.getInt32(yO + 0, !0),
        cy: (OO, yO) => OO.getInt32(yO + 4, !0),
        cz: (OO, yO) => OO.getInt32(yO + 8, !0),
        slot: (OO, yO) => OO.getUint32(yO + 12, !0),
        generation: (OO, yO) => OO.getUint32(yO + 16, !0),
        flags: (OO, yO) => OO.getUint32(yO + 20, !0)
      },
      Jy = {
        BYTES: 44,
        pos: (OO, yO, EO) => OO.getFloat64(yO + 0 + 8 * EO, !0),
        sound: (OO, yO) => OO.getUint16(yO + 24, !0),
        flags: (OO, yO) => OO.getUint16(yO + 26, !0),
        handle: (OO, yO) => OO.getUint32(yO + 28, !0),
        volume: (OO, yO) => OO.getFloat32(yO + 32, !0),
        rate: (OO, yO) => OO.getFloat32(yO + 36, !0),
        refDist: (OO, yO) => OO.getFloat32(yO + 40, !0)
      },
      py = {
        BYTES: 28,
        pos: (OO, yO, EO) => OO.getFloat64(yO + 0 + 8 * EO, !0),
        handle: (OO, yO) => OO.getUint32(yO + 24, !0)
      },
      my = {
        BYTES: 16,
        handle: (OO, yO) => OO.getUint32(yO + 0, !0),
        volume: (OO, yO) => OO.getFloat32(yO + 4, !0),
        rate: (OO, yO) => OO.getFloat32(yO + 8, !0),
        refDist: (OO, yO) => OO.getFloat32(yO + 12, !0)
      },
      jy = {
        BYTES: 12,
        handle: (OO, yO) => OO.getUint32(yO + 0, !0),
        to: (OO, yO) => OO.getFloat32(yO + 4, !0),
        ms: (OO, yO) => OO.getUint16(yO + 8, !0),
        flags: (OO, yO) => OO.getUint16(yO + 10, !0)
      },
      sy = {
        BYTES: 4,
        handle: (OO, yO) => OO.getUint32(yO + 0, !0)
      },
      oy = {
        BYTES: 8,
        reason: (OO, yO) => OO.getUint8(yO + 0),
        code: (OO, yO) => OO.getUint8(yO + 1),
        version: (OO, yO) => OO.getUint32(yO + 4, !0)
      },
      iy = {
        BYTES: 4,
        key: (OO, yO) => OO.getUint8(yO + 0),
        tag: (OO, yO) => OO.getUint8(yO + 1)
      },
      ly = {
        BYTES: 16,
        save: (OO, yO) => OO.getUint32(yO + 0, !0),
        index: (OO, yO) => OO.getUint32(yO + 4, !0),
        ptr: (OO, yO) => OO.getUint32(yO + 8, !0),
        len: (OO, yO) => OO.getUint32(yO + 12, !0)
      },
      Ty = {
        BYTES: 16,
        save: (OO, yO) => OO.getUint32(yO + 0, !0),
        kind: (OO, yO) => OO.getUint8(yO + 4),
        parts: (OO, yO) => OO.getUint32(yO + 8, !0),
        bytes: (OO, yO) => OO.getUint32(yO + 12, !0)
      },
      uy = {
        BYTES: 4,
        totalTicks: (OO, yO) => OO.getUint32(yO + 0, !0)
      },
      qy = {
        BYTES: 24,
        what: (OO, yO) => OO.getUint8(yO + 0),
        int: (OO, yO) => OO.getInt32(yO + 4, !0),
        x: (OO, yO) => OO.getFloat64(yO + 8, !0),
        y: (OO, yO) => OO.getFloat64(yO + 16, !0)
      },
      xy = {
        BYTES: 8,
        what: (OO, yO) => OO.getUint8(yO + 0),
        kind: (OO, yO) => OO.getUint8(yO + 1),
        save: (OO, yO) => OO.getUint32(yO + 4, !0)
      },
      Ny = {
        BYTES: 4,
        Rd: (OO, yO) => OO.getUint16(yO + 0, !0)
      },
      Iy = {
        BYTES: 360,
        eye: (OO, yO, EO) => OO.getFloat64(yO + 0 + 8 * EO, !0),
        localPos: (OO, yO, EO) => OO.getFloat64(yO + 24 + 8 * EO, !0),
        yEO: (OO, yO, EO) => OO.getFloat64(yO + 48 + 8 * EO, !0),
        viewProj: (OO, yO, EO) => OO.getFloat32(yO + 72 + 4 * EO, !0),
        origin: (OO, yO, EO) => OO.getInt32(yO + 136 + 4 * EO, !0),
        heading: (OO, yO) => OO.getFloat32(yO + 148, !0),
        pitch: (OO, yO) => OO.getFloat32(yO + 152, !0),
        tanHalfFovX: (OO, yO) => OO.getFloat32(yO + 156, !0),
        tanHalfFovY: (OO, yO) => OO.getFloat32(yO + 160, !0),
        viewportCss: (OO, yO, EO) => OO.getFloat32(yO + 164 + 4 * EO, !0),
        localVel: (OO, yO, EO) => OO.getFloat32(yO + 172 + 4 * EO, !0),
        actionDir: (OO, yO, EO) => OO.getFloat32(yO + 184 + 4 * EO, !0),
        localId: (OO, yO) => OO.getInt32(yO + 196, !0),
        playerFlags: (OO, yO) => OO.getUint32(yO + 200, !0),
        targetBlock: (OO, yO, EO) => OO.getInt32(yO + 204 + 4 * EO, !0),
        targetAdjacent: (OO, yO, EO) => OO.getInt32(yO + 216 + 4 * EO, !0),
        targetBlockId: (OO, yO) => OO.getUint32(yO + 228, !0),
        targetNormal: (OO, yO, EO) => OO.getInt8(yO + 232 + 1 * EO),
        targetFlags: (OO, yO) => OO.getUint8(yO + 235),
        pickedEntity: (OO, yO) => OO.getInt32(yO + 236, !0),
        breakingPos: (OO, yO, EO) => OO.getInt32(yO + 240 + 4 * EO, !0),
        breakingProgress: (OO, yO) => OO.getFloat32(yO + 252, !0),
        JG: (OO, yO) => OO.getUint16(yO + 256, !0),
        selectedSlot: (OO, yO) => OO.getUint8(yO + 258),
        heldFlags: (OO, yO) => OO.getUint8(yO + 259),
        heldAttrVersion: (OO, yO) => OO.getUint32(yO + 260, !0),
        inventoryVersion: (OO, yO) => OO.getUint32(yO + 264, !0),
        effectsVersion: (OO, yO) => OO.getUint32(yO + 268, !0),
        entitiesVersion: (OO, yO) => OO.getUint32(yO + 272, !0),
        entRenderPtr: (OO, yO) => OO.getUint32(yO + 276, !0),
        entCapacity: (OO, yO) => OO.getUint32(yO + 280, !0),
        frameMs: (OO, yO) => OO.getFloat32(yO + 284, !0),
        fps: (OO, yO) => OO.getFloat32(yO + 288, !0),
        entVisPtr: (OO, yO) => OO.getUint32(yO + 292, !0),
        momentumFrac: (OO, yO) => OO.getFloat32(yO + 296, !0),
        chunkSlotsPtr: (OO, yO) => OO.getUint32(yO + 300, !0),
        chunkSlotsLen: (OO, yO) => OO.getUint32(yO + 304, !0),
        walkThroughPtr: (OO, yO) => OO.getUint32(yO + 308, !0),
        walkThroughLen: (OO, yO) => OO.getUint32(yO + 312, !0),
        audioViewPtr: (OO, yO) => OO.getUint32(yO + 316, !0),
        inventoryViewPtr: (OO, yO) => OO.getUint32(yO + 320, !0),
        eventOverflowGen: (OO, yO) => OO.getUint32(yO + 324, !0),
        eventOverflowMask: (OO, yO) => OO.getUint32(yO + 328, !0),
        promptEntity: (OO, yO) => OO.getInt32(yO + 332, !0),
        replayViewPtr: (OO, yO) => OO.getUint32(yO + 336, !0),
        slotIcon: (OO, yO) => OO.getUint32(yO + 340, !0),
        localDeaths: (OO, yO) => OO.getUint32(yO + 344, !0),
        cameraFar: (OO, yO) => OO.getFloat32(yO + 348, !0),
        gliderBoostFuel: (OO, yO) => OO.getUint32(yO + 352, !0),
        interactLabel: (OO, yO) => OO.getUint16(yO + 356, !0),
        interactIcon: (OO, yO) => OO.getUint16(yO + 358, !0)
      },
      Yy = {
        BYTES: 16,
        voxelsPtr: (OO, yO) => OO.getUint32(yO + 0, !0),
        version: (OO, yO) => OO.getUint32(yO + 4, !0),
        generation: (OO, yO) => OO.getUint32(yO + 8, !0),
        held: (OO, yO) => OO.getUint32(yO + 12, !0)
      },
      Xy = {
        BYTES: 64,
        listener: (OO, yO, EO) => OO.getFloat64(yO + 0 + 8 * EO, !0),
        forward: (OO, yO, EO) => OO.getFloat32(yO + 24 + 4 * EO, !0),
        up: (OO, yO, EO) => OO.getFloat32(yO + 36 + 4 * EO, !0),
        dropped: (OO, yO) => OO.getUint32(yO + 48, !0),
        unfollowed: (OO, yO) => OO.getUint32(yO + 52, !0),
        underwater: (OO, yO) => OO.getUint32(yO + 56, !0),
        waterNear: (OO, yO) => OO.getUint32(yO + 60, !0)
      },
      ay = {
        BYTES: 8,
        item: (OO, yO) => OO.getUint16(yO + 0, !0),
        amount: (OO, yO) => OO.getUint16(yO + 2, !0),
        attrVersion: (OO, yO) => OO.getUint32(yO + 4, !0)
      },
      Cy = {
        BYTES: 76,
        version: (OO, yO) => OO.getUint32(yO + 0, !0),
        state: (OO, yO) => OO.getUint8(yO + 4),
        cameraMode: (OO, yO) => OO.getUint8(yO + 5),
        xh: (OO, yO) => OO.getUint32(yO + 8, !0),
        totalTicks: (OO, yO) => OO.getUint32(yO + 12, !0),
        speed: (OO, yO) => OO.getFloat32(yO + 16, !0),
        markIn: (OO, yO) => OO.getUint32(yO + 20, !0),
        markOut: (OO, yO) => OO.getUint32(yO + 24, !0),
        editVersion: (OO, yO) => OO.getUint32(yO + 28, !0),
        drops: (OO, yO, EO) => OO.getUint32(yO + 32 + 4 * EO, !0)
      },
      Py = {
        BYTES: 6,
        flags: (OO, yO) => OO.getUint8(yO + 0),
        harvestType: (OO, yO) => OO.getUint8(yO + 1),
        harvestLevel: (OO, yO) => OO.getUint8(yO + 2),
        attachedTop: (OO, yO) => OO.getUint16(yO + 4, !0)
      },
      ry = {
        BYTES: 3,
        flags: (OO, yO) => OO.getUint8(yO + 0),
        harvests: (OO, yO) => OO.getUint8(yO + 1),
        level: (OO, yO) => OO.getUint8(yO + 2)
      },
      Wy = {
        BYTES: 12,
        item: (OO, yO) => OO.getUint32(yO + 0, !0),
        amount: (OO, yO) => OO.getFloat64(yO + 4, !0)
      },
      Ay = {
        BYTES: 16,
        recipes: (OO, yO) => OO.getUint32(yO + 0, !0),
        ingredients: (OO, yO) => OO.getUint32(yO + 4, !0),
        craftAllTimes: (OO, yO) => OO.getUint32(yO + 8, !0),
        flags: (OO, yO) => OO.getUint32(yO + 12, !0)
      },
      ey = {
        BYTES: 10,
        item: (OO, yO) => OO.getUint16(yO + 0, !0),
        recipe: (OO, yO) => OO.getUint16(yO + 2, !0),
        produces: (OO, yO) => OO.getUint16(yO + 4, !0),
        requires: (OO, yO) => OO.getUint16(yO + 6, !0),
        flags: (OO, yO) => OO.getUint8(yO + 8)
      },
      Sy = {
        BYTES: 4,
        amount: (OO, yO) => OO.getUint16(yO + 0, !0),
        items: (OO, yO) => OO.getUint16(yO + 2, !0)
      },
      My = {
        BYTES: 8,
        amount: (OO, yO) => OO.getUint32(yO + 0, !0),
        item: (OO, yO) => OO.getUint16(yO + 4, !0),
        from: (OO, yO) => OO.getUint16(yO + 6, !0)
      },
      OE = {
        BYTES: 16,
        serverId: (OO, yO) => OO.getInt32(yO + 0, !0),
        len: (OO, yO) => OO.getUint32(yO + 4, !0),
        kind: (OO, yO) => OO.getUint16(yO + 8, !0),
        variation: (OO, yO) => OO.getUint16(yO + 10, !0),
        pose: (OO, yO) => OO.getUint8(yO + 12),
        meta: (OO, yO) => OO.getUint8(yO + 13),
        mesh: (OO, yO) => OO.getUint8(yO + 14),
        flags: (OO, yO) => OO.getUint8(yO + 15)
      },
      yE = {
        BYTES: 104,
        terrainOpaque: (OO, yO) => OO.getUint32(yO + 0, !0),
        terrainTransparent: (OO, yO) => OO.getUint32(yO + 4, !0),
        terrainPack: (OO, yO) => OO.getUint32(yO + 8, !0),
        earthSky: (OO, yO) => OO.getUint32(yO + 12, !0),
        skyMeshes: (OO, yO) => OO.getUint32(yO + 16, !0),
        regular: (OO, yO) => OO.getUint32(yO + 20, !0),
        thin: (OO, yO) => OO.getUint32(yO + 24, !0),
        line: (OO, yO) => OO.getUint32(yO + 28, !0),
        text: (OO, yO) => OO.getUint32(yO + 32, !0),
        particles: (OO, yO) => OO.getUint32(yO + 36, !0),
        terrainParts: (OO, yO) => OO.getUint32(yO + 40, !0),
        terrainCompiling: (OO, yO) => OO.getUint32(yO + 44, !0),
        ringCopiesMax: (OO, yO) => OO.getUint32(yO + 48, !0),
        ringBusyWrites: (OO, yO) => OO.getUint32(yO + 52, !0),
        glCalls: (OO, yO) => OO.getUint32(yO + 56, !0),
        glDraws: (OO, yO) => OO.getUint32(yO + 60, !0),
        glBufferBinds: (OO, yO) => OO.getUint32(yO + 64, !0),
        glRangeBinds: (OO, yO) => OO.getUint32(yO + 68, !0),
        glAttributes: (OO, yO) => OO.getUint32(yO + 72, !0),
        glUniforms: (OO, yO) => OO.getUint32(yO + 76, !0),
        glBufferWrites: (OO, yO) => OO.getUint32(yO + 80, !0),
        glBufferBytes: (OO, yO) => OO.getUint32(yO + 84, !0),
        glTextureUploads: (OO, yO) => OO.getUint32(yO + 88, !0),
        glTextureBytes: (OO, yO) => OO.getUint32(yO + 92, !0),
        glPrograms: (OO, yO) => OO.getUint32(yO + 96, !0),
        glTextureBinds: (OO, yO) => OO.getUint32(yO + 100, !0)
      },
      EE = {
        BYTES: 16,
        fov: (OO, yO) => OO.getFloat32(yO + 0, !0),
        baseFov: (OO, yO) => OO.getFloat32(yO + 4, !0),
        aspect: (OO, yO) => OO.getFloat32(yO + 8, !0),
        bodyHeading: (OO, yO) => OO.getFloat32(yO + 12, !0)
      },
      kE = {
        BYTES: 32,
        eye: (OO, yO, EO) => OO.getFloat64(yO + 0 + 8 * EO, !0),
        heading: (OO, yO) => OO.getFloat32(yO + 24, !0),
        pitch: (OO, yO) => OO.getFloat32(yO + 28, !0)
      },
      LE = {
        BYTES: 48,
        feet: (OO, yO, EO) => OO.getFloat64(yO + 0 + 8 * EO, !0),
        eyeHeight: (OO, yO) => OO.getFloat32(yO + 24, !0),
        heading: (OO, yO) => OO.getFloat32(yO + 28, !0),
        headingIsDrawn: (OO, yO) => OO.getUint32(yO + 32, !0),
        pitch: (OO, yO) => OO.getFloat32(yO + 36, !0),
        lookHeading: (OO, yO) => OO.getFloat32(yO + 40, !0),
        armourWorn: (OO, yO) => OO.getUint32(yO + 44, !0)
      },
      zE = 32,
      nE = 63,
      dE = {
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

    function BE(OO, yO, EO, kO, LO) {
      var zO, nO, dO, BO, HO, QO, hO, VO, tO, gO, wO, bO, DO, UO, RO, KO, cO, FO, fO, GO, ZO, vO, JO, pO, mO;
      switch (OO) {
        case 32:
          return 4 === kO && (null === (zO = LO.tickEnd) || void 0 === zO || zO.call(LO, Dy.xh(yO, EO)), !0);
        case 33:
          return 12 === kO && (null === (nO = LO.entitySpawned) || void 0 === nO || nO.call(LO, Uy.serverId(yO, EO), Uy.index(yO, EO), Uy.kind(yO, EO)), !0);
        case 34:
          return 12 === kO && (null === (dO = LO.entityDespawned) || void 0 === dO || dO.call(LO, Uy.serverId(yO, EO), Uy.index(yO, EO), Uy.kind(yO, EO)), !0);
        case 39:
          return !(kO < 20) && (null === (BO = LO.changeBlockFail) || void 0 === BO || BO.call(LO, Ry.pos(yO, EO, 0), Ry.pos(yO, EO, 1), Ry.pos(yO, EO, 2), Ry.actual(yO, EO), Ry.dataLen(yO, EO), EO + 20, kO - 20), !0);
        case 46:
          return 0 === kO && (null === (HO = LO.changeBlockFailEnd) || void 0 === HO || HO.call(LO), !0);
        case 48:
          return 20 === kO && (null === (QO = LO.inventoryEvent) || void 0 === QO || QO.call(LO, Ky.what(yO, EO), Ky.value(yO, EO), Ky.pos(yO, EO, 0), Ky.pos(yO, EO, 1), Ky.pos(yO, EO, 2), Ky.block(yO, EO)), !0);
        case 49:
          return 4 === kO && (null === (hO = LO.heldItemChanged) || void 0 === hO || hO.call(LO, cy.item(yO, EO), cy.slot(yO, EO)), !0);
        case 50:
          return 16 === kO && (null === (VO = LO.shotDamage) || void 0 === VO || VO.call(LO, Fy.target(yO, EO), Fy.damage(yO, EO), Fy.distance(yO, EO), Fy.crit(yO, EO)), !0);
        case 51:
          return !(kO < 4) && (null === (tO = LO.enchantOffer) || void 0 === tO || tO.call(LO, fy.slot(yO, EO), EO + 4, kO - 4), !0);
        case 52:
          return !(kO < 20) && (null === (gO = LO.uiEvent) || void 0 === gO || gO.call(LO, Gy.what(yO, EO), Gy.value(yO, EO), Gy.pos(yO, EO, 0), Gy.pos(yO, EO, 1), Gy.pos(yO, EO, 2), Gy.block(yO, EO), EO + 20, kO - 20), !0);
        case 53:
          return 12 === kO && (null === (wO = LO.entityInfoChanged) || void 0 === wO || wO.call(LO, Zy.serverId(yO, EO), Zy.index(yO, EO), Zy.what(yO, EO)), !0);
        case 55:
          return 24 === kO && (null === (bO = LO.chunkSlot) || void 0 === bO || bO.call(LO, vy.cx(yO, EO), vy.cy(yO, EO), vy.cz(yO, EO), vy.slot(yO, EO), vy.generation(yO, EO), vy.flags(yO, EO)), !0);
        case 40:
          return 44 === kO && (null === (DO = LO.playSound) || void 0 === DO || DO.call(LO, Jy.pos(yO, EO, 0), Jy.pos(yO, EO, 1), Jy.pos(yO, EO, 2), Jy.sound(yO, EO), Jy.flags(yO, EO), Jy.handle(yO, EO), Jy.volume(yO, EO), Jy.rate(yO, EO), Jy.refDist(yO, EO)), !0);
        case 41:
          return 28 === kO && (null === (UO = LO.soundPos) || void 0 === UO || UO.call(LO, py.pos(yO, EO, 0), py.pos(yO, EO, 1), py.pos(yO, EO, 2), py.handle(yO, EO)), !0);
        case 42:
          return 16 === kO && (null === (RO = LO.soundSet) || void 0 === RO || RO.call(LO, my.handle(yO, EO), my.volume(yO, EO), my.rate(yO, EO), my.refDist(yO, EO)), !0);
        case 43:
          return 12 === kO && (null === (KO = LO.soundFade) || void 0 === KO || KO.call(LO, jy.handle(yO, EO), jy.to(yO, EO), jy.ms(yO, EO), jy.flags(yO, EO)), !0);
        case 44:
          return 4 === kO && (null === (cO = LO.soundStop) || void 0 === cO || cO.call(LO, sy.handle(yO, EO)), !0);
        case 45:
          return 0 === kO && (null === (FO = LO.soundReset) || void 0 === FO || FO.call(LO), !0);
        case 56:
          return 8 === kO && (null === (fO = LO.replayFailed) || void 0 === fO || fO.call(LO, oy.reason(yO, EO), oy.code(yO, EO), oy.version(yO, EO)), !0);
        case 57:
          return !(kO < 4) && (null === (GO = LO.replayOption) || void 0 === GO || GO.call(LO, iy.key(yO, EO), iy.tag(yO, EO), EO + 4, kO - 4), !0);
        case 58:
          return 16 === kO && (null === (ZO = LO.replayFilePart) || void 0 === ZO || ZO.call(LO, ly.save(yO, EO), ly.index(yO, EO), ly.ptr(yO, EO), ly.len(yO, EO)), !0);
        case 59:
          return 16 === kO && (null === (vO = LO.replayFileReady) || void 0 === vO || vO.call(LO, Ty.save(yO, EO), Ty.kind(yO, EO), Ty.parts(yO, EO), Ty.bytes(yO, EO)), !0);
        case 60:
          return !(kO < 4) && (null === (JO = LO.replayOpened) || void 0 === JO || JO.call(LO, uy.totalTicks(yO, EO), EO + 4, kO - 4), !0);
        case 61:
          return !(kO < 24) && (null === (pO = LO.replayUiEvent) || void 0 === pO || pO.call(LO, qy.what(yO, EO), qy.int(yO, EO), qy.x(yO, EO), qy.y(yO, EO), EO + 24, kO - 24), !0);
        case 62:
          return 8 === kO && (null === (mO = LO.recorderEvent) || void 0 === mO || mO.call(LO, xy.what(yO, EO), xy.kind(yO, EO), xy.save(yO, EO)), !0);
        default:
          return !1
      }
    }
    const HE = {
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
    let QE = new Uint8Array(0);

    function hE(OO) {
      return QE.buffer !== OO.buffer && (QE = new Uint8Array(OO.buffer)), QE
    }

    function VE(OO, yO, EO) {
      const kO = OO.ph(66, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint8(kO + 0, EO), !0
    }

    function tE(OO, yO, EO) {
      const kO = OO.ph(67, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint32(kO + 0, EO, !0), !0
    }

    function gE(OO, yO, EO) {
      const kO = OO.ph(68, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint8(kO + 0, EO), !0
    }

    function wE(OO, yO, EO, kO) {
      const LO = OO.ph(69, yO, 4 + kO.length);
      if (LO < 0) return !1;
      const zO = OO.view;
      return zO.setUint8(LO + 0, EO), hE(zO).set(kO, zO.byteOffset + LO + 4), !0
    }

    function bE(OO, yO, EO, kO, LO) {
      const zO = OO.ph(128, yO, 4 + LO.length);
      if (zO < 0) return !1;
      const nO = OO.view;
      return nO.setUint8(zO + 0, EO), nO.setUint16(zO + 2, kO, !0), hE(nO).set(LO, nO.byteOffset + zO + 4), !0
    }

    function DE(OO, yO, EO) {
      const kO = OO.ph(131, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setInt32(kO + 0, EO, !0), !0
    }

    function UE(OO, yO, EO) {
      const kO = OO.ph(132, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint32(kO + 0, EO, !0), !0
    }

    function RE(OO, yO, EO) {
      const kO = OO.ph(133, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint32(kO + 0, EO, !0), !0
    }

    function KE(OO, yO, EO) {
      const kO = OO.ph(144, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint8(kO + 0, EO), !0
    }

    function cE(OO, yO, EO, kO, LO) {
      const zO = OO.ph(145, yO, 12);
      if (zO < 0) return !1;
      const nO = OO.view;
      return nO.setInt32(zO + 0, EO, !0), nO.setInt32(zO + 4, kO, !0), nO.setInt32(zO + 8, LO, !0), !0
    }

    function FE(OO, yO, EO, kO) {
      const LO = OO.ph(256, yO, 4 + kO.length);
      if (LO < 0) return !1;
      const zO = OO.view;
      return zO.setUint16(LO + 0, EO, !0), hE(zO).set(kO, zO.byteOffset + LO + 4), !0
    }

    function fE(OO, yO, EO) {
      const kO = OO.ph(258, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint8(kO + 0, EO), !0
    }

    function GE(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
      const HO = OO.ph(320, yO, 48 + BO.length);
      if (HO < 0) return !1;
      const QO = OO.view;
      QO.setUint32(HO + 0, EO, !0), QO.setUint16(HO + 4, kO, !0), QO.setUint16(HO + 6, LO, !0), QO.setUint32(HO + 8, zO, !0);
      for (let hO = 0; hO < 3; hO++) QO.setFloat64(HO + 12 + 8 * hO, nO[hO], !0);
      for (let hO = 0; hO < 3; hO++) QO.setFloat32(HO + 36 + 4 * hO, dO[hO], !0);
      return hE(QO).set(BO, QO.byteOffset + HO + 48), !0
    }

    function ZE(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
      const HO = OO.ph(321, yO, 48 + BO.length);
      if (HO < 0) return !1;
      const QO = OO.view;
      QO.setUint32(HO + 0, EO, !0), QO.setInt32(HO + 4, kO, !0), QO.setUint16(HO + 8, LO, !0), QO.setUint16(HO + 10, zO, !0);
      for (let hO = 0; hO < 3; hO++) QO.setFloat64(HO + 12 + 8 * hO, nO[hO], !0);
      for (let hO = 0; hO < 3; hO++) QO.setFloat32(HO + 36 + 4 * hO, dO[hO], !0);
      return hE(QO).set(BO, QO.byteOffset + HO + 48), !0
    }

    function vE(OO, yO, EO, kO, LO, zO, nO) {
      const dO = OO.ph(322, yO, 44 + nO.length);
      if (dO < 0) return !1;
      const BO = OO.view;
      BO.setUint32(dO + 0, EO, !0), BO.setUint32(dO + 4, kO, !0);
      for (let HO = 0; HO < 3; HO++) BO.setFloat64(dO + 8 + 8 * HO, LO[HO], !0);
      for (let HO = 0; HO < 3; HO++) BO.setFloat32(dO + 32 + 4 * HO, zO[HO], !0);
      return hE(BO).set(nO, BO.byteOffset + dO + 44), !0
    }

    function JE(OO, yO, EO) {
      const kO = OO.ph(323, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint32(kO + 0, EO, !0), !0
    }

    function pE(OO, yO, EO, kO, LO, zO) {
      const nO = OO.ph(324, yO, 32 + zO.length);
      if (nO < 0) return !1;
      const dO = OO.view;
      dO.setUint32(nO + 0, EO, !0), dO.setUint32(nO + 4, kO, !0);
      for (let BO = 0; BO < 3; BO++) dO.setFloat64(nO + 8 + 8 * BO, LO[BO], !0);
      return hE(dO).set(zO, dO.byteOffset + nO + 32), !0
    }

    function mE(OO, yO) {
      return !(OO.ph(325, yO, 0) < 0)
    }

    function jE(OO, yO, EO, kO, LO, zO) {
      const nO = OO.ph(384, yO, 16);
      if (nO < 0) return !1;
      const dO = OO.view;
      return dO.setUint32(nO + 0, EO, !0), dO.setUint32(nO + 4, kO, !0), dO.setFloat32(nO + 8, LO, !0), dO.setFloat32(nO + 12, zO, !0), !0
    }

    function sE(OO, yO, EO, kO, LO, zO, nO) {
      const dO = OO.ph(385, yO, 36 + nO.length);
      if (dO < 0) return !1;
      const BO = OO.view;
      BO.setUint32(dO + 0, EO, !0), BO.setUint32(dO + 4, kO, !0);
      for (let HO = 0; HO < 3; HO++) BO.setFloat64(dO + 8 + 8 * HO, LO[HO], !0);
      return BO.setUint32(dO + 32, zO, !0), hE(BO).set(nO, BO.byteOffset + dO + 36), !0
    }

    function oE(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
      const HO = OO.ph(386, yO, 56 + BO.length);
      if (HO < 0) return !1;
      const QO = OO.view;
      QO.setUint32(HO + 0, EO, !0), QO.setUint8(HO + 4, kO);
      for (let hO = 0; hO < 4; hO++) QO.setFloat32(HO + 8 + 4 * hO, LO[hO], !0);
      for (let hO = 0; hO < 3; hO++) QO.setFloat64(HO + 24 + 8 * hO, zO[hO], !0);
      return QO.setUint32(HO + 48, nO, !0), QO.setUint32(HO + 52, dO, !0), hE(QO).set(BO, QO.byteOffset + HO + 56), !0
    }

    function iE(OO, yO, EO, kO, LO, zO, nO, dO, BO) {
      const HO = OO.ph(387, yO, 56);
      if (HO < 0) return !1;
      const QO = OO.view;
      QO.setUint32(HO + 0, EO, !0), QO.setUint16(HO + 4, kO, !0), QO.setUint8(HO + 6, LO);
      for (let hO = 0; hO < 3; hO++) QO.setFloat64(HO + 8 + 8 * hO, zO[hO], !0);
      for (let hO = 0; hO < 2; hO++) QO.setFloat32(HO + 32 + 4 * hO, nO[hO], !0);
      QO.setFloat32(HO + 40, dO, !0);
      for (let hO = 0; hO < 3; hO++) QO.setFloat32(HO + 44 + 4 * hO, BO[hO], !0);
      return !0
    }

    function lE(OO, yO, EO) {
      const kO = OO.ph(388, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint32(kO + 0, EO, !0), !0
    }

    function TE(OO, yO, EO, kO) {
      const LO = OO.ph(389, yO, 8);
      if (LO < 0) return !1;
      const zO = OO.view;
      return zO.setInt32(LO + 0, EO, !0), zO.setFloat32(LO + 4, kO, !0), !0
    }

    function uE(OO, yO, EO, kO) {
      const LO = OO.ph(390, yO, 8);
      if (LO < 0) return !1;
      const zO = OO.view;
      return zO.setInt32(LO + 0, EO, !0), zO.setFloat32(LO + 4, kO, !0), !0
    }

    function qE(OO, yO, EO, kO, LO, zO) {
      const nO = OO.ph(391, yO, 12);
      if (nO < 0) return !1;
      const dO = OO.view;
      return dO.setFloat32(nO + 0, EO, !0), dO.setFloat32(nO + 4, kO, !0), dO.setUint8(nO + 8, LO), dO.setUint8(nO + 9, zO), !0
    }

    function xE(OO, yO, EO) {
      const kO = OO.ph(392, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint32(kO + 0, EO, !0), !0
    }

    function NE(OO, yO, EO, kO, LO) {
      const zO = OO.ph(393, yO, 12);
      if (zO < 0) return !1;
      const nO = OO.view;
      return nO.setUint32(zO + 0, EO, !0), nO.setUint16(zO + 4, kO, !0), nO.setFloat32(zO + 8, LO, !0), !0
    }

    function IE(OO, yO, EO, kO, LO, zO, nO, dO, BO, HO, QO, hO) {
      const VO = OO.ph(394, yO, 56 + hO.length);
      if (VO < 0) return !1;
      const tO = OO.view;
      tO.setUint32(VO + 0, EO, !0), tO.setUint16(VO + 4, kO, !0), tO.setUint8(VO + 6, LO), tO.setUint8(VO + 7, zO);
      for (let gO = 0; gO < 3; gO++) tO.setFloat64(VO + 8 + 8 * gO, nO[gO], !0);
      tO.setFloat32(VO + 32, dO, !0), tO.setInt32(VO + 36, BO, !0);
      for (let gO = 0; gO < 3; gO++) tO.setFloat32(VO + 40 + 4 * gO, HO[gO], !0);
      return tO.setFloat32(VO + 52, QO, !0), hE(tO).set(hO, tO.byteOffset + VO + 56), !0
    }

    function YE(OO, yO, EO) {
      const kO = OO.ph(398, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setUint32(kO + 0, EO, !0), !0
    }

    function XE(OO, yO, EO, kO, LO) {
      const zO = OO.ph(399, yO, 12);
      if (zO < 0) return !1;
      const nO = OO.view;
      return nO.setUint32(zO + 0, EO, !0), nO.setUint32(zO + 4, kO, !0), nO.setFloat32(zO + 8, LO, !0), !0
    }

    function aE(OO, yO, EO) {
      const kO = OO.ph(448, yO, 4);
      if (kO < 0) return !1;
      return OO.view.setFloat32(kO + 0, EO, !0), !0
    }

    function CE(OO, yO, EO, kO) {
      const LO = OO.ph(450, yO, 12);
      if (LO < 0) return !1;
      const zO = OO.view;
      for (let nO = 0; nO < 2; nO++) zO.setFloat32(LO + 0 + 4 * nO, EO[nO], !0);
      return zO.setUint8(LO + 8, kO), !0
    }

    function PE(OO, yO, EO, kO) {
      const LO = OO.ph(452, yO, 8);
      if (LO < 0) return !1;
      const zO = OO.view;
      return zO.setFloat32(LO + 0, EO, !0), zO.setUint8(LO + 4, kO), !0
    }

    function rE(OO, yO, EO, kO, LO) {
      const zO = OO.ph(454, yO, 4);
      if (zO < 0) return !1;
      const nO = OO.view;
      return nO.setUint8(zO + 0, EO), nO.setUint8(zO + 1, kO), nO.setUint8(zO + 2, LO), !0
    }

    function WE(OO, yO, EO, kO) {
      const LO = OO.ph(455, yO, 40);
      if (LO < 0) return !1;
      const zO = OO.view;
      for (let nO = 0; nO < 9; nO++) zO.setInt32(LO + 0 + 4 * nO, EO[nO], !0);
      return zO.setUint32(LO + 36, kO, !0), !0
    }

    function AE(OO, yO, EO, kO) {
      const LO = OO.ph(456, yO, 8);
      if (LO < 0) return !1;
      const zO = OO.view;
      return zO.setFloat32(LO + 0, EO, !0), zO.setUint8(LO + 4, kO), !0
    }

    function eE(OO, yO, EO, kO, LO) {
      const zO = OO.ph(457, yO, 16);
      if (zO < 0) return !1;
      const nO = OO.view;
      for (let dO = 0; dO < 3; dO++) nO.setInt32(zO + 0 + 4 * dO, EO[dO], !0);
      for (let dO = 0; dO < 3; dO++) nO.setInt8(zO + 12 + 1 * dO, kO[dO]);
      return nO.setUint8(zO + 15, LO), !0
    }

    function SE(OO, yO, EO, kO) {
      const LO = OO.ph(458, yO, 16);
      if (LO < 0) return !1;
      const zO = OO.view;
      for (let nO = 0; nO < 3; nO++) zO.setFloat32(LO + 0 + 4 * nO, EO[nO], !0);
      return zO.setFloat32(LO + 12, kO, !0), !0
    }

    function ME(OO, yO, EO, kO) {
      const LO = OO.ph(530, yO, 4 + kO.length);
      if (LO < 0) return !1;
      const zO = OO.view;
      return zO.setUint8(LO + 0, EO), hE(zO).set(kO, zO.byteOffset + LO + 4), !0
    }

    function Ok(OO, yO, EO, kO, LO, zO) {
      const nO = OO.ph(531, yO, 12 + zO.length);
      if (nO < 0) return !1;
      const dO = OO.view;
      return dO.setFloat32(nO + 0, EO, !0), dO.setFloat32(nO + 4, kO, !0), dO.setUint32(nO + 8, LO, !0), hE(dO).set(zO, dO.byteOffset + nO + 12), !0
    }

    function yk(OO, yO, EO, kO, LO, zO) {
      const nO = OO.ph(532, yO, 12 + zO.length);
      if (nO < 0) return !1;
      const dO = OO.view;
      return dO.setInt32(nO + 0, EO, !0), dO.setInt32(nO + 4, kO, !0), dO.setUint32(nO + 8, LO, !0), hE(dO).set(zO, dO.byteOffset + nO + 12), !0
    }

    function Ek(OO, yO, EO, kO, LO) {
      const zO = OO.ph(533, yO, 8 + LO.length);
      if (zO < 0) return !1;
      const nO = OO.view;
      return nO.setInt32(zO + 0, EO, !0), nO.setInt32(zO + 4, kO, !0), hE(nO).set(LO, nO.byteOffset + zO + 8), !0
    }

    function kk(OO, yO) {
      return !(OO.ph(576, yO, 0) < 0)
    }

    function Lk(OO, yO, EO, kO, LO, zO) {
      const nO = OO.ph(577, yO, 36 + zO.length);
      if (nO < 0) return !1;
      const dO = OO.view;
      dO.setUint8(nO + 0, EO);
      for (let BO = 0; BO < 16; BO++) dO.setUint8(nO + 4 + 1 * BO, kO[BO]);
      for (let BO = 0; BO < 16; BO++) dO.setUint8(nO + 20 + 1 * BO, LO[BO]);
      return hE(dO).set(zO, dO.byteOffset + nO + 36), !0
    }

    function zk(OO, yO, EO, kO) {
      const LO = OO.ph(578, yO, 4 + kO.length);
      if (LO < 0) return !1;
      const zO = OO.view;
      return zO.setUint8(LO + 0, EO), hE(zO).set(kO, zO.byteOffset + LO + 4), !0
    }

    function nk(OO, yO, EO, kO, LO, zO, nO, dO) {
      const BO = OO.ph(579, yO, 36);
      if (BO < 0) return !1;
      const HO = OO.view;
      return HO.setFloat64(BO + 0, EO, !0), HO.setFloat64(BO + 8, kO, !0), HO.setFloat64(BO + 16, LO, !0), HO.setFloat64(BO + 24, zO, !0), HO.setUint16(BO + 32, nO, !0), HO.setUint8(BO + 34, dO), !0
    }
    class dk {
      constructor(OO, yO) {
        this.core = OO, this.afterCall = yO
      }
      canModify(OO, yO, EO) {
        const kO = this.core.H6(OO, yO, EO);
        return this.afterCall(), kO
      }
      terrainBlocked(OO, yO, EO, kO, LO) {
        const zO = this.core.RyO(OO, yO, EO, kO, LO);
        return this.afterCall(), zO
      }
      HV(OO, yO, EO, kO) {
        const LO = this.core.Ew(OO, yO, EO, kO);
        return this.afterCall(), LO
      }
      blockData(OO, yO, EO) {
        const kO = this.core.JC(OO, yO, EO);
        return this.afterCall(), kO
      }
      cameraSweep(OO, yO, EO, kO, LO, zO, nO) {
        const dO = this.core.J3(OO, yO, EO, kO, LO, zO, nO);
        return this.afterCall(), dO
      }
      hasServerTarget(OO) {
        const yO = this.core.UOO(OO);
        return this.afterCall(), yO
      }
      entityInteractable(OO) {
        const yO = this.core.tOO(OO);
        return this.afterCall(), yO
      }
      entityCrouching(OO) {
        const yO = this.core.QOO(OO);
        return this.afterCall(), yO
      }
      entityDrawn(OO) {
        const yO = this.core.hOO(OO);
        return this.afterCall(), yO
      }
      predictServerPosition(OO, yO, EO, kO) {
        const LO = this.core.uOO(OO, yO, EO, kO);
        return this.afterCall(), LO
      }
      setOtherEntitySetting(OO, yO, EO) {
        const kO = this.core.dyO(OO, yO, EO);
        return this.afterCall(), kO
      }
      entityInfoBatch(OO) {
        const yO = this.core.VOO(OO);
        return this.afterCall(), yO
      }
      entityName(OO) {
        const yO = this.core.bC(OO);
        return this.afterCall(), yO
      }
      hasEffect(OO, yO) {
        const EO = this.core.fC(OO, yO);
        return this.afterCall(), EO
      }
      scratchPtr() {
        const OO = this.core.SOO();
        return this.afterCall(), OO
      }
      invSwap(OO, yO) {
        const EO = this.core.GOO(OO, yO);
        return this.afterCall(), EO
      }
      invMove(OO, yO, EO) {
        const kO = this.core.cOO(OO, yO, EO);
        return this.afterCall(), kO
      }
      invQuickMove(OO, yO, EO, kO) {
        const LO = this.core.FOO(OO, yO, EO, kO);
        return this.afterCall(), LO
      }
      invRemove(OO, yO, EO) {
        const kO = this.core.fOO(OO, yO, EO);
        return this.afterCall(), kO
      }
      invEnchant(OO, yO, EO, kO, LO) {
        const zO = this.core.KOO(OO, yO, EO, kO, LO);
        return this.afterCall(), zO
      }
      craft(OO, yO, EO) {
        const kO = this.core.craft(OO, yO, EO);
        return this.afterCall(), kO
      }
      salvage(OO, yO, EO) {
        const kO = this.core.salvage(OO, yO, EO);
        return this.afterCall(), kO
      }
      selectSlot(OO) {
        const yO = this.core.MOO(OO);
        return this.afterCall(), yO
      }
      closeChest() {
        const OO = this.core.w6();
        return this.afterCall(), OO
      }
      itemAttributesBatch(OO) {
        const yO = this.core.ZOO(OO);
        return this.afterCall(), yO
      }
      itemNames() {
        const OO = this.core.Um();
        return this.afterCall(), OO
      }
      blockProps() {
        const OO = this.core.K3();
        return this.afterCall(), OO
      }
      itemProps() {
        const OO = this.core.vOO();
        return this.afterCall(), OO
      }
      salvageRecipe(OO) {
        const yO = this.core.eOO(OO);
        return this.afterCall(), yO
      }
      craftingView(OO, yO, EO) {
        const kO = this.core.LOO(OO, yO, EO);
        return this.afterCall(), kO
      }
      directorView() {
        const OO = this.core.BOO();
        return this.afterCall(), OO
      }
      directorDefaultPose() {
        const OO = this.core.zOO();
        return this.afterCall(), OO
      }
      directorEntity(OO) {
        const yO = this.core.nOO(OO);
        return this.afterCall(), yO
      }
      directorPose(OO, yO, EO, kO, LO, zO) {
        const nO = this.core.dOO(OO, yO, EO, kO, LO, zO);
        return this.afterCall(), nO
      }
      passTimings(OO) {
        const yO = this.core.sOO(OO);
        return this.afterCall(), yO
      }
      drawCensus() {
        const OO = this.core.HOO();
        return this.afterCall(), OO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);