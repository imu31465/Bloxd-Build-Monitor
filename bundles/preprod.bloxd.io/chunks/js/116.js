export const id = 116;
export const ids = [116];
export const modules = {
  6453: (II, RI, sI) => {
    sI.d(RI, {
      $: () => XI,
      $b: () => YI,
      Bb: () => mI,
      C: () => eI,
      F: () => gI,
      Fb: () => wI,
      H: () => WI,
      Hb: () => jI,
      I: () => TI,
      Kb: () => dI,
      M: () => xI,
      O: () => hI,
      Ob: () => VI,
      P: () => cI,
      Rb: () => GI,
      S: () => zI,
      U: () => AI,
      Ub: () => BI,
      W: () => lI,
      X: () => MI,
      Xb: () => fI,
      Y: () => SI,
      _: () => OI,
      ac: () => KI,
      b: () => kI,
      bb: () => qI,
      dc: () => rI,
      e: () => EI,
      eb: () => nI,
      f: () => PI,
      gb: () => LI,
      gc: () => NI,
      i: () => bI,
      jb: () => CI,
      jc: () => QI,
      k: () => oI,
      kc: () => yI,
      lb: () => ZI,
      m: () => JI,
      pb: () => FI,
      q: () => vI,
      r: () => aI,
      rb: () => uI,
      tb: () => UI,
      ub: () => tI,
      v: () => pI,
      vb: () => iI,
      z: () => HI,
      zb: () => DI
    });
    const WI = 32,
      QI = 33.333333333333336,
      TI = {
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
      eI = {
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
      MI = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      OI = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      lI = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      AI = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      cI = 14,
      zI = {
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
      JI = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      qI = 8,
      XI = 1,
      wI = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      EI = 6,
      kI = 1,
      bI = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      xI = {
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
      SI = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      HI = {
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
      pI = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      vI = 4,
      KI = 4,
      rI = 65535,
      dI = {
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
      jI = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      nI = 88,
      ZI = 0,
      LI = 24,
      CI = 48,
      FI = 80,
      iI = {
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
      mI = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      VI = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      DI = {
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
      BI = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      tI = 65535,
      fI = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      YI = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      UI = 2,
      GI = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      uI = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      NI = {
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
      aI = {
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
      oI = {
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
      PI = 8,
      yI = {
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
      hI = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6446: (II, RI, sI) => {
    sI.d(RI, {
      $d: () => fI,
      A: () => eI,
      Ab: () => PI,
      Ac: () => zR,
      Ae: () => CI,
      Bb: () => WI.P,
      Bd: () => cI,
      Ce: () => MI,
      D: () => LI,
      Dd: () => rI,
      E: () => qR,
      Ec: () => QI.l,
      F: () => yI,
      Fb: () => sR,
      G: () => WI.k,
      Gd: () => WI.ac,
      Ge: () => mI,
      Hc: () => EI,
      I: () => OI,
      Ib: () => QR,
      Jb: () => WI.S,
      Jd: () => WI.dc,
      Ke: () => ER,
      Lc: () => TR,
      Ld: () => WI.jc,
      Le: () => JI,
      M: () => WI.m,
      Mb: () => WI.X,
      Nc: () => WI.eb,
      Oc: () => WI.gb,
      Od: () => TI,
      P: () => IR,
      Pc: () => WI.jb,
      Qb: () => QI.e,
      R: () => WI.q,
      Rc: () => WI.lb,
      Sd: () => wI,
      Tc: () => WI.pb,
      Ub: () => vI,
      V: () => oI,
      Vc: () => WI.ub,
      W: () => WI.z,
      Wc: () => XR,
      Wd: () => lR,
      Yb: () => VI,
      Zd: () => BI,
      _: () => WI.C,
      _c: () => cR,
      ac: () => nI,
      ad: () => eR,
      bb: () => WI.F,
      bd: () => WI.vb,
      c: () => WR,
      cb: () => AI,
      cd: () => WI.zb,
      d: () => XI,
      de: () => DI,
      ec: () => dI,
      fd: () => WI.Bb,
      fe: () => GI,
      g: () => qI,
      gb: () => kI,
      ic: () => WI.Y,
      jd: () => hI,
      k: () => AR,
      kb: () => WI.H,
      kd: () => WI.Hb,
      ke: () => YI,
      lc: () => ZI,
      le: () => NI,
      mb: () => WI.I,
      n: () => KI,
      o: () => pI,
      od: () => WI.Kb,
      oe: () => uI,
      pb: () => tI,
      pc: () => SI,
      pe: () => OR,
      qd: () => WI.Ob,
      qe: () => wR,
      r: () => WI.f,
      rd: () => WI.Ub,
      sc: () => MR,
      se: () => xI,
      tb: () => gR,
      te: () => aI,
      u: () => JR,
      ub: () => lI,
      vd: () => WI.Xb,
      w: () => jI,
      wc: () => bI,
      we: () => iI,
      xb: () => WI.M,
      xd: () => WI.$b,
      yb: () => UI,
      zb: () => RR,
      ze: () => FI
    });
    var WI = sI(6453),
      QI = sI(3823);
    const TI = Math.round(1e3 / WI.jc),
      eI = 4,
      gI = 2;

    function MI() {
      return crypto.getRandomValues(new Uint32Array(gI))
    }
    const OI = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      lI = 16,
      AI = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      cI = 3,
      zI = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function JI(II) {
      return (II.nametagsHidden ? HI.NametagsHidden : 0) | (II.crouchToggle ? HI.CrouchToggle : 0) | (II.bhopDisabled ? HI.BhopDisabled : 0) | (II.disableBobbing ? HI.DisableBobbing : 0) | (II.hitFreezeOff ? HI.HitFreezeOff : 0) | (II.hitFreezeFull ? HI.HitFreezeFull : 0) | (null !== II.ezTowering ? HI.EzTowering : 0) | ("jump" === II.ezTowering ? HI.EzTowerJump : 0) | (II.ezBridging ? HI.EzBridging : 0) | (II.showChunkBorders ? HI.ShowChunkBorders : 0) | (II.touchWalk ? HI.TouchWalk : 0) | (II.edgeGuard ? HI.EdgeGuard : 0) | (II.edgeGuardLong ? HI.EdgeGuardLong : 0)
    }
    const qI = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      XI = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      wI = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      EI = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      kI = 5,
      bI = 4294967295;

    function xI(II) {
      const RI = {
        off: 0,
        lit: zI.CellLight,
        all: zI.CellLight | zI.CellLightUnlit
      } [II.cellLight];
      return (II.showFog ? zI.ShowFog : 0) | (II.lighting ? zI.Lighting : 0) | (II.chunkFade ? zI.ChunkFade : 0) | RI
    }
    const SI = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      HI = {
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
        HitFreezeOff: 2048,
        HitFreezeFull: 4096,
        All: 8191
      },
      pI = {
        Release: 1,
        KeepTouches: 2
      },
      vI = {
        Point: 1,
        Stamped: 2
      },
      KI = {
        Add: 1,
        Clear: 2
      },
      rI = 1,
      dI = 8,
      jI = 16777215,
      nI = 4,
      ZI = {
        Resume: 1
      },
      LI = {
        Held: 1
      };

    function CI(II, RI) {
      return (II | RI << 8) >>> 0
    }

    function FI(II) {
      return 255 & II
    }

    function iI(II) {
      return II >>> 8
    }

    function mI(II) {
      return II + 3 & -4
    }
    const VI = 16777216,
      DI = 20;
    const BI = 8,
      tI = 8,
      fI = 16777216,
      YI = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      UI = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      GI = 16,
      uI = {
        Lost: 0,
        Gone: 1
      },
      NI = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function aI(II) {
      return II === NI.WorldgenSeed || II === NI.Generate
    }
    const oI = 4,
      PI = 99,
      yI = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      hI = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      IR = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      RR = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      sR = 12,
      WR = 16,
      QR = 4,
      TR = 12,
      eR = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      gR = 4,
      MR = 8,
      OR = 8,
      lR = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      AR = {
        Crit: 1,
        HitSelf: 2
      },
      cR = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      zR = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      JR = 12,
      qR = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      XR = 67108864;

    function wR(II) {
      for (const [RI, sI] of Object.entries(WI.k))
        if (sI === II) return RI;
      return `Unknown${II}`
    }

    function ER(II) {
      return {
        status: II[WI.I.Status],
        lastError: II[WI.I.LastError],
        lastErrorDetail: II[WI.I.LastErrorDetail],
        errorCount: II[WI.I.ErrorCount],
        frameIndex: II[WI.I.FrameIndex],
        tickIndex: II[WI.I.TickIndex],
        renderPending: II[WI.I.RenderPending],
        firstView: II[WI.I.FirstView],
        chunksCancelled: II[WI.I.ChunksCancelled]
      }
    }
  },
  6439: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      h: () => TI,
      j: () => QI
    });
    var WI = sI(6446);

    function QI(II) {
      return "none" !== II
    }

    function TI(II, RI) {
      if (!II) return "none";
      switch (RI) {
        case WI.bb.Drawn:
          return "drawn";
        case WI.bb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function eI(II) {
      return "drawn" === II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);