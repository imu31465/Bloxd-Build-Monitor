export const id = 106;
export const ids = [106];
export const modules = {
  5932: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => AC,
      Ab: () => WC,
      Cb: () => OC,
      E: () => KC,
      Gb: () => eC,
      Hb: () => FC,
      I: () => oC,
      Ib: () => qC,
      J: () => PC,
      Jb: () => iC,
      M: () => xC,
      Mb: () => ZC,
      Nb: () => sC,
      O: () => pC,
      Pb: () => tC,
      Rb: () => mC,
      S: () => hC,
      U: () => kC,
      Ub: () => JC,
      X: () => cC,
      Yb: () => VC,
      Zb: () => HC,
      _: () => bC,
      _b: () => SC,
      ab: () => LC,
      b: () => RC,
      bb: () => nC,
      bc: () => BC,
      d: () => XC,
      db: () => vC,
      f: () => YC,
      fb: () => yC,
      fc: () => GC,
      gc: () => aC,
      h: () => EC,
      hb: () => rC,
      kc: () => NC,
      l: () => zC,
      lb: () => UC,
      m: () => QC,
      pb: () => dC,
      q: () => jC,
      sb: () => MC,
      t: () => gC,
      ub: () => TC,
      vb: () => IC,
      w: () => uC,
      yb: () => fC,
      z: () => wC
    });
    const oC = 32,
      aC = 33.333333333333336,
      PC = {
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
      AC = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      KC = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      LC = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      vC = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      bC = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      cC = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      hC = 14,
      kC = {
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
      QC = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      rC = 8,
      yC = 1,
      iC = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      XC = 6,
      RC = 1,
      EC = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      xC = {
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
      nC = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      wC = {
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
      uC = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      jC = 4,
      SC = 4,
      BC = 65535,
      sC = {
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
      ZC = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      UC = 88,
      TC = 0,
      dC = 24,
      MC = 48,
      IC = 80,
      eC = {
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
      qC = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      tC = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      FC = {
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
      JC = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      OC = 65535,
      VC = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      HC = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      WC = 2,
      mC = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      fC = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      GC = {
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
      gC = {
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
      zC = {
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
      YC = 8,
      NC = {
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
      pC = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  5928: (CC, DC, lC) => {
    lC.d(DC, {
      $: () => oC.E,
      $b: () => nC,
      $c: () => oC.Mb,
      $d: () => vD,
      A: () => dC,
      Ab: () => DD,
      Bd: () => oC.bc,
      C: () => rD,
      Cc: () => oC.ub,
      Cd: () => oC.gc,
      Db: () => YC,
      Dc: () => oC.vb,
      Eb: () => oC.S,
      F: () => NC,
      Fb: () => lD,
      Gc: () => oC.Cb,
      Gd: () => PC,
      Hd: () => iC,
      Ib: () => aD,
      Id: () => bD,
      J: () => oC.l,
      Jb: () => oC.U,
      Jd: () => JC,
      K: () => vC,
      Kb: () => oC.ab,
      Kc: () => yD,
      Lb: () => aC.c,
      M: () => oC.m,
      Mc: () => hD,
      Md: () => VC,
      Nb: () => jC,
      Pb: () => tC,
      Pd: () => FC,
      Q: () => CD,
      Qb: () => UC,
      Qc: () => AD,
      Rd: () => mC,
      S: () => oC.q,
      Sb: () => sC,
      Sc: () => oC.Gb,
      T: () => zC,
      Ub: () => oC.bb,
      Ud: () => HC,
      V: () => oC.z,
      Vd: () => GC,
      Wc: () => oC.Hb,
      X: () => oC.A,
      Xb: () => TC,
      Xc: () => oC.Ib,
      Yc: () => pC,
      Zd: () => fC,
      ab: () => cC,
      ae: () => iD,
      b: () => oD,
      bb: () => RC,
      cb: () => oC.I,
      cd: () => oC.Nb,
      d: () => yC,
      dc: () => LD,
      de: () => xC,
      ec: () => EC,
      fe: () => gC,
      g: () => rC,
      gb: () => oC.J,
      gd: () => oC.Pb,
      hc: () => kD,
      ie: () => eC,
      j: () => cD,
      jd: () => oC.Ub,
      je: () => IC,
      k: () => SC,
      kb: () => OC,
      lc: () => aC.h,
      le: () => MC,
      mb: () => KD,
      md: () => oC.Yb,
      n: () => uC,
      nc: () => XC,
      oc: () => PD,
      od: () => oC.Zb,
      oe: () => LC,
      pe: () => qC,
      q: () => oC.f,
      qb: () => bC,
      rc: () => oC.lb,
      sd: () => hC,
      te: () => XD,
      u: () => QD,
      ub: () => oC.M,
      v: () => ZC,
      vc: () => oC.pb,
      vd: () => BC,
      wb: () => WC,
      x: () => AC,
      xd: () => oC._b,
      xe: () => QC,
      yc: () => oC.sb
    });
    var oC = lC(5932),
      aC = lC(3533);
    const PC = Math.round(1e3 / oC.gc),
      AC = 4,
      KC = 2;

    function LC() {
      return crypto.getRandomValues(new Uint32Array(KC))
    }
    const vC = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      bC = 16,
      cC = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      hC = 3,
      kC = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function QC(CC) {
      return (CC.nametagsHidden ? wC.NametagsHidden : 0) | (CC.crouchToggle ? wC.CrouchToggle : 0) | (CC.bhopDisabled ? wC.BhopDisabled : 0) | (CC.disableBobbing ? wC.DisableBobbing : 0) | (CC.hitFreezeOff ? wC.HitFreezeOff : 0) | (CC.hitFreezeFull ? wC.HitFreezeFull : 0) | (null !== CC.ezTowering ? wC.EzTowering : 0) | ("jump" === CC.ezTowering ? wC.EzTowerJump : 0) | (CC.ezBridging ? wC.EzBridging : 0) | (CC.showChunkBorders ? wC.ShowChunkBorders : 0) | (CC.touchWalk ? wC.TouchWalk : 0) | (CC.edgeGuard ? wC.EdgeGuard : 0) | (CC.edgeGuardLong ? wC.EdgeGuardLong : 0)
    }
    const rC = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      yC = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      iC = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      XC = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      RC = 5,
      EC = 4294967295;

    function xC(CC) {
      const DC = {
        off: 0,
        lit: kC.CellLight,
        all: kC.CellLight | kC.CellLightUnlit
      } [CC.cellLight];
      return (CC.showFog ? kC.ShowFog : 0) | (CC.lighting ? kC.Lighting : 0) | (CC.chunkFade ? kC.ChunkFade : 0) | DC
    }
    const nC = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      wC = {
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
      uC = {
        Release: 1,
        KeepTouches: 2
      },
      jC = {
        Point: 1,
        Stamped: 2
      },
      SC = {
        Add: 1,
        Clear: 2
      },
      BC = 1,
      sC = 8,
      ZC = 16777215,
      UC = 4,
      TC = {
        Resume: 1
      },
      dC = {
        Held: 1
      };

    function MC(CC, DC) {
      return (CC | DC << 8) >>> 0
    }

    function IC(CC) {
      return 255 & CC
    }

    function eC(CC) {
      return CC >>> 8
    }

    function qC(CC) {
      return CC + 3 & -4
    }
    const tC = 16777216,
      FC = 20;
    const JC = 8,
      OC = 8,
      VC = 16777216,
      HC = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      WC = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      mC = 16,
      fC = {
        Lost: 0,
        Gone: 1
      },
      GC = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function gC(CC) {
      return CC === GC.WorldgenSeed || CC === GC.Generate
    }
    const zC = 4,
      YC = 99,
      NC = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      pC = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      CD = {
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
      lD = 12,
      oD = 16,
      aD = 4,
      PD = 12,
      AD = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      KD = 4,
      LD = 8,
      vD = 8,
      bD = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      cD = {
        Crit: 1,
        HitSelf: 2
      },
      hD = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      kD = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      QD = 12,
      rD = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      yD = 67108864;

    function iD(CC) {
      for (const [DC, lC] of Object.entries(oC.l))
        if (lC === CC) return DC;
      return `Unknown${CC}`
    }

    function XD(CC) {
      return {
        status: CC[oC.J.Status],
        lastError: CC[oC.J.LastError],
        lastErrorDetail: CC[oC.J.LastErrorDetail],
        errorCount: CC[oC.J.ErrorCount],
        frameIndex: CC[oC.J.FrameIndex],
        tickIndex: CC[oC.J.TickIndex],
        renderPending: CC[oC.J.RenderPending],
        firstView: CC[oC.J.FirstView],
        chunksCancelled: CC[oC.J.ChunksCancelled]
      }
    }
  },
  5920: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      c: () => PC,
      e: () => aC
    });
    var oC = lC(5928);

    function aC(CC) {
      return "none" !== CC
    }

    function PC(CC, DC) {
      if (!CC) return "none";
      switch (DC) {
        case oC.$.Drawn:
          return "drawn";
        case oC.$.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function AC(CC) {
      return "drawn" === CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);