/**
 * Word knowledge used by automatic sentence typing.
 *
 * Generated from WordNet 3.1 (Princeton University) plus curated
 * early-learner overrides. WordNet is distributed under the WordNet license:
 * https://wordnet.princeton.edu/license
 *
 * Regenerate with scripts/build-lexicon.py. Do not hand-edit the groups below;
 * put corrections in OVERRIDES or the curated additions in that script.
 *
 * Closed-class words (the, and, she, can...) and common first names live in
 * word-types.js because they are rules, not vocabulary.
 */

export const LEXICON = {
  animal: `
    aerobacter_aerogenes agrobacterium_tumefaciens algae alkali_bee alley_cat amethystine_python
    anaconda ancistrodon andrena ant anteater antelope ape armadillo b bacteria bat beak bee beef
    beef_cattle beetle bird bloodhound blue-green_algae bluefish boa_constrictor bombus bronc
    broody_hen buckskin buffalo bull bumblebee calf carabao carcass cat caterpillar cattle charger
    chick chimp cicada ciliate ciliated_protozoan cilium clam clamshell claw cockatoo cockroach
    cocoon colt cottonmouth cow cows coyote crab cricket crowbait cuckoo-bumblebee cur dairy_cattle
    dairy_cow deer diatom dog domestic_animal dove drone duck dun eagle elephant falcon feather
    feeder feeler female filly fish fish_hawk flagellated_protozoan flea fowl fox fox_terrier frog
    game_bird gamecock garter_snake gelding giant goat goose grasshopper green_algae hare
    harpy_eagle hen hind_leg honeybee hoof hookworm hoop_snake horn_fly horse horseback hound
    hound_dog human_being indian_python insect jackdaw joint_snake kitten lamb larva leafhopper
    leech lined_snake lion liver_fluke livestock lizard locust louse maggot magpie male mammal mane
    mare microorganism mining_bee modern_man monkey mosquito moth mouse mule nestling newfoundland
    nightingale noctiluca_miliaris nomia nomia_melanderi ocelot owl ox oxen oyster panther parakeet
    parasite peacock pet pheasant pig pigeon pony porcupine possum potato_yellow-dwarf_virus poultry
    prairie_dog prairie_rattlesnake primates protozoa protozoan pseudomonas_pyocanea psithyrus pup
    puppy python queen rabbit ram rat rattler rattlesnake red-bellied_snake red-tailed_hawk reptile
    rhino rhinoceros ribbon_snake rock_python rooster rumen rump saddle_hackle salamander salmon
    scapular sea_bird seagull seahorse seaweed serpent shark sheep siamese_cat sidewinder silkworm
    snail snake snout spaniel sparrow spider squirrel steed storeria streptococcus_anhemolyticus
    tadpole tail terrier thamnophis toad tobacco_mosaic_virus tropidoclonion tube-nosed_fruit_bat
    turkey turkey_cock vertebrate virus vulture walrus water_buffalo whiteface wild_dog wild_horse
    wing wolf woodpecker worker_bee worm wound_tumor_virus
  `,
  food: `
    alcohol apple applejack avocado bacon banana barley bartlett_pear bathtub_gin bean beer berry
    beverage biscuit bitters black_bread black_olive blackberry blowfish blueberry blueberry_pie
    booze brandy bread bread_dough breakfast bubble_gum bun butter cabbage cake candy carrot
    champagne cheese cherry chicken chilli chocolate citron citrus coca_cola coconut coffee_break
    condensed_milk cookie corn corn_syrup cornmeal cracker creep_feed cud currant daiquiri
    dark_bread dessert diet dinner dough draught drinking_water egg eggplant eggs english_muffin
    flour fried_egg fruit garlic grape grapes green_bean greens grub gum ham ham_and_eggs hardbake
    hardtack hay honey ice_cream ice_water jam jelly leg_of_lamb lemon lemon_meringue_pie lemonade
    lentil lime liquor loaf loaf_of_bread loblolly lobscouse lobscuse lox lunch luncheon mango
    marmalade marrowbone martini meal meat melon mutton nourishment nut oatmeal onion orange pasta
    pea pea_soup peach peanut_butter pear pemmican pepper petit_dejeuner pickle pie pineapple pizza
    plum pork porkchop porterhouse potato premix provisions radish raspberry ration rhubarb rice
    rutabaga salad salt sandwich sardine sauce sausage scotch_and_soda sherry sirloin snack
    soft_drink soup sowbelly spirits steak strawberry sugar supper sushi sustenance sweet_orange
    sweet_roll taffy tidbit toddy toffee tomato tomato_paste unleavened_bread vegetable vermouth
    viand vinegar vintage waffle walnut whiskey whisky whisky_on_the_rocks wine
  `,
  drink: `
    coffee juice milk tea water
  `,
  person: `
    abbot abolitionist aborigine abraham_lincoln accomplice accountant acolyte actor actress adam
    adherent administrative_official administrator admirer adolescent adonis adult adulterer
    adventurer adversary advisor aeon aeschylus aggressor agricultural_agent aide alabaman alabamian
    alderman alexander_the_great alter_ego amateur ambassador amicus_curiae amorist anabaptist
    analyst anarchist ancestor angel anglo-american anglo-saxon antagonist antecedent anthropologist
    anti-semite apache apologist apothecary apparition applicant appointee appraiser apprentice
    archaeologist archangel archbishop architect arianist aristotle art_editor art_student
    art_teacher artilleryman artisan artist aspirant assassin assessor assignee assistant
    associate_professor assyrian atheist athlete attacker attendant attorney attorney_general aunt
    author auxiliary babe baby babylonian bachelor backer bad_guy bad_hat ballerina ballet_dancer
    balletomane ballplayer balzac bandit banker banshee baptist barbarian barkeep barnburner
    bartender base_runner basileus bastard bather batting_coach beadle beadsman bearer beatnik beau
    beef_man beggar beginner believer belle bellhop belshazzar beneficiary besieger best_friend
    bidder big_leaguer big_shot biologist biophysicist bishop biter blackmailer blacksmith bloke
    blonde blood_relative bluestocking boatswain bobbysoxer body_servant bodybuilder bodyguard
    bolshevik bondsman booby booker bootlegger border_patrolman borrower boss bourbon boxer boy
    boy_scout briber bricklayer bride bridegroom brigadier brigadier_general broker broth_of_a_boy
    brother brother-in-law brute buddha buddhist buddy buff buffoon bugler bully bullyboy bum
    bunkmate bunter burglar busboy bushwhacker business_agent business_executive business_leader
    businessman butler buyer caesar californian caliph caller camper campmate candidate
    cannon_fodder captain captive captor caretaker carpenter carrier cartoonist catcher caterer
    catholic cattle_thief cattleman cavalryman caveman celebrant celebrity chairman
    chairman_of_the_board chambermaid champ champion chap character charlatan chela chemist
    chief_justice chieftain child chiropractor choirboy chorine chosen christ chump church_father
    church_member churchgoer churchman citizen civil_authority claimant classicist classifier
    classmate clergyman cleric clerk client clown co-worker coach cobbler coleridge collaborator
    colleague collector college_girl college_student collegian colonel color_bearer color_sergeant
    coloratura columnist comedian comer commander commanding_officer commando commentator commie
    commissioner committee_member committeeman common_man common_soldier commoner companion
    company_operator compatriot competitor composer comptroller_general comrade concessionaire
    concierge conductor confessor confidant confidante confrere congressman connoisseur conqueror
    conscientious_objector conspirator constable consultant consumer contestant contractor contralto
    contributor controller conveyor coon coordinator cop coquette coroner corporal correspondent
    cosigner cost_accountant counsel counselor country_doctor countryman courier courtier cousin
    coward cowboy cowhand cowpuncher crackpot crafter craftsman creator crew_member criminal critic
    crofter crone crony crook culprit cultist cuss custodian customer cyclist cynic dad daddy
    dairyman dame dancer dane dante darling darwin daughter deacon dead_person deadhead dealer dean
    decedent decorator defendant defender deity delivery_boy demagogue demander democrat demon
    demonstrator dentist deportee depositor deputy deputy_sheriff dervish descendant descendent
    designer desk_officer despoiler detective detractor developer devil devisee devotee diabetic
    diagnostician dignitary diplomat director disciple dissenter distributor district_attorney
    district_manager divinity doctor don_quixote donor doorman double-crosser dragon dramatist
    draper dreamer drinker driver dropout drover drum_major drummer drunk-and-disorderly drunkard
    duelist duffer duke dullard dweller earl earthman east_german economist editor educator
    efficiency_engineer egghead egotist elder elector electrical_engineer electrotherapist
    elizabethan embodiment employee employer enfant_terrible engineer english_people
    english_professor englishman engraver enlisted_man enrollee entertainer enthusiast entrepreneur
    epicure espionage_agent ethiopian evangelist eve evildoer ex-gambler ex-husband ex-mayor
    executioner executive executive_secretary executor existentialist exotic_dancer experimenter
    expert explorer exporter extern factory_worker fairy faker fanatic fantasist farmer father
    father-god federal_soldier fella fellow fellow_worker felon field_general fielder fieldhand
    fiend fighter filipino fill-in fille_de_chambre film_maker fingerprint_expert fingerprint_man
    fingerprint_specialist finn first-nighter first_baseman fisher fisherman fishmonger fishwife
    fixer flag-waver flapper flautist floridian florist foe folk_poet folk_writer follower fool
    foot_soldier football_player forefather foreigner foreman forerunner foster_parent freak
    free_trader freeman freewheeler french_canadian french_teacher frenchman fresh_fish freshman
    freud friend fugitive fullback gadfly gagwriter gallant gambler gamin gangster garbage_collector
    gardener general_manager generalist geneticist genie genius gentleman geographer geologist
    george_washington georgian german ghoul gibson_girl girl girlfriend giver gladiator glutton
    gnome god goddess goldsmith golf_widow golfer goner good_guy good_person gospeler
    gothic_romancer gourmet governess governor graduate_student grammarian grandchild grandfather
    grandma grandmother grandpa grandparent granny graybeard great-niece great_grandmother grocer
    grower grownup guard guardian guerrilla guest guiding_light gunman gunner gunslinger guru guy
    gymnast gynecologist hacker half-breed half-brother half_sister halfback handyman hard_worker
    hater hawker headmaster headsman healer hearer hearing_officer hegel heir hell-rooster hellion
    helper henry_ford henry_james heretic herman_melville hero hero_worshipper heroine herpetologist
    highness highwayman hijacker hillbilly hired_man historian hitler hitter holmes holy_father
    holy_spirit homesteader homosexual hood horseman host hostess hotelman hotshot housebreaker
    householder housewife huckster hulk humanist humorist hun hunter hurler husband hypocrite
    idealist ideologist idiot idler ignoramus illustrator imbecile immigrant imp impressionist
    incarnation incompetent incubus individualist inexperienced_person infant infantryman infielder
    informant inhabitant inmate inquisitor inspector instructor instrumentalist interior_designer
    intermediary interne interpreter interviewer intruder invader invalid inventor investigator
    investor irishman ironworker israeli jack_of_all_trades jackass jamaican janissary janitor
    jansenist jap jazz_musician jesuit jesus jesus_christ jew jew-baiter jeweler jimdandy jimhickey
    john_locke johnny johnny_reb joker journalist julius_caesar junior jurist juror
    justice_of_the_peace kid kidnapper killer king kipling knight knight-errant korean krauthead
    laborer lackey lad lady laggard landlord landowner lasher latin_american law_officer lawman
    lawyer layman leader leading_man learner lecher lecturer left-hander left_fielder lefty legatee
    legislator letter_writer letterman liar liberal libertine librarian lieutenant
    lieutenant_governor life_principle life_tenant lifter lightweight lincoln line_coach linebacker
    lineman linguist listener litigant little_sister logger londoner longshoreman loon lord lorelei
    loser louisianan lover loyalist lucifer luminary lummox lunkhead lyricist ma ma'am machinist
    madam madman magician magistrate maid maiden mailman major-general maker malfeasant mama mamma
    man man_in_the_street man_of_affairs man_of_letters manager managing_editor maniac manic-
    depressive manservant mantrap marksman marshal martyr mary mary_magdalene masseur master
    master_of_ceremonies mate matriarch matron mayor mechanic medical_intern medical_man member
    mental_case mercenary mercer merchant mermaid messenger messenger_boy metis mexican midshipman
    military_man milquetoast miner minister minstrel misanthrope misogynist missionary mistress
    mocker mom mommy monarch moneymaker monk monologist monsieur monster monstrosity moralist
    mortician moses most_valuable_player mother mother's_daughter mourner mover movie_star moviegoer
    mud_digger mule_driver murder_suspect murderer muscleman music_lover musician mutant mutineer
    namesake napoleon napoleon_bonaparte naprapath national_leader naturopath navigator nazi negro
    neighbor nemesis nephew neptune neutralist new_englander new_waver new_yorker newcomer newsboy
    newsman newspaper_columnist newspaper_critic newspaperman newton niece nobody non-catholic non-
    jew non-resistant noncom nonconformist nondriver north_korean northerner notable novelist
    number_one nun nymph nymphomaniac observer occidental occupant offender office_boy officer
    official offspring ogress oil_geologist old_boy old_maid old_man old_woman oldster onlooker
    operagoer opponent orator orderly_sergeant organizer orphan outcast outdoor_man outfielder
    outsider overachiever overnighter owner oyabun pa pagan painter pander papa paranoiac pardner
    parent parishioner parson participant partner passenger passerby pastor pathologist patient
    patriot patroller patrolman patron patron_saint patronne peace_officer peasant peddler
    pencil_pusher pensioner people perfectionist performer personage personification pessimist
    petitioner petroleum_geologist phantom pharmacist philanthropist philosopher physical_therapist
    physician physicist pianist piano_player picasso picket pilgrim pilot pimp pinch_hitter piper
    pirate pistoleer pitcher pixie place-kicker plainclothesman planner planter plaster_saint
    plasterer plato platonist player playmate playwright plug-ugly plumber poet police_captain
    police_chief police_officer policeman policy_maker political_leader politician poor_devil
    poor_white_trash pope porter portwatcher poseur positivist posseman postmaster_general potter
    pow practical_nurse practitioner preacher predecessor presbyterian president
    president_of_the_united_states prey priest primate prime_minister prince prince_of_wales
    prisoner prisoner_of_war private_detective private_eye process-server procurer producer
    professor prometheus promoter promulgator propagandist prophet proponent proprietor
    prosecuting_attorney prosecutor prostitute protagonist protege prowler psychiatrist psychologist
    psychopath psychopomp publicist publicity_man puerto_rican puke puncher pundit punk punster
    pupil purchasing_agent pursued pursuer purveyor quack quaker quarterback questioner rabbi racine
    racist racketeer ragamuffin rajah rancher rapist rascal reactionary reader real_estate_broker
    realist reb rebel receptionist recipient recluse redcoat redheader referee refugee registrant
    regius_professor religionist repairman reporter representative republican researcher resident
    retailer retired_person reveller reverend reviewer rhetorician rhode_islander rich_man rider
    rifleman rigger right-hander roarer robber rogue roman_catholic roofer rookie room_clerk
    roosevelt roughneck rousseau rowdy ruffian ruler runner runner-up rustler safebreaker sage
    sailor saint salesgirl saleslady salesman saracen satirist saver savior scholar school_principal
    school_superintendent school_teacher schoolboy schoolgirl schoolmarm schoolmaster schoolmate
    schoolmistress scientist scot scotchman scoundrel sculptor seafarer seaman secessionist
    second_baseman second_cousin second_hand secretary secretary_general secretary_of_state
    secretary_of_the_treasury secularist seeker seer segregationist selectman seminarian senator
    sentimentalist sentinel sentry sergeant servant settler shakespeare sharecrop_farmer sharer
    sheepman shepherd sheriff sherlock_holmes shopkeeper shopper shortstop sicilian signore singer
    sinner sioux sipper sir sis sister sister-in-law skeptic skilled_worker skirmisher skunk slave
    slave_dealer sleeper sleeping_beauty sleepwalker slob slugger small_businessman smuggler sniper
    socialist sociologist soldier soloist son son_of_a_bitch songwriter sonny sonny_boy soothsayer
    sophisticate sophomore soprano soul south_carolinian southerner southpaw speaker specialist
    spectator spirit spiritual_being split_end spokesman sports_editor sports_writer sportsman
    sportswoman spouse sprinter squire stager stalin starlet starting_pitcher state_treasurer
    statesman station_keeper statistician stepchild stepmother steward stockbroker stockholder stoic
    storekeeper storyteller straggler stranger strategist stravinsky street_cleaner student stylist
    subjectivist subordinate suburbanite successor sucker sudanese sufferer suitor sultan
    superintendent supervisor supplier supporter surgeon surveyor survivor swami swashbuckler swede
    sweetheart swiss switch-hitter symbolist tailback taxidriver taxpayer teacher teammate teamster
    technician teenager teetotaler telegraph_operator telegrapher telephone_operator tenant
    terrorist texan the_virgin theatregoer theologian theorist therapist thief thinker third_sacker
    thoreau tiger title-holder top_dog top_executive tormentor tory tot toter tourist town_clerk
    townsman tractarian trader tradesman traditionalist tragedian trained_worker trainman traitor
    trapper traveler traveller treasurer trial_judge troll trooper troubleshooter trumpeter trustee
    tumbler twin twirler tyrant ubermensch uncle uncle_sam underachiever undergraduate underling
    undersecretary undertaker unitarian university_student urchin user valet vandal vaquero vendor
    vet veteran vicar vice_president victim victor viewer villager villain violinist virgin
    virgin_mary virginian virtuoso visitor vocalist voltaire voter voyager waiter waitress wanderer
    war_god ward ward-heeler warrior watcher watchmaker watchman watercolorist wearer welfare_case
    west_berliner westerner whale whig white_man wholesaler whore widow widower wife wigmaker
    wild_man wildcatter william_james windbag wingback wingman winner wise_guy wise_man wisenheimer
    witch witch_doctor wizard woman woodcarver wordsworth worker working_girl workman worshipper
    wrestler wretch writer yank yankee yokel young_girl young_lady young_man young_woman youngster
    youth zionist zombie
  `,
  place: `
    abode acapulco aegean_island alabama alaska albany america amsterdam apex arctic arctic_circle
    area arizona arkansas asia_minor athens atlanta attica austin australia back_country backwoods
    baffin_island bali baltimore baton_rouge battle_line battlefield battlefront battleground
    bavaria beachhead bedground bedside bennington berlin bern bible_belt birmingham birthplace
    bombay bonn border borough boston bottom boundary bounds brazil bridgehead britain broadway
    brooklyn bulgaria burma bus_stop business_district california cambodia campus canada
    caribbean_island cemetery center central_city ceylon charleston cheyenne chicago china
    churchyard cincinnati city clearing cleveland colorado columbus commonwealth commune
    communist_china concord confederacy congo connecticut copenhagen corner cornfield countryside
    county crest cross_section cuba czechoslovakia dallas damascus danger_line dc deep_south
    demarcation denmark denver derivation destination detroit direction district
    district_of_columbia dominican_republic dublin east_side ecliptic edge egypt empire encampment
    enclave end end_point endpoint england environs epicenter equator european_country
    european_nation exterior extremum fairway far_east farm farmland fence_line field
    field_of_battle fireside flea_market florence florida flyway fort_worth france front front_line
    frontier geographical_area georgia germany ghana ghetto graveyard great_britain greece greenland
    greenwich_village guam guatemala habitat hangout harbor harlem hawaii hawaiian_islands hayfield
    heaven heavens heights hell hemisphere hideaway hideout hiding_place hipline holland home
    homeland hometown honolulu horizon hour_angle houston hungary iceland ile-de-france illinois
    india indiana indianapolis indonesia industrial_park inner_city inside interior
    interplanetary_space iran iraq ireland isopleth italy japan java jerusalem junkyard
    kamchatka_peninsula kansas kansas_city kent kentucky khartoum korea labrador lair land_site
    landmark landscape laos las_vegas latin_america latitude lawn line_of_vision lisbon little_rock
    liverpool locale locality london long_island longitude los_angeles louisiana maine manchester
    manhattan maryland massachusetts meadow megalopolis melting_pot memphis metropolis mexico
    michigan midair middle middle_east middle_west midst midwest milwaukee mine_field minneapolis
    minnesota missouri montreal morocco moscow mother_country motherland mud_flat munich nashville
    nassau national_park native_land nebraska neighborhood neighbourhood nesting_place new_england
    new_hampshire new_haven new_jersey new_mexico new_orleans new_york new_york_city newcastle
    newport no_man's_land north north_carolina north_pole northland northwest norway odessa off-
    broadway ohio oilfield oklahoma old_country old_south orbit oregon origin out-of-doors
    outer_space outpost outskirt outskirts oxford pakistan palermo palestine panama parade_ground
    paradise paris park parking_area parking_lot parking_space parts pasture pennsylvania peru
    philadelphia philippine_islands philippines phoenix piazza picnic_area piedmont pisces
    pittsburgh place place_of_birth place_of_origin playground poland polls port portugal position
    post prairie precinct premises protectorate provenance providence province public_square
    puerto_rico rabat rabbit_warren rearward red_china region reservation residence rhode_island
    rice_paddy richmond rome rooftop route rural_area russia sacramento san_francisco savannah scene
    school scotland scrapheap seat seattle setting shooting_preserve shop shrubbery siberia sicily
    side silhouette site slum slum_area source south south_africa south_carolina south_dakota
    south_side southern_hemisphere soviet_union spain spot springfield st._louis st._paul
    st._petersburg stage_left stage_right state staten_island stratum subdivision suburb sumatra
    sweden switzerland syria tahiti taiwan target_area tee tel_aviv tennessee terrain territory
    texas thailand the_indies the_netherlands tibet tip tokyo top toronto town tract trash_dump
    trend tunisia underside union_of_soviet_socialist_republics united_kingdom united_states
    united_states_of_america uptown urban_area urban_center ussr utah vanishing_point vantage_point
    venezuela venice vermont vicinity vienna vientiane viet_nam virgin_islands virginia
    voting_precinct wall_street warsaw washington wasteland water_line waterfront watering_place
    watermark watershed west west_indies west_side western_hemisphere whereabouts winnipeg wyoming
    yugoslavia zenith zone zoo
  `,
  object: `
    abbey abdomen abstract_art abstract_expressionism abstractionism abyss accelerator access_road
    accessory accouterment ace_of_spades actinometer addition additive adjunct adobe_house aegean
    aerator afghan africa agent air-to-surface_missile air_mattress aircraft aircraft_carrier
    airframe airplane airport airway aisle alley alleyway aloes aluminum_foil alveolar_bed alveolus
    ambulance amen_corner americana ammo ammunition amplifier amulet analogue_computer analyzer
    anastomosis angle angle_of_extinction anion ankle anode antares antenna anthill antiserum anvil
    aorta apartment apartment_building apartment_house aperture apparatus apple_tree applicator
    apron arabian_sea architecture arcus_senilis areaway arm armament armchair armoire armor armpit
    arms arroyo art art_school arteriole artery artificial_lake artillery asia aspirin ass assembly
    assembly_line atlantic atlantic_ocean atom_bomb atomic_bomb attack_aircraft_carrier attic attire
    audio_system auditorium aureomycin auto autoloader automobile aviary ax axe axle azimuth b-52
    back back_brace back_porch back_tooth backdrop backstage backyard bag baggage bagpipe bale ball
    ball_field ballast ballast_resistor ballistic_missile balloon ballpark ballroom balm_of_gilead
    balsam balustrade bandage bandoleer bandstand banister banjo bank banner bar barbed_wire barbell
    barbital barbiturate barge bark barn barnyard baroreceptor barrack barrel barricade barrier
    bas_relief basement basin basket basket_weave bassinet bath bath_towel bathing_suit bathrobe
    bathroom bathtub baton batter's_box battering_ram battle-ax battle_flag batwing bawdyhouse bay
    bayonet bazaar beach beacon_light bead beard bed bed_linen bedding bedpost bedroom bedstead
    beech beehive beer_bottle behind belfry bell belly belt belt_buckle bench berg biceps
    biceps_brachii bicycle bile bin binder binoculars bird_shot birdbath birdhouse bivouac
    black_body black_flag black_hole blackboard blade blanket bleachers bleb blinker blob block
    block_diagram blood blood_vessel bloodstream blossom blower bludgeon blue_air bluff
    boardinghouse boat boater bobby_pin bodice body body_of_water body_part bogy boiler bolo bomb
    bomb_calorimeter bomb_shelter bomber bombproof bone bone_marrow bonnet booby_trap bookcase
    bookshelf boot booth bot bottle bottleneck bottomland boucle bough boulder boulevard
    bouncing_betty bouquet bower bowl bowlder bowstring box box_kodak boxcar bracing brad brain
    brake brakes bramble brassica break_seal breakable breakfast_table breakwater breast breastwork
    breeches bric-a-brac brick bridge bridged-t bridle briefcase brier brig brim brink bristle
    broiler bronchial_artery bronchiole bronchus brook broom brothel brow brush_cut bubble buckboard
    bucket bud buggy bugle building building_supply_house bulb bullet bullet_hole bullethead bunk
    burner burr burrow bus bus_line bush bush_jacket buttocks button cab cabana cabin cabinet cache
    cadaver cafe cafeteria cage calculus call-board calorimeter cam cambridge camera camera_lens
    camp camper_trailer candle candlewick candy_store cane caning cannon canteen cantilever cantle
    canvas canyon canyonside cap capacitor cape capillary capillary_bed capillary_tubing capstan
    capsule car car_door carbine card card_table cardroom cargo caribbean carpet carriage cart
    cartilage cartridge cartridge_belt cartwheel carving cash_register cashmere casino castanets
    castle cathedral catheter cathode catkin cave cavern cavity ceiling celestial_body celiac_artery
    cell cellar center_line centerfield central_heating central_nervous_system cerebellum
    cerebral_cortex chain_store chair chaise chamber chancel chandelier chapel chariot charnel cheek
    cheekbone cheesecloth chemistry_laboratory cherry_bomb chest chevaux-de-frise chignon chimney
    chimney_corner chin chinning_bar chip chisel chlorothiazide chlorpromazine chock chopping_block
    chord chromatogram chrysanthemum chuck_wagon church_bell church_tower chute cigar cigar_box
    cigar_butt cigarette circle circuit circuitry circulatory_system city_university civic_center
    classic classroom cleaner cleat cleft cliff clip cloak clock clodhopper closed_circuit closet
    closeup cloth clothes clothesbrush clotheshorse clothesline clothing clover clubhouse coast coat
    coating coattail cocaine cockpit coco_palm coffee_cup coffee_shop coffeehouse coffeepot coffin
    cold_frame collage collar colon color_tv colors columbine comb comet commercial_art commissary
    commodity common_iliac_artery communication_system commutator commuter compartment compass
    computer concentration_camp concert_hall concertina condenser conducting_wire cone
    conestoga_wagon conference_house conference_room congress_gaiter connective_tissue constituent
    constriction container continent contrabass contraceptive contraceptive_device contraption
    contrivance control_tower convent convertible cookfire cooking_utensil cooler coop coping cord
    corduroy corduroys corkscrew corner_post coronary_artery corpse corral corridor corrugated_iron
    corsage cortex corticotropin cosmos costume cot cottage cottage_tent cotter_pin couch counter
    country_store coupling courtyard cove covered_wagon coverlet cowling crag crate creche creek
    creeper crevice crib crop crossroad crucifix crupper crusher crust crutch cryostat crystallite
    cube cuff cufflink cumulus cup cupboard curb curbside cure-all curio curtain curve cushioning
    cusp cut_glass cutlass cylinder cypress_tree cytoplasm daffodil dagger dairy dais daisy dam
    dandelion day_camp daybed dead_body dead_end dead_room deck deck_chair declivity decor
    decoration delaware delaware_river delta deltoid denture department_store depicted_object depot
    derrick desk destroyer detector detonating_fuse device dewar diagram diamond_point diaper
    diaphragm diathermy_machine dice dichondra dining_room dining_table dinner_pail dipole dipper
    disc dish dishwasher disk dispensary dispenser display_window disposal_plant ditch divan
    diving_board doghouse dogwood doll door doorbell doorhandle doorknob doorway dooryard dope
    dormitory dose dot double_bass drafting_board drainage_ditch drapery drawer drawing_board
    drawing_room dregs dress dress_shop dresser dressing_gown dressing_room drill driveway drug
    drugstore drum drumhead drumlin drygoods duct duffel_bag dugout dumbbell dump_truck dune dungeon
    duplication dustbin dutch_oven dwelling dwelling_house ear earphone earth earth's_surface easel
    easy_chair edifice elbow electric_chair electric_circuit electric_heater electric_light
    electric_outlet electric_razor electric_refrigerator electric_toothbrush electrocardiograph
    electrode electromagnet electron electronic_device electronic_equipment electrophorus elevator
    ell ellipsoid elm embankment embassy emblem enclosure engine entanglement entrance entrance_hall
    entranceway entrant envelope epaulet epidermis epiphysis equipment erlenmeyer_flask escritoire
    estuary etcetera europe evaporative_cooler exit extremity eye eye_socket eyeball eyebrow eyelid
    eyepiece eyeshadow fabric facade face face_powder facet_plane facility facing facsimile factory
    fallout_shelter fan farm_building farmhouse faucet fauteuil fedora feed_bunk feedlot fence
    fence_rail fencing fender fibrous_tissue fiddle field_glasses fig_tree figurine file_cabinet
    filling_station finger fingernail fingertip firearm firecracker fireplace firework firing_range
    fishing_boat fishing_net fishing_rod fishing_tackle fist fixture flag flag_of_truce flannel
    flare flashlight flashlight_battery flask flat_bench flats fleck flesh flight_of_stairs floor
    floor_board floor_covering floor_plan floorboard flooring flower flower_garden flowerbed flute
    foam foil folding_chair foliage foodstuff foot footage footbridge footpath forearm forefinger
    forehead fork fort forte-piano fortification fortress foundry fountain foyer fragment frame
    frangipani freckle freeway freight freight_car freighter french_horn french_window frieze frill
    fringe front_door front_porch front_room front_yard froth fruit_tree fumed_oak funeral_parlor
    funny_house funny_wagon fur-piece furnace furniture fuzz gabardine gable gadget gadgetry gage
    gallbladder gallows gallus gambling_house gaming_card garage garb garbage_can garden
    garden_heliotrope garment garrison gas_chamber gas_gun gas_jet gas_lamp gas_stove
    gas_thermometer gastrocnemius gate gatepost gateway gearset geiger_tube gem generator gentian
    gibbet gig gingham ginkgo ginmill glacier gland glasses globe glove gold_leaf golden_glow gourd
    government_office gown grain granary granule grape_arbor grass grate grating graven_image
    gravestone greatcoat greenhouse greenroom grenade grill grille grinding gristmill grocery
    grocery_store groin groove ground ground_floor guided_missile guitar gulf gully gun gun_barrel
    gut gutter gym haberdashery haberdashery_store hair haircut hairdo half-moon hall hall_of_fame
    hallway halter hand hand_blower hand_brake hand_grenade hand_tool handbag handiwork handkerchief
    handlebar handspike hardware hardware_store harem harvard harvard_university hasp hat hatchway
    haunch haven haversack hawk_nose head head_covering head_of_hair headgear headland headlight
    headquarters hearth heat_sink heater heavenly_body heaver hedge heel helm hem herb herringbone
    high_sea highroad highway hill hillock hillside hilt hilum hinge hip hip_pad hitching_post hoe
    holder hole hollow hollyhock holster holystone home_plate honeysuckle honky-tonk honkytonk
    hookup hoop hopper horizontal_bar hormone horn horse-trail horse_chestnut hospital hostelry hot-
    water_heater hot_rod hotel house house_of_prostitution housing hub hudson hudson_bay
    hudson_river human_body hurricane_deck hut hutment hypodermic_syringe hypothalamus icbm
    ice_chest ice_floe ice_pack icebox idol ignition_key ileum image_orthicon import inclusion_body
    indentation index_finger infield infirmary ingredient inlet inn innovation inset instrument
    instrument_panel instrumentation insulin interceptor interchange
    intercontinental_ballistic_missile interface interferometer interlayer intima intrenchment ion
    irons island isle ivy jack jacket jail japanese_cherry jaw jeep jejunum jet jet_plane jewel
    jeweler's_glass john jonquil joss jowl jug jukebox jump_seat junction jupiter kamikaze keepsake
    kerchief ketch kettle key keyboard keyhole kidney kit kitchen kitchen_sink kitchen_table
    kitchenette knapsack knee knee_joint kneecap knife knob knoll knuckle knuckle_duster lab
    laboratory labyrinth ladder lager lagoon lake lamp lamp_chimney lance landing landmass landrover
    lane lantern lantern_slide lap lapel lappet large_intestine larkspur lat lather laudanum
    launcher laundry laundry_truck lavatory layer layette lead_pencil leaf leaflet leash ledge
    left_hand left_ventricle leftfield leg legume leiden_jar lemon_tree lens lethal_dose lever levis
    leyden_jar library lid ligament light_bulb lilac limb limbic_brain lime_tree linden linen links
    lip lipstick liquid_detergent little_finger live_oak liver livery_stable living_room load
    loading lobby lobe lobule locker locker_room lockup lodging lodgings loft log log_cabin loins
    long_bone long_island_sound longshot lotion lotus loudspeaker lower_jaw lowland lp luger luggage
    lunchroom lung lymph_node lymphocyte machine machine_gun machine_shop machinery mackinaw
    macrophage magnet magnetic_needle magnifying_glass mahogany mailbox main_drag main_street
    mainland makeup man-of-war manifold manometer manor manor_house manse mantel manzanita map maple
    margin maria marker marquee marriage_bed marrow mars marsh marshalling_yard mascara masonry
    mass_rapid_transit mast master_bedroom masterpiece mat matting mausoleum mayflower maze
    meat_house medication mediterranean megaton_bomb mekong mekong_river membrane mental_institution
    merchandise mess_hall meteor meteorite metrazol metro micelle micrometeorite microphone
    microscope midsection mike military_vehicle milking_stool mill millivoltmeter millpond millwheel
    mine miniature mire mirror missile mississippi mississippi_river mite_box mobcap modernism moire
    monastery monilia_albicans monochrome monocle monument moon morgue morning_glory mortar mosaic
    moss motel motif motor motor_neuron motorcar mound mount_everest mountain mountainside
    mouse_nest mouth mouthpiece movie_camera movie_house movie_theater mucosa mucus mudguard muff
    muffler mug mulch multichannel_recorder munition muscle muscle_fiber musculature museum
    music_hall musical_instrument musket musket_ball mustache muzzle muzzle_loader myocardium
    myofibril myofibrilla myrtle nasal_cavity natural_order navel neck necklace necktie nectary
    needle neocortex neon_tube nerve nervous_system nest net neutron_bomb neutrophil new_york_bay
    nightclub nightdress nightshirt nodule noisemaker noradrenaline north_america nose nozzle nubbin
    nucleolus nucleus nude nursery nuthouse oak oat obelisk objet_d'art observation_dome obstruction
    occipital_lobe ocean ocean_floor octahedron office offstage oil-water_interface oil_painting
    oil_well oilcloth oleander opening openwork opium oral_cavity orb orchard orchid organ orifice
    orinoco orthicon os oscillator outboard_motor outfield outlet output outside_door oven overcoat
    overhang overshoe oxcart oxytetracycline pa_system pacific packinghouse pail painting palace
    paleocortex palm pan pane pane_of_glass paneling pansy pant_leg pantry paper_bag paperback
    parachute parallel_bars paramagnet paraphernalia parcel parenchyma parlor parsonage parthenon
    partition passageway patent_medicine pathway patina pavement paving_stone paw pebble pecs
    pectoral pectoralis pectoralis_major pedestal peg pegboard pelvic_girdle pelvis pen pen-and-ink
    pencil pendulum peninsula penny_arcade pentagon penthouse peony percolator percussive_instrument
    perforation period_piece periphery periwinkle perspiration petal pew phagocyte phalanx phloem
    phone phone_booth phonograph phonograph_needle phonograph_record photo photograph photomontage
    photon physiognomy piano piano_stool picket_boat picket_ship pickup picture picture_book
    picture_frame picture_hat picture_palace picture_plane piece piece_de_resistance pier pike pill
    pillow pilot_light pinafore pine pinecone pinnacle pip pipe pique pirogue pistol pit pitchfork
    pith pituitary pituitary_gland place_of_business plane planet planetoid plant plant_tissue
    plantain_lily plaque plasma plaster_cast plate platform pleat pleura plowshare plug plumb_line
    plumbing pocket pole police_car police_headquarters pollen poncho pond pontoon_bridge pool
    pop_tent poplin poppy porch pore portal portfolio pot potentiometer pothole pottery pouch
    power_plant power_saw power_tool precipice pressure_dome prie-dieu print_shop prison prison_camp
    prison_farm privy product projectile propeller proton protoplasm protuberance proving_ground
    pseudophloem psychoactive_drug pterygium public_transit pulley pulmonary_artery pulmonary_vein
    pulp pulpit pulse_generator pulse_timing_circuit pup_tent puppet purse pussy pussy_willow
    pyrometer quadriceps quarters quill quilt quirt rack radar radiator radio_reflector radio_source
    radio_telescope radio_transmitter raft rafter rag rail rail_fence railhead railing railroad
    railroad_siding railroad_station railroad_terminal railroad_train railway railway_station
    railway_system rain_cloud rainbow ramp rampart ramrod ranch ranch_house random-access_memory
    random_memory rapid_transit rathole razor reading_room rear_end rear_window receiver
    receiving_system receptacle reception_room record_player recorder recording recording_studio
    recreational_facility rectangle rectifier red_blood_cell red_river reef refectory reflector
    refrigerator regulator rein relic remains renal_artery repertory repository reserpine
    resistance_thermometer resistor respiratory_tract restaurant retina revetment reviewing_stand
    revolver rib rib_cage ribbon ribes ribes_sanguineum ridge riding_boot rifle rifle_ball rift
    right_angle right_coronary_artery right_hand right_ventricle rightfield rim river riverbank
    rivulet road roadside roadway robe rock rock_outcrop rocket rod roller_skate rolling_stock
    roman_candle roman_collar roman_nose roof roof_of_the_mouth rooftree room rooms root root_cellar
    rope rosary rose rose_of_sharon rosebud rosette rostrum rotor roulette_ball round_bone
    roundhouse row_house royal_brace rudder rug running_board russet rut sabine sable saddle
    saddlebag sagebrush saliva salon saloon salve sampler sampling_station sand_dune sandal
    sandalwood sapling sari sash satellite satin saturn sawdust_saloon sawhorse scaffold scalp scarf
    scenery school_system schoolhouse schoolroom scimitar scoreboard scourge scraping screen
    screen_door screwdriver scrub_oak sculpture sea sea_bottom seacoast seam searchlight second_base
    sector sedan sediment seed seedbed seedling seedpod segment seismograph sense_organ sensor
    septum serge serratus serum service_entrance serviette set_decoration setup sewage_system sewer
    sewer_line shack shackle sham shamrock shantung shanty shard shawl sheaf sheath sheet
    sheet_metal shelf shell shelter sheltered_workshop shim shin shinbone ship shipment shipwreck
    shipyard shirt shirtfront shirtsleeve shock_absorber shoe shoe_store shoelace shoestring shooter
    shopping_center shore short_bone shortcut shotgun shoulder shoulder_bag shoulder_blade shovel
    shower shower_room showerhead showpiece showroom shrapnel shrine shrub shunt shutter sickroom
    side_entrance side_yard sideboard sidewalk siding sieve silk sill silo sinusoid sitting_room
    sketch sketch_map sketch_pad skiff skin skirt skull skullcap sky skylight skyscraper slab slacks
    slat slate_roof sleeping_bag sleeping_capsule sleeping_pill sleeve slicker slide_action
    slingshot slip_of_paper slipper slit sloe sloop slope small-arm small_intestine smokehouse
    smoking_jacket snake-rail_fence snapdragon snapshot sneaker snip snowball snuffbox snuffer soap
    soap_flakes soap_powder soapsuds sock sod soddy sofa solar_system sole solid_angle sonar
    sonogram soundtrack soup_bowl soutane south_america south_sea souvenir space_probe spade
    speakeasy spectacles spectator_pump spectrometer spectrophotometer spherule spine spiral spire
    spleen splicing spoke sponge spoon spore sport_shirt sports_arena sports_car sports_jacket
    springboard spume sputnik squad_car square square_block stacked_heel stadium stage_door stained-
    glass_window stair staircase stairs stairway stairwell stall stamen standby staple star
    starboard starter state_prison station station_house station_wagon statue statuette steakhouse
    steam_bath steam_shovel steam_turbine steamboat steamship steeple steering_wheel stein steppe
    stepping_stone steps stereo sternocleido_mastoideus sternum stethoscope stetson stick stickpin
    stilt stirrup stock_market stockade stocking stomach stone stone_wall stool store storefront
    storehouse storeroom storm_cloud stove straight_line straightaway strait strap straw_hat stream
    streamliner street street_clothes street_corner streetcar streetlight stretch_pants striation
    string strip stripe structure stub studio stumbling_block stump subcontinent subfigure
    submachine_gun submarine submucosa subsection substation subway suds sugar_bowl sugar_maple suit
    suitcase sulky sun sundial sunshade superhighway supermarket supply_closet surface
    suspension_bridge swamp sward swatch swathing sweat sweat_bag sweat_gland sweat_suit sweatband
    sweater sweatshirt sweet_clover sweet_shrub swimming_hole swimming_pool swimming_trunks swimsuit
    swinging_door switchboard swivel_chair sword synagogue synchronous_motor syringa system t-square
    tablet tabletop tack_hammer tailgate tangent tangle tank tanker tap tape tape_recorder tarpaulin
    tavern taxi taxi_strip tea_service teacart teakettle teakwood teat telegraph telephone
    telephone_booth telephone_line telephone_pole telephone_wire telescopic_sight television_camera
    television_set television_system temple ten-gallon_hat tendon tenement tenement_house
    tennis_court tennis_racket tent terminal terra_firma terrace terrycloth test_tube testicle
    testing_room textile thatch theater theatre thermistor thermocouple thermometer thermopile
    thermostat thigh thighbone thill third_base thong thoroughfare three-dimensional_figure throat
    throne throttle thruway thumb thumbnail thyroid thyroid_gland thyroid_hormone thyroxine
    tibialis_anticus tidewater tie-in tile tilt-top_table time-delay_measuring_system time_clock
    time_machine timepiece timer tine tire tire_tool tissue tit tobacco toe toilet tollgate
    tollhouse tomb tongue tongue_depressor tool tooth toothbrush toothpaste topgallant_mast torch
    torso tourist_court towboat towel towel_rack toweling tower town_house toy trachea track tractor
    trade_route trading_post training_ship tranquilizer transducer transformer transistor transit
    transit_line transportation transversus_abdominis trap trapping tray treadmill tree tree_branch
    tree_trunk treetop trench trestle triangle trinket triphammer tripod troika trolley_car
    trolley_line trompe_l'oeil trough trouser_cuff trousers truck truck_bed trumpet_vine trunk tub
    tube tubing tubule tulip tulip_tree turban turbinate turbine turbofan_engine turf turnpike
    turntable tv_room tweed twenty-two_rifle two-by-four typewriter ultracentrifuge umbrella
    umbrella_tent undershirt underwear uniform unit_cell universe urn utensil vaccine vacuum_cleaner
    vagabond valley valve van variable_resistor vasa_vasorum vase vat vatican vault vegetable_patch
    vehicle vein velour velours velvet vending_machine venetian_blind ventilating_system venus
    veranda verandah verbena verge vertebral_column vessel vest_pocket vestibule victrola vine
    vineyard violet violin virginia_creeper visage visceral_brain viscometer vitals viyella
    vocal_cord volcano voltaic_battery voltaic_cell voltaic_pile voltmeter voodoo wagon wagon_wheel
    waist walk-up walking_stick wall wall_plug wall_tent wallet wallflower walnut_tree wand wardrobe
    wardroom warehouse warhorse wart washbasin washbowl wastebasket water_fountain water_main
    water_tower watercolor waterfall waterway wattle way_out ways wayside weapon weapon_system
    weapons_carrier weapons_system web wedge_heel weed weeds weir wharf wheat wheel wheelchair
    whiskers white_flag white_violet whorl wide_screen wig wildcat willow windbreak winding-clothes
    windmill window window_box window_shade windowpane windowsill windshield wineglass wire withe
    womb wooden_leg woodshed woodwork wool woolen work_camp work_in_progress work_of_art work_table
    workbench workboard workings works workshop worktable world worsted wrapper wreath wreckage
    wrinkle wrist wrist_watch writing_desk x-ray_film x-ray_machine xylem xylophone yacht yale
    yellow_pine yoke yucca
  `,
  verb: `
    abandon abet abhor abide abide_by abolish abound abound_in about-face abridge abrogate absorb
    abstain abstract abuse accede accelerate accentuate accept acclaim acclimatize accommodate
    accompany accomplish accord accost account_for accredit accrue acculturate accumulate accuse
    accustom ache achieve acknowledge acquaint acquiesce acquire acquit act_as act_on act_out
    activate actuate adapt add add_on add_up adhere adjoin adjourn adjust administer admire admit
    admix admonish adopt adore adorn adsorb advance advertise advise advocate aerosolize affect
    affirm affix afford affront agglomerate aggravate agitate agree aid aim alert alienate alight
    align allege alleviate allocate allot allow allow_for allow_in ally_with alphabetize alter amass
    amaze amble amend amplify amputate amuse analyse analyze anchor animate animize annihilate
    announce annoy answer antagonise antagonize anticipate apologize appear appease append applaud
    apply appoint apportion appraise appreciate apprehend approach approve approximate arbitrate
    arch archaize argue arise arouse arraign arrange arrest arrive arrive_at arrogate articulate
    ascend ascertain ascribe ask ask_for ask_out aspire assail assault assay assemble assert
    assert_oneself assess assign assimilate assist associate assume assure astonish astound atone
    attach attach_to attack attain attempt attend attend_to attest attract attribute attune audition
    augment augur authenticate authorize automate avail avenge average_out avert avoid await awaken
    babble back_away back_down back_off back_out back_up backstitch badger baffle bait bake balk
    balkanize ban band_together bandy bang banish bankrupt baptize barbecue barge_in base bask baste
    bathe batter bawl be_after be_born be_due be_intimate be_on be_quiet be_well bear bear_down
    bear_down_on bear_in_mind bear_on bear_out bear_up bear_upon bear_witness beat beat_out beautify
    beckon become bed_down bedamn beef_up befall befit befog befriend befuddle beg beget begin
    beguile behave behead behold behoove belabor belch belie believe believe_in bellow belong
    belong_to belt_out bemoan bend berate beseech beset besiege besmirch bespeak bestow bet bet_on
    bethink betray bevel bewail beware bewilder bewitch bicker bid bide bilk billow bind bind_off
    birdie bite bite_off bite_out blab black_out blacken blame blanch blare blaspheme blast blaze
    blaze_away blaze_out bleach bleat bleed blend bless blight blink blister block_off block_out
    bloom blot_out blow_off blow_out blow_up blubber blur blurt blush boast bob bode bog bog_down
    bogey boggle boil boil_down bolster bolt bolt_out boo boom boomerang boost boost_up border_on
    bore borrow bother bounce bounce_back bounce_out bow bow_down box_in boycott brace brag braid
    branch_out brandish breach break break_away break_camp break_down break_even break_in break_into
    break_loose break_off break_one's_back break_open break_out break_through break_up break_with
    breathe breathe_in breed bribe brighten brim_over bring bring_back bring_down bring_forth
    bring_forward bring_home bring_in bring_on bring_oneself bring_out bring_to_bear bring_up
    bristle_at broaden broil browbeat bruise bruit brush brush_aside brush_on brush_up bubble_over
    buck buck_up buckle budge buffet bug bug_out build build_on build_up bulge bulletin bullshit
    bump bump_into bump_off bunker buoy_up burgeon burn burn_down burn_off burn_up burst burst_out
    bury bushwhack bust bustle bustle_about butcher butt butt_against buy buy_it buy_out buy_time
    buy_up buzz bypass cackle calcify calculate calibrate call call_back call_for call_in call_off
    call_on call_out call_up calm_down calumniate camouflage camp_out cancel cancel_out canonize
    canter canvass caper capitalize capitulate captivate capture care care_a_hang care_for careen
    caress caricature carry carry_away carry_forward carry_on carry_out carry_over carry_through
    cart_off carve cascade cascade_down cash_in_on cast cast_around cast_aside cast_down cast_off
    castigate catapult catch catch_a_glimpse catch_a_wink catch_fire catch_it catch_on
    catch_one's_breath catch_up catch_up_with catechize categorize cater caucus cause cave_in cavort
    caw cease celebrate center_on center_punch centralize centrifuge cerebrate certify chafe chaff
    chalk_up challenge chandelle change change_over chant characterize charge chase chat chatter
    cheat check check_in check_into check_out cherish chew chew_over chide chin_up chirp chivy choke
    choke_off choose choose_up chop chop_down choreograph chortle chronicle chuck chuckle chuff chug
    churn cipher circulate circumscribe cite citrate claim clamber clamor clamp clang clank clap
    clarify clasp classify clatter clean_out clean_up cleanse clear_out clear_up cleave clench click
    click_off click_open climb climb_down climb_on climb_up clinch cling cling_to clink clobber clog
    clomp close close_in close_off clot clothe cloud_over cluck clutch co-opt coagulate coalesce
    coax cock coddle codify coerce coexist cohere coil coincide collaborate collapse collate collect
    collide_with colonize combine come come_about come_across come_after come_alive come_along
    come_around come_away come_back come_by come_close come_down come_forth come_forward come_home
    come_in come_in_for come_in_handy come_into come_into_being come_near come_of_age come_off
    come_on come_out come_over come_through come_to come_to_grips come_to_life come_to_light
    come_to_mind come_to_the_fore come_up come_up_to come_upon come_with commandeer commemorate
    commence commend commiserate commit communicate communize commute compare compel compensate
    compete compile complain complicate comply compose compound comprehend compress comprise
    compromise compute con conceal concede conceive conceive_of concentrate concentrate_on concern
    conciliate conclude concoct concur condemn condense condone conduct confer confer_with confess
    confide confine confirm confiscate conform conform_to confound confront confuse congeal
    congratulate congregate conjecture conjoin conjure_up connect connote conquer conscript consider
    consign consist console consolidate consort conspire constitute constrict construct construe
    consult consume consummate contain contaminate contemplate contend continue contradict
    contribute contrive convene conventionalize converge converse convert convey convict convince
    convulse cook cook_up cool_off cooperate coordinate cope correct correlate correspond
    corroborate corrode cosponsor cough count count_on counter-drill counteract counterattack
    counterbalance counterchallenge cover covet cower crack crack_up crackle cradle cram crane crash
    crave crawl creak crease create creep creep_up cremate cringe cripple crisscross criticise
    criticize croak crochet croon crop_up cross cross_off crouch crow crowd_together crucify cruise
    crumble crumple crunch crush cry cry_out cry_out_for crystallize cuddle culminate cultivate cure
    curl curl_up curse curtail cushion custom-make cut cut_across cut_away cut_back cut_corners
    cut_down cut_off cut_out cut_short cut_through cut_to_ribbons cut_up dab dabble dampen dance
    dangle dare darken darn dart dash date_back date_from daunt daydream dazzle de-iodinate deaden
    deal debilitate decay deceive decelerate decentralize decertify decide deck_out declaim declare
    decline decompose decorate decrease decry dedicate deduce deduct deem deepen default defeat
    defecate defend defer define defraud defray defrost defy degas deglycerolize degrade deign delay
    delegate delimit deliver delude delve demand demarcate demean democratize demolish demonstrate
    demote demur demythologize denote denounce dent deny depart depend depend_on depend_upon
    depersonalize depict deplore deploy depose deposit deprave depress deprive deride derive descend
    describe desecrate desert deserve design designate despatch despise despoil destine destroy
    detach detain detect deter deteriorate determine detest detonate detract detribalize devastate
    develop deviate devise devote devour diagnose dial dialyze dictate die die_away die_out differ
    differentiate diffuse dig dig_in dig_into dig_up digest dignify digress dilate dilute diminish
    dine dip direct disable disabuse disagree disallow disappear disappoint disapprove disarm
    disassemble disband disbelieve disburse discard discern disclose disconnect discontinue discount
    discourage discover discredit discriminate discuss disdain disenfranchise disengage disentangle
    disgrace disgust dish_up dishearten dishonor dishonour disintegrate disinter dislike dislodge
    dismember dismiss dismount disobey disown dispatch dispel dispense dispense_with disperse
    displace display dispose dispose_of disprove dispute disqualify disregard disrobe disrupt
    dissect dissemble disseminate dissipate dissolve dissuade distill distinguish distort distract
    distribute distrust disturb dive diverge divert divest divide divulge do_away_with do_by do_good
    do_in do_justice do_one's_best do_well do_work dock docket document dodge dole_out dominate
    domineer don donate doom double double-glaze double_bogey double_cross double_over double_up
    dovetail downgrade doze draft drag drag_a_bunt drag_one's_feet drag_out drag_through_the_mud
    drain dramatize drape draw draw_back draw_close draw_in draw_near draw_off draw_out draw_rein
    draw_the_line draw_together draw_up drawl dread dream_up dress_up dribble drift drink drink_up
    drip drive drive_around drive_away drive_in drive_off drive_out drive_up droop drop drop_back
    drop_behind drop_by drop_dead drop_in drop_off drop_out drown drown_out drowse drum_out dry_out
    dry_up dub dump dunk dupe duplicate dwarf dwell dwell_on dwindle dye dynamite earn ease ease_up
    eat eat_on eat_up ebb echo eclipse economize eddy edge_up edify edit edit_out educate efface
    effectuate effloresce egg_on ejaculate eject eke_out elapse elate elect elevate elicit eliminate
    elongate elucidate elude elute emanate emancipate emasculate embark embark_on embarrass embed
    embellish embezzle embitter embody embolden emboss embrace embroider embroil emerge emigrate
    emit emphasize employ empower emulate enable enact enamel encamp encase enchant encipher enclose
    encompass encounter encourage encroach encroach_upon encrust end_up endanger endear endorse
    endow endure energize enervate enforce engage engender engrave engross engulf enhance enjoin
    enjoy enlarge enlist enliven enmesh enquire enrage enrich enrol enroll ensconce enshrine ensue
    ensure entail enter entertain enthrall enthrone entice entitle entomb entrench entrust enumerate
    enunciate envelop envisage envision envy epitomize equate equilibrate equip eradicate erase
    erect erode err erupt escape escape_from eschew escort espouse establish estimate etch eulogize
    europeanize evacuate evade evaluate evaporate eventuate evoke evolve exacerbate exaggerate exalt
    examine exasperate exceed excel except excise excite exclaim exclude excommunicate excoriate
    execute exemplify exert exhale exhaust exhibit exile exist exonerate exorcise expand expect
    expedite expel expend expiate expire explain explode exploit explore export expose expound
    express express_emotion expunge extend extend_to extenuate exterminate extinguish extirpate
    extract extrapolate extricate extrude exude face_up facilitate fade fade_out fail fall
    fall_asleep fall_away fall_back fall_behind fall_for fall_in fall_in_love fall_into fall_off
    fall_open fall_out fall_over fall_short fall_short_of falsify falter fan_out fancy farm_out
    fascinate fasten fathom fatten favor faze federalize feed feed_back feed_on feed_upon feel
    feel_for feel_like feign feint felicitate fell ferret_out ferry fertilize fetch fete fidget
    field-test fight fight_back fight_down figure_out file file_away file_out fill fill_in fill_out
    fill_up filter finance find find_oneself find_out finish finish_up fistfight fit fit_in fit_out
    fix fix_up fizzle flail flake flame_up flank flap flare_up flash flatten flatter flaunt flee
    flex flick flicker flinch fling flip flirt flirt_with flit float flocculate flog flop flounce
    flounder flourish flout flow_from flow_out flub fluoresce flush fluster flutter fly fly_by
    fly_high fly_on fly_open focus_on fold fold_up follow follow_suit fool_around forbid forecast
    foreclose forego foreknow foresee foreshorten forestall forfeit forge forget forgive forgo
    formulate forsake forswear fort_up fortify foster foul_out foul_up found fractionate fracture
    frame_in frame_up fraternize freeze freeze_down freeze_out fret frighten frighten_away frizzle
    frogmarch frolic frown frown_upon frustrate fry fuck_up fulfil fulfill fulminate fumble fume
    funnel furl furlough furnish furrow further fuse fuss gabble gain gallop gamble gang_up gape
    garland garner gas_up gash gasp gather gather_up gauge gawk gaze gear generalize generate
    germinate gesticulate get get_a_look get_about get_across get_ahead get_along get_along_with
    get_around get_around_to get_at get_away get_back get_behind get_by get_down get_even get_going
    get_hold_of get_in get_in_touch get_into get_it get_married get_off get_off_the_ground get_on
    get_onto get_out get_over get_rid_of get_started get_the_best get_the_picture get_through get_to
    get_together get_up get_word get_worse geyser giggle gild gird give give_and_take give_away
    give_birth give_ear give_forth give_in give_it_a_whirl give_off give_out give_rise give_thanks
    give_up give_vent give_way glance glare glaze gleam glean glide glide-bomb glint glisten glitter
    gloat glom glorify gloss_over glow glower glue glut glycerolize gnash gnaw gnaw_at go
    go_a_long_way go_about go_after go_against go_ahead go_all_out go_along go_around go_away
    go_back go_by go_deep go_down go_far go_for go_forward go_home go_in go_into go_off go_on go_out
    go_over go_past go_steady go_through go_to go_to_bed go_to_pieces go_to_sleep go_to_war go_under
    go_up go_with go_wrong goad gobble goof gore gorge gouge govern grab graduate grant grapple
    grasp gratify graze greet grieve grimace grin grind grind_out grip groan groom grope grope_for
    ground_out grovel grow grow_up growl grumble grunt guarantee guess guide guide_on gull gulp
    gun_down gush guzzle gyrate hack haggle hail halt hammer hamper hand_down hand_out hand_over
    handle hang hang_around hang_back hang_in hang_on hang_together hang_up hanker happen
    happen_upon harangue harden harness harp harrow harry harshen harvest hasten hatch hate haul
    haul_up haunt have have_a_look have_got have_in_mind have_on hawk head_home head_off head_up
    heal hear heat_up heave heed heft heighten heist help help_out hem_in herald hesitate hibachi
    hibernate hide hide_out high-tail highlight hijack hike_up hinder hinge_on hint hire hiss hit
    hit_it_up hit_the_deck hit_the_dirt hitch hitch_up hobble hock hog hoist hold hold_back
    hold_down hold_in hold_off hold_on hold_out hold_over hold_still_for hold_sway hold_up hole_out
    holler holler_out homogenize honeymoon honor hook hook_up hoot hop hop-skip hope hover huddle
    huddle_together hug hum humanize humiliate hunch_over hunker_down hunt hunt_down hurdle hurl
    hurry hurt hurtle hush hustle hypnotize hypothesize identify idolize ignite ignore illuminate
    illumine illustrate imagine imbed imbibe imitate immerse impair impale impart impede impel
    imperil impersonate impinge impinge_on implant implement implore imply impose imprecate impress
    imprint imprison improve improvise impute inaugurate incapacitate incarnate incise incite
    incline inclose include incorporate increase incubate inculcate incur indicate indict
    indoctrinate indorse induce induct indulge infect infer infest infiltrate inflame inflate
    inflect inflict inform infuriate ingest inhabit inherit inhibit initiate inject injure inlay
    innovate inquire inscribe insert insist inspect inspire instal install instigate institute
    institutionalize instruct insulate insult insure integrate intend intensify inter interact
    intercede intercept interconnect interfere interject interlace interlock internalize
    interpenetrate interpose interpret interrupt intersect intertwine intervene interview interweave
    intimidate intone intrigue introduce intrude intrust inure invade invalidate inveigh invent
    invert invest investigate invite invoke involve iodinate iron_out irrigate irritate isolate
    issue italicize itch itemize jab jabber jangle jar jeer jeopardize jerk jest jig jilt jimmy
    jingle jive jockey jog joggle join join_forces jostle jot_down judge jump jump_off jump_on
    jump_out junk justify jut_out juxtapose keel_over keep keep_abreast keep_an_eye_on keep_away
    keep_company keep_down keep_guard keep_in keep_note keep_out keep_to_oneself keep_up keynote
    kick kick_back kick_one's_heels kick_up kidnap kill kill_off kiss knead kneel knit knock
    knock_about knock_against knock_down knock_off knock_out knock_over know know_the_score
    knuckle_under label lace lacerate lag lam lament laminate lampoon languish lash lash_together
    latch laugh laugh_at laugh_off laugh_softly launch lavish lay lay_claim lay_down lay_eyes_on
    lay_off lay_out lay_over lay_to_rest laze lead lead_off lead_on lead_up leak leak_out lean
    lean_against lean_back lean_on leap learn lease leave leave_behind leave_off leave_out leer
    legislate legitimize lend lend_oneself lengthen lessen let let_down let_drive let_fly let_go
    let_go_of let_in let_it_go let_loose let_on let_out let_up level_off levy liberalize liberate
    lick lie lie_around lie_awake lie_dormant lie_down lie_in lie_in_wait lie_low lift lift_out
    lift_up light_up lighten like limit limp line_up linger link lionize liquidate listen listen_in
    live live_in live_it_up live_out live_up_to load_up loathe lob locate lock lock_in lock_up lodge
    loiter look look_across look_after look_around look_at look_away look_back look_for look_forward
    look_into look_like look_on look_out look_out_on look_out_over look_to look_up look_upon loom
    loop loosen loosen_up lop_off lope lose lounge lounge_about louse_up love lower luck_into lug
    lunge lurch lure lurk lyophilize madrigal magnetize magnify mail mail_out maintain make
    make_bold make_do make_for make_fun make_good make_happy make_it make_love make_noise make_out
    make_over make_peace make_sense make_sure make_up make_up_one's_mind make_way malinger maltreat
    manage mandate maneuver manifest manipulate manufacture map_out mar march march_on marinate mark
    mark_off maroon marry marvel mash mask masquerade massacre massage mastermind match materialize
    matriculate matter_to maximize mean meander measure measure_up meddle mediate meditate meet
    meet_up_with melt melt_off memorize mend mention merge mesh mesmerize mess_around mess_up
    metabolize metamorphose mew migrate militate mill_about mince mingle minimize miscalculate
    miscarry misconstrue misfire misgauge misinterpret misjudge mislay mislead mismanage misname
    misperceive misplace misquote misread misrepresent miss mistrust misunderstand misuse miter
    mitigate mix mix_in moan mobilize mock modernize modify moisten mold molest mollify monitor
    monopolize moo moon_on mop mop_up motivate mottle mould mound_over mount mount_up mourn move
    move_around move_back move_in move_in_on move_into move_on move_over move_up mow muck muck_up
    muffle mull multiply mumble murmur muscle_into muse muster mutilate mutter mystify nab nag nail
    nail_down narcotize narrate narrow_down nasale nationalize naturalize navigate necessitate need
    neglect negotiate nestle neutralize nickname nip nod nominate notarize notch note notice notify
    nourish nucleate nudge nurse nurture nuzzle obey oblige obliterate obscure observe obsess
    obstruct obtain obtrude_upon occlude occupy occur offend offer officiate offsaddle offset ogle
    omit open open_fire open_up operate oppose oppress ordain organise organize orient originate
    originate_in ornament ossify ostracize oust outclass outdistance outdo outdraw outface outfight
    outgeneral outgrow outlaw outline outlive outmaneuver outmode outnumber outplay outrage outrun
    outsmart outstrip outweigh overburden overcome overdrive overeat overemphasize overestimate
    overexpose overfeed overfill overflow overhaul overhear overheat overindulge overlap overlay
    overload overlook overpower overproduce overreach override overrun overshadow overshoot overstep
    overstrain overtake overthrow overturn overwhelm overwork owe oxidise pacify pack pack_on pad
    paddle padlock paint paint_a_picture pall palm_off pamper panel pant pantomime paralyze parch
    pardon pare pare_down parlay parrot parry partake participate pass pass_away pass_by pass_off
    pass_on pass_out pass_over pass_through pass_up pass_water pat patch_up patronize pause pay
    pay_off pay_out peck peddle peel peel_off peep peer peg_down pelt penalize penetrate penny-pinch
    pep_up perceive perch perform perish perk_up permeate permit perpetrate perpetuate persecute
    persevere persist persist_in personalize personify persuade pertain perturb peruse pervade
    pester peter_out petrify philosophize pick pick_at pick_off pick_out pick_up pierce pile_up
    pilfer pillory pin pin_down pinch ping pinpoint pioneer pipe_in piss pistol-whip pitch pivot
    plague plan plaster_over plat play play_around play_back play_possum play_up plead please pledge
    plod plow plow_ahead pluck plug_in plumb plummet plump_for plunder plunge plunk ply poach
    point_out point_the_way point_up poise poison poke poke_at poke_fun poke_into polarize polish
    polish_off pommel ponder pooch pooh-pooh pop pop_in pop_out pop_up populate portend portray pose
    possess postpone postulate pounce pour pour_forth pour_out practise praise prance prattle pray
    preach prearrange precede precipitate preclude precondition predict predominate preempt preface
    prefer preisolate preoccupy prepare prepare_for presage prescribe present preserve preside press
    press_down_on press_on press_out presume presuppose pretend prevail prevent prick prick_up print
    prise probe proceed proclaim procrastinate procure prod produce profess proffer progress_to
    prohibit project prolong promise promote prompt promulgate pronounce prop prop_up propel
    prophesy propose proscribe prosecute prosper prostrate protect protest protrude prove
    prove_oneself provide provoke prowl pry publicize publish pucker puff puff_out puff_up pull
    pull_away pull_back pull_down pull_in pull_off pull_out pull_the_leg_of pull_together pull_up
    pulsate pulse pulverize pummel pump punch punch_in punctuate puncture punish punt pupate
    purchase purge purify purl purloin purport pursue push push_around push_aside push_away
    push_back push_down push_through push_up put put_away put_back put_down put_forward put_in
    put_off put_on put_out put_out_feelers put_over put_through put_to_death put_to_sleep
    put_to_work put_together put_up putt putter_around puzzle puzzle_out puzzle_over pyramid
    quadruple quail qualify quarrel quash quell quench query quicken quickstep quiet_down quip quirk
    quit quiver quote race rack_up radiate raid raise raise_hell raise_the_roof raise_up rake
    rake_up rally ramble ramble_on ransack rap rape ratify rationalize rattle re-argue re-assume re-
    create re-emerge re-emphasise re-enter re-explore re-incorporate reach reach_into reach_out
    react reactivate read readapt readjust reaffirm realign realize reap reappear rear_back
    rearrange reassail reassemble reassert reassign reassure reawaken rebound rebuff rebuild rebuke
    rebut recalculate recall recapitulate recapture recede receive recess recite reckon reclaim
    reclassify recognize recoil recollect recommend reconcile recondition reconnoiter reconsider
    reconstruct reconvene reconvert recopy recount recoup recover recreate recruit recur redden
    redecorate rededicate redeem redefine redirect rediscover redistribute redouble redress reduce
    reecho reek reel reelect reenact reenforce reestablish reevaluate reexamine refashion refer
    refill refinance refine reflect refuel refurbish refuse refute regain regale regard regard_as
    register regret regroup regulate rehabilitate rehash rehearse reign reimburse rein_in reinforce
    reinstall reinstate reinterpret reissue reiterate reject rejoice rejoin relace relate relax
    relay relearn release relegate relent relieve relieve_oneself relinquish relish relive reload
    rely relyric remain remain_firm remake remand remark remarry remedy remember remind reminisce
    remit remodel remonstrate remount remove rename rend render renew rent rent_out reopen reorder
    reorganize repair repay repeal repeat repel repent rephrase replace replant replenish reply
    report report_out represent repress reprimand reprint reprobate reproduce repudiate repulse
    repute request require requisition reread rerun reschedule rescind rescue reseal resemble resent
    reserve reset resettle reshape reside resift resign resist resmudge resolve resort resound
    respond rest_on restate restock restore restrain restrict resume resurrect resuspend retail
    retain retaliate retard retch rethink retie retire retort retrace retract retranslate retreat
    retrieve return reunite reuse rev revamp reveal revel reverberate revere reverence reverse
    revert review revile revise revitalize revive revolutionize revolve revolve_about revolve_around
    rewrite ricochet rid riddle ride ride_away ride_herd ride_off ride_the_bench ridicule riffle rig
    rig_up ring ring_out ring_up rinse rip ripen rise rise_up risk ritualize rival rive rivet roam
    roar roar_off roast rob roleplay roll roll_out roll_over roll_up romanticize romp roost root_out
    rot rotate rough_out roughen round_off round_out round_up rouse rout rout_out rove rub ruffle
    rule_in rule_out rumble rummage run run_a_risk run_across run_along run_around run_away
    run_bases run_by run_down run_into run_off run_on run_out run_over run_roughshod run_through
    run_up rupture rush rush_off rush_out rust rustle sack sacrifice sadden safeguard sag sag_down
    sail salivate salt_away salute salvage sanction sap sashay satiate satisfy saturate saute save
    savor savvy saw say scab scamper scan scandalize scare scare_off scarify scatter schedule scoff
    scold scoop_out scoop_up scoot scorch scour scout scowl scramble scrap scrape scrape_up scratch
    scrawl scream screech screw_up scribble scribe scrounge scrub scrutinize scud scuff scurry
    scuttle seal seal_off sear search secede seclude secrete secularize secure see see_eye_to_eye
    see_to_it seek seek_out seem seep segregate seize select sell sell_out send send_away send_for
    send_in send_on send_out send_word sensitize sentimentalize separate separate_out serenade serve
    serve_up set set_ablaze set_about set_apart set_aside set_back set_down set_forth set_in
    set_in_motion set_off set_on_fire set_out set_up settle settle_down settle_on sever sew shack_up
    shake shake_hands shake_off shake_up shamble share sharpen shatter shave shed shed_light_on
    shelve shield shift shimmy shine shirk shiver shoo_away shoot shoot_down shoot_up shop_at
    shore_up short-change shorten shoulder_in shout shout_out shove shove_along show show_off
    show_up shrink shrink_back shrink_from shroud shrug shrug_off shudder shuffle shun shut
    shut_down shut_off shut_out shut_up shuttle shy shy_away_from sicken sidestep sidle sift sigh
    sign sign_up signify simmer simplify simulate sing singe single-foot single_out singsong sink
    sink_in sip sire sit sit_back sit_by sit_down sit_out sit_up situate size_up sizzle skate_over
    skedaddle skid skim skim_off skim_over skip skulk skylark slacken slam slam_on slant slap slash
    slate slaughter slaver sleep sleep_in sleep_off sleep_with slice_up slide slime sling slink slip
    slip_away slip_in slip_on slop slow_down slow_up slug sluice slumber slump slurp smack smash
    smell smile smirk smite smolder smooth_out smooth_over smother smuggle snag snap snap_at snap_up
    snare snarl snatch snatch_up sneak sneak_off sneak_out sneak_up sneer snicker sniff snigger
    snoop snore snort snub snuff_out snuggle soak soar sob sober_up socialize soften solace solder
    solicit solve soothe sorb sort_out sound_off sour souse sow sow_one's_oats span spang spare
    sparkle speak speak_for speak_up spear spearhead specialize specify speculate speed_up spell
    spell_out spend spice spice_up spike_out spill spill_out spill_over spin spin_around spit
    spit_out splash splice splinter split spoil sponge_off sponsor spot_promote spotlight spout
    sprain sprawl spray spread spread-eagle spread_out spread_over spring_up sprinkle sprint sprout
    spurn sputter spy squall square_away square_up squash squat squawk squeak squeal squeeze
    squeeze_out squelch squint squirm squirt stab stabilize stack stagger stain stake stalk stammer
    stamp stamp_down stamp_out stampede stand stand_back stand_by stand_for stand_guard stand_in
    stand_out stand_sentinel stand_still stand_up stand_watch standardize stare start start_out
    start_up startle starve stave_off stay stay_at stay_in_place stay_on stay_put stay_together
    steal steal_away steam steer step_down step_forward step_in step_on step_out step_to_the_fore
    step_up sterilize stick_in stick_out stick_to stick_together stiffen stifle stimulate sting
    stink stipulate stir stir_up stitch stoke stomp stoop stoop_to stop stop_dead stow straddle
    strafe straggle straighten straighten_out straighten_up strangle stratify stray strengthen
    stretch stretch_forth stretch_out strew strike strike_a_chord strike_home strike_out strike_up
    string_out strive stroll strop strum strut stub_out stud stumble stun stutter sub subcontract
    subdue subjugate submerge submit subpoena subscribe subscribe_to subside subsidize subsist
    substantiate substitute subtend subtitle subtract subvert succeed succumb suck suck_in suck_up
    sue suffer suffice suffocate suffuse suggest sulphur sum_up summarize summate summon sunder
    superimpose superintend supersede supervise supplant supplicate supply support suppose suppress
    surfeit surge surmise surmount surpass surprise surrender surround survey survive suspect
    suspend sustain swab swagger swallow swallow_up swan swap swarm swathe sway swear swear_in
    swear_off swear_out sweep sweep_away sweep_over sweep_through sweep_under_the_rug sweep_up swell
    swerve swim swindle swing swing_around swipe swirl swish switch switch_off switch_on swivel
    swoon swoop swoop_up symbolize sympathize sympathize_with synchronize synthesise synthesize
    systematize tabulate tack tack_on tackle tag tailor tailor-make take take_a_breath
    take_a_breather take_a_chance take_a_look take_aback take_account take_advantage take_aim
    take_apart take_away take_back take_care take_chances take_charge take_down take_exception
    take_for take_for_granted take_form take_heart take_hold take_hold_of take_in take_into_account
    take_issue take_it_easy take_kindly_to take_leave take_note take_notice take_off take_on
    take_out take_over take_pains take_part take_place take_root take_shape take_stock
    take_the_field take_the_floor take_the_stand take_time_off take_to take_to_be take_to_heart
    take_turns take_up take_up_arms talk talk_about talk_down talk_into talk_of talk_over talk_shop
    talk_terms tame tamper tangle_with tantalize taper taper_off tarnish tarry tat taunt teach
    team_up tear tear_apart tear_away tear_down tease teem teeter telescope televise tell tell_apart
    tell_on tempt tend terminate terrify terrorize test testify tether thank thaw theorize thicken
    thin_out think think_about think_back think_of think_out think_over think_the_world_of
    think_twice think_up thrash thrash_about thrash_out thread threaten thresh thrive throb throw
    throw_away throw_back throw_in throw_in_the_towel throw_off throw_out throw_up thrust thrust_out
    thud thump thwart tick tidy_up tie tie_in tie_up tighten tighten_up tilt tingle tinker tinkle
    tint tiptoe tire_out titter toast toe_the_line toil tolerate tool_around topple torture toss
    toss_away toss_back tot_up totter touch touch_down touch_off touch_on touch_up toy_with trace
    track_down trade_in trail train tramp trample transact transcend transcribe transfer transfix
    transform transgress translate transmit transmute transpirate transplant transport transpose
    travel travel_along travel_to traverse tread tread_on treat tremble trespass trick_out trickle
    trigger trim trim_down trip_up triple trot trot_out trouble_oneself trudge trump_up trumpet
    trundle trust try try_for try_on try_out tuck tug tumble tune_in tunnel turn turn_around
    turn_away turn_back turn_down turn_in turn_off turn_on turn_out turn_over turn_the_tables
    turn_to turn_up tutor tweeze twiddle twig twine twinkle twirl twist twitch typify unclasp uncork
    uncover uncurl underestimate underlie underline undermine underpin underrate underscore
    understand understate undertake underwrite undo undress undulate unearth unfasten unfold unhitch
    unify unite universalize unlace unlash unleash unload unlock unmask unpack unravel unscramble
    unscrew unsheathe unsolder unteach unthaw untie unveil unwind unwire update upgrade uphold
    upholster uplift upraise uproot upset urbanize urge use use_up usher usher_in usurp utilize
    utter vacate validate vanish vanquish vary veer veil venerate vent ventilate venture verify vest
    veto vex vibrate victimize vie view_as vindicate violate visit visualize vivify vocalize
    volunteer vomit vote vote_down vote_in vouch vouchsafe vow wad wade waft wag waggle wail wait
    wait_on waive wake wake_up walk walk_about walk_around walk_off walk_on_air walk_out walk_out_of
    wall_up wallop wallow wander wane wangle want warble warm_to warm_up warn warp warrant wash
    wash_down wash_out wash_up waste watch watch_out watch_over water-wash water_down water_ski
    wave_off waver waylay weaken wean wear wear_down wear_off wear_on wear_out wear_thin
    weatherstrip weave wed wedge weed_out weep weigh weigh_anchor weight_down welcome weld well_up
    wend whack wheedle wheeze whet while_away whimper whine whinny whip whip_through whir whirl
    whisk whisk_away whisk_by whisper whistle whiten whiz whoop whoop_it_up widen wield wiggle wilt
    win win_back wince wind_up wink winnow wipe wipe_off wipe_out wipe_up wise_up wisecrack wish
    withdraw wither withhold withstand witness wobble wonder woo woolgather work work_at work_on
    work_out work_through work_up worry worsen wrack wrangle wrap wrap_up wreak wreathe wreck wrench
    wrestle wriggle wring write write_about write_down write_of write_off write_on write_out
    write_up writhe yap yawn yearn yell yelp yield yield_up zero_in zigzag zip zoom
  `,
  adjective: `
    1 10 100 1000 11 11th 12 13 13th 14 14th 15 15th 16 17 17th 18 18th 19 19th 1st 2 20 20th 21 22
    23 24 24th 25 25th 26 27 28 29 2d 3 30 30th 3rd 4 40 4th 5 50 500 6 60 6th 7 70 70th 8 80 9 90
    a_couple_of a_few abdominal aberrant abhorrent abject ablaze able abnormal abominable above
    aboveground abroad abrupt absent absolute absorptive abstractive absurd abundant academic
    acceptable accurate accusative acoustical acrobatic active actual acute ad-lib adamant adaptable
    adept adequate adequate_to adjacent adjectival administrative admirable admissible adrenal
    advantageous adventurous adverbial adverse advisable aerobic aerodynamic aesthetic affectionate
    afferent afire aflame aflare afloat aforesaid afraid african after-hours after-school agape age-
    old aggregate aggressive aghast agile agreed_upon agricultural ahead ahorseback aimless airborne
    airless airy akin alfresco algerian alien alike alive alkaline all all-important all-out all-
    round all-time all-victorious all-weather all_over all_right allocable allowable alone aloof
    alternate alveolar amber ambiguous ambitious amenable american amiable amicable amiss amorous
    amorphous ample anaerobic analeptic analogous analytic analytical anastomotic anatomic
    anatomical ancestral ancient andean anemic angelic anglican anglo-jewish angry angular anhydrous
    ankle-deep annual anomalous anomic anonymous another antagonistic antebellum anterior
    anthropomorphic anti anti-intellectual anti-semitic antibiotic antic antique antiseptic
    antithetical antithyroid antitrust anxious any apart apocalyptic apocryphal apologetic apostolic
    apparent applicable appreciable appreciative approachable appropriate apt aqueous arable
    arbitrary arboreal archeological architectural ardent arduous argive argumentative aristocratic
    aristotelian arrogant arterial arteriolar artificial artistic arty ascertainable ashen asleep
    assertive asteroidal astral astringent astronomical astute asymmetric asymptotic at_a_loss
    at_bay at_hand at_large at_odds at_work atheistic atheromatous athletic atmospheric atomic
    atrophic attentive attractive attributable atypical audacious audible austere authentic
    authoritarian authoritative automatic automotive autonomic available avant-garde average awake
    aware away awestruck awful awkward awry axial axiomatic babelike back-to-back backward bacterial
    bad baggy bald baleful barbaric bare barefoot baronial baroque bashful basic basophilic
    battleful bawdy beady beardown beat-up beautiful bedfast beefed-up beefy behavioral belgian
    believable belligerent belowground beneficial best best-known bestial better better_off biblical
    bibliographical big big-ticket bigger bilateral bilingual billion bimolecular binomial
    biochemical biographical biological biomedical bipartisan bitter bittersweet bizarre black
    black-market black_and_white bland blank blasphemous blatant bleak bleary blind blissful blithe
    blond blood-and-guts bloodless bloodthirsty bloody blown blue blue-black blue-collar blue-ribbon
    bluish blunt blustery boastful boeotian bogartian bogus boisterous bold bony borderline bored
    born both bottomless botulinal bouffant bound bound_up boundless bovine bowed_down boxed_in
    boyish brainy brash brassy brave brazen brazilian breathless brief bright bright_blue brilliant
    brindle brisk britannic british brittle broad broke broken broken-down bronchial bronchiolar
    brotherly brown brownish brushy brutal bucolic budgetary built built-in bulky bundled-up buoyant
    bureaucratic burly burnt bushy businesslike busy button-down cackly cadaverous cagey callous
    calm calorimetric canadian candid canonist capable capitalist capitalistic cardinal
    cardiovascular carefree careful careless careworn carnal cartesian carven casebook casual
    catapultian catastrophic catatonic caught_up causal causative cautious ceaseless celestial cell-
    free celtic centenary central central_american ceramic cerebral certain chantlike chaotic
    charitable cheap cheerful cheery chemical chestnut chic chief childish childlike chilly chinese
    chinless chipper chivalrous chockful choosy choreographic christian chromatographic chronic
    chunky churchillian cinematic circular circumspect civic civil civilian clad clammy clamorous
    clandestine clannish classical classificatory classless clean clean-shaven clear clear-cut
    clerical clever clinical clockwise clonic close_at_hand closely_knit cloudy clumsy coal-black
    coarse coastal coaxial cocky coexistent cognate coherent cohesive cold cold_sober collapsible
    collective collegiate colloidal colloquial colombian colonial colorful colossal colour
    columnlike combatant combinable cometary comfortable comic commendable commensurate commercial
    common commonplace commonsense communal communicational communicative communist communistic
    compact comparable comparable_to comparable_with comparative compatible competent competitive
    complete complex complimentary comprehensive compulsive concave conceivable conceptual
    conciliatory concise conclusive concordant concretistic concurrent condemnatory conditional
    confederate confident confidential confluent congenital congestive congratulatory congregational
    congressional conjugal connective conscientious conscious consecutive consequent conservative
    considerable considerate consistent consonantal conspicuous constant constructive consumptive
    contemplative contemporary contemptible contemptuous contiguous continental continual continuous
    contraband contractual contradictory contrary contributory controversial convenient conventional
    conversational convex convivial convulsive cool cooperative cordial corporate corporeal
    corrosive corrupt cortical cortico-hypothalamic corticofugal cosmic cost-plus costly countless
    courageous courteous cowardly cozy crafty craggy cranky craven crazy creamy creative credible
    creditable creedal crimson crisp critical cross-section cross-sectional crotchety crucial crude
    cruel crummy cryptic cuban cubist cultural cumbersome cumulative curious curly curricular
    cursory custodial customary cute cylindrical cynical dainty damn damp dangerous danish dank
    dapper dark dark-blue dark-brown dark-green dauntless dead deadly deaf dear deathlike deathly
    decadent decent deceptive decisive declarative decorative deductible deductive deep deep-set
    defective defensible defensive defiant deficient definable definite definitive deformational
    deliberate delicate delicious delightful democratic demon-ridden demonstrable demure
    denominational dense dental departmental dependable dependent dependent_on depending_on
    deplorable deprecatory derisive descriptive desirable desolate desperate despondent destructive
    desultory detachable detectable determinable determinate developmental deviant devilish devious
    devotional devout dexterous dextrous diachronic diagnostic diagonal diagonalizable diaphyseal
    diatomic dietary different differentiable difficult diffident digestible digestive diligent dim
    dimensional diminutive dingy diplomatic dipylon directional dirty disastrous discernable
    discernible discorporate discourteous discrete discretionary disdainful dishonest disintegrative
    disobedient disorderly disparate dispassionate disproportionate disputable disruptive dissimilar
    distal distant distinct distinctive distinguishable distortable distraught distributive
    divergent diverse divine divisive dizzy do-it-yourself docile doctrinaire doctrinal doglike
    dogmatic doled_out doleful domestic dominant done_for done_with dormant doubtful downcast
    downhill downtown downward drab drafty dramatic drastic draughty drawn dreadful dreamlike dreamy
    dreary dressy dried-out driven drowsy drugless drunk drunken dry dual dubious due dull dumb
    duplicable durable dusky dutch dynamic each eager earliest early earnest earthbound earthlike
    earthy eastern eastward easy eatable ebullient eccentric ecclesiastical eclectic economic
    economical ecstatic edematous edentulous edgy educational effective efficacious efficient
    effortless eighteen eighteenth eighth eighty elaborate elastic elderly eldest electoral electric
    electrical electromagnetic electron_microscopic electronic electrostatic elegant elemental
    elementary eleven eleventh elfin eligible eloquent elusive emblematic emeritus emotional
    emphatic emphysematous empirical empty endless endothelial energetic enforceable english
    enigmatic enjoyable enormous enough enthusiastic entire envious environmental enzymatic
    eosinophilic ephemeral epileptic epiphyseal epistolatory equal equal_to equipotent equitable
    equivocal ergotropic erotic erratic erroneous ersatz erudite erythroid esoteric essential
    esthetic eternal ethereal ethical ethnic etymological eugenic euphoric eurasian european
    evaluative evangelical evasive even eventual ever-present every every_last everyday evident
    evidential evolutionary exact excellent exceptional excessive excitatory excited exclusive
    exempt exhaustive existent existential exotic expectable expectant expedient expendable
    expensive experiential experimental explanatory explicit exploratory explosive expository
    expressible expressionistic expressionless expressive exquisite extant extensive external extra
    extralegal extramarital extraneous extraordinary extraterrestrial extravagant extreme exuberant
    exultant eyelike fabulous facetious facilitatory factual faint fair faithful fake fallen fallow
    false familiar famous fanciful fancy-free fantastic far far-off faraway farther fascist
    fashionable fast fastidious fat fatal fateful fatty favorable fearful fearless feasible
    featureless fecund federal feeble feline feminine ferocious ferromagnetic fertile fervent
    festive fetid feudal feverish few fewer fibrocalcific fictional fictive fiendish fierce fiery
    fifteen fifteenth fifth fiftieth fifty fifty-fifty figurative filthy final financial fine
    finicky finite firm first first-class first-rate firsthand fiscal flashy flat flawless fleet
    fleshy flexible flimsy floral florentine florid fluffy fluorescent foamy focal follicular fond
    foolhardy foolish foolproof footloose foppish for_sale for_sure forbidden forceful forceless
    foreign foremost forensic foreseeable forgetful forgotten formal former formidable forthright
    fortunate forty forward foul fourfold fourteen fourteenth fourth fractional fragile fragmentary
    fragrant frail frank frantic free freehand frequent fresh freudian friable friendly frightful
    frigid frivolous frontal frostbitten frozen fruitful fruitless fugal full full-clad full-grown
    full-time functional fundamental fundamentalist fungal funny furious furry furtive fusiform
    fussy futile fuzzy gaelic gainful galvanic gaseous gastrointestinal gauche gaudy gaunt gay
    general general-purpose generous genetic genial gentile gentle gentlemanly genuine geographic
    geographical geological geometric geometrical germinal gerundial ghastly ghostlike ghostly
    gibelike gigantic gilt gingerly girlish given glad glamorous glassless glassy gleeful global
    glomerular gloomy glorious glottochronological glum goddam goddamn godforsaken godless godlike
    golden gone good good_enough good_for_you gorgeous gory gossamer graceful gracious gradual
    grammatic grammatical grand grandiose granular granulocytic graphic graphical grassroots
    grateful gratuitous gravid gravitational gray greasy great greater greatest grecian greedy greek
    green gregarious grey grief-stricken grievous grim grimy gritty groggy gross grotesque
    groundless grown gruesome gruff guatemalan gubernatorial guilty gullible gummy guttural
    gymnastic habitable habitual haggard hairless hairy half-time half_dozen halfway hand-to-hand
    handless handmade handsome handwoven handwritten handy hapless happy hard hard-fought hard_put
    hardly_a hardy harmless harmonic harmonious harsh hasty hateful hatless haughty hazel hazy
    headless headstrong healthful healthy heard hearty heavenly heavy heavy-duty hebephrenic hebraic
    hectic heedless hefty hegelian held helpful helpless hemolytic heraldic herculean hermetic
    heroic het_up heterogeneous heterozygous hidden hideous high high-resolution higher hilar
    hilarious historical hit-and-run hitless hoarse homegrown homely homemade homeric homicidal
    homogeneous homozygous honest honorable hopeful hopeless horizontal horrible horrid horror-
    stricken hospitable hostile hot huge human humane humanistic humanitarian humble humorous
    hungarian hungry husky hyaline hydrophilic hydrophobic hydrous hyperbolic hyperemic hyperfine
    hypoactive hypophyseal hypothalamic hypothetical hysterical icy ideal identical identifiable
    idiomatic idiosyncratic idiotic idle idyllic ignorant ill illegal illegitimate illicit
    illiterate illusionary illusory illustrative illustrious imaginary imaginative imitative
    immaculate immaterial immature immediate immense imminent immoral immortal impartial impassable
    impatient impeccable imperative imperfect imperial impersonal impervious impetuous impious
    implacable implicit implicit_in implike important impossible impotent impractical imprecise
    impregnable impressive improbable impudent in-person in_advance in_effect in_evidence in_for
    in_height in_his_right_mind in_line in_operation in_order in_sight in_stock in_store
    in_the_flesh in_use in_vitro in_vogue inaccurate inactive inadequate inadvisable inanimate
    inappropriate inaudible inaugural inboard incalculable incandescent incapable incertain
    incidental incisive inclusive incoherent incompatible incomplete incomprehensible inconceivable
    inconsequential inconsiderable inconsistent inconvenient incorrect incredible incurable indecent
    indefatigable indefensible indefinable indefinite indelible indelicate independent indescribable
    indeterminate indian indifferent indignant indirect indiscriminate indispensable indistinct
    indistinguishable individualistic indolent indoor indubitable indulgent industrial industrious
    ineffable ineligible inept inert inescapable inevitable inexcusable inexhaustible inexorable
    inexpensive inexplicable inexpressible inextricable infallible infamous infantile infectious
    infective inferential inferior infernal infertile infinite inflammatory inflexible influent
    influential informal infrequent inglorious inherent inhibitory inhospitable inhuman inhumane
    initial inner innocent innumerable inoperable inorganic inquisitive insane inscrutable
    insensitive inseparable insignificant insistent insolent insoluble inspirational instantaneous
    institutional instructional instructive instrumental insubstantial insufficient insuperable
    insurmountable intact integral intellectual intelligent intelligible intense intensive
    intentional intercontinental interdepartmental interdependent interested interfaith interim
    interlobular intermediate interminable intermittent intermolecular internal international
    interpersonal interpretable interpretative interspecies interstate interstellar interstitial
    interwoven intimal intimate intolerable intractable intradepartmental intrapulmonary intricate
    intrinsic introductory introspective intrusive invaluable invariable invariant inventive inverse
    investigative invincible inviolate invisible involuntary invulnerable inward ionic irish irksome
    ironic ironical ironlike ironshod irrational irreconcilable irreducible irregular irrelevant
    irremediable irreparable irresistible irresolute irresponsible irreversible irrevocable
    irritable isolationist isothermal isotonic isotopic isotropic italian jacksonian japanese jaunty
    jazzy jealous jeffersonian jewish jocose jocular joint jolly jovial joyous jubilant judicial
    juicy jumpy jungian junior-grade juvenile keen khaki killable kind kindly kinesthetic kinetic
    kittenish knee-deep knifelike knightly knotty knowledgeable known kosher lacy laden ladylike
    laid laid_up laissez-faire lamblike languid lanky lao large large-scale larger larval last last-
    minute late latent later latest latin-american latter lavender lawless lax lazy leaden least
    left left-hand left-of-center left_over legal legendary leggy legislative legitimate lengthy
    less lesser lethal lewd lexical lexicostatistic liable life-size lifeless lifelike lifelong
    light-duty light-green likely limitless linear lingual linguistic liquid listless lit literal
    literary literate lithe little livable lively livid loaded_down loathsome lobular local lofty
    logical logistic lone lonely long long-familiar long-range long-run long-term loose loosely_knit
    lordly lost loud lousy lovely low low-class low-cost low-grade low-level lower-class lower-
    middle-class lowly loyal lucid lucky ludicrous lugubrious lukewarm lumbar luminescent luminous
    lumpish lunar lunatic lurid luscious lush lusty luxurious lyrical macabre machinelike
    macromolecular mad made magical magnetic magnificent main majestic major makeshift maladroit
    malign mammalian mammoth mandatory maniacal manic maniclike mantic many many_a many_another
    marched_upon marginal marine marital marketable martial martian marvelous marxist masculine
    mass-spectrometric massive masterly maternal mathematical mature mauve maximal maximum meager
    meaningful meaningless measurable meaty mechanical mechanistic median medical medieval
    meditative meek megakaryocytic melodic melodious melodramatic memorable mendacious menial mental
    mentally_ill merciful merciless mercurial mere meritorious merry mesenteric messy metabolic
    metallic metaphysical meted_out meteoritic meteorological methodical methodist metropolitan
    microbial micrometeoritic microscopic microsomal mid middle-class middle-level middle_atlantic
    midway midwestern mighty mild militant military million mimetic mindful mindless minimal minimum
    ministerial minoan minor miraculous miscellaneous mischievous miserable mistaken misty mitral
    mixed-up mobile moblike modal moderate modern modest moist molal molecular molten momentary
    momentous monastic monaural monkish mononuclear monophonic monotone monotonous monstrous
    monumental moon-round moonlit moral moralistic more moroccan morose morphemic morphologic
    morphophonemic mortal most most-valuable motional motionless mounded_over mountainous mournful
    mousy much muddy multidimensional multilateral multiple multiple-choice multitudinous mum
    mundane municipal murky muscular musical mutational mute mutual mutually_exclusive mycenaean
    myeloid myocardial myriad mysterious mystic mystical mythic mythological naive nameless
    napoleonic narrow nasal nasty natal national nationalistic native natural nautical naval
    neanderthal near near-blind nearby neat nebulous necessary necrotic needless negative negligent
    negligible neo neocortical neoliberal nerveless nervous netlike nettlesome neurological
    neuromuscular neuronal neuropsychiatric neurotic neutral new newborn newtonian next nice
    nightmarish nihilistic nilpotent nimble nineteen nineteenth ninety ninth no-account no-hit no-
    nonsense noble nociceptive nocturnal nodular noisy nominal nonassertive nonchalant
    noncompetitive nondescript nonenzymatic nonequivalent nonexistent nonfunctional nonionic
    nonlinguistic nonmetallic nonobservant nonparticulate nonpolitical nonproductive nonresident
    nonspecific nonverbal nonvolatile normal northerly northern noticeable notorious nubile nuclear
    null numb numerical numerous numinous nutritional nutritive o.k. oaken obdurate obedient
    objectionable obligational oblique oblivious obnoxious obscene obsequious observable observant
    observational obsessive-compulsive obsolescent obtainable obvious occasional occipital occlusive
    occupational ocular odd odious of_age off_guard off_the_beaten_track offbeat ohmic oily okay old
    older oleophilic oleophobic olive olympic ominous omniscient on-site on-the-scene on-the-spot
    on_fire on_guard on_hand on_the_hook on_the_job on_trial one-horse one_thousand onetime onshore
    opalescent opaque operatic operational operative opportunistic opposite optical optimal
    optimistic optimum opulent oral oratorical orbital orchestral orderly ordinary organic
    organizational oriental original ornery orthodox orthographic orthopedic osseous ostentatious
    other out-and-out out-of-bounds out-of-school out-of-the-way out-of-town out_of_place
    out_of_sight out_of_the_blue out_of_the_question out_to outdoor outer outrageous outright
    outside outspoken outward oval overactive overall overconfident overcurious overdone overgrown
    overhand overhead overnight overprotective overseas overt overvaliant overweight own paid
    painful painless pale paleocortical pallid palpable panic-stricken panoramic papal papery
    papillary paradoxical parallel paramagnetic parametric paramount paranoid parasympathetic
    pardonable parental parisian parliamentary parochial parrotlike part-time partial particular
    particularistic particulate passionate passive pastel pastelike pastoral pasty paternalistic
    pathetic pathless pathogenic pathologic pathological patriarchal patriotic patristic payable
    peaceable peaceful peaky pearly peculiar pedagogical pedantic peevish pegged-down pelvic pensive
    per_capita perceptible perceptive perceptual percussive peremptory perennial perfect perfunctory
    perilous periodic peripheral perky permanent perpetual persistent personal persuasive pert
    pertinent perverse pessimistic pestilential petite pharmaceutical pharmacological philanthropic
    philharmonic philological philosophic philosophical phonemic phonetic phonic phonologic phony
    phosphorescent photographic physical physicochemical physiological pianistic pictorial
    picturesque piezoelectric pink piratical piteous pithy pitiable pitiful pitiless placid plain
    planar planetary platitudinous platonic plausible playable played_out playful pleasant pleased
    plentiful pleural pliant plump pluralistic plush poetic poignant point-blank polar polemical
    polite politic political polycrystalline polytonal pompous ponderous poor popular populous
    porous portable portentous positive possessive possible posterior posthumous postwar potent
    potential powder-puff powdery powerful powerless practicable practical pragmatic precarious
    precast precious precise precocious predictable predictive preeminent preexistent preferable
    preferential pregnant prehistoric prejudicial preliminary preliterate premonitory preparative
    preparatory prepositional preposterous prepubescent prepupal present-day presentable
    presentational presidential presto pretty preventive previous prewar priceless prickly primary
    prime primeval primitive principal printable prior private pro pro_tem probable procedural
    procreative prodigious productive profane professional proficient profitable profound profuse
    progressive prolific prominent promotional prone propagandistic proper prophetic propitious
    proportional proportionate prosodic prospective prosperous protective proteolytic protestant
    proto protogeometric prototypical proud proud_of proverbial providential provincial provisional
    provocative proximal proximate prurient pseudo psychiatric psychical psychological psychopathic
    psychopharmacological psychotherapeutic psychotic pubescent public puckish pulmonary pulseless
    pumped-up punishable punitive puny puppyish pure purple purposeful pursuant pyknotic quaint
    qualitative quantitative quarrelsome quarterly quasi queer querulous questionable quick quick-
    frozen quicksilver quiescent quiet quixotic racial racy radial radiant radical radioactive
    rampant random rangy rapid rare ratable rational raucous raving_mad raw razor-sharp readable
    ready ready-made real realistic reasonable rebellious reborn recent receptive reciprocal
    reckless recognizable recoverable recreational rectangular recurrent red redoubtable redundant
    reflective regal regardant regimental regional regular regulatory related_to relative
    relativistic relentless relevant reliable religious reluctant remarkable remedial remorseful
    remorseless remote remunerative repayable repentant repetitive reprehensible representational
    repressive reproducible repulsive reputable resentful residential residual resiny resistant
    resistive resolute resonant respectable respectful respective respiratory resplendent
    responsible responsible_for restive restless restrictive resultant retentive reticulate retinal
    retrogressive reversible revolutionary rhythmic rhythmical rich rickety ridiculous right-hand
    righteous rightful rigid rigorous rimless riotous ripe risky robust rock-steady rocklike rocky
    rolled_into_one roman romantic rosy rotary rotten rough roughhewn round round-bottom roundabout
    rousseauan royal rubberlike rubbery rudderless ruddy rude rudimentary ruinous run-down runaway
    rural russian rustic rusty ruthless sad sadistic safe sagacious said salable salacious salient
    salivary sallow salty salubrious salutary same sandy sane sanguineous sapphire sarcastic
    sarcolemmal sardonic satanic satiric satirical satisfactory savage savory scandinavian scant
    scanty scarecrowish scared scenic schematic schizophrenic scholarly scholastic schoolgirlish
    scientific sclerotic scoreless scornful scraggly scratchy scrawny screechy screw-loose
    scriptural sculptural seasonal second second-rate secondary secondhand secret sedate sedentary
    seductive segmental seismic selective self-confident self-conscious self-consistent self-
    destructive self-evident self-reliant self-sufficient selfish semantic semiempirical
    semiliterate semiprecious semipublic senatorial senile senior sensational senseless sensible
    sensitive sensory sensual sensuous sentient sentimental separable septic sequential serial
    serious serological serviceable set-apart seventeen seventeenth seventh seventy several severe
    sexual sexy shabby shadowy shaggy shaken shaky shallow shameful shapeless shapely sharp shaven
    sheeplike sheer shiny shipshape shivery shod short short-range short-run short-term
    short_and_sweet showy shrewd shrewish shrill sick sickish sickly side_by_side sidelong
    significant silent silly silver silvery similar simple simplex simplistic simultaneous sincere
    sinewy sinful single singular sinister sinuous sinusoidal sixteen sixteenth sixth sixty sizable
    skeletal skeptical skillful skinny slack sleepy slender slim slippery slivery sloppy slovenly
    slow sluggish sly small small-scale small-time smaller smallish smart smart_as_a_whip smitten
    smooth smug snappy snobbish snug so-so sober social socialistic societal socioeconomic
    sociological sodden soft soft-spoken solar sold-out solemn solid solid-state solitary soluble
    somatic somber some some_other somnolent sonorous sooty sordid sore sorrel sorrowful sorry
    sought soundproof south-central southbound southeastern southern sovereign soviet spacious
    sparse spasmodic spatial special specific spectacular spectral specular speculative speedy
    spellbound spherical spic spidery spineless spiritual spiteful splendid splintery spoken spongy
    spontaneous sporadic spotless spread-out sprightly squeaky stable staccato stagnant stale
    staminate stark stately statesmanlike static statistical statutory staunch steady stealthy steep
    stellar stentorian step-by-step stepwise stereophonic stern sternal sticky stiff still stoical
    stolid stone-dead stone-gray stormy stout straight straight-out straightforward strange
    strategic strenuous stricken strict stringy strong structural strung stubborn stuck-up
    stuck_with studious stuffy stung stupendous stupid sturdy stylistic suave subconscious subhuman
    subjective sublime subliterary submissive subsequent subservient substantial substantive
    subsurface subtle suburban successful successive such sudden sufficient suggestive suitable
    sullen sultry sumptuous sunburnt sundry sunken sunny sunstruck super superb supercilious
    superficial superior supernatant supernatural supersonic superstitious supine supplemental
    supplementary supportive supreme sure sure-enough surly surprised susceptible suspicious swart
    swarthy swedish sweet swift swingy sworn symbolic symmetric symmetrical sympathetic symphonic
    symptomatic synchronous synergistic synonymous syntactic synthetic syrian syrupy systematic
    taboo tactile tactual taken taken_up talismanic talkative talky tall tan tangential tangible
    tart tasteful taut tawdry tawny tax-exempt taxable technical technological tedious teen teenage
    teensy telegraphic telltale temporal temporary tenable tender tenebrous tensional tensionless
    tentative tenth tepid terrestrial terrible terrific territorial terror-stricken terror-struck
    terse teutonic theatrical theistic thematic theological theoretical therapeutic thermal
    thermodynamic thermogravimetric thermometric thick thickspread thin third third-dimensional
    thirsty thirteen thirteenth thirtieth thirty thorough thoughtful thoughtless threadbare three-
    dimensional three-way thrifty thrillful through through_with thunderous thyroidal thyrotoxic
    tied_up tight tightly_knit timely timeworn timid tiny tipsy tired tired_of tireless tiresome
    titanic together tokenish tolerant tonal tongue-in-cheek too-careful too_bad too_large top-grade
    top-quality topical topnotch topographical topsy-turvy torn torpid tortuous total totalistic
    totalitarian totemic tough toxic traceable traditional tragic tragicomic traitorous tranquil
    transcendental transcultural transitional translucent transmissible transparent transplantable
    transverse treacherous treble tremendous triangular tribal trichrome tricolor trigger-happy
    trigonal trite triumphant trivial trophotropic tropical troublesome truculent true trustworthy
    truthful tubular tumultuous tuneful turbulent turkish tweedy twelfth twelve twentieth twenty
    twenty-eighth twenty-fifth twenty-first twenty-five twenty-four twenty-one twenty-six twenty-
    three two-way twofold twoscore typical typographic ubiquitous ugly ultimate ultra ultramodern
    ultrasonic unable unacceptable unaccountable unachievable unafraid unalterable unambiguous
    unanimous unattractive unauthentic unavailable unavoidable unaware unbelievable unborn
    unbreakable unbroken uncanny uncertain unchangeable uncheckable unclean uncombable uncomfortable
    uncommon unconditional unconquerable unconscious unconstitutional uncontrollable unconventional
    uncooperative uncousinly uncritical undeniable under_fire undercover underground undersea
    understandable understood underwater underway undesirable undone undrinkable undue uneasy
    uneconomical unenthusiastic uneven unexplainable unfair unfaithful unfamiliar unfavorable
    unfertile unfit unforeseen unforgettable unfortunate unfrozen ungainly ungodly ungrateful
    unhappy unhealthy unholy unhurt unilateral unimaginable unimaginative unimpeachable unimportant
    unimpressive uninjectable unintelligent unique univalent universal universalistic unjust unkind
    unknown unlawful unlike unlikely unliterary unlovely unlucky unmalicious unmeritorious
    unmistakable unnatural unnecessary unobtainable unofficial unorthodox unpaid unpaintable
    unpatriotic unpicturesque unpleasant unpopular unpredictable unpretentious unproblematic
    unprocurable unready unreal unrealistic unrecognizable unreflective unreliable unremarkable
    unresponsive unruly unsaid unsatisfactory unscientific unscrupulous unseen unselfconscious
    unselfish unservile unshakable unshaven unsold unspeakable unspoken unstable unstrung
    unsuccessful unsuitable unsung unsympathetic untellable untenable unthematic untold untoward
    untraditional untrue unusual unwelcome unwise unwomanly unworthy unwritten up-to-date
    up_in_the_air up_to upbeat upland upon_one's_guard upper upper-level upper-lower-class upper-
    middle-class uppermost upright upside-down upstairs upstream upward urban urgent urinary usable
    useable useful useless usual utilitarian utmost utopian vacant vague vain valiant valid valuable
    valueless variable various vascular vast vehement velvety venerable verbal veridical veritable
    vermilion vernal vertebral vertical vesicular veterinary viable vibrant vibrionic vicarious
    vicious victorian viennese vigorous vile villainous vindictive violent virile virtual virulent
    visceral viscoelastic viselike visible visual vital vivacious vivid vocal vocalic vocational
    vociferous void volatile voltaic volumetric voluminous voluntary voluptuous votive vulgar
    vulnerable vulpine wacky wailful wakeful walk-to wan war-ridden warlike warm wary wasteful
    waterproof watery wavy waxen waxlike wayward weak wealthy wearisome weary weather-beaten wee
    weird well well-bound well-chosen well-kept well-known well-made well-read western wet white
    white-collar whole wholesome wide wide-cut wide-open wide-screen widespread wifely wild willful
    wilsonian wily windblown windy winless wintry wiped_out wiry wise witty wobbly woeful wolflike
    womb-to-tomb wonderful wondrous wooden woolly workable working-class workmanlike worldly
    worldwide worn worried worse worst worth worthless worthwhile worthy wound_up woven wraithlike
    wrapped_up wrathful writ_large written wrong wry year-round yellow yellow-brown yellow-green
    yokel-like yonder young younger youngish youthful zodiacal
  `,
};
