export const id = 116;
export const ids = [116];
export const modules = {
  6512: (FF, cF, IF) => {
    IF.d(cF, {
      $b: () => ZF,
      A: () => fF,
      Ab: () => qF,
      Db: () => dF,
      E: () => uF,
      Gb: () => jF,
      Hb: () => nF,
      I: () => iF,
      Ib: () => UF,
      Lb: () => XF,
      M: () => KF,
      N: () => AF,
      Nb: () => HF,
      P: () => RF,
      Qb: () => yF,
      S: () => vF,
      Sb: () => JF,
      V: () => kF,
      Vb: () => xF,
      Wb: () => CF,
      Z: () => QF,
      Zb: () => lF,
      _: () => GF,
      bb: () => rF,
      bc: () => OF,
      db: () => bF,
      e: () => VF,
      fc: () => hF,
      g: () => SF,
      gb: () => pF,
      h: () => gF,
      ic: () => mF,
      jb: () => oF,
      l: () => tF,
      lc: () => DF,
      mc: () => LF,
      n: () => EF,
      nb: () => BF,
      nc: () => NF,
      qb: () => zF,
      r: () => YF,
      rc: () => sF,
      sc: () => WF,
      t: () => eF,
      tb: () => aF,
      wb: () => PF,
      x: () => wF,
      y: () => MF,
      yb: () => TF
    });
    const KF = 32,
      sF = 33.333333333333336,
      AF = {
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
      uF = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      iF = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      bF = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      oF = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      rF = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      GF = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      kF = 14,
      QF = {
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
      YF = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      zF = 8,
      BF = 1,
      JF = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      SF = 6,
      VF = 1,
      tF = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      RF = {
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
      pF = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      fF = {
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
      MF = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      eF = 4,
      DF = 4,
      LF = 65535,
      CF = {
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
      xF = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      aF = 88,
      qF = 0,
      PF = 24,
      TF = 48,
      dF = 80,
      XF = {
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
      yF = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      lF = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      HF = {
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
      OF = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      UF = 65535,
      hF = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      mF = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      nF = 2,
      ZF = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      jF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      NF = {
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
      wF = {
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
      EF = {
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
      gF = 8,
      WF = {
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
      vF = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6506: (FF, cF, IF) => {
    IF.d(cF, {
      $: () => EF,
      $b: () => bc,
      A: () => uF,
      Ab: () => gF,
      Ac: () => kc,
      B: () => PF,
      Bb: () => KF.V,
      Cc: () => uc,
      Cd: () => hF,
      Dc: () => KF.Lb,
      E: () => zc,
      Eb: () => Ic,
      Fc: () => KF.Nb,
      Gc: () => KF.Qb,
      Gd: () => HF,
      Hd: () => ZF,
      I: () => WF,
      Ib: () => sc,
      Ic: () => vF,
      Kb: () => KF.Z,
      Kc: () => KF.Vb,
      L: () => KF.n,
      Lb: () => KF.db,
      Mb: () => sF.e,
      N: () => oF,
      Nd: () => mF,
      Oc: () => KF.Wb,
      Qb: () => eF,
      R: () => KF.r,
      Rd: () => NF,
      Sc: () => KF.Zb,
      Tb: () => lF,
      V: () => Fc,
      Vd: () => jF,
      Wb: () => aF,
      Wc: () => KF.bc,
      X: () => KF.t,
      Xb: () => CF,
      Xd: () => oc,
      Yb: () => KF.gb,
      Yc: () => KF.fc,
      Yd: () => Jc,
      Zb: () => qF,
      Zd: () => RF,
      _b: () => pF,
      ab: () => KF.A,
      ac: () => tF,
      ad: () => KF.ic,
      bc: () => Qc,
      be: () => wF,
      c: () => Kc,
      cc: () => sF.i,
      ce: () => XF,
      dc: () => SF,
      dd: () => kF,
      eb: () => KF.E,
      fb: () => KF.I,
      g: () => BF,
      ge: () => dF,
      hb: () => GF,
      hc: () => Ac,
      hd: () => LF,
      i: () => zF,
      jd: () => KF.lc,
      k: () => Gc,
      kb: () => VF,
      kc: () => KF.tb,
      ke: () => TF,
      le: () => bF,
      m: () => DF,
      md: () => KF.mc,
      nb: () => KF.M,
      ob: () => KF.N,
      oc: () => KF.wb,
      oe: () => yF,
      pb: () => UF,
      pd: () => KF.rc,
      q: () => MF,
      qc: () => KF.yb,
      r: () => KF.h,
      rb: () => ic,
      re: () => Sc,
      sd: () => AF,
      tc: () => KF.Ab,
      ub: () => rF,
      v: () => Yc,
      vb: () => KF.P,
      vc: () => KF.Db,
      vd: () => JF,
      ve: () => YF,
      wb: () => nF,
      wc: () => KF.Ib,
      wd: () => rc,
      y: () => xF,
      yc: () => Bc,
      yd: () => OF,
      zb: () => cc
    });
    var KF = IF(6512),
      sF = IF(3736);
    const AF = Math.round(1e3 / KF.rc),
      uF = 4,
      iF = 2;

    function bF() {
      return crypto.getRandomValues(new Uint32Array(iF))
    }
    const oF = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      rF = 16,
      GF = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      kF = 3,
      QF = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function YF(FF) {
      return (FF.nametagsHidden ? fF.NametagsHidden : 0) | (FF.crouchToggle ? fF.CrouchToggle : 0) | (FF.bhopDisabled ? fF.BhopDisabled : 0) | (FF.disableBobbing ? fF.DisableBobbing : 0) | (FF.hitFreezeOff ? fF.HitFreezeOff : 0) | (FF.hitFreezeFull ? fF.HitFreezeFull : 0) | (null !== FF.ezTowering ? fF.EzTowering : 0) | ("jump" === FF.ezTowering ? fF.EzTowerJump : 0) | (FF.ezBridging ? fF.EzBridging : 0) | (FF.showChunkBorders ? fF.ShowChunkBorders : 0) | (FF.touchWalk ? fF.TouchWalk : 0) | (FF.edgeGuard ? fF.EdgeGuard : 0) | (FF.edgeGuardLong ? fF.EdgeGuardLong : 0)
    }
    const zF = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      BF = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      JF = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      SF = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      VF = 5,
      tF = 4294967295;

    function RF(FF) {
      const cF = {
        off: 0,
        lit: QF.CellLight,
        all: QF.CellLight | QF.CellLightUnlit
      } [FF.cellLight];
      return (FF.showFog ? QF.ShowFog : 0) | (FF.lighting ? QF.Lighting : 0) | (FF.chunkFade ? QF.ChunkFade : 0) | cF
    }
    const pF = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      fF = {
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
      MF = {
        Release: 1,
        KeepTouches: 2
      },
      eF = {
        Point: 1,
        Stamped: 2
      },
      DF = {
        Add: 1,
        Clear: 2
      },
      LF = 1,
      CF = 8,
      xF = 16777215,
      aF = 4,
      qF = {
        Resume: 1
      },
      PF = {
        Held: 1
      };

    function TF(FF, cF) {
      return (FF | cF << 8) >>> 0
    }

    function dF(FF) {
      return 255 & FF
    }

    function XF(FF) {
      return FF >>> 8
    }

    function yF(FF) {
      return FF + 3 & -4
    }
    const lF = 16777216,
      HF = 20;
    const OF = 8,
      UF = 8,
      hF = 16777216,
      mF = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      nF = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      ZF = 16,
      jF = {
        Lost: 0,
        Gone: 1
      },
      NF = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function wF(FF) {
      return FF === NF.WorldgenSeed || FF === NF.Generate
    }
    const EF = 4,
      gF = 99,
      WF = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      vF = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Fc = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      cc = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Ic = 12,
      Kc = 16,
      sc = 4,
      Ac = 12,
      uc = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      ic = 4,
      bc = 8,
      oc = 8,
      rc = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Gc = {
        Crit: 1,
        HitSelf: 2
      },
      kc = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Qc = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Yc = 12,
      zc = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Bc = 67108864;

    function Jc(FF) {
      for (const [cF, IF] of Object.entries(KF.n))
        if (IF === FF) return cF;
      return `Unknown${FF}`
    }

    function Sc(FF) {
      return {
        status: FF[KF.N.Status],
        lastError: FF[KF.N.LastError],
        lastErrorDetail: FF[KF.N.LastErrorDetail],
        errorCount: FF[KF.N.ErrorCount],
        frameIndex: FF[KF.N.FrameIndex],
        tickIndex: FF[KF.N.TickIndex],
        renderPending: FF[KF.N.RenderPending],
        firstView: FF[KF.N.FirstView],
        chunksCancelled: FF[KF.N.ChunksCancelled]
      }
    }
  },
  6499: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      c: () => AF,
      g: () => sF
    });
    var KF = IF(6506);

    function sF(FF) {
      return "none" !== FF
    }

    function AF(FF, cF) {
      if (!FF) return "none";
      switch (cF) {
        case KF.fb.Drawn:
          return "drawn";
        case KF.fb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function uF(FF) {
      return "drawn" === FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);