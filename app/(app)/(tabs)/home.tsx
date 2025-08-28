import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  RefreshControl,
  ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { theme } from '../../../src/config/theme'
import { useAuth } from '../../../src/contexts/AuthContext'
import { api } from '../../../src/services/api'

// Import das imagens dos produtos
const productImages = {
  sofa: require('../../../assets/products/sofa.png'),
  camiseta: require('../../../assets/products/camiseta.png'),
  kitUtensilios: require('../../../assets/products/kit-utensilios.png'),
  kitCremes: require('../../../assets/products/kit-cremes.png'),
  caderno: require('../../../assets/products/caderno.png'),
  carroBrinquedo: require('../../../assets/products/carro-brinquedo.png'),
  camiseta2: require('../../../assets/products/camiseta2.png'),
  sofa2: require('../../../assets/products/sofa2.png'),
}

const avatarImage = require('../../../assets/avatar.png')

// Dados mockados com as imagens reais do Figma
const mockProducts = [
  {
    id: '1',
    name: 'Sofá',
    description: 'Sofá em ótimo estado',
    price: 1200.90,
    image: productImages.sofa,
    productImages: [],
    categoryId: '1',
    ownerId: '1',
  },
  {
    id: '2',
    name: 'Camiseta masculina',
    description: 'Camiseta tamanho M',
    price: 35.89,
    image: productImages.camiseta,
    productImages: [],
    categoryId: '2',
    ownerId: '2',
  },
  {
    id: '3',
    name: 'Kit utensílios',
    description: 'Kit completo para cozinha',
    price: 86.79,
    image: productImages.kitUtensilios,
    productImages: [],
    categoryId: '3',
    ownerId: '3',
  },
  {
    id: '4',
    name: 'Kit de cremes',
    description: 'Kit de cremes para pele',
    price: 159.90,
    image: productImages.kitCremes,
    productImages: [],
    categoryId: '4',
    ownerId: '4',
  },
  {
    id: '5',
    name: 'Caderno de desenho',
    description: 'Caderno A4 com 100 folhas',
    price: 56.00,
    image: productImages.caderno,
    productImages: [],
    categoryId: '5',
    ownerId: '5',
  },
  {
    id: '6',
    name: 'Carro de brinquedo',
    description: 'Carrinho de controle remoto',
    price: 24.60,
    image: productImages.carroBrinquedo,
    productImages: [],
    categoryId: '6',
    ownerId: '6',
  },
  {
    id: '7',
    name: 'Camiseta masculina',
    description: 'Camiseta tamanho G',
    price: 35.89,
    image: productImages.camiseta2,
    productImages: [],
    categoryId: '2',
    ownerId: '7',
  },
  {
    id: '8',
    name: 'Sofá',
    description: 'Sofá 3 lugares',
    price: 1200.90,
    image: productImages.sofa2,
    productImages: [],
    categoryId: '1',
    ownerId: '8',
  },
]

interface Product {
  id: string
  name: string
  description: string
  price: number
  image?: any
  productImages: Array<{
    id: string
    url: string
  }>
  categoryId: string
  ownerId: string
}

export default function HomeScreen() {
  const router = useRouter()
  const { user } = useAuth()
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    loadProducts()
  }, [])

  async function loadProducts() {
    try {
      setLoading(true)
      // Tenta carregar produtos da API
      const response = await api.get('/products')
      if (response.data.products && response.data.products.length > 0) {
        setProducts(response.data.products)
      } else {
        // Se não houver produtos na API, usa os mockados
        setProducts(mockProducts)
      }
    } catch (error) {
      console.log('Using mock products')
      // Em caso de erro, usa os produtos mockados
      setProducts(mockProducts)
    } finally {
      setLoading(false)
    }
  }

  async function handleRefresh() {
    setRefreshing(true)
    await loadProducts()
    setRefreshing(false)
  }

  function handleProductPress(productId: string) {
    router.push(`/product/${productId}`)
  }

  function handleProfilePress() {
    router.push('/(app)/(tabs)/profile')
  }

  function formatPrice(price: number) {
    return price.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  function renderProduct({ item }: { item: Product }) {
    return (
      <TouchableOpacity
        style={styles.productCard}
        onPress={() => handleProductPress(item.id)}
      >
        {item.image ? (
          <Image source={item.image} style={styles.productImage} />
        ) : item.productImages && item.productImages.length > 0 ? (
          <Image source={{ uri: item.productImages[0].url }} style={styles.productImage} />
        ) : (
          <View style={styles.productImagePlaceholder} />
        )}
        <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>
          <View style={styles.priceContainer}>
            <Text style={styles.priceSymbol}>R$</Text>
            <Text style={styles.priceValue}>{formatPrice(item.price)}</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImage}>
            <Image source={avatarImage} style={styles.avatar} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.greeting}>Olá, Brandon!</Text>
            <TouchableOpacity style={styles.profileLink} onPress={handleProfilePress}>
              <Text style={styles.profileLinkText}>Ver perfil</Text>
              <Ionicons
                name="arrow-forward"
                size={16}
                color={theme.colors.blue.main}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Section */}
        <View style={styles.searchSection}>
          <Text style={styles.searchTitle}>Explore produtos</Text>
          <View style={styles.searchContainer}>
            <View style={styles.searchInput}>
              <Ionicons
                name="search"
                size={20}
                color={theme.colors.gray[300]}
                style={styles.searchIcon}
              />
              <TextInput
                style={styles.searchField}
                placeholder="Pesquisar"
                placeholderTextColor={theme.colors.gray[300]}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => setShowFilters(!showFilters)}
            >
              <Ionicons name="options" size={20} color={theme.colors.blue.main} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Products Grid */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.orange.main} />
        </View>
      ) : (
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.productRow}
          contentContainerStyle={styles.productList}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[theme.colors.orange.main]}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhum produto encontrado</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  profileImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
    marginRight: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    backgroundColor: theme.colors.gray[200],
    borderWidth: 1,
    borderColor: theme.colors.gray[300],
  },
  profileInfo: {
    flex: 1,
  },
  greeting: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold as any,
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  profileLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  profileLinkText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.blue.main,
  },
  searchSection: {
    gap: 4,
  },
  searchTitle: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.medium as any,
    color: theme.colors.text.primary,
    marginBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: 8,
    height: 48,
    backgroundColor: theme.colors.white,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchField: {
    flex: 1,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
  },
  filterButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.white,
  },
  productList: {
    padding: 16,
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  productCard: {
    width: '48%',
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: 4,
  },
  productImage: {
    width: '100%',
    height: 96,
    borderRadius: 6,
    resizeMode: 'cover',
  },
  productImagePlaceholder: {
    width: '100%',
    height: 96,
    borderRadius: 6,
    backgroundColor: theme.colors.gray[200],
  },
  productInfo: {
    padding: 4,
  },
  productName: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
    marginBottom: 3,
    lineHeight: 17,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  priceSymbol: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.primary,
  },
  priceValue: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold as any,
    color: theme.colors.text.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.tertiary,
  },
})