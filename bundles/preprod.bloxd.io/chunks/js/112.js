export const id = 112;
export const ids = [112];
export const modules = {
  6070: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => bF,
      B: () => YF,
      Bb: () => AF,
      D: () => OF,
      E: () => WF,
      F: () => tF,
      Fb: () => VF,
      Ib: () => nF,
      J: () => HF,
      Jb: () => EF,
      K: () => vF,
      Mb: () => yF,
      N: () => hF,
      Nb: () => MF,
      Pb: () => IF,
      Qb: () => dF,
      R: () => NF,
      S: () => gF,
      U: () => iF,
      Ub: () => SF,
      V: () => qF,
      X: () => CF,
      Yb: () => BF,
      Z: () => KF,
      ab: () => zF,
      ac: () => UF,
      c: () => RF,
      cb: () => ZF,
      dc: () => eF,
      e: () => JF,
      eb: () => sF,
      ec: () => QF,
      hc: () => mF,
      i: () => kF,
      ib: () => TF,
      ic: () => cF,
      jc: () => oF,
      l: () => DF,
      lb: () => xF,
      mc: () => PF,
      n: () => rF,
      pb: () => fF,
      r: () => lF,
      sb: () => LF,
      u: () => XF,
      ub: () => aF,
      xb: () => wF,
      y: () => uF,
      yb: () => GF
    });
    const HF = 32,
      oF = 33.333333333333336,
      vF = {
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
      WF = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      tF = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      KF = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      zF = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      CF = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      qF = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      gF = 14,
      iF = {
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
      lF = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      sF = 8,
      ZF = 1,
      yF = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      JF = 6,
      RF = 1,
      DF = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      hF = {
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
      bF = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      OF = {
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
      YF = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      XF = 4,
      QF = 4,
      mF = 65535,
      IF = {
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
      MF = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      TF = 88,
      LF = 0,
      xF = 24,
      fF = 48,
      aF = 80,
      VF = {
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
      EF = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      dF = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      nF = {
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
      BF = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      AF = 65535,
      UF = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      eF = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      GF = 2,
      SF = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      wF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      cF = {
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
      uF = {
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
      rF = {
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
      kF = 8,
      PF = {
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
      NF = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6064: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => qF,
      $d: () => cF,
      A: () => xF,
      Ad: () => HF.hc,
      Ae: () => KF,
      B: () => sj,
      Be: () => EF,
      C: () => PF,
      Cc: () => HF.lb,
      Db: () => HF.S,
      Dc: () => HF.pb,
      De: () => Jj,
      E: () => HF.n,
      Ed: () => HF.jc,
      F: () => zF,
      Gb: () => pj,
      Ge: () => lF,
      Hb: () => oj,
      Hc: () => HF.sb,
      Hd: () => vF,
      Id: () => yF,
      J: () => HF.r,
      Jb: () => HF.U,
      Jc: () => HF.ub,
      Kc: () => HF.Bb,
      Ld: () => Cj,
      M: () => Fj,
      Mb: () => HF.Z,
      N: () => HF.u,
      Nc: () => Zj,
      Pb: () => oF.e,
      Pd: () => BF,
      Q: () => rF,
      Qc: () => gj,
      Qd: () => UF,
      Sb: () => XF,
      Sc: () => Wj,
      Sd: () => nF,
      T: () => HF.D,
      Td: () => SF,
      Uc: () => HF.Fb,
      Vb: () => dF,
      Wb: () => TF,
      Wc: () => HF.Ib,
      X: () => HF.E,
      Z: () => HF.F,
      Zb: () => IF,
      Zc: () => HF.Jb,
      Zd: () => eF,
      ad: () => NF,
      bc: () => HF.$,
      bd: () => HF.Nb,
      cb: () => RF,
      ce: () => wF,
      d: () => Hj,
      db: () => HF.J,
      dc: () => LF,
      ed: () => HF.Pb,
      ee: () => zj,
      fb: () => HF.K,
      gc: () => bF,
      ge: () => yj,
      h: () => ZF,
      hd: () => HF.Qb,
      ib: () => AF,
      ic: () => Kj,
      ie: () => hF,
      jb: () => tj,
      jd: () => HF.Yb,
      kc: () => DF,
      l: () => sF,
      le: () => uF,
      m: () => qj,
      md: () => HF.ac,
      nb: () => CF,
      oc: () => ij,
      p: () => QF,
      pe: () => VF,
      qc: () => oF.j,
      qd: () => HF.dc,
      rb: () => HF.N,
      se: () => aF,
      t: () => YF,
      tb: () => GF,
      u: () => HF.i,
      uc: () => JF,
      ud: () => gF,
      vd: () => mF,
      w: () => lj,
      wc: () => vj,
      we: () => fF,
      xb: () => jj,
      y: () => MF,
      z: () => WF,
      zb: () => kF,
      zc: () => HF.ib,
      zd: () => HF.ec
    });
    var HF = pF(6070),
      oF = pF(3518);
    const vF = Math.round(1e3 / HF.jc),
      WF = 4,
      tF = 2;

    function KF() {
      return crypto.getRandomValues(new Uint32Array(tF))
    }
    const zF = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      CF = 16,
      qF = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      gF = 3,
      iF = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function lF(FF) {
      return (FF.nametagsHidden ? OF.NametagsHidden : 0) | (FF.crouchToggle ? OF.CrouchToggle : 0) | (FF.bhopDisabled ? OF.BhopDisabled : 0) | (FF.disableBobbing ? OF.DisableBobbing : 0) | (FF.hitFreezeOff ? OF.HitFreezeOff : 0) | (FF.hitFreezeFull ? OF.HitFreezeFull : 0) | (null !== FF.ezTowering ? OF.EzTowering : 0) | ("jump" === FF.ezTowering ? OF.EzTowerJump : 0) | (FF.ezBridging ? OF.EzBridging : 0) | (FF.showChunkBorders ? OF.ShowChunkBorders : 0) | (FF.touchWalk ? OF.TouchWalk : 0) | (FF.edgeGuard ? OF.EdgeGuard : 0) | (FF.edgeGuardLong ? OF.EdgeGuardLong : 0)
    }
    const sF = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      ZF = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      yF = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      JF = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      RF = 5,
      DF = 4294967295;

    function hF(FF) {
      const jF = {
        off: 0,
        lit: iF.CellLight,
        all: iF.CellLight | iF.CellLightUnlit
      } [FF.cellLight];
      return (FF.showFog ? iF.ShowFog : 0) | (FF.lighting ? iF.Lighting : 0) | (FF.chunkFade ? iF.ChunkFade : 0) | jF
    }
    const bF = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      OF = {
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
      YF = {
        Release: 1,
        KeepTouches: 2
      },
      XF = {
        Point: 1,
        Stamped: 2
      },
      QF = {
        Add: 1,
        Clear: 2
      },
      mF = 1,
      IF = 8,
      MF = 16777215,
      TF = 4,
      LF = {
        Resume: 1
      },
      xF = {
        Held: 1
      };

    function fF(FF, jF) {
      return (FF | jF << 8) >>> 0
    }

    function aF(FF) {
      return 255 & FF
    }

    function VF(FF) {
      return FF >>> 8
    }

    function EF(FF) {
      return FF + 3 & -4
    }
    const dF = 16777216,
      nF = 20;
    const BF = 8,
      AF = 8,
      UF = 16777216,
      eF = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      GF = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      SF = 16,
      wF = {
        Lost: 0,
        Gone: 1
      },
      cF = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function uF(FF) {
      return FF === cF.WorldgenSeed || FF === cF.Generate
    }
    const rF = 4,
      kF = 99,
      PF = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      NF = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Fj = {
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
      pj = 12,
      Hj = 16,
      oj = 4,
      vj = 12,
      Wj = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      tj = 4,
      Kj = 8,
      zj = 8,
      Cj = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      qj = {
        Crit: 1,
        HitSelf: 2
      },
      gj = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      ij = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      lj = 12,
      sj = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Zj = 67108864;

    function yj(FF) {
      for (const [jF, pF] of Object.entries(HF.n))
        if (pF === FF) return jF;
      return `Unknown${FF}`
    }

    function Jj(FF) {
      return {
        status: FF[HF.K.Status],
        lastError: FF[HF.K.LastError],
        lastErrorDetail: FF[HF.K.LastErrorDetail],
        errorCount: FF[HF.K.ErrorCount],
        frameIndex: FF[HF.K.FrameIndex],
        tickIndex: FF[HF.K.TickIndex],
        renderPending: FF[HF.K.RenderPending],
        firstView: FF[HF.K.FirstView],
        chunksCancelled: FF[HF.K.ChunksCancelled]
      }
    }
  },
  6062: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      g: () => vF,
      j: () => oF
    });
    var HF = pF(6064);

    function oF(FF) {
      return "none" !== FF
    }

    function vF(FF, jF) {
      if (!FF) return "none";
      switch (jF) {
        case HF.Z.Drawn:
          return "drawn";
        case HF.Z.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function WF(FF) {
      return "drawn" === FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);