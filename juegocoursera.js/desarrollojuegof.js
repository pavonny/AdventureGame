// Dragon's Quest Adventure Game
// ========================================

// Player character state
var playerName = 'Hero'
var playerHealth = 100
var playerGold = 20
var playerLocation = 'village'
var gameRunning = true

// Player inventory
var playerWeapons = []
var playerArmors = []
var playerPotions = 0

// Available equipment
var weapons = [
  { name: 'Wooden Sword', effect: 5, cost: 15 },
  { name: 'Steel Sword', effect: 8, cost: 25 },
]

var armors = [
  { name: 'Leather Armor', protection: 3, cost: 15 },
  { name: 'Iron Armor', protection: 6, cost: 30 },
]

// ========================================
// HELPER FUNCTIONS
// ========================================

// Find the best item from an array based on a property
function getBestItem(itemArray, property) {
  if (itemArray.length === 0) {
    return null
  }

  var bestItem = itemArray[0]
  var i = 0
  while (i < itemArray.length) {
    if (itemArray[i][property] > bestItem[property]) {
      bestItem = itemArray[i]
    }
    i = i + 1
  }
  return bestItem
}

// Validate player choice
function isValidChoice(choice, min, max) {
  if (choice === '' || choice === null) {
    return false
  }
  var num = parseInt(choice)
  if (isNaN(num)) {
    return false
  }
  if (num < min || num > max) {
    return false
  }
  return true
}

// ========================================
// GAME FUNCTIONS
// ========================================

// Display current location and status
function showLocation() {
  console.log('========================================')
  console.log('Location: ' + playerLocation)
  console.log('Health: ' + playerHealth + ' HP')
  console.log('Gold: ' + playerGold + ' coins')
  console.log('Potions: ' + playerPotions)
  console.log('========================================')
}

// Move to a new location
function moveTo(destination) {
  playerLocation = destination
  console.log('You travel to the ' + destination)
}

// Buy a healing potion
function buyPotion() {
  var potionCost = 10
  if (playerGold >= potionCost) {
    playerGold = playerGold - potionCost
    playerPotions = playerPotions + 1
    console.log('You bought a healing potion!')
  } else {
    console.log('Not enough gold for a potion.')
  }
}

// Buy a weapon
function buyWeapon() {
  if (weapons.length === 0) {
    console.log('No weapons available.')
    return
  }

  var weapon = weapons[0]
  if (playerGold >= weapon.cost) {
    playerGold = playerGold - weapon.cost
    playerWeapons.push(weapon)
    console.log(
      'You bought: ' + weapon.name + ' (+' + weapon.effect + ' damage)'
    )
  } else {
    console.log('Not enough gold. Need ' + weapon.cost + ' coins.')
  }
}

// Buy armor
function buyArmor() {
  if (armors.length === 0) {
    console.log('No armor available.')
    return
  }

  var armor = armors[0]
  if (playerGold >= armor.cost) {
    playerGold = playerGold - armor.cost
    playerArmors.push(armor)
    console.log(
      'You bought: ' + armor.name + ' (+' + armor.protection + ' protection)'
    )
  } else {
    console.log('Not enough gold. Need ' + armor.cost + ' coins.')
  }
}

// Use a healing potion
function usePotion() {
  if (playerPotions > 0) {
    playerPotions = playerPotions - 1
    playerHealth = playerHealth + 30
    if (playerHealth > 100) {
      playerHealth = 100
    }
    console.log('You used a potion! Health: ' + playerHealth)
  } else {
    console.log('No potions available.')
  }
}

// Combat system
function combat(isDragon) {
  var enemyHealth = 20
  var enemyDamage = 10
  var enemyName = 'Forest Monster'

  if (isDragon) {
    enemyHealth = 50
    enemyDamage = 15
    enemyName = 'Dragon'
  }

  console.log('========================================')
  console.log('COMBAT: ' + enemyName + ' appears!')
  console.log('========================================')

  // Get best equipment
  var bestWeapon = getBestItem(playerWeapons, 'effect')
  var weaponDamage = 5

  if (bestWeapon !== null) {
    weaponDamage = bestWeapon.effect
    console.log('Equipped: ' + bestWeapon.name)
  } else {
    console.log('Fighting with bare hands!')
  }

  var bestArmor = getBestItem(playerArmors, 'protection')
  var armorProtection = 0

  if (bestArmor !== null) {
    armorProtection = bestArmor.protection
    console.log('Wearing: ' + bestArmor.name)
  }

  // Combat loop
  while (playerHealth > 0 && enemyHealth > 0) {
    // Player attacks
    var damage = weaponDamage + Math.floor(Math.random() * 6)
    enemyHealth = enemyHealth - damage
    console.log('You attack for ' + damage + ' damage!')
    console.log(enemyName + ' health: ' + enemyHealth)

    if (enemyHealth <= 0) {
      console.log('Victory! You defeated the ' + enemyName + '!')

      if (isDragon) {
        console.log('========================================')
        console.log('YOU WON! The dragon is defeated!')
        console.log('The kingdom is saved!')
        console.log('========================================')
        gameRunning = false
      } else {
        var goldReward = 15
        playerGold = playerGold + goldReward
        console.log('You earned ' + goldReward + ' gold!')
      }
      return
    }

    // Enemy attacks
    var damageTaken = enemyDamage - armorProtection
    if (damageTaken < 1) {
      damageTaken = 1
    }

    playerHealth = playerHealth - damageTaken
    console.log(enemyName + ' attacks for ' + damageTaken + ' damage!')
    console.log('Your health: ' + playerHealth)

    if (playerHealth <= 0) {
      console.log('========================================')
      console.log('DEFEAT! You have been slain...')
      console.log('GAME OVER')
      console.log('========================================')
      gameRunning = false
      return
    }
  }
}

// ========================================
// MAIN GAME LOOP
// ========================================

function startGame() {
  console.log('========================================')
  console.log("     DRAGON'S QUEST")
  console.log('     Text Adventure Game')
  console.log('========================================')
  console.log('Welcome, brave ' + playerName + '!')
  console.log('A dragon terrorizes the kingdom...')
  console.log('Prepare yourself and defeat the beast!')
  console.log('')

  showLocation()

  // Journey begins
  moveTo('market')
  buyPotion()

  moveTo('blacksmith')
  buyWeapon()

  moveTo('forest')
  combat(false)

  if (gameRunning) {
    moveTo('market')
    buyPotion()

    moveTo('mountain')
    combat(true)
  }

  console.log('========================================')
  console.log('END OF GAME')
  console.log('========================================')
}

// Start the adventure
startGame()
