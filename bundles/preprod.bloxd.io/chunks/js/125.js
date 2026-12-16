export const id = 125;
export const ids = [125, 126];
export const modules = {
  7864: (II, JI, iI) => {
    iI.d(JI, {
      $: () => wI,
      B: () => EI,
      Db: () => SI,
      Eb: () => sI,
      F: () => gI,
      H: () => pI,
      Hb: () => XI,
      I: () => mI,
      Jb: () => HI,
      Kb: () => VI,
      L: () => KI,
      M: () => IJ,
      Nb: () => AI,
      Ob: () => tI,
      Q: () => kI,
      Qb: () => RI,
      S: () => eI,
      Ub: () => TI,
      V: () => xI,
      Y: () => uI,
      Yb: () => aI,
      ac: () => OI,
      bb: () => yI,
      bc: () => FI,
      d: () => hI,
      e: () => qI,
      ec: () => NI,
      fb: () => MI,
      gb: () => LI,
      i: () => zI,
      ib: () => DI,
      ic: () => UI,
      kb: () => bI,
      kc: () => rI,
      lb: () => GI,
      lc: () => BI,
      m: () => ZI,
      mb: () => jI,
      n: () => vI,
      o: () => PI,
      qb: () => WI,
      rb: () => oI,
      s: () => CI,
      ub: () => QI,
      v: () => lI,
      vb: () => YI,
      w: () => nI,
      xb: () => dI,
      z: () => cI,
      zb: () => fI
    });
    const pI = 32,
      rI = 33.333333333333336,
      mI = {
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
      EI = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      gI = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      wI = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      MI = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      uI = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      xI = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      kI = 14,
      eI = {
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
      PI = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      DI = 8,
      LI = 1,
      XI = {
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
      HI = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      qI = 6,
      hI = 1,
      ZI = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      KI = {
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
      yI = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      cI = {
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
      nI = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      CI = 4,
      FI = 4,
      NI = 65535,
      AI = {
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
      VI = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      bI = 88,
      WI = 0,
      GI = 24,
      jI = 48,
      oI = 80,
      fI = {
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
      sI = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      tI = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      SI = {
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
      TI = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      dI = 65535,
      aI = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      OI = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      YI = 2,
      RI = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      QI = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      UI = {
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
      lI = {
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
      vI = {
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
      zI = 8,
      BI = {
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
      IJ = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7856: (II, JI, iI) => {
    iI.d(JI, {
      $: () => qI,
      $d: () => aI,
      Ad: () => pI.ec,
      Ae: () => wI,
      B: () => EI,
      Bc: () => mJ,
      C: () => WI,
      Cb: () => JJ,
      De: () => fI,
      E: () => LJ,
      Eb: () => vI,
      Ed: () => pI.kc,
      Ee: () => qJ,
      F: () => zI,
      Fc: () => pI.kb,
      Fd: () => mI,
      G: () => pI.n,
      Gb: () => pI.Q,
      Gc: () => pI.lb,
      Ge: () => PI,
      H: () => MI,
      Hc: () => pI.mb,
      I: () => pI.o,
      Jb: () => iJ,
      Jd: () => XI,
      K: () => IJ,
      Lc: () => pI.qb,
      Mb: () => rJ,
      N: () => pI.s,
      Nc: () => pI.rb,
      Nd: () => uJ,
      O: () => lI,
      Pd: () => SI,
      Q: () => pI.z,
      Qb: () => pI.S,
      R: () => pI.B,
      Rc: () => pI.xb,
      Rd: () => dI,
      Sb: () => kJ,
      Sc: () => XJ,
      Sd: () => tI,
      T: () => pI.F,
      Ub: () => pI.$,
      Vd: () => YI,
      Wb: () => rI.e,
      Wc: () => eJ,
      X: () => xI,
      Xb: () => nI,
      Yb: () => sI,
      _c: () => EJ,
      ac: () => VI,
      cc: () => NI,
      cd: () => pI.zb,
      db: () => pI.H,
      de: () => QI,
      e: () => pJ,
      ec: () => pI.bb,
      ed: () => pI.Db,
      fc: () => bI,
      fe: () => RI,
      g: () => LI,
      h: () => DI,
      hb: () => pI.I,
      hd: () => pI.Eb,
      he: () => MJ,
      ic: () => KI,
      ie: () => HJ,
      j: () => xJ,
      jc: () => wJ,
      jd: () => BI,
      kd: () => pI.Kb,
      lb: () => TI,
      le: () => ZI,
      m: () => CI,
      md: () => pI.Nb,
      nc: () => hI,
      nd: () => pI.Ob,
      o: () => cI,
      ob: () => gJ,
      od: () => pI.Ub,
      pe: () => UI,
      qc: () => PJ,
      rd: () => pI.Yb,
      re: () => oI,
      s: () => pI.i,
      sb: () => uI,
      t: () => DJ,
      te: () => jI,
      ub: () => pI.L,
      uc: () => rI.i,
      vd: () => pI.ac,
      wd: () => kI,
      x: () => AI,
      xe: () => GI,
      yb: () => OI,
      yc: () => HI,
      yd: () => FI,
      zd: () => pI.bc
    });
    var pI = iI(7864),
      rI = iI(4343);
    const mI = Math.round(1e3 / pI.kc),
      EI = 4,
      gI = 2;

    function wI() {
      return crypto.getRandomValues(new Uint32Array(gI))
    }
    const MI = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      uI = 16,
      xI = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      kI = 3,
      eI = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function PI(II) {
      return (II.nametagsHidden ? yI.NametagsHidden : 0) | (II.crouchToggle ? yI.CrouchToggle : 0) | (II.bhopDisabled ? yI.BhopDisabled : 0) | (II.disableBobbing ? yI.DisableBobbing : 0) | (II.ezTowering ? yI.EzTowering | yI.EzTowerJump : 0) | (II.ezBridging ? yI.EzBridging : 0) | (II.showChunkBorders ? yI.ShowChunkBorders : 0) | (II.touchWalk ? yI.TouchWalk : 0) | (II.edgeGuard ? yI.EdgeGuard : 0) | (II.plainOthers ? yI.PlainOthers : 0)
    }
    const DI = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      LI = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      XI = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      HI = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      qI = 5,
      hI = 4294967295;

    function ZI(II) {
      const JI = {
        off: 0,
        lit: eI.CellLight,
        all: eI.CellLight | eI.CellLightUnlit
      } [II.cellLight];
      return (II.showFog ? eI.ShowFog : 0) | (II.lighting ? eI.Lighting : 0) | (II.chunkFade ? eI.ChunkFade : 0) | JI
    }
    const KI = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      yI = {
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
      cI = {
        Release: 1,
        KeepTouches: 2
      },
      nI = {
        Point: 1,
        Stamped: 2
      },
      CI = {
        Add: 1,
        Clear: 2
      },
      FI = 1,
      NI = 8,
      AI = 16777215,
      VI = 4,
      bI = {
        Resume: 1
      },
      WI = {
        Held: 1
      };

    function GI(II, JI) {
      return (II | JI << 8) >>> 0
    }

    function jI(II) {
      return 255 & II
    }

    function oI(II) {
      return II >>> 8
    }

    function fI(II) {
      return II + 3 & -4
    }
    const sI = 16777216,
      tI = 20;
    const SI = 8,
      TI = 8,
      dI = 16777216,
      aI = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      OI = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      YI = 16,
      RI = {
        Lost: 0,
        Gone: 1
      },
      QI = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function UI(II) {
      return II === QI.WorldgenSeed || II === QI.Generate
    }
    const lI = 4,
      vI = 99,
      zI = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      BI = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      IJ = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      JJ = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      iJ = 12,
      pJ = 16,
      rJ = 4,
      mJ = 12,
      EJ = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      gJ = 4,
      wJ = 8,
      MJ = 8,
      uJ = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      xJ = {
        Crit: 1,
        HitSelf: 2
      },
      kJ = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      eJ = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      PJ = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      DJ = 12,
      LJ = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      XJ = 67108864;

    function HJ(II) {
      for (const [JI, iI] of Object.entries(pI.n))
        if (iI === II) return JI;
      return `Unknown${II}`
    }

    function qJ(II) {
      return {
        status: II[pI.I.Status],
        lastError: II[pI.I.LastError],
        lastErrorDetail: II[pI.I.LastErrorDetail],
        errorCount: II[pI.I.ErrorCount],
        frameIndex: II[pI.I.FrameIndex],
        tickIndex: II[pI.I.TickIndex],
        renderPending: II[pI.I.RenderPending],
        firstView: II[pI.I.FirstView],
        chunksCancelled: II[pI.I.ChunksCancelled]
      }
    }
  },
  7850: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      h: () => mI,
      j: () => rI
    });
    var pI = iI(7856);

    function rI(II) {
      return "none" !== II
    }

    function mI(II, JI) {
      if (!II) return "none";
      switch (JI) {
        case pI.T.Drawn:
          return "drawn";
        case pI.T.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function EI(II) {
      return "drawn" === II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);