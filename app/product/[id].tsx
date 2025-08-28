import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  FlatList,
  Linking,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { theme } from '../../src/config/theme'
import { api } from '../../src/services/api'

interface Product {
  id: string
  name: string
  description: string
  price: number
  isNew: boolean
  acceptTrade: boolean
  productImages: Array<{
    id: string
    url: string
  }>
  owner: {
    id: string
    name: string
    phone: string
    avatarUrl?: string
  }
  category: {
    id: string
    name: string
  }
}

export default function ProductDetailsScreen() {
  const router = useRouter()
  const { id } = useLocalSearchParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    loadProduct()
  }, [id])

  async function loadProduct() {
    try {
      setLoading(true)
      const response = await api.get(`/products/${id}`)
      setProduct(response.data)
    } catch (error) {
      console.error('Error loading product:', error)
      Alert.alert('Erro', 'Não foi possível carregar o produto')
      router.back()
    } finally {
      setLoading(false)
    }
  }

  function handleWhatsApp() {
    if (!product?.owner.phone) {
      Alert.alert('Erro', 'Telefone do vendedor não disponível')
      return
    }

    const message = `Olá! Vi o produto "${product.name}" no Marketplace e tenho interesse.`
    const phone = product.owner.phone.replace(/\D/g, '')
    const url = `https://wa.me/55${phone}?text=${encodeURIComponent(message)}`
    
    Linking.openURL(url).catch(() => {
      Alert.alert('Erro', 'Não foi possível abrir o WhatsApp')
    })
  }

  function formatPrice(price: number) {
    return price.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.orange.main} />
        </View>
      </SafeAreaView>
    )
  }

  if (!product) {
    return null
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes do Produto</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Images */}
        <View style={styles.imageSection}>
          {product.productImages && product.productImages.length > 0 ? (
            <>
              <Image
                source={{ uri: product.productImages[selectedImage].url }}
                style={styles.mainImage}
              />
              {product.productImages.length > 1 && (
                <FlatList
                  horizontal
                  data={product.productImages}
                  keyExtractor={(item) => item.id}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.thumbnailList}
                  renderItem={({ item, index }) => (
                    <TouchableOpacity
                      onPress={() => setSelectedImage(index)}
                      style={[
                        styles.thumbnail,
                        selectedImage === index && styles.thumbnailActive,
                      ]}
                    >
                      <Image source={{ uri: item.url }} style={styles.thumbnailImage} />
                    </TouchableOpacity>
                  )}
                />
              )}
            </>
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="image-outline" size={48} color={theme.colors.gray[300]} />
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.infoSection}>
          {/* Tags */}
          <View style={styles.tags}>
            <View style={[styles.tag, { backgroundColor: theme.colors.blue.light }]}>
              <Text style={styles.tagText}>
                {product.isNew ? 'Novo' : 'Usado'}
              </Text>
            </View>
            {product.acceptTrade && (
              <View style={[styles.tag, { backgroundColor: theme.colors.blue.light }]}>
                <Text style={styles.tagText}>Aceita troca</Text>
              </View>
            )}
          </View>

          {/* Title and Price */}
          <Text style={styles.productName}>{product.name}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.priceSymbol}>R$</Text>
            <Text style={styles.priceValue}>{formatPrice(product.price)}</Text>
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>Descrição</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Category */}
          <View style={styles.categoryContainer}>
            <Text style={styles.categoryLabel}>Categoria:</Text>
            <Text style={styles.categoryName}>{product.category.name}</Text>
          </View>

          {/* Seller Info */}
          <View style={styles.sellerSection}>
            <Text style={styles.sectionTitle}>Vendedor</Text>
            <View style={styles.sellerInfo}>
              {product.owner.avatarUrl ? (
                <Image source={{ uri: product.owner.avatarUrl }} style={styles.sellerAvatar} />
              ) : (
                <View style={styles.sellerAvatarPlaceholder}>
                  <Ionicons name="person" size={24} color={theme.colors.gray[400]} />
                </View>
              )}
              <View style={styles.sellerDetails}>
                <Text style={styles.sellerName}>{product.owner.name}</Text>
                <Text style={styles.sellerPhone}>{product.owner.phone}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Contact Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.contactButton} onPress={handleWhatsApp}>
          <Ionicons name="logo-whatsapp" size={24} color={theme.colors.white} />
          <Text style={styles.contactButtonText}>Entrar em contato</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[100],
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold as any,
    color: theme.colors.text.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageSection: {
    backgroundColor: theme.colors.background,
  },
  mainImage: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    width: '100%',
    height: 280,
    backgroundColor: theme.colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnailList: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 8,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 8,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbnailActive: {
    borderColor: theme.colors.orange.main,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  infoSection: {
    padding: 24,
  },
  tags: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.gray[600],
    fontWeight: theme.typography.fontWeight.medium as any,
  },
  productName: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.semibold as any,
    color: theme.colors.text.primary,
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginBottom: 24,
  },
  priceSymbol: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.blue.main,
    fontWeight: theme.typography.fontWeight.bold as any,
  },
  priceValue: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold as any,
    color: theme.colors.blue.main,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold as any,
    color: theme.colors.text.primary,
    marginBottom: 8,
  },
  description: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  categoryLabel: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  categoryName: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
    fontWeight: theme.typography.fontWeight.medium as any,
  },
  sellerSection: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[100],
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sellerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  sellerAvatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  sellerDetails: {
    flex: 1,
  },
  sellerName: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.medium as any,
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  sellerPhone: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[100],
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: theme.colors.blue.main,
    paddingVertical: 14,
    borderRadius: theme.borderRadius.lg,
  },
  contactButtonText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold as any,
    color: theme.colors.white,
  },
})