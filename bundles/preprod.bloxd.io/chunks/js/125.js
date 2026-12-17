export const id = 125;
export const ids = [125, 126];
export const modules = {
  7740: (OO, DO, MO) => {
    MO.d(DO, {
      $: () => xO,
      $b: () => BO,
      D: () => uO,
      Db: () => dO,
      Eb: () => rO,
      G: () => TO,
      Gb: () => qO,
      K: () => HO,
      Kb: () => XO,
      L: () => KO,
      M: () => OD,
      Nb: () => pO,
      O: () => gO,
      Ob: () => iO,
      Qb: () => yO,
      S: () => zO,
      U: () => LO,
      Ub: () => hO,
      W: () => QO,
      Wb: () => tO,
      X: () => kO,
      Z: () => UO,
      _: () => aO,
      _b: () => cO,
      ac: () => mO,
      b: () => CO,
      bb: () => PO,
      bc: () => jO,
      cc: () => eO,
      dc: () => vO,
      ec: () => SO,
      f: () => wO,
      fb: () => YO,
      h: () => GO,
      hb: () => fO,
      i: () => ZO,
      ic: () => nO,
      j: () => bO,
      kb: () => NO,
      lb: () => WO,
      m: () => EO,
      n: () => RO,
      pb: () => lO,
      r: () => VO,
      t: () => AO,
      tb: () => oO,
      w: () => sO,
      xb: () => FO,
      z: () => IO,
      zb: () => JO
    });
    const TO = 32,
      SO = 33.333333333333336,
      HO = {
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
      IO = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      uO = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      kO = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      aO = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      QO = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      LO = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      gO = 14,
      zO = {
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
      EO = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      PO = 8,
      xO = 1,
      XO = {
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
      pO = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      wO = 6,
      CO = 1,
      ZO = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      KO = {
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
      UO = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      sO = {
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
      AO = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      RO = 4,
      jO = 4,
      eO = 65535,
      yO = {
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
      iO = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      YO = 88,
      WO = 0,
      fO = 24,
      NO = 48,
      lO = 80,
      dO = {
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
      qO = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      hO = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      rO = {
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
      cO = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      JO = 65535,
      BO = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      mO = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      FO = 2,
      tO = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      oO = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      vO = {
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
      VO = {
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
      bO = {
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
      GO = 8,
      nO = {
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
      OD = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7734: (OO, DO, MO) => {
    MO.d(DO, {
      $: () => TO.D,
      $b: () => TO.Z,
      Ab: () => TO.O,
      Ad: () => XO,
      D: () => xD,
      Dc: () => TO.zb,
      E: () => GO,
      Eb: () => MD,
      Ed: () => QD,
      Fd: () => rO,
      Gb: () => SD,
      Hc: () => XD,
      I: () => TO.j,
      Ib: () => TO.S,
      Jd: () => JO,
      K: () => aO,
      Kb: () => gD,
      Lc: () => zD,
      Mc: () => ID,
      Md: () => hO,
      N: () => TO.m,
      Nb: () => TO.X,
      Ob: () => SO.f,
      Pc: () => TO.Db,
      Qd: () => FO,
      R: () => OD,
      S: () => TO.n,
      Sb: () => AO,
      Tc: () => TO.Eb,
      Vc: () => TO.Gb,
      Vd: () => BO,
      W: () => VO,
      Wb: () => qO,
      Wc: () => nO,
      Wd: () => oO,
      Xb: () => iO,
      Y: () => TO.w,
      Z: () => TO.z,
      Zb: () => eO,
      Zc: () => TO.Ob,
      Zd: () => tO,
      _c: () => TO.Qb,
      ab: () => LO,
      ad: () => TO.Ub,
      ae: () => aD,
      bc: () => YO,
      be: () => pD,
      cb: () => wO,
      ce: () => ZO,
      d: () => TD,
      db: () => TO.G,
      dc: () => KO,
      ec: () => kD,
      ed: () => TO._b,
      f: () => xO,
      fc: () => CO,
      fe: () => vO,
      gb: () => TO.K,
      ge: () => lO,
      h: () => PO,
      hc: () => ED,
      ic: () => SO.k,
      id: () => TO.$b,
      jd: () => TO.ac,
      kb: () => cO,
      ke: () => NO,
      l: () => LD,
      m: () => RO,
      mb: () => uD,
      mc: () => pO,
      nc: () => HD,
      nd: () => gO,
      ne: () => fO,
      o: () => sO,
      pb: () => QO,
      pc: () => TO.fb,
      pe: () => kO,
      qd: () => jO,
      r: () => TO.h,
      rb: () => TO.L,
      re: () => dO,
      sd: () => TO.bc,
      tc: () => TO.hb,
      ub: () => mO,
      uc: () => TO.kb,
      ue: () => wD,
      v: () => PD,
      vb: () => DD,
      vc: () => TO.lb,
      vd: () => TO.cc,
      w: () => yO,
      y: () => IO,
      yb: () => bO,
      yd: () => TO.ec,
      ye: () => EO,
      z: () => WO,
      zc: () => TO.pb,
      zd: () => HO
    });
    var TO = MO(7740),
      SO = MO(4205);
    const HO = Math.round(1e3 / TO.ec),
      IO = 4,
      uO = 2;

    function kO() {
      return crypto.getRandomValues(new Uint32Array(uO))
    }
    const aO = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      QO = 16,
      LO = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      gO = 3,
      zO = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function EO(OO) {
      return (OO.nametagsHidden ? UO.NametagsHidden : 0) | (OO.crouchToggle ? UO.CrouchToggle : 0) | (OO.bhopDisabled ? UO.BhopDisabled : 0) | (OO.disableBobbing ? UO.DisableBobbing : 0) | (OO.ezTowering ? UO.EzTowering | UO.EzTowerJump : 0) | (OO.ezBridging ? UO.EzBridging : 0) | (OO.showChunkBorders ? UO.ShowChunkBorders : 0) | (OO.touchWalk ? UO.TouchWalk : 0) | (OO.edgeGuard ? UO.EdgeGuard : 0) | (OO.plainOthers ? UO.PlainOthers : 0)
    }
    const PO = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      xO = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      XO = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      pO = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      wO = 5,
      CO = 4294967295;

    function ZO(OO) {
      const DO = {
        off: 0,
        lit: zO.CellLight,
        all: zO.CellLight | zO.CellLightUnlit
      } [OO.cellLight];
      return (OO.showFog ? zO.ShowFog : 0) | (OO.lighting ? zO.Lighting : 0) | (OO.chunkFade ? zO.ChunkFade : 0) | DO
    }
    const KO = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      UO = {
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
      sO = {
        Release: 1,
        KeepTouches: 2
      },
      AO = {
        Point: 1,
        Stamped: 2
      },
      RO = {
        Add: 1,
        Clear: 2
      },
      jO = 1,
      eO = 8,
      yO = 16777215,
      iO = 4,
      YO = {
        Resume: 1
      },
      WO = {
        Held: 1
      };

    function fO(OO, DO) {
      return (OO | DO << 8) >>> 0
    }

    function NO(OO) {
      return 255 & OO
    }

    function lO(OO) {
      return OO >>> 8
    }

    function dO(OO) {
      return OO + 3 & -4
    }
    const qO = 16777216,
      hO = 20;
    const rO = 8,
      cO = 8,
      JO = 16777216,
      BO = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      mO = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      FO = 16,
      tO = {
        Lost: 0,
        Gone: 1
      },
      oO = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function vO(OO) {
      return OO === oO.WorldgenSeed || OO === oO.Generate
    }
    const VO = 4,
      bO = 99,
      GO = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      nO = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      OD = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      DD = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      MD = 12,
      TD = 16,
      SD = 4,
      HD = 12,
      ID = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      uD = 4,
      kD = 8,
      aD = 8,
      QD = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      LD = {
        Crit: 1,
        HitSelf: 2
      },
      gD = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      zD = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      ED = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      PD = 12,
      xD = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      XD = 67108864;

    function pD(OO) {
      for (const [DO, MO] of Object.entries(TO.j))
        if (MO === OO) return DO;
      return `Unknown${OO}`
    }

    function wD(OO) {
      return {
        status: OO[TO.K.Status],
        lastError: OO[TO.K.LastError],
        lastErrorDetail: OO[TO.K.LastErrorDetail],
        errorCount: OO[TO.K.ErrorCount],
        frameIndex: OO[TO.K.FrameIndex],
        tickIndex: OO[TO.K.TickIndex],
        renderPending: OO[TO.K.RenderPending],
        firstView: OO[TO.K.FirstView],
        chunksCancelled: OO[TO.K.ChunksCancelled]
      }
    }
  },
  7729: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      e: () => HO,
      h: () => SO
    });
    var TO = MO(7734);

    function SO(OO) {
      return "none" !== OO
    }

    function HO(OO, DO) {
      if (!OO) return "none";
      switch (DO) {
        case TO.$.Drawn:
          return "drawn";
        case TO.$.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function IO(OO) {
      return "drawn" === OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);