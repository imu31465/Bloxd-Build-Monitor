export const id = 119;
export const ids = [119, 120];
export const modules = {
  7419: (pp, op, gp) => {
    gp.d(op, {
      B: () => Op,
      D: () => Dp,
      Db: () => cp,
      G: () => Zp,
      Hb: () => Pp,
      J: () => zp,
      Jb: () => Gp,
      M: () => Sp,
      Nb: () => Up,
      Q: () => oo,
      Qb: () => rp,
      S: () => bp,
      Sb: () => kp,
      T: () => jp,
      Ub: () => Lp,
      X: () => lp,
      Y: () => Ip,
      Yb: () => wp,
      Z: () => ap,
      _: () => Rp,
      ab: () => Bp,
      ac: () => hp,
      c: () => Vp,
      db: () => ip,
      e: () => dp,
      eb: () => Cp,
      ec: () => Hp,
      gc: () => xp,
      h: () => Np,
      hb: () => Mp,
      ic: () => Qp,
      jc: () => sp,
      k: () => vp,
      kb: () => Xp,
      l: () => Kp,
      nc: () => Jp,
      o: () => qp,
      ob: () => mp,
      qb: () => np,
      rc: () => ep,
      s: () => yp,
      tb: () => Wp,
      u: () => fp,
      uc: () => Tp,
      vb: () => tp,
      w: () => Ap,
      x: () => Fp,
      xb: () => Ep,
      yc: () => po,
      zb: () => Yp
    });
    const Zp = 32,
      Tp = 33.333333333333336,
      zp = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      Op = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Dp = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      ap = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Bp = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Ip = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      lp = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      bp = 14,
      jp = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      qp = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Cp = 8,
      ip = 1,
      Up = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      rp = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      dp = 6,
      Vp = 1,
      vp = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Sp = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      Rp = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Fp = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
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
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      Ap = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      yp = 4,
      sp = 4,
      Jp = 65535,
      Lp = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      kp = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Mp = 88,
      np = 0,
      Xp = 24,
      mp = 48,
      Wp = 80,
      cp = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      Gp = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      wp = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Pp = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Hp = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Yp = 65535,
      xp = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Qp = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Ep = 2,
      hp = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      tp = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      ep = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      fp = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      Kp = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      Np = 8,
      po = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      oo = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7417: (pp, op, gp) => {
    gp.d(op, {
      $d: () => Yp,
      A: () => Op,
      Ac: () => Vp,
      Ae: () => mp,
      Bd: () => Zp.ic,
      Be: () => Xp,
      Cb: () => Zp.M,
      Cc: () => io,
      Ce: () => ap,
      D: () => np,
      Db: () => Qp,
      Ed: () => bp,
      Fb: () => go,
      Fc: () => Tp.h,
      Fe: () => cp,
      G: () => ro,
      H: () => Np,
      Hd: () => sp,
      Ib: () => Kp,
      Ie: () => So,
      Jc: () => rp,
      Kb: () => Zp.S,
      Kd: () => Zp.jc,
      Ke: () => qp,
      L: () => Zp.l,
      Lc: () => Oo,
      Md: () => Zp.nc,
      Nb: () => Zo,
      O: () => Bp,
      Oc: () => Zp.hb,
      Pc: () => Zp.kb,
      Pd: () => Zp.uc,
      Qb: () => zo,
      Qc: () => Zp.ob,
      Rc: () => Zp.qb,
      Rd: () => zp,
      S: () => Zp.o,
      Sd: () => Up,
      T: () => oo,
      Tb: () => Zp.T,
      Vc: () => Zp.tb,
      Wb: () => qo,
      Wd: () => bo,
      X: () => Zp.s,
      Z: () => fp,
      Zb: () => Zp.Z,
      Zc: () => Zp.zb,
      Zd: () => Pp,
      ab: () => Zp.x,
      ad: () => Vo,
      b: () => To,
      bc: () => Tp.d,
      be: () => wp,
      cd: () => Co,
      dc: () => Ap,
      eb: () => Zp.B,
      f: () => ip,
      fb: () => Zp.D,
      fe: () => Ep,
      gd: () => Do,
      hc: () => Gp,
      i: () => Cp,
      ie: () => xp,
      jb: () => lp,
      kb: () => dp,
      kc: () => kp,
      kd: () => Zp.Db,
      lc: () => Jp,
      ld: () => Zp.Hb,
      le: () => tp,
      m: () => jo,
      md: () => Zp.Jb,
      n: () => yp,
      nc: () => Zp._,
      nd: () => po,
      o: () => Fp,
      ob: () => Zp.G,
      od: () => Zp.Sb,
      pb: () => Zp.J,
      pe: () => hp,
      rc: () => Mp,
      re: () => Io,
      s: () => Zp.h,
      sb: () => Hp,
      sd: () => Zp.Ub,
      tc: () => Sp,
      td: () => Zp.Yb,
      ud: () => Zp.ec,
      ue: () => vo,
      v: () => Uo,
      vb: () => ao,
      ve: () => vp,
      x: () => Lp,
      xc: () => Bo,
      yd: () => Zp.gc,
      ye: () => ep,
      zb: () => Ip,
      ze: () => Wp
    });
    var Zp = gp(7419),
      Tp = gp(4213);
    const zp = Math.round(1e3 / Zp.uc),
      Op = 4,
      Dp = 2;

    function ap() {
      return crypto.getRandomValues(new Uint32Array(Dp))
    }
    const Bp = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Ip = 16,
      lp = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      bp = 3,
      jp = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function qp(pp) {
      return (pp.nametagsHidden ? Rp.NametagsHidden : 0) | (pp.crouchToggle ? Rp.CrouchToggle : 0) | (pp.bhopDisabled ? Rp.BhopDisabled : 0) | (pp.disableBobbing ? Rp.DisableBobbing : 0) | (null !== pp.ezTowering ? Rp.EzTowering : 0) | ("jump" === pp.ezTowering ? Rp.EzTowerJump : 0) | (pp.ezBridging ? Rp.EzBridging : 0) | (pp.showChunkBorders ? Rp.ShowChunkBorders : 0) | (pp.touchWalk ? Rp.TouchWalk : 0) | (pp.edgeGuard ? Rp.EdgeGuard : 0) | (pp.plainOthers ? Rp.PlainOthers : 0)
    }
    const Cp = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      ip = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Up = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      rp = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      dp = 5,
      Vp = 4294967295;

    function vp(pp) {
      const op = {
        off: 0,
        lit: jp.CellLight,
        all: jp.CellLight | jp.CellLightUnlit
      } [pp.cellLight];
      return (pp.showFog ? jp.ShowFog : 0) | (pp.lighting ? jp.Lighting : 0) | (pp.chunkFade ? jp.ChunkFade : 0) | op
    }
    const Sp = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Rp = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        PlainOthers: 2048,
        All: 4095
      },
      Fp = {
        Release: 1,
        KeepTouches: 2
      },
      Ap = {
        Point: 1,
        Stamped: 2
      },
      yp = {
        Add: 1,
        Clear: 2
      },
      sp = 1,
      Jp = 8,
      Lp = 16777215,
      kp = 4,
      Mp = {
        Resume: 1
      },
      np = {
        Held: 1
      };

    function Xp(pp, op) {
      return (pp | op << 8) >>> 0
    }

    function mp(pp) {
      return 255 & pp
    }

    function Wp(pp) {
      return pp >>> 8
    }

    function cp(pp) {
      return pp + 3 & -4
    }
    const Gp = 16777216,
      wp = 20;
    const Pp = 8,
      Hp = 8,
      Yp = 16777216,
      xp = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Qp = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Ep = 16,
      hp = {
        Lost: 0,
        Gone: 1
      },
      tp = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function ep(pp) {
      return pp === tp.WorldgenSeed || pp === tp.Generate
    }
    const fp = 4,
      Kp = 99,
      Np = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      po = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      oo = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      go = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Zo = 12,
      To = 16,
      zo = 4,
      Oo = 12,
      Do = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      ao = 4,
      Bo = 8,
      Io = 8,
      bo = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      jo = {
        Crit: 1,
        HitSelf: 2
      },
      qo = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      Co = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      io = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Uo = 12,
      ro = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Vo = 67108864;

    function vo(pp) {
      for (const [op, gp] of Object.entries(Zp.l))
        if (gp === pp) return op;
      return `Unknown${pp}`
    }

    function So(pp) {
      return {
        status: pp[Zp.J.Status],
        lastError: pp[Zp.J.LastError],
        lastErrorDetail: pp[Zp.J.LastErrorDetail],
        errorCount: pp[Zp.J.ErrorCount],
        frameIndex: pp[Zp.J.FrameIndex],
        tickIndex: pp[Zp.J.TickIndex],
        renderPending: pp[Zp.J.RenderPending],
        firstView: pp[Zp.J.FirstView],
        chunksCancelled: pp[Zp.J.ChunksCancelled]
      }
    }
  },
  7411: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      c: () => zp,
      d: () => Tp
    });
    var Zp = gp(7417);

    function Tp(pp) {
      return "none" !== pp
    }

    function zp(pp, op) {
      if (!pp) return "none";
      switch (op) {
        case Zp.fb.Drawn:
          return "drawn";
        case Zp.fb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Op(pp) {
      return "drawn" === pp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);