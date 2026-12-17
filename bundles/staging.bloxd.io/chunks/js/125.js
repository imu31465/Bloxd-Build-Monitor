export const id = 125;
export const ids = [125, 126];
export const modules = {
  7970: (UU, jU, eU) => {
    eU.d(jU, {
      $b: () => CU,
      Ab: () => kU,
      B: () => pU,
      Bb: () => QU,
      Db: () => hU,
      F: () => KU,
      Fb: () => iU,
      Ib: () => VU,
      J: () => nU,
      Kb: () => zU,
      Lb: () => fU,
      N: () => OU,
      Nb: () => BU,
      O: () => RU,
      P: () => Uj,
      Rb: () => EU,
      S: () => AU,
      Sb: () => yU,
      W: () => lU,
      Wb: () => sU,
      X: () => uU,
      Y: () => qU,
      Zb: () => gU,
      _: () => TU,
      ab: () => LU,
      bb: () => wU,
      cc: () => mU,
      d: () => HU,
      dc: () => XU,
      f: () => tU,
      fb: () => aU,
      gb: () => WU,
      gc: () => oU,
      ic: () => MU,
      j: () => PU,
      jb: () => ZU,
      k: () => DU,
      kb: () => YU,
      mc: () => FU,
      n: () => vU,
      nb: () => IU,
      oc: () => dU,
      p: () => JU,
      qb: () => rU,
      t: () => NU,
      ub: () => GU,
      w: () => xU,
      xb: () => bU,
      y: () => cU,
      z: () => SU
    });
    const nU = 32,
      FU = 33.333333333333336,
      OU = {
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
      pU = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      KU = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      TU = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      wU = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      qU = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      uU = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      AU = 14,
      lU = {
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
      JU = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      WU = 8,
      aU = 1,
      zU = {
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
      fU = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      tU = 6,
      HU = 1,
      DU = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      RU = {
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
      LU = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      SU = {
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
      cU = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      NU = 4,
      XU = 4,
      oU = 65535,
      EU = {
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
      BU = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ZU = 88,
      rU = 0,
      YU = 24,
      IU = 48,
      GU = 80,
      hU = {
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
      VU = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      yU = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      iU = {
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
      gU = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      QU = 65535,
      CU = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      mU = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      kU = 2,
      sU = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      bU = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      MU = {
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
      xU = {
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
      vU = {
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
      PU = 8,
      dU = {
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
      Uj = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7964: (UU, jU, eU) => {
    eU.d(jU, {
      Ae: () => YU,
      Bc: () => Jj,
      Bd: () => XU,
      C: () => EU,
      Cb: () => nU.O,
      Cc: () => FU.k,
      D: () => pU,
      E: () => rU,
      Ee: () => TU,
      Fb: () => mU,
      Fc: () => fU,
      Fd: () => nU.dc,
      Ge: () => hU,
      H: () => aj,
      Jb: () => jj,
      Jc: () => Oj,
      Jd: () => nU.gc,
      Je: () => tj,
      Kd: () => nU.mc,
      L: () => PU,
      M: () => nU.n,
      Mb: () => vU,
      Me: () => JU,
      Nb: () => nU.S,
      Nc: () => nU.jb,
      Nd: () => OU,
      Pb: () => ej,
      Pc: () => nU.kb,
      Q: () => wU,
      Qc: () => nU.nb,
      Qd: () => zU,
      R: () => nU.p,
      Sc: () => nU.qb,
      Tb: () => Fj,
      Tc: () => nU.ub,
      Td: () => qj,
      U: () => Uj,
      Uc: () => nU.Bb,
      Ud: () => iU,
      Vc: () => zj,
      Vd: () => QU,
      Wd: () => yU,
      Xb: () => nU.W,
      Y: () => nU.t,
      Yc: () => lj,
      Z: () => xU,
      Zb: () => Aj,
      Zd: () => kU,
      _: () => nU.z,
      ad: () => pj,
      bc: () => nU._,
      cb: () => nU.B,
      cc: () => FU.h,
      cd: () => nU.Db,
      e: () => nj,
      ec: () => cU,
      fb: () => nU.F,
      fd: () => nU.Fb,
      fe: () => CU,
      h: () => aU,
      hc: () => VU,
      hd: () => nU.Ib,
      ib: () => uU,
      jc: () => BU,
      jd: () => dU,
      je: () => bU,
      k: () => WU,
      kc: () => oU,
      lb: () => tU,
      mb: () => nU.J,
      mc: () => nU.ab,
      md: () => nU.Nb,
      me: () => sU,
      ne: () => wj,
      o: () => uj,
      ob: () => nU.N,
      oc: () => ZU,
      oe: () => fj,
      pd: () => nU.Rb,
      pe: () => DU,
      q: () => NU,
      qe: () => MU,
      rd: () => nU.Sb,
      sb: () => gU,
      sc: () => RU,
      sd: () => nU.Zb,
      t: () => SU,
      td: () => nU.$b,
      ue: () => GU,
      vc: () => Tj,
      vd: () => nU.cc,
      w: () => nU.j,
      wb: () => Kj,
      we: () => IU,
      xc: () => HU,
      y: () => Wj,
      yd: () => AU,
      zb: () => qU
    });
    var nU = eU(7970),
      FU = eU(4301);
    const OU = Math.round(1e3 / nU.mc),
      pU = 4,
      KU = 2;

    function TU() {
      return crypto.getRandomValues(new Uint32Array(KU))
    }
    const wU = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      qU = 16,
      uU = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      AU = 3,
      lU = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function JU(UU) {
      return (UU.nametagsHidden ? LU.NametagsHidden : 0) | (UU.crouchToggle ? LU.CrouchToggle : 0) | (UU.bhopDisabled ? LU.BhopDisabled : 0) | (UU.disableBobbing ? LU.DisableBobbing : 0) | (UU.ezTowering ? LU.EzTowering | LU.EzTowerJump : 0) | (UU.ezBridging ? LU.EzBridging : 0) | (UU.showChunkBorders ? LU.ShowChunkBorders : 0) | (UU.touchWalk ? LU.TouchWalk : 0) | (UU.edgeGuard ? LU.EdgeGuard : 0) | (UU.plainOthers ? LU.PlainOthers : 0)
    }
    const WU = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      aU = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      zU = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      fU = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      tU = 5,
      HU = 4294967295;

    function DU(UU) {
      const jU = {
        off: 0,
        lit: lU.CellLight,
        all: lU.CellLight | lU.CellLightUnlit
      } [UU.cellLight];
      return (UU.showFog ? lU.ShowFog : 0) | (UU.lighting ? lU.Lighting : 0) | (UU.chunkFade ? lU.ChunkFade : 0) | jU
    }
    const RU = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      LU = {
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
      SU = {
        Release: 1,
        KeepTouches: 2
      },
      cU = {
        Point: 1,
        Stamped: 2
      },
      NU = {
        Add: 1,
        Clear: 2
      },
      XU = 1,
      oU = 8,
      EU = 16777215,
      BU = 4,
      ZU = {
        Resume: 1
      },
      rU = {
        Held: 1
      };

    function YU(UU, jU) {
      return (UU | jU << 8) >>> 0
    }

    function IU(UU) {
      return 255 & UU
    }

    function GU(UU) {
      return UU >>> 8
    }

    function hU(UU) {
      return UU + 3 & -4
    }
    const VU = 16777216,
      yU = 20;
    const iU = 8,
      gU = 8,
      QU = 16777216,
      CU = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      mU = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      kU = 16,
      sU = {
        Lost: 0,
        Gone: 1
      },
      bU = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function MU(UU) {
      return UU === bU.WorldgenSeed || UU === bU.Generate
    }
    const xU = 4,
      vU = 99,
      PU = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      dU = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Uj = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      jj = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      ej = 12,
      nj = 16,
      Fj = 4,
      Oj = 12,
      pj = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Kj = 4,
      Tj = 8,
      wj = 8,
      qj = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      uj = {
        Crit: 1,
        HitSelf: 2
      },
      Aj = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      lj = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Jj = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Wj = 12,
      aj = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      zj = 67108864;

    function fj(UU) {
      for (const [jU, eU] of Object.entries(nU.n))
        if (eU === UU) return jU;
      return `Unknown${UU}`
    }

    function tj(UU) {
      return {
        status: UU[nU.N.Status],
        lastError: UU[nU.N.LastError],
        lastErrorDetail: UU[nU.N.LastErrorDetail],
        errorCount: UU[nU.N.ErrorCount],
        frameIndex: UU[nU.N.FrameIndex],
        tickIndex: UU[nU.N.TickIndex],
        renderPending: UU[nU.N.RenderPending],
        firstView: UU[nU.N.FirstView],
        chunksCancelled: UU[nU.N.ChunksCancelled]
      }
    }
  },
  7955: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      e: () => OU,
      i: () => FU
    });
    var nU = eU(7964);

    function FU(UU) {
      return "none" !== UU
    }

    function OU(UU, jU) {
      if (!UU) return "none";
      switch (jU) {
        case nU.fb.Drawn:
          return "drawn";
        case nU.fb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function pU(UU) {
      return "drawn" === UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);