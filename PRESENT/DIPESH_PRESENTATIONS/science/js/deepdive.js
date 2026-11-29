/**
 * Deep-Dive Interactive Content Library for Grade 10 Climate Change
 * Direct Key-Value Format (Clean presentation style)
 */

const DEEP_DIVE_DATA = {
  // Slide 2: What is Climate Change
  "weather-vs-climate": {
    title: "Weather vs. Climate (मौसम र जलवायु)",
    subtitle: "Understanding Long-Term Patterns",
    image: "assets/himalayas_glacier.jpg",
    details: [
      { label: "WEATHER", value: "Short-term atmospheric state (hours to days)" },
      { label: "CLIMATE", value: "Average weather pattern for about 30 years in a region" },
      { label: "CLIMATE CHANGE", value: "Long-term shift in weather patterns due to human & natural factors" },
      { label: "HOW STUDIED", value: "Satellite data, weather records, and field reports" }
    ],
    result: "Climate change disturbs the regular yearly cycle of seasons!"
  },

  "nepal-warming": {
    title: "Nepal Warming Rate (०.०६°C प्रति वर्ष)",
    subtitle: "High Himalayan Vulnerability",
    image: "assets/imja_lake.jpg",
    details: [
      { label: "WARMING RATE", value: "Temperature rising by 0.06°C every year in Nepal" },
      { label: "EMISSION SHARE", value: "Nepal's greenhouse gas emission is tiny, yet risk is very high" },
      { label: "GLACIER IMPACT", value: "Snow melting rapidly; height of snow peaks is decreasing" },
      { label: "FLOOD RISK", value: "Expanding glacial lakes (like Imja) risk Glacial Lake Outburst Floods" }
    ],
    result: "Nepal faces extreme climate risk despite polluting very little!"
  },

  "global-warming": {
    title: "Global Warming (विश्वव्यापी उष्णता)",
    subtitle: "Excess Heat Trapped in the Atmosphere",
    image: "assets/book_fig_greenhouse.png",
    details: [
      { label: "DEFINITION", value: "Overall abnormal rise in Earth's average temperature" },
      { label: "MAIN CAUSE", value: "Thick layer of greenhouse gases from fossil fuel burning" },
      { label: "HEAT TRAPPING", value: "Solar rays enter easily, but reflected heat cannot escape to space" },
      { label: "OCEAN EFFECT", value: "Warms seawater volume & melts polar ice, raising sea level" }
    ],
    result: "Reducing fossil fuels slows global warming directly!"
  },

  "water-drying": {
    title: "Water Cycle & Drying Sources",
    subtitle: "Impacts on Rivers, Springs & Farming",
    image: "assets/deforestation.jpg",
    details: [
      { label: "WATER SOURCES", value: "Rivers, lakes, and natural springs (पँधेरा) are drying up" },
      { label: "RAINFALL SHIFT", value: "Heavy rainfall occurs off-season; droughts hit rainy season" },
      { label: "FARMING IMPACT", value: "Reduces crop production and increases food crisis risk" },
      { label: "DISASTERS", value: "Triggers floods, landslides, and forest fires every year" }
    ],
    result: "Cutting trees destroys soil water storage and worsens droughts!"
  },

  // Slide 3: Artificial Greenhouse
  "artificial-greenhouse": {
    title: "Artificial Greenhouse (कृत्रिम हरितगृह / हर्ट हाउस)",
    subtitle: "How Solar Heat Stays Trapped Inside",
    image: "assets/book_fig_art_photo.png",
    details: [
      { label: "STRUCTURE", value: "Made of transparent glass or plastic (also called hot house)" },
      { label: "HOW IT WORKS", value: "Short solar waves enter ➔ change to long waves ➔ trapped as heat" },
      { label: "FARMING USE", value: "Grows off-season vegetables, fruits, and summer plants in winter" },
      { label: "CONSERVATION", value: "Protects rare cold-climate plants threatened by extreme weather" }
    ],
    result: "Earth works the exact same way, using greenhouse gases instead of glass!"
  },

  // Slide 4: Greenhouse Gases & Acid Rain
  "gas-co2": {
    title: "Carbon Dioxide (CO₂)",
    subtitle: "Primary Human-Emitted Greenhouse Gas",
    image: "assets/book_fig_greenhouse.png",
    details: [
      { label: "FORMULA", value: "CO₂ (One carbon atom, two oxygen atoms)" },
      { label: "SOURCES", value: "Cars, buses, planes, coal power plants, forest burning" },
      { label: "NATURAL ROLE", value: "Plants absorb CO₂ for photosynthesis (6CO₂ + 6H₂O ➔ C₆H₁₂O₆ + 6O₂)" },
      { label: "IMBALANCE", value: "Deforestation + vehicle smoke adds excess CO₂ into air" }
    ],
    result: "Planting trees is the best natural way to pull excess CO₂ out of air!"
  },

  "gas-methane-n2o": {
    title: "Methane (CH₄) & Nitrous Oxide (N₂O)",
    subtitle: "Agricultural & Waste Greenhouse Gases",
    image: "assets/book_fig_art_diagram.png",
    details: [
      { label: "METHANE (CH₄)", value: "Released from decaying organic waste, cattle, and swamps" },
      { label: "NITROUS OXIDE", value: "N₂O released from excess chemical nitrogen fertilizers" },
      { label: "HEAT EFFECT", value: "Both trap reflected solar radiation and thicken the heat blanket" },
      { label: "CONTROL", value: "Use compost manure & proper biogas waste management" }
    ],
    result: "Clean farming and biogas turn waste gas into useful clean fuel!"
  },

  "gas-cfcs": {
    title: "CFCs & Ozone (O₃)",
    subtitle: "Man-Made Coolant Gases & Ozone Layer",
    image: "assets/solar_energy.jpg",
    details: [
      { label: "FULL NAME", value: "Chlorofluorocarbons (क्लोरोफ्लोरोकार्बन)" },
      { label: "SOURCES", value: "Old refrigerators, air conditioners, and aerosol sprays" },
      { label: "DOUBLE DANGER", value: "Traps solar heat + destroys protective stratospheric Ozone layer" },
      { label: "GLOBAL ACTION", value: "Production and use of CFCs must be FULLY BANNED" }
    ],
    result: "Modern eco-friendly appliances avoid CFCs to protect both climate and ozone!"
  },

  "acid-rain": {
    title: "Acid Rain (अम्ल वर्षा) & Monuments",
    subtitle: "First Scientifically Confirmed in 1960 AD",
    image: "assets/acid_rain_diagram.png",
    details: [
      { label: "pH VALUE", value: "Normal rain pH ≈ 6; Acid rain pH drops to 3 – 5" },
      { label: "MAIN GASES", value: "SO₂, CO₂, nitrogen oxides from factories & vehicles mix with rain" },
      { label: "ACIDS FORMED", value: "Sulphuric acid (H₂SO₄), Carbonic acid (H₂CO₃), Nitric acid" },
      { label: "NEPAL DAMAGE", value: "Corrodes marble temples & stupas (like Boudhanath) & harms aquatic life" }
    ],
    result: "Switching from coal and diesel to hydro and solar prevents acid rain!"
  },

  "acid-rain-prevention": {
    title: "Preventing Acid Rain & Protecting Air",
    subtitle: "Clean Transport, Soil Health & Heritage Care",
    image: "assets/book_fig_boudhanath.png",
    details: [
      { label: "NORMAL VS ACID", value: "Normal rain pH ≈ 6; Acid rain drops dangerously to pH 3–5" },
      { label: "REDUCE OXIDES", value: "Cut sulphur dioxide (SO₂) and nitrogen oxides from factory chimneys" },
      { label: "CLEAN FUEL", value: "Replace coal and diesel vehicles with solar and hydro power" },
      { label: "HERITAGE CARE", value: "Protects marble temples like Boudhanath, soil fertility, and fish" }
    ],
    result: "Cleaner air preserves Nepal's ancient temples, fertile soil, and clean rivers!"
  },

  // Slide 5: Natural vs Human Causes
  "cause-volcano": {
    title: "Natural Causes (प्राकृतिक कारण)",
    subtitle: "Solar Activity, Reflectivity & Volcanoes",
    image: "assets/volcano_natural.jpg",
    details: [
      { label: "SOLAR CYCLES", value: "Changes in Sun's fusion rate alter energy reaching Earth" },
      { label: "REFLECTIVITY", value: "~70% solar energy absorbed; melting ice lowers sunlight reflection" },
      { label: "VOLCANOES", value: "Eruptions emit aerosols (short cooling) & CO₂ (long-term warming)" },
      { label: "KEY FACT", value: "Small natural shifts are slow; today's rapid rise is mainly human-made" }
    ],
    result: "Natural cycles exist, but burning fossil fuels speeds warming drastically!"
  },

  "cause-deforestation": {
    title: "Human-Induced Causes (मानवीय कारण)",
    subtitle: "Fossil Fuels, Industries & Deforestation",
    image: "assets/deforestation.jpg",
    details: [
      { label: "FOSSIL FUELS", value: "Vehicles, planes, coal & oil power stations emit massive CO₂" },
      { label: "FACTORIES", value: "Cement, steel, and plastic industries pollute air heavily" },
      { label: "DEFORESTATION", value: "Cutting forests for roads & houses destroys main carbon storage" },
      { label: "RUBBISH BURNING", value: "Open plastic & waste burning adds toxic greenhouse gases" }
    ],
    result: "Human actions cause most modern warming—meaning humans can solve it too!"
  },

  // Slide 6: Effects
  "effects-nepal": {
    title: "Severe Effects in Nepal & Globe",
    subtitle: "Himalayas, Glaciers & Coasts",
    image: "assets/imja_lake.jpg",
    details: [
      { label: "GLOF THREAT", value: "Snow melt expands Himalayan glacial lakes, risking sudden floods" },
      { label: "AGRICULTURE", value: "Erratic monsoon & droughts decrease harvest and food security" },
      { label: "COASTAL FLOOD", value: "Warm seawater expansion + glacier melt submerges low islands" },
      { label: "HUMAN HEALTH", value: "Increases skin diseases, heat stress, and malnutrition" }
    ],
    result: "Stopping 0.06°C yearly warming protects Nepal's water towers and farms!"
  },

  // Slide 7: Mitigation
  "mitigation-energy": {
    title: "Clean Renewable Energy",
    subtitle: "Reducing Carbon Emission",
    image: "assets/solar_energy.jpg",
    details: [
      { label: "CLEAN SOURCES", value: "Hydroelectricity (जलविद्युत), Solar power, and Wind turbines" },
      { label: "TRANSPORT", value: "Prefer electric buses, cycles, and walking over fossil-fuel vehicles" },
      { label: "ENERGY SAVING", value: "Use energy-efficient LEDs and turn off unused appliances" },
      { label: "NEPAL LAW", value: "Environmental Protection Act 2076 authorizes national mitigation rules" }
    ],
    result: "Nepal's rivers give clean hydroelectricity to replace dirty fossil fuels!"
  },

  "mitigation-forests": {
    title: "Carbon Storage & Plantation",
    subtitle: "Forests as Carbon Sinks",
    image: "assets/book_fig_art_photo.png",
    details: [
      { label: "CARBON SINK", value: "Green plants absorb atmospheric CO₂ and release vital oxygen (O₂)" },
      { label: "AFFORESTATION", value: "Mass tree planting & protecting nurseries expands forest cover" },
      { label: "HABITAT SAFETY", value: "Controls forest fires, random grazing, and illegal logging" },
      { label: "MODERN TECH", value: "Tissue culture helps grow rare plant saplings rapidly" }
    ],
    result: "Every tree planted stores carbon and shields wildlife habitats!"
  },

  "mitigation-habits": {
    title: "Public Awareness & Eco-Habits",
    subtitle: "Student & Community Action",
    image: "assets/tulsi_plant.jpg",
    details: [
      { label: "DAILY HABIT", value: "Stop open burning of plastics and dry waste" },
      { label: "REUSE & RECYCLE", value: "Use cloth bags instead of single-use plastics" },
      { label: "COMMUNITY", value: "Organize school exhibitions and environmental awareness drives" },
      { label: "LOCAL HERBS", value: "Conserve medicinal home plants like Tulsi & Neem" }
    ],
    result: "Small daily choices by millions of students create huge climate change recovery!"
  },

  // Slide 8: Endangered Species & Medicinal Plants
  "animal-redpanda": {
    title: "Red Panda (हाब्रे)",
    subtitle: "Protected Mammal in Nepal",
    image: "assets/red_panda.jpg",
    details: [
      { label: "HABITAT", value: "Temperate bamboo forests in mid-to-high hills of Nepal" },
      { label: "MAIN THREATS", value: "Bamboo habitat loss, climate shifts, and forest fragmentation" },
      { label: "PROTECTION LAW", value: "Protected under Endangered Wild Fauna and Flora Act, 2073" },
      { label: "CONSERVATION", value: "Protected national parks & strict ban on poaching" }
    ],
    result: "Nepal protects 27 mammals, 9 birds, and 3 reptiles by law!"
  },

  "animal-rhino": {
    title: "One-Horned Rhinoceros (एक सिङ्गे गैँडा)",
    subtitle: "Protected Mammal in Nepal",
    image: "assets/one_horned_rhino.jpg",
    details: [
      { label: "HABITAT", value: "Terai grasslands & river plains (Chitwan & Bardiya National Parks)" },
      { label: "MAIN THREATS", value: "Illegal poaching for horn, floods, and wetland drying" },
      { label: "CONSERVATION", value: "Zero-poaching patrols, anti-trade Act 2073, and habitat care" },
      { label: "STATUS", value: "Nepal's conservation efforts have helped numbers recover" }
    ],
    result: "Strict anti-poaching and wetland conservation keep the rhino safe!"
  },

  "animal-tiger": {
    title: "Bengal Tiger (पाटे बाघ)",
    subtitle: "Protected Mammal in Nepal",
    image: "assets/bengal_tiger.jpg",
    details: [
      { label: "HABITAT", value: "Terai forests of Nepal (Chitwan, Bardiya, Parsa, Banke, Shuklaphanta)" },
      { label: "ECOSYSTEM ROLE", value: "Top predator keeping forest prey & nature balanced" },
      { label: "THREATS", value: "Habitat loss, human-wildlife conflict, illegal trade" },
      { label: "ACTION", value: "Ex-situ & in-situ protection plus community awareness" }
    ],
    result: "Protecting apex predators keeps the entire forest food web healthy!"
  },

  "plant-yarsa-tulsi": {
    title: "Yarsagumba & Medicinal Herbs (यार्सागुम्बा र जडिबुटी)",
    subtitle: "Nepal's High-Altitude & Herbal Wealth",
    image: "assets/yarsagumba.jpg",
    details: [
      { label: "YARSAGUMBA", value: "High-Himalayan fungus-caterpillar prized as natural energy booster" },
      { label: "TULSI & NEEM", value: "Tulsi = life-giving herb; Neem = multipurpose medicinal plant" },
      { label: "OTHER RARE PLANTS", value: "Jatamasi, Sarpagandha, Panchaule, Champ, Lauth Salla" },
      { label: "ECONOMY & CARE", value: "Train locals on sustainable harvesting so herbs don't go extinct" }
    ],
    result: "Protecting herbs like Yarsagumba supports both human health and Nepal's economy!"
  }
};

class DeepDiveModalManager {
  constructor() {
    this.modal = document.getElementById('deepDiveStoryModal');
    this.closeBtn = document.getElementById('closeDeepDiveBtn');
    this.init();
  }

  init() {
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) this.close();
      });
    }
  }

  open(key) {
    const data = DEEP_DIVE_DATA[key];
    if (!data || !this.modal) return;

    const titleEl = document.getElementById('deepDiveTitle');
    const subtitleEl = document.getElementById('deepDiveSubtitle');
    const tableContainer = document.getElementById('deepDiveDetailsContainer');
    const takeawayEl = document.getElementById('deepDiveTakeaway');
    const imagePreview = document.getElementById('deepDiveImagePreview');

    if (titleEl) titleEl.innerText = data.title;
    if (subtitleEl) subtitleEl.innerText = data.subtitle;

    if (imagePreview) {
      if (data.image) {
        imagePreview.src = data.image;
        imagePreview.style.display = 'block';
      } else {
        imagePreview.style.display = 'none';
      }
    }

    if (tableContainer) {
      tableContainer.innerHTML = `
        <div class="direct-kv-grid">
          ${data.details.map(item => `
            <div class="direct-kv-row">
              <span class="direct-kv-label">${item.label}:</span>
              <span class="direct-kv-value">${item.value}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (takeawayEl) {
      takeawayEl.innerHTML = `<strong>KEY TAKEAWAY:</strong> ${data.result}`;
    }

    this.modal.classList.remove('hidden');
    if (window.soundEngine) window.soundEngine.playClick();
  }

  close() {
    if (!this.modal) return;
    this.modal.classList.add('hidden');
    if (window.soundEngine) window.soundEngine.playClick();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.deepDiveManager = new DeepDiveModalManager();
});
