import React from 'react';

import {View, Text, ScrollView, StyleSheet, StatusBar, SafeAreaView} from 'react-native';

export default function Question2() {
  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        backgroundColor="#0C100F"
        barStyle="light-content"
      />

      {/* HEADER */}
      <View style={styles.header}>

        <Text style={styles.time}>9:41</Text>

        <Text style={styles.notification}>
          ◈
        </Text>

      </View>


      {/* SCROLLABLE BODY */}
      <ScrollView
        style={styles.body}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.bodyContent}
      >

        {/* INVESTMENT SUMMARY */}
        <View style={styles.summaryCard}>

          <View style={styles.summaryInfo}>

            <Text style={styles.growth}>
              ↑ 5.04% aggregated increase
            </Text>

            <Text style={styles.summaryLabel}>
              Total investment
            </Text>

            <Text style={styles.amount}>
              $4,251.56
            </Text>

          </View>

          <Text style={styles.moneyIcon}>
            💰
          </Text>

        </View>


        {/* MAP SECTION */}
        <View style={styles.mapCard}>

          <Text style={styles.mapTitle}>
            Investment Locations
          </Text>

          <View style={styles.mapContent}>

            <Text style={styles.mapLocation}>
              🟢 Egure Jom
            </Text>

            <Text style={styles.mapLocation}>
              🟢 Igodan
            </Text>

            <Text style={styles.mapLocation}>
              🟢 Okitipupa
            </Text>

            <Text style={styles.mapLocation}>
              🟢 Ago Bonema
            </Text>

          </View>

        </View>


        {/* AVAILABLE STOCKS */}
        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Available Stocks
          </Text>

          <Text style={styles.seeAll}>
            See all  ›
          </Text>

        </View>


        {/* HORIZONTAL STOCK LIST */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >

          <StockCard
            image="🌬️ ☀️"
            title="Millmando"
            growth="↑ 0.523"
            returns="15.8% returns in 3 months"
          />

          <StockCard
            image="☀️ 🌱"
            title="Millmando"
            growth="↑ 0.267"
            returns="7.5% returns in 9 months"
          />

          <StockCard
            image="⚡ 🌿"
            title="Solar Energy"
            growth="↑ 0.412"
            returns="12.5% returns in 6 months"
          />

        </ScrollView>


        {/* ACTIVE INVESTMENTS */}
        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Active investments
          </Text>

          <Text style={styles.seeAll}>
            See all  ›
          </Text>

        </View>


        {/* ACTIVE INVESTMENT CARDS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >

          <View style={styles.activeCard}>
            <View style={styles.activeImage}>
              <Text style={styles.imageEmoji}>🏢</Text>
            </View>

            <Text style={styles.cardTitle}>
              Real Estate
            </Text>

            <Text style={styles.cardDescription}>
              10% annual returns
            </Text>
          </View>


          <View style={styles.activeCard}>
            <View style={styles.activeImage}>
              <Text style={styles.imageEmoji}>🏠</Text>
            </View>

            <Text style={styles.cardTitle}>
              Solar Housing
            </Text>

            <Text style={styles.cardDescription}>
              8% annual returns
            </Text>
          </View>


          <View style={styles.activeCard}>
            <View style={styles.activeImage}>
              <Text style={styles.imageEmoji}>🌱</Text>
            </View>

            <Text style={styles.cardTitle}>
              Green Energy
            </Text>

            <Text style={styles.cardDescription}>
              12% annual returns
            </Text>
          </View>

        </ScrollView>

      </ScrollView>


      {/* FIXED BOTTOM NAVIGATION */}
      <View style={styles.footer}>

        <NavItem icon="▦" label="Home" />

        <NavItem icon="ϟ" label="Energy" />

        <NavItem icon="♟" label="Invest" />

        <NavItem icon="▤" label="Feed" />

      </View>

    </SafeAreaView>
  );
}


// STOCK CARD COMPONENT
function StockCard({
  image,
  title,
  growth,
  returns,
}: {
  image: string;
  title: string;
  growth: string;
  returns: string;
}) {

  return (
    <View style={styles.stockCard}>

      <View style={styles.stockImage}>
        <Text style={styles.stockEmoji}>
          {image}
        </Text>
      </View>

      <View style={styles.stockTitleRow}>

        <Text style={styles.cardTitle}>
          {title}
        </Text>

        <Text style={styles.growthSmall}>
          {growth}
        </Text>

      </View>

      <Text style={styles.cardDescription}>
        {returns}
      </Text>

    </View>
  );
}


// BOTTOM NAVIGATION ITEM
function NavItem({
  icon,
  label,
}: {
  icon: string;
  label: string;
}) {

  return (
    <View style={styles.navItem}>

      <Text style={styles.navIcon}>
        {icon}
      </Text>

      <Text style={styles.navLabel}>
        {label}
      </Text>

    </View>
  );
}


// STYLES
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0C100F',
  },

  // HEADER
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 15,
  },

  time: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  notification: {
    color: '#FFFFFF',
    fontSize: 25,
  },


  // SCROLLABLE BODY
  body: {
    flex: 1,
  },

  bodyContent: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 20,
  },


  // SUMMARY CARD
  summaryCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#253A32',
    padding: 17,
    borderRadius: 20,
    marginBottom: 20,
  },

  summaryInfo: {
    flex: 1,
  },

  growth: {
    color: '#8DC5A4',
    backgroundColor: '#40574B',
    padding: 5,
    borderRadius: 15,
    alignSelf: 'flex-start',
    fontSize: 11,
    marginBottom: 12,
  },

  summaryLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    marginBottom: 7,
  },

  amount: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },

  moneyIcon: {
    fontSize: 55,
  },


  // MAP
  mapCard: {
    height: 200,
    backgroundColor: '#18241F',
    borderRadius: 20,
    marginBottom: 22,
    padding: 15,
    justifyContent: 'space-between',
  },

  mapTitle: {
    color: '#87968C',
    fontSize: 12,
  },

  mapContent: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  mapLocation: {
    color: '#B6C1B9',
    fontSize: 11,
    backgroundColor: '#26342C',
    padding: 8,
    borderRadius: 12,
  },


  // SECTION HEADERS
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    marginTop: 5,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  seeAll: {
    color: '#FFFFFF',
    backgroundColor: '#202B26',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    fontSize: 13,
  },


  // HORIZONTAL LIST
  horizontalList: {
    flexDirection: 'row',
    gap: 12,
    paddingBottom: 20,
  },


  // STOCK CARDS
  stockCard: {
    width: 210,
    backgroundColor: '#17221D',
    padding: 10,
    borderRadius: 18,
  },

  stockImage: {
    height: 145,
    backgroundColor: '#30483A',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  stockEmoji: {
    fontSize: 45,
  },

  stockTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  growthSmall: {
    color: '#91C6A3',
    backgroundColor: '#30483A',
    padding: 5,
    borderRadius: 15,
    fontSize: 10,
  },


  // ACTIVE INVESTMENTS
  activeCard: {
    width: 210,
    backgroundColor: '#17221D',
    padding: 10,
    borderRadius: 18,
  },

  activeImage: {
    height: 130,
    backgroundColor: '#30483A',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  imageEmoji: {
    fontSize: 50,
  },

  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  cardDescription: {
    color: '#C3C9C5',
    fontSize: 12,
    marginTop: 7,
  },


  // FIXED FOOTER
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#101513',
    borderTopWidth: 1,
    borderTopColor: '#202823',
    paddingVertical: 12,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navIcon: {
    color: '#FFFFFF',
    fontSize: 27,
    marginBottom: 4,
  },

  navLabel: {
    color: '#FFFFFF',
    fontSize: 12,
  },

});